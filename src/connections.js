'use strict';

const MANIFEST_LIMIT = 4 * 1024 * 1024;
const PACKAGE_LIMIT = 96 * 1024 * 1024;
const KB_ID = "zhiyan-kb-v2.1";
const HANDOFF = "zhiyan-spoken-request/1";
const RETURN = "zhiyan-spoken-opening-return/1";
const cardsById = new Map(ZH_ASSETS.map(asset => [asset.id, asset]));
let selectedAsset = null;
let mountedKnowledge = null;
let mountedReturns = [];

function textNode(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function button(label, action, primary = false) {
  const el = textNode("button", label, primary ? "btn primary" : "btn");
  el.type = "button";
  el.onclick = action;
  return el;
}
function area(label, input) {
  const wrap = textNode("label", undefined, "field");
  wrap.append(textNode("span", label),input);
  return wrap;
}
function setOptions(id, placeholder, items) {
  const node = $(id);
  node.replaceChildren(new Option(placeholder,""),...items.map(([value,label]) => new Option(label,value)));
}
function getAssetDraft(id) {
  try {
    return JSON.parse(localStorage.getItem("zy21-template:"+id)||"{}");
  } catch {
    return {};
  }
}
function saveAssetDraft(id, values) {
  try { localStorage.setItem("zy21-template:"+id,JSON.stringify(values)); }
  catch { $("assetDraftStatus").textContent="浏览器无法保存模板草稿，仍可下载。"; }
}
async function copyOrSelect(text,node,notice) {
  try { await navigator.clipboard.writeText(text); notice.textContent="已复制当前指令"; }
  catch { node.focus();node.select();notice.textContent="已选中文本，可手动复制"; }
}
function renderAssets() {
  const query = $("assetQuery").value.trim().toLowerCase();
  const kind = $("assetKind").value, sector = $("assetSector").value;
  const shown = ZH_ASSETS.filter(asset => (!kind || asset.kind === kind) && (!sector || asset.sector === sector)
    && [asset.id,asset.title,asset.source,asset.description,asset.sector].join(" ").toLowerCase().includes(query));
  $("assetCount").textContent = shown.length+" / "+ZH_ASSETS.length+" 条表达资产";
  $("assetCards").replaceChildren(...shown.map(asset => {
    const card = textNode("article",undefined,"strategy asset-card");
    card.append(textNode("div",asset.kind+" · "+asset.sector,"tag blue"),textNode("h3",asset.title),
      textNode("p",asset.description,"sub"),textNode("p",asset.source+" · "+asset.id,"sub asset-meta"),
      button("打开 "+asset.title,()=>showAsset(asset.id,true)));
    return card;
  }));
  if (!shown.length) $("assetCards").append(textNode("p","没有匹配的表达资产","empty"));
}
function showAsset(id, writeURL = false) {
  const asset = cardsById.get(id);
  if (!asset) return;
  if (writeURL) history.replaceState(null,"","#asset/"+encodeURIComponent(id));
  const panel = $("assetDetail");
  panel.hidden = false;
  const heading = textNode("h2",asset.title);
  heading.setAttribute("tabindex","-1");
  const source = button("查看来源 "+asset.source,()=>{
    go("library");
    $("knowledgeDoc").value=asset.source;
    $("kbConnection").querySelector("details").open=true;
    renderKnowledgeDoc();
    $("kbConnection").scrollIntoView({block:"start"});
  });
  const values=Object.fromEntries(asset.fields.map(([key])=>[key,String(getAssetDraft(id)?.[key]||"")]));
  const grid=textNode("div",undefined,"grid3 stack");
  const output=textNode("textarea",undefined,"content-edit asset-preview");
  output.readOnly=true;
  output.rows=6;
  output.setAttribute("aria-label","完整指令预览");
  const missing=textNode("p",undefined,"sub stack");
  missing.setAttribute("role","status");
  const status=textNode("p",undefined,"sub stack");
  status.id="assetDraftStatus";
  const copy=button("复制完整指令",()=>copyOrSelect(output.value,output,status),true);
  const downloadAction=button("导出指令 TXT",()=>download(id+".txt",output.value,"text/plain;charset=utf-8"));
  const use=button("用于当前任务",()=>{
    selectedAsset={id,source:asset.source,revision:ZH_KB.revision,values:{...values},prompt:output.value};
    go("task");
    renderTaskAsset();
  });
  function sync() {
    const incomplete=asset.fields.filter(([key])=>!values[key].trim());
    missing.textContent=incomplete.length?"待填写 "+incomplete.map(([,label])=>label).join("、"):"变量已齐，可复制或用于任务";
    output.value=asset.template.replace(/\{\{(\w+)\}\}/g,(_,key)=>values[key].trim()||"〔"+asset.fields.find(field=>field[0]===key)[1]+"〕");
    for(const action of [copy,downloadAction,use])action.disabled=incomplete.length>0;
  }
  for(const [key,label] of asset.fields) {
    const input=textNode("input");
    input.type="text";
    input.maxLength=500;
    input.value=values[key];
    input.oninput=()=>{values[key]=input.value;sync();saveAssetDraft(id,values)};
    grid.append(area(label,input));
  }
  const actions=textNode("div",undefined,"row stack");
  const share=button("复制资产链接",async()=>{
    const url=new URL(location.href);
    url.hash="asset/"+encodeURIComponent(id);
    try{await navigator.clipboard.writeText(url.href);status.textContent="已复制公开资产链接"}
    catch{status.textContent=url.href}
  });
  if(location.protocol==="file:")share.hidden=true;
  actions.append(copy,downloadAction,use,share,source);
  panel.replaceChildren(heading,textNode("p",asset.description,"sub"),grid,missing,area("完整指令预览",output),actions,status);
  sync();
  if(writeURL){panel.scrollIntoView({block:"start"});heading.focus({preventScroll:true})}
}
function renderTaskAsset() {
  const node=$("taskAsset");
  node.replaceChildren();
  if(!selectedAsset)return;
  const bar=textNode("div",undefined,"card stack");
  bar.append(textNode("h2","本次表达资产"),textNode("p",selectedAsset.id+" · "+selectedAsset.source,"sub"),
    textNode("p",selectedAsset.prompt,"asset-preview"),
    button("更换表达资产",()=>go("assets")),
    button("移除表达资产",()=>{selectedAsset=null;renderTaskAsset()}));
  node.append(bar);
}

async function sha256(bytes) {
  const digest=await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,"0")).join("");
}
async function mountKnowledge(file) {
  if(file.size>10*1024*1024)throw new Error("知识包体积超出上限");
  const bytes=await file.arrayBuffer();
  if(await sha256(bytes)!==ZH_KB.archiveSha256)throw new Error("该文件与已登记的 V2.1 ZIP 不一致。旧版资料请走备份恢复入口。");
  const zip=await JSZip.loadAsync(bytes);
  const bySha=new Map(Object.entries(ZH_KB.docs).map(([id,doc])=>[doc.sha256,id]));
  const docs={};
  for(const entry of Object.values(zip.files)){
    if(entry.dir||!entry.name.endsWith(".md"))continue;
    const original=await entry.async("uint8array");
    const id=bySha.get(await sha256(original));
    if(!id||Object.hasOwn(docs,id))throw new Error("知识文件编号或校验值异常");
    docs[id]=new TextDecoder().decode(original);
  }
  if(Object.keys(docs).length!==28)throw new Error("知识包缺少登记文档");
  const value={id:KB_ID,revision:ZH_KB.revision,docs};
  await write(["settings"],tx=>tx.objectStore("settings").put(value));
  mountedKnowledge=value;
  renderKnowledgeConnection();
}
function renderKnowledgeDoc() {
  const key=$("knowledgeDoc").value;
  const node=$("knowledgeText");
  if(!key){node.replaceChildren();return}
  const meta=ZH_KB.docs[key];
  const documentText=mountedKnowledge?.docs[key];
  node.replaceChildren(textNode("h3",key+" · "+meta.title,"stack"),textNode("p",ZH_KB.source+" · "+ZH_KB.revision,"sub"));
  if(documentText)node.append(textNode("pre",documentText,"asset-preview zh-doc"));
  else {
    const rows=Object.values(seed).flat().filter(row=>row[4]===key);
    const cards=ZH_ASSETS.filter(asset=>asset.source===key);
    node.append(textNode("p",rows.length+cards.length+" 条已发布索引或模板。连接指定 ZIP 可阅读完整原稿。","sub stack"));
    for(const row of rows.slice(0,6))node.append(textNode("p",row[0]+" "+row[1]+" · "+row[3],"sub stack"));
    for(const asset of cards.slice(0,6))node.append(button(asset.title,()=>{go("assets");showAsset(asset.id,true)}));
  }
}
function renderKnowledgeConnection() {
  const mount=!!mountedKnowledge;
  $("kbConnectionStatus").textContent=mount?"已连接 V2.1 原稿 · 28 份 · 本机保存":"V2.1 已发布目录 · 28 份索引；原稿可在此连接";
  $("unmountKnowledge").hidden=!mount;
  renderKnowledgeDoc();
}
function knowledgeFor(brief,asset) {
  const platformsToDoc={douyin:"KB-08",xiaohongshu:"KB-09",wechat:"KB-10"};
  const ids=[...new Set(["KB-01","KB-04","KB-05","KB-06","KB-07","KB-03/00",asset?.source,platformsToDoc[brief.platform],"KB-11","QA-01"].filter(Boolean))];
  return {revision:ZH_KB.revision,files:ids.map(id=>({id,...ZH_KB.docs[id],mounted:!!mountedKnowledge?.docs[id]}))};
}
function knowledgeSnapshot(current, ids) {
  return {
    ...current,
    files:current.files.map(file=>({
      ...file,
      rows:Object.values(seed).flat().filter(row=>row[4]===file.id&&ids.has(row[0]))
        .map(row=>({id:row[0],title:row[1],description:row[3]}))
    }))
  };
}
async function sourceFile(entry) {
  const blob=entry.blob||(await read("files",entry.id))?.blob||sources.find(item=>item.id===entry.id)?.blob;
  if(!blob)throw new Error("缺少原件 "+entry.name+"，请先从旧备份恢复。");
  return blob;
}
async function sendSkillPacket(record) {
  const btn=$("sendSkill");
  btn.disabled=true;
  try {
    const current=record.task;
    if(!["douyin","xiaohongshu","wechat"].includes(current.platform))throw new Error("请选择一个具体平台再交接");
    if(!current.audience||current.audience==="受众待识别")throw new Error("请在任务页填写目标受众后重新诊断");
    const zip=new JSZip(), attached=[], seen=new Set();
    const original=[...current.sources,...(current.account?.sources.filter(source=>source.active)||[])];
    let total=0;
    for(const entry of original){
      if(seen.has(entry.id))continue;
      seen.add(entry.id);
      const blob=await sourceFile(entry);
      total+=blob.size;
      if(total>PACKAGE_LIMIT)throw new Error("任务原件合计大小超出 96 MiB，请减少原件");
      const bytes=await blob.arrayBuffer(), sha=await sha256(bytes);
      const path="originals/"+entry.id+"."+entry.ext;
      zip.file(path,bytes);
      attached.push({id:entry.id,path,name:entry.name,type:blob.type,size:blob.size,sha256:sha});
    }
    const scope=knowledgeSnapshot(current.knowledge||knowledgeFor(current,current.asset),new Set([current.type,current.goal,current.format,current.mode,record.strategy.assetId]));
    const selectedKnowledge=[];
    if(mountedKnowledge?.revision===scope.revision&&current.asset?.source&&mountedKnowledge.docs[current.asset.source]){
      const id=current.asset.source, path="knowledge/"+id.replace("/","-")+".md";
      const content=mountedKnowledge.docs[id];
      zip.file(path,content);
      selectedKnowledge.push({id,path,sha256:ZH_KB.docs[id].sha256});
    }
    const request={
      format:HANDOFF,id:uid(),workflow:record.workflow,recordId:record.id||null,
      revision:record.version||null,
      task:current,strategy:record.strategy,rows:record.rows,knowledge:scope,
      attachments:attached,selectedKnowledge
    };
    zip.file("manifest.json",JSON.stringify(request,null,2));
    const instructions=[
      "使用当前已安装的 spoken-script-engine。先核读本任务现有资料与阶段，再策划首屏候选。",
      "保留工作台的任务ID、客户决定和资料出处。把原件与摘录用于论证，区分验收演示、已有数据和未知。",
      "请先比较至少两个不同机制，产出可独立审读的封面主副标题、前八秒与首镜。当前为首屏审读阶段。",
      "",current.asset?.prompt||"",current.draft||"",
      ...record.rows.map(row=>row[0]+"\n"+row[1])
    ].filter(Boolean).join("\n\n");
    zip.file("request.txt",instructions);
    downloadBlob("Zhiyan_Skill_Request_"+request.id+".zip",await zip.generateAsync({type:"blob",compression:"DEFLATE"}));
    $("deliveryState").textContent="已导出当前内容、所选知识引用和 "+attached.length+" 份原文件。";
  }catch(error){$("deliveryState").textContent="无法交接 · "+error.message}
  finally{btn.disabled=false}
}
async function saveContentRevision(record,oldRows) {
  const action=$("saveContentRevision");
  action.disabled=true;
  try {
    if(JSON.stringify(record.rows)===JSON.stringify(oldRows)){
      $("deliveryState").textContent="内容未修改。";return;
    }
    const draft=structuredClone(record);
    const next=await write(["records"],(tx,set)=>{
      const store=tx.objectStore("records");
      const request=store.index("workflow").getAll(draft.workflow);
      request.onsuccess=()=>{
        const version=1+Math.max(0,...request.result.map(item=>item.version));
        const item={...draft,id:uid(),version,createdAt:new Date().toISOString()};
        store.add(item);set(item);
      };
    });
    records.push(next);renderHistory();renderDelivery(next);
    $("deliveryState").textContent="已保存当前字段 · V"+next.version;
  }catch(error){$("deliveryState").textContent="保存失败 · "+error.message}
  finally{action.disabled=false}
}
function openReturnZipFile(entry,max,description){
  if(!entry||entry.dir||!Number.isSafeInteger(entry._data?.uncompressedSize)||entry._data.uncompressedSize>max)
    throw new Error(description+"缺失或超过大小限制");
  return entry;
}
async function importSkillReturn(file) {
  if(file.size>PACKAGE_LIMIT+MANIFEST_LIMIT)throw new Error("返回包体积过大");
  const zip=await JSZip.loadAsync(await file.arrayBuffer());
  const value=JSON.parse(await openReturnZipFile(zip.file("manifest.json"),MANIFEST_LIMIT,"返回清单").async("string"));
  if(value.format!==RETURN||!goodID(value.id)||typeof value.taskName!=="string"||!goodID(value.workflow)||
      !Array.isArray(value.attachments)||value.attachments.length>60||!Array.isArray(value.panel?.candidates)||
      value.panel.candidates.length<2||value.panel.candidates.length>30||!Array.isArray(value.rows)||
      !value.rows.every(row=>Array.isArray(row)&&row.length===2&&row.every(item=>typeof item==="string")))throw new Error("返回结构无效");
  const ids=new Set();
  const sheets=["id","platform","cover_main","cover_sub","hook","suspense"];
  if(!value.panel.candidates.every(row=>row&&sheets.every(key=>typeof row[key]==="string")&&typeof row.first_shot?.visual==="string"))
    throw new Error("首屏面板缺少必要字段");
  const files=[];
  let total=0;
  for(const row of value.attachments){
    if(!row||!goodID(row.id)||ids.has(row.id)||typeof row.name!=="string"||typeof row.type!=="string"||
       !new RegExp("^originals/"+row.id+"\\.[a-z0-9]+$").test(row.path)||!/^[a-f0-9]{64}$/.test(row.sha256))throw new Error("原件索引无效");
    const entry=openReturnZipFile(zip.file(row.path),maxFile,"原件");
    total+=entry._data.uncompressedSize;
    if(total>PACKAGE_LIMIT)throw new Error("原件合计超出限制");
    const bytes=await entry.async("uint8array");
    if(bytes.length!==row.size||await sha256(bytes)!==row.sha256)throw new Error("原件校验不符："+row.name);
    ids.add(row.id);
    files.push({id:"skill:"+value.id+":"+row.id,blob:new Blob([bytes],{type:row.type})});
  }
  await write(["settings","files"],tx=>{
    tx.objectStore("settings").put({...value,id:"skill-return:"+value.id,returnId:value.id});
    for(const item of files)tx.objectStore("files").put(item);
  });
  await refreshReturns();
}
async function refreshReturns() {
  mountedReturns=(await read("settings")).filter(item=>item.id.startsWith("skill-return:"));
  renderSkillReturns();
}
function renderSkillReturns() {
  const node=$("returnList");
  node.replaceChildren();
  if(!mountedReturns.length){node.append(textNode("p","还没有导入的首屏候选。","empty"));return}
  for(const item of [...mountedReturns].reverse()){
    const box=textNode("article",undefined,"card stack");
    box.append(textNode("h2",item.taskName),textNode("p","首屏审读候选 · 尚需内容评审 · "+(item.asset?.id||"未选模板"),"sub"));
    const note=textNode("p",item.knowledgeRevision+" · "+item.attachments.length+" 份可下载原件","sub");
    box.append(note);
    if(item.asset?.prompt){
      const detail=textNode("details",undefined,"stack");
      detail.append(textNode("summary","查看模板与变量"),textNode("p",item.asset.source+" · "+item.asset.revision,"sub"),
        textNode("p",item.asset.prompt,"asset-preview"));
      box.append(detail);
    }
    for (const original of item.attachments) box.append(button("下载原件 "+original.name,async()=>{
      const entry=await read("files","skill:"+item.returnId+":"+original.id);
      if(entry?.blob)downloadBlob(original.name,entry.blob);
    }));
    const current=textNode("details",undefined,"stack");
    current.append(textNode("summary","查看交接时的当前字段"));
    for(const [label,body] of item.rows)current.append(textNode("p",label+"\n"+body,"asset-preview"));
    box.append(current);
    const cards=textNode("div",undefined,"cards stack");
    for(const [index,row] of item.panel.candidates.entries()){
      const card=textNode("section",undefined,"strategy");
      card.append(textNode("h3","候选 "+(index+1)+" · "+(platforms[row.platform]||row.platform)));
      for(const [label,value] of [["封面主标题",row.cover_main],["封面副标题",row.cover_sub],["0–3 秒",row.hook],["3–8 秒",row.suspense],["首镜",row.first_shot.visual]]){
        card.append(textNode("p",label+" · "+value));
      }
      card.append(button("导出候选 TXT",()=>download(row.id+".txt",
        [row.cover_main,row.cover_sub,row.hook,row.suspense,row.first_shot.visual].join("\n"),"text/plain;charset=utf-8")));
      cards.append(card);
    }
    box.append(cards);node.append(box);
  }
}
function routeStart() {
  const encoded=location.hash.slice(1);
  if(encoded.startsWith("asset/")){
    let id;
    try{id=decodeURIComponent(encoded.slice(6))}catch{}
    if(cardsById.has(id)){go("assets");showAsset(id);return}
  }
  go("task");
}

setOptions("assetKind","全部位置",[...new Set(ZH_ASSETS.map(item=>item.kind))].map(key=>[key,key]));
setOptions("assetSector","全部赛道",[...new Set(ZH_ASSETS.map(item=>item.sector))].map(key=>[key,key]));
setOptions("knowledgeDoc","选择知识模块",Object.entries(ZH_KB.docs).map(([key,meta])=>[key,key+" · "+meta.title]));
for(const id of ["assetKind","assetSector","assetQuery"])$(id).addEventListener("input",renderAssets);
$("knowledgeDoc").onchange=renderKnowledgeDoc;
$("pickKnowledge").onclick=()=>$("knowledgeZip").click();
$("knowledgeZip").onchange=async event=>{
  const input=event.target, file=input.files[0];
  if(!file)return;
  $("pickKnowledge").disabled=true;
  try{await mountKnowledge(file)}
  catch(error){$("kbConnectionStatus").textContent="连接失败 · "+error.message}
  finally{input.value="";$("pickKnowledge").disabled=false}
};
$("unmountKnowledge").onclick=async ()=>{
  await write(["settings"],tx=>tx.objectStore("settings").delete(KB_ID));
  mountedKnowledge=null;renderKnowledgeConnection();
};
$("pickReturn").onclick=()=>$("skillReturn").click();
$("skillReturn").onchange=async event=>{
  const input=event.target,file=input.files[0];
  if(!file)return;
  $("pickReturn").disabled=true;
  try{await importSkillReturn(file);$("returnStatus").textContent="首屏候选与原件已保存到本地"}
  catch(error){$("returnStatus").textContent="导入失败 · "+error.message}
  finally{input.value="";$("pickReturn").disabled=false}
};
window.addEventListener("hashchange",routeStart);
document.querySelector("aside").addEventListener("click",event=>{
  const nav=event.target.closest("[data-page]");
  if(nav&&nav.dataset.page!=="assets"&&location.hash.startsWith("#asset/"))history.replaceState(null,"",location.pathname+location.search);
});
init();
launchWorkspace();
Promise.all([read("settings",KB_ID),refreshReturns()]).then(([value])=>{mountedKnowledge=value?.revision===ZH_KB.revision?value:null;renderKnowledgeConnection()}).catch(()=>{});

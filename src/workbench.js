const seed=ZH_KB.catalog;
const ruleSeed=[
{id:"DY-A01",platform:"douyin",name:"推荐算法公开机制",date:"2026-06-15",status:"公开机制",summary:"公开多兴趣、长尾和长期兴趣建模；不公开固定创作者权重。",url:"https://trust.douyin.com/article/93621781506974510?channel=transparency&enter_from=channel_page"},
{id:"DY-R01",platform:"douyin",name:"内容标识使用规范",date:"2026-05-11",status:"生效规则",summary:"AI生成、个人观点、转载、营销推广和虚构演绎等适用内容需标识。",url:"https://trust.douyin.com/article/7151778480801102"},
{id:"XHS-R01",platform:"xiaohongshu",name:"电商买手管理总则",date:"2026-11-07",status:"生效规则",summary:"买手与相关电商推广主体须保证内容真实准确，禁止虚假宣传和违规导流。",url:"https://school.xiaohongshu.com/rule/detail/157/119982"},
{id:"XHS-R02",platform:"xiaohongshu",name:"带货行为虚假宣传管理规范",date:"2026-04-11",status:"生效规则",summary:"禁止虚假效果、过度承诺和误导性宣传。",url:"https://school.xiaohongshu.com/rule/detail/119749"},
{id:"XHS-R03",platform:"xiaohongshu",name:"规则中心最新公告",date:"2026-11-29",status:"动态清单",summary:"11月26日专项治理已生效；11月27日订单风险规则当时仍在公示期。",url:"https://school.xiaohongshu.com/rule/list/134"},
{id:"XHS-R04",platform:"xiaohongshu",name:"交易导流违规管理细则",date:"2026-09-18",status:"生效规则",summary:"针对绕开平台交易的导流行为；具体适用主体和场景以规则原文为准。",url:"https://school.xiaohongshu.com/rule/list/106"},
{id:"XHS-R05",platform:"xiaohongshu",name:"电子资源类商品管理规范",date:"2026-02-10",status:"生效规则",summary:"电子资源宣传、演示、权益、有效期和交付应一致；AI软件/SaaS类目需另行确认适用性。",url:"https://school.xiaohongshu.com/rule/detail/26/119683"},
{id:"WX-A01",platform:"wechat",name:"视频号公开推荐机制",date:"2025-05-22",status:"公开机制",summary:"官方监管材料确认好友推荐与算法推荐双重机制，未披露内部权重。",url:"https://www.cac.gov.cn/2025-05/22/c_1749536203490537.htm"},
{id:"WX-R01",platform:"wechat",name:"视频号运营规范",date:"动态文档",status:"需人工复核",summary:"官方动态规则入口本轮未能完整读取；发布前需人工复核。",url:"https://weixin.qq.com/cgi-bin/readtemplate?t=weixin_agreement&s=video"},
{id:"GEN-R01",platform:"general",name:"短视频六类必选标注",date:"2026-05-12",status:"监管要求",summary:"虚构演绎、AI生成、营销信息、转载、个人观点、无需标注。",url:"https://www.cac.gov.cn/2026-05/12/c_1780328273108117.htm"},
{id:"GEN-R02",platform:"general",name:"AI生成合成内容标识办法",date:"2025-09-01",status:"施行要求",summary:"按适用情形执行显式与隐式标识要求。",url:"https://www.cac.gov.cn/2025-03/14/c_1743654685896173.htm"}
];
let volatileStore={},db=load(),lib="types",edit=-1,task=null,chosen=0,choices=[];
function load(){try{let x=JSON.parse(window.localStorage.getItem("zyV2"));if(x)return knowledgeData(x)}catch(e){try{if(volatileStore.zyV2)return JSON.parse(volatileStore.zyV2)}catch(_){}}return {baseRevision:ZH_KB.revision,catalog:structuredClone(seed),rules:structuredClone(ruleSeed),files:[],custom:[]}}
function save(){let raw=JSON.stringify(db);try{window.localStorage.setItem("zyV2",raw);$("saveState").textContent="本地已保存"}catch(e){volatileStore.zyV2=raw;$("saveState").textContent="当前会话临时保存"}}
function $(id){return document.getElementById(id)}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function go(p){document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));$("p-"+p).classList.add("active");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===p));if(p==="library"){renderLib();renderKnowledgeConnection()}if(p==="assets")renderAssets();if(p==="handoff")renderSkillReturns();if(p==="rules")renderRules();if(p==="files")renderFiles();if(p==="accounts")renderAccounts();if(p==="history"){renderHistory();refresh().catch(error=>console.warn(error))}window.scrollTo(0,0)}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>go(b.dataset.page));
function options(id,key,sel){$(id).innerHTML="";db.catalog[key].forEach(r=>$(id).add(new Option(r[1]+" · "+r[0],r[0])));if(sel)$(id).value=sel}
function init(){options("goal","goals","G05");options("goal2","goals");$("goal2").insertBefore(new Option("不设置",""),$("goal2").firstChild);options("mtype","types","M04");options("format","formats","F-V01");options("mode","modes","D02");options("dType","types","M13");options("dStrategy","strategies","S05");options("dStrategy2","strategies");$("dStrategy2").insertBefore(new Option("不设置",""),$("dStrategy2").firstChild);options("dFormat","formats","F-T07");renderHome();renderLib();renderRules();renderFiles()}
function renderHome(){$("nTypes").textContent=db.catalog.types.length;$("nFormats").textContent=db.catalog.formats.length;$("nModes").textContent=db.catalog.modes.length;let list=[["营销基础",db.catalog.psych.length],["营销类型",db.catalog.types.length],["营销策略",db.catalog.strategies.length],["内容形式",db.catalog.formats.length],["决策模式",db.catalog.modes.length]];$("kbStatus").innerHTML=list.map(x=>`<div class="between" style="padding:7px 0;border-bottom:1px solid var(--line)"><span>${x[0]}</span><b>${x[1]} 条</b></div>`).join("");$("ruleSummary").innerHTML=db.rules.slice(0,4).map(r=>`<div class="between" style="padding:7px 0;border-bottom:1px solid var(--line)"><span><b>${esc(r.name)}</b><small style="display:block;color:var(--muted)">${esc(r.platform)} · ${esc(r.date)}</small></span><span class="pill ${r.status.includes("复核")?"review":"active"}">${esc(r.status)}</span></div>`).join("")}
function setLib(k){lib=k;document.querySelectorAll("#tabs .tab").forEach(t=>t.classList.toggle("active",t.dataset.lib===k));renderLib()}
document.querySelectorAll("#tabs .tab").forEach(t=>t.onclick=()=>setLib(t.dataset.lib));
function renderLib(){let arr=db.catalog[lib],q=($("search").value||"").toLowerCase(),filtered=arr.filter(r=>r.join(" ").toLowerCase().includes(q));$("count").textContent=`${filtered.length} / ${arr.length} 条`;$("libBody").innerHTML=filtered.map(r=>{let i=arr.indexOf(r),builtIn=seed[lib].some(row=>row[0]===r[0]);return `<tr><td><b>${esc(r[0])}</b></td><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td><div class="row">${builtIn?"":`<button class="btn sm" onclick="editItem(${i})">编辑</button>`}<button class="btn sm" onclick="copyItem(${i})">复制为本地</button>${builtIn?"":`<button class="btn sm danger" onclick="deleteItem(${i})">删除</button>`}</div></td></tr>`}).join("")||'<tr><td colspan="5" class="empty">没有匹配条目</td></tr>'}
function editItem(i=-1){edit=i;let r=i<0?["","","",""]:db.catalog[lib][i];$("modalTitle").textContent=i<0?"新增知识条目":"编辑知识条目";$("eId").value=r[0];$("eName").value=r[1];$("eCat").value=r[2];$("eDesc").value=r[3];$("eSource").value=r[4]||"";$("modal").classList.add("show")}
function closeModal(){$("modal").classList.remove("show")}
function saveItem(){let id=$("eId").value.trim(),name=$("eName").value.trim(),arr=db.catalog[lib];if(!id||!name)return alert("ID和名称必填");if(arr.some((r,i)=>r[0]===id&&i!==edit))return alert("ID必须唯一");let row=[id,name,$("eCat").value.trim(),$("eDesc").value.trim(),$("eSource").value.trim()];if(edit<0)arr.push(row);else arr[edit]=row;save();closeModal();renderLib();initSelects();renderHome()}
function deleteItem(i){if(!confirm("删除此本地演示条目？正式版采用软删除并检查引用。"))return;db.catalog[lib].splice(i,1);save();renderLib();initSelects();renderHome()}
function copyItem(i){let r=[...db.catalog[lib][i]];r[0]+="-COPY-"+uid().slice(0,8);r[1]+="（副本）";db.catalog[lib].push(r);save();renderLib();initSelects();renderHome()}
function initSelects(){options("goal","goals","G05");options("mtype","types","M04");options("format","formats","F-V01");options("mode","modes","D02");options("dType","types","M13");options("dStrategy","strategies","S05");options("dFormat","formats","F-T07")}
function loadSample(){if(taskPending||deliveryPending)return;resetWork();$("taskName").value="AI视频系统获客内容";$("goal").value="G05";$("mtype").value="M04";$("format").value="F-V01";$("mode").value="D02";$("platform").value="douyin";$("audience").value="中小型电商企业老板 / 个人电商经营者";$("barrier").value="人手少、制作慢、成本高，想提高产能但不敢增加预算";$("offer").value="AI视频制作与剪辑工作流系统";$("proof").value="demo";$("goal2").value="G01";$("awareness").value="问题意识";$("draft").value="很多电商老板在用 AI 做视频。我们做了一套 AI 视频制作工作流，可以按任务调用工具和模板。现在系统已经可以演示，但没有客户实测数据。";$("cta").value="查看真实工作流演示，再判断是否适合自己的业务"}
function saveDIY(){let n=prompt("为自定义决策模式命名：","我的营销组合模式");if(!n)return;let id="D-CUSTOM-"+Date.now();db.catalog.modes.push([id,n,"用户自定义","用户DIY组合："+$("dType").value+" / "+$("dFormat").value]);save();initSelects();renderHome();alert("已保存为本地自定义模式")}
function renderRules(){let p=document.querySelector("#ruleTabs .tab.active")?.dataset.p||"all",arr=db.rules.filter(r=>p==="all"||r.platform===p);$("ruleList").innerHTML=arr.map(r=>`<div class="file"><div class="info"><div class="between"><strong>${esc(r.name)}</strong><span class="pill ${r.status.includes("复核")?"review":"active"}">${esc(r.status)}</span></div><small>${esc(r.platform)} · ${esc(r.date)}</small><p class="sub">${esc(r.summary)}</p><a href="${esc(safeURL(r.url)||"#")}" target="_blank" rel="noopener">查看来源</a></div><button class="btn sm" onclick="editRule('${r.id}')">编辑</button></div>`).join("")}
document.querySelectorAll("#ruleTabs .tab").forEach(t=>t.onclick=()=>{document.querySelectorAll("#ruleTabs .tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");renderRules()});
function editRule(id){let r=db.rules.find(x=>x.id===id),v=prompt("修改摘要（修改后自动标记待复核）",r.summary);if(v===null)return;r.summary=v;r.status="修改后待复核";save();renderRules()}
function renderFiles(){$("fileList").innerHTML=db.files.map((f,i)=>`<div class="file"><div class="info"><strong>${esc(f.name)}</strong><small>${esc(f.type)} · ${f.text.length}字符 · ${esc(f.status)}</small></div><button class="btn sm" onclick="editFile(${i})">编辑</button><button class="btn sm danger" onclick="deleteFile(${i})">删除</button><button class="btn sm" onclick="downloadDoc(${i})">导出</button></div>`).join("")||'<div class="empty">尚未上传资料。支持 TXT / MD / JSON。</div>'}
$("uploads").addEventListener("change",async e=>{for(let f of e.target.files){db.files.push({name:f.name,type:f.name.split(".").pop().toUpperCase(),text:await f.text(),status:"待审核"})}save();renderFiles();e.target.value=""});
function downloadDoc(i){let f=db.files[i];download(f.name,f.text,"text/plain;charset=utf-8")}
function editFile(i){let t=prompt("编辑资料正文",db.files[i].text);if(t===null)return;db.files[i].text=t;db.files[i].status="修改后待复核";save();renderFiles()}
function deleteFile(i){if(!confirm("删除本地演示资料？"))return;db.files.splice(i,1);save();renderFiles()}
function download(name,text,mime="application/json"){let a=document.createElement("a"),u=URL.createObjectURL(new Blob([text],{type:mime}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
const platforms={douyin:"抖音",xiaohongshu:"小红书",wechat:"微信视频号",multi:"多平台适配",none:"暂不指定"};
const access={
  douyin:["https://developer.open-douyin.com/capacity-center-page/capacity-detail/7180284622729658424","抖音开放平台","账号数据能力按主体、应用类型、用途及授权范围申请。作品列表与单作品指标分别验收。"],
  xiaohongshu:["https://creator.xiaohongshu.com/","小红书创作服务平台","通用创作者内容和指标接口待核验，可先上传本人账号的资料。"],
  wechat:["https://channels.weixin.qq.com/","视频号助手","通用历史作品与账号指标接口待核验，可先上传本人账号的资料。"]
};
const roles=["内容来源","视觉参考","营销证据"];
const categories=["定位与受众","历史作品","运营数据","品牌规范"];
const focusLabels={"":"待确认",trust:"信任与专业度",compare:"方案比较与筛选",learn:"认知与误区",lead:"有效咨询与转化"};
const controls={name:"taskName",goal:"goal",goal2:"goal2",type:"mtype",format:"format",mode:"mode",platform:"platform",audience:"audience",awareness:"awareness",barrier:"barrier",offer:"offer",proof:"proof",cta:"cta",draft:"draft"};
const stores=["accounts","records","files","settings"];
let databasePromise,accounts=[],records=[],sources=[],editingAccount=null,workflow=uid(),diagnosisSignature="",folder=null;
let taskPending=false,accountPending=false,deliveryPending=false,importPending=false;
let sourceUrl=null,previewRevision=0;
const option=(text,value,selected)=>'<option value="'+esc(value)+'"'+(value===selected?" selected":"")+'>'+esc(text)+'</option>';
const inputSnapshot=()=>Object.fromEntries(Object.entries(controls).map(([key,el])=>[key,$(el).value.trim()]));
const withoutBlobs=entries=>entries.map(({blob,...entry})=>structuredClone(entry));
function database(){
  if(!databasePromise){
    databasePromise=new Promise((resolve,reject)=>{
      const request=indexedDB.open("zhiyan-workbench",1);
      request.onupgradeneeded=()=>{
        for(const name of stores)request.result.createObjectStore(name,{keyPath:"id"});
        request.transaction.objectStore("records").createIndex("workflow","workflow");
      };
      request.onsuccess=()=>{
        request.result.onversionchange=()=>{request.result.close();databasePromise=null};
        resolve(request.result);
      };
      request.onerror=()=>reject(request.error);
      request.onblocked=()=>reject(new Error("请关闭正使用旧版数据的窗口"));
    });
    databasePromise.catch(()=>{databasePromise=null});
  }
  return databasePromise;
}
const requestResult=request=>new Promise((resolve,reject)=>{
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
});
async function read(name,key){
  const conn=await database(),store=conn.transaction(name).objectStore(name);
  return requestResult(key===undefined?store.getAll():store.get(key));
}
async function write(names,handler){
  const conn=await database();
  return new Promise((resolve,reject)=>{
    const tx=conn.transaction(names,"readwrite");
    let result,failure;
    const set=value=>{result=value};
    const abort=error=>{failure=error;tx.abort()};
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(failure||tx.error||new Error("写入中断"));
    try{handler(tx,set,abort)}catch(error){abort(error)}
  });
}
function storeBlobs(tx,input){
  for(const s of input)if(s.blob)tx.objectStore("files").put({id:s.id,blob:s.blob});
}
async function refresh(){
  [accounts,records]=await Promise.all([read("accounts"),read("records")]);
  updateAccountSelect();
  renderAccounts();
  renderHistory();
}
function updateAccountSelect(){
  const current=$("taskAccount").value;
  $("taskAccount").innerHTML=option("暂不选择 · 归入其他","","")+accounts.map(a=>option(a.name+" · "+platforms[a.platform],a.id,current)).join("");
  accountHint();
}
function accountHint(){
  const a=accounts.find(x=>x.id===$("taskAccount").value);
  $("taskAccountHint").textContent=a?"本次使用「"+a.name+"」的档案 · "+a.sources.filter(s=>s.active).length+" 份启用资料":"未选账号的交付归入「其他」。";
}
function selectAccount(){
  const a=accounts.find(x=>x.id===$("taskAccount").value);
  if(a)$("platform").value=a.platform;
  accountHint();
}
function resetWork(){
  task=null;choices=[];chosen=0;sources=[];workflow=uid();diagnosisSignature="";
  selectedAsset=null;renderTaskAsset();
  $("taskAccount").value="";
  $("taskResult").innerHTML="";
  $("decisionResult").innerHTML='<div class="empty">请先完成任务诊断。</div>';
  $("delivery").innerHTML='<div class="empty">请先完成任务诊断和策略选择。</div>';
  $("taskIntakeStatus").textContent="";
  accountHint();renderSources(false);
}
function newTask(){
  if(taskPending||deliveryPending)return;
  resetWork();
  const defaults={platform:"douyin",goal:"G05",type:"M04",format:"F-V01",mode:"D02",awareness:"待识别",proof:"none"};
  for(const [key,el] of Object.entries(controls))$(el).value=defaults[key]||"";
  go("task");$("taskName").focus();
}
function fileEntries(input){return Array.from(input,file=>({file,path:file.webkitRelativePath||file.name}))}
async function ingest(entries,target,status,category){
  const skips=[],queue=[];
  let count=target.length;
  for(const {file,path} of entries){
    const existing=target.find(s=>s.path===path);
    if(existing?.modified===file.lastModified&&existing.size===file.size)continue;
    if(!supported.has(extOf(path))){skips.push("格式不支持 · "+path);continue}
    if(!file.size||file.size>maxFile){skips.push("空文件或超过 20 MB · "+path);continue}
    if(count===30&&!existing){skips.push("已达 30 份 · "+path);continue}
    if(queue.some(x=>x.path===path))continue;
    if(!existing)count++;
    queue.push({file,path,existing});
  }
  for(const [i,entry] of queue.entries()){
    status.textContent="读取 "+(i+1)+" / "+queue.length+" · "+entry.path;
    const doc=await readSource(entry.file,entry.path,category);
    if(entry.existing){
      const old=entry.existing;
      Object.assign(doc,{category:old.category,role:old.role,active:old.active});
      target[target.indexOf(old)]=doc;
    }else target.push(doc);
  }
  status.textContent=(queue.length?"已处理 "+queue.length+" 个文件。":"没有新增文件。")+
    (skips.length?" 跳过 "+skips.length+" 个。"+skips.slice(0,3).join("；"):"");
}
async function addFiles(entries,isAccount=false){
  if(isAccount?accountPending:taskPending)return;
  if(isAccount){accountPending=true;$("saveAccount").disabled=true}
  else{taskPending=true;$("diagnoseButton").disabled=true}
  try {
    await ingest(entries,isAccount?editingAccount.sources:sources,$(isAccount?"accountStatus":"taskIntakeStatus"),isAccount?$("accountCategory").value:null);
    renderSources(isAccount);
  } finally{
    if(isAccount){accountPending=false;$("saveAccount").disabled=false}
    else{taskPending=false;$("diagnoseButton").disabled=false}
  }
}
function sourceStatus(s){
  if(s.note)return s.status==="ready"?"已提取 · 有人工摘录":"已补充人工摘录";
  return s.status==="ready"?"已提取文字":s.status==="visual"?"可预览 · 可补充视觉说明":"待补摘录";
}
function renderSources(isAccount){
  const target=isAccount?editingAccount.sources:sources;
  const groups=isAccount?categories:roles;
  const container=$(isAccount?"accountSources":"taskSources");
  container.innerHTML=target.map((s,i)=>`<div class="file source-row" data-source="${i}"><div class="info"><strong>${esc(s.path)}</strong><small>${sourceStatus(s)} · ${esc(s.ext.toUpperCase())}${s.details?" · "+esc(s.details):""}</small></div><div class="row">
  <label><input type="checkbox" data-usage="active" ${s.active?"checked":""}> ${isAccount?"供任务调用":"纳入本次"}</label>
  <select class="source-use" data-usage="${isAccount?"category":"role"}" aria-label="${isAccount?"资料分类":"资料用途"}">${groups.map(role=>option(role,role,isAccount?s.category:s.role)).join("")}</select>
  <button class="btn sm" data-source-action="preview">查看 / 摘录</button><button class="btn sm" data-source-action="remove">移除</button></div></div>`).join("");
  container.onclick=event=>{
    const btn=event.target.closest("[data-source-action]");
    if(!btn||(isAccount?accountPending:taskPending))return;
    const i=Number(btn.closest("[data-source]").dataset.source);
    if(btn.dataset.sourceAction==="remove"){target.splice(i,1);renderSources(isAccount);return}
    showSource(target[i],()=>renderSources(isAccount));
  };
  container.onchange=event=>{
    const el=event.target,key=el.dataset.usage;
    if(key)target[Number(el.closest("[data-source]").dataset.source)][key]=key==="active"?el.checked:el.value;
  };
}
async function showSource(s,onChange){
  const revision=++previewRevision;
  if(sourceUrl){URL.revokeObjectURL(sourceUrl);sourceUrl=null}
  $("sourceTitle").textContent=s.path;
  const image=s.status==="visual";
  $("sourcePreview").innerHTML=`<p class="sub">${sourceStatus(s)} · ${esc(s.details)}</p>${image?'<img id="previewImage" alt="上传的原稿" hidden>':""}<div id="originalDownload"></div>
  ${s.sections.length?`<pre>${esc(s.sections.map(item=>item.location+"\n"+item.text).join("\n\n"))}</pre>`:""}
  ${onChange?`<form class="field stack" id="sourceNoteForm"><label for="noteLocation">来源位置（选填）</label><input id="noteLocation" maxlength="100" value="${esc(s.location)}" placeholder="例如第 5 页、图中央"><label for="sourceNote">${image?"视觉观察 / 使用要求":"人工摘录 / 关键信息"}</label><textarea id="sourceNote" maxlength="3000" placeholder="填写这次想采用的信息。">${esc(s.note)}</textarea><button class="btn primary" type="submit">保存摘录</button></form>`:s.note?`<p class="notice">${esc(s.location||"人工摘录")} · ${esc(s.note)}</p>`:""}`;
  if(onChange)$("sourceNoteForm").onsubmit=event=>{
    event.preventDefault();s.note=$("sourceNote").value.trim();s.location=$("noteLocation").value.trim();
    $("sourceDialog").close();onChange();
  };
  if(!$("sourceDialog").open)$("sourceDialog").showModal();
  try{
    const binary=s.blob||(await read("files",s.id))?.blob;
    if(!binary||revision!==previewRevision||!$("sourceDialog").open)return;
    sourceUrl=URL.createObjectURL(binary);
    const a=document.createElement("a");a.href=sourceUrl;a.download=s.name;a.textContent="下载原文件";$("originalDownload").append(a);
    if(image){$("previewImage").src=sourceUrl;$("previewImage").hidden=false}
  }catch(error){console.warn(error)}
}
function renderFolder(){
  $("connectFolder").hidden=Boolean(folder);
  $("connectFolder").disabled=typeof window.showDirectoryPicker!=="function";
  $("refreshFolder").hidden=!folder;$("disconnectFolder").hidden=!folder;
  $("folderStatus").textContent=folder?folder.name+" · 扫描时按需读取":"需要支持目录授权的浏览器。也可一次性选取文件夹。";
}
async function scanFolder(){
  if(!folder||taskPending)return;
  const selected=folder,target=sources;
  try{
    const mode={mode:"read"};
    if(await selected.queryPermission(mode)!=="granted"&&await selected.requestPermission(mode)!=="granted"){
      $("folderStatus").textContent="读取权限未开放，可重新授权或手动导入。";return;
    }
    const entries=[];
    const walk=async(directory,prefix)=>{
      for await(const [name,child] of directory.entries()){
        if(entries.length>=120)break;
        if(name.startsWith("."))continue;
        if(child.kind==="directory")await walk(child,prefix+name+"/");
        else if(supported.has(extOf(name)))entries.push({file:await child.getFile(),path:prefix+name});
      }
    };
    await walk(selected,selected.name+"/");
    if(selected===folder&&target===sources)await addFiles(entries);
  }catch(error){$("folderStatus").textContent="目录读取失败 · "+short(error.message)}
}
async function connectFolder(){
  try{
    folder=await window.showDirectoryPicker({mode:"read"});renderFolder();
    await scanFolder();
    try{await write(["settings"],tx=>tx.objectStore("settings").put({id:"folder",handle:folder}))}
    catch(error){$("folderStatus").textContent="连接仅保留于当前页面，浏览器未能保存目录授权。"}
  }catch(error){if(error.name!=="AbortError")$("folderStatus").textContent="连接失败 · "+short(error.message)}
}
async function disconnectFolder(){
  try{
    await write(["settings"],tx=>tx.objectStore("settings").delete("folder"));
    folder=null;renderFolder();$("folderStatus").textContent="已解除连接。本次已选文件仍可使用。";
  }catch(error){$("folderStatus").textContent="解除失败 · "+short(error.message)}
}

const extOf = name => name.split(".").at(-1).toLowerCase();
const supported = new Set("pdf docx pptx xlsx html htm md txt csv json png jpg jpeg webp".split(" "));
const imageTypes = new Set(["png","jpg","jpeg","webp"]);
const mimeAccept=Array.from(supported,extension=>"."+extension).join(",");
const maxFile=20*1024*1024;
const short=(value,length=200)=>String(value??"").replace(/\s+/g," ").trim().slice(0,length);
const part=(location,text)=>({location,text:text.replace(/\0/g,"").trim()});
const tags=(element,name)=>Array.from(element.getElementsByTagNameNS("*",name));
let enginePromise, pdfAssets;
class PdfAssets {
  async fetch({filename}){
    pdfAssets ||= JSON.parse($("pdfAssets").textContent);
    const bytes=pdfAssets[filename];
    if(!bytes)throw new Error("PDF 字体资源不可用");
    return Uint8Array.from(atob(bytes),c=>c.charCodeAt(0));
  }
}
function pdfModule(element){
  const bytes=Uint8Array.from(atob($(element).textContent.trim()),c=>c.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes],{type:"text/javascript"}));
}
async function pdfSections(file){
  enginePromise ||= (async()=>{
    const engine=pdfModule("pdfEngine"),worker=pdfModule("pdfWorker");
    try{
      const [api,workerAPI]=await Promise.all([import(engine),import(worker)]);
      globalThis.pdfjsWorker=workerAPI;
      return api;
    } finally{URL.revokeObjectURL(engine);URL.revokeObjectURL(worker)}
  })().catch(error=>{enginePromise=null;throw error});
  const api=await enginePromise;
  const loading=api.getDocument({data:await file.arrayBuffer(),useWasm:false,useWorkerFetch:false,BinaryDataFactory:PdfAssets});
  try{
    const doc=await loading.promise,sections=[];
    for(let i=1;i<=Math.min(doc.numPages,18);i++){
      const page=await doc.getPage(i),content=await page.getTextContent();
      const text=content.items.filter(x=>typeof x.str==="string").map(x=>x.str+(x.hasEOL?"\n":/[\x00-\x7f]$/.test(x.str)?" ":"")).join("");
      sections.push(part("第 "+i+" 页",text));
      page.cleanup();
    }
    const empty=sections.filter(x=>!x.text).length;
    return {sections,detail:"已读取 "+sections.length+" / "+doc.numPages+" 页"+(empty?" · "+empty+" 页无文本，可补录摘录":"")};
  } finally{await loading.destroy()}
}
async function readXML(zip,name,optional=false){
  const file=zip.file(name);
  if(!file&&optional)return null;
  if(!file)throw new Error("缺少文档结构 "+name);
  if(file._data?.uncompressedSize>12*1024*1024)throw new Error("文档内单项解压过大");
  const root=new DOMParser().parseFromString(await file.async("string"),"text/xml");
  if(root.querySelector("parsererror"))throw new Error("无法读取文档结构");
  return root;
}
function paragraphText(element){
  return Array.from(element.getElementsByTagName("*")).map(n=>n.localName==="t"?n.textContent:n.localName==="tab"?"\t":["br","cr"].includes(n.localName)?"\n":"").join("");
}
const relID="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
async function relationships(zip,path){
  const file=await readXML(zip,path,true);
  return new Map(file?tags(file,"Relationship").map(r=>[r.getAttribute("Id"),r.getAttribute("Target")]):[]);
}
function zipPath(prefix,target){return target.startsWith("/")?target.slice(1):prefix+"/"+target}
async function officeSections(file,ext){
  const zip=await JSZip.loadAsync(await file.arrayBuffer()),sections=[];
  if(ext==="docx"){
    const doc=await readXML(zip,"word/document.xml");
    return {sections:tags(doc,"p").map((p,i)=>part("正文段落 "+(i+1),paragraphText(p))).filter(x=>x.text).slice(0,160),detail:"最多提取 160 个非空正文段落"};
  }
  if(ext==="pptx"){
    const layout=await readXML(zip,"ppt/presentation.xml",true),rel=await relationships(zip,"ppt/_rels/presentation.xml.rels");
    const order=layout?tags(layout,"sldId").map(n=>rel.get(n.getAttributeNS(relID,"id"))).filter(Boolean).map(t=>zipPath("ppt",t)):[];
    const names=order.length?order:Object.keys(zip.files).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
    for(const [i,name] of names.slice(0,18).entries()){
      const slide=await readXML(zip,name);
      sections.push(part("幻灯片 "+(i+1),tags(slide,"p").map(paragraphText).join("\n")));
    }
    return {sections,detail:"已读取 "+sections.length+" / "+names.length+" 张幻灯片"};
  }
  const doc=await readXML(zip,"xl/workbook.xml"),rel=await relationships(zip,"xl/_rels/workbook.xml.rels"),strings=await readXML(zip,"xl/sharedStrings.xml",true);
  const shared=strings?tags(strings,"si").map(item=>tags(item,"t").map(x=>x.textContent).join("")):[];
  for(const [i,sheet] of tags(doc,"sheet").slice(0,12).entries()){
    const path=rel.get(sheet.getAttributeNS(relID,"id"))||"worksheets/sheet"+(i+1)+".xml";
    const data=await readXML(zip,zipPath("xl",path));
    const lines=tags(data,"row").slice(0,100).map(row=>tags(row,"c").slice(0,30).map(c=>{
      const type=c.getAttribute("t"),raw=tags(c,"v")[0]?.textContent;
      const val=type==="s"?shared[Number(raw)]:type==="inlineStr"?tags(c,"t").map(n=>n.textContent).join(""):raw;
      return val?(c.getAttribute("r")||"")+" "+val:"";
    }).filter(Boolean).join(" | ")).filter(Boolean);
    sections.push(part("工作表「"+sheet.getAttribute("name")+"」",lines.join("\n")));
  }
  return {sections,detail:"最多 12 个工作表，每表前 100 行、每行前 30 格，公式用缓存值"};
}
async function textSections(file,ext){
  const bytes=new Uint8Array(await file.arrayBuffer());
  let text;
  if(bytes[0]===255&&bytes[1]===254)text=new TextDecoder("utf-16le").decode(bytes);
  else if(bytes[0]===254&&bytes[1]===255)text=new TextDecoder("utf-16be").decode(bytes);
  else {
    try{text=new TextDecoder("utf-8",{fatal:true}).decode(bytes)}
    catch(error){text=new TextDecoder("gb18030").decode(bytes)}
  }
  if(["html","htm"].includes(ext)){
    const template=document.createElement("template");
    template.innerHTML=text;
    template.content.querySelectorAll("script,style,noscript,template,iframe,link,object,embed,head").forEach(n=>n.remove());
    template.content.querySelectorAll("p,div,section,li,tr,h1,h2,h3,br").forEach(n=>n.append("\n"));
    text=template.content.textContent;
  }
  const lines=text.replace(/\r\n?/g,"\n").split("\n"),sections=[];
  for(let i=0;i<Math.min(lines.length,3000);i+=25)sections.push(part("提取文本 "+(i+1)+"–"+Math.min(i+25,lines.length)+" 行",lines.slice(i,i+25).join("\n")));
  return {sections};
}
async function imageDimensions(file){
  const url=URL.createObjectURL(file),image=new Image();
  try{image.src=url;await image.decode();return image.naturalWidth+" × "+image.naturalHeight+" px"}
  finally{URL.revokeObjectURL(url)}
}
async function readSource(file,path,category){
  const ext=extOf(path),visual=imageTypes.has(ext);
  const source={id:uid(),name:file.name,path,ext,category,role:visual?"视觉参考":"内容来源",active:true,
    status:"needs-note",note:"",location:"",size:file.size,modified:file.lastModified,details:"",sections:[],blob:file};
  try {
    if(visual){source.details=await imageDimensions(file);source.status="visual";return source}
    const parsed=await (ext==="pdf"?pdfSections(file):["docx","pptx","xlsx"].includes(ext)?officeSections(file,ext):textSections(file,ext));
    let remaining=26000,clipped=false;
    for(const item of parsed.sections){
      if(item.text.length>remaining)clipped=true;
      if(item.text&&remaining)source.sections.push({...item,text:item.text.slice(0,remaining)});
      remaining=Math.max(0,remaining-item.text.length);
    }
    source.status=source.sections.length?"ready":"needs-note";
    source.details=[parsed.detail,clipped?"已保留前 26,000 字，后续可补录摘录":""].filter(Boolean).join(" · ");
  }catch(error){source.details=short(error.message,150)}
  return source;
}

function safeURL(raw){
  if(!raw)return "";
  try{const u=new URL(raw);return ["http:","https:"].includes(u.protocol)&&!u.username&&!u.password?u.href:""}
  catch(error){return ""}
}
function renderAccounts(){
  const platform=$("accountPlatformFilter").value;
  const items=accounts.filter(a=>!platform||a.platform===platform).sort((a,b)=>a.name.localeCompare(b.name,"zh"));
  $("accountList").innerHTML=items.map(a=>`<button class="btn account-link" data-account-id="${esc(a.id)}" aria-pressed="${a.id===editingAccount?.id}">${esc(a.name)}<span>${platforms[a.platform]} · ${a.sources.length} 份资料</span></button>`).join("")||'<div class="empty">尚无账号档案。</div>';
}
const accountFields=[["name","账号名称"],["url","平台主页链接（选填）"],["position","账号定位 / 内容栏目"],["audience","常见受众"],["constraints","表达习惯 / 内容约束"],["observation","历史内容观察"]];
function openAccount(id=null){
  if(accountPending)return;
  editingAccount=id?structuredClone(accounts.find(a=>a.id===id)):{id:uid(),platform:"douyin",focus:"",sources:[],updatedAt:null};
  const a=editingAccount;
  $("accountPanel").innerHTML=`<div class="between"><div><h2>${a.updatedAt?"编辑账号档案":"新建账号档案"}</h2><p class="sub">${a.updatedAt?"更新于 "+esc(new Date(a.updatedAt).toLocaleString("zh-CN")):"保存后可在创作任务里显式选用。"}</p></div><button class="btn" type="button" id="accountAccess">平台授权</button></div>
  <form id="accountForm" class="stack"><div class="grid2">
  <div class="field"><label for="accountPlatform">平台</label><select id="accountPlatform" ${a.updatedAt?"disabled":""}>${Object.keys(access).map(key=>option(platforms[key],key,a.platform)).join("")}</select></div>
  <div class="field"><label for="accountFocus">近期优先优化（选填）</label><select id="accountFocus">${Object.entries(focusLabels).map(([key,text])=>option(text,key,a.focus)).join("")}</select></div>
  ${accountFields.map(([key,label],i)=>`<div class="field"><label for="account-${key}">${label}</label>${i<4?`<input id="account-${key}" value="${esc(a[key])}" maxlength="${key==="url"?1000:250}" ${key==="name"?"required":key==="url"?'type="url"':""}>`:`<textarea id="account-${key}" maxlength="1000">${esc(a[key])}</textarea>`}</div>`).join("")}
  </div><div class="divider"></div><div class="between source-heading"><div><h3>账号资料</h3><p class="sub">可上传代表作、后台导出或品牌规范。上传后可分类及关闭单份资料。</p></div><div class="row"><label for="accountCategory">上传至</label><select class="source-use" id="accountCategory">${categories.map(c=>option(c,c)).join("")}</select><button class="btn" type="button" id="pickAccountFiles">添加账号资料</button><input type="file" id="accountUploads" multiple accept="${mimeAccept}" hidden></div></div>
  <p class="sub" id="accountStatus" role="status"></p><div class="filelist" id="accountSources"></div>
  <div class="row stack"><button class="btn primary" id="saveAccount" type="submit">保存账号档案</button><button class="btn" id="useAccount" type="button" ${a.updatedAt?"":"disabled"}>在当前任务使用</button><span class="sub" id="accountSaveStatus" role="status"></span></div></form>`;
  $("accountAccess").onclick=()=>showAccess($("accountPlatform").value,$("account-url").value);
  $("accountForm").onsubmit=saveAccount;
  $("useAccount").onclick=()=>{$("taskAccount").value=a.id;selectAccount();go("task")};
  $("pickAccountFiles").onclick=()=>$("accountUploads").click();
  $("accountUploads").onchange=async event=>{
    try{await addFiles(fileEntries(event.target.files),true)}finally{event.target.value=""}
  };
  renderSources(true);renderAccounts();
}
function showAccess(platform,raw){
  const [url,name,detail]=access[platform],homepage=safeURL(raw);
  $("connectionDetail").innerHTML=`<p class="notice"><strong>${platforms[platform]} · 官方授权未接入</strong><br>${detail}</p><div class="row"><a href="${url}" target="_blank" rel="noopener">${name}</a>${homepage?`<a href="${esc(homepage)}" target="_blank" rel="noopener">打开此账号主页</a>`:""}</div>`;
  $("connectionDialog").showModal();
}
async function saveAccount(event){
  event.preventDefault();
  if(accountPending)return;
  const draft=editingAccount;
  const fields=Object.fromEntries(accountFields.map(([key])=>[key,$("account-"+key).value.trim()]));
  if(!fields.name)return alert("请填写账号名称。");
  if(fields.url&&!safeURL(fields.url))return alert("请输入有效的 HTTP 或 HTTPS 主页链接。");
  const profile={...draft,...fields,platform:$("accountPlatform").value,focus:$("accountFocus").value,updatedAt:new Date().toISOString(),sources:withoutBlobs(draft.sources)};
  accountPending=true;$("saveAccount").disabled=true;
  try{
    await write(["accounts","records","files"],(tx,set,abort)=>{
      const store=tx.objectStore("accounts"),existing=store.get(draft.id);
      existing.onsuccess=()=>{
        if((existing.result?.updatedAt||null)!==draft.updatedAt){abort(new Error("档案已更新，请重新打开后保存"));return}
        storeBlobs(tx,draft.sources);store.put(profile);
        const removed=(existing.result?.sources||[]).filter(s=>!profile.sources.some(next=>next.id===s.id));
        if(removed.length){
          const history=tx.objectStore("records").getAll();
          history.onsuccess=()=>{
            const retained=new Set(history.result.flatMap(record=>(record.task.account?.sources||[]).map(s=>s.id)));
            removed.forEach(s=>{if(!retained.has(s.id))tx.objectStore("files").delete(s.id)});
          };
        }
      };
    });
    await refresh();
    accountPending=false;openAccount(profile.id);$("accountSaveStatus").textContent="已保存";
    $("saveState").textContent="本地已保存";
  }catch(error){$("accountSaveStatus").textContent="保存失败 · "+short(error.message);$("saveAccount").disabled=false}
  finally{accountPending=false}
}

const guards={
  none:"证据不足时优先给出知识、选择标准和待验证的做法。",
  demo:"可展示真实产品功能和过程。客户成效、提升比例和成交承诺仍需独立实测。",
  case:"发布案例前核验授权、对象和适用条件。",
  data:"发布数据前核验样本、时间、口径与适用范围。"
};
const patterns=[
 ["trust","问题诊断 + 真实过程演示","展示真实输入、操作步骤、人工判断和可检查输出。","每个功能展示应能复现。"],
 ["compare","场景对照 + 价值比较","在同一任务下对照两种方法，把可见差异排成选择顺序。","采用同任务、同口径。时间或质量提升需要记录。"],
 ["learn","误区纠偏 + 决策清单","指出常见误区，给出三条能独立检查的判断标准。","区分经验、规则与可核验事实。"],
 ["lead","需求筛选 + 咨询前确认","先说明适用条件，再展示可核对的步骤，并请有对应需求的用户说明场景。","价格、响应时间、咨询入口须由运营确认。"]
];
function terms(text){
  const groups=text.toLowerCase().match(/[a-z][a-z0-9-]+|[\u3400-\u9fff]+/g)||[];
  return Array.from(new Set(groups.flatMap(g=>/^[a-z]/.test(g)?[g]:Array.from({length:g.length-1},(_,i)=>g.slice(i,i+2))))).slice(0,90);
}
function excerpt(s,keywords){
  if(s.note)return {location:s.location||"人工摘录",text:short(s.note,240),manual:true};
  let result=null,best=-1;
  for(const part of s.sections){
    for(const sentence of part.text.split(/[。！？；\n]+/)){
      const clean=short(sentence,240);
      if(clean.length<5)continue;
      const lower=clean.toLowerCase(),score=keywords.filter(word=>lower.includes(word)).length+(clean.length>=16?1:0);
      if(score>best){result={location:part.location,text:clean,manual:false};best=score}
    }
  }
  const first=s.sections[0];
  return result||(first?{location:first.location,text:short(first.text),manual:false}:{location:"原文件",text:"",manual:false});
}
function inputs(sources,scope,keywords){
  return sources.filter(s=>s.active).map(s=>({id:s.id,name:s.path,scope,role:scope==="账号"?s.category:s.role,...excerpt(s,keywords)}));
}
function strategyScores(brief){
  const base={none:[35,65,87,58],demo:[88,78,69,70],case:[83,86,67,77],data:[83,87,66,78]}[brief.proof];
  const taskText=brief.evidence.filter(e=>e.scope==="任务"&&["内容来源","任务说明"].includes(e.role)).map(e=>e.text).join(" ");
  const accountText=brief.evidence.filter(e=>e.scope==="账号"&&e.role!=="品牌规范").map(e=>e.text).join(" ");
  const taskSignals=[/流程|操作|步骤|演示|工序/,/对比|差异|成本|口径|对照|选型/,/指南|指导|教程|检查|误区|清单/,/咨询|线索|预约|适用条件|交付范围|报价/];
  const accountSignals=[/实际过程|实拍|幕后|专业度|案例演示/,/对比|选型|筛选|对照/,/教程|指南|误区|清单|科普/,/有效咨询|线索|转化|预约/];
  const goal={G02:"learn",G03:"trust",G04:"trust",G05:"lead",G06:"compare"}[brief.goal];
  return patterns.map(([key,name,path,risk],i)=>{
    const reasons=[];
    let score=base[i];
    if(goal===key){score+=8;reasons.push("与本次主营销目标匹配。")}
    if(brief.account?.focus===key){score+=25;reasons.push("与「"+brief.account.name+"」的近期优化重点一致。")}
    if(taskSignals[i].test(taskText)){score+=8;reasons.push("本次任务的资料摘录提供了可用内容。")}
    if(accountSignals[i].test(accountText)){score+=7;reasons.push("所选账号档案的摘录与这一策略相关。")}
    return {key,name,path,risk,score,reasons,assetId:{trust:"S09",compare:"S10",learn:"S14",lead:"S15"}[key],source:"KB-05"};
  }).filter(s=>brief.proof!=="none"||s.key!=="trust").sort((a,b)=>b.score-a.score).slice(0,3);
}
function signature(){
  return JSON.stringify([inputSnapshot(),$("taskAccount").value,sources.map(s=>[s.id,s.role,s.active,s.note,s.location]),selectedAsset,mountedKnowledge?.revision||""]);
}
async function diagnose(){
  if(taskPending||deliveryPending)return;
  const state=signature(),brief=inputSnapshot();
  if(!brief.name){$("taskIntakeStatus").textContent="请填写任务名称。";$("taskName").focus();return}
  if(!brief.offer&&!brief.barrier&&!brief.draft&&!sources.some(s=>s.active)){
    $("taskIntakeStatus").textContent="请添加本次资料，或填写原稿与创作说明。";return;
  }
  const selected=$("taskAccount").value;
  let account=null;
  try{if(selected)account=await read("accounts",selected)}
  catch(error){$("taskIntakeStatus").textContent="账号档案读取失败";return}
  if(state!==signature())return;
  if(account?.platform!==brief.platform)account=null;
  brief.proof=Object.hasOwn(guards,brief.proof)?brief.proof:"none";
  const keywords=terms([brief.name,brief.barrier,brief.offer,brief.audience].join(" "));
  const evidence=inputs(sources,"任务",keywords).concat(account?inputs(account.sources,"账号",keywords):[]);
  if(brief.draft)evidence.unshift({scope:"任务",role:"任务说明",name:"原稿 / 创作补充",location:"任务表单",text:short(brief.draft,240),manual:true});
  task={...brief,enteredAudience:brief.audience,audience:brief.audience||account?.audience||"受众待识别",account,
    workflow,sources:withoutBlobs(sources.filter(s=>s.active)),evidence,asset:structuredClone(selectedAsset),knowledge:knowledgeFor(brief,selectedAsset)};
  choices=strategyScores(task);chosen=0;diagnosisSignature=state;
  $("taskResult").innerHTML=`<div class="card"><h2>诊断完成</h2><p class="sub">${esc(account?account.name+" · "+platforms[account.platform]:"通用任务 · 未选账号")}</p><p class="notice stack">${esc(guards[task.proof])}</p>${evidenceHTML(task)}<button class="btn primary" onclick="go('decision')">比较与选择方案</button></div>`;
  renderDecision();
  $("taskResult").scrollIntoView({block:"nearest"});
}
function evidenceHTML(brief){
  const a=brief.account;
  return `<details class="stack" open><summary>采用的输入 · ${brief.evidence.filter(e=>e.text).length} 条摘录</summary>
  ${a?`<p class="sub stack">${esc(a.name)}${a.position?" · "+esc(a.position):""}</p>
  ${a.constraints?`<p class="sub">账号表达约束 · ${esc(a.constraints)}</p>`:""}${a.observation?`<p class="sub">人工提供的历史观察 · ${esc(a.observation)}</p>`:""}`:""}
  <ul class="evidence-list">${brief.evidence.map(e=>`<li><b>${esc(e.scope+" · "+e.role+" · "+e.name)}</b> · ${esc(e.location)}<br>${e.text?esc(e.text)+(e.role==="营销证据"?"（发布前需核验）":""):"原文件可查，可补充摘录或视觉说明。"}</li>`).join("")||"<li>当前依据任务表单。</li>"}</ul></details>`;
}
function renderDecision(){
  $("decisionResult").innerHTML=`<h2>策略候选</h2><p class="sub">${esc(task.account?.name||"通用任务")} · ${esc(platforms[task.platform])} · 本地规则按目标、证据与资料排序</p>
  <div class="cards stack">${choices.map((s,i)=>`<article class="strategy ${i===0?"best":""}">${i===0?'<span class="pill active">优先建议</span>':""}<h3>${s.name}</h3><p>${esc(s.source)} · ${esc(s.assetId)}。${s.path}</p><ul class="evidence-list">${s.reasons.map(x=>"<li>"+esc(x)+"</li>").join("")}</ul><p class="notice warn">${s.risk}</p><button class="btn primary generate" onclick="chosen=${i};deliver()">选用并生成</button></article>`).join("")}</div>${evidenceHTML(task)}`;
}
function contentRows(brief,strategy){
  const base=brief.barrier||brief.offer||brief.name;
  const originals=brief.evidence.filter(e=>e.scope==="任务"&&e.text&&["内容来源","任务说明"].includes(e.role));
  const visual=brief.evidence.filter(e=>e.scope==="任务"&&e.role==="视觉参考").map(e=>e.name+"（"+(e.text||"查看原稿后补充画面使用要求")+"）").join("\n");
  const brand=brief.evidence.find(e=>e.scope==="账号"&&e.role==="品牌规范"&&e.text);
  const profile=brief.account,calling=brief.cta||"用这套判断标准核对自己的场景。";
  const body=[strategy.path,...originals.slice(0,4).map(e=>"「"+e.name+" · "+e.location+"」"+e.text),visual?"画面参考："+visual:"",
    profile?.position?"账号栏目："+profile.position:"",profile?.constraints?"表达要求："+profile.constraints:"",
    brand?"品牌资料「"+brand.name+"」"+brand.text:"",guards[brief.proof]].filter(Boolean).join("\n\n");
  const openings={trust:"先看实际怎么处理。",compare:"哪种做法更适合你的情况？",learn:"先检查最容易漏的一步。",lead:"先看看你的情况是否适用。"};
  const opening="遇到「"+base+"」？"+openings[strategy.key];
  if(brief.format.startsWith("F-V"))return [
    ["目标受众",brief.audience+" · "+(brief.awareness||"待识别")],["选题",base],["内容切入点",strategy.path],
    ["封面主标题",brief.barrier||brief.name],["封面副标题",brief.offer||"适用条件与操作要点"],["黄金开场 0–3 秒",opening],
    ["3–8 秒营销",originals.length?"用这份资料的一个要点，把判断过程讲清楚。":"先看判断标准，再决定下一步怎么做。"],
    ["正文与来源",body],["Calling",calling],["评论","你遇到的具体情况是什么？可以说说你试过的办法。"]
  ];
  return [["主题",base],["交付形式",db.catalog.formats.find(row=>row[0]===brief.format)?.[1]||"内容"],["导入",opening],["主体与来源",body],["下一步",calling]];
}

const categoryOf=record=>record.task.account?.name||"其他";
async function deliver(){
  if(deliveryPending||!task||!choices.length)return;
  if(diagnosisSignature!==signature()){
    $("taskIntakeStatus").textContent="输入有更新，请重新诊断后生成。";go("task");return;
  }
  const current=structuredClone(task),strategy=structuredClone(choices[chosen]);
  const out={task:current,workflow:current.workflow,strategy,rows:contentRows(current,strategy)};
  const originals=sources.filter(s=>s.active);
  const buttons=Array.from(document.querySelectorAll(".generate"));
  deliveryPending=true;buttons.forEach(b=>b.disabled=true);
  try{
    const saved=await write(["records","files","accounts"],(tx,set,abort)=>{
      const store=tx.objectStore("records");
      const versions=store.index("workflow").getAll(current.workflow);
      versions.onsuccess=()=>{
        const add=()=>{
          const version=1+Math.max(0,...versions.result.map(r=>r.version));
          const record={...out,id:uid(),version,createdAt:new Date().toISOString()};
          storeBlobs(tx,originals);store.add(record);set(record);
        };
        if(!current.account){add();return}
        const live=tx.objectStore("accounts").get(current.account.id);
        live.onsuccess=()=>{
          if(live.result?.updatedAt!==current.account.updatedAt){abort(new Error("账号档案已更新，请重新诊断后交付"));return}
          add();
        };
      };
    });
    records.push(saved);renderDelivery(saved);renderHistory();
    $("saveState").textContent="本地已保存";
  }catch(error){renderDelivery(out);$("deliveryState").textContent="归档失败，可先导出本次交付 · "+short(error.message)}
  finally{deliveryPending=false;buttons.forEach(b=>b.disabled=false);go("delivery")}
}
function renderDelivery(record){
  const live=structuredClone(record);
  const t=live.task,originals=[...t.sources,...(t.account?.sources.filter(s=>s.active)||[])];
  $("delivery").innerHTML=`<div class="between"><div><h2>内容任务包</h2><p class="sub">${esc(t.name)} · ${esc(record.strategy.name)} · ${esc(categoryOf(record))}</p></div>${record.version?'<span class="pill active">已保存 · V'+record.version+'</span>':""}</div>
  <p class="notice stack" id="deliveryState">本地规则生成初稿。发布前请核对引用与业务证据。</p>
  ${t.asset?`<div class="notice stack">所选表达资产 · ${esc(t.asset.id)} · ${esc(t.asset.source)}</div>`:""}
  ${record.rows.map(([label,text],i)=>`<div class="output"><div class="n">${i+1}</div><div class="name">${esc(label)}</div><div class="val"><textarea class="content-edit" data-content-row="${i}" aria-label="${esc(label)}">${esc(text)}</textarea></div></div>`).join("")}${evidenceHTML(t)}
  ${originals.length?`<details><summary>查看采用的原文件</summary><div class="row stack">${originals.map((s,i)=>'<button class="btn sm" data-original="'+i+'">'+esc(s.name)+'</button>').join("")}</div></details>`:""}
  <div class="row stack"><button class="btn primary" id="copyContent">复制内容包</button><button class="btn" id="exportContent">导出交付 JSON</button>${t.format==="F-V01"?'<button class="btn" id="sendSkill">导出 Skill 任务包</button>':""}${record.id?'<button class="btn" id="saveContentRevision">保存修改为新版本</button>':""}<button class="btn" onclick="go('history')">创作记录</button><button class="btn" onclick="go('review')">进入验收</button></div>`;
  $("delivery").querySelectorAll("[data-original]").forEach(b=>b.onclick=()=>showSource(originals[Number(b.dataset.original)]));
  $("delivery").querySelectorAll("[data-content-row]").forEach(editor=>editor.oninput=()=>{live.rows[Number(editor.dataset.contentRow)][1]=editor.value});
  $("copyContent").onclick=async ()=>{
    try {await navigator.clipboard.writeText(live.rows.map(row=>row.join("\n")).join("\n\n"));$("copyContent").textContent="已复制"}
    catch(error){alert("浏览器未允许复制，可选中文本或导出。")}
  };
  $("exportContent").onclick=()=>download("zhiyan-creative-"+(record.version||"draft")+".json",JSON.stringify(live,null,2));
  if($("sendSkill"))$("sendSkill").onclick=()=>sendSkillPacket(live);
  if($("saveContentRevision"))$("saveContentRevision").onclick=()=>saveContentRevision(live,record.rows);

}
function renderHistory(){
  const select=$("historyAccount"),selected=select.value;
  const names=new Map(accounts.map(a=>[a.id,a.name+" · "+platforms[a.platform]]));
  for(const r of records){
    const a=r.task.account;
    if(a&&!names.has(a.id))names.set(a.id,a.name+" · "+platforms[a.platform]);
  }
  select.innerHTML=option("全部账号","",selected)+option("其他（未选账号）","other",selected)+Array.from(names,([id,name])=>option(name,id,selected)).join("");
  const platform=$("historyPlatform").value,query=$("historyQuery").value.toLowerCase().trim();
  const list=records.filter(r=>(!select.value||select.value===(r.task.account?.id||"other"))&&(!platform||r.task.platform===platform)&&
    (!query||[r.task.name,categoryOf(r),...r.rows.flat()].join(" ").toLowerCase().includes(query)));
  $("historyList").innerHTML=list.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)||b.version-a.version).map(r=>`<div class="file source-row" data-record="${esc(r.id)}"><div class="info"><strong>${esc(r.task.name)}</strong><small>${esc(categoryOf(r))} · ${esc(platforms[r.task.platform])} · V${r.version} · ${esc(new Date(r.createdAt).toLocaleString("zh-CN"))}</small></div><div class="row"><button class="btn sm" data-history="view">查看交付</button><button class="btn sm" data-history="resume">继续修改</button></div></div>`).join("")||'<div class="empty">当前筛选下没有创作记录。</div>';
}
function resumeRecord(r){
  if(taskPending||deliveryPending)return;
  resetWork();
  workflow=r.workflow;
  for(const [key,el] of Object.entries(controls))$(el).value=(key==="audience"?r.task.enteredAudience:r.task[key])||"";
  $("taskAccount").value=r.task.account?.id||"";
  accountHint();
  sources=structuredClone(r.task.sources);renderSources(false);
  selectedAsset=structuredClone(r.task.asset||null);renderTaskAsset();
  $("taskIntakeStatus").textContent="已载入 V"+r.version+" 的输入，下一次交付保存为新版本。";
  go("task");
}
function downloadBlob(name,blob){
  const href=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=href;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(href),5000);
}
function fileIndex(accountRows,recordRows){
  const sources=accountRows.flatMap(a=>a.sources).concat(recordRows.flatMap(r=>[...r.task.sources,...(r.task.account?.sources||[])]));
  return new Map(sources.map(s=>[s.id,s]));
}
async function exportAll(){
  $("backupExport").disabled=true;
  try{
    const conn=await database(),tx=conn.transaction(["accounts","records","files"]);
    const [accountRows,recordRows,files]=await Promise.all(["accounts","records","files"].map(name=>requestResult(tx.objectStore(name).getAll())));
    const expected=fileIndex(accountRows,recordRows),zip=new JSZip(),attachments=[];
    for(const file of files){
      if(!expected.has(file.id))continue;
      zip.file("originals/"+file.id,await file.blob.arrayBuffer());
      attachments.push({id:file.id,type:file.blob.type});expected.delete(file.id);
    }
    if(expected.size)throw new Error("本机部分引用缺少原文件");
    zip.file("manifest.json",JSON.stringify({format:"zhiyan-workbench/2.1",knowledge:db,accounts:accountRows,records:recordRows,attachments}));
    downloadBlob("Zhiyan_Workbench_Backup.zip",await zip.generateAsync({type:"blob",compression:"DEFLATE"}));
  }catch(error){alert("备份失败 · "+error.message)}
  finally{$("backupExport").disabled=false}
}
function knowledgeData(value){
  if(!value||!Object.keys(seed).every(key=>Array.isArray(value.catalog?.[key])&&value.catalog[key].every(row=>Array.isArray(row)&&row.length>=3&&row.every(x=>typeof x==="string")))||
    !Array.isArray(value.rules)||!value.rules.every(r=>r&&/^[\w-]+$/.test(r.id)&&typeof r.status==="string")||
    (value.files&&!Array.isArray(value.files)))throw new Error("知识库数据结构不正确");
  const catalog={};
  for(const [key,rows] of Object.entries(seed)){
    const ids=new Set(rows.map(row=>row[0]));
    const extra=value.catalog[key].filter(row=>{
      if(ids.has(row[0]))return false;
      ids.add(row[0]);return true;
    });
    catalog[key]=[...structuredClone(rows),...extra];
  }
  return {...value,baseRevision:ZH_KB.revision,catalog,
    legacyCatalog:value.baseRevision===ZH_KB.revision?value.legacyCatalog:value.catalog,
    files:value.files||[],custom:value.custom||[]};
}
const goodID=x=>typeof x==="string"&&/^[\w-]+$/.test(x);
function goodSources(list){
  return Array.isArray(list)&&list.every(s=>s&&goodID(s.id)&&typeof s.path==="string"&&typeof s.name==="string"&&supported.has(s.ext)&&
    Array.isArray(s.sections)&&s.sections.every(p=>p&&typeof p.location==="string"&&typeof p.text==="string"));
}
const goodAccount=a=>a&&goodID(a.id)&&typeof a.name==="string"&&Object.hasOwn(access,a.platform)&&typeof a.updatedAt==="string"&&goodSources(a.sources);
async function importBackup(file){
  if(extOf(file.name)==="json"){
    const imported=knowledgeData(JSON.parse(await file.text()));
    if(!confirm("导入旧版知识库与通用资料？账号和创作记录保持当前状态。"))return;
    db=imported;save();init();return "旧版知识资料已导入";
  }
  const zip=await JSZip.loadAsync(await file.arrayBuffer()),manifest=zip.file("manifest.json");
  if(!manifest||manifest._data?.uncompressedSize>100*1024*1024)throw new Error("备份清单缺失或过大");
  const value=JSON.parse(await manifest.async("string"));
  const validRecords=Array.isArray(value.records)&&value.records.every(r=>r&&goodID(r.id)&&goodID(r.workflow)&&Number.isInteger(r.version)&&
    typeof r.createdAt==="string"&&typeof r.task?.name==="string"&&typeof r.task.format==="string"&&Object.hasOwn(guards,r.task.proof)&&
    goodSources(r.task.sources)&&(!r.task.account||goodAccount(r.task.account))&&Array.isArray(r.task.evidence)&&r.task.evidence.every(e=>e&&typeof e==="object")&&
    typeof r.strategy?.name==="string"&&Array.isArray(r.rows)&&r.rows.every(row=>Array.isArray(row)&&row.length===2&&row.every(v=>typeof v==="string")));
  if(value.format!=="zhiyan-workbench/2.1"||!Array.isArray(value.accounts)||!value.accounts.every(goodAccount)||!validRecords||!Array.isArray(value.attachments))throw new Error("备份结构不正确");
  const imported=knowledgeData(value.knowledge);
  if(!confirm("恢复 "+value.accounts.length+" 个账号和 "+value.records.length+" 条记录？当前账号、记录和知识库将被备份内容覆盖。"))return;
  const expected=fileIndex(value.accounts,value.records),attachments=[];
  for(const item of value.attachments){
    if(!item||!expected.has(item.id)||typeof item.type!=="string")throw new Error("备份附件标识不正确");
    const entry=zip.file("originals/"+item.id);
    if(!entry||entry._data?.uncompressedSize>maxFile)throw new Error("备份附件缺失或大小异常");
    attachments.push({id:item.id,blob:new Blob([await entry.async("uint8array")],{type:item.type})});expected.delete(item.id);
  }
  if(expected.size)throw new Error("备份缺少被引用的原件");
  await write(["accounts","records","files"],tx=>{
    for(const [name,rows] of Object.entries({accounts:value.accounts,records:value.records,files:attachments})){
      const store=tx.objectStore(name);store.clear();rows.forEach(row=>store.add(row));
    }
  });
  db=imported;save();init();resetWork();
  editingAccount=null;$("accountPanel").textContent="请选择或新增账号。";
  await refresh();go("history");
  return "备份已恢复";
}
async function launchWorkspace(){
  $("taskUploads").accept=mimeAccept;
  for(const picker of ["taskUploads","taskFolder"])$(picker).onchange=async event=>{
    try{await addFiles(fileEntries(event.target.files))}finally{event.target.value=""}
  };
  $("taskDrop").ondragover=event=>{event.preventDefault();$("taskDrop").classList.add("dragging")};
  $("taskDrop").ondragleave=event=>{if(!$("taskDrop").contains(event.relatedTarget))$("taskDrop").classList.remove("dragging")};
  $("taskDrop").ondrop=event=>{event.preventDefault();$("taskDrop").classList.remove("dragging");addFiles(fileEntries(event.dataTransfer.files))};
  $("platform").onchange=()=>{
    const a=accounts.find(x=>x.id===$("taskAccount").value);
    if(a&&a.platform!==$("platform").value){
      $("taskAccount").value="";$("taskAccountHint").textContent="已切换平台。可重新选择账号，或将交付归入「其他」。";
    }
  };
  const allPlatforms=(keys)=>option("全部平台","")+keys.map(key=>option(platforms[key],key)).join("");
  $("accountPlatformFilter").innerHTML=allPlatforms(Object.keys(access));
  $("historyPlatform").innerHTML=allPlatforms(Object.keys(platforms));
  $("accountList").onclick=event=>{
    const target=event.target.closest("[data-account-id]");
    if(target)openAccount(target.dataset.accountId);
  };
  $("historyList").onclick=event=>{
    const action=event.target.closest("[data-history]");
    if(!action)return;
    const record=records.find(r=>r.id===action.closest("[data-record]").dataset.record);
    if(action.dataset.history==="resume")resumeRecord(record);
    else{renderDelivery(record);go("delivery")}
  };
  $("sourceDialog").addEventListener("close",()=>{
    if(!$("sourceDialog").open&&sourceUrl){URL.revokeObjectURL(sourceUrl);sourceUrl=null}
  });
  $("importAll").onchange=async event=>{
    const picker=event.target;
    if(!picker.files[0]||importPending)return;
    importPending=true;
    try{
      if(taskPending||accountPending||deliveryPending)throw new Error("请等待当前处理完成");
      const status=await importBackup(picker.files[0]);if(status)$("saveState").textContent=status;
    }catch(error){alert("导入失败 · "+error.message)}
    finally{picker.value="";importPending=false}
  };
  renderSources(false);renderFolder();
  try{await refresh();folder=(await read("settings","folder"))?.handle||null;renderFolder()}
  catch(error){$("saveState").textContent="浏览器存储不可用";console.warn(error)}
  routeStart();
}

function exportKnowledge(){download("marketing-knowledge-v2.json",JSON.stringify(db,null,2))}

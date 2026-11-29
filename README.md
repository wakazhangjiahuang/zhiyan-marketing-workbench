# 知演 · 营销策略工作台 V2.1

[打开工作台](https://wakazhangjiahuang.github.io/zhiyan-marketing-workbench/) · [试用「用一个商品验证自主上新」](https://wakazhangjiahuang.github.io/zhiyan-marketing-workbench/#asset/ZY-KB03-10-LAUNCH) · [Skill 交接](bridge/README.md)

沿用知演 V2.1 已确认工作台的任务来源、账号档案、策略排序、十字段交付、创作记录和 ZIP 备份。增加表达资产组合筛选、变量预览、内容编辑、知识原稿连接及带附件的 Skill 首屏交接。

## 连接本轮知识库

以 Zhiyan_Knowledge_Bases_V2.1.zip 的 28 篇文档和 V2.1 架构图为依据。网站自带公开目录、结构化知识条目及通用表达卡。进入「知识库管理 → 知识库连接」选用原 ZIP，本地核对包和每篇文档的 SHA-256，读取原稿并在交接时纳入选中的表达原件。原始知识文档、账号和业务附件留在浏览器。旧备份可恢复，V2.1 基础条目优先于旧版同 ID 条目。

## 构建与维护

    python3 checks/build.py
    python3 -m http.server 8787 --directory _site

也可在 Chrome 或 Edge 双击打开 _site/index.html。GitHub Pages 使用同一构建结果。更换域名或浏览器前导出备份，在新地址导入。知识原稿端口在新地址用原 ZIP 连接。

| 文件 | 用途 |
| --- | --- |
| data/knowledge.json | 公开知识目录、来源摘要、ID 和原件校验值 |
| data/assets.json | 表达资产清单。筛选、数量、详情、分享链接和变量取自同一资产。 |
| src/ | 已确认工作台的界面、交互和新增连接代码 |
| vendor/ | 确认版的 PDF.js、JSZip、字形映射及许可证。构建按原顺序合并。 |

维护示例使用 ZY-KB03-10-LAUNCH。找到同 ID，核对 KB-03/10，修改变量或模板。构建会拒绝重复 ID、未登记来源和无法赋值的占位符。保留 ID，重建后从原分享链接进入，改写变量并核对导出。

页面提供本地规则初稿和可回读的首屏审读候选。模型执行和平台账号授权在站外进行。

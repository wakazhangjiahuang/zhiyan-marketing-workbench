# 工作台与口播稿引擎交接

从「表达资产」选卡填写变量，点击「用于当前任务」。在任务页设置受众与平台、上传原件、诊断并选用策略。选择竖屏短视频后，在「内容交付」可编辑字段，再下载「Skill 任务包」。包内清单携带原稿、已用证据摘录、来源 ID / SHA-256、知识库版本和当前值。

## 调用当前已安装的口播稿引擎 v3.0.2

将 ZIP 附到运行该 Skill 的会话。请 Skill 使用请求内原件和所选模板，先产出两种机制的首屏候选。

    python bridge/skill.py intake Zhiyan_Skill_Request.zip --skill /path/to/spoken-script-engine --work run-001
    python bridge/skill.py return-openings Zhiyan_Skill_Request.zip --skill /path/to/spoken-script-engine --work run-001 --candidates candidates.json --out Zhiyan_Skill_Return.zip

第一个命令调用已安装包的 run_pipeline.py intake，将原件、请求和原生知识快照锁入同一 run。第二个命令检查候选和原生资产、原任务及原件的绑定，再调用已安装包的 prepare_openings.py，输出实际审读面板。

candidates.json 的对象含 opening_candidates，每项按 Skill 合同提供 id, plan_id, platform, mechanism_id, cover_main, cover_sub, hook, suspense, first_shot, proof_fact_ids。机制取 run/asset-pack.json 中 shared/spoken-hooks.jsonl 的真实资产 ID，首镜含 visual 和 material_id。多平台完整稿、独立内容终审和 XLSX 继续用 Skill 自带的后续阶段。

在工作台「Skill 交接」导入返回 ZIP。回读两条候选、当前字段和可下载原件。内容标为待审读。工作台与适配器不会把用户资料自动发送到外部服务。

工作台使用 zhiyan-v2.1/1.1.0 作为本次策略与表达依据，安装包内 20261118-evening 供 v3.0.2 原生生产命令验证格式和机制。新库选中的资料作为本轮原件传入。两个命名空间保留各自 ID，云端同名版本与当前本机安装版本分开核验。

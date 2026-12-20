export const groups = [
  { id: 'workbench', label: ['工作台', 'Workbench'], items: [
    ['tasks', '工作流与任务', 'Tasks', '选目录、引擎和模型后发起任务。', 'Pick a folder, engine and model, then start a task.'],
    ['terminal', '终端', 'Terminal', '查看执行过程，在需要时接手。', 'Follow progress and step in when needed.'],
    ['history', '执行记录', 'Run history', '回看执行时间和结果。', 'Review when a task ran and what happened.'],
    ['proxy', '算力池', 'Compute pool', '集中配置模型账号并查看调用记录。', 'Configure model accounts and inspect request history.'],
  ] },
  { id: 'review', label: ['检查与复用', 'Review & reuse'], items: [
    ['git', 'Git', 'Git', '对比分支和文件，确认哪些改动要保留。', 'Compare branches and files before keeping changes.'],
    ['log', '日志', 'Logs', '按关键词定位本地日志中的问题。', 'Search local logs to locate an issue.'],
    ['web', 'Web', 'Web', '在浏览器中查看和下载本地目录中的文件。', 'Browse and download files from a local directory.'],
    ['memory', '记忆', 'Memory', '整理任务经验，查看召回结果。', 'Organize task learnings and inspect recall results.'],
    ['analysis', '分析', 'Analysis', '查看会话记录和 Token 用量。', 'Review sessions and token usage.'],
  ] },
  { id: 'create', label: ['游戏资产制作', 'Game asset creation'], items: [
    ['art', 'Art', 'Art', '生成、编辑图片并对比迭代版本。', 'Generate and edit images, then compare iterations.'],
    ['model', 'Model', 'Model', '制作、预览和管理 3D 模型。', 'Create, preview and manage 3D models.'],
    ['audio', 'Audio', 'Audio', '独立开发预览：生成、试听和导出音乐与音效。', 'Standalone development preview for generating, auditioning and exporting music and sound effects.'],
  ] },
  { id: 'data', label: ['环境与数据', 'Environments & data'], items: [
    ['remote', '远程桌面', 'Remote Desktop', '管理远程桌面连接。', 'Manage remote desktop connections.'],
    ['database', '数据库', 'Database', '浏览数据库，检查查询结果。', 'Browse databases and inspect query results.'],
    ['oss', '对象存储', 'Object storage', '浏览云桶和对象，管理传输。', 'Browse cloud buckets and objects and manage transfers.'],
  ] },
]

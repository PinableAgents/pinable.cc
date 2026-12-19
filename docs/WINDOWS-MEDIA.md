# 官网 Windows 实拍素材

本清单配合官网 PR #10 使用。网站开发预览可无媒体；正式展示前应填齐核对过的截图与视频，不把旧图片或合成 UI 当成当前 Windows 实拍。先在本地预览，不合入 main，不启动 Pages 部署。

## 拍摄清单

| 组 | 素材 ID | 拍摄重点 |
| --- | --- | --- |
| 工作台 | tasks, terminal, history, proxy | 创建任务及执行参数、终端过程、结果记录、模型连接列表（无密钥或账号） |
| 检查与复用 | git, log, web, memory, analysis | 示例仓库单文件对比、合成日志、示例目录、示例经验条目、演示会话/用量 |
| 游戏资产 | art, model, audio | 图片成品、3D 模型预览和音效试听候选 |
| 环境与数据 | remote, database, oss | 测试设备列表不连接、测试库只读数据、测试桶列表与传输状态 |

在隔离的 Windows 演示环境使用任务自有样例，关闭通知／私人窗口，不暴露账号、真实仓库、路径、Token、机器名、内网地址或生产数据。保留原始素材和对应构建 SHA，在上传前逐张人工复核。WebP 宽度建议 1440–1600 px；每张 ≤220 KiB，15 张总上限约 3.2 MiB。裁掉无关背景，不拉伸，也不要改写 UI 文案。Alt 写可见内容，不写未展示的功能。

## 视频建议（45–60 秒，示例节奏）

- 00–08 秒：在 Desktop 选择样例项目、执行引擎与模型，发起「雾港探索」。
- 08–28 秒：用短镜头分别展示 Art 图片、Model 资产、Audio 音效。独立步骤不要剪成自动编排或已验证的一键链路。
- 28–43 秒：Git 检查文件变化，打开一条演示日志。
- 43–55 秒：回看任务记录和记忆；标注 Windows 实拍与演示数据。

H.264 / yuv420p，1280×720，≤10 MiB，Fast Start；不用自动播放。封面取真实素材画面，字幕 zh-Hans / en 各一轨，文字稿按实际镜头写。先用播放器看完整片，检查字幕时序、画面可读性、隐私和实际文件大小。

## 接入

文件放进 `docs/public/media/windows/`，在 `docs/.vitepress/theme/lib/windows-media.json` 登记。示意（不是已拍证据）：

```json
{
  "screenshots": {
    "git": {
      "src": "/media/windows/git.webp",
      "width": 1440,
      "height": 900,
      "altZh": "Git 变更列表与示例配置文件的单栏对比",
      "altEn": "Git changes list and unified diff for a sample config file"
    }
  },
  "video": {
    "src": "/media/windows/workflow.mp4",
    "poster": "/media/windows/workflow-poster.webp",
    "captionsZh": "/media/windows/workflow-zh.vtt",
    "captionsEn": "/media/windows/workflow-en.vtt",
    "transcriptZh": ["00:00 在 Desktop 选择示例项目。"],
    "transcriptEn": ["00:00 Select the sample project in Desktop."]
  }
}
```

未拍的 ID 不登记；未剪完的视频保持 `null`，不会出现空播放器。源码支持组件区中英显示，当前官网还是原有中文路由。加媒体后从 `docs/` 运行 `npm test` 和 `npm run build`，再核对桌面/手机预览和真实播放器。旧版首页截图暂时留在原位置，不替新图背书。

## Source classification

- Native Windows: tasks, Git, Model.
- Real component renderer on Windows with fixture data: compute pool, Log, Web, Memory, Analysis, Art, Audio, Remote, OSS.
- Database: component documentation. Terminal and run history: earlier-version screenshots.
- The original material stays on Windows. Video is not yet available.

All 15 displayed images are dark UI sources. Both website themes use the same image URLs. No darkening filter is used.

# Pomodoro Timer 项目规范

## 项目结构
```
pomodoro-timer/
├── package.json       # 项目配置
├── main.js            # Electron 主进程
├── preload.js         # 主进程与渲染进程的桥接
├── renderer/
│   ├── index.html     # 主界面
│   ├── styles.css     # 样式
│   └── app.js         # 番茄钟逻辑
└── assets/            # 静态资源
```

## 命令
- `npm start` — 启动应用
- `npm run build` — 打包（暂无）
- 修改后运行 `npm start` 验证

## 约定
- 主进程（main.js）只处理窗口生命周期和系统交互
- 渲染进程（renderer/）负责 UI 和计时逻辑
- 通过 preload.js 暴露 API，不启用 nodeIntegration
- 变量名用英文，注释用中文
- 番茄钟核心逻辑放在 renderer/app.js

# AI First Aid Kit

面向文科生和 AI 新手的交互式 AI 扫盲网站。

## 项目动机

很多非技术背景同学不是不想学 AI，而是被术语、工具和技术教程挡在门外。这个项目试图把 AI 入门从“看一堆概念”改成“完成几个具体动作”：

- 先判断自己的 AI 起点
- 再把模型、Prompt、Agent、RAG、幻觉等黑话翻译成人话
- 然后进入写作、学习、研究、求职、内容等真实场景
- 最后用风险检查和 7 天路线建立稳定习惯

## 主要功能

- **AI 起点测验**：根据目标、熟悉度、材料类型和担忧点推荐路线。
- **AI 黑话翻译器**：每个概念包含人话解释、底层机制、常见误区和马上能做的练习。
- **Prompt 生成器**：覆盖论文精读、课程复习、写作结构、JD 拆解和内容选题。
- **7 天入门路线**：每天一个任务，本地保存打卡进度。
- **AI 风险检查器**：判断任务能否直接交给 AI，并生成核查清单。

## 本地预览

```bash
npm test
npm run serve
```

然后打开：

```text
http://localhost:4173
```

## 技术栈

- HTML / CSS / JavaScript ES Modules
- Node.js built-in test runner
- GitHub Pages 静态部署

## 项目结构

```text
ai-first-aid-kit/
├── index.html
├── assets/styles.css
├── src/
│   ├── app.mjs
│   ├── content.mjs
│   └── diagnostic.mjs
├── tests/
│   ├── content.test.mjs
│   └── diagnostic.test.mjs
└── docs/
    ├── design.md
    └── implementation-plan.md
```

## 简历描述

> 设计并开发面向文科生和 AI 新手的交互式 AI 素养网站 AI First Aid Kit，围绕 AI 概念扫盲、场景化 Prompt 工作流、风险核查和 7 天入门路线构建学习产品；实现 AI 起点测验、黑话搜索筛选、Prompt 生成器、本地打卡进度和风险检查器，并通过内容结构测试和核心逻辑测试保证交互可靠性。

## License

MIT

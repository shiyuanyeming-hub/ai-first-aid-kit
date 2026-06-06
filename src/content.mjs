export const profiles = {
  "first-week-learner": {
    id: "first-week-learner",
    title: "第一周新手",
    badge: "先建立安全感",
    description:
      "你需要的不是模型论文，而是一套能立刻上手、又不会误用 AI 的基础动作。",
    firstAction: "今天先完成一次“让 AI 总结一页材料，然后反问它依据在哪里”的练习。",
    route: ["day-1", "day-2", "day-3"],
  },
  "study-builder": {
    id: "study-builder",
    title: "学习工作流搭建者",
    badge: "把资料变成果",
    description:
      "你已经知道 AI 能帮忙，但需要把它稳定接入阅读、笔记、复习和汇报。",
    firstAction: "今天选一份课程材料，生成结构化笔记、自测题和复习计划。",
    route: ["day-2", "day-3", "day-4"],
  },
  "career-switcher": {
    id: "career-switcher",
    title: "AI 求职准备者",
    badge: "把能力翻译成岗位语言",
    description:
      "你最需要理解企业如何使用 AI，并把自己的经历改写成产品、运营或分析能力。",
    firstAction: "今天拿一条 AI 岗位 JD，让 AI 拆出岗位类型、关键词和面试准备清单。",
    route: ["day-5", "day-6", "day-7"],
  },
  "research-scout": {
    id: "research-scout",
    title: "研究探索者",
    badge: "重视来源和证据",
    description:
      "你适合把 AI 当成研究助理，但必须建立来源核查、概念边界和引用纪律。",
    firstAction: "今天让 AI 读一篇论文摘要，并要求它区分作者结论、推论和你的下一步问题。",
    route: ["day-2", "day-4", "day-6"],
  },
};

export const quizQuestions = [
  {
    id: "goal",
    label: "你现在最想用 AI 解决什么？",
    options: [
      { id: "study", label: "学习资料太多", profile: "study-builder" },
      { id: "career", label: "求职和简历", profile: "career-switcher" },
      { id: "research", label: "论文和研究", profile: "research-scout" },
      { id: "writing", label: "写作和表达", profile: "study-builder" },
    ],
  },
  {
    id: "confidence",
    label: "你现在对 AI 的熟悉程度？",
    options: [
      { id: "new", label: "几乎从零开始", profile: "first-week-learner" },
      { id: "tried", label: "用过，但不系统", profile: "career-switcher" },
      { id: "daily", label: "日常会用一点", profile: "study-builder" },
      { id: "skeptical", label: "担心它胡说", profile: "research-scout" },
    ],
  },
  {
    id: "material",
    label: "你最常处理哪类材料？",
    options: [
      { id: "course", label: "课程笔记和教材", profile: "first-week-learner" },
      { id: "paper", label: "论文和报告", profile: "research-scout" },
      { id: "job", label: "JD、简历、面经", profile: "career-switcher" },
      { id: "content", label: "文案、选题、脚本", profile: "study-builder" },
    ],
  },
  {
    id: "worry",
    label: "你最担心 AI 哪一点？",
    options: [
      { id: "jargon", label: "术语太多看不懂", profile: "first-week-learner" },
      { id: "source", label: "不知道真假", profile: "research-scout" },
      { id: "output", label: "产出不像人话", profile: "career-switcher" },
      { id: "privacy", label: "隐私和边界", profile: "research-scout" },
    ],
  },
];

export const concepts = [
  {
    id: "model",
    term: "模型 Model",
    category: "基础概念",
    plain: "模型是 AI 的能力核心，可以理解为一个经过大量样本训练出来的预测系统。",
    underHood:
      "大语言模型并不是在数据库里查一句固定答案，而是根据上下文预测下一个最可能的 token。它学到的是语言、知识和模式的统计关系，所以会强在表达和归纳，也会在缺证据时编出看似合理的话。",
    misconception: "误区：模型越大就一定越适合你。真实选择还要看任务、成本、速度、隐私和工具链。",
    tryThis: "让同一个模型分别做摘要、改写、反驳和生成表格，观察它在哪类任务上最稳定。",
  },
  {
    id: "prompt",
    term: "提示词 Prompt",
    category: "使用方法",
    plain: "Prompt 是你给 AI 的任务说明，不是咒语，更像给实习生的一份工作单。",
    underHood:
      "好的 prompt 会明确角色、目标、输入材料、输出格式、约束、判断标准和不确定时的处理方式。它不能让模型获得没有提供的事实，但能显著减少跑题、格式混乱和泛泛而谈。",
    misconception: "误区：万能 prompt 可以解决所有问题。真正有效的是围绕具体任务迭代。",
    tryThis: "把“帮我总结”改成“用 5 个标题总结，每个标题下写证据、疑问和可行动作”。",
  },
  {
    id: "token",
    term: "Token",
    category: "基础概念",
    plain: "Token 是模型读写文本时使用的小单位，可以粗略理解为被切开的字、词或符号片段。",
    underHood:
      "模型有上下文长度限制，输入和输出都会占 token。资料太长时，模型可能看不完整，或者前面的信息被挤出上下文。因此长文任务需要分段、结构化和引用位置。",
    misconception: "误区：把所有资料一次性丢进去就最安全。过长输入反而会降低可控性。",
    tryThis: "把一篇长文先切成章节摘要，再让 AI 综合章节摘要生成总览。",
  },
  {
    id: "context-window",
    term: "上下文窗口 Context Window",
    category: "基础概念",
    plain: "上下文窗口是 AI 一次对话能同时看到的信息范围。",
    underHood:
      "窗口越大，能放入的资料越多，但不等于每个细节都会被同等重视。长上下文仍然需要标题、编号、结构和明确提问，才能让模型抓到关键证据。",
    misconception: "误区：只要窗口够大，AI 就不会漏信息。长上下文检索和注意力仍会出错。",
    tryThis: "给材料加编号，然后要求回答必须引用编号，例如“依据第 2.1 和 3.4 段”。",
  },
  {
    id: "hallucination",
    term: "幻觉 Hallucination",
    category: "风险",
    plain: "幻觉是 AI 生成了看起来可信、但没有依据或事实错误的内容。",
    underHood:
      "模型的目标是生成流畅且符合上下文的文本，不是天然保证事实真实。没有来源、问题含混、要求过度确定、或资料本身缺失时，幻觉风险会显著上升。",
    misconception: "误区：让 AI “不要胡说”就够了。更可靠的是提供来源、要求引用、设置不知道就说不知道。",
    tryThis: "让 AI 对每个结论标注：来自原文、合理推论、还是需要外部核查。",
  },
  {
    id: "rag",
    term: "RAG 检索增强生成",
    category: "进阶概念",
    plain: "RAG 是先从资料库里找相关内容，再让 AI 基于这些内容回答。",
    underHood:
      "RAG 通常包含文档切分、向量化、检索、重排序、生成和引用。它能让 AI 使用更新或私有知识，但效果高度依赖资料质量、切分方式和检索命中率。",
    misconception: "误区：接了知识库就不会错。检索错了、资料冲突或引用不完整时，答案仍可能错。",
    tryThis: "做知识库前先整理 FAQ，删除重复和过期内容，再设计 20 个测试问题。",
  },
  {
    id: "embedding",
    term: "Embedding 向量",
    category: "进阶概念",
    plain: "Embedding 是把文本变成一串数字，让机器能比较“意思是否接近”。",
    underHood:
      "相似语义会在向量空间里更接近，因此可以用于语义搜索、推荐、聚类和知识库检索。它比较的是语义接近，不保证事实正确或上下文完整。",
    misconception: "误区：向量相似就是答案正确。相似只说明可能相关，还需要验证。",
    tryThis: "比较“毕业论文选题”和“研究问题设计”，它们字面不同但语义相关。",
  },
  {
    id: "agent",
    term: "Agent 智能体",
    category: "进阶概念",
    plain: "Agent 是能围绕目标规划步骤、调用工具、观察结果并继续行动的 AI 系统。",
    underHood:
      "Agent 通常由模型、工具、记忆、任务规划和反馈循环组成。它适合多步骤任务，但也更容易出现权限、错误传播、成本失控和目标偏移问题。",
    misconception: "误区：Agent 等于万能自动化。真实项目要设置边界、人工确认点和失败回退。",
    tryThis: "设计一个“读论文 Agent”，规定它只能摘要、提问和列证据，不能替你写最终结论。",
  },
  {
    id: "fine-tuning",
    term: "微调 Fine-tuning",
    category: "进阶概念",
    plain: "微调是用特定数据继续训练模型，让它更适应某种风格或任务。",
    underHood:
      "微调适合稳定模式、固定输出风格或专业分类任务，但不适合简单补知识。很多知识更新需求更适合 RAG，很多格式问题更适合 prompt 和模板。",
    misconception: "误区：效果不好就要微调。先检查任务定义、数据质量、prompt、检索和评测。",
    tryThis: "问自己：我是缺知识、缺格式、缺流程，还是缺模型能力？答案不同，方案不同。",
  },
  {
    id: "evaluation",
    term: "评测 Evaluation",
    category: "方法论",
    plain: "评测是用一组任务和标准判断 AI 到底好不好，而不是凭感觉说好用。",
    underHood:
      "严肃评测会先定义任务、样本、评分维度、失败类型和人工复核方式。对于学习和写作场景，常见维度包括事实准确性、来源可查、结构清晰、可行动性和人工修改成本。",
    misconception: "误区：看一个漂亮回答就能判断工具好。至少要看多个任务和失败案例。",
    tryThis: "准备 5 个真实任务，给每个回答按“准确、完整、可查、可用”打 1-5 分。",
  },
  {
    id: "guardrails",
    term: "护栏 Guardrails",
    category: "风险",
    plain: "护栏是为了防止 AI 越界、乱答或产生高风险输出而设计的限制和检查。",
    underHood:
      "护栏可以是系统提示、内容过滤、权限控制、引用检查、人工审核、置信度阈值或日志追踪。它不是单个按钮，而是一套流程设计。",
    misconception: "误区：AI 自己会知道什么不能做。真实系统必须明确边界和责任。",
    tryThis: "给自己的 AI 工作流加三条规则：不传隐私、不无来源引用、不直接提交高风险文本。",
  },
  {
    id: "multimodal",
    term: "多模态 Multimodal",
    category: "进阶概念",
    plain: "多模态是 AI 能处理文字、图片、音频、视频等多种信息形式。",
    underHood:
      "多模态模型会把不同类型的信息转成可对齐的表示，用于图文理解、截图分析、语音转写和视频摘要。但图像细节、表格数字和复杂版式仍需要核查。",
    misconception: "误区：能看图就一定看得准。截图、图表和手写内容都可能被误读。",
    tryThis: "让 AI 分析一张图表时，要求它先列出读到的数值，再解释趋势。",
  },
];

export const scenarios = [
  {
    id: "paper-reading",
    category: "研究",
    title: "论文精读急救",
    userNeed: "读论文时抓不到研究问题、方法和贡献。",
    steps: ["先抽研究问题", "再拆方法和证据", "最后写局限和可引用观点"],
    output: "论文阅读卡、课堂发言点、后续文献关键词",
    promptFrame:
      "角色：你是我的论文阅读助教。任务：基于我提供的论文内容，提取研究问题、理论背景、方法、数据、主要发现、局限和可追问问题。要求：不要编造论文中没有的信息；每个结论后标注来源段落或页码。",
  },
  {
    id: "course-review",
    category: "学习",
    title: "课程资料压缩",
    userNeed: "课件和笔记太多，复习时不知道先看什么。",
    steps: ["做章节地图", "分出必背、必懂、可略读", "生成自测题"],
    output: "复习清单、自测题、7 天复习节奏",
    promptFrame:
      "角色：你是我的课程复习教练。任务：把材料压缩成复习包。输出：章节地图、核心概念表、易混点、自测题和复习计划。要求：标出哪些来自原文，哪些是你的解释。",
  },
  {
    id: "essay-structure",
    category: "写作",
    title: "论文/报告结构重建",
    userNeed: "有想法但文章结构散，论点和材料连不上。",
    steps: ["明确中心问题", "重排论点层级", "给每段分配证据"],
    output: "大纲、段落功能表、修改建议",
    promptFrame:
      "角色：你是写作结构编辑。任务：不要替我完成全文，而是帮我检查论点、段落顺序、证据和过渡。输出：问题诊断、重排大纲、每段要完成的功能。",
  },
  {
    id: "job-compass",
    category: "求职",
    title: "AI 岗位 JD 拆解",
    userNeed: "看到 AI 产品/运营/解决方案岗位，不知道它真正要什么。",
    steps: ["判断岗位类型", "提取能力关键词", "映射到简历项目和面试问题"],
    output: "岗位画像、简历改写点、面试准备清单",
    promptFrame:
      "角色：你是 AI 岗位分析顾问。任务：拆解我提供的 JD，判断它偏产品、运营、解决方案、战略还是内容，并提炼核心能力、隐藏要求、项目匹配方式和面试问题。",
  },
  {
    id: "content-planning",
    category: "内容",
    title: "小红书/公众号选题",
    userNeed: "想做内容，但选题容易空泛、标题像模板。",
    steps: ["定义受众和痛点", "拆出内容角度", "写标题和复盘指标"],
    output: "选题库、标题、脚本结构、复盘表",
    promptFrame:
      "角色：你是内容策略助理。任务：基于目标受众和账号定位，生成选题角度、标题、内容结构和复盘指标。要求：避免空泛鸡汤，每个选题要有明确读者痛点。",
  },
];

export const roadmap = [
  {
    id: "day-1",
    day: 1,
    title: "把 AI 当实习生，而不是神",
    task: "用一段 500 字材料测试“总结、改写、提问”三个基本动作。",
    output: "一份三栏对比：AI 做得好、做错了、需要你补充的地方。",
  },
  {
    id: "day-2",
    day: 2,
    title: "学会写任务单",
    task: "把一个模糊需求改成包含角色、目标、材料、格式、约束的 prompt。",
    output: "一个可复用 prompt 模板。",
  },
  {
    id: "day-3",
    day: 3,
    title: "识别幻觉",
    task: "让 AI 回答一个需要事实依据的问题，并要求它标注来源、推论和不确定点。",
    output: "一张事实核查清单。",
  },
  {
    id: "day-4",
    day: 4,
    title: "把资料变成复习系统",
    task: "上传或粘贴一份学习材料，生成结构化笔记、自测题和 Anki 卡片。",
    output: "一份可复习的学习包。",
  },
  {
    id: "day-5",
    day: 5,
    title: "把 AI 用进求职",
    task: "找一条 AI 相关 JD，拆解岗位类型、关键词和项目表达方式。",
    output: "一份 JD 分析和 5 个面试问题。",
  },
  {
    id: "day-6",
    day: 6,
    title: "做一次小评测",
    task: "用同一个任务比较两个 AI 工具，按准确性、可查性、可用性打分。",
    output: "一个简短的工具测评表。",
  },
  {
    id: "day-7",
    day: 7,
    title: "设计你的个人 AI 工作流",
    task: "选一个长期场景，写出输入、处理步骤、人工检查点和最终产出。",
    output: "一张个人 AI 工作流卡片。",
  },
];

export const riskRules = {
  low: {
    label: "低风险",
    minimumChecklistItems: 3,
    warning: "可以尝试，但仍要保留人工判断。",
    checklist: ["确认输出是否符合你的目标", "保留原始材料", "不要复制你看不懂的句子"],
  },
  medium: {
    label: "中风险",
    minimumChecklistItems: 4,
    warning: "需要人工复核来源、逻辑和表达边界。",
    checklist: ["要求 AI 标注来源", "核查关键事实", "删除隐私信息", "保留你的个人判断"],
  },
  high: {
    label: "高风险",
    minimumChecklistItems: 5,
    warning: "不能直接交付，必须人工重写、核查或寻求专业意见。",
    checklist: [
      "不要上传敏感隐私或未授权材料",
      "逐条核查事实、引用和数据",
      "区分 AI 草稿和你的最终观点",
      "保留修改记录和来源",
      "必要时请老师、同学或专业人士复核",
    ],
  },
};

export const trustQuestions = [
  {
    id: "taskType",
    label: "任务类型",
    options: [
      { id: "casual", label: "普通灵感/草稿" },
      { id: "study", label: "学习和复习" },
      { id: "academic", label: "论文/作业/引用" },
      { id: "career", label: "简历/求职材料" },
    ],
  },
  {
    id: "dataSensitivity",
    label: "材料敏感度",
    options: [
      { id: "public", label: "公开资料" },
      { id: "personal", label: "个人经历" },
      { id: "private", label: "隐私/未公开材料" },
    ],
  },
  {
    id: "sourceRequirement",
    label: "来源要求",
    options: [
      { id: "loose", label: "不需要严格来源" },
      { id: "normal", label: "需要基本核查" },
      { id: "strict", label: "必须可引用可追溯" },
    ],
  },
  {
    id: "consequence",
    label: "出错后果",
    options: [
      { id: "low", label: "影响很小" },
      { id: "medium", label: "会影响成绩/形象" },
      { id: "high", label: "可能造成严重后果" },
    ],
  },
];

export const pipeline = [
  {
    id: "input",
    title: "输入",
    plain: "你给出的材料、问题、目标和约束。",
    hard: "输入质量决定模型能看到什么。缺少背景、目标或格式要求时，模型会用默认模式补全。",
    beginnerMove: "每次提问至少写清楚：我要做什么、材料是什么、输出长什么样。",
  },
  {
    id: "tokens",
    title: "切分",
    plain: "文本会被拆成 token，进入模型的上下文窗口。",
    hard: "长材料不是越多越好。结构差的长输入会让重点被淹没，引用和细节也更容易漂移。",
    beginnerMove: "长文先分段编号，再要求 AI 按编号回答。",
  },
  {
    id: "reasoning",
    title: "生成",
    plain: "模型根据上下文生成最可能的回答。",
    hard: "生成过程擅长模式匹配、改写、归纳和迁移，但不是天然事实数据库。",
    beginnerMove: "让 AI 同时输出结论、依据和不确定点。",
  },
  {
    id: "tools",
    title: "工具",
    plain: "Agent 或应用可以调用搜索、代码、知识库、表格等工具。",
    hard: "工具调用会扩大能力，也会扩大错误传播和权限风险，所以需要人工确认点。",
    beginnerMove: "让 AI 做计划和草稿，把提交、发送、引用、删除留给你确认。",
  },
  {
    id: "evaluation",
    title: "评测",
    plain: "用标准判断 AI 输出能不能用。",
    hard: "可靠使用 AI 的关键不是相信一次回答，而是设计核查流程：事实、来源、格式、边界、人工修改成本。",
    beginnerMove: "每次重要输出都按准确、可查、可用三个维度打分。",
  },
];

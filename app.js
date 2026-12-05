(function () {
  'use strict';

  // Authentic Reicon Outline SVGs (reicon-react@1.2.7) — 18px glyph inside 24x24 frame
  var REICONS = {"ArrowRight": "<g fill=\"currentColor\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M13.4697 5.46967C13.7626 5.17678 14.2374 5.17678 14.5303 5.46967L20.5303 11.4697C20.8232 11.7626 20.8232 12.2374 20.5303 12.5303L14.5303 18.5303C14.2374 18.8232 13.7626 18.8232 13.4697 18.5303C13.1768 18.2374 13.1768 17.7626 13.4697 17.4697L18.1893 12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H18.1893L13.4697 6.53033C13.1768 6.23744 13.1768 5.76256 13.4697 5.46967Z\"/>\n  </g>", "ArrowUpRight": "<g fill=\"currentColor\">\n    <path d=\"M19 4.25C19.4142 4.25 19.75 4.58579 19.75 5V13C19.75 13.4142 19.4142 13.75 19 13.75C18.5858 13.75 18.25 13.4142 18.25 13V6.81066L5.53033 19.5303C5.23744 19.8232 4.76256 19.8232 4.46967 19.5303C4.17678 19.2374 4.17678 18.7626 4.46967 18.4697L17.1893 5.75H11C10.5858 5.75 10.25 5.41421 10.25 5C10.25 4.58579 10.5858 4.25 11 4.25H19Z\"/>\n  </g>", "Sun": "<g fill=\"currentColor\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 1.25C12.4142 1.25 12.75 1.58579 12.75 2V3C12.75 3.41421 12.4142 3.75 12 3.75C11.5858 3.75 11.25 3.41421 11.25 3V2C11.25 1.58579 11.5858 1.25 12 1.25ZM4.39861 4.39861C4.6915 4.10572 5.16638 4.10572 5.45927 4.39861L5.85211 4.79145C6.145 5.08434 6.145 5.55921 5.85211 5.85211C5.55921 6.145 5.08434 6.145 4.79145 5.85211L4.39861 5.45927C4.10572 5.16638 4.10572 4.6915 4.39861 4.39861ZM19.6011 4.39887C19.894 4.69176 19.894 5.16664 19.6011 5.45953L19.2083 5.85237C18.9154 6.14526 18.4405 6.14526 18.1476 5.85237C17.8547 5.55947 17.8547 5.0846 18.1476 4.79171L18.5405 4.39887C18.8334 4.10598 19.3082 4.10598 19.6011 4.39887ZM12 6.75C9.1005 6.75 6.75 9.1005 6.75 12C6.75 14.8995 9.1005 17.25 12 17.25C14.8995 17.25 17.25 14.8995 17.25 12C17.25 9.1005 14.8995 6.75 12 6.75ZM5.25 12C5.25 8.27208 8.27208 5.25 12 5.25C15.7279 5.25 18.75 8.27208 18.75 12C18.75 15.7279 15.7279 18.75 12 18.75C8.27208 18.75 5.25 15.7279 5.25 12ZM1.25 12C1.25 11.5858 1.58579 11.25 2 11.25H3C3.41421 11.25 3.75 11.5858 3.75 12C3.75 12.4142 3.41421 12.75 3 12.75H2C1.58579 12.75 1.25 12.4142 1.25 12ZM20.25 12C20.25 11.5858 20.5858 11.25 21 11.25H22C22.4142 11.25 22.75 11.5858 22.75 12C22.75 12.4142 22.4142 12.75 22 12.75H21C20.5858 12.75 20.25 12.4142 20.25 12ZM18.1476 18.1476C18.4405 17.8547 18.9154 17.8547 19.2083 18.1476L19.6011 18.5405C19.894 18.8334 19.894 19.3082 19.6011 19.6011C19.3082 19.894 18.8334 19.894 18.5405 19.6011L18.1476 19.2083C17.8547 18.9154 17.8547 18.4405 18.1476 18.1476ZM5.85211 18.1479C6.145 18.4408 6.145 18.9157 5.85211 19.2086L5.45927 19.6014C5.16638 19.8943 4.6915 19.8943 4.39861 19.6014C4.10572 19.3085 4.10572 18.8336 4.39861 18.5407L4.79145 18.1479C5.08434 17.855 5.55921 17.855 5.85211 18.1479ZM12 20.25C12.4142 20.25 12.75 20.5858 12.75 21V22C12.75 22.4142 12.4142 22.75 12 22.75C11.5858 22.75 11.25 22.4142 11.25 22V21C11.25 20.5858 11.5858 20.25 12 20.25Z\"/>\n  </g>", "Moon": "<g fill=\"currentColor\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.0174 2.80157C6.37072 3.29221 2.75 7.22328 2.75 12C2.75 17.1086 6.89137 21.25 12 21.25C16.7767 21.25 20.7078 17.6293 21.1984 12.9826C19.8717 14.6669 17.8126 15.75 15.5 15.75C11.4959 15.75 8.25 12.5041 8.25 8.5C8.25 6.18738 9.33315 4.1283 11.0174 2.80157ZM1.25 12C1.25 6.06294 6.06294 1.25 12 1.25C12.7166 1.25 13.0754 1.82126 13.1368 2.27627C13.196 2.71398 13.0342 3.27065 12.531 3.57467C10.8627 4.5828 9.75 6.41182 9.75 8.5C9.75 11.6756 12.3244 14.25 15.5 14.25C17.5882 14.25 19.4172 13.1373 20.4253 11.469C20.7293 10.9658 21.286 10.804 21.7237 10.8632C22.1787 10.9246 22.75 11.2834 22.75 12C22.75 17.9371 17.9371 22.75 12 22.75C6.06294 22.75 1.25 17.9371 1.25 12Z\"/>\n  </g>", "Github": "<g fill=\"currentColor\"><path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></g>", "Download": "<g fill=\"currentColor\">\n    <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 1.25C12.4142 1.25 12.75 1.58579 12.75 2V12.9726L14.4306 11.0119C14.7001 10.6974 15.1736 10.661 15.4881 10.9306C15.8026 11.2001 15.839 11.6736 15.5694 11.9881L12.5694 15.4881C12.427 15.6543 12.2189 15.75 12 15.75C11.7811 15.75 11.573 15.6543 11.4306 15.4881L8.43056 11.9881C8.16099 11.6736 8.19741 11.2001 8.51191 10.9306C8.8264 10.661 9.29988 10.6974 9.56944 11.0119L11.25 12.9726V2C11.25 1.58579 11.5858 1.25 12 1.25ZM6.99583 8.25196C7.41003 8.24966 7.74768 8.58357 7.74999 8.99778C7.7523 9.41199 7.41838 9.74964 7.00418 9.75194C5.91068 9.75803 5.1356 9.78643 4.54735 9.89448C3.98054 9.99859 3.65246 10.1658 3.40901 10.4092C3.13225 10.686 2.9518 11.0746 2.85315 11.8083C2.75159 12.5637 2.75 13.5648 2.75 15.0002V16.0002C2.75 17.4356 2.75159 18.4367 2.85315 19.1921C2.9518 19.9259 3.13225 20.3144 3.40901 20.5912C3.68577 20.868 4.07435 21.0484 4.80812 21.1471C5.56347 21.2486 6.56458 21.2502 8 21.2502H16C17.4354 21.2502 18.4365 21.2486 19.1919 21.1471C19.9257 21.0484 20.3142 20.868 20.591 20.5912C20.8678 20.3144 21.0482 19.9259 21.1469 19.1921C21.2484 18.4367 21.25 17.4356 21.25 16.0002V15.0002C21.25 13.5648 21.2484 12.5637 21.1469 11.8083C21.0482 11.0746 20.8678 10.686 20.591 10.4092C20.3475 10.1658 20.0195 9.99859 19.4527 9.89448C18.8644 9.78643 18.0893 9.75803 16.9958 9.75194C16.5816 9.74964 16.2477 9.41199 16.25 8.99778C16.2523 8.58357 16.59 8.24966 17.0042 8.25196C18.0857 8.25799 18.9871 8.28387 19.7236 8.41916C20.4816 8.55839 21.1267 8.82364 21.6517 9.34857C22.2536 9.95048 22.5125 10.7084 22.6335 11.6085C22.75 12.4754 22.75 13.5778 22.75 14.9453V16.0551C22.75 17.4227 22.75 18.525 22.6335 19.392C22.5125 20.2921 22.2536 21.0499 21.6517 21.6519C21.0497 22.2538 20.2919 22.5127 19.3918 22.6337C18.5248 22.7503 17.4225 22.7502 16.0549 22.7502H7.94513C6.57754 22.7502 5.47522 22.7503 4.60825 22.6337C3.70814 22.5127 2.95027 22.2538 2.34835 21.6519C1.74643 21.0499 1.48754 20.2921 1.36652 19.392C1.24996 18.525 1.24998 17.4227 1.25 16.0551V14.9453C1.24998 13.5778 1.24996 12.4754 1.36652 11.6085C1.48754 10.7084 1.74643 9.95048 2.34835 9.34857C2.87328 8.82363 3.51835 8.55839 4.27635 8.41916C5.01291 8.28387 5.9143 8.25798 6.99583 8.25196Z\"/>\n  </g>"};

  function reicon(name) {
    var body = REICONS[name] || '';
    return '<span class="reicon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' + body + '</svg></span>';
  }

  var DATA = {
  profile: {
    handle: 'saudademjj',
    domain: 'saudade.me',
    github: 'https://github.com/saudademjj',
    mergedPrCount: 26,
    allPrsUrl: 'https://github.com/pulls?q=is%3Apr+author%3Asaudademjj+is%3Amerged+-user%3Asaudademjj',
    siteSource: 'https://github.com/saudademjj/saudademjj.github.io',
  },

  islet: {
    id: 'islet',
    version: 'v0.5.1',
    releaseDate: '2026-12-04',
    stack: ['Rust', 'Tauri', 'React', 'P2P'],
    repoUrl: 'https://github.com/saudademjj/islet-launcher',
    downloadUrl: 'https://github.com/saudademjj/islet-launcher/releases/latest',
    name: { zh: 'Islet (草岛)', en: 'Islet' },
    tagline: {
      zh: '小而快的跨平台 Minecraft Java 启动器',
      en: 'Tiny, fast, cross-platform Minecraft: Java Edition launcher',
    },
    desc: {
      zh: '基于 Rust 原生核心与系统 WebView 构建，Windows 安装包仅 5 MB。每个世界都是独立草岛，支持 Modrinth / CurseForge 一键依赖同步、Scaffolding 加密 P2P 房码联机与崩溃日志人话归因。',
      en: 'Built on a native Rust core and system WebView with a 5 MB Windows installer. Every world is its own island: Modrinth & CurseForge dependency sync, encrypted Scaffolding P2P room-code multiplayer, and plain-language crash diagnostics.',
    },
    metrics: [
      { value: '5 MB', zh: 'Windows 安装包', en: 'Windows installer' },
      { value: 'U/ P2P', zh: '零端口映射加密联机', en: 'Encrypted LAN room codes' },
      { value: '3 OS', zh: 'Windows · macOS · Linux', en: 'Windows · macOS · Linux' },
    ],
    screens: [
      {
        id: 'home',
        label: { zh: '主界面', en: 'Home' },
        src: {
          zh: { light: 'assets/islet-zh-light.png', dark: 'assets/islet-zh-dark.png' },
          en: { light: 'assets/islet-light.png', dark: 'assets/islet-dark.png' },
        },
        alt: { zh: 'Islet 草岛启动器主界面', en: 'Islet launcher home view' },
      },
      {
        id: 'mods',
        label: { zh: '模组管理', en: 'Mods' },
        src: {
          zh: { light: 'assets/islet-zh-mods.png', dark: 'assets/islet-zh-mods.png' },
          en: { light: 'assets/islet-en-mods.png', dark: 'assets/islet-en-mods.png' },
        },
        alt: { zh: 'Islet Modrinth 与 CurseForge 模组管理界面', en: 'Islet mods manager view' },
      },
      {
        id: 'multiplayer',
        label: { zh: '房码联机', en: 'Multiplayer' },
        src: {
          zh: { light: 'assets/islet-zh-multiplayer.png', dark: 'assets/islet-zh-multiplayer.png' },
          en: { light: 'assets/islet-en-multiplayer.png', dark: 'assets/islet-en-multiplayer.png' },
        },
        alt: { zh: 'Islet 加密 P2P 房码联机界面', en: 'Islet P2P multiplayer view' },
      },
      {
        id: 'crash',
        label: { zh: '崩溃诊断', en: 'Crash Aid' },
        src: {
          zh: { light: 'assets/islet-zh-crash.png', dark: 'assets/islet-zh-crash.png' },
          en: { light: 'assets/islet-en-crash.png', dark: 'assets/islet-en-crash.png' },
        },
        alt: { zh: 'Islet 自动崩溃日志诊断界面', en: 'Islet automated crash diagnostics view' },
      },
    ],
  },

  factorio: {
    id: 'factorio',
    version: 'v0.2.0',
    releaseDate: '2026-12-05',
    stack: ['Rust', 'Lua', 'MCP', 'RCON'],
    repoUrl: 'https://github.com/saudademjj/factorio-ai-commander-space-age',
    downloadUrl: 'https://github.com/saudademjj/factorio-ai-commander-space-age/releases/latest',
    wikiUrl: 'https://github.com/saudademjj/factorio-ai-commander-space-age/wiki',
    pythonUrl: 'https://github.com/saudademjj/factorio-ai-commander',
    name: { zh: 'Factorio AI Commander', en: 'Factorio AI Commander' },
    tagline: {
      zh: '异星工厂 2.1 与太空时代的 Rust AI 工程师队友',
      en: 'Rust AI engineer teammate for Factorio 2.1 & Space Age',
    },
    desc: {
      zh: '由 Python 完整重写为原生 Rust 二进制（fai / fai-mcp）与轻量 factorio_ai_bridge Lua Mod，免运行环境安装。在游戏聊天框输入 @ai 或接入 Claude Code / Cursor 等 MCP 客户端，AI 自动推算配比、走线传送带并操控角色亲手施工，零作弊且支持多人联机。',
      en: 'Rewritten from Python into native Rust binaries (fai / fai-mcp) paired with the lightweight factorio_ai_bridge Lua mod. Type @ai in game chat or connect any MCP client to plan production ratios, route belts, and place entities in-game without cheats.',
    },
    metrics: [
      { value: 'Rust', zh: '零运行时原生二进制', en: 'Zero-runtime native binaries' },
      { value: 'MCP', zh: '游戏聊天 & 任意客户端', en: 'In-game chat & MCP clients' },
      { value: '0 Cheat', zh: '角色亲手施工 · 支持联机', en: 'Hand-built · Multiplayer safe' },
    ],
    commands: [
      {
        id: 'red-science',
        cmd: '@ai build 30/min red science',
        label: { zh: '红瓶产线', en: 'Red Science' },
        steps: [
          { stage: 'PLAN', text: 'ratio_solver -> 5x assembling-machine-1, 1x gear-wheel, 0.5/s copper + 1.0/s iron' },
          { stage: 'ROUTE', text: 'belt_router -> 14 tiles transport-belt, 10x inserter, 2x small-electric-pole' },
          { stage: 'BUILD', text: 'fai-mcp -> RCON -> lua_bridge.walk_and_place(28 entities, cheats=false)' },
          { stage: 'DONE', text: '30.0/min automation-science-pack active @ (x: 42, y: -18)' },
        ],
      },
      {
        id: 'smelting',
        cmd: '@ai expand iron smelting to 1 full yellow belt',
        label: { zh: '铁板冶炼', en: 'Iron Smelting' },
        steps: [
          { stage: 'PLAN', text: 'throughput_target -> 15.0/s iron-plate -> 48x stone-furnace (24 per side)' },
          { stage: 'ROUTE', text: 'coal_ore_split -> 2x splitter, dual input lane + merged center output belt' },
          { stage: 'BUILD', text: 'fai-mcp -> RCON -> lua_bridge.batch_construct(162 entities, inventory_check=ok)' },
          { stage: 'DONE', text: '15.0/s iron-plate saturated on main bus lane #1' },
        ],
      },
      {
        id: 'space-age',
        cmd: '@ai audit Vulcanus foundry power & tungsten throughput',
        label: { zh: '太空时代', en: 'Space Age' },
        steps: [
          { stage: 'SCAN', text: 'surface("vulcanus") -> 4x foundry, 2x big-mining-drill, 18.4 MW steam-turbine' },
          { stage: 'CHECK', text: 'bottleneck detected -> calcite feed 0.6/s < 1.2/s required across foundry row' },
          { stage: 'PATCH', text: 'fai-mcp -> RCON -> lua_bridge.upgrade_inserters(bulk-inserter, count=6)' },
          { stage: 'DONE', text: 'Vulcanus molten-iron & tungsten output balanced at 99.2% uptime' },
        ],
      },
    ],
  },

  upstreamPrs: [
    {
      repo: 'lance-format/lance',
      num: '#11600',
      lang: 'Rust',
      group: 'rust',
      date: '2026-12',
      url: 'https://github.com/lance-format/lance/pull/11600',
      zh: '修复分片复用清理（fragment-reuse cleanup）中跨版本索引可达性计算',
      en: 'Compute per-version reach for fragment-reuse index cleanup',
    },
    {
      repo: 'nushell/nushell',
      num: '#19675',
      lang: 'Rust',
      group: 'rust',
      date: '2026-11',
      url: 'https://github.com/nushell/nushell/pull/19675',
      zh: '修复 semver 版本递增错误中的 Span::unknown() 缺失精准源码位置',
      en: 'Replace Span::unknown() in semver bump diagnostics',
    },
    {
      repo: 'orhun/git-cliff',
      num: '#1450',
      lang: 'Rust',
      group: 'rust',
      date: '2026-03',
      url: 'https://github.com/orhun/git-cliff/pull/1450',
      zh: '修复环境变量路径列表在 clap CLI 参数解析中的分隔逻辑',
      en: 'Split environment path lists correctly for clap argument parsing',
    },
    {
      repo: 'Effect-TS/effect',
      num: '#11019',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-12',
      url: 'https://github.com/Effect-TS/effect/pull/11019',
      zh: '修复浏览器 IndexedDB 存储层未正确封装 KeyValueStoreError 异常',
      en: 'Fail with KeyValueStoreError in BrowserKeyValueStore.layerIndexedDb',
    },
    {
      repo: 'markedjs/marked',
      num: '#4290',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-11',
      url: 'https://github.com/markedjs/marked/pull/4290',
      zh: '修复引用块内列表续行重解析时的词法状态丢失（含 #4291）',
      en: 'Preserve lexer state when re-lexing quoted list continuations (+ #4291)',
    },
    {
      repo: 'Nano-Collective/nanocoder',
      num: '#2541',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-12',
      url: 'https://github.com/Nano-Collective/nanocoder/pull/2541',
      zh: '合并并发 Token 刷新请求并修复守护进程文件监听遵守 .gitignore（含 #2542）',
      en: 'Coalesce concurrent token refreshes & respect .gitignore in file watcher (+ #2542)',
    },
    {
      repo: 'TabularisDB/tabularis',
      num: '#1720',
      lang: 'Rust / TS',
      group: 'rust',
      date: '2026-12',
      url: 'https://github.com/TabularisDB/tabularis/pull/1720',
      zh: '新增数据库 ER 关系图导出为 Graphviz DOT 与自动化 PR 标签流（含 #1763）',
      en: 'Export database ER diagrams as Graphviz DOT & automate PR labeling (+ #1763)',
    },
    {
      repo: 'renovatebot/renovate',
      num: '#42012',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-03',
      url: 'https://github.com/renovatebot/renovate/pull/42012',
      zh: '为 Renovate 仓库新增模块标签自动同步 CI 工具链',
      en: 'Add automated module label sync CI tooling',
    },
    {
      repo: 'pandas-dev/pandas',
      num: '#64649',
      lang: 'Python',
      group: 'other',
      date: '2026-03',
      url: 'https://github.com/pandas-dev/pandas/pull/64649',
      zh: '明确 Index.union 在含重复键场景下的保留行为文档规范',
      en: 'Clarify duplicate-preserving behavior in Index.union',
    },
    {
      repo: 'super-productivity',
      num: '#12198',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-12',
      url: 'https://github.com/super-productivity/super-productivity/pull/12198',
      zh: '修复快照恢复归档持久化、Markdown 同步与拖拽日程预览（共 4 项合并 PR）',
      en: 'Fix archive snapshot hydration, sync-md parsing & schedule drag preview (4 merged PRs)',
    },
    {
      repo: 'Flagsmith/flagsmith',
      num: '#6993',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-04',
      url: 'https://github.com/Flagsmith/flagsmith/pull/6993',
      zh: '修复项目列表未就绪时 PermissionsTabs 渲染崩溃问题',
      en: 'Prevent PermissionsTabs crash before projects finish loading',
    },
    {
      repo: 'ngrx/platform',
      num: '#5119',
      lang: 'TypeScript',
      group: 'ts',
      date: '2026-03',
      url: 'https://github.com/ngrx/platform/pull/5119',
      zh: '将文档应用组件输入迁移重构为 Angular Signal Inputs',
      en: 'Refactor docs app component inputs to Angular signal inputs',
    },
    {
      repo: 'komodorio/helm-dashboard',
      num: '#667',
      lang: 'Go / JS',
      group: 'other',
      date: '2026-03',
      url: 'https://github.com/komodorio/helm-dashboard/pull/667',
      zh: '修复已安装 Helm 包列表渲染键冲突问题',
      en: 'Use unique keys for installed Helm package lists',
    },
  ],

  systems: [
    {
      name: 'message',
      url: 'https://github.com/saudademjj/message',
      stack: 'Go · WebSocket · React 19 · Web Crypto',
      kind: { zh: '安全通信', en: 'Cryptography' },
      zh: '零知识端到端加密通信架构：Go WebSocket 中继层仅透传密文，客户端使用 Web Crypto API 完成本地 RSA-OAEP 与 AES-GCM 加解密。',
      en: 'Zero-knowledge E2EE relay where the Go WebSocket server forwards ciphertext only and clients perform local RSA-OAEP + AES-GCM cryptography.',
    },
    {
      name: 'nonogram-cdcl',
      url: 'https://github.com/saudademjj/nonogram-cdcl',
      stack: 'TypeScript · SAT · CDCL',
      kind: { zh: '算法求解器', en: 'Solver' },
      zh: '纯 Node 实现的 Nonogram 约束 SAT 编码与冲突驱动子句学习（CDCL）求解器，零外部求解库依赖。',
      en: 'Nonogram constraint SAT encoder and Conflict-Driven Clause Learning (CDCL) solver written from scratch in plain Node.',
    },
    {
      name: 'endless-puzzle-maze',
      url: 'https://github.com/saudademjj/endless-puzzle-maze',
      liveUrl: 'https://saudade.me/endless-puzzle-maze/',
      stack: 'JavaScript · 16×16 Canvas Engine',
      kind: { zh: '原生引擎', en: 'Game Engine' },
      zh: '无尽迷塔：纯原生零依赖 16×16 像素 2D 逻辑解谜迷宫，含 16 座手工秘室、四室模组拼构生成与系统级机关交互。',
      en: 'Endless Sanctum: zero-dependency 16×16 pixel logic maze with 16 handcrafted chambers, modular 4-room generation, and systemic mechanics.',
    },
    {
      name: 'fitness-food',
      url: 'https://github.com/saudademjj/fitness-food',
      stack: 'Next.js 15 · PostgreSQL · Qwen AI',
      kind: { zh: '全栈应用', en: 'Full-Stack' },
      zh: '中文自然语言饮食记录应用，以 PostgreSQL 确定性营养数据库优先检索并辅以多路 AI 校验，覆盖 23 项营养维度。',
      en: 'Natural-language Chinese meal logger backed by deterministic PostgreSQL nutrition tables and multi-pass AI verification across 23 nutrients.',
    },
    {
      name: 'Lovejournal-New',
      url: 'https://github.com/saudademjj/Lovejournal-New',
      stack: 'FastAPI · React · PostgreSQL GIST',
      kind: { zh: '地理空间', en: 'Geospatial' },
      zh: '结合时间线与地理空间索引的个人记录平台，支持 Markdown 日记、照片 EXIF 坐标解析与 PostgreSQL GIST 地图聚合。',
      en: 'Personal timeline and map archive pairing Markdown entries, photo EXIF extraction, and PostgreSQL GIST geospatial clustering.',
    },
    {
      name: 'library',
      url: 'https://github.com/saudademjj/library',
      stack: 'Next.js 16 · Hono · Drizzle · RBAC',
      kind: { zh: '全栈系统', en: 'Platform' },
      zh: '全栈座位预约与二维码签到平台，实现并发无冲突选座约束、状态机流转与细粒度 RBAC 权限控制。',
      en: 'Full-stack seat reservation and QR check-in platform with conflict-free booking constraints and role-based access control.',
    },
    {
      name: 'changsheng-jin',
      url: 'https://github.com/saudademjj/changsheng-jin',
      liveUrl: 'https://saudade.me/changsheng-jin/',
      stack: 'React 19 · TypeScript · Vite',
      kind: { zh: '交互叙事', en: 'Interactive Fiction' },
      zh: '长生烬：六幕互动修仙文字志，专为移动与桌面端打造的极简古籍排版阅读体验。',
      en: 'Six-act interactive xianxia text chronicle crafted for distraction-free classical typography reading on desktop and mobile.',
    },
  ],
};

  var root = document.documentElement;
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    lang: root.getAttribute('data-lang') === 'en' ? 'en' : 'zh',
    theme: root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    isletTab: 'home',
    factorioCmd: 'red-science',
    prFilter: 'all',
  };

  function t(obj) {
    return obj[state.lang] || obj.zh;
  }

  // Shared-element sliding nav indicator
  var navEl = document.querySelector('.main-nav');
  var navIndicator = document.getElementById('nav-indicator');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);
  var activeLink = navLinks[0] || null;
  var hoveredLink = null;

  function positionNavIndicator(target) {
    if (!navIndicator || !navEl || !target) return;
    var navRect = navEl.getBoundingClientRect();
    var linkRect = target.getBoundingClientRect();
    if (!linkRect.width) return;
    navIndicator.style.width = linkRect.width.toFixed(1) + 'px';
    navIndicator.style.transform = 'translateX(' + (linkRect.left - navRect.left).toFixed(1) + 'px)';
  }

  function updateNavOnScroll() {
    var scrollY = window.scrollY;
    var scrollPos = scrollY + 140;
    var activeId = sections.length ? sections[0].id : '';
    var atBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    if (atBottom && sections.length) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollPos) {
          activeId = sections[i].id;
        }
      }
    }
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('active', isMatch);
      if (isMatch) activeLink = link;
    });
    positionNavIndicator(hoveredLink || activeLink);
  }

  function syncImages() {
    var homeScreen = DATA.islet.screens[0];
    var heroImg = document.getElementById('hero-islet-img');
    if (heroImg) {
      heroImg.src = homeScreen.src[state.lang][state.theme];
      heroImg.alt = t(homeScreen.alt);
    }
    var activeScreen = DATA.islet.screens.find(function (s) { return s.id === state.isletTab; }) || homeScreen;
    var stageImg = document.getElementById('islet-stage-img');
    if (stageImg) {
      stageImg.src = activeScreen.src[state.lang][state.theme];
      stageImg.alt = t(activeScreen.alt);
    }
  }

  function renderControls() {
    document.getElementById('hero-title').innerHTML = state.lang === 'zh'
      ? '原生内核，<br>直达现场的开源软件。'
      : 'Native-core<br>open-source software.';
    document.getElementById('lang-toggle').textContent = state.lang === 'zh' ? 'EN' : '中文';
    document.getElementById('theme-toggle').innerHTML = reicon(state.theme === 'dark' ? 'Sun' : 'Moon') +
      '<span>' + (state.lang === 'zh' ? (state.theme === 'dark' ? '浅色' : '深色') : (state.theme === 'dark' ? 'Light' : 'Dark')) + '</span>';
    document.getElementById('gh-header-link').innerHTML = reicon('Github') + '<span>GitHub</span>';
    document.getElementById('hero-cta-primary').innerHTML =
      '<span>' + (state.lang === 'zh' ? '浏览旗舰作品' : 'Explore Flagships') + '</span>' + reicon('ArrowRight');
    document.getElementById('hero-cta-secondary').innerHTML =
      reicon('Github') + '<span>' + (state.lang === 'zh' ? 'GitHub 主页' : 'GitHub Profile') + '</span>';
  }

  function renderIslet() {
    document.getElementById('islet-desc').textContent = t(DATA.islet.desc);
    document.getElementById('islet-actions').innerHTML =
      '<a class="link-pill" target="_blank" rel="noopener noreferrer" href="' + DATA.islet.downloadUrl + '">' +
        reicon('Download') + '<span>' + (state.lang === 'zh' ? '下载 ' : 'Download ') + DATA.islet.version + '</span>' +
      '</a>' +
      '<a class="link-text" target="_blank" rel="noopener noreferrer" href="' + DATA.islet.repoUrl + '">' +
        '<span>' + (state.lang === 'zh' ? '查看源码' : 'Source') + '</span>' + reicon('ArrowUpRight') +
      '</a>';

    var tabsEl = document.getElementById('islet-tabs');
    tabsEl.innerHTML = DATA.islet.screens.map(function (s) {
      var active = s.id === state.isletTab;
      return '<button type="button" role="tab" aria-selected="' + active + '" class="seg-btn' + (active ? ' is-active' : '') + '" data-tab="' + s.id + '">' + t(s.label) + '</button>';
    }).join('');
    tabsEl.querySelectorAll('.seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.isletTab = btn.getAttribute('data-tab');
        renderIslet();
        syncImages();
      });
    });

    document.getElementById('islet-metrics').innerHTML = DATA.islet.metrics.map(function (m) {
      return '<div><div class="spec-val">' + m.value + '</div><div class="spec-txt">' + t(m) + '</div></div>';
    }).join('');
  }

  function renderFactorio() {
    document.getElementById('factorio-desc').textContent = t(DATA.factorio.desc);
    document.getElementById('factorio-actions').innerHTML =
      '<a class="link-pill" target="_blank" rel="noopener noreferrer" href="' + DATA.factorio.downloadUrl + '">' +
        reicon('Download') + '<span>' + (state.lang === 'zh' ? '下载 ' : 'Download ') + DATA.factorio.version + '</span>' +
      '</a>' +
      '<a class="link-text" target="_blank" rel="noopener noreferrer" href="' + DATA.factorio.wikiUrl + '"><span>Wiki</span>' + reicon('ArrowUpRight') + '</a>' +
      '<a class="link-text" target="_blank" rel="noopener noreferrer" href="' + DATA.factorio.repoUrl + '"><span>Rust ' + (state.lang === 'zh' ? '源码' : 'Source') + '</span>' + reicon('ArrowUpRight') + '</a>';

    var cmdTabs = document.getElementById('factorio-cmd-tabs');
    cmdTabs.innerHTML = DATA.factorio.commands.map(function (c) {
      return '<button type="button" class="cmd-tab' + (c.id === state.factorioCmd ? ' is-active' : '') + '" data-cmd="' + c.id + '">' + t(c.label) + '</button>';
    }).join('');
    cmdTabs.querySelectorAll('.cmd-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.factorioCmd = btn.getAttribute('data-cmd');
        renderFactorio();
      });
    });

    var active = DATA.factorio.commands.find(function (c) { return c.id === state.factorioCmd; }) || DATA.factorio.commands[0];
    document.getElementById('factorio-cmd-line').innerHTML = '<span>$</span>' + active.cmd;
    document.getElementById('factorio-trace').innerHTML = active.steps.map(function (st) {
      return '<div class="trace-row" data-stage="' + st.stage + '"><span class="trace-stage">' + st.stage + '</span><span class="trace-text">' + st.text + '</span></div>';
    }).join('');

    document.getElementById('factorio-metrics').innerHTML = DATA.factorio.metrics.map(function (m) {
      return '<div><div class="spec-val">' + m.value + '</div><div class="spec-txt">' + t(m) + '</div></div>';
    }).join('');
  }

  function renderPrs() {
    var list = DATA.upstreamPrs.filter(function (pr) {
      return state.prFilter === 'all' || pr.group === state.prFilter;
    });
    document.getElementById('pr-ledger').innerHTML = list.map(function (pr) {
      return '<a class="pr-row" target="_blank" rel="noopener noreferrer" href="' + pr.url + '">' +
        '<span class="pr-repo">' + pr.repo + '</span>' +
        '<span class="pr-num">' + pr.num + '</span>' +
        '<span class="pr-summary">' + t(pr) + '</span>' +
        '<span class="pr-lang">' + pr.lang + '</span>' +
        '<span class="pr-date">' + pr.date + '</span>' +
        '<span class="pr-arrow">' + reicon('ArrowUpRight') + '</span>' +
      '</a>';
    }).join('');
    document.getElementById('all-prs-link').innerHTML =
      '<span>' + (state.lang === 'zh' ? '在 GitHub 查看全部 26 项已合并 PR' : 'View all 26 merged PRs on GitHub') + '</span>' + reicon('ArrowUpRight');
  }

  function renderSystems() {
    document.getElementById('systems-grid').innerHTML = DATA.systems.map(function (s) {
      var live = s.liveUrl
        ? '<a target="_blank" rel="noopener noreferrer" href="' + s.liveUrl + '"><span>' + (state.lang === 'zh' ? '在线体验' : 'Live') + '</span>' + reicon('ArrowUpRight') + '</a>'
        : '';
      return '<article class="sys-item">' +
        '<div class="sys-head"><h3 class="sys-name">' + s.name + '</h3><span class="sys-stack">' + s.stack + '</span></div>' +
        '<p class="sys-desc">' + t(s) + '</p>' +
        '<div class="sys-links">' +
          '<a target="_blank" rel="noopener noreferrer" href="' + s.url + '"><span>' + (state.lang === 'zh' ? '源码仓库' : 'Repository') + '</span>' + reicon('ArrowUpRight') + '</a>' +
          live +
        '</div>' +
      '</article>';
    }).join('');
  }

  function persistState() {
    try {
      localStorage.setItem('saudade-lang', state.lang);
      localStorage.setItem('saudade-theme', state.theme);
    } catch (e) {}
  }

  function renderAll() {
    root.setAttribute('data-lang', state.lang);
    root.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    root.setAttribute('data-theme', state.theme);
    document.querySelectorAll('[data-zh][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute(state.lang === 'en' ? 'data-en' : 'data-zh');
    });
    renderControls();
    renderIslet();
    renderFactorio();
    renderPrs();
    renderSystems();
    syncImages();
    requestAnimationFrame(function () {
      positionNavIndicator(hoveredLink || activeLink);
    });
  }

  document.getElementById('lang-toggle').addEventListener('click', function () {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    persistState();
    renderAll();
  });

  document.getElementById('theme-toggle').addEventListener('click', function (e) {
    var next = state.theme === 'dark' ? 'light' : 'dark';
    var btn = e.currentTarget;
    if (prefersReduced || typeof document.startViewTransition !== 'function') {
      state.theme = next;
      persistState();
      renderAll();
      return;
    }
    var r = btn.getBoundingClientRect();
    var cx = r.left + r.width / 2;
    var cy = r.top + r.height / 2;
    var maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
    var tr = document.startViewTransition(function () {
      state.theme = next;
      persistState();
      renderAll();
    });
    tr.ready.then(function () {
      document.documentElement.animate(
        {
          clipPath: [
            'circle(0px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)',
            'circle(' + maxR.toFixed(1) + 'px at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)',
          ],
        },
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }).catch(function () {});
  });

  document.getElementById('factorio-media-tabs').addEventListener('click', function (e) {
    var btn = e.target.closest('.seg-btn');
    if (!btn) return;
    this.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.remove('is-active'); });
    btn.classList.add('is-active');
    var img = document.getElementById('factorio-img');
    img.src = btn.getAttribute('data-media') === 'gif' ? 'assets/factorio-promo.gif' : 'assets/factorio-preview.png';
  });

  document.getElementById('pr-filters').addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    this.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('is-active'); });
    btn.classList.add('is-active');
    state.prFilter = btn.getAttribute('data-filter');
    renderPrs();
  });

  navLinks.forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      hoveredLink = link;
      positionNavIndicator(link);
    });
    link.addEventListener('focus', function () {
      hoveredLink = link;
      positionNavIndicator(link);
    });
  });

  if (navEl) {
    navEl.addEventListener('mouseleave', function () {
      hoveredLink = null;
      positionNavIndicator(activeLink);
    });
    navEl.addEventListener('focusout', function () {
      hoveredLink = null;
      positionNavIndicator(activeLink);
    });
  }

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  window.addEventListener('resize', updateNavOnScroll, { passive: true });
  window.addEventListener('load', updateNavOnScroll);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      positionNavIndicator(hoveredLink || activeLink);
    });
  }

  renderAll();
  updateNavOnScroll();
})();

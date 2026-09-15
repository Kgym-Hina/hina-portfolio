"use strict";

const translations = {
  zh: {
    skipLink: "跳到主要内容",
    brandHome: "BG8LRR 作品集首页",
    pageTitle: "BG8LRR · 嵌入式与全栈开发作品集",
    pageDescription: "BG8LRR 的嵌入式、IoT、移动端与全栈开发作品集。",
    navLabel: "主要导航",
    navAbout: "关于",
    navWork: "项目",
    navProcess: "方法",
    navContact: "联系",
    navDownload: "下载 ZIP",
    navOpen: "打开导航",
    navClose: "关闭导航",
    languageToggleLabel: "切换语言",
    personalInfo: "个人信息",
    heroRole: "独立开发者 · 全栈与嵌入式",
    heroTitle: "BG8LRR<br /><em>全栈与嵌入式开发者。</em>",
    heroLead: "我做硬件，也写软件。从传感器与固件，到移动应用和后端系统。",
    heroViewWork: "查看代表项目",
    heroDownload: "下载项目 ZIP",
    factBasedIn: "所在地",
    factLocation: "重庆，中国",
    factFocus: "专长",
    factContact: "联系",
    factEmail: "发一封邮件 ↗",
    heroVisualLabel: "Tree Tilt 设备监测界面预览",
    treeTiltImageAlt: "Tree Tilt 树木倾斜监测仪表盘示意图",
    visualCaption: "<span>端到端</span> 从数据采集到可理解的决策界面",
    capabilityKicker: "Profile",
    capabilityTitle: "跨越硬件与软件的<br /><span>独立开发实践。</span>",
    capabilityLead: "从板级 Bring-up 到移动端交付，我以系统整体为视角：把接口、数据与交互整理成可验证、可维护的实际作品。",
    capability1Title: "设备与固件",
    capability1Desc: "ESP32、STM32、nRF52、FreeRTOS、传感器采集、低功耗、BLE、LoRaWAN、MQTT 与硬件联调。",
    capability2Title: "客户端与桌面端",
    capability2Desc: "Flutter / Dart、Android、Electron、macOS 工具、设备配置界面与实时数据展示。",
    capability3Title: "后端与数据",
    capability3Desc: "C# / ASP.NET Core、Node.js / TypeScript、PostgreSQL、Supabase、WebSocket 与 API 设计。",
    capability4Title: "交付与沟通",
    capability4Desc: "把技术问题整理成可复现的测试、明确的方案和客户可以做决定的信息。",
    workKicker: "Selected work",
    workTitle: "作品",
    projectCount: "{count} 个项目",
    workLead: "公开客户项目与原创实践整理在同一处。真实图片优先，点击任一项目可查看双语简介、项目重点与技术信息。",
    filterLabel: "按领域筛选项目",
    filterAll: "全部",
    filterUpwork: "Upwork",
    filterEmbedded: "嵌入式 / IoT",
    filterApp: "移动端 / 全栈",
    filterDesktop: "桌面工具",
    openImage: "打开图片",
    openProject: "查看详情",
    responsibilityLabel: "我负责",
    valueLabel: "带来的价值",
    featureLabel: "主要功能",
    projectLabel: "项目内容",
    project1Title: "Tree Tilt <span>树木倾斜与风暴摇晃监测</span>",
    project1ModalTitle: "Tree Tilt · 树木倾斜与风暴摇晃监测",
    project1Summary: "面向户外树木状态监测的物联网原型，从传感器采集、运动指标到移动端展示，完成一套可实际测试的端到端方案。",
    project1Detail1: "设备端采集与 BLE 通信、Android 测试 App、实时状态展示、Shake Index 方案、LoRaWAN 扩展与电池寿命评估。",
    project1Detail2: "让传感器原始数据变成客户可以直接理解和验证的测试界面，减少固件与验证工具之间的断层。",
    project1ModalDescription: "nRF52840 + ADXL362 + BLE 的端到端 IoT POC",
    project1ImageAlt: "Tree Tilt 树木倾斜监测仪表盘示意图",
    project1Focus: "端到端 IoT POC",
    project2Title: "NEX-A200 / NEX-C100 <span>人流与环境感知设备</span>",
    project2ModalTitle: "NEX-A200 / NEX-C100 · 人流与环境感知设备",
    project2Summary: "面向实际部署环境的传感设备，涉及人员检测、ToF、环境传感和 LoRa 通信，覆盖原型验证到硬件调试。",
    project2Detail1: "围绕 STM32U0、RAK3172、PIR、VL53L5CX、SHT41 进行硬件与固件联调，处理初始化、复位脚、板级连接和返修问题。",
    project2Detail2: "能从原理图、器件、供电与焊接一路追到固件现象，并把故障原因和处理方案翻译成客户能决策的信息。",
    project2ModalDescription: "STM32U0 + ToF + LoRaWAN 的设备 Bring-up 与现场验证",
    project2ImageAlt: "NEX-A200 人流与环境感知设备示意图",
    project2Focus: "设备 Bring-up 与现场验证",
    project3Title: "LAOLINKS <span>跨境物流管理平台 MVP</span>",
    project3ModalTitle: "LAOLINKS · 跨境物流管理平台 MVP",
    project3Summary: "围绕物流业务的多角色平台原型，覆盖移动端界面、数据管理、后端和实时能力，为后续业务扩展预留结构。",
    project3Detail1: "使用 Flutter / Dart 构建跨平台客户端，实现角色登录、Driver / Shipper 数据管理、货源列表和筛选等核心模块。",
    project3Detail2: "从业务需求快速拆出可落地的 MVP，同时处理客户端状态、数据模型与后端接口，不把交付停在 UI Demo。",
    project3ModalDescription: "Flutter 客户端 + Serverpod / PostgreSQL 后端",
    project3ImageAlt: "LAOLINKS 跨境物流管理平台界面示意图",
    project3Focus: "多角色物流平台 MVP",
    project4Title: "macOS 工作机会通知工具 <span>把信息变成及时行动</span>",
    project4ModalTitle: "macOS 工作机会通知工具",
    project4Summary: "为提升自由职业平台信息获取效率开发的桌面工具，负责定时抓取、去重、通知、快捷复制和 DMG 打包。",
    project4Detail1: "本地保存登录会话、定时刷新职位信息、去重、接入 macOS 原生通知，并支持打开原始页面和快速复制。",
    project4Detail2: "把浏览器会话、网络请求、本地存储和系统通知整合成一个能真正服务于日常工作流的桌面闭环。",
    project4ModalDescription: "Electron / Node.js 桌面自动化工具",
    project4ImageAlt: "macOS 工作机会通知工具界面示意图",
    project4Focus: "桌面端工作流自动化",
    project5Title: "自行车码表 <span>在资源受限设备上做出好体验</span>",
    project5ModalTitle: "自行车码表 · 嵌入式交互设备",
    project5Summary: "以 ESP32-S3 为主控，结合 FreeRTOS 与 LVGL 构建设备端 UI，并规划导航、健康数据、传感器接入与移动端配套。",
    project5Detail1: "多任务架构、设备端交互界面、传感器与户外状态管理，同时关注续航和长期维护。",
    project5Detail2: "把嵌入式实时系统、图形界面和产品交互放在同一个持续迭代的个人项目里验证。",
    project5ModalDescription: "ESP32-S3 + FreeRTOS + LVGL 的个人长期项目",
    project5ImageAlt: "自行车码表嵌入式交互设备示意图",
    project5Focus: "资源受限设备交互",
    imageNote: "真实 Upwork 图片优先展示，随后是原创项目预览；点击任一项目，在详情卡片中查看介绍、技术重点与来源说明。",
    upworkSourceLabel: "Upwork / 公开作品",
    upworkDetailLabel: "公开界面素材",
    upworkNote: "图片来自 Upwork 公开作品集，已随仓库本地化保存；点击任意卡片可浏览三组详细图片。",
    realPollutionSummary: "Flutter 移动端地图体验，将污染信息、地点与导航式交互放进一张可探索的香港地图。",
    realPollutionDetail: "作品公开展示的是地图、地点与污染信息协同呈现的移动端界面；本页仅整理公开可见的项目内容。",
    realPollutionStack: "Flutter · 香港地图体验",
    realAgriSummary: "多平台农业管理系统的业务界面，强调角色、数据与日常运营流程的统一。",
    realAgriDetail: "作品公开展示了围绕农业运营的数据与角色界面；本页保留界面方向与技术背景，不包含任何客户私密数据。",
    realAgriStack: "多平台 ERP · 农业运营",
    realSurveillanceSummary: ".NET / ASP.NET / Blazor 方向的警务监控集成界面，关注受保护连接与可操作的系统状态。",
    realSurveillanceDetail: "作品公开展示了系统状态与受保护连接的管理界面；本页不复现或披露任何非公开的系统信息。",
    realSurveillanceStack: ".NET · ASP.NET · Blazor",
    processKicker: "03 / Process",
    processTitle: "让每一个交接点，<br /><span>都看得见。</span>",
    processLead: "好的系统不只在代码里。它还体现在测试怎么复现、状态怎么解释、需求怎么收敛，以及下一位接手的人能不能继续推进。",
    process1: "先把目标、约束和可以验证的最小结果说清楚。",
    process2: "把设备、数据、客户端和接口之间的边界接起来。",
    process3: "用真实数据、真实设备和可复现的测试验证假设。",
    process4: "整理文档、交付包和下一步，让项目可以继续生长。",
    contactKicker: "联系",
    contactTitle: "一起做点有意思的事。",
    profileDownload: "下载可分享简介",
    projectDownload: "下载项目 ZIP",
    footerLeft: "BG8LRR · Embedded / Software / IoT",
    footerRight: "Built for the web",
    closeLightbox: "关闭图片预览",
    modalKicker: "项目简介",
    lightboxDetailLabel: "项目重点",
    lightboxFocusLabel: "技术重点",
    lightboxSourceLabel: "作品来源",
    lightboxTagsLabel: "项目技术标签",
    sourceUpwork: "Upwork 公开作品集",
    sourceOriginal: "BG8LRR 原创项目预览",
    realPollutionTitle: "Pollution Map · 香港污染感知导航地图",
    realPollutionDescription: "来自 Upwork 公开作品集：Flutter / 香港地图体验",
    realPollutionAlt: "Pollution Map 香港污染感知导航地图真实作品截图",
    realAgriTitle: "AgriTech ERP · 多平台农业管理系统",
    realAgriDescription: "来自 Upwork 作品集：多平台农业业务管理界面",
    realAgriAlt: "AgriTech ERP 多平台农业管理系统真实作品截图",
    realSurveillanceTitle: "Surveillance System · 警务监控集成系统",
    realSurveillanceDescription: "来自 Upwork 作品集：.NET / ASP.NET / Blazor 系统界面",
    realSurveillanceAlt: "Surveillance System 警务监控集成系统真实作品截图",
    upworkPrinterTitle: "Company Printer · 跨平台证照与印章生成工具",
    upworkPrinterSummary: "Flutter 桌面端业务工具，用于自动化生成营业执照与官方印章相关文档。",
    upworkPrinterDescription: "来自 Upwork 公开作品：Flutter Desktop 业务自动化工具",
    upworkPrinterDetail: "Upwork 公开信息将它描述为自动化生成营业执照与官方印章的 Flutter 桌面应用。",
    upworkPrinterStack: "Flutter · 跨平台桌面端",
    upworkSchiphalastTitle: "Schiphalast · Unity 移动端音乐节奏游戏",
    upworkSchiphalastSummary: "基于 Unity 构建的在线移动端音乐节奏游戏。",
    upworkSchiphalastDescription: "来自 Upwork 公开作品：在线移动端节奏游戏",
    upworkSchiphalastDetail: "公开作品集列出该项目为使用 Unity 制作的在线移动端音乐节奏游戏。",
    upworkSchiphalastStack: "Unity · Mobile game",
    upworkSoonerTitle: "Sooner · 跨平台活动追踪与 AI 数据迁移",
    upworkSoonerSummary: "带 AI 数据迁移能力的跨平台活动追踪产品。",
    upworkSoonerDescription: "来自 Upwork 公开作品：跨平台活动追踪产品",
    upworkSoonerDetail: "公开作品集将该项目描述为包含 AI 数据迁移能力的跨平台活动追踪应用。",
    upworkSoonerStack: "Cross-platform · AI data migration",
  },
  en: {
    skipLink: "Skip to main content",
    brandHome: "BG8LRR portfolio home",
    pageTitle: "BG8LRR · Embedded & Full-stack Portfolio",
    pageDescription: "BG8LRR’s portfolio of embedded, IoT, mobile, and full-stack development work.",
    navLabel: "Primary navigation",
    navAbout: "About",
    navWork: "Work",
    navProcess: "Process",
    navContact: "Contact",
    navDownload: "Download ZIP",
    navOpen: "Open navigation",
    navClose: "Close navigation",
    languageToggleLabel: "Switch language",
    personalInfo: "Personal information",
    heroRole: "Independent developer · full-stack & embedded",
    heroTitle: "BG8LRR<br /><em>Full-stack & embedded developer.</em>",
    heroLead: "I build hardware and software, from sensors and firmware to mobile apps and backend systems.",
    heroViewWork: "View selected work",
    heroDownload: "Download project ZIP",
    factBasedIn: "Based in",
    factLocation: "Chongqing, China",
    factFocus: "Focus",
    factContact: "Contact",
    factEmail: "Send an email ↗",
    heroVisualLabel: "Tree Tilt monitoring interface preview",
    treeTiltImageAlt: "Tree Tilt monitoring dashboard illustration",
    visualCaption: "<span>End to end</span> From raw sensor data to a clear decision interface",
    capabilityKicker: "Profile",
    capabilityTitle: "Independent practice across<br /><span>hardware and software.</span>",
    capabilityLead: "From board bring-up to mobile delivery, I work at the system level—turning interfaces, data, and interaction into practical work that can be tested and maintained.",
    capability1Title: "Devices & firmware",
    capability1Desc: "ESP32, STM32, nRF52, FreeRTOS, sensor acquisition, low power, BLE, LoRaWAN, MQTT, and hardware bring-up.",
    capability2Title: "Clients & desktop",
    capability2Desc: "Flutter / Dart, Android, Electron, macOS tools, device configuration interfaces, and live data displays.",
    capability3Title: "Backend & data",
    capability3Desc: "C# / ASP.NET Core, Node.js / TypeScript, PostgreSQL, Supabase, WebSocket, and API design.",
    capability4Title: "Delivery & communication",
    capability4Desc: "Turn technical problems into reproducible tests, clear options, and information clients can act on.",
    workKicker: "Selected work",
    workTitle: "Work",
    projectCount: "{count} projects",
    workLead: "Public client work and original practice live in one place. Real visuals come first; open a project for its bilingual brief, focus, and technical context.",
    filterLabel: "Filter work by discipline",
    filterAll: "All",
    filterUpwork: "Upwork",
    filterEmbedded: "Embedded / IoT",
    filterApp: "Apps / Full stack",
    filterDesktop: "Desktop tools",
    openImage: "Open image",
    openProject: "View project",
    responsibilityLabel: "My role",
    valueLabel: "Value delivered",
    featureLabel: "Key features",
    projectLabel: "Project scope",
    project1Title: "Tree Tilt <span>Tree tilt & storm-shake monitoring</span>",
    project1ModalTitle: "Tree Tilt · Tree tilt & storm-shake monitoring",
    project1Summary: "An IoT prototype for outdoor tree health monitoring, taking a testable end-to-end path from sensor capture and motion metrics to a mobile display.",
    project1Detail1: "Device-side capture and BLE communication, an Android test app, live status, the Shake Index concept, LoRaWAN extension, and battery-life evaluation.",
    project1Detail2: "Turned raw sensor data into a test interface clients could understand and validate, reducing the gap between firmware and verification tools.",
    project1ModalDescription: "End-to-end IoT POC with nRF52840 + ADXL362 + BLE",
    project1ImageAlt: "Tree Tilt monitoring dashboard illustration",
    project1Focus: "End-to-end IoT POC",
    project2Title: "NEX-A200 / NEX-C100 <span>People-flow & environmental sensing</span>",
    project2ModalTitle: "NEX-A200 / NEX-C100 · People-flow & environmental sensing",
    project2Summary: "Sensor devices for real deployment environments, spanning people detection, ToF, environmental sensing, and LoRa communication from prototype validation through hardware debugging.",
    project2Detail1: "Hardware and firmware integration around STM32U0, RAK3172, PIR, VL53L5CX, and SHT41, including initialization, reset pins, board connections, and rework issues.",
    project2Detail2: "Traced symptoms from schematics, components, power, and soldering through to firmware, then translated root causes and fixes into decision-ready information.",
    project2ModalDescription: "Device bring-up and field validation with STM32U0 + ToF + LoRaWAN",
    project2ImageAlt: "NEX-A200 people-flow and environmental sensing device illustration",
    project2Focus: "Device bring-up & field validation",
    project3Title: "LAOLINKS <span>Cross-border logistics MVP</span>",
    project3ModalTitle: "LAOLINKS · Cross-border logistics MVP",
    project3Summary: "A multi-role logistics platform prototype spanning mobile UI, data management, backend services, and real-time capabilities, with room for future business growth.",
    project3Detail1: "Built the cross-platform client in Flutter / Dart, including role-based login, Driver / Shipper data management, freight listings, and filtering.",
    project3Detail2: "Turned business requirements into a shippable MVP while handling client state, data models, and backend APIs instead of stopping at a UI demo.",
    project3ModalDescription: "Flutter client + Serverpod / PostgreSQL backend",
    project3ImageAlt: "LAOLINKS cross-border logistics platform interface illustration",
    project3Focus: "Multi-role logistics MVP",
    project4Title: "macOS job alert tool <span>Turn information into timely action</span>",
    project4ModalTitle: "macOS job alert tool",
    project4Summary: "A desktop tool built to improve information flow on freelance platforms, covering scheduled fetching, deduplication, notifications, quick copy, and DMG packaging.",
    project4Detail1: "Stored local login sessions, refreshed job information on a schedule, removed duplicates, connected native macOS notifications, and opened or copied source details quickly.",
    project4Detail2: "Connected browser sessions, network requests, local storage, and system notifications into a desktop loop that supports a real daily workflow.",
    project4ModalDescription: "Electron / Node.js desktop automation tool",
    project4ImageAlt: "macOS job alert tool interface illustration",
    project4Focus: "Desktop workflow automation",
    project5Title: "Bike computer <span>A better experience on constrained hardware</span>",
    project5ModalTitle: "Bike computer · Embedded interaction device",
    project5Summary: "An ESP32-S3 device UI built with FreeRTOS and LVGL, with navigation, health data, sensor input, and a companion mobile experience planned around it.",
    project5Detail1: "A multi-task architecture, device-side interaction, sensor and outdoor-state management, with attention to battery life and long-term maintenance.",
    project5Detail2: "A continuing personal project for validating embedded real-time systems, graphics, and product interaction together.",
    project5ModalDescription: "Long-running personal project with ESP32-S3 + FreeRTOS + LVGL",
    project5ImageAlt: "Bike computer embedded interaction device illustration",
    project5Focus: "Constrained-device interaction",
    imageNote: "Public Upwork visuals appear first, followed by original project previews. Open any project for its brief, technical focus, and source note.",
    upworkSourceLabel: "Upwork / Public work",
    upworkDetailLabel: "Public interface",
    upworkNote: "The images are saved locally from the public Upwork portfolio; open any card to browse all three detailed visuals.",
    realPollutionSummary: "A Flutter mobile map experience that brings pollution context, places, and navigation-style interaction into an explorable Hong Kong map.",
    realPollutionDetail: "The public work shows a mobile interface for bringing map, place, and pollution context together; this portfolio summarizes publicly visible material only.",
    realPollutionStack: "Flutter · Hong Kong map experience",
    realAgriSummary: "A multi-platform agriculture management interface organized around roles, data, and everyday operations.",
    realAgriDetail: "The public work shows role- and data-oriented agricultural operations screens; this portfolio keeps only the visible interface direction and technical context.",
    realAgriStack: "Multi-platform ERP · Agriculture operations",
    realSurveillanceSummary: "A .NET / ASP.NET / Blazor-oriented surveillance integration interface focused on protected connections and actionable system state.",
    realSurveillanceDetail: "The public work shows system-state and protected-connection management screens; this portfolio does not reproduce or disclose non-public system information.",
    realSurveillanceStack: ".NET · ASP.NET · Blazor",
    processKicker: "03 / Process",
    processTitle: "Make every handoff,<br /><span>visible.</span>",
    processLead: "A good system is more than code. It also shows up in reproducible tests, explainable states, focused requirements, and a clear path for the next person to keep moving.",
    process1: "Make the goal, constraints, and smallest verifiable result explicit.",
    process2: "Connect the boundaries between devices, data, clients, and APIs.",
    process3: "Validate assumptions with real data, real devices, and reproducible tests.",
    process4: "Package the docs, handoff, and next step so the project can keep growing.",
    contactKicker: "Contact",
    contactTitle: "Let's make something worthwhile.",
    profileDownload: "Download shareable profile",
    projectDownload: "Download project ZIP",
    footerLeft: "BG8LRR · Embedded / Software / IoT",
    footerRight: "Built for the web",
    closeLightbox: "Close image preview",
    modalKicker: "Project brief",
    lightboxDetailLabel: "Project focus",
    lightboxFocusLabel: "Technical focus",
    lightboxSourceLabel: "Project source",
    lightboxTagsLabel: "Project technology tags",
    sourceUpwork: "Public Upwork portfolio",
    sourceOriginal: "Original BG8LRR project preview",
    realPollutionTitle: "Pollution Map · Pollution-aware navigation map",
    realPollutionDescription: "From the Upwork portfolio: a Flutter / Hong Kong map experience",
    realPollutionAlt: "Real Pollution Map portfolio screenshot",
    realAgriTitle: "AgriTech ERP · Multi-platform agricultural management",
    realAgriDescription: "From the Upwork portfolio: a multi-platform agricultural management interface",
    realAgriAlt: "Real AgriTech ERP portfolio screenshot",
    realSurveillanceTitle: "Surveillance System · Police surveillance integration",
    realSurveillanceDescription: "From the Upwork portfolio: a .NET / ASP.NET / Blazor system interface",
    realSurveillanceAlt: "Real Surveillance System portfolio screenshot",
    upworkPrinterTitle: "Company Printer · Cross-platform license & seal generation",
    upworkPrinterSummary: "A Flutter desktop business tool for automating business-license and official-seal documents.",
    upworkPrinterDescription: "From the public Upwork portfolio: a Flutter Desktop business-automation tool",
    upworkPrinterDetail: "The public Upwork entry describes a Flutter desktop application that automates business-license and official-seal generation.",
    upworkPrinterStack: "Flutter · Cross-platform desktop",
    upworkSchiphalastTitle: "Schiphalast · Unity mobile rhythm game",
    upworkSchiphalastSummary: "An online mobile rhythm game built with Unity.",
    upworkSchiphalastDescription: "From the public Upwork portfolio: an online mobile rhythm game",
    upworkSchiphalastDetail: "The public portfolio lists this as an online mobile rhythm game built with Unity.",
    upworkSchiphalastStack: "Unity · Mobile game",
    upworkSoonerTitle: "Sooner · Cross-platform event tracking & AI data migration",
    upworkSoonerSummary: "A cross-platform event tracker with AI-powered data migration.",
    upworkSoonerDescription: "From the public Upwork portfolio: a cross-platform event-tracking product",
    upworkSoonerDetail: "The public portfolio describes this work as a cross-platform event tracker with AI-powered data migration.",
    upworkSoonerStack: "Cross-platform · AI data migration",
  },
};

function readSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem("bg8lrr-portfolio-language");
    return savedLanguage === "en" ? "en" : "zh";
  } catch (error) {
    return "zh";
  }
}

let currentLanguage = readSavedLanguage();

function getText(key) {
  return translations[currentLanguage][key] || translations.zh[key] || key;
}

document.documentElement.classList.add("js");

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const languageToggle = document.querySelector(".language-toggle");

function updateAriaLabels() {
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    let key = element.dataset.i18nAriaLabel;
    if (element === navToggle) {
      key = navToggle.getAttribute("aria-expanded") === "true" ? "navClose" : "navOpen";
    }
    const label = getText(key);
    if (label) element.setAttribute("aria-label", label);
  });
}

function closeNav() {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
  updateAriaLabels();
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
    updateAriaLabels();
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeNav();
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");

revealItems.forEach((item) => {
  const delay = item.dataset.revealDelay;
  if (delay) item.style.setProperty("--reveal-delay", `${delay}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-card]");
const projectCount = document.querySelector("#project-count");

function updateProjectCount() {
  if (!projectCount) return;
  const visibleCount = [...projectCards].filter((card) => !card.classList.contains("is-hidden")).length;
  projectCount.textContent = getText("projectCount").replace("{count}", String(visibleCount));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const matches = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !matches);
    });

    updateProjectCount();
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxPrimary = document.querySelector(".lightbox-primary");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxOverview = document.querySelector("#lightbox-overview");
const lightboxDetail = document.querySelector("#lightbox-detail");
const lightboxFocus = document.querySelector("#lightbox-focus");
const lightboxSource = document.querySelector("#lightbox-source");
const lightboxTags = document.querySelector("#lightbox-tags");
const galleryTriggers = document.querySelectorAll(".gallery-trigger");
const closeLightboxButtons = document.querySelectorAll("[data-lightbox-close]");

let lastFocusedElement = null;
let activeTrigger = null;

function getTriggerText(trigger, field) {
  const key = trigger.dataset[`${field}Key`];
  if (key) return getText(key);
  return trigger.getAttribute(`data-${field}-${currentLanguage}`) || trigger.dataset[field] || "";
}

function setLightboxContent(trigger) {
  if (!lightboxImage || !lightboxTitle || !lightboxDescription) return;
  const image = trigger.querySelector("img");
  const title = getTriggerText(trigger, "title");
  const imageSource = trigger.dataset.image || image?.currentSrc || image?.src || "";
  lightboxImage.src = imageSource;
  lightboxImage.alt = getText(image?.dataset.i18nAlt || "") || title || getText("closeLightbox");
  lightbox?.classList.toggle("lightbox--text-only", !imageSource);
  if (lightboxPrimary) lightboxPrimary.hidden = !imageSource;
  lightboxTitle.textContent = title || getText("modalKicker");
  lightboxDescription.textContent = getTriggerText(trigger, "description");
  if (lightboxOverview) lightboxOverview.textContent = getTriggerText(trigger, "overview");
  if (lightboxDetail) lightboxDetail.textContent = getTriggerText(trigger, "detail");
  if (lightboxFocus) lightboxFocus.textContent = getTriggerText(trigger, "focus");
  if (lightboxSource) lightboxSource.textContent = getTriggerText(trigger, "source");
  if (lightboxTags) {
    lightboxTags.replaceChildren();
    (trigger.dataset.tagsList || "").split("|").filter(Boolean).forEach((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      lightboxTags.append(chip);
    });
  }
}

function refreshLightboxContent() {
  if (!activeTrigger) return;
  setLightboxContent(activeTrigger);
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.classList.remove("is-locked");
  activeTrigger = null;
  if (lastFocusedElement) lastFocusedElement.focus();
}

function openLightbox(trigger) {
  if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxDescription) return;

  lastFocusedElement = trigger;
  activeTrigger = trigger;
  refreshLightboxContent();
  lightbox.hidden = false;
  document.body.classList.add("is-locked");
  lightbox.querySelector(".lightbox-close")?.focus();
}

galleryTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger));
});

closeLightboxButtons.forEach((button) => {
  button.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
    closeLightbox();
  }

  if (event.key === "Tab" && lightbox && !lightbox.hidden) {
    const focusable = [...lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

function applyLanguage(nextLanguage) {
  currentLanguage = nextLanguage === "en" ? "en" : "zh";
  document.documentElement.lang = currentLanguage === "en" ? "en" : "zh-CN";
  document.title = getText("pageTitle");
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.content = getText("pageDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getText(element.dataset.i18n);
    if (element.dataset.i18nHtml === "true") {
      element.innerHTML = value;
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = getText(element.dataset.i18nAlt);
  });

  updateAriaLabels();

  document.querySelectorAll("[data-lang-option]").forEach((option) => {
    option.classList.toggle("is-active", option.dataset.langOption === currentLanguage);
  });
  if (languageToggle) {
    languageToggle.setAttribute("aria-pressed", String(currentLanguage === "en"));
  }

  updateProjectCount();

  try {
    window.localStorage.setItem("bg8lrr-portfolio-language", currentLanguage);
  } catch (error) {
    // Language switching still works when storage is unavailable.
  }

  if (lightbox && !lightbox.hidden) refreshLightboxContent();
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "zh" ? "en" : "zh");
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

applyLanguage(currentLanguage);

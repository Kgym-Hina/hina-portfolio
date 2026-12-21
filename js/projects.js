// Localized entries contain the summary, detail and one caption per image.
const projects = [
  {
    name: "Schiphalast",
    tags: ["game", "app", "upwork"],
    stack: ["Godot", "GDScript", "TapTap"],
    images: ["game-difficulty", "game-hit-feedback", "game-arrival-map"],
    zh: ["我把选曲界面做成了一张星图，点开一颗星就能选歌、挑难度。", "从 Unity 迁到 Godot 时，我保留了旧谱面的读取逻辑。这样以前写的谱子也能直接放到新版本里，跟着音乐从两侧接住音符。", "难度选择", "演奏与击打反馈", "选曲星图"],
    en: ["I turned the song picker into a star map. Each star opens a track and its difficulty settings.", "When I moved the game from Unity to Godot, I kept the old chart reader so earlier charts would still work with notes falling from both sides.", "Difficulty selection", "Gameplay and hit feedback", "Song map"]
  },
  {
    name: "Cyclarium",
    tags: ["embedded", "design"],
    stack: ["ESP32-S3", "Zephyr", "BLE", "KiCad", "FreeCAD"],
    images: ["bike", "shell", "interior"],
    zh: ["骑车时，我从车把上的码表看速度和里程，轮速数据来自车轮上的蓝牙传感器。", "我让轮速传感器只记录转数和时间，把速度和里程的计算留给码表。传感器用的是标准蓝牙骑行速度与踏频服务，换一台兼容的码表也能配对。", "码表主板 · KiCad 渲染", "码表、支架与轮速传感器", "内部装配"],
    en: ["On a ride, I get speed and distance from a wireless wheel sensor and a computer on the bars.", "I split the work between the two boards. The sensor reports wheel revolutions and timestamps, and the computer calculates speed and distance. I used the standard Bluetooth Cycling Speed and Cadence service so the sensor can pair with other bike computers too.", "Computer main board · KiCad render", "Head unit, mount and wheel sensor", "Internal assembly"]
  },
  {
    name: "Sooner",
    tags: ["app", "upwork"],
    stack: ["Flutter", "MariaDB", "S3"],
    images: ["sooner-home", "sooner-timeline", "sooner-reminder"],
    zh: ["出发前，我用 Sooner 数着日子。旅行结束后，照片和文字还留在同一条时间轴上。", "在 Sooner 里，我把倒计时、照片和文字放在同一条时间轴上。为了少录一遍旧日程，我加了剪贴板导入和截图识别，换设备时也能同步这些记录。", "旅行倒计时", "事件时间轴", "日期提醒"],
    en: ["Before a trip I count down the days. Afterwards, I keep photos and notes on the same timeline.", "I put dates, photos and notes on one timeline. To save people from retyping old events, I added clipboard imports and AI recognition for screenshots. Entries sync across devices.", "Trip countdown", "Event timeline", "Date reminder"]
  },
  {
    name: "HomeRider",
    tags: ["app"],
    stack: ["Home Assistant", ".NET", "NetDaemon", "Three.js"],
    images: ["twin"],
    zh: ["在家里找一盏灯，我习惯先看它在哪个房间。HomeRider 里也可以这样找。", "我把 Home Assistant 的设备和模型里的物件一一对应起来，位置和朝向可以直接拖动调整，自动化规则交给 NetDaemon 执行。", "空间编辑器 · 测试场景"],
    en: ["In HomeRider I find a light the same way I do at home, by looking around the room.", "I find a light by remembering where it is. I linked Home Assistant entities to objects I can move and rotate in the room editor, and used NetDaemon to run the automations.", "Spatial editor · Test scene"]
  },
  {
    name: "NEX-A500",
    tags: ["calvin", "embedded"],
    stack: ["ESP32-S3", "Tiny1-C", "VL53L5CX", "KiCad"],
    images: ["thermal", "a500"],
    zh: ["地面上多了一块低温区域，是积水吗？我把热图和测距数据放在一起看。", "我先记录地面平时的温度分布，再跟踪连续几帧里偏冷的区域。判断时还会对照深度变化，所以我把 256 × 192 的热图和 8 × 8 的测距数据一起采集下来。", "实测热图与低温区域", "主板 · KiCad 渲染"],
    en: ["When a cool patch appears on the floor, I check depth readings alongside the thermal image for signs of water.", "I start by recording the floor’s usual temperature pattern. Then I track cooler patches across consecutive frames, comparing the 256 × 192 thermal images with an 8 × 8 depth grid.", "Thermal captures and cold regions", "Board · KiCad render"]
  },
  {
    name: "BoardPeek",
    tags: ["app"],
    stack: ["SwiftUI", "SwiftData", "KiCad", "ActivityKit"],
    images: ["boardpeek", "bom"],
    zh: ["焊板时，我想在 iPad 上点一下料号，就知道元件该焊在哪儿。", "我让 BoardPeek 直接读取 KiCad 导出的交互式物料清单。点选一行，板图上就会亮起对应位置。装完一批可以顺手勾掉，离线也能接着做。", "元件定位", "装配进度"],
    en: ["At the soldering bench, I wanted to tap a part number on my iPad and see exactly where it goes.", "I made BoardPeek open KiCad’s interactive BOM exports offline. Selecting a row highlights the matching footprints, and I can check off each batch as I fit the parts.", "Component location", "Assembly progress"]
  },
  {
    name: "Tree Tilt",
    tags: ["calvin", "embedded"],
    stack: ["nRF52840", "ADXL346", "Zephyr", "BLE", "Flutter"],
    images: ["tree.svg", "tilt"],
    zh: ["我为 Calvin 做了一台固定在树干上的记录仪，用来监测倾斜和风中的摆动。", "我用 ADXL346 采集三轴加速度，让 nRF52840 在设备上计算倾角，再把读数和时间戳写进 SD 卡。这样手机离开现场以后，记录仪还能继续采集。配套的 Android 工具用来校准安装角度、查看实时读数和取回日志。", "记录仪系统示意图", "配套 Android 工具 · 测试数据"],
    en: ["I built a trunk-mounted logger for Calvin to monitor tree tilt and wind-driven sway.", "I used an ADXL346 to measure acceleration on three axes and an nRF52840 to calculate tilt. The logger saves timestamped readings to an SD card so it can keep recording after I leave. I use the Android companion app for calibration, live checks and log retrieval.", "Logger system diagram", "Companion Android tool · Test data"]
  },
  {
    name: "Schiphalast Chart Editor",
    tags: ["desktop", "game"],
    stack: ["Godot", "GDScript"],
    images: ["editor"],
    zh: ["为了给 Schiphalast 写谱，我做了一个能单独运行的编辑器。", "我通常先把音乐和拍点对齐，再沿着时间轴排音符。遇到变速段或长按弯道，可以在编辑器里直接改轨迹，预览音符落下来的效果。", "制谱工作区"],
    en: ["I built a standalone editor for charting songs in Schiphalast.", "I start by lining up the beat grid with the recording. Then I place notes, draw hold paths and preview how they move through tempo changes and speed ramps.", "Chart workspace"]
  },
  {
    name: "Noctenna",
    tags: ["app"],
    stack: ["Flutter", "Dart", "Android"],
    images: ["noctenna", "antenna"],
    zh: ["从备考业余无线电执照到出门架台，这是我随身带的工具箱。", "备考时，我可以把错题单独拿出来练。准备去户外时，我会调出上次的装备清单，估算电池能撑多久，再按这次用的频率算天线长度。", "工具目录", "天线长度计算"],
    en: ["My pocket toolkit for amateur radio exams and field trips.", "I can revisit missed questions while studying. Before a field trip, I pull up my last packing list, estimate battery life and calculate antenna length for the frequency I plan to use.", "Radio toolbox", "Antenna calculator"]
  },
  {
    name: "Upwork Monitor",
    tags: ["desktop", "app"],
    stack: ["SwiftUI", "macOS", "iOS", "MCP"],
    images: ["monitor"],
    zh: ["我用它在 Mac 上接收新工作通知，点一下就能打开项目详情。", "我经常在最新发布和平台推荐之间切换，所以把预算、技能和投标人数都放在了列表里。我还给不同的投标人数区间标了颜色，方便快速扫一遍新工作。", "SwiftUI 职位列表 · 示例数据"],
    en: ["I built a Mac notification tool that opens the job I’m interested in with one click.", "I switch between recent jobs and recommended matches, so I put budgets, skills and proposal counts in the list. I also color-coded proposal ranges to make new listings easier to scan.", "SwiftUI job rows · Sample data"]
  },
  {
    name: "HomeRider Kiosk",
    tags: ["app"],
    stack: ["Flutter", "Android", "Home Assistant"],
    images: ["cinema"],
    zh: ["一台闲置的安卓平板，成了我家墙上的灯光和场景控制面板。", "我把常用场景放在横屏上固定的位置。比如准备看电影时，点开影院模式就能先看到房间里哪些灯会亮，再决定要不要切换。", "场景与灯光预览"],
    en: ["A spare Android tablet became the wall panel for my home lighting and scenes.", "I gave everyday scenes a fixed spot in the landscape layout. When I select Cinema, I can see which lights will be on before I apply the scene.", "Scene and lighting preview"]
  },
  {
    name: "NEX-B200",
    tags: ["calvin", "embedded"],
    stack: ["CH592F", "VL53L4CD", "ADXL367", "BLE", "KiCad", "Flutter"],
    images: ["b200"],
    zh: ["这枚耗材传感器只用一颗纽扣电池，我把测距和蓝牙广播分成了两个周期。", "我让设备每四分钟测一次，每十五分钟发一次缓存的读数。现场维护时，连续敲击外壳就能唤起蓝牙连接，再用我做的 NEX Sensor Tool 校准或更新固件。", "Rev E 主板 · KiCad 渲染"],
    en: ["To run a supply sensor on a coin cell, I gave measurements and radio broadcasts separate schedules.", "To manage power, I scheduled measurements every four minutes and Bluetooth broadcasts every fifteen. A knock sequence opens a maintenance window for calibration and firmware updates through my NEX Sensor Tool app.", "Rev E board · KiCad render"]
  },
  {
    name: "LAOLINKS",
    tags: ["app"],
    stack: ["React", "Flutter", "Serverpod", "PostgreSQL"],
    images: ["loads", "analytics"],
    zh: ["做跨境货运平台时，我分别为货主、司机和调度员设计了工作界面。", "以万象到曼谷这条线为例，司机接单前最关心哪天装货、送到哪里、报价多少。我把这三项并排放在货源列表里。调度端则能看到发布的货源里有多少被预订、多少已送达。", "司机端货源列表 · 示例数据", "运营分析 · 示例数据"],
    en: ["I designed separate views for shippers, drivers and dispatchers on a cross-border freight platform.", "For a run from Vientiane to Bangkok, I put pickup dates, destinations and rates side by side so drivers can compare loads. Dispatchers can follow a posting through booking and delivery.", "Available loads · Sample data", "Operations analytics · Sample data"]
  },
  {
    name: "NEX-A200 / NEX-C100",
    tags: ["calvin", "embedded"],
    stack: ["CH584M", "VL53L5CX", "BS412", "SHT40", "KiCad"],
    images: ["nex"],
    zh: ["我为 Calvin 设计了一组传感器，用来检测人流和记录环境温湿度。", "以图里的 A200 主板为例，我用被动红外传感器感知移动，再用多区测距传感器观察距离变化。为了方便装板后逐路排查，我给电源和关键信号都留了测试点。", "NEX-A200 主板 · KiCad 渲染"],
    en: ["I designed sensors for Calvin to monitor foot traffic, temperature and humidity.", "On the A200 board shown here, I paired passive infrared motion sensing with multizone distance measurements. I added test points for power and key signals so I could check each circuit after assembly.", "NEX-A200 board · KiCad render"]
  },
  {
    name: "Nullable",
    tags: ["app"],
    stack: ["SwiftUI", "C#", "Git"],
    images: ["workspace", "nullable"],
    zh: ["在 iPad 上改完 C#，我想留在编辑器里看差异、提交代码。", "我给编辑器做了两种打开工程的方式，可以从「文件」导入，也可以直接克隆仓库。写代码时能补全项目里的类型和成员，改完就能逐项检查并暂存。", "工程与源码", "成员补全"],
    en: ["When I edit C# on my iPad, I want to review changes and commit without leaving the editor.", "I added folder import and Git cloning so I could open existing projects either way. The editor completes project types and members, and I can review and stage changes before committing.", "Project workspace", "Member completion"]
  },
  {
    name: "Voice Satellite",
    tags: ["embedded", "design"],
    stack: ["ESP32-S3", "I²S", "Home Assistant", "KiCad", "FreeCAD"],
    images: ["speaker", "voice"],
    zh: ["这台桌面语音终端里，我装了两颗麦克风、一圈状态灯和一个扬声器。", "我把十二颗灯珠沿圆形主板排了一圈，让两颗麦克风从顶部拾音。主控和功放各用一路电源，外壳中间还得给直径 28 毫米的扬声器留出位置。", "外壳与装配分解", "圆形主板 · KiCad 渲染"],
    en: ["I built a desktop voice terminal around two microphones, a light ring and a speaker.", "I placed twelve LEDs around the round PCB and aimed both microphones upward. I gave the controller and amplifier separate regulators and left room in the enclosure for a 28 mm speaker.", "Housing and exploded view", "Round PCB · KiCad render"]
  },
  {
    name: "UNLISTED",
    tags: ["game"],
    stack: ["Godot", "GDScript", "Cocos Creator"],
    images: ["unlisted"],
    zh: ["我想让玩家一边读手机里的消息，一边留意公寓里发生的事。", "做序章时，我把手机放在画面右侧，让门口和走廊始终留在视野里。我用 Cocos 试了这段交互，在 Godot 里又接着做了从公寓到车站、再到高塔的探索过程。", "序章 · Cocos 原型"],
    en: ["I wanted players to read a message without losing sight of what was happening in the apartment.", "For the opening scene, I placed the phone on the right so the doorway and hall stayed in view. I prototyped the phone interaction in Cocos and used Godot to build the journey from the apartment to the station and tower.", "Prologue · Cocos prototype"]
  },
  {
    name: "NEX-D200",
    tags: ["calvin", "embedded"],
    stack: ["RAK3172", "LoRaWAN", "RUI3", "KiCad"],
    images: ["d200"],
    zh: ["四路工业信号灯，用我为 Calvin 做的一块 LoRaWAN 控制板就能分别开关。", "灯具有 12 V 和 24 V 两种，我用 Class C 接收控制指令。试装时，灯线和电源线都要穿过防水接头，所以我在画板时就把接头占用的空间算了进去。", "四通道控制板 · KiCad 渲染"],
    en: ["My LoRaWAN board for Calvin controls four industrial signal lights independently.", "I used Class C downlinks to control 12 V and 24 V lights. For the trial fit, I laid out the board around the waterproof glands for the lamp and power cables.", "Controller · KiCad render"]
  },
  {
    name: "Rivlen",
    tags: ["app"],
    stack: ["Flutter", "Node-RED", "Dart"],
    images: ["rivlen"],
    zh: ["离开电脑以后，我也能用手机改家里的 Node-RED 自动化流程。", "我用管理接口读写流程的 JSON，改完仍然交给原来的 Node-RED 实例执行。遇到部署在内网的实例，还可以通过配套网关连接。", "实例管理"],
    en: ["Away from my desk, I use Rivlen to edit Node-RED flows on my phone.", "I used the Admin API to read and write flow JSON, leaving execution on the original Node-RED instance. I also added a gateway option for instances on private networks.", "Instance manager"]
  },
  {
    name: "NEX-W100",
    tags: ["calvin", "embedded"],
    stack: ["RAK3172", "HX711", "RUI3", "KiCad"],
    images: ["w100"],
    zh: ["这台秤接了四个称重传感器，我在采集板上留了一颗实体去皮键。", "最早我用 ESP32 验证 HX711 的采样，定制板上换成了 RAK3172。调试时可以从串口读重量，在秤边操作时看状态灯、按键去皮就够了。", "称重采集板 · KiCad 渲染"],
    en: ["For this four-sensor scale, I put a physical tare button on the acquisition board.", "I tested HX711 sampling on an ESP32 before moving to the RAK3172 board. I can read weight over serial at the bench or use the button and status LED at the scale.", "Scale board · KiCad render"]
  },
  {
    name: "Receipt Studio",
    tags: ["desktop", "app"],
    stack: ["Flutter", "SwiftUI", "SQLite", "YouTrack"],
    images: ["receipt", "form"],
    zh: ["同一张收据分几次付款时，我想在 YouTrack 项目里就能查清每笔款。", "除了 Flutter 工作台和原生 Mac 版，我还做了 YouTrack 扩展。这样团队可以跟着项目记录客户、明细和税额，后续收到一笔款，就在原来的收据上补一条记录。", "YouTrack 收据列表 · 示例数据", "收据表单"],
    en: ["When a receipt is paid in installments, I want to see every payment inside the YouTrack project.", "Alongside a Flutter workspace and a native Mac app, I built a YouTrack extension. Teams can keep customer details, line items and taxes with a project and record each later payment on the original receipt.", "YouTrack receipts · Sample data", "Receipt form"]
  },
  {
    name: "LD2450",
    tags: ["embedded", "design"],
    stack: ["FreeCAD", "FDM", "LD2450"],
    images: ["swivel", "mount"],
    zh: ["调雷达朝向时，我可以一档一档地转动底座，每档五度。", "我让主板和雷达一起转，线从壳体里面走。底座向左右各能转约九十度，两端都有机械限位。拆雷达板时抽出两枚锁销，就能取下上压条。", "旋转底座装配", "雷达固定结构"],
    en: ["I can adjust the radar in five-degree steps with this swivel mount.", "I mounted the radar and controller on the same rotor and ran the wires inside. Mechanical stops limit travel to about ninety degrees each way. Two removable pins secure the retaining bar.", "Swivel assembly", "Radar retainer"]
  },
  {
    name: "ZhaiManyou",
    tags: ["app"],
    stack: ["React", "Express", "MySQL"],
    images: ["zmy", "reserve"],
    zh: ["给宅漫游做预约表时，我把每台街机一天里的空档按小时排了出来。", "不同机台能同时容纳的人数不同，所以我让店员分开设置每台机器的颜色阈值。玩家能一眼找到连续的空档，也可以一次预约多台机器。", "机台预约热力图 · 示例", "预约入口"],
    en: ["For ZhaiManyou, I laid out each arcade machine’s availability hour by hour.", "Machines have different capacities, so I let staff set the color thresholds for each one. Players can spot consecutive openings and reserve several machines at once.", "Availability heatmap · Example", "Booking options"],
    zhName: "宅漫游"
  },
  {
    name: "NEX-B300",
    tags: ["calvin", "embedded"],
    stack: ["nRF54L05", "BLE", "KiCad", "FreeCAD"],
    images: ["b300"],
    zh: ["这块板上，我用一枚 CR2450 电池监测两路独立的干接点。", "两路输入都能接常开或常闭触点。我用蓝牙分别上报它们的状态，还做了一套试装夹具，用来检查主板和外壳能不能对得上。", "双路输入板 · KiCad 渲染"],
    en: ["My dual dry-contact sensor runs on a single CR2450 cell.", "I made both inputs accept normally open or normally closed contacts and report their states over Bluetooth. I also built a fixture to check how the board fits the case.", "Dual-input board · KiCad render"]
  },
  {
    name: "Rubato",
    tags: ["app", "desktop"],
    stack: ["SwiftUI", "Home Assistant", "watchOS", "macOS"],
    images: ["night", "mixed"],
    zh: ["在家里，我用 iPhone 查看整层楼的设备，抬腕就能从手表开灯。", "用手机时，我可以展开一层楼，点一下房间里的灯泡就能开灯。想知道之前哪盏灯亮着，可以把时间拨回去看。手表上我只留了最常用的控制项。", "夜间楼层视图", "房间设备列表"],
    en: ["At home I can explore a whole floor on my iPhone or turn on a light from my watch.", "On iPhone I can open a floor and tap a light in its room. I added playback to see what was on earlier, and kept my most-used controls close at hand on the watch.", "Night view", "Room controls"]
  },
  {
    name: "Power Monitor",
    tags: ["desktop"],
    stack: ["macOS", "USB Serial", "CSV"],
    images: ["power"],
    zh: ["调试电路时，我用 Mac 同时记录电压和电流，回看其中一段波形。", "调试时，我常常只想看一小段波形，所以加了框选区间看统计值的功能。接上兼容仪表后，采样率最高能到 100 Hz，整段数据也可以存成 CSV 留着回放。", "串口波形 · 产品页截图"],
    en: ["At the bench I record voltage and current on my Mac and replay individual sections of a trace.", "I often need statistics for a short stretch of a trace, so I made intervals selectable. With a compatible meter I can sample at up to 100 Hz and save the full recording as CSV for replay.", "Waveform view · Product page"]
  },
  {
    name: "Universal Sensor",
    tags: ["embedded", "design"],
    stack: ["CH591R", "CH592", "KiCad", "FreeCAD"],
    images: ["universal", "hall", "switch"],
    zh: ["门窗开关、人体感应器和无线按钮，我用的是同一套主板设计。", "第一版靠选装不同的器件、切换固件配置来复用板子。做第二版时，我把电池仓和热插拔轴座挪到了背面，给正面的传感器腾了地方，整块板缩到了 46 毫米见方。", "V2 主板 · KiCad 渲染", "门窗传感器外壳", "初版无线按钮结构"],
    en: ["My door contacts, motion sensors and wireless buttons share a board design.", "On the first board I mixed optional parts with firmware profiles. For the second revision I moved the battery and hot-swap socket to the back, leaving space for sensors on a 46 mm square board.", "V2 board · KiCad render", "Door sensor case", "Original button assembly"]
  },
  {
    name: "Delta Forge",
    tags: ["desktop", "app"],
    stack: ["Flutter", "Python", "GitLab"],
    images: ["forge", "build"],
    zh: ["查某个版本改了什么时，我想从一次构建直接找到相关任务、文件和提交。", "要查某个版本改了什么，我可以从构建记录找到对应的文件和任务。我还做了本地目录映射，让桌面上的工作文件夹直接和项目同步。", "构建列表 · 测试项目", "构建详情"],
    en: ["When I review a build, I want its tasks, files and GitLab activity in one place.", "I can trace a build back to its files and tasks to see what changed. I also added folder mapping so a local working directory can sync with the project.", "Build list · Test project", "Build details"]
  },
  {
    name: "Subveil",
    tags: ["app"],
    stack: ["Android TV", "Home Assistant", "HDMI"],
    images: ["subveil"],
    zh: ["我想让电视切到 HDMI 输入后，照样能显示自己选的字幕。", "我把字幕画在 Android TV 的悬浮层上，拿手机打开网页就能调样式、校时间。看 Apple TV 时，字幕可以直接跟随播放进度，也可以交给 Home Assistant 同步。", "项目标识"],
    en: ["I wanted my own subtitles to stay on screen when I switched the TV to HDMI.", "I drew the subtitles in an Android TV overlay and added a web remote for styling and timing. I can follow Apple TV playback directly or sync through Home Assistant.", "Project artwork"]
  },
  {
    name: "Tissue Scale",
    tags: ["design"],
    stack: ["FreeCAD", "FDM"],
    images: ["tissue", "inside"],
    zh: ["抽纸盒下面只有一点空间，我把称重梁和托板叠在了一起。", "为了让称重梁能自由弯曲，我把一端固定在底座上，另一端托起纸盒，中间留空。底座、托板和内衬分开打印，试装时可以只改其中一件。", "装配分解", "称重梁与仓内布局"],
    en: ["I fitted a load cell and tray into the space beneath a tissue box.", "I fixed one end of the beam to the base and rested the tray on the other, leaving the middle free to flex. I printed the base, tray and insert separately so I could adjust one part at a time.", "Exploded assembly", "Load cell placement"]
  },
  {
    name: "Infinite Variable",
    tags: ["app"],
    stack: ["JavaScript", "CSS", "GSAP"],
    images: ["iv"],
    zh: ["从首页的点阵标志到两款工具的产品页，这是我为无限变量做的网站。", "首页的无限符号是我用一颗颗点画出来的。到了 BoardPeek 和 Power Monitor 的产品页，我沿用了这套点阵和导航，把截图、使用支持和隐私说明放在一起。", "品牌首页"],
    en: ["My website for Infinite Variable, from the dotted infinity mark to the product pages.", "I drew the infinity mark with a field of dots. I carried the motif and navigation into the BoardPeek and Power Monitor pages, alongside screenshots, support links and privacy notes.", "Home page"]
  },
  {
    name: "Feedback Tablet",
    tags: ["calvin", "app", "embedded"],
    stack: ["Flutter", "Android", "MQTT"],
    images: ["issues", "feedback"],
    zh: ["在洗手间出口，我让访客评价和保洁签到共用一台平板。", "给出差评后，访客可以直接点图选出地面积水、缺纸等问题，也可以一次选好几项。我给保洁人员单独做了签到和清洁记录页面，再通过 MQTT 或 Webhook 把这些操作发到后台。", "问题上报页", "访客评分首页"],
    en: ["I designed two flows for one restroom tablet, one for visitors and one for cleaning staff.", "After a poor rating, visitors can tap pictures to flag a wet floor, missing paper or several issues at once. I added a separate check-in and cleaning log for staff and connected both flows to the backend over MQTT or webhooks.", "Issue reporting", "Visitor rating screen"]
  },
  {
    name: "Presence Sensor",
    tags: ["embedded", "design"],
    stack: ["ESP32-C3", "ESPHome", "Home Assistant", "KiCad", "FreeCAD"],
    images: ["radar", "presence"],
    zh: ["为了方便拆下雷达调试，我把壁挂底座和传感器外壳分开设计。", "我用 LD2410C 判断房间里有没有人，再让 ESP32-C3 通过 ESPHome 把结果发给 Home Assistant。外壳拆成主体、墙座和按钮三件来打印。", "壳体与壁挂底座", "主板 · KiCad 渲染"],
    en: ["I designed the radar housing to detach from its wall bracket for testing.", "I paired an LD2410C radar with an ESP32-C3 to report room occupancy to Home Assistant over ESPHome. The housing prints in three pieces, with a separate shell, bracket and button.", "Wall mount and shell", "Board · KiCad render"]
  },
  {
    name: "Verilog Playground",
    tags: ["app", "desktop"],
    stack: ["Verilog", "SwiftUI", "SwiftData"],
    images: ["circuit"],
    zh: ["写完几行 Verilog，我想直接看到每根信号线上的变化。第一课从半加器开始。", "我把仿真过程拆到每一步赋值。改完求和与进位的表达式，可以逐步执行，也可以一次跑完四组输入，点开引脚对照波形。", "半加器仿真 · 两路输入均为 1"],
    en: ["I wanted to watch signals change as I stepped through Verilog, starting with a half adder.", "I broke the simulation down into individual assignments. After editing the sum and carry expressions, I can step through them or run all four input combinations and inspect the waveform at a pin.", "Half adder simulation · Both inputs high"]
  },
  {
    name: "Restroom Occupancy",
    tags: ["calvin", "embedded", "app"],
    stack: ["Flutter", "MQTT", "STM32U073", "RAK3172"],
    images: ["lobby"],
    zh: ["在大厅里，我用一块看板把各区洗手间还剩多少空位列了出来。", "我按大厅给传感器分组，用 MQTT 接收网关上报的占用状态。调试计数器时，我把日志和无线模块通信分到两个串口，排查问题时可以同时看两边的数据。", "Flutter 大厅组件 · 测试数据"],
    en: ["My lobby display shows the remaining stalls in each restroom.", "I grouped sensors by lobby and subscribed to gateway updates over MQTT. On the counter, I separated diagnostics and radio traffic onto two serial ports so I could watch both during testing.", "Flutter lobby component · Test data"]
  },
  {
    name: "Slider",
    tags: ["game"],
    stack: ["Godot", "C#"],
    images: ["slider"],
    zh: ["同一套平台跳跃玩法，我做了经典和竞速两种模式。", "我让镜头跟着附近的平台移动，方便玩家判断下一步往哪儿跳。经典和竞速模式都可以捡道具，短时间内改变角色的移动方式。", "游戏标题素材"],
    en: ["I built two ways to play this platformer, a classic mode and a race against time.", "I tied the camera to nearby platforms so players can line up the next jump. In both modes, pickups briefly change how the character moves.", "Title artwork"]
  },
  {
    name: "Screen Controller",
    tags: ["embedded", "design"],
    stack: ["ESP32-S3", "ESPHome", "KiCad", "FreeCAD"],
    images: ["screen", "led", "keypad"],
    zh: ["从主控板、按键板到外壳，这套硬件是我为一块 64 × 64 点阵屏做的。", "我用 HUB75E 接口驱动屏幕，又在板上加了一颗 LD2401，检测屏幕前面有没有人。画外壳时，我先排好屏幕和电源的位置，再给控制板和走线留空间。", "主控板 · KiCad 渲染", "外壳布局", "按键板 · KiCad 渲染"],
    en: ["My controller, keypad and enclosure for a 64 × 64 LED matrix.", "I used HUB75E to drive the panel and added an LD2401 to sense people in front of it. I laid out the display and power supply first, then fitted the controller and wiring around them.", "Controller · KiCad render", "Enclosure layout", "Keypad · KiCad render"]
  },
  {
    name: "Infinite Variable Survey",
    tags: ["app"],
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Keycloak"],
    images: ["survey"],
    zh: ["分析问卷时，我可以选两道题，看看不同人群的答案有什么差别。", "我把问卷接入了统一账号，也给每份问卷留了匿名参与的选项。发布后可以按版本查看答卷，挑出关心的几列导出到 Excel 或 CSV。", "问卷登录页"],
    en: ["I can pick two survey questions and compare how different groups answered.", "I connected the app to our shared sign-in service and kept anonymous participation configurable per survey. I also added versioned responses and exports for selected columns in Excel or CSV.", "Survey sign-in"]
  },
  {
    name: "Bluetooth Proxy",
    tags: ["embedded"],
    stack: ["ESP32-C3", "BLE", "ESPHome", "KiCad"],
    images: ["proxy"],
    zh: ["为了接收离主机较远的蓝牙信号，我做了一块 USB-C 供电的代理板。", "我把 ESP32-C3 模组的天线伸到板边外，整块板可以放在蓝牙设备附近。它把收到的广播转发给 Home Assistant，也能同时主动连接三台设备。", "代理主板 · KiCad 渲染"],
    en: ["I built a USB-powered relay for Bluetooth devices beyond the home server’s reach.", "I positioned the ESP32-C3 antenna past the board edge. I can put the relay near the sensors to forward broadcasts to Home Assistant and maintain up to three active connections.", "Proxy board · KiCad render"]
  },
  {
    name: "FrameSmith",
    tags: ["desktop"],
    stack: ["Flutter", "Dart", "macOS"],
    images: ["frame-editor"],
    zh: ["做游戏动画时，我用它抽帧、对齐角色，再导出精灵图。", "处理角色动作时，我先从素材里挑出要保留的帧，再对齐每一帧里角色的位置。我把时间轴放在预览下方，调整缩放和像素化效果时，随时都能回看动作是否连贯。", "抽帧工作台 · 示例工程"],
    en: ["I use FrameSmith to extract frames, align a character and export sprites.", "I select the frames I want to keep and line up the character across them. I put the timeline just below the preview so I can check the motion as I adjust scale and pixelation.", "Frame extraction · Sample project"]
  },
  {
    name: "Company Printer",
    tags: ["desktop", "upwork"],
    stack: ["Flutter", "Dart", "PDF"],
    images: ["printer-panel", "printer-lower"],
    zh: ["试印出来的尺寸差了几毫米，我用一条校准刻度来找出该调多少。", "我在试印页加了一条 50 毫米的刻度，拿尺子一量就知道要调多少。正本和副本各自保存字号、边距和二维码尺寸，来回切换时不用重调。", "版面与二维码设置", "打印偏移与字号设置"],
    en: ["I put a calibration scale on test prints to measure how far the layout is off.", "I added a 50 mm scale to test prints so I can measure the discrepancy with a ruler. Originals and duplicates keep separate type, margin and QR code settings.", "Layout and QR settings", "Print offsets and type size"]
  },
  {
    name: "Pollution Map · XY Navigation",
    tags: ["app", "upwork"],
    stack: ["Flutter", "Supabase", "Dart"],
    images: ["upwork-pollution-map.jpg"],
    zh: ["在香港规划步行路线时，我想把路程和沿途空气质量一起考虑进去。", "我把天气和污染信息放在路线旁边，出发前就能对照两种走法。选好路线后可以听逐路口语音提示，登录后还能回看导航记录。", "早期公开地图预览"],
    en: ["When planning a walk in Hong Kong, I wanted to weigh distance against air quality.", "I put weather and pollution information alongside the route so I could compare options before setting out. I also added spoken turn directions and saved navigation history for signed-in users.", "Original public map preview"]
  },
  {
    name: "AgriTech ERP",
    tags: ["upwork", "app"],
    stack: ["ERP", "Web", "Mobile"],
    images: ["upwork-agritech-erp.jpg"],
    zh: ["在这套农业管理系统里，我参与了日常业务记录页面的开发。", "交接时要先找到当天的更新。我把记录按日期分组，每行保留人员标识和一小段摘要，方便同事按时间往回查。", "按日期分组的业务记录"],
    en: ["I worked on the daily activity view for an agricultural operations system.", "For shift handovers, I grouped updates by date and kept an avatar and a short preview on each row so teammates could quickly find the entries they needed.", "Daily activity list"]
  },
  {
    name: "Surveillance System",
    tags: ["upwork", "app"],
    stack: [".NET", "ASP.NET", "Blazor"],
    images: ["upwork-surveillance-system.jpg"],
    zh: ["集成警务监控系统时，我把每个服务的连接状态放到了名称旁边。", "我把服务名称和访问状态放在同一行，在右侧用锁形图标标出受保护的连接。值班人员可以顺着列表逐项核对。", "服务连接列表 · 已脱敏"],
    en: ["I worked on showing connection status alongside service names in a police monitoring system.", "I placed each service name alongside its access status and marked protected connections with a lock at the right edge so operators could scan the list.", "Service connections · Redacted"]
  },
  {
    name: "HomeRack",
    tags: ["design"],
    stack: ["FreeCAD", "FDM", "STL"],
    images: ["rack-3", "rack-5", "rack-7"],
    zh: ["家里添一台新设备，我只要重打一层托架就能把它装进机架。", "我给风扇、传感器和线缆分别留了位置，也为不同设备做了独立托盘。每一层的前面板可以单独换，重新开孔时不用把整层再打一遍。", "机架层 · 打印预览", "设备托盘 · 打印预览", "通风层 · 打印预览"],
    en: ["When I add a device to my home rack, I only need to reprint one tray.", "I made separate trays for devices, fans, sensors and cables. Each front panel comes off independently, so changing a cutout only takes a new panel.", "Rack layer · Print preview", "Device tray · Print preview", "Vented layer · Print preview"]
  },
];

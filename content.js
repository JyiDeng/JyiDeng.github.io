const projects=[
[23,'科研速查手册','AI-Symbols-Cheat-Sheet','查论文里的符号和公式，移动鼠标查看函数曲线上的数值。',2026],
[22,'My Tiny Space 2.0','My-Tiny-Space-2.0','在晴湖镇，轮流体验六位居民的一天。',2026,'My-Tiny-Space-2.0/'],
[18,'生成模型入门101','Generative-Model-101','从视觉基础学到图像和视频生成。',2026],
[15,'日本旅行模拟器','japan_travel_simulation','跟着旅行相册读日语，逛日本。',2026],
[17,'小猪养成日记','happy_piggy','每学一小时，就攒一只小猪罐子。',2026],
[16,'Minimalist Post-it for Mac','minimalist-Post-it-Mac','把提醒贴在 Mac 桌面，支持鼠标穿透。',2026],
[19,'口语练习','Speak-Practice','用复述和自由表达练习中文口语。',2026],
[20,'我的花园','Felt-Board-in-my-Garden','在花园里贴便签，布置自己的小屋。',2026],
[21,'每日启动9宫格','Daily-todos-3mult3','选出今天的九件事，完成一件点亮一格。',2026],
[0,'My Tiny Space','My-Tiny-Space','让小人在房间里按时切换活动。',2026],
[13,'面试模拟器','interview-stage-simulation','在虚拟观众面前练习面试和演讲。',2026],
[1,'Scholavo 学述','Scholavo-Speaking-Practice','跟 AI 对练，学着讲清自己的研究。',2026],
[2,'PrismHive','PrismHive-Your-Local-Multi-Agent-Group-Chat','让多个 AI 助手在本地群聊里协作。',2026],
[3,'复旦常用网站','fudan_useful_websites','按用途查找复旦大学常用网站。',2026],
[14,'FlowGuard','FlowGuard-UI','对照流程图查看客服对话进度。',2026],
[7,'地球 Online','Earth-Online-Kanban','用游戏属性面板记录日常状态。',2025],
[8,'汽车驾驶游戏','Serious_Game_Car_Emergency_Avoidance','在驾驶情境中练习应急选择。',2025],
[10,'Sunshine 小太阳','Sunshine-Your-Desktop-Pinned-Motto-and-Pic-Widget-on-Windows','把喜欢的图片和格言贴在桌面上。',2025],
[9,'心情日记','Quick-Memo-of-Emotion','用快捷键随手记下此刻的心情。',2025],
[11,'Ubuntu 健康提醒','Zenity-Health-Reminder-Ubuntu','用桌面弹窗提醒自己定时休息。',2025]
]
const paper=`<div class="paper">
<div><small>ACL 2026　/　LONG PAPER</small>
<h1>LLMEval-Fair: A Large-Scale Longitudinal Study on Robust and Fair Evaluation of Large Language Models</h1>
<p class="authors">Ming Zhang*, Yujiong Shen*, <b>Jingyi Deng*</b>, Yuhui Wang*, Huayu Sha, Kexin Tan, Qiyuan Peng, Yue Zhang, Junzhe Wang, Shichun Liu, Yueyuan Huang, Jingqi Tong, Changhao Jiang, Yilong Wu, Zhihao Zhang, Mingqi Wu, Mingxu Chai, Zhiheng Xi, Shihan Dou, Tao Gui, Qi Zhang†, Xuanjing Huang</p>
<p>* 共同第一作者　 † 通讯作者</p>
<a class="pill" href="https://aclanthology.org/2026.acl-long.972/" target="_blank" rel="noopener">阅读论文 ↗</a></div>
<div><button id="figure" aria-label="放大论文图 1"><img src="assets/12.webp" alt="图 1　题库构建、动态测试与模型排名"></button>
<h2>中文摘要</h2>
固定测试题可能混入大语言模型的训练数据，开发者也可能针对排行榜反复调整模型。为了评估模型在新题上的表现，研究团队建立了一个包含 22 万道研究生水平试题的非公开题库，每次评测都重新抽题。团队检查试题是否泄露，并用专家的评分校准负责打分的模型。校准后，模型与专家的判断有 90% 一致。团队在 30 个月内跟踪了近 60 个模型，发现它们在知识记忆类任务上的进步趋缓。动态测试还揭示了固定试卷难以发现的试题泄露风险，多次测试得到的相对排名较为稳定。</div></div>`
const details={
23:'读到陌生的记号，可以直接搜符号、中文或英文。手册收录了 80 个条目，涵盖概率统计、模型训练和评价指标。打开易混缩写一章，拖动滑块就能比较离群点对 MSE 和 MAE 的影响。',
22:'点头像就能切换居民。你可以约邻居去湖边散步，等天黑后一起看星星。点「自由生活」，居民就会从你停下的地方出发，继续当天的安排。',
18:'全套课程共 59 课，可以先跟着前 23 课学习，再按兴趣选读。每课附五道练习，浏览器会保存答题进度，也可以从图集回看各个模型的结构。',
19:'读完或听完一段材料，试着用自己的话讲一遍。也可以直接挑一道题自由发挥，再回听录音。训练记录保存在本机。',
20:'沿着木桥走进小屋，给房间添上喜欢的物件。随时想到的事，可以写在花园里的毛毡板上，之后再回来翻看。',
21:'从十二项任务里挑九项，排成当天的九宫格。完成一项就点亮一格，连成一条线时会播放动画。还可以回看最近八天的记录。',
17:'用专注计时器记录每次学习，看看一周能攒多少只小猪。喝完水也可以记下一杯，统计页会按日期显示学习时长和饮水量。数据保存在运行程序的电脑上。',
16:'在菜单栏里保存多张便签，选中哪张就显示哪张。你可以调节透明度，也可以开启鼠标穿透，直接点击便签下方的按钮。便签内容和设置都保存在本机。',
15:'从地图或日历里挑一天，看看旅途中发生的小事。每张照片都配有日语手记，可以在 N5 到 N1 之间切换难度，也可以展开英文译文。',
0:'小人会在整点换个姿势，有时躺下休息，有时起身运动。你也可以随时指定下一个动作，在电脑或手机上看看它在做什么。',
13:'先选一间教室或一座阶梯式观众席，再调整观众的出席比例。开口前可以观察台下的座位和视线，提前熟悉现场的感觉。',
1:'从每日练习里挑一个技术问题，试着用自己的话回答。练完再对照反馈，找出听众可能跟不上的地方，换一种讲法再试一次。',
2:'给不同的助手分配各自的任务，把它们拉进同一个群聊。发出问题后，可以同时查看多个助手的回答，也能另开会话接着讨论。',
3:'从选课到图书馆检索，按办事场景查找校内入口。页面也收录了常用公众号和小程序，方便在电脑端查找手机服务。',
14:'在左侧输入顾客的问题，右侧会标出客服当前走到的流程节点。测试时可以逐步查看对话经过的分支，也可以退回先前的节点。',
7:'把精力和社交需求等状态画成进度条。记录一天里发生的事情，再打开趋势图，回看几项状态如何一起变化。',
8:'从关卡菜单选择一个驾驶情境，根据现场变化做决定。完成关卡后会回到主菜单，浏览器会在本地记住已经得到的分数。',
10:'在 Windows 桌面选一张图，写一句想经常看见的话。窗口可以保持置顶，想专心工作时也能取消置顶。',
9:'写下几句话，按 Ctrl + Enter 就能保存。记录会按日期写进 Markdown 文件，之后可以在常用的笔记软件里打开。',
11:'在 Ubuntu 上用弹窗提醒自己离开座位。工作确认窗口也能记下当前进度，下班前可以按日期回顾日志。'
}
const demos={23:"https://jyideng.github.io/AI-Symbols-Cheat-Sheet/",18:"https://jyideng.github.io/Generative-Model-101/",15:'https://jyideng.github.io/japan_travel_simulation/',3:'https://jyideng.github.io/fudan_useful_websites/'}

# 摸鱼医院 · Moyu Hospital

[在线试玩](https://bennix.github.io/MoyuHosiplital/play.html?lang=zh) · [Play in English](https://bennix.github.io/MoyuHosiplital/play.html?lang=en) · [30 秒预告片 / Trailer](https://bennix.github.io/MoyuHosiplital/#trailer) · [离线下载 / Offline edition](https://github.com/bennix/MoyuHosiplital/raw/refs/heads/main/摸鱼医院.html)

![Moyu Hospital](assets/trailer-cover.png)

A bilingual pixel hospital sim. Start with an empty lot, a tight budget and an unusually large number of inflated heads. Use the **EN / 中** button in the top left to switch languages without leaving your shift. Both voice packs work offline.

### Your first shift

1. Place reception, a GP office and a pharmacy. Hire a receptionist, doctor and nurse. The clock starts when all three stations are staffed.
2. Add benches and vending machines to keep people happy. Set fees in Finance. Train staff, run a lab, or add CT and MRI with a radiographer.
3. Watch the inbox for inspections and emergency calls. Catch the escaped koi to double treatment speed for 15 seconds.
4. After 50 cures, check Sites for land offers. Branches share cash and reputation but have their own staff, prices, payroll and research. Claim rewards in Goals to unlock free play.
5. Drag to pan and scroll to zoom. Space pauses. Keys 1–3 set speed, R rotates, and Esc cancels. The web and offline editions save separately in your browser.

### 中文说明

点击游戏左上角的 **EN / 中** 即可切换界面与广播语言，游戏进度不变。在线版在浏览器本地保存进度。

在浏览器里打开 [摸鱼医院.html](./摸鱼医院.html) 即可离线游玩。官网入口为 [index.html](./index.html)，游戏源码入口为 [play.html](./play.html)。两个入口的本地存档可能相互独立，建议固定使用同一个文件和浏览器。

## 第一次值班

1. 新游戏从空院开始。点右上角的 **筹备中** 提示，或点 **建造**。先选址放接待台，再单独招聘接待员。建全科诊室、药房，分别招聘医生和护士。药房也可以换成其他专科，按房间要求招聘。筹备期间不计时，不发工资，也不会来患者。
2. 接待台、全科和至少一个专科配齐员工后自动开业。暂停时请按空格恢复。患者从正门入院，挂号、初诊后到专科接受治疗。出院时从另一侧离开。感应门在人靠近时滑开，待人走远才关闭。可以点房间检查排队人数和升级费用。
3. 通过右上角信箱决定是否接收集体急诊。前台附近戴墨镜的锦鲤可以点，抓住它可恢复 30 点员工精力，并让接诊速度翻倍 15 秒。点选患者讲冷笑话，可恢复最多 30 点耐心。
4. 点 **目标** 查看当前条件，达标后领取奖金。三个阶段使用同一家医院，全部完成后可以继续自由经营。要开齐六个专科，可以在建造窗口购买东侧地皮。
5. 每 12 秒模拟时间过一天，按日结算工资。结算时资金低于负 5,000 元或声望降至零，医院会停业。

## 院区与购地

鱼丸镇总院免费开局。累计治愈 **50 人** 后，未售的分院地块会不定期挂牌。点左上方的挂牌提示或右上角的 **院区 → 查看购地**，核对总价和余额，选择 **确认购买并落地**。每次挂牌持续 90 秒模拟时间，四倍速下约 22.5 秒。打开面板会暂停倒计时。放弃或错过都没有罚款，未售地块还会再次挂牌。

| 院区 | 起始面积 | 购地款 | 当地常见病 |
| --- | --- | ---: | --- |
| 海盐湾 | 18 × 18 格 | ¥16,000 | 奶茶依赖症，药房接诊 |
| 枫叶里 | 24 × 18 格 | ¥24,000 | 低电量综合征，住院部接诊 |
| 云顶城 | 30 × 18 格 | ¥32,000 | 消息过敏症，消音室接诊 |

购地后进入空院。建议另外留 **¥8,410**，用于接待台、全科、药房和对应的三名员工。分院开业后有 30 个游戏日的试营业期，客流逐步增加。当地常见病的专科配齐员工后，相应患者更容易来院。

点 **院区** 可随时切换。已开业的院区会同时接诊、巡查、结算工资。各院单独建造、招聘、定价和研究，共用资金、声望和关卡进度。顶部“在院”只显示当前院区，“治愈”是全部院区合计。所有院区保存在同一个存档中。要扩大当前院区，可在 **建造** 里花 ¥12,000 买东侧地皮，每次增加 6 × 18 格，最宽 30 格。

## 扩建与收费

- **影像检查**　CT 室与核磁共振室各自带设备，每间要一位影像技师。两间都选建时，患者根据游戏里的病种分配检查。只有一间开诊时使用该设备，没有影像科时直接转专科。每位患者最多检查一次，检查和治疗分别付费。影像分流是游戏规则。
- **气压诊室**　招聘医生后会吸引泡泡头患者。点选患者可查看病历和消费，点选房间可查看接诊人数、排队和收费。[查看治疗动图](./泡泡头治疗.gif)
- **员工**　接待员、医生、护士、影像技师、研究员的基础日薪分别为 48、95、65、105、120 元。招聘费另计。每次培训日薪增加 20 元。开业后待命、休息中的员工照常领薪。
- **候诊与零售**　长椅有两个独立座位，放在门口七格以内，坐下后缓解疲劳和烦躁。患者可在挂号后买饮料，初诊后买零食。饮料和零食各限购一次，完成购买才结算。绿色笑脸表示心情好，黄色表示一般，红色表示烦躁。患者名单还会显示耐心。
- **财务 → 调整收费项目**　挂号、问诊、检查、治疗、饮料和零食可以分别按基准价的 70% 至 150% 定价。调高价格会降低心情。声望每增加一点，医疗项目再加收 0.4%，最高加成 40%。声望也能缩短来院间隔。财务面板列出累计声望增收和销售额。
- **科研**　研究室配备研究员后每秒获得 1 点。培训研究员或升级研究室均可提速。科研点可以兑换人体工学长椅、快速分诊、精准治疗和快乐配方。效果永久保留。
- **卫生局巡查**　开业约 72 秒后开始第一次巡查，以后不定期再来。检查员会走访科室，评估岗位覆盖、患者心情、候诊设施和治疗结果。85 分以上奖励 3,500 元和 5 点声望，67 至 84 分奖励 1,200 元和 2 点声望，低于 67 分扣 4 点声望。点信箱查报告。
- **院内广播**　内置七条中文合成语音。进入游戏后先与页面互动，开业后自动轮播。点信箱可立即试听，右上角喇叭可关闭声音。[试听大厅广播](./大厅广播.mp3)

## 操作

- 拖动地图或按方向键平移，用滚轮或右下角按钮缩放。点小地图可定位，准星可返回初始视角。
- 空格暂停或继续。数字 1、2、3 分别对应正常、两倍和四倍速度。
- 放置前按 R 旋转门向或家具，按 Esc 或右键取消。接待台占 3 × 1 格，黄色格是排队位置。诊室占 5 × 5 格，整套设备随房间建成。长椅正面黄色区域留给患者落座。
- 管理窗口打开时暂停模拟。每 10 秒自动存档，菜单中也可以手动保存。旧版存档保留在独立位置，菜单中可选 **继续旧版存档** 或 **返回新版存档**。存档使用浏览器本地存储，清除网站数据、移动文件、更换浏览器或隐私模式可能导致存档不可用。

## 实现与测试

采用 Canvas 2D、原生 JavaScript 和 Web Audio，场景实时绘制，音效与七条合成广播可离线播放。参考了 [HelloGitHub 上的 CorsixTH 介绍](https://hellogithub.com/repository/CorsixTH/CorsixTH) 和 [项目公开说明](https://github.com/CorsixTH/CorsixTH) 中的经营机制与操作特性。本游戏为独立创作，未使用原版程序、关卡、图像或声音数据。

- `sim.js` 负责寻路、接诊、员工、财务和事件。
- `art.js` 与 `world.js` 负责像素绘制、场景排序、投影与点选。
- `i18n.js` 负责界面本地化。`radio.js` 和 `radio-en.js` 各内嵌七条合成广播。
- `game.js`、`style.css` 和 `play.html` 提供界面与操作。
- 使用 Node.js 运行 `node --test sim.test.js` 验证经营逻辑。无需安装依赖。运行 `python3 build.py` 重新生成双语离线版。运行 `python3 -m http.server 8080`，打开 http://localhost:8080/ 预览官网与游戏。

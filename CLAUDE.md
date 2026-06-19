# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run

```bash
npm install           # 安装依赖
npm run build         # webpack 编译 TypeScript → dist/main.js
```

- **运行**: 项目保存到 AutoX.js/AutoJs6，打开使用情况访问权限，点击三角形图标启动
- **分辨率**: 仅支持 1080p
- **输出**: `dist/main.js` (webpack production mode, minimize: false, watch: true)

## 项目结构

```
src/
  main.ts              # 入口：UI 初始化、按钮绑定、启动 Game 主循环
  global.ts            # 全局单例 (mainWindow, smallWindow) + GameType 枚举 + GameConfig 抽象
  util.ts              # 截图封装 (screen)、OCR 工具 (gmlkit + paddle)、内存/进程辅助
  MainWindow.ts        # 主悬浮窗 (FloatWindow 子类)，XML 布局 + 三个 Tab
  SmallWindows.ts      # 小悬浮窗 (最小化/停止按钮)
  ReactiveFormDriver.ts # 状态驱动 UI 可见性引擎 (规则表 + 迭代收敛)

  model/
    Game.ts            # 核心游戏主循环：战前准备、战斗跳转、组队、结算处理
    战斗中.ts           # 战斗中页面检测：选技能、精英掉落、暂停、返回、战斗中等状态判定
    技能策略.ts         # 技能权重策略：约 90 条正则匹配的优先级规则，按类型分组
    兑换码.ts           # 礼包码兑换：远程 API 拉取 → 逐条兑换 → 结果判断
    日常任务.ts         # 日常任务批处理：邮件、抽奖、体力、商店、军团等
    闪退.ts            # 闪退重开循环（刷首战奖励）

  pages/
    public.ts          # BasePage 抽象类 + PageRoute BFS 路由引擎 + 公用检测函数
    服务器选择.ts       # 服务器选择页面
    个人信息.ts         # 个人信息页面 → 服务器选择路由

    战斗/
      战斗.ts          # 战斗主页面 (主路由枢纽)
      下拉菜单.ts      # 战斗下拉菜单
      邮件.ts          # 邮件页面
      异星盟友.ts      # 异星盟友活动页
      速度角力.ts      # 速度角力活动页
      先锋宝藏.ts      # 先锋宝藏活动页
      碧海凉夏.ts      # 碧海凉夏活动页
      火种源降临.ts    # 火种源降临活动页
      闲趣五一.ts      # 闲趣五一活动页

    基地/
      基地.ts          # 基地主页
      食堂.ts          # 食堂 (收取体力)
      历练大厅/
        历练大厅.ts     # 历练大厅主页
        历练大厅_商店.ts # 历练大厅商店
        寰球救援.ts     # 寰球救援模式

    军团/
      军团.ts          # 军团主页
      军团商店.ts       # 军团商店 (购买门票)
      军团首领奖励.ts   # 军团首领奖励
      异域挑战.ts       # 异域挑战 (自动清关)
      每日一刀.ts       # 军团每日一刀

  component/           # 自定义 UI 组件 (通过 ui.registerWidget 注册)
    FloatWindow.ts, AbstractConfigurableView.ts,
    PrefCheckBox.ts, PrefSwitch.ts, PrefSpinner.ts,
    PrefNumInput.ts, PrefNumSeekBar.ts, PrefEnableNumInput.ts

  types/               # 项目级类型定义
  declarations/        # AutoJs6/Android 类型声明 (自动生成，勿改)

  layout/              # XML 布局文件 (webpack 内联编译)
  images/              # 截图模板参考图 (~150+ PNG)
  plugin/adaptive/     # 自定义 webpack 插件 (内联 XML + 自动 UI 头)

  test/                # 试验脚本 (非正式测试框架)
```

## 页面路由系统 (核心架构)

所有页面继承 `BasePage` (src/pages/public.ts)，每个文件 export 单例实例。`PageRoute` 引擎用 BFS 在页面路由图中寻路：

```
BasePage 子类必须实现:
  is(img) → boolean       # 检测当前是否在该页面 (图片匹配/多点取色)
  back() → void           # 返回动作 (默认点左下角)
  routes() → Route[]      # 定义到其他页面的跳转 (action + target)
```

新增活动页面三步：
1. 在 `src/pages/战斗/` 下新建文件，继承 `BasePage`
2. 将单例 import 到 `main.ts` (确保 BFS 图包含它)
3. 在其他页面返回合适的路由

## 技能策略系统

`src/model/技能策略.ts` 中约 90 条技能规则，每条有：
- `match`: 正则匹配 OCR 识别出的技能名
- `type`: 技能类型 (子弹/火/冰/电/温压/装甲车/冰爆/龙卷/空投/无人机等)
- `weight`: 基础权重
- `priority`: 优先级偏移 (从 UI seekbar 取)
- `selectNum`: 每局最大选择次数 (超限后降权)

评分公式: `weight - priority * 100 - progressMap.get(type) * 5`

progressMap 值由 UI 中对应类型的 SeekBar 实时提供 (0-100)。

## 关键约定

- **页面检测**: 优先用 `images.findMultiColors()` 多点取色，其次 `images.findImageInRegion()` 图片匹配
- **GameType 枚举**: 在 `global.ts` 中定义，不同的 `GameType` 走不同的战前准备流程
- **组队模式**: 队长发邀请 → 队员收邀请 → 开始战斗；基于 GameConfig.teammate 开关
- **截图单例**: `util.ts` 中 `screen.capture()` 统一获取截图，主循环每轮更新
- **工作线程**: `threads.start()` 启动后台线程，与 UI 线程隔离
- **错误处理**: try-catch 包裹自动化块，`javaException` 检查 `ScriptInterruptedException`
- **国际化**: 所有文件名、变量名、代码注释用中文，代码符号/路径用英文
- **时间门控**: 日期对比 `new Date('2026-...')` 控制功能开关或图片模板切换
- **依赖方向**: `main.ts` → `global.ts` → 各模块 → `pages/public.ts` (路由) → 各页面实例；`component/` 独立自洽

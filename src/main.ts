
import '../layout/layout.xml'; //触发监听
import { GameType, mainWindow, smallWindow } from './global';
import { 兑换码 } from './model/兑换码';
import { skillStrategy } from './model/技能策略';
import { 日常任务 } from './model/日常任务';
import { PageRoute } from './pages/public';
import { page_军团商店 } from './pages/军团/军团商店';
import { page_军团首领奖励 } from './pages/军团/军团首领奖励';
import { page_异域挑战 } from './pages/军团/异域挑战';
import { page_每日一刀 } from './pages/军团/每日一刀';
import { page_历练大厅_商店 } from './pages/基地/历练大厅/历练大厅_商店';
import { page_寰球救援 } from './pages/基地/历练大厅/寰球救援';
import { page_食堂 } from './pages/基地/食堂';
import { page_先锋宝藏 } from './pages/战斗/先锋宝藏';
import { page_战斗 } from './pages/战斗/战斗';
import { page_邮件 } from './pages/战斗/邮件';
import { page_团圆留念, page_燃梦对撞 } from './pages/战斗/飞度欢年';
import { page_服务器选择 } from './pages/服务器选择';
import { driverInstance } from './ReactiveFormDriver';
const x = setInterval(() => { }, 10000)
ui.run(() => {
  mainWindow.window.viewPager.setTitles(['功能', '技能', '日常'])
  mainWindow.window.tabHost.setupWithViewPager(mainWindow.window.viewPager);
})
mainWindow.window.启动.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => {
    start(() => {
      if (mainWindow.window.tabHost.getSelectedTabPosition() == 2) {
        日常任务.start()
        return
      }
    })
  }
}))
mainWindow.window.最小化.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => {
    mainWindow.hide()
    smallWindow.show("主界面")
  }
}))
mainWindow.window.退出.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => {
    clearInterval(x)
    exit()
  }
}))
mainWindow.window.重置技能优先级.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => {
    mainWindow.window.子弹_seekbar.widget.reset()
    mainWindow.window.元素子弹_seekbar.widget.reset()
    mainWindow.window.温压弹_seekbar.widget.reset()
    mainWindow.window.干冰弹_seekbar.widget.reset()
    mainWindow.window.电磁穿刺_seekbar.widget.reset()
    mainWindow.window.装甲车_seekbar.widget.reset()
    mainWindow.window.冰暴发生器_seekbar.widget.reset()
    mainWindow.window.旋风加农_seekbar.widget.reset()
    mainWindow.window.燃油弹_seekbar.widget.reset()
    mainWindow.window.无人机_seekbar.widget.reset()
  }
}))
mainWindow.window.兑换码.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => start(() => {
    兑换码.start()
  })
}))
function start(fun: () => void) {
  smallWindow.show("停止")
  threads.start(() => {
    try {
      // 申请截屏权限
      while (!images.requestScreenCapture()) {
        toast('请求截图失败')
        sleep(2000)
      }
      fun()
    } catch (e: any) {
      log(e.javaException == "com.stardust.autojs.runtime.exception.ScriptInterruptedException", e)
    } finally {
      smallWindow.close()
    }
  })
}


const formRules: VisibilityRule[] = [
  {
    view: mainWindow.window.开局闪退,
    targetKey: mainWindow.window.开局闪退.widget.getKey(),
    shows: [GameType.普通关卡, GameType.精英关卡],
    hides: []
  },
  {
    view: mainWindow.window.选择关卡,
    targetKey: mainWindow.window.选择关卡.widget.getKey(),
    shows: [GameType.普通关卡, GameType.精英关卡],
    hides: []
  },
  {
    view: mainWindow.window.退出等级,
    targetKey: mainWindow.window.退出等级.widget.getKey(),
    shows: [],
    hides: [mainWindow.window.开局闪退.widget.getKey(), GameType.元素试炼]
  },
  {
    view: mainWindow.window.超时退出,
    targetKey: mainWindow.window.超时退出.widget.getKey(),
    shows: [],
    hides: [mainWindow.window.开局闪退.widget.getKey()]
  },
  {
    view: mainWindow.window.开始游戏,
    targetKey: mainWindow.window.开始游戏.widget.getKey(),
    shows: [],
    hides: [mainWindow.window.开局闪退.widget.getKey()]
  },

  {
    view: mainWindow.window.enable_组队,
    targetKey: mainWindow.window.enable_组队.widget.getKey(),
    shows: [GameType.精英关卡, GameType.寰球救援],
    hides: [mainWindow.window.开局闪退.widget.getKey()]
  },

  {
    view: mainWindow.window.队长,
    targetKey: mainWindow.window.队长.widget.getKey(),
    shows: [mainWindow.window.enable_组队.widget.getKey()],
    hides: []
  },

  {
    view: mainWindow.window.自动邀请,
    targetKey: mainWindow.window.自动邀请.widget.getKey(),
    shows: [mainWindow.window.队长.widget.getKey()],
    hides: []
  },

  {
    view: mainWindow.window.自动接受邀请,
    targetKey: mainWindow.window.自动接受邀请.widget.getKey(),
    shows: [mainWindow.window.enable_组队.widget.getKey()],
    hides: [mainWindow.window.队长.widget.getKey()]
  },
  {
    view: mainWindow.window.队友信息,
    targetKey: '队友信息',
    shows: [mainWindow.window.自动邀请.widget.getKey(), mainWindow.window.自动接受邀请.widget.getKey()],
    hides: []
  }

];

driverInstance.setRules(formRules)
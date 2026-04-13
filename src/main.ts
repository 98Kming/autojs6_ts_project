import '../layout/layout.xml'; //触发监听
import { 探索 } from '../test/探索';
import { GameConfig, GameType, mainWindow, smallWindow } from './global';
import { Game } from './model/Game';
import { 兑换码 } from './model/兑换码';
import { skillStrategy } from './model/技能策略';
import { 日常任务 } from './model/日常任务';
import { 闪退 } from './model/闪退';
import { find_队友, page_组队邀请_好友, page_组队邀请_接受邀请列表, page_组队邀请_推荐, PageRoute, select_队友 } from './pages/public';
import { page_寰球救援 } from './pages/基地/历练大厅/寰球救援';
import { driverInstance } from './ReactiveFormDriver';
importPackage(android.os);
importPackage(android.app);
let am = context.getSystemService(context.ACTIVITY_SERVICE);
let lastPSS = 0
function memory() {
  let pid = android.os.Process.myPid();
  let memInfos = am.getProcessMemoryInfo([pid]);
  let str = ""
  if (memInfos && memInfos.length > 0) {
    let memInfo = memInfos[0];
    let pss = memInfo.getTotalPss();
    if(pss == lastPSS) {
      return
    }
    lastPSS && java.lang.System.gc()
    lastPSS = pss
    str = "PSS 内存: " + (pss / 1024).toFixed(2) + " MB"
    // 兼容写法：检查方法是否存在
    if (typeof memInfo.getTotalPrivateDirty === 'function') {
      let privateDirty = memInfo.getTotalPrivateDirty();
      str += "| 私有内存: " + (privateDirty / 1024).toFixed(2) + " MB";
    }
  } else {
    console.log("无法获取进程内存信息");
  }

  // JVM 堆内存
  let runtime = java.lang.Runtime.getRuntime();
  let jvmUsed = (runtime.totalMemory() - runtime.freeMemory()) / 1024 / 1024;
  str += "| JVM 堆内存使用: " + jvmUsed.toFixed(2) + " MB";
  let result = shell("cat /proc/" + pid + "/status | grep VmRSS", true);
  if (result.code === 0) {
    let rssKB = parseInt(result.result.trim().split(/\s+/)[1]);
    str += "| RSS 内存: " + (rssKB / 1024).toFixed(2) + " MB";
  }
  log(str)
}
memory()
const x = setInterval(memory, 10000)
let teammate: Teammate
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
      let gameConfig: GameConfig = {
        type: mainWindow.window.模式.widget.getSelectedItem(),
        runNum: mainWindow.window.执行次数.widget.getVisibility() == 0 && mainWindow.window.执行次数.widget.getValue() || -1,
        selectStage: mainWindow.window.选择关卡.widget.getVisibility() == 0 && mainWindow.window.选择关卡.widget.getValue() || 0,
        exitLevel: mainWindow.window.退出等级.widget.getVisibility() == 0 && mainWindow.window.退出等级.widget.getValue() || 99,
        timeOut: mainWindow.window.超时退出.widget.getVisibility() == 0 && mainWindow.window.超时退出.widget.getValue() || 0,
        enableStart: mainWindow.window.开始游戏.widget.getVisibility() == 0 && mainWindow.window.开始游戏.widget.isChecked(),
        enableTeam: mainWindow.window.enable_组队.widget.getVisibility() == 0 && mainWindow.window.enable_组队.widget.isChecked(),
        isLeader: mainWindow.window.队长.widget.getVisibility() == 0 && mainWindow.window.队长.widget.isChecked(),
        invite: mainWindow.window.自动邀请.widget.getVisibility() == 0 && mainWindow.window.自动邀请.widget.isChecked(),
        acceptInvite: mainWindow.window.自动接受邀请.widget.getVisibility() == 0 && mainWindow.window.自动接受邀请.widget.isChecked(),
        identifySkill: mainWindow.window.识别技能.widget.isChecked(),
        teammate: teammate
      }
      if (mainWindow.window.开局闪退.widget.getVisibility() == 0 && mainWindow.window.开局闪退.widget.isChecked()) {
        // 开局闪退
        闪退.start(gameConfig)
        return
      }
      gameConfig.identifySkill && skillStrategy.resetProgress()
      new Game(gameConfig).start()

      //page_战斗中.is(screen.forceCapture())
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
mainWindow.window.获取队友信息.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => start(() => {
    let teammates: Teammate[]
    while (!mainWindow.window.队长.widget.isChecked() && !PageRoute.goto(page_组队邀请_接受邀请列表)) {
      sleep(2000)
    }
    do {
      if (mainWindow.window.队长.widget.isChecked() ? !PageRoute.goto(page_组队邀请_好友) : !PageRoute.goto(page_组队邀请_接受邀请列表)) {
        toast("打开邀请页面失败")
        return
      }
      teammates = find_队友(mainWindow.window.队长.widget.isChecked())
    } while (teammates.length === 0 && sleep(2000))
    let options: string[] = []
    teammates.forEach(it => options.push(it.name))
    let i = dialogs.select('请选择名字相似的好友', options) as number
    for (let j = 0; j < teammates.length; j++) {
      if (j != i) {
        teammates[j].img.recycle()
      }
    }
    teammate = teammates[i]
    ui.run(() => {
      if (i >= 0) {
        mainWindow.window.队友名称.setText(options[i])
      }
    })
  })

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
      smallWindow.hide()
    } catch (e: any) {
      log(e.javaException == "com.stardust.autojs.runtime.exception.ScriptInterruptedException", e)
      smallWindow.close()
    } finally {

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
    hides: [mainWindow.window.开局闪退.widget.getKey(), mainWindow.window.自动接受邀请.widget.getKey()]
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
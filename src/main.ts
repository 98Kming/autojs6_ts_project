
import '../layout/layout.xml'; //触发监听
import { GameType, mainWindow, smallWindow } from './global';
import { driverInstance } from './ReactiveFormDriver';
const x = setInterval(() => { }, 10000)
ui.run(() => {
  mainWindow.window.viewPager.setTitles(['功能', '技能', '日常'])
  mainWindow.window.tabHost.setupWithViewPager(mainWindow.window.viewPager);
})
mainWindow.window.启动.setOnClickListener(new android.view.View.OnClickListener({
  onClick: () => {
    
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
mainWindow.window.模式.widget.addOnItemSelectedListener(function (parent: JsSpinner, view: View, position: number, id: number) {

})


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
    view:mainWindow.window.队友信息,
    targetKey: '队友信息',
    shows: [mainWindow.window.自动邀请.widget.getKey(),mainWindow.window.自动接受邀请.widget.getKey()],
    hides: []
  }

];

driverInstance.setRules(formRules)
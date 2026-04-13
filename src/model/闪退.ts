import { GameConfig, smallWindow } from "../global";
import { page_登录, page_继续挑战, page_重新连接, PageRoute, 关闭_point } from "../pages/public";
import { page_战斗 } from "../pages/战斗/战斗";
import { screen } from "../util";

export class 闪退 {
  static start(gameConfig: GameConfig) {
    sleep(2000)
    let packageName = getForegroundApp()
    let num = 0
    let errNum = 0
    if (!packageName) {
      toast("未找到[向僵尸开炮]，请授予读取应用列表权限")
      return
    }

    while (!gameConfig.runNum || num != gameConfig.runNum) {
      launch(packageName);
      sleep(1200)
      let point = 关闭_point()
      if (point) {
        click(point.x, point.y)
        sleep(800)
      }
      if (PageRoute.goto(page_战斗)) {
        sleep(1200)
        if(!page_战斗.click_开始游戏()){
          errNum++
          log("未找到[开始游戏]")
          continue
        }
        sleep(200)
        let img = screen.forceCapture()
        if (page_继续挑战.is(img)) {
          page_继续挑战.back()
        } else if (page_重新连接.is(img)) {
          page_重新连接.back()
        } else {
          shell("am force-stop " + packageName, true)
          log("执行" + (++num) + "次")
          ui.run(() => {
            smallWindow.window.btn.setText("停止(" + num + ")")
          })
          sleep(1200)
        }
      } else {
        errNum++
        if (errNum > 5) {
          toast("请检查[向僵尸开炮]是否正常启动")
          return
        }
      }
    }
    launch(packageName);
  }
}

function setPassword() {
  let agree_chckbox = text("我已详细阅读并同意").findOnce()
  if (agree_chckbox) {
    !agree_chckbox.checked() && agree_chckbox.click()
    let password_login_text = text("密码登录").findOnce()
    if (password_login_text) {
      password_login_text.parent().click()
    }
    let password_input = id("com.xjskp.tv.hnsc:id/dod_password_edt").findOnce()
    if (password_input) {
      console.log("找到密码输入框，输入密码")
      password_input.setText("12345678")
    }
    let login_btn = id("com.xjskp.tv.hnsc:id/dod_account_login_tv").findOnce()
    if (login_btn) {
      console.log("找到登录按钮，点击登录")
      login_btn.click()
    }
  }
}

function getForegroundApp() {
  let name = currentPackage()
  log("当前应用包名:", name)
  if (name.includes("com.xjskp")) {
    return name
  }
  let usageStatsManager = context.getSystemService(android.content.Context.USAGE_STATS_SERVICE);
  let now = new Date().getTime();
  let beginTime = now - 1000 * 60; // 过去60秒

  let stats;
  try {
    stats = usageStatsManager.queryUsageStats(android.app.usage.UsageStatsManager.INTERVAL_BEST, beginTime, now);
  } catch (e) {
    console.error("查询失败，可能无权限", e);
    return null;
  }

  if (stats == null || stats.isEmpty()) {
    return null;
  }


  let currentPkg = null
  let lastTimeUsed = 0;
  for (let i = 0; i < stats.size(); i++) {
    let stat = stats.get(i);
    if (stat.getLastTimeUsed() > lastTimeUsed) {
      let name = stat.getPackageName() as string
      console.log("当前应用:", name,name.includes("com.xjskp"))
      if (name.includes("com.xjskp")) {
        lastTimeUsed = stat.getLastTimeUsed();
        currentPkg = stat.getPackageName();
      }
    }
  }
  return currentPkg;
}
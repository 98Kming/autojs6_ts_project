import { page_重新连接 } from "../pages/public"
import { screen } from "../util"

type Data = {
  last_page: number,
  data: [{
    name: string,
    code: string,
    etime_int: number,
    stime_int: number,
  }]
}
enum 兑换结果 {
  成功, 领取过, 过期, 不存在, 识别失败
}
export class 兑换码 {
  static 兑换_point: OpenCV.Point
  static 恭喜获得_point?: { x: number, y: number }
  static result: string[] = []
  static img_兑换 = images.read("./images/兑换码_兑换.jpg");
  static img_兑换码_领取过 = images.read("./images/兑换码_兑换码领取过.jpg")
  static img_兑换码_恭喜获得 = images.read("./images/兑换码_恭喜获得.jpg")
  static img_兑换码_冷却 = images.read("./images/兑换码_兑换冷却.jpg")
  static img_兑换码_过期 = images.read("./images/兑换码_兑换码过期.jpg")
  static img_兑换码_不存在 = images.read("./images/兑换码_兑换码不存在.jpg")
  static successCount = 0
  static expireCodes = new Set<string>()
  static has_兑换(img: Image) {
    let point = images.findImageInRegion(img, this.img_兑换,
      screen.width * 0.6, screen.height * 0.5, screen.width * 0.3, screen.height * 0.3)
    if (point) {
      this.兑换_point || (this.兑换_point = point)
      return true
    }
    return false
  }
  static click_兑换() {
    click(this.兑换_point!.x, this.兑换_point!.y)
  }
  static has_恭喜获得(img: Image) {
    let point = images.findImageInRegion(img, this.img_兑换码_恭喜获得,
      screen.width * 0.3, screen.height * 0.2, screen.width * 0.4, screen.height * 0.3)
    if (point) {
      this.恭喜获得_point || (this.恭喜获得_point = { x: point.x, y: point.y - 200 })
      return true
    }
    return false
  }
  static has_领取过(img: Image) {
    return !!images.findImageInRegion(img, this.img_兑换码_领取过,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }
  static has_冷却中(img: Image) {
    return !!images.findImageInRegion(img, this.img_兑换码_冷却,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }

  static has_过期(img: Image) {
    return !!images.findImageInRegion(img, this.img_兑换码_过期,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }

  static has_不存在(img: Image) {
    return !!images.findImageInRegion(img, this.img_兑换码_不存在,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }

  static start() {
    this.successCount = 0
    let r = http.get("https://www.xiaopiaa.com/api.applet/getNcodesList");
    let arr = r!.body.json().data.data
    for (let i = 0; i < arr.length;) {
      let obj = arr[i]
      if(this.expireCodes.has(obj.code)) {
        continue
      }
      switch (this.action_兑换(obj.code)) {
        case 兑换结果.成功:
          log("成功兑换第" + ++i + "个兑换码，" + obj.name + ":" + obj.code)
          break
        case 兑换结果.不存在:
          log("第" + ++i + "个兑换码，" + obj.name + ":" + obj.code + "不存在")
          break
        case 兑换结果.过期:
          log("第" + ++i + "个兑换码，" + obj.name + ":" + obj.code + "已过期")
          this.expireCodes.add(obj.code)
          break
        case 兑换结果.领取过:
          log("第" + ++i + "个兑换码，" + obj.name + ":" + obj.code + "领取过")
          break
        default:
          console.error(obj.code, "兑换失败")

      }
    }
     log("本次一共兑换:" + this.successCount + "个兑换码") // 初始10把
  }

  static action_兑换(code: string) {
    while (true) {
      let img = screen.forceCapture()
      if (this.has_兑换(img)) {
        click(this.兑换_point.x / 2, this.兑换_point.y + 20)
        sleep(300)
        // 输入法输入框
        let edit = className("android.widget.EditText").findOnce()
        if (edit) {
          edit.setText(code)
        } else {
          // 模拟器
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          KeyCode(67)
          Text(code)
        }
        sleep(300)
        click(500, 300) // 关闭兑换码输入框弹窗
        sleep(300)
        let res
        do {
          click(this.兑换_point.x, this.兑换_point.y)
          res = this.兑换结果()
          if (res != 兑换结果.识别失败) {
            return res
          }
        } while (this.has_兑换(screen.forceCapture()))
      } else if (page_重新连接.is(img)) {
        page_重新连接.back()
      }
      sleep(3000)
    }
  }
  static 兑换结果() {
    let unIdentifyNum = 0
    while (unIdentifyNum < 5) {
      sleep(100)
      let img = screen.forceCapture()
      if (this.has_恭喜获得(img)) {
        do {
          click(this.恭喜获得_point!.x, this.恭喜获得_point!.y)
          sleep(500)
        } while (this.has_恭喜获得(screen.forceCapture()))
        return 兑换结果.成功
      } else if (this.has_领取过(img)) {
        return 兑换结果.领取过
      } else if (this.has_过期(img)) {
        return 兑换结果.过期
      } else if (this.has_不存在(img)) {
        return 兑换结果.不存在
      } else if (this.has_冷却中(img)) {
        sleep(2 * 60 * 1000)
        return 兑换结果.识别失败
      } else {
        unIdentifyNum++
      }
    }
    return 兑换结果.识别失败
  }
}
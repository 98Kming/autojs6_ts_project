import { page_重新连接 } from "../pages/public"
import { screen } from "../util"

type Data = {
  last_page: number,
  data: Array<{
    name: string,
    code: string,
  }>
}
enum 兑换结果 {
  成功, 领取过, 过期, 不存在, 识别失败, 错误
}
type RedeemCode = {
  updateTime: number,
  failCodes: string[],
  successCodes: string[]
}
const xjskp = storages.create("xjskp")
let redeemCode: RedeemCode = {
  updateTime: 0,
  failCodes: [],
  successCodes: []
}
try {
  let str = xjskp.get("redeemCode")
  redeemCode = JSON.parse(str) as RedeemCode
} catch (error) {
  console.error("兑换码缓存异常，清除缓存")
  xjskp.remove("redeemCode")
}
log("兑换码缓存", redeemCode.failCodes.length + redeemCode.successCodes.length)

export class 兑换码 {
  static 兑换_point: OpenCV.Point
  static 恭喜获得_point?: { x: number, y: number }
  static img_兑换 = images.read("./images/兑换码_兑换.jpg");
  static img_兑换码_领取过 = images.read("./images/兑换码_兑换码领取过.jpg")
  static img_兑换码_恭喜获得 = images.read("./images/兑换码_恭喜获得.jpg")
  static img_兑换码_冷却 = images.read("./images/兑换码_兑换冷却.jpg")
  static img_兑换码_过期 = images.read("./images/兑换码_兑换码过期.jpg")
  static img_兑换码_不存在 = images.read("./images/兑换码_兑换码不存在.jpg")
  static img_兑换码_错误 = images.read("./images/兑换码_错误.png")
  static has_兑换(img: ImageWrapper) {
    let point = images.findImageInRegion(img, this.img_兑换,
      screen.width * 0.6, screen.height * 0.5, screen.width * 0.3, screen.height * 0.3)
    if (point) {
      this.兑换_point = point
      return true
    }
    return false
  }
  static click_兑换() {
    click(this.兑换_point!.x, this.兑换_point!.y)
  }
  static has_恭喜获得(img: ImageWrapper) {
    let point = images.findImageInRegion(img, this.img_兑换码_恭喜获得,
      screen.width * 0.3, screen.height * 0.2, screen.width * 0.4, screen.height * 0.3)
    if (point) {
      this.恭喜获得_point || (this.恭喜获得_point = { x: point.x, y: point.y - 200 })
      return true
    }
    return false
  }
  static has_领取过(img: ImageWrapper) {
    return !!images.findImageInRegion(img, this.img_兑换码_领取过,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }
  static has_冷却中(img: ImageWrapper) {
    return !!images.findImageInRegion(img, this.img_兑换码_冷却,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }

  static has_过期(img: ImageWrapper) {
    return !!images.findImageInRegion(img, this.img_兑换码_过期,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }

  static has_不存在(img: ImageWrapper) {
    return !!images.findImageInRegion(img, this.img_兑换码_不存在,
      screen.width * 0.2, screen.height * 0.4, screen.width * 0.5, screen.height * 0.3)
  }
  static has_错误(img: ImageWrapper) {
    return !!images.findImageInRegion(img, this.img_兑换码_错误,
      200, screen.height * 0.4, 800, screen.height * 0.3)
  }

  static start() {
    let successCount = 0
    let page = 0
    let max = 1
    let successCodes = []
    let failCodes = []
    while (++page <= max) {
      let r = http.get(`https://jshi.xiaopidd.com/api.applet/getNcodesListV2?lmid=0&cid=1&page=${page}&limit=10`);
      let data = r!.body.json().data as Data
      let arr = data.data
      max = data.last_page
      console.log("第", page, "页，共", arr.length, "个")
      for (let obj of arr) {
        if (!obj.code) {
          failCodes.unshift(obj.code)
          continue
        }
        if (redeemCode.successCodes.includes(obj.code) || redeemCode.failCodes.includes(obj.code)) {
          max = 0
          log("该兑换码已缓存")
          break
        }
        switch (this.action_兑换(obj.code)) {
          case 兑换结果.成功:
            successCount++
          case 兑换结果.领取过:
            successCodes.unshift(obj.code)
            break
          case 兑换结果.不存在:
          case 兑换结果.过期:
          case 兑换结果.错误:
            failCodes.unshift(obj.code)
            break
        }
      }
    }
    let i = 0;
    while (i < redeemCode.successCodes.length) {
      let code = redeemCode.successCodes[i]
      switch (this.action_兑换(code)) {
        case 兑换结果.成功:
          successCount++
          i++
        case 兑换结果.领取过:
          i++
          successCodes.unshift(code)
          break
        case 兑换结果.不存在:
          console.error("缓存兑换码不存在:" + code)
          redeemCode.successCodes.splice(i, 1)
          redeemCode.failCodes.unshift(code)
          break
        case 兑换结果.过期:
          console.error("缓存兑换码过期:" + code)
          redeemCode.successCodes.splice(i, 1)
          redeemCode.failCodes.unshift(code)
          break
        case 兑换结果.错误:
          console.error("缓存兑换码错误:" + code)
          redeemCode.successCodes.splice(i, 1)
          redeemCode.failCodes.unshift(code)
          break
      }
    }
    log("本次一共兑换:" + successCount + "个兑换码")
    redeemCode.successCodes.unshift(...successCodes)
    redeemCode.failCodes.unshift(...failCodes)
    xjskp.put("redeemCode", JSON.stringify(redeemCode))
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
          text(code)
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
      } else if (this.has_错误(img)) {
        return 兑换结果.错误
      } else if (this.has_冷却中(img)) {
        log("冷却中", img.hashCode())
        sleep(2 * 60 * 1000)
        return 兑换结果.识别失败
      } else {
        log("未识别到兑换结果", unIdentifyNum, img.hashCode())
        unIdentifyNum++
      }
    }
    return 兑换结果.识别失败
  }
}
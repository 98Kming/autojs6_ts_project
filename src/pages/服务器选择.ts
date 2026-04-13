import { ocr_zh, screen } from "../util";
import { BasePage, pageChange } from "./public";

class Page_服务器选择 extends BasePage {
  static img_服务器选择 = images.read("./images/服务器选择.png")
  name: string = "Page_服务器选择"
  private 服务器选择_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_服务器选择.img_服务器选择,
      screen.width * 0.25, 0, screen.width * 0.55, screen.height * 0.3)
    if (point) {
      this.服务器选择_point || (this.服务器选择_point = point)
      return true
    }
    return false
  }
  private selectedColor = "#FFEF8C";   // 当前选中的高亮色
  private nextSelectedColor = "#E9E0D0"; // 下一个待选的颜色

  next(): boolean {
    const maxRetries = 3
    let retryCount = 0
    const x = this.服务器选择_point.x
    let startY = this.服务器选择_point.y + 100
    let lastFoundY: number | null = null
    while (retryCount < maxRetries) {
      const img = screen.forceCapture()
      const selectedY = this.findVerticalColorFirstPointY(x, startY, screen.height * 0.9, 10, this.selectedColor, 16, img)
      if (!selectedY) {
        this.swipeUp(x)
        continue
      }
      // 判断选中项是否在底部（y坐标无变化）
      if (lastFoundY !== null && Math.abs(selectedY - lastFoundY) < 5) {
        retryCount++
        if (retryCount >= maxRetries) {
          return false
        }
        this.swipeUp(x)
        continue
      }
      lastFoundY = selectedY
      // 查询选中项下方的第一个选项
      const nextY = this.findVerticalColorFirstPointY(x, selectedY + 10, selectedY + 210, 10, this.nextSelectedColor, 16, img)
      if (nextY) {
        const temp = images.clip(img, x, nextY, 200, 100)
        const result = ocr_zh(temp)
        temp.recycle()
        log("服务器", x, nextY, result.text)
        this.clickPoint(x, nextY + 30)
        sleep(1000)
        let isChanged = pageChange(img)
        if (isChanged) {
          // 真选项，不是其他不可点击的位置
          return true
        }
      }
      this.swipeUp(x)
      retryCount++
    }
    console.error(`[服务器选择] 超过最大重试次数 ${maxRetries}，操作失败`)
    return false
  }

  private swipeUp(x: number) {
    gesture(300, [x, screen.height * 0.7], [x, screen.height * 0.3])
    // 打断滚动
    gesture(100, [x, screen.height * 0.7], [screen.width * 0.7, screen.height * 0.7])
    sleep(1200)
  }

  /**
   * 垂直查找颜色位置
   * @param x X 坐标
   * @param y 起始 Y 坐标
   * @param interval 扫描间隔
   * @param color 目标颜色
   * @param threshold 颜色阈值
   * @param img 截图（复用，避免重复截图）
   */
  findVerticalColorFirstPointY(x: number, topY: number, downY: number, interval: number, color: OmniColor, threshold: number = 0, img?: ImageWrapper): number | null {
    const captureImg = img || screen.capture()
    while (topY < downY) {
      if (colors.isSimilar(color, images.pixel(captureImg, x, topY), threshold)) {
        return topY
      }
      topY += interval
    }
    return null
  }
}
export const page_服务器选择 = new Page_服务器选择()
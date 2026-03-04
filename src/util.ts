class Screen {
  fullScreenImg?: Image
  lastCaptureTime = 0
  width = 0
  height = 0
  last_recycle = false
  count = 0
  
  /**
   * 获取全屏截图
   * @param interval 最小间隔，防止频繁截图
   * @returns 
   */
  capture = (interval: number = 500,isRecycleLastImg:boolean=true) => {
    let now = Date.now()
    if (this.fullScreenImg && (now - this.lastCaptureTime) < interval) {
      // 间隔太短，返回旧图，不重置 OCR 缓存（假设画面未变）
      try {
        this.fullScreenImg.ensureNotRecycled();
        return this.fullScreenImg;
      } catch (e) {
        console.error("截图已被回收，重新截图", e)
        /* 已回收，继续向下 */
      }
    }
    // 回收旧图
    if (isRecycleLastImg && this.fullScreenImg) {
      try {
        this.fullScreenImg.recycle()
      } catch (e) {

      }
    }
    this.fullScreenImg = images.captureScreen()
    this.count++
    this.lastCaptureTime = Date.now()
    this.width || (this.width = this.fullScreenImg.getWidth())
    this.height || (this.height = this.fullScreenImg.getHeight())
    return this.fullScreenImg!
  }
  /**
   * 强制刷新截图（无视间隔）
   */
  forceCapture = () => {
    return this.capture(0);
  }

}

export const screen = new Screen()

export function ocr_zh(img: Image): GoogleMLKitOcrResult {
  let t = Date.now()
  let result = gmlkit.ocr(img, 'zh')
  //log(`ocr识别耗时:${Date.now() - t}`)
  return result
}
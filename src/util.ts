class Screen {
  fullScreenImg?: ImageWrapper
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
  capture = (interval: number = 500, isRecycleLastImg: boolean = true) => {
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

export function ocr_zh(img: ImageWrapper): GoogleMLKitOcrResult {
  let t = Date.now()
  let result = gmlkit.ocr(img, 'zh')
  //log(`ocr识别耗时:${Date.now() - t}`)
  return result
}

export function paddle_ocr(img: ImageWrapper): PaddleOcrResult {
  let t = Date.now()
  let result = paddle.ocr(img,true)
  log(`paddle ocr识别耗时:${Date.now() - t}`)
  return result
}

export function paddle_ocr_region(ocr_result: PaddleOcrResult, left: number, top: number, width: number, height: number) { 
  let text = ""
  ocr_result.forEach(it=>{
    if (it.bounds.left > left && it.bounds.top > top && it.bounds.right < (left + width) && it.bounds.bottom < (top + height)) {
      text += ' ' + it.text.replace(/(\r\n|\n|\r)/gm, "")
    }
  })
  return text
}
export function ocr_region(ocr_result: GoogleMLKitOcrResult, left: number, top: number, width: number, height: number) {
  let text = ""
  if (!ocr_result.children) {
    return text
  }
  ocr_result.children.forEach(child => {
    let bounds = child.bounds
    if (bounds.left > left && bounds.top > top && bounds.right < (left + width) && bounds.bottom < (top + height)) {
      text += ' ' + child.text.replace(/(\r\n|\n|\r)/gm, "")
    } else if (child.children) {
      text += ocr_region(child, left, top, width, height)
    }
  })
  return text
}

export function ocrPointFind(ocrResult: GoogleMLKitOcrResult, targetText: string, accurate: boolean = false): GoogleMLKitOcrResult | null {
  if (ocrResult.children == null) {
    return null
  }
  let children = null
  if (ocrResult.text.includes(targetText)) {
    for (let child of ocrResult.children) {
      if (!child.text.includes(targetText)) {
        continue
      }
      if (child.text == targetText) {
        return child
      } else if (accurate) {
        return ocrPointFind(child, targetText, true)
      }
      if (!children || children.text.length >= child.text.length) {
        children = child
      }
      let child_children = ocrPointFind(child, targetText)
      if (child_children && child_children.text.length < children.text.length) {
        children = child_children
      }
    }
  }
  return children
}

// 获取最近使用过的应用
export function getRecentAppsSorted(maxCount: number = 5) {
  const usageStatsManager = context.getSystemService(android.content.Context.USAGE_STATS_SERVICE);
  const now = new Date().getTime();
  const beginTime = now - 1000 * 60 *5;

  let stats;
  try {
    stats = usageStatsManager.queryUsageStats(
      android.app.usage.UsageStatsManager.INTERVAL_BEST,
      beginTime,
      now
    );
  } catch (e) {
    console.error("查询 UsageStats 失败，请检查「使用情况访问」权限", e);
    return [];
  }

  if (!stats || stats.isEmpty()) {
    console.warn("无使用统计记录");
    return [];
  }

  // 转为 JS 数组并排序（按 getLastTimeUsed 降序）
  const statsArray = [];

  for (let i = 0; i < stats.size(); i++) {
    if (stats.get(i).getLastTimeUsed() != 0) {
      statsArray.push(stats.get(i));
    }
  }

  // 按最后使用时间倒序排列（最新的在前）
  statsArray.sort((a, b) => b.getLastTimeUsed() - a.getLastTimeUsed());

  // 提取包名去重（保留最新记录）
  const seen = new Set();
  const result = [];
  for (let i = 0; i < statsArray.length; i++) {
    if (!seen.has(statsArray[i].getPackageName())) {
      seen.add(statsArray[i].getPackageName());
      result.push({
        packageName: statsArray[i].getPackageName(),
        lastTimeUsed: statsArray[i].getLastTimeUsed(),
        formattedTime: new Date(statsArray[i].getLastTimeUsed()).toLocaleString()
      });
      if (result.length >= maxCount) break;
    }
  }
  return result;
}

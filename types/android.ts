type View = typeof android.view.View & android.view.ViewProtoerty & {
  getWidth(): number
  getHeight(): number
}

type GoogleMLKitOcrResult = {
  text: string
  bounds: OpenCV.Rect
  children: GoogleMLKitOcrResult[]
}
declare let gmlkit: {
  ocr(img: Image, lang: string): GoogleMLKitOcrResult
}
type View = typeof android.view.View & android.view.ViewProtoerty & {
  getWidth(): number
  getHeight(): number
}
type GoogleMLKitOcrReact = {
  left: number
  top: number
  right: number
  bottom: number
}
type GoogleMLKitOcrResult = {
  text: string
  bounds: GoogleMLKitOcrReact
  children: GoogleMLKitOcrResult[]
}
declare let gmlkit: {
  ocr(img: ImageWrapper, lang: string): GoogleMLKitOcrResult
}
type PaddleOcrResult = [
  {
    text: string
    bounds: {
      left: number
      top: number
      right: number
      bottom: number
    }
  }
]
declare let paddle: { ocr: (img: ImageWrapper, useSim: boolean) => PaddleOcrResult }
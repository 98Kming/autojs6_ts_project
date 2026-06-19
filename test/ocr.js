//import { screen } from "../src/util"
 function paddle_ocr(img) {
  let t = Date.now()
  let result = paddle.ocr(img,true)
  log(`paddle ocr识别耗时:${Date.now() - t}`)
  return result
}

 function paddle_ocr_region(ocr_result, left, top, width, height) { 
  let text = ""
  ocr_result.forEach(it=>{
    if (it.bounds.left > left && it.bounds.top > top && it.bounds.right < (left + width) && it.bounds.bottom < (top + height)) {
      text += ' ' + it.text.replace(/(\r\n|\n|\r)/gm, "")
    }
  })
  return text
}
while (!images.requestScreenCapture()) {
  toast('请求截图失败')
  sleep(2000)
}
//declare let paddle: { ocr: (img: ImageWrapper,useSim: boolean) => any }
let img = images.captureScreen()

try{
  //let result = paddle.ocr(img,true)
  let t = Date.now()
  result = paddle.ocr(img,true)
  log(result,result[0].bounds.left,Date.now()-t)
  let str = paddle_ocr_region(result, 0, 360, 360, 720)
  log(str)
  //result = gmlkit.ocr(img, 'zh')
  //log(result,result[0].bounds.left,Date.now()-t)
}
catch (e) {
  log(e)
}

// 方法一：获取系统支持的 CPU 架构列表（最推荐，能看到所有兼容的架构）
var abis = android.os.Build.SUPPORTED_ABIS;
var abiList = [];
for (var i = 0; i < abis.length; i++) {
    abiList.push(abis[i]);
}
console.log("当前设备支持的架构列表: " + abiList.join(", "));
toastLog("首选架构: " + abis[0]);

// 方法二：获取首选 CPU 架构
var primaryAbi = android.os.Build.CPU_ABI;
console.log("首选CPU架构 (CPU_ABI): " + primaryAbi);

// 方法三：获取次要 CPU 架构
var secondaryAbi = android.os.Build.CPU_ABI2;
if (secondaryAbi) {
    console.log("次要CPU架构 (CPU_ABI2): " + secondaryAbi);
}


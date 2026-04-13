import { ocr_zh, screen } from "../src/util";

importPackage(android.os);
importPackage(android.app);
let am = context.getSystemService(context.ACTIVITY_SERVICE);
let lastPSS = 0
function memory() {
  let pid = android.os.Process.myPid();
  let memInfos = am.getProcessMemoryInfo([pid]);
  let str = ""
  if (memInfos && memInfos.length > 0) {
    let memInfo = memInfos[0];
    let pss = memInfo.getTotalPss();
    if(pss == lastPSS) {
      return
    }
    lastPSS = pss
    str = "PSS 内存: " + (pss / 1024).toFixed(2) + " MB"
    // 兼容写法：检查方法是否存在
    if (typeof memInfo.getTotalPrivateDirty === 'function') {
      let privateDirty = memInfo.getTotalPrivateDirty();
      str += "| 私有内存: " + (privateDirty / 1024).toFixed(2) + " MB";
    }
  } else {
    console.log("无法获取进程内存信息");
  }

  // JVM 堆内存
  let runtime = java.lang.Runtime.getRuntime();
  let jvmUsed = (runtime.totalMemory() - runtime.freeMemory()) / 1024 / 1024;
  str += "| JVM 堆内存使用: " + jvmUsed.toFixed(2) + " MB";
  let result = shell("cat /proc/" + pid + "/status | grep VmRSS", true);
  if (result.code === 0) {
    let rssKB = parseInt(result.result.trim().split(/\s+/)[1]);
    str += "| RSS 内存: " + (rssKB / 1024).toFixed(2) + " MB";
  }
  log(str)
}
memory()
const x = setInterval(memory, 5000)

threads.start(() => {
  while (true) {
    let img = screen.forceCapture()
    ocr_zh(img)
    img.recycle()
    sleep(500)
  }
})
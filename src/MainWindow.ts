import { FloatWindow } from "../component/FloatWindow";
import { PrefEnableNumInput } from "../component/PrefEnableNumInput";
import { PrefNumSeekBar } from "../component/PrefNumSeekBar";
import { PrefSpinner } from "../component/PrefSpinner";
import { PrefSwitch } from "../component/PrefSwitch";

export type MainWindowView = {
  viewPager: JsViewPager
  tabHost: JsTabLayout
  模式: JsSpinner & ConfigurableView<PrefSpinner>
  开局闪退: ConfigurableView<PrefSwitch>
  执行次数: ConfigurableView<PrefEnableNumInput>
  选择关卡: ConfigurableView<PrefEnableNumInput>
  退出等级: ConfigurableView<PrefEnableNumInput>
  开始游戏: ConfigurableView<PrefSwitch>
  组队: View
  组队_功能: View
  enable_组队: ConfigurableView<PrefSwitch>
  队长: ConfigurableView<PrefSwitch>
  队友信息: View
  自动邀请: ConfigurableView<PrefSwitch>
  自动接受邀请: ConfigurableView<PrefSwitch>
  队友名称: JsTextView
  获取队友信息: View
  超时退出: ConfigurableView<PrefEnableNumInput>
  开启倍速: ConfigurableView<PrefSwitch>
  启动: View
  最小化: View
  退出: View & { setOnClickListener: (listener: (view: View) => void) => void }
  识别技能: ConfigurableView<PrefSwitch>
  子弹_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  元素子弹_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  温压弹_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  干冰弹_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  电磁穿刺_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  装甲车_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  冰暴发生器_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  旋风加农_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  燃油弹_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  无人机_seekbar: ConfigurableView<PrefNumSeekBar> & JsSeekBar
  重置技能优先级: View
  邮件: ConfigurableView<PrefSwitch> & JsCheckBox
  好友_领取体力: ConfigurableView<PrefSwitch> & JsCheckBox
  好友_一键赠送: ConfigurableView<PrefSwitch> & JsCheckBox
  先锋宝藏_特惠战令: ConfigurableView<PrefSwitch> & JsCheckBox
  先锋宝藏_免费抽: ConfigurableView<PrefSwitch> & JsCheckBox
  碧海凉夏_免费抽: ConfigurableView<PrefSwitch> & JsCheckBox
  作战计划_签到: ConfigurableView<PrefSwitch> & JsCheckBox
  寰球救援_领票: ConfigurableView<PrefSwitch> & JsCheckBox
  商店_超时空军团兵碎片: ConfigurableView<PrefSwitch> & JsCheckBox
  食堂: ConfigurableView<PrefSwitch> & JsCheckBox
  军团_每日一刀: ConfigurableView<PrefSwitch> & JsCheckBox
  军团_异域挑战: ConfigurableView<PrefSwitch> & JsCheckBox
  军团_军团商店: ConfigurableView<PrefSwitch> & JsCheckBox
  闪退19次: ConfigurableView<PrefSwitch> & JsCheckBox
  开始任务: View
  兑换码: View
}
export class MainWindow extends FloatWindow<MainWindowView> {
  // [x: string]: any
  constructor() {
    super('layoutFile:../layout/layout.xml');
    this.windowOutSideDisableFocus(this.window)
    this.findAllInput(this.mView)
  }

  show() {
    this.mView.setVisibility(0)
    this.window.requestFocus()
  }

  hide() {
    this.mView.setVisibility(8)
    this.window.disableFocus()
  }
}


type colorPaths = [X, Y, Color$][]
interface ConfigurableWidget {
  getKey(): string;
  setVisibility(visibility: number): void
  getVisibility(): number
}
type ConfigurableView<T extends ConfigurableWidget> = {
  setVisibility(visibility: number): void;
  getVisibility(): number;
  attr(name: string): string | undefined;
  getParent(): ConfigurableView<T> | null;
  widget: T
  //[x: string]: PrefView | any;
} & View
// 定义可见性常量
const enum ViewVisibility {
  Visible = 0,
  Gone = 8
}
type VisibilityRule = {
  view?: ConfigurableView<ConfigurableWidget> | View// 需要设置显示或隐藏的视图
  targetKey: string // 该视图自身的状态 Key
  shows: string[] // 【OR 逻辑】：列表中只要有一个 Key 为 true并且显示，则满足显示条件
  hides: string[] // 【AND 排斥逻辑】：列表中只要有一个 Key 为 true并且显示，则直接隐藏 (优先级最高)
}
type Teammate = {
  img: Image
  name: string
}
type SkillPoint = {
  x: number
  y: number
  name?:string
  weight?:number
  match?:string
}
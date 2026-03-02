

type PrefView<P> = {
  setVisibility(visibility: number): void;
  getVisibility(): number;
  attr(name: string): string | undefined;
  getParent(): PrefView<P> | null;
  widget: P
  //[x: string]: PrefView | any;
} & View

type VisibilityRule = {
  view?: PrefView<any> // 需要设置显示或隐藏的视图
  targetKey: string // 该视图自身的状态 Key
  show: string[] // 【OR 逻辑】：列表中只要有一个 Key 为 true并且显示，则满足显示条件
  hide: string[] // 【AND 排斥逻辑】：列表中只要有一个 Key 为 true，则直接隐藏 (优先级最高)
}
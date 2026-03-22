import { AbstractConfigurableView } from "./AbstractConfigurableView";

export class PrefNumInput extends AbstractConfigurableView<PrefNumInput, JsEditText & ConfigurableView<PrefNumInput>> {
  protected min?: number;
  protected max?: number
  protected keySuffix: string = "_input"
  private modify = false
  constructor() {
    super();
    this.defineAttr("min",
      (_, __, value) => {
        this.setMin(value)
      },
    )
    this.defineAttr("max",
      (_, __, value) => {
        this.setMax(value)
      },
    )
  }

  render(): string {
    return '<input inputType="number" />';
  }

  
_onFinishInflation(view: JsEditText & android.view.ViewProtoerty): void {
  let _this = this
    view.addTextChangedListener(
      new android.text.TextWatcher({
        beforeTextChanged: (s, start, count, after) => { },
        onTextChanged: (s, start, before, count) => { },
        afterTextChanged: (editable: android.text.Editable) => {
          if (_this.modify || !editable.toString()) {
            return
          }
          _this.modify = true
          let value = editable.toString()
          let intVal = parseInt(value)
          editable.replace(0, value.length, intVal + "")
          intVal = parseInt(editable.toString())
          this.setStorageValue(intVal)
          _this.modify = false
        }
      })
    )

    view.setFilters([new android.text.InputFilter({
      filter(source: string, start: number, end: number, dest: any, dstart: number, dend: number) {
        let newText = dest.toString().substring(0, dstart) + source + dest.toString().substring(dend);
        if (newText == "") {
          return ""
        }
        let value = parseInt(newText)
        if (_this.min && value < _this.min) {
          return ""
        }
        if (_this.max && value > _this.max) {
          return ""
        }
        return source
      }
    })]);
    view.setOnFocusChangeListener(new android.view.View.OnFocusChangeListener({
      onFocusChange(_: typeof android.view.View, hasFocus: boolean) {
        if (!hasFocus) {
          if (view.getText().toString() == "" && _this.min) {
            view.setText(_this.min + "")
          }
        }
      }
    }))
}
  loadPrefValue(): void {
    let editText = this.view as unknown as JsEditText
    let value = this.getStorageValue()
    value != null && editText.setText(value + "")
  }

  setMin(min: number) {
    this.min = min
  }

  setMax(max: number) {
    this.max = max
  }
}
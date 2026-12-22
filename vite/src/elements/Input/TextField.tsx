import {ChangeEvent, ReactElement, useCallback} from "react";
import {SimpleState, UseAppStateType} from "@/types/default.ts";
import {useEditingInput} from "@/state/hooks/useEditingInput.ts";
import {shadowUseAppState} from "@/state/useAppState.ts";

export interface TextFieldProps<T = HTMLInputElement> extends React.DetailedHTMLProps<React.InputHTMLAttributes<T>, T> {
  id?: string;
  label?: string
  labelAsPlaceholder?: boolean;
  state: UseAppStateType<string> | SimpleState<string>;
  info?: ReactElement
  withoutBorder?: boolean;
  displayChanger?:(value:string)=>string;
}

function TextField(props: TextFieldProps) {

  const {id = "", label = "", state, labelAsPlaceholder, info, withoutBorder, displayChanger,...inputProps} = props;
  const [value, setValue] = state;

  const {
    onChange,
    onInputFocus,
    onInputLeave,
    formatValue,
    editValueState
  } = useEditingInput({
    state: shadowUseAppState({
      state: value,
      setState: (value) => setValue(value)
    }),
  })

  let [editValue] = editValueState;
  let infoText= info;
  if(!infoText && editValue.length>0) infoText = <>Enter</>;

  const saveValue = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }, [onChange]);

  let displayValue = formatValue(""+value);
  if(displayChanger) displayValue = displayChanger(displayValue);

  return (
    <div className={"input-field-container input-field-container-text" + (withoutBorder ? " without-border" : "")}>
      {!labelAsPlaceholder && label && <label htmlFor={label}>{label}</label>}
      <input
        id={id ? id : label}
        name={id ? id : label}
        type={"text"}
        onChange={saveValue}
        value={displayValue}
        autoComplete={"off"}
        placeholder={labelAsPlaceholder ? label : inputProps.placeholder}
        onFocus={onInputFocus}
        onBlur={onInputLeave}
        onKeyDown={(keyEv) => {
          if (keyEv.key === "Enter") onInputLeave();
          onInputFocus();
        }}
        {...inputProps}
      />
      <span className={"info-text" + (!!infoText ? " visible" : "")}>{infoText}</span>
    </div>
  )
}

export default TextField

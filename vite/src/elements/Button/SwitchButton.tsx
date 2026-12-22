import {SimpleState, UseAppStateType} from "@/types/default.ts";

interface SwitchButtonProps {
  state: UseAppStateType<boolean> | SimpleState<boolean>;
  onLabel?: string;
  offLabel?: string;
  label?: string;
}

function SwitchButton(props: SwitchButtonProps) {
  const {state, onLabel = "On", offLabel = "Off", label} = props;
  const [value, setValue] = state;
  return <>
    {label && <label htmlFor={label}>{label}</label>}
    <button
      id={label} name={label}
      className={`switch-button ${value ? "on primary" : "off secondary"}`}
      onClick={() => {
        setValue(!value);
      }}
    >
      <span className={"hidden-label"}>{onLabel}{offLabel}</span>
      <span className={"on-label"}>{onLabel}</span>
      <span className={"off-label"}>{offLabel}</span>
      <span className={"switch-label-active-background"}/>
    </button>
  </>
}

export default SwitchButton;

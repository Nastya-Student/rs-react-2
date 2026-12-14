import type { Units } from '../types';

export type RadioButtonProps = {
  onUnitChange: (unit: Units) => void;
  value: Units;
  unit: Units;
};

export function RadioButton(props: RadioButtonProps) {
  return (
    <div className="input-wrapper">
      <input
        type="radio"
        id={props.value + 'input'}
        name="units"
        value={props.value}
        checked={props.value === props.unit}
        onChange={() => props.onUnitChange(props.value)}
      ></input>
      <label htmlFor={props.value + 'input'}>{props.value}</label>
    </div>
  );
}

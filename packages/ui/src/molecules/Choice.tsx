import styles from './Choice.module.css';

type Option<Value> = {
  value: Value;
  name: string;
  show: string;
};

type ChoiceProps<Value> = {
  label: string;
  options: Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

export function Choice<Value extends string>({
  label,
  options,
  value,
  onChange,
}: ChoiceProps<Value>) {
  return (
    <div
      className={styles.choice}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={label}
            aria-label={option.name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          <span>{option.show}</span>
        </label>
      ))}
    </div>
  );
}

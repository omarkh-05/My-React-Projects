//import "./Register.css";

const NumberInput = ({
  value,
  onChange,
  name,
  placeholder,
  icon,
  required = false,
  disabled = false,
  className = "",
  min,
  max,
  step,
  integerOnly = false,
  ...rest
}) => {
  const handleChange = (event) => {
    const nextValue = event.target.value;

    if (integerOnly) {
      if (nextValue === "" || /^\d*$/.test(nextValue)) {
        onChange?.(event);
      }
      return;
    }

    onChange?.(event);
  };

  return (
    <div className="input-wrapper">
      <input
        type="text"
        inputMode="numeric"
        value={value ?? ""}
        onChange={handleChange}
        name={name}
        placeholder={placeholder}
        className={`input-field ${className}`.trim()}
        required={required}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        {...rest}
      />
      <i className="material-symbols-rounded">{icon}</i>
    </div>
  );
};

export default NumberInput;

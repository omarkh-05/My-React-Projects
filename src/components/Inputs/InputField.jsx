//import "./Register.css";

const InputField = ({
  type = "text",
  value,
  onChange,
  name,
  placeholder,
  icon,
  required = false,
  disabled = false,
  className = "",
  ...rest
}) => {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        value={value ?? ""}
        onChange={onChange}
        name={name}
        placeholder={placeholder}
        className={`input-field ${className}`.trim()}
        required={required}
        disabled={disabled}
        {...rest}
      />
      <i className="material-symbols-rounded">{icon}</i>
    </div>
  );
};

export default InputField;

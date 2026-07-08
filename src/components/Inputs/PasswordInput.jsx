import { useEffect, useMemo, useState } from "react";
//import "./Register.css";

const PasswordInput = ({
  value,
  onChange,
  name,
  placeholder,
  icon = "lock",
  required = false,
  disabled = false,
  className = "",
  minLength,
  maxLength,
  requireUppercase = false,
  requireLowercase = false,
  requireNumber = false,
  requireSpecialCharacter = false,
  validationMessages = {},
  showStrengthIndicator = false,
  onValidationChange,
  ...rest
}) => {
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  const validationResult = useMemo(() => {
    const currentValue = value ?? "";
    const issues = [];

    if (minLength && currentValue.length < minLength) {
      issues.push(
        validationMessages.minLength ||
          `Password must be at least ${minLength} characters.`,
      );
    }

    if (maxLength && currentValue.length > maxLength) {
      issues.push(
        validationMessages.maxLength ||
          `Password must not exceed ${maxLength} characters.`,
      );
    }

    if (requireUppercase && !/[A-Z]/.test(currentValue)) {
      issues.push(
        validationMessages.uppercase ||
          "Password must include an uppercase letter.",
      );
    }

    if (requireLowercase && !/[a-z]/.test(currentValue)) {
      issues.push(
        validationMessages.lowercase ||
          "Password must include a lowercase letter.",
      );
    }

    if (requireNumber && !/\d/.test(currentValue)) {
      issues.push(
        validationMessages.number || "Password must include a number.",
      );
    }

    if (requireSpecialCharacter && !/[^A-Za-z0-9]/.test(currentValue)) {
      issues.push(
        validationMessages.specialCharacter ||
          "Password must include a special character.",
      );
    }

    let strengthScore = 0;
    if (currentValue.length >= 8) strengthScore += 1;
    if (/[A-Z]/.test(currentValue)) strengthScore += 1;
    if (/[a-z]/.test(currentValue)) strengthScore += 1;
    if (/\d/.test(currentValue)) strengthScore += 1;
    if (/[^A-Za-z0-9]/.test(currentValue)) strengthScore += 1;

    let strengthText = "Very weak";
    if (strengthScore >= 4) strengthText = "Strong";
    else if (strengthScore >= 3) strengthText = "Good";
    else if (strengthScore >= 2) strengthText = "Fair";
    else if (strengthScore >= 1) strengthText = "Weak";

    return {
      isValid: issues.length === 0,
      issues,
      strengthScore,
      strengthText,
    };
  }, [
    value,
    minLength,
    maxLength,
    requireUppercase,
    requireLowercase,
    requireNumber,
    requireSpecialCharacter,
    validationMessages,
  ]);

  useEffect(() => {
    if (onValidationChange) {
      onValidationChange(validationResult);
    }
  }, [onValidationChange, validationResult]);

  return (
    <>
      <div className="input-wrapper">
        <input
          type={isPasswordShown ? "text" : "password"}
          value={value ?? ""}
          onChange={onChange}
          name={name}
          placeholder={placeholder}
          className={`input-field ${className}`.trim()}
          required={required}
          disabled={disabled}
          minLength={minLength}
          maxLength={maxLength}
          {...rest}
        />
        <i className="material-symbols-rounded">{icon}</i>
        <i
          onClick={() => {
            if (!disabled) {
              setIsPasswordShown((prevState) => !prevState);
            }
          }}
          className="material-symbols-rounded eye-icon"
        >
          {isPasswordShown ? "visibility" : "visibility_off"}
        </i>
      </div>
      {showStrengthIndicator && (
        <div style={{ marginTop: "-0.75rem", marginBottom: "1rem" }}>
          <div
            style={{
              height: "4px",
              width: "100%",
              borderRadius: "999px",
              overflow: "hidden",
              background: "#ede7ff",
              marginBottom: "0.25rem",
            }}
          >
            <div
              style={{
                width: `${(validationResult.strengthScore / 5) * 100}%`,
                height: "100%",
                background:
                  validationResult.strengthScore >= 4 ? "#2ecc71" : "#5f41e4",
              }}
            />
          </div>
          <span style={{ color: "#917de8", fontSize: "0.85rem" }}>
            {validationResult.strengthText}
          </span>
        </div>
      )}
    </>
  );
};

export default PasswordInput;

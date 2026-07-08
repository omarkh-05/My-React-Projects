import { useState } from "react";
import "./Register.css";
import InputField from "../Inputs/InputField";
import PasswordInput from "../Inputs/PasswordInput";
import NumberInput from "../Inputs/NumberInput";

export default function Signup({ formData, handleChange }) {
  const [localFormData, setLocalFormData] = useState({
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const currentFormData = formData ?? localFormData;
  const changeHandler =
    handleChange ??
    ((event) => {
      const { name, value } = event.target;
      setLocalFormData((prevState) => ({ ...prevState, [name]: value }));
    });

  return (
    <>
      <InputField
        type="text"
        name="username"
        value={currentFormData.username ?? ""}
        onChange={changeHandler}
        placeholder="Username"
        icon="Person"
      />
      <InputField
        type="email"
        name="email"
        value={currentFormData.email ?? ""}
        onChange={changeHandler}
        placeholder="Email"
        icon="mail"
      />
      <NumberInput
        name="phoneNumber"
        value={currentFormData.phoneNumber ?? ""}
        onChange={changeHandler}
        placeholder="PhoneNumber"
        icon="call"
        integerOnly
      />
      <PasswordInput
        name="password"
        value={currentFormData.password ?? ""}
        onChange={changeHandler}
        placeholder="Password"
        icon="lock"
      />
      <PasswordInput
        name="confirmPassword"
        value={currentFormData.confirmPassword ?? ""}
        onChange={changeHandler}
        placeholder="Confirm Password"
        icon="lock"
      />
    </>
  );
}

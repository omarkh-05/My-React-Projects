import { useState } from "react";
import "./Register.css";
import InputField from "../Inputs/InputField";
import PasswordInput from "../Inputs/PasswordInput";

export default function Signin({ formData, handleChange }) {
  const [localFormData, setLocalFormData] = useState({
    username: "",
    password: "",
  });

  //معناه let currentFormData; if (formData !== null && formData !== undefined) {currentFormData = formData;} else{currentFormData = localFormData;} <SigninComp formData={formData} handleChange={handleChange} /> اذا استدعيناها من الاب ونحن هون مستدعينها formData يعني حيستخدم ال
  // <SigninComp /> حيستخدم الباقي الحالة الثانية اذا ما بعتنا اشي زي هيك
  const currentFormData = formData ?? localFormData;
  const changeHandler =
    handleChange ??
    ((event) => {
      // هاي معناها const name = event.target.name ونفس الاشي للفاليو فلما يروح على الانبوت بوخد الاسم والفاليو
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
        required={true}
        icon="Person"
      />
      <PasswordInput
        name="password"
        value={currentFormData.password ?? ""}
        onChange={changeHandler}
        placeholder="Password"
        required={true}
        icon="lock"
      />
    </>
  );
}

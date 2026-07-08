import { useState,useContext } from "react";
import { UserContext } from "../../contexts/UserContext";
import PopupComponent from "./PopupComponent";
import NumberInputComponent from "./MyNumberInput";
import { NumberInputContext } from "../../contexts/NumberInputContext";
import "./InfoForm.css";

export default function InfoFormComponent() {

  const userContextData = useContext(UserContext);

  const [formInputs, setFormInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    salary: "",
    isEmp: false,
  });
  const [showPopup, setShowPopup] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const hasEmptyField = Object.values(formInputs).some((v) => v === "");

  const HandleNameInput = (e) => {
    setFormInputs({ ...formInputs, name: e.target.value });
  };

  const HandlePhoneNumberInput = (e) => {
    setFormInputs({ ...formInputs, phoneNumber: e });
  };

  const HandleAgeInput = (e) => {
    setFormInputs({ ...formInputs, age: e });
  };

  const HandleIsEmpInput = (e) => {
    setFormInputs({ ...formInputs, isEmp: e.target.checked });
  };

  const HandleSalaryInput = (e) => {
    setFormInputs({ ...formInputs, salary: e.target.value });
  };

  const HandleSubmitAction = () => {
    setErrorMessage(null);
    const { age, phoneNumber } = formInputs;
    if (age < 18 || age > 60) setErrorMessage("Age Is Not Allowed");
    else if (phoneNumber.length !== 10)
      setErrorMessage("Phone Number Format Is Incorrect");
    setShowPopup(true);
  };
  return (
    <>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(formInputs);
        }}
      >
        <h2>Welcome, {userContextData.name}</h2>
        <label htmlFor="Name">Name:</label>
        <input
          id="Name"
          type="text"
          value={formInputs.name}
          onChange={HandleNameInput}
        />

        <NumberInputContext.Provider
          value={{
            label: "Phone Number:",
            value: formInputs.phoneNumber,
            onChange: HandlePhoneNumberInput,
          }}
        >
          <NumberInputComponent />
        </NumberInputContext.Provider>

        <NumberInputContext.Provider
          value={{
            label: "Age:",
            value: formInputs.age,
            onChange: HandleAgeInput,
          }}
        >
          <NumberInputComponent />
        </NumberInputContext.Provider>

        <label htmlFor="isEmp">Are you an employee:</label>
        <input
          id="isEmp"
          type="checkbox"
          checked={formInputs.isEmp}
          onChange={HandleIsEmpInput}
        />

        <label htmlFor="Salary">Salary:</label>
        <select
          id="Salary"
          value={formInputs.salary}
          onChange={HandleSalaryInput}
        >
          <option value="">Select</option>
          <option value="Less than 500$">Less than 500$</option>
          <option value="Equal to 500$">Equal to 500$</option>
          <option value="More than 500$">More than 500$</option>
        </select>
        <br />
        <button
          type="submit"
          disabled={hasEmptyField}
          className={hasEmptyField ? "disabled-btn" : ""}
          onClick={HandleSubmitAction}
        >
          Submit
        </button>
      </form>

      <PopupComponent
        visibility={showPopup}
        message={errorMessage}
        onClose={() => setShowPopup(false)}
      />
    </>
  );
}

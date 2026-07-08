import { useContext } from "react";
import { NumberInputContext } from "../../contexts/NumberInputContext";
import { UserContext } from "../../contexts/UserContext";

export default function MyNumberInput() {

    const numberInputContext = useContext(NumberInputContext);
    const userContextData = useContext(UserContext);

  const NumberOnly = (e) => {
    const numbersOnly = e.target.value.replace(/\D/g, "");
    numberInputContext.onChange(numbersOnly);
  };
  return (
    <>
      <label>{userContextData.name} {numberInputContext.label}</label>
      <input type="text" value={numberInputContext.value} onChange={NumberOnly} />
    </>
  );
}

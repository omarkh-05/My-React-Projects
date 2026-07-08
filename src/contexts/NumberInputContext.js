import { createContext } from "react";

export let NumberInputContext = createContext({
  label: "",
  value: null,
  onChange: null,
});

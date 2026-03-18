import { useContext } from "react";
import { createContext } from "react";

export const BioContext = createContext();

export const BioProvider = ({ children }) => {
  const myName = "Ritik";
  const myAge = 22;
  return (
    <BioContext.Provider value={{ myAge, myName }}>
      {children}
    </BioContext.Provider>
  );
};

// Custom Hook

export const useBioContex = () => {
  const context = useContext(BioContext);
  if (context === undefined) {
    throw new Error("Function are wraped in BioContext");
  }
  return context;
};

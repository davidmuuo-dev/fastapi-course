import { createContext, useContext, useState } from "react";

const SuccessContext = createContext();

export function SuccessMessageProvider({ children }) {
  const [openMessageModal, setOpenMessageModal] = useState(false);
   const [state, setState] = useState("error");
  const [stateMessage, setStateMessage] = useState("");

  return (
    <SuccessContext.Provider
      value={{
        openMessageModal,
        setOpenMessageModal,state, setState,stateMessage, setStateMessage
      }}
    >
      {children}
    </SuccessContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSuccessContext() {
  return useContext(SuccessContext);
}

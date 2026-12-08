import { useSuccessContext } from "./SuccessMessageContext";

export function showSuccessMessage(message, type) {
  const { setState, setStateMessage, setOpenMessageModal } = useSuccessContext;
  setStateMessage(message);
  setState(type);
  setOpenMessageModal(true);
}

import { useNavigate } from "react-router";
import mainApi from "../APIs.jsx";
import { useCurrentUser } from "../UserContext.jsx";
import { MdOutlineCancel } from "react-icons/md";
import Button from "./Button.jsx";
export default function RequestMessage({
  state,
  stateMessage,
  openMessageModal,
  setOpenMessageModal,
  deleteModal,
}) {
  const { currentUser } = useCurrentUser();
  const navigate = useNavigate();
  const handleCloseModal = () => {
    setOpenMessageModal(false);
    //window.location.reload()
  };

  const handleDeleteUser = async () => {
    try {
      await mainApi.delete(`/users/${currentUser.id}`);
      setOpenMessageModal(false);
      navigate("/");
      window.location.reload()
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      {openMessageModal && (
        <dialog
          open
          className=" w-[75%] md:max-w-150 m-auto rounded-sm   mt-0.4 z-999 bg-gray-200 backdrop-blur-lg absolute  left-0 top-0"
        >
          <div
            className={
              state === "error"
                ? "text-lg w-full bg-red-200 border-b-2 border-red-600 rounded-y-sm flex justify-between items-center p-1 "
                : "text-xs w-full bg-green-100 border-b-2 border-green-600 rounded-sm  flex justify-between p-1 items-center"
            }
          >
            <p className="md:text-2xl text-lg font-bold font-sans text-gray-900">{state === "error" ? "Error Message" : "Success Message"}</p>
            <Button
              onClick={handleCloseModal}
              className="px-5 py-1 flex justify-center items-center text-gray-7 bg-gray-500 font-bold"
            >
              <MdOutlineCancel className="md:text-2xl text-lg text-gray-100 m-auto"/>
            </Button>
          </div>
          <p className="md:text-2xl text-lg font-medium md:pt-5 pt-2  md:pb-3 font-sans text-gray-900">
            {stateMessage}
          </p>
          <div className="w-full flex justify-between p-2">
            {" "}
            {deleteModal && (
              <Button
                onClick={handleDeleteUser}
                className="px-5 bg-red-200 text-red-900 py-1 mt-300 font-bold  "
              >
                Delete
              </Button>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}

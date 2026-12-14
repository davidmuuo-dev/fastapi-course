import mainApi from "../APIs.jsx";
import Button from "./Button.jsx";
import { getError } from "./utils/getError.js";
import { MdOutlineCancel } from "react-icons/md";
export default function DeleteModal({
  openDeleteModal,
  setOpenDeleteModal,
  post,
  setStateMessage,
  setOpenMessageModal,
  setState,
}) {
  const handleCloseModal = () => {
    setOpenDeleteModal(false);
  };
  const handleDelete = async () => {
    try {
      // eslint-disable-next-line no-unused-vars
      const response = await mainApi.delete(`/posts/${post.id}`);
      setStateMessage(`Post Deleted Succesfully`);
      setState("success");
      setOpenDeleteModal(false);
      setOpenMessageModal(true);
      window.location = "/";
    } catch (error) {
      const errorMessage = getError(error);

      setState("error");
      setStateMessage(errorMessage);
      setOpenDeleteModal(false);
      setOpenMessageModal(true);
    }
  };
  return (
    <>
      {openDeleteModal && (
        <dialog
          open
          className=" w-[75%] md:max-w-150 m-auto rounded-sm border border-red-500  mt-0.4 z-999 bg-gray-200 backdrop-blur-lg absolute left-0 top-0"
        >
          <div className="text-lg w-full bg-red-200 border-b-2 border-red-600 rounded-y-sm flex justify-between p-1.5 ">
            <p>Delete Post</p>
            <Button
              onClick={handleCloseModal}
              className="px-5 py-1 flex justify-center items-center text-gray-7 font-bold bg-gray-400 "
            >
              <MdOutlineCancel className="md:text-2xl text-lg m-auto text-gray-100" />
            </Button>
          </div>
          <p className="text-xl font-medium font-sans text-gray-900">
            Are you sure you want to delete this post? This action cannot be
            undone.
          </p>
          <div className="w-full flex justify-end">
            {" "}
            <Button
              onClick={handleDelete}
              className="px-5 py-1 text-red-500 bg-red-200 font-bold mt-3 "
            >
              Delete
            </Button>
          </div>
        </dialog>
      )}
    </>
  );
}

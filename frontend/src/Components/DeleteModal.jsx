import mainApi from "../APIs.jsx";
import Button from "./Button.jsx";
import { getError } from "./utils/getError.js";
import { MdOutlineCancel } from "react-icons/md";
import {
  AlertDialog,
  AlertDialogMedia,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog.jsx";
import { Trash2Icon } from "lucide-react";
import { useNavigate } from "react-router";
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
  const navigate = useNavigate()
  const handleDelete = async () => {
    try {
      // eslint-disable-next-line no-unused-vars
      const response = await mainApi.delete(`/posts/${post.id}`);
      setStateMessage(`Post Deleted Succesfully`);
      setState("success");
      setOpenDeleteModal(false);
      setOpenMessageModal(true);
      navigate('/posts')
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
        <AlertDialog open>
          <AlertDialogContent>
            <AlertDialogHeader>Delete Post</AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
              <Trash2Icon />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete Post?</AlertDialogTitle>
            <AlertDialogDescription>
              {" "}
              Are you sure you want to delete this post? This action cannot be
              undone.
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel variant="outline">
                <Button onClick={handleCloseModal}>
                  <MdOutlineCancel />
                </Button>
              </AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                {" "}
                <Button
                  onClick={handleDelete}
                  className="px-5 py-1 text-red-500 bg-red-200 font-bold mt-3 "
                >
                  Delete
                </Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </>
  );
}

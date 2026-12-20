import { useNavigate } from "react-router";
import mainApi from "../APIs.jsx";
import { useCurrentUser } from "../UserContext.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert.jsx";
import { CircleX } from "lucide-react";


export default function RequestMessage({
  state,
  stateMessage,
  openMessageModal,
  setOpenMessageModal,
  deleteModal,extramsg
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
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      {openMessageModal && (
        <Alert variant={state} className='max-w-lg relative m-auto'>
          <AlertTitle>{stateMessage}</AlertTitle>
          <AlertDescription>{extramsg}
          </AlertDescription>
          <Button
            onClick={handleCloseModal} variant="icon" className='absolute top-0 right-0'>
            <CircleX  />
          </Button>

          <div className="w-full flex justify-between p-2">
            {deleteModal && (
              <Button
                onClick={handleDeleteUser}
                className="px-5 bg-red-200 text-red-900 py-1 mt-300 font-bold  "
              >
                Delete
              </Button>
            )}
          </div>
        </Alert>
      )}
    </>
  );
}


import { getApiErrorMessage } from "./utils/getApiErrorMessage";
import useNotification from "./hooks/useNotification";
export default function Test() {
  const { notify } = useNotification();
  const msg = 
    getApiErrorMessage({
      response: {
        data: {
          detail: "Email already exists",
        },
      },
    })
  

  return (
    <div className="text-gray-50">
      <button className="bg-sky-500 p-2 mt-2 ml-1 rounded-lg" onClick={() => notify.error({msg})}>
        Test notification
      </button>
    </div>
  );
}

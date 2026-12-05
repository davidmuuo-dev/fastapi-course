import { useEffect, useState } from "react";
import { useCurrentUser } from "../UserContext";
import Button from "./Button";
import { useNavigate } from "react-router";
import mainApi from "../APIs";
export default function UserAccount({
  setOpenMessageModal,
  setState,
  setStateMessage,
  setDeleteModal,
  setMessageStatus,
  setStatusText,
}) {
  const handleDelete = () => {
    setOpenMessageModal(true);
    setState("error");
    setMessageStatus("");
    setStatusText("");
    setStateMessage(
      "Are you sure you want to delete your account? This action cannot be undone and you will loose all you posts.",
    );
    setDeleteModal(true);
  };
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const { fetchUser, currentUser, logout } = useCurrentUser();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleUpload = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await mainApi.patch(
        `/users/${currentUser.id}/picture`,
        formData,
      );
      if (response.status === 401) {
        navigate("/login");
      }
      if (response.status == 403) {
        console.log("You are not authorized to edit this profile picture.");
      }
      setPreview(response.data.image_path);
      setFile(null);
      setStateMessage(`Profile picture uploaded successfully in Succesfully`);
      setMessageStatus(response.status);
      setStatusText(response.statusText);
      setOpenMessageModal(true);
      setState("success");
    } catch (error) {
      console.log(error);
    }
  };
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Optional: delete the previous preview from memory if they pick a new image
    if (preview) URL.revokeObjectURL(preview);

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());

    try {
      const response = mainApi.patch(`/users/${currentUser.id}`, userData);
      if (response.status == 401 | response.status == 403){
        navigate("/login")
      }
      fetchUser();
    } catch (error) {
      console.log(error.response?.data);
    }


  };

  const handleDeletePicture = async () => {
    try {
      const response = mainApi.delete(`/users/${currentUser.id}/picture`)
      fetchUser()
      
      console.log(response)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
      {!currentUser ? (
        <div className="my-7 p-2 text-xl w-fit m-auto text-white font-semibold bg-slate-500/40 rounded-xl">
          <div>
            <p className="my-4">Register or login to continue.</p>
            <div className="flex justify-between">
              <Button
                onClick={() => navigate("/login")}
                className="ml-2 text-lg font-normal bg-sky-500 py-1 px-2 mt-3 "
              >
                Login
              </Button>
              <Button
                onClick={() => navigate("/")}
                className="ml-2 text-lg font-normal bg-sky-500 py-1 px-2 mt-3 "
              >
                Home
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="my-2 mx-5 w-screen min-h-screen md:max-w-250">
          {/*User info */}
          <div className="my-7 p-3">
            <p className="text-2xl my-3 font-semibold text-white ">
              Account Settings.
            </p>
            <div className="flex items-center gap-2 text-white mt-2">
              <img
                src={`http://localhost:8000${currentUser?.image_path}`}
                alt="User Profile"
                className="size-20 rounded-full"
              />
              <div>
                <p className="text-xl">{currentUser?.username ?? ""}</p>
                <p className="text-gray-500">{currentUser?.email ?? ""}</p>
              </div>
            </div>
          </div>

          {/*Update profile */}
          <form
            className="my-7 p-5 bg-slate-500/40 rounded-2xl "
            onSubmit={handleUpdateUser}
          >
            <p className="text-2xl font-semibold text-white">Update Profile</p>
            <div className="flex flex-col gap-3 mt-2 w-full md:max-w-[90%] text-white ml-3">
              <label htmlFor="username" className="text-lg my-2 font-medium">
                Username
              </label>
              <input
                type="text"
                defaultValue={currentUser?.username ?? ""}
                name="username"
                className="bg-gray-700 p-2 outline-0 rounded-xl my-2 "
              />
            </div>
            <div className="flex flex-col w-full md:max-w-[90%] text-white ml-3">
              <label htmlFor="username" className="text-lg font-medium my-2">
                Email
              </label>
              <input
                type="text"
                defaultValue={currentUser?.email ?? ""}
                name="email"
                className="bg-gray-700 p-2 outline-0 rounded-xl my-2"
              />
            </div>
            <Button className="px-4 py-2 ml-3 mt-4 bg-sky-500">Update</Button>
          </form>

          {/*Upload  profile picture */}
          <form
            onSubmit={handleUpload}
            className="my-7 p-5 bg-slate-500/40 rounded-2xl"
          >
            <p className="text-2xl font-semibold text-white my-2">
              Profile Picture
            </p>
            <div
              className={
                preview
                  ? "size-50 rounded-full m-2  object-cover"
                  : "size-50 rounded-full m-2 hidden object-cover"
              }
            >
              <img src={preview} alt="img" className="size-full rounded-full" />
            </div>
            <input
              type="file"
              name="profile-pic"
              accept="image/*"
              onChange={handleFileChange}
              className="ml-3 block w-[70%] text-sm text-slate-50 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer bg-gray-700 rounded-md"
            />

            <div className="flex gap-5">
              <Button className="px-4 py-2 ml-3 mt-4 bg-sky-500" type="submit">
                Upload
              </Button>
              <Button
                className="px-4 py-2 ml-3 mt-4 bg-sky-200 border-2 text-gray-800"
                type="button"
                onClick={handleDeletePicture}
              >
                Delete Picture
              </Button>
            </div>
          </form>

          {/*Change password */}
          <form className="my-7 p-5 bg-slate-500/40 rounded-2xl ">
            <p className="text-2xl font-semibold text-white my-2">
              Change Password
            </p>

            <div className="flex flex-col w-full md:max-w-[90%] text-white ml-3">
              <label htmlFor="username" className=" my-2 text-lg font-medium">
                Current password
              </label>
              <input
                type="text"
                className="bg-gray-700 my-2 p-2 outline-0 rounded-xl"
              />
            </div>
            <div className="flex flex-col w-full md:max-w-[90%] text-white ml-3">
              <label htmlFor="username" className="text-lg font-medium my-2">
                New Password
              </label>
              <input
                type="text"
                name="email"
                className="bg-gray-700 p-2 outline-0 rounded-xl my-2"
              />
            </div>
            <div className="flex flex-col w-full md:max-w-[90%] text-white ml-3">
              <label htmlFor="username" className="text-lg my-2 font-medium">
                Confirm Password
              </label>
              <input
                type="text"
                name="email"
                className="bg-gray-700 p-2 my-2 outline-0 rounded-xl"
              />
            </div>
            <Button className="px-4 py-2 ml-3 mt-4 bg-sky-500">Change</Button>
          </form>

          {/*Logout*/}
          <div className="p-5 bg-slate-500/40 rounded-2xl ">
            <Button
              onClick={() => logout()}
              className="px-6 py-3 ml-3 mt-4 mb-2 bg-white text-gray-950"
            >
              Logout
            </Button>
          </div>

          {/*Delete account*/}
          <div className="my-7 p-5 bg-slate-500/40 rounded-2xl ">
            <p className="text-2xl font-semibold text-red-500">Danger Zone.</p>
            <Button
              onClick={handleDelete}
              className="px-6 py-3 ml-3 mt-4 mb-2 bg-red-100 border border-red-500 text-xl text-red-950"
            >
              Delete Account
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { useCurrentUser } from "../UserContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
import { useSuccessContext } from "./utils/SuccessMessageContext";
import {
  Card,
  CardHeader,
  CardDescription,
  CardContent,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
export default function UserAccount({ setDeleteModal }) {
  const { setState, setOpenMessageModal, setStateMessage } =
    useSuccessContext();
  const handleDelete = () => {
    setOpenMessageModal(true);
    setState("error");
    setStateMessage(
      "Are you sure you want to delete your account? This action cannot be undone and you will loose all you posts.",
    );
    setDeleteModal(true);
  };
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const { fetchUser, currentUser} = useCurrentUser();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const changePasswordForm = useRef(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const submitBtn = useRef();
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleUpload = async (e) => {
    e.preventDefault(); // <-- THIS prevents the page reload
    e.stopPropagation();
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      console.log("starting");
      const response = await mainApi.patch(
        `/users/${currentUser.id}/picture`,
        formData,
      );
      console.log(response);
      if (response.status === 401) {
        navigate("/login");
      }
      if (response.status == 403) {
        console.log("You are not authorized to edit this profile picture.");
      }
      setPreview(response.data.image_path);
      setFile(null);
      setStateMessage(`Profile picture uploaded successfully in Succesfully`);
      setOpenMessageModal(true);
      setState("success");
    } catch (error) {
      const errorMessage = getError(error);
      setStateMessage(errorMessage);
      setState("error");
      setOpenMessageModal(true);
      console.log(errorMessage);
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
      if ((response.status == 401) | (response.status == 403)) {
        navigate("/login");
      }
      fetchUser();
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleDeletePicture = async () => {
    try {
      const response = await mainApi.delete(`/users/${currentUser.id}/picture`);
      fetchUser();
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
    }
    if (newPassword != confirmPassword) {
      console.log("New password does not match.");
    } else {
      submitBtn.current.disabled = true;
      submitBtn.current.textContent = "Changing Password...";
    }
    try {
      const response = await mainApi.patch("/users/me/password", {
        current_password: currentPassword,
        new_password: newPassword,
      });
      if (response.status === 401) {
        navigate("/login");
        return;
      }
      setConfirmPassword("");
      setCurrentPassword("");
      setNewPassword("");
      console.log(response);
      navigate("/login");
    } catch (error) {
      const errorMessage = getError(error);
      setStateMessage(errorMessage);
      setState("error");
      setOpenMessageModal(true);
    } finally {
      submitBtn.current.disabled = false;
      submitBtn.current.textContent = "Change Password";
    }
  };

  return (
    <>
      {!currentUser ? (
        <div className="size-full flex justify-center items-center mt-5">
          {" "}
          <Card className="max-w-lg">
            <CardHeader>Register or login to continue.</CardHeader>
            <CardDescription>
              You ned to login or register an account in order to access this
              page.
            </CardDescription>
            <CardContent className="flex justify-end gap-5">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                type="button"
                variant="default"
                onClick={() => navigate("/")}
              >
                Home
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="my-2 mx-5 w-screen min-h-screen flex flex-col gap-5 md:max-w-250">
          {/*User info */}
          <Card className="max-w-lg">
            <p className="text-2xl font-semibold">Account Settings.</p>
            <CardContent>
              <div className="flex items-center gap-2">
                <img
                  src={currentUser?.image_path}
                  alt="User Profile"
                  className="size-20 rounded-full"
                />
                <div>
                  <p className="text-xl">{currentUser?.username ?? ""}</p>
                  <p className="text-muted-foreground">
                    {currentUser?.email ?? ""}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/*Update profile */}
          <Card className="max-w-lg">
            <CardHeader>
              <CardTitle>Update Profile</CardTitle>
              <CardDescription>
                You can change your details here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateUser}>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="username">Username</Label>
                    <Input
                      type="text"
                      defaultValue={currentUser?.username ?? ""}
                      name="username"
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      type="text"
                      defaultValue={currentUser?.email ?? ""}
                      name="email"
                    />
                  </Field>
                  <Button>Update</Button>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>

          {/*Upload  profile picture */}
          <Card className="max-w-lg">
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
              <CardDescription>
                Upload or delete your profile picture here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload}>
                <div
                  className={
                    preview
                      ? "size-50 rounded-full m-2  object-cover"
                      : "size-50 rounded-full m-2 hidden object-cover"
                  }
                >
                  <img
                    src={preview}
                    alt="img"
                    className="size-full rounded-full"
                  />
                </div>
                <FieldGroup>
                  <Field>
                    <Input
                      type="file"
                      name="profile-pic"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </Field>
                  <Field>
                    <div className="flex gap-5">
                      <Button variant="default" type="submit">
                        Upload
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDeletePicture}
                      >
                        Delete Picture
                      </Button>
                    </div>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>

          {/*Change password */}
          <Card className="max-w-lg">
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>
                Here's where you can change you password.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={changePasswordForm} onSubmit={handleChangePassword}>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="username">Current password</Label>
                    <div className="relative">
                      <Input
                        type={showCurrentPassword ? "text" : "password"}
                        name="current_password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        minLength={8}
                      />
                      <Button
                        onClick={() => setShowCurrentPassword((prev) => !prev)}
                        className="absolute right-0 top-0"
                        variant="icon"
                      >
                        {showCurrentPassword ? <EyeOff /> : <Eye />}
                      </Button>
                    </div>
                  </Field>
                  <Field>
                    <Label htmlFor="username">New Password</Label>
                    <div className="relative">
                      {" "}
                      <Input
                        type={showNewPassword ? "text" : "password"}
                        name="new_password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        minLength={8}
                      />
                      <Button
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        className="absolute right-0 top-0"
                        variant="icon"
                      >
                        {showNewPassword ? <EyeOff /> : <Eye />}
                      </Button>
                    </div>
                  </Field>
                  <Field>
                    <Label htmlFor="username">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        type="password"
                        name="confirm_password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={8}
                      />
                      <Button
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-0 top-0"
                        variant="icon"
                      >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                      </Button>
                    </div>
                    <FieldDescription
                      className={
                        newPassword === confirmPassword
                          ? "text-xs text-success"
                          : "text-xs text-destructive"
                      }
                    >
                      {newPassword === confirmPassword
                        ? "New Password matches"
                        : "New password does not match"}
                    </FieldDescription>
                  </Field>
                  <Field>
                    <Button ref={submitBtn} type="submit" variant="default">
                      Change Password
                    </Button>
                    <Button
                      type="reset"
                      variant="outline"
                      onClick={() => {
                        setConfirmPassword("");
                        setNewPassword("");
                        setCurrentPassword("");
                      }}
                    >
                      Cancel
                    </Button>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
          {/*Delete account*/}
          <Card className="max-w-lg">
            <CardHeader><CardTitle className="text-destructive max-w-sm">Danger Zone.</CardTitle></CardHeader>
            <Button
              onClick={handleDelete}
              variant="destructive"
            >
              Delete Account
            </Button>
          </Card>
        </div>
      )}
    </>
  );
}

import "./App.css";
import { useEffect, useState } from "react";
import { Routes } from "react-router";
import { Route } from "react-router";
//import Header from "./Components/Header.jsx";
import Posts from "./Components/Posts.jsx";
import Post from "./Components/Post.jsx";
import Error from "./Components/Error.jsx";
import RequestMessage from "./Components/RequestMessage.jsx";
import Register from "./Components/Register.jsx";
import Login from "./Components/Login.jsx";
import { useCurrentUser } from "./UserContext.jsx";
import UserAccount from "./Components/UserAccount.jsx";
import ForgotPassword from "./Components/ForgotPassword.jsx";
import ResetPassword from "./Components/ResetPassword.jsx";
import { useSuccessContext } from "./Components/utils/SuccessMessageContext.jsx";
import LandingPage from "./Components/LandingPage";
function App() {
  const {
    openMessageModal,
    setOpenMessageModal,
    state,
    setState,
    stateMessage,
    setStateMessage,
  } = useSuccessContext();
  const [deleteModal, setDeleteModal] = useState(false);
  const { fetchUser } = useCurrentUser();
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  return (
    <div className="max-h-screen relative max-w-screen  bg-background text-foreground">
      <RequestMessage
        state={state}
        stateMessage={stateMessage}
        openMessageModal={openMessageModal}
        setOpenMessageModal={setOpenMessageModal}
        deleteModal={deleteModal}
      />
      <Routes>
        <Route path="/" element={<LandingPage />}></Route>

        <Route path="/posts" element={<Posts />}></Route>
        <Route
          path="/register"
          element={
            <Register
              setState={setState}
              setOpenMessageModal={setOpenMessageModal}
              setStateMessage={setStateMessage}
            />
          }
        ></Route>
        <Route
          path="/login"
          element={
            <Login
              setOpenMessageModal={setOpenMessageModal}
              setState={setState}
              setStateMessage={setStateMessage}
            />
          }
        ></Route>
        <Route
          path="*"
          element={<Error status={404} message="Page not Found" />}
        />
        <Route
          path="/posts/:post_id"
          element={
            <Post
              setStateMessage={setStateMessage}
              setState={setState}
              setOpenMessageModal={setOpenMessageModal}
            />
          }
        ></Route>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/account"
          element={<UserAccount setDeleteModal={setDeleteModal} />}
        />
      </Routes>
    </div>
  );
}

export default App;

import "./App.css";
import { useEffect, useState } from "react";
import { Routes } from "react-router";
import { Route } from "react-router";
import Header from "./Components/Header.jsx";
import Posts from "./Components/Posts.jsx";
import Post from "./Components/Post.jsx";
import Error from "./Components/Error.jsx";
import NewPost from "./Components/NewPost.jsx";
import RequestMessage from "./Components/RequestMessage.jsx";
import Register from "./Components/Register.jsx";
import Login from "./Components/Login.jsx";
import { useCurrentUser } from "./UserContext.jsx";
import mainApi from "./APIs.jsx";
import UserAccount from "./Components/UserAccount.jsx";
import ForgotPassword from "./Components/ForgotPassword.jsx";
import ResetPassword from "./Components/ResetPassword.jsx";
function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  async function getPosts() {
    try {
      const response = await mainApi.get("/posts");
      setPosts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  const [loginStatus, setLoginStatus] = useState(true);
  const [openMessageModal, setOpenMessageModal] = useState(false);
  const [newPostModalOpen, setnewPostModalOpen] = useState(false);
  const [state, setState] = useState("Success");
  const [stateMessage, setStateMessage] = useState("");
  const [messageStatus, setMessageStatus] = useState("");
  const [statusText, setStatusText] = useState("");
  const [deleteModal, setDeleteModal] = useState(false);
  const handleOpenNewPostForm = () => {
    setnewPostModalOpen(true);
  };
  const { fetchUser } = useCurrentUser();
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  return (
    <div className="min-h-screen relative min-w-screen  bg-slate-950">
      <RequestMessage
        state={state}
        stateMessage={stateMessage}
        openMessageModal={openMessageModal}
        setOpenMessageModal={setOpenMessageModal}
        messageStatus={messageStatus}
        statusText={statusText}
        deleteModal={deleteModal}
      />
      <NewPost
        setMessageStatus={setMessageStatus}
        setStatusText={setStatusText}
        newPostModalOpen={newPostModalOpen}
        setnewPostModalOpen={setnewPostModalOpen}
        setStateMessage={setStateMessage}
        setState={setState}
        openMessageModal={openMessageModal}
        setOpenMessageModal={setOpenMessageModal}
        getPosts={getPosts}
      />

      <Header
        loginStatus={loginStatus}
        setLoginStatus={setLoginStatus}
        onClick={handleOpenNewPostForm}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Posts
              posts={posts}
              setPosts={setPosts}
              loading={loading}
              setLoading={setLoading}
              getPosts={getPosts}
            />
          }
        ></Route>
        <Route
          path="/posts"
          element={
            <Posts
              posts={posts}
              setPosts={setPosts}
              loading={loading}
              setLoading={setLoading}
              getPosts={getPosts}
            />
          }
        ></Route>
        <Route
          path="/register"
          element={
            <Register
              setState={setState}
              setOpenMessageModal={setOpenMessageModal}
              setStatusText={setStatusText}
              setStateMessage={setStateMessage}
              setMessageStatus={setMessageStatus}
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
              setMessageStatus={setMessageStatus}
              setStatusText={setStatusText}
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
              setMessageStatus={setMessageStatus}
              setStatusText={setStatusText}
            />
          }
        ></Route>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route
          path="/account"
          element={
            <UserAccount
              setOpenMessageModal={setOpenMessageModal}
              setState={setState}
              setStateMessage={setStateMessage}
              setDeleteModal={setDeleteModal}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;

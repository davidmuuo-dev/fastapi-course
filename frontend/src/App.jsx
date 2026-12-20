import "./App.css";
import { useCallback, useEffect, useState } from "react";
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
import { useSuccessContext } from "./Components/utils/SuccessMessageContext.jsx";

function App() {
  const [newPostOpen, setNewPostOpen] = useState(false);
  const [loginStatus, setLoginStatus] = useState(true);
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
  // In App.jsx (or whichever parent holds getPosts)
  const [posts, setPosts] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
const [loadingMore, setLoadingMore] = useState(false);

const getPosts = useCallback(async (skip = 0, limit = 10) => {
  if (skip === 0) {
    setLoading(true);
  } else {
    setLoadingMore(true);
  }

  try {
    const response = await mainApi.get("/posts/", {
      params: { skip, limit },
    });

    if (skip === 0) {
      setPosts(response.data.posts);
    } else {
      // Deduplicate by post.id in case React StrictMode fires twice in dev
      setPosts((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        const newPosts = response.data.posts.filter((p) => !existingIds.has(p.id));
        return [...prev, ...newPosts];
      });
    }

    setHasMore(response.data.has_more);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
    setLoadingMore(false);
  }
}, []);


  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  return (
    <div className="min-h-dvh relative min-w-dvh  bg-background text-foreground">
      <RequestMessage
        state={state}
        stateMessage={stateMessage}
        openMessageModal={openMessageModal}
        setOpenMessageModal={setOpenMessageModal}
        deleteModal={deleteModal}
      />
      <NewPost
        setStateMessage={setStateMessage}
        setState={setState}
        openMessageModal={openMessageModal}
        setOpenMessageModal={setOpenMessageModal}
        getPosts={getPosts}
        newPostOpen={newPostOpen}
        setNewPostOpen={setNewPostOpen}
      />

      <Header
        loginStatus={loginStatus}
        setLoginStatus={setLoginStatus}
        setNewPostOpen={setNewPostOpen}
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
               total={total}
              hasMore={hasMore}
              loadingMore={loadingMore}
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
              total={total}
              hasMore={hasMore}
              loadingMore={loadingMore}

            />
          }
        ></Route>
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

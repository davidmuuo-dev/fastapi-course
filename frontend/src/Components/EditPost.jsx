import { useRef, useState } from "react";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
import { showSuccessMessage } from "./utils/showSuccessMessage";
import { useNavigate } from "react-router";
import Button from "./Button";
import { useSuccessContext } from "./utils/SuccessMessageContext";
export default function EditPost({
  editPostModalOpen,
  setEditPostModalOpen,
  setOpenMessageModal,
  post,
  setPost,
}) {
  const { setStateMessage, setState } = useSuccessContext();
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const newPost = useRef(null);
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(newPost.current);
    const postData = Object.fromEntries(formData.entries());
    delete postData.post_id;
    try {
      const response = await mainApi.patch(`/posts/${post.id}`, postData);
      if (response.status === 401) {
        navigate("/login");
      }
      setEditPostModalOpen(false);
      setPost(response.data);
      showSuccessMessage("Post editted successfully", "success");
    } catch (error) {
      const errorMessage = getError(error);
      setState("error");
      setStateMessage(errorMessage);
      setEditPostModalOpen(false);
      setOpenMessageModal(true);
    }
  }
  const handleCloseNewPostForm = () => {
    setEditPostModalOpen(false);
  };

  return (
    <>
      {" "}
      {editPostModalOpen && (
        <>
          <dialog
            open
            className="flex flex-col justify-center items-center w-[80%] m-auto md:max-w-180 rounded-lg border border-blue-500 p-2 mt-5 z-999 bg-gray-200 backdrop-blur-lg"
          >
            <p className="font-bold underline text-gray-900/60">Edit Post</p>
            <form
              onSubmit={handleSubmit}
              ref={newPost}
              className="w-[90%] flex flex-col  gap-5 "
            >
              <input
                required
                name="id"
                value={post.id}
                placeholder="Post Id..."
                className="outline-0 w-full bg-gray-500/20 rounded-md p-2 hidden"
              />
              <input
                required
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post Title..."
                className="outline-0 w-full bg-gray-500/20 rounded-md p-2"
              />
              <textarea
                required
                name="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Post Content..."
                className="outline-0 w-full h-30 bg-gray-500/20 rounded-md p-2"
              ></textarea>
              <div className="flex justify-between ">
                <Button
                  onClick={handleCloseNewPostForm}
                  type="button"
                  className="px-5 py-1 font-bold  text-gray-100 bg-gray-500"
                >
                  Close
                </Button>
                <Button
                  type="submit"
                  className="px-5 py-1 font-bold text-gray-100 bg-sky-500"
                >
                  Submit
                </Button>
              </div>
            </form>
          </dialog>
        </>
      )}{" "}
    </>
  );
}

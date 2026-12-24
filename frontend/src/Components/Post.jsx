import mainApi from "../APIs.jsx";
import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button.jsx";
import Error from "./Error.jsx";
import EditPost from "./EditPost.jsx";
import DeleteModal from "./DeleteModal.jsx";
import { useCurrentUser } from "../UserContext.jsx";

import codPic from "/home/h4cker/Desktop/Projects/fastapi-course/frontend/src/assets/image-1.jpg";
import commentPic from "/home/h4cker/Desktop/Projects/fastapi-course/frontend/src/assets/image-2.jpg";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { ArrowLeft, Edit, Trash } from "lucide-react";
import { Textarea } from "@/components/ui/textarea.jsx";
import { Badge } from "@/components/ui/badge";

export default function Post({
  setStateMessage,
  setState,
  setOpenMessageModal,
}) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { post_id } = useParams();
  const [error, setError] = useState(null);
  const [editPostModalOpen, setEditPostModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const { currentUser } = useCurrentUser();
  const navigate = useNavigate();
  useEffect(() => {
    async function getPosts() {
      try {
        setLoading(true);
        setError(null);
        const response = await mainApi.get(`/posts/${post_id}`);
        setPost(response.data);
      } catch (error) {
        const detail = error.response?.data?.detail;
        const status_code = error?.code;
        const message = Array.isArray(detail)
          ? detail.map((item) => item.msg).join(", ")
          : typeof detail === "string"
            ? detail
            : "Something went wrong.";

        setError({
          status: error.response?.status || 500,
          message,
          status_code,
        });
      } finally {
        setLoading(false);
      }
    }
    getPosts();
  }, [post_id]);

  if (error) {
    return (
      <Error
        status_code={error.status_code}
        status={error.status}
        message={error.message}
      />
    );
  }

  return (
    <>
      <div>
        {loading ? (
          <p className="bg-gray-400 rounded-lg animate-pulse p-2 m-2">
            Loading...
          </p>
        ) : (
          <div className=" flex flex-col gap-2 p-2">
            <EditPost
              post={post}
              setPost={setPost}
              editPostModalOpen={editPostModalOpen}
              setEditPostModalOpen={setEditPostModalOpen}
              setStateMessage={setStateMessage}
              setState={setState}
              setOpenMessageModal={setOpenMessageModal}
            />
            <DeleteModal
              setStateMessage={setStateMessage}
              setOpenMessageModal={setOpenMessageModal}
              setState={setState}
              setOpenDeleteModal={setOpenDeleteModal}
              openDeleteModal={openDeleteModal}
              post={post}
            />
            <Card className="w-150 m-auto" key={post.id}>
              <Button
                onClick={() => navigate("/posts")}
                variant="ghost"
                className="w-fit"
              >
                <ArrowLeft />
                Back to feed
              </Button>
              <CardHeader>
                <CardTitle className="text-3xl font-bold">
                  {post.title}
                </CardTitle>
                <CardDescription className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <img
                      src={`${mainApi.defaults.baseURL}${post.author?.image_path}`}
                      alt={post.author?.username}
                      className="w-15 h-15 rounded-full object-cover"
                    />
                    <div>
                      <Link
                        className="hover:underline text-foreground"
                        variant="link"
                      >
                        {post.author.username}
                      </Link>
                      <p className="text-xs">
                        {new Date(post.date_posted).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    {post.user_id === currentUser?.id && (
                      <div className="flex gap-2">
                        <Button
                          onClick={() => setEditPostModalOpen(true)}
                          variant="outline"
                        >
                          <Edit />
                          Edit
                        </Button>
                        <Button
                          onClick={() => setOpenDeleteModal(true)}
                          variant="destructive"
                        >
                          <Trash />
                          Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </CardDescription>
                <img
                  src={
                    post.cover_photo_path.startsWith("http")
                      ? post.cover_photo_path
                      : `${mainApi.defaults.baseURL}${post.cover_photo_path}`
                  }
                  className="relative z-20 aspect-video w-full object-cover dark:brightness-80"
                  alt={post.title}
                />
              </CardHeader>
              <CardContent>{post.content}</CardContent>
              <section className="m-2 border-y border-border py-10">
                <CardTitle className="text-xl font-semibold">
                  Comments
                </CardTitle>
                <div className="flex flex-col gap-3">
                  <Textarea placeholder="Write a comment..." />
                  <Button className="w-fit self-end">Post Comment</Button>
                </div>
              </section>
              <section className="m-2 flex flex-col gap-5">
                <div className="flex gap-1">
                  <img
                    src={commentPic}
                    alt={post.author?.username}
                    className="w-15 h-15 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex gap-1">
                      <Link
                        className="hover:underline text-foreground font-semibold"
                        variant="link"
                      >
                        h4cker-254
                      </Link>
                      <Badge className="bg-gray-200 text-gray-700">
                        1 hour ago
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-2 ">
                      Fastapi has completely changed how i build apis. the
                      automatic documentation, type hints, and async support
                      make development so much faster. plus, the performance is
                      incredible! Fastapi has completely changed how i build
                      apis. the automatic documentation, type hints, and async
                      support make development so much faster. plus, the
                      performance is incredible!
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <img
                    src={codPic}
                    alt={post.author?.username}
                    className="w-15 h-15 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex gap-1">
                      <Link
                        className="hover:underline text-foreground font-semibold"
                        variant="link"
                      >
                        c.o.d.l.a.w
                      </Link>
                      <Badge className="bg-gray-200 text-gray-700">
                        1 hour ago
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-2 ">
                      This was written by a viewer and definitely not by me... i
                      mean him. totally not written by him, but by me... a real
                      viewer. seriously, check out his channel for amazing
                      python content.This was written by a viewer and definitely
                      not by me... i mean him. totally not written by him, but
                      by me... a real viewer. seriously, check out his channel
                      for amazing python content.\
                    </p>
                  </div>
                </div>
              </section>
            </Card>
          </div>
        )}
      </div>
    </>
  );
}

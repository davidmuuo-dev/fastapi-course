import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BiDislike } from "react-icons/bi";
import { BiLike } from "react-icons/bi";
import { BiSolidLike } from "react-icons/bi";
import { BiCommentAdd } from "react-icons/bi";
import { BiSolidDislike } from "react-icons/bi";
export default function Posts({ posts, loading, getPosts }) {
  const [like,setLike] = useState(true)
  const [dislike,setDisLike] = useState(false)
  useEffect(() => {
    getPosts();
  }, [getPosts]);
  return (
    <>
      <div className="relative">
        {loading ? (
          <div className="flex items-start justify-center min-h-screen w-full">
            <svg
              className="fill-sky-500 text-5xl w-12 h-12"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path
                d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
                opacity=".25"
              />
              <path d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  dur="0.75s"
                  values="0 12 12;360 12 12"
                  repeatCount="indefinite"
                />
              </path>
            </svg>
          </div>
        ) : (
          <div className="  gap-2 p-2 grid grid-cols-[repeat(auto-fit,minmax(600px,1fr))] ">
            {posts.map((post) => {
              return (
                <div
                  key={post.id}
                  className="bg-gray-200 backdrop-blur-xl rounded-lg p-4 flex gap-2"
                >
                  <div>
                    <img
                      src={`http://localhost:8000${post.author?.image_path}`}
                      alt={post.author?.username}
                      className="w-15 h-15 rounded-full object-cover"
                    />
                  </div>
                  <div className="  grow md:max-w-[80%] max-w-[89%] " key={post.id}>
                    <div className="flex justify-between ">
                      <div className="flex justify-baseline gap-0.5 flex-col">
                        <Link to={`/posts/${post.id}`}>
                          {" "}
                          <p className="font-medium text-gray-900">
                            {post.title}
                          </p>
                        </Link>
                      </div>
                      <div className="flex flex-col items-end">
                        <p className="text-xs text-gray-900">
                          {new Date(post.date_posted).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-900">
                          {new Date(post.date_posted).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-between items-end w-full">
                      <div>
                        {" "}
                        <p className="mt-2 text-sm line-clamp-1">
                          {post.content}
                        </p>
                        <p className="text-xs text-gray-900 underline">
                          {post.author.username}
                        </p>
                      </div>
                      <div className="flex gap-3 items-center">
                        <button type="button" onClick={() => setLike(prev => !prev)}>{like ? <BiSolidLike  className="text-xl font-bold"/> : <BiLike className="text-xl font-bold"/> }</button>
                        <BiCommentAdd className="text-xl font-bold"/>
                        <button type="button" onClick={() => setDisLike(prev => !prev)}>{dislike ? <BiSolidDislike  className="text-xl font-bold"/> : <BiDislike className="text-xl font-bold"/> }</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}{" "}
          </div>
        )}
      </div>
    </>
  );
}

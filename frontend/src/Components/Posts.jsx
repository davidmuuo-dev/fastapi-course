import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Heart,
  ThumbsDown,
  MessageCircleMore,
  Send,
  Bookmark,
} from "lucide-react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/motion/tabs";
import MyPosts from "./MyPosts";
import BookMarks from "./BookMarks";
import Header from "./Header";
import mainApi from "@/APIs";
import { useCurrentUser } from "@/UserContext";
import { useNavigate } from "react-router";
import { usePostsContext } from "./utils/PostsContext.jsx";

export default function Posts() {
  const { posts, loading, loadingMore, getPosts, hasMore } = usePostsContext();
  const [like, setLike] = useState(true);
  const [dislike, setDisLike] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const limit = 10;
  const { currentUser } = useCurrentUser();
  const navigate = useNavigate();
  // Fetch the first batch on mount
  useEffect(() => {
    getPosts(0, limit);
  }, [getPosts]);

  return (
    <div className="relative">
      {loading ? (
        <div className="flex items-start justify-center min-h-screen w-full">
          <svg
            className="fill-sky-500 text-5xl w-12 h-12"
            xmlns="http://w3.org"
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
        <div>
          {currentUser ? (
            <div>
              <Header />
              <Tabs
                className="self-start mt-5"
                defaultValue="latestPosts"
                variant="underline"
              >
                <div className="gap-2 mt-3 flex flex-col w-[95%] mx-auto max-w-200 items-center ">
                  <div className="self-start text-4xl font-bold text-foreground">
                    The Developer Feed
                  </div>
                  <div className="self-start text-lg text-muted-foreground">
                    Build notes, deep dives and lessons learned from other
                    developers.
                  </div>
                  <TabsList>
                    <TabsTrigger value="latestPosts">Latest</TabsTrigger>
                    <TabsTrigger value="myPosts">My Posts</TabsTrigger>
                    <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
                  </TabsList>
                  <TabsContent
                    value="latestPosts"
                    className="w-full flex flex-col gap-3"
                  >
                    {posts.map((post) => {
                      return (
                        <Card
                          key={post.id}
                          className="relative  w-full  pt-0"
                          size="lg"
                        >
                          <img
                            src={
                              post.cover_photo_path.startsWith("http")
                                ? post.cover_photo_path
                                : `${mainApi.defaults.baseURL}${post.cover_photo_path}`
                            }
                            className="relative z-20 aspect-video w-full object-cover dark:brightness-80"
                            alt={post.title}
                          />

                          <CardHeader className="flex gap-2">
                            <div className="shrink-0">
                              <img
                                src={`http://localhost:8000${post.author?.image_path}`}
                                alt={post.author?.username}
                                className="w-15 h-15 rounded-full object-cover"
                              />
                            </div>
                            <div className="flex flex-col justify-start">
                              <CardTitle>
                                <Button variant="link" className=" p-0">
                                  <Link to={`/posts/${post.id}`}>
                                    {post.title}
                                  </Link>
                                </Button>
                              </CardTitle>
                              <CardDescription className="line-clamp-2">
                                {post.content}
                              </CardDescription>
                            </div>
                          </CardHeader>
                          <CardFooter className="flex justify-between">
                            <div className="flex flex-col gap-1">
                              <Link className="inline-block text-sm underline-offset-4 hover:underline font-bold">
                                {post.author.username}
                              </Link>
                              <p className="text-xs text-muted-foreground">
                                {new Date(
                                  post.date_posted,
                                ).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex gap-3 items-center">
                              <Button
                                type="button"
                                variant="icon"
                                onClick={() => setLike((prev) => !prev)}
                              >
                                {like ? (
                                  <Heart className="text-xl stroke-1 fill-destructive stroke-destructive" />
                                ) : (
                                  <Heart className="text-xl stroke-1" />
                                )}
                              </Button>
                              <Button type="button" variant="icon">
                                <MessageCircleMore className="text-xl stroke-1" />
                              </Button>
                              <Button
                                type="button"
                                variant="icon"
                                onClick={() => setDisLike((prev) => !prev)}
                              >
                                {dislike ? (
                                  <ThumbsDown className="text-xl stroke-1 fill-secondary-foreground stroke-muted-foreground" />
                                ) : (
                                  <ThumbsDown className="text-xl stroke-1" />
                                )}
                              </Button>
                              <Button type="button" variant="icon">
                                <Send className="text-xl stroke-1" />
                              </Button>
                              <Button
                                onClick={() => setBookmarked(true)}
                                variant="icon"
                              >
                                {bookmarked ? (
                                  <Bookmark className="text-xl stroke-1 fill-secondary-foreground stroke-muted-foreground" />
                                ) : (
                                  <Bookmark className="text-xl stroke-1" />
                                )}
                              </Button>
                            </div>
                          </CardFooter>
                        </Card>
                      );
                    })}

                    {/* Load More Button */}
                    <div className="mx-auto my-6 flex w-full max-w-lg justify-center">
                      {hasMore ? (
                        <Button
                          variant="outline"
                          disabled={loadingMore}
                          onClick={() => getPosts(posts.length, limit)}
                        >
                          {loadingMore ? "Loading..." : "Load More"}
                        </Button>
                      ) : (
                        posts.length > 0 && (
                          <p className="text-sm text-muted-foreground">
                            You've reached the end of the feed.
                          </p>
                        )
                      )}
                    </div>
                  </TabsContent>
                  <TabsContent
                    className="w-full flex flex-col gap-3"
                    value="myPosts"
                  >
                    <MyPosts />
                  </TabsContent>
                  <TabsContent
                    className="w-full flex flex-col gap-3"
                    value="bookmarks"
                  >
                    <BookMarks />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          ) : (
            navigate("/login")
          )}
        </div>
      )}
    </div>
  );
}

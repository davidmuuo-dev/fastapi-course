import { createContext, useContext, useState,useCallback } from "react";
import { useNavigate } from "react-router";
import mainApi from "@/APIs";
const PostsContext = createContext();
export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const navigate = useNavigate();
  const getPosts = useCallback(async function (skip = 0, limit = 10) {
    if (skip === 0) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await mainApi.get("/posts/", {
        params: { skip, limit },
      });
      if (response.status === 403 || response.status === 401) {
        navigate("login");
      }
      if (skip === 0) {
        setPosts(response.data.posts);
      } else {
        // Deduplicate by post.id in case React StrictMode fires twice in dev
        setPosts((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const newPosts = response.data.posts.filter(
            (p) => !existingIds.has(p.id),
          );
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
  }, [navigate]);
  return (
    <PostsContext.Provider
      value={{
        posts,
        loading,
        loadingMore,
        getPosts,
        hasMore,
        total,
        setPosts,
        setLoading,
        setLoadingMore,
        setHasMore,
        setTotal,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePostsContext() {
  return useContext(PostsContext);
}

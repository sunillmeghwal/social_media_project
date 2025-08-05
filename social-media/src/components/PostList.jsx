import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "../store/WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const { postList, addInitialPosts } = useContext(PostListData);

  // const [dataFetched, setDataFetched] = useState(false);

  // if (!dataFetched) {
  //   fetch("https://dummyjson.com/posts")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       addInitialPosts(data.posts);
  //     });
  //   setDataFetched(true);
  // }

  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    setFetching(true);

    // Imagine a user navigates away before a fetch call completes. Without aborting it, your app may try to update the state of an unmounted component, which can cause memory leaks or errors.

    const controller = new AbortController();
    const signal = controller.signal;

    // console.log("fetch started");
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.posts);
        setFetching(false);
        // console.log("fetch returned");
      });
    return () => {
      console.log("Cleaning up UseEffect.");
      controller.abort();
    };
    // console.log("fetch ended");
  }, []);

  return (
    <>
      {fetching && <LoadingSpinner />}
      {!fetching && postList.length === 0 && <WelcomeMessage />}

      {!fetching && postList.map((post) => <Post key={post.id} post={post} />)}
    </>
  );
};

export default PostList;

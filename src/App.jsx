import React from "react";
import PostList from "./features/posts/PostList";

export default function App() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1>🚀 Demo Redux Toolkit - Fetch Posts</h1>
      <PostList />
    </div>
  );
}

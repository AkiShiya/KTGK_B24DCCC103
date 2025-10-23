import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Công nghệ AI đang thay đổi thế giới",
      author: "Nguyễn Văn A",
      thumbnail:
        "https://d2czqxs5dso3qv.cloudfront.net/images/4706e548-7190-4c98-b5c0-f90805cee0e0.jpg",
      content: "AI đang dần thay đổi mọi lĩnh vực trong cuộc sống hiện đại...",
      category: "Công nghệ",
      date: "2025-10-23",
    },
    {
      id: 2,
      title: "Du lịch Đà Lạt - Thành phố sương mù",
      author: "Trần Thị B",
      thumbnail:
        "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/07/anh-da-lat.jpg",
      content: "Đà Lạt luôn là điểm đến hấp dẫn với khí hậu mát mẻ...",
      category: "Du lịch",
      date: "2025-10-21",
    },
  ]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<PostList posts={posts} setPosts={setPosts} />}
        />
        <Route path="/create" element={<PostForm setPosts={setPosts} />} />
        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} setPosts={setPosts} />}
        />
        <Route
          path="/posts/edit/:id"
          element={<PostForm posts={posts} setPosts={setPosts} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

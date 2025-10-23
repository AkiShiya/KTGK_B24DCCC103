import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";

function PostList(props: any) {
  const posts = props.posts;
  const setPosts = props.setPosts;

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleDelete(id: number) {
    setPosts(posts.filter((p: any) => p.id !== id));
  }

  const filteredPosts = posts.filter((p: any) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "1rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
          alignItems: "center",
        }}
      >
        <h2>Danh sách bài viết ({filteredPosts.length})</h2>
        <button onClick={() => navigate("/create")}>Viết bài mới</button>
      </div>

      <input
        type="text"
        placeholder="Tìm bài viết theo tiêu đề..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "0.5rem",
          width: "100%",
          marginBottom: "1.5rem",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1rem",
        }}
      >
        {filteredPosts.length === 0 ? (
          <p>Không có bài viết nào phù hợp.</p>
        ) : (
          filteredPosts.map((post: any) => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
}

export default PostList;

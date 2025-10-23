import React from "react";
import { useNavigate } from "react-router-dom";

function PostCard(props: any) {
  const navigate = useNavigate();
  const post = props.post;
  const onDelete = props.onDelete;

  function handleDelete() {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
    }
  }

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "1rem",
        background: "#fff",
      }}
    >
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: "100%", borderRadius: "6px", marginBottom: "1rem" }}
      />
      <h3>{post.title}</h3>
      <p>
        {post.author} | {post.date}
      </p>
      <p>{post.content.slice(0, 100)}...</p>

      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button
          onClick={handleDelete}
          style={{
            marginLeft: "1rem",
            background: "#f44336",
            color: "#fff",
            border: "none",
            padding: "0.4rem 0.8rem",
            borderRadius: "4px",
          }}
        >
          Xóa
        </button>
      </div>
    </div>
  );
}

export default PostCard;

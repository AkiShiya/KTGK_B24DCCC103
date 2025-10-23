import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostDetail(props: any) {
  const { id } = useParams();
  const navigate = useNavigate();
  const posts = props.posts;
  const setPosts = props.setPosts;

  const post = posts.find((p: any) => p.id === Number(id));

  if (!post) {
    return <p>Không tìm thấy bài viết!</p>;
  }

  function handleDelete() {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      const newList = posts.filter((p: any) => p.id !== post.id);
      setPosts(newList);
      navigate("/");
    }
  }

  return (
    <div style={{ padding: "1rem" }}>
      <img
        src={post.thumbnail}
        alt={post.title}
        style={{ width: "100%", borderRadius: "6px", marginBottom: "1rem" }}
      />

      <h2>{post.title}</h2>
      <p>
        {post.author} | {post.date}
      </p>
      <p>{post.content}</p>
      <p>{post.category}</p>

      <button onClick={() => navigate(-1)}>Quay lại</button>
      <button
        onClick={() => navigate(`/posts/edit/${post.id}`)}
        style={{ marginLeft: "1rem" }}
      >
        Chỉnh sửa
      </button>
      <button
        onClick={handleDelete}
        style={{
          marginLeft: "1rem",
          background: "#f44336",
          color: "#fff",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "4px",
        }}
      >
        Xóa bài viết
      </button>
    </div>
  );
}

export default PostDetail;

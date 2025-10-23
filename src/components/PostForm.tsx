import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function PostForm(props: any) {
  const navigate = useNavigate();
  const { id } = useParams();
  const posts = props.posts || [];
  const setPosts = props.setPosts;

  const editing = Boolean(id);
  const currentPost = editing
    ? posts.find((p: any) => p.id === Number(id))
    : null;

  const [form, setForm] = useState(
    currentPost || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: "",
    }
  );

  useEffect(() => {
    if (currentPost) setForm(currentPost);
  }, [currentPost]);

  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    if (form.title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tác giả ít nhất 3 ký tự!");
    if (form.content.length < 50) return alert("Nội dung ít nhất 50 ký tự!");

    if (editing) {
      const updated = posts.map((p: any) =>
        p.id === form.id ? { ...form } : p
      );
      setPosts(updated);
      alert("Cập nhật thành công!");
      navigate(`/posts/${form.id}`);
    } else {
      const newPost = {
        ...form,
        date: new Date().toISOString().split("T")[0],
      };
      setPosts([newPost, ...posts]);
      alert("Đăng bài thành công!");
      navigate("/");
    }
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{editing ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          name="title"
          placeholder="Tiêu đề"
          value={form.title}
          onChange={handleChange}
        />
        <input
          name="author"
          placeholder="Tác giả"
          value={form.author}
          onChange={handleChange}
        />
        <input
          name="thumbnail"
          placeholder="URL ảnh thumbnail"
          value={form.thumbnail}
          onChange={handleChange}
        />
        <textarea
          name="content"
          placeholder="Nội dung"
          rows={10}
          value={form.content}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>

        <div>
          <button onClick={handleSubmit}>
            {editing ? "Cập nhật" : "Đăng bài"}
          </button>
          <button
            onClick={() => navigate(editing ? `/posts/${form.id}` : "/")}
            style={{ marginLeft: "1rem" }}
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostForm;

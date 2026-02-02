import { useState } from "react";
import API from "../api";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleCreate = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("image", image);

    await API.post("/blogs", formData, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    alert("Blog Created");
    window.location.href = "/";
  };

  return (
    <div className="container">
      <h1>Create Blog</h1>

      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="create" onClick={handleCreate}>
        Create Blog
      </button>
    </div>
  );
}

export default CreateBlog;

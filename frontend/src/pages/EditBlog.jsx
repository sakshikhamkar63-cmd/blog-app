import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

function EditBlog() {
  const { id } = useParams();       // get id from URL
  const navigate = useNavigate();   // for redirect

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  // ✅ Fetch single blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await API.get(`/blogs`);
        const blog = res.data.find((b) => b._id === id);

        if (blog) {
          setTitle(blog.title);
          setContent(blog.content);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchBlog();
  }, [id]);

  // ✅ Update blog
  const updateBlog = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      await API.put(`/blogs/${id}`, formData);

      alert("Blog Updated Successfully");
      navigate("/"); // go back to home
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>Edit Blog</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button className="update" onClick={updateBlog}>
        Update Blog
      </button>
    </div>
  );
}

export default EditBlog;

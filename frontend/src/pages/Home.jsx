import { useEffect, useState } from "react";
import API from "../api";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await API.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await API.delete(`/blogs/${id}`);
      fetchBlogs(); // refresh blogs after delete
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>All Blogs</h1>

      {blogs.map((blog) => (
        <div className="blog-card" key={blog._id}>
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>

          {blog.image && (
            <img
              src={`http://localhost:5001/${blog.image}`}
              alt=""
              width="200"
            />
          )}

          {/* Edit & Delete Buttons */}
          <div style={{ marginTop: "10px" }}>
            <a href={`/edit/${blog._id}`}>
              <button className="update">Edit</button>
            </a>

            <button
              className="delete"
              onClick={() => deleteBlog(blog._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;

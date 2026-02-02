import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";

function ViewBlog() {
  const { id } = useParams();
  const [blog, setBlog] = useState({});

  useEffect(() => {
    API.get(`/blogs/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.log(err));
  }, [id]);

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <img src={`http://localhost:5000/${blog.image}`} width="300" />
    </div>
  );
}

export default ViewBlog;

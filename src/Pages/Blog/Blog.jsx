import { useEffect } from "react";
import { Link } from "react-router-dom";
import { blogsData } from "./blogsData";
import "./Blog.css";

const newestFirst = [...blogsData].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="portfolio-main writing-page">
      <header className="writing-header">
        <h1>Writing</h1>
        <p>Technical reports and project notes on computer vision, statistics, and data analysis.</p>
      </header>
      <ol className="writing-list">
        {newestFirst.map((blog) => (
          <li key={blog.id} className="writing-entry">
            <p className="eyebrow">{blog.date}</p>
            <div>
              <h2><Link to={`/blog/${blog.id}`}>{blog.title}</Link></h2>
              <p>{blog.excerpt}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
};

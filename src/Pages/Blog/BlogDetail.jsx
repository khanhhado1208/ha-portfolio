import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { blogsData } from "./blogsData";
import "./Blog.css";
import "./BlogDetail.css";

export const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogsData.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <main className="portfolio-main writing-page">
      <Link to="/blog" className="writing-back">← All writing</Link>
      {blog ? (
        <article>
          <header className="writing-header">
            <p className="eyebrow">{blog.date}</p>
            <h1>{blog.title}</h1>
            <p>{blog.excerpt}</p>
          </header>
          <nav className="writing-resources" aria-label="Article resources">
            {blog.htmlPath && <a href={blog.htmlPath} target="_blank" rel="noreferrer">Open full report ↗</a>}
            {blog.demoLink && <a href={blog.demoLink} target="_blank" rel="noreferrer">View demo ↗</a>}
            {blog.sourceCode?.map(({ filePath, fileName }) => (
              <a key={filePath} href={filePath} target="_blank" rel="noreferrer">{fileName} ↗</a>
            ))}
            {blog.fileDownloads?.map(({ filePath, fileName }) => (
              <a key={filePath} href={filePath} download={fileName}>Download {fileName}</a>
            ))}
          </nav>
          {blog.htmlPath && (
            <iframe
              className="writing-report"
              title={blog.title}
              src={blog.htmlPath}
              sandbox="allow-scripts"
            />
          )}
        </article>
      ) : (
        <header className="writing-header"><h1>Article not found</h1></header>
      )}
    </main>
  );
};

import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="post-image-wrap">
        <img src={post.imageUrl} alt={post.title} className="post-image" />
      </div>
      <div className="post-body">
        <div className="post-meta">
          <span className="post-author">{post.author}</span>
          <span className="post-date">{post.date}</span>
        </div>
        <h2 className="post-title">{post.title}</h2>
        <p className="post-desc">{post.description}</p>
      </div>
    </article>
  );
}

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/posts`)
      .then((res) => {
        if (!res.ok) throw new Error("Server xatosi: " + res.status);
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="header-logo">✦</span>
          <h1 className="header-title">PostFeed</h1>
          <span className="header-tagline">Dunyodan yangiliklar</span>
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="status-wrap">
            <div className="spinner" />
            <p>Yuklanmoqda...</p>
          </div>
        )}
        {error && (
          <div className="status-wrap error">
            <p>⚠ Xatolik: {error}</p>
            <small>Backend ishlaётganини tekshiring</small>
          </div>
        )}
        {!loading && !error && (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>PostFeed © 2025 — AWS Demo Loyiha</p>
      </footer>
    </div>
  );
}

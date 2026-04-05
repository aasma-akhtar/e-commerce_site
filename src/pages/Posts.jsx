import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);   // ✅ loading state
  const [error, setError] = useState(null);       // ✅ error state

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data"); // ✅ error handling
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data.posts.slice(0, 6));
        setLoading(false); // ✅ stop loading
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ✅ LOADING UI
  if (loading) {
    return (
      <div className="postsPage">
        <h1>📝 Posts</h1>
        <p>⏳ Loading posts...</p>
      </div>
    );
  }

  // ✅ ERROR UI
  if (error) {
    return (
      <div className="postsPage">
        <h1>📝 Posts</h1>
        <p style={{ color: "red" }}>❌ {error}</p>
      </div>
    );
  }

  // ✅ SUCCESS UI
  return (
    <div className="postsPage">
      <h1>📝 Posts</h1>

      <div className="postsContainer">
        {posts.map((post) => (
          <div key={post.id} className="postCard">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
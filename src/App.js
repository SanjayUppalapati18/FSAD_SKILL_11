import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/posts")
      .then(res => setPosts(res.data.posts));
  }, []);

  return (
    <div>
      <h2>Posts</h2>
      <button onClick={() => window.location.reload()}>Refresh</button>

      {posts.slice(0,5).map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}

export default App;
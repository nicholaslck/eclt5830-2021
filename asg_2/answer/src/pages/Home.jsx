import { Link } from "react-router-dom";
import PostThumbnail from "../components/PostThumbnail";
import posts from "../posts.json";

const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <div>
        {posts.map((post) => (
          <Link to={`/posts/${post.id}`}>
            <PostThumbnail key={post.id} post={post} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;

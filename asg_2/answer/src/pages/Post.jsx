import { useParams } from "react-router-dom";
import posts from "../posts.json";

const Post = () => {
  const { postId } = useParams();

  const post = posts.find((p) => p.id === postId);

  if (!post) return <div> Not Found</div>;

  return (
    <div>
      <div>
        <h1>{post.title}</h1>
        <img src={post.featureImageUrl} alt="" />
        <p>{post.contents}</p>
      </div>
    </div>
  );
};

export default Post;

import { Link } from "react-router-dom";

const PostThumbnail = ({ post }) => {
  return (
    <Link to={`/posts/${post.id}`}>
      <div className="card" style={{ width: "80%", margin: "16px auto" }}>
        <img class="card-img-top" src={post.featureImageUrl} alt="" />
        <div class="card-body">
          <h5 class="card-title">{post.title}</h5>
          <p class="card-text">{post.description}</p>
        </div>
      </div>
    </Link>
  );
};

export default PostThumbnail;

const PostThumbnail = ({ post }) => {
  return (
    <div>
      <img src={post.featureImageUrl} alt="" />
      <h2>{post.title}</h2>
      <p>{post.description}</p>
    </div>
  );
};

export default PostThumbnail;

const PostThumbnail = ({ post, onClick }) => {
  if (!post.featureImageUrl)
    return <div className="post-thumbnail"></div>
  
  return (
    <div className="post-thumbnail" onClick={onClick}>
      <img src={post.featureImageUrl} alt="" />
      <h2>{post.title}</h2>
      <p>{post.description}</p>
    </div>
  );
};

export default PostThumbnail;

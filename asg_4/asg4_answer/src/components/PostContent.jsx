const PostContent = ({ post, onDismiss }) => {
  if (!post) return null;

  return (
    <div className="post-content">
      <div className="filter" onClick={() => onDismiss()} />
      <div className="content">
        <p>{post.contents}</p>
      </div>
    </div>
  );
};

export default PostContent;

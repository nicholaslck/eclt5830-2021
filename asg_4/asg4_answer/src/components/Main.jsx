import { useEffect, useState } from "react";
import PostContent from "./PostContent";
import PostThumbnail from "./PostThumbnail";

const Row = ({ row = [], onPostSelected }) => {
  let _row = [{}, {}];
  if (row.length >= 1) _row[0] = row[0];
  if (row.length >= 2) _row[1] = row[1];

  return (
    <div className="row">
      <div className="col" key={_row[0].id || "0"}>
        <PostThumbnail post={_row[0]} onClick={() => onPostSelected(_row[0])} />
      </div>
      <div className="col" key={_row[1].id || "1"}>
        <PostThumbnail post={_row[1]} onClick={() => onPostSelected(_row[1])} />
      </div>
    </div>
  );
};

const Main = () => {
  let count = -1;

  const [posts, setPosts] = useState([]);
  const [post, setPost] = useState(null);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch("/.netlify/functions/posts")
      .then((res) => res.json())
      .then((json) => setPosts(json));
  }, []);

  useEffect(() => {
    const _rows = [];
    for (let i = 0; i < posts.length; i++) {
      if (i % 2 === 0) {
        _rows.push([]);
        count += 1;
      }
      _rows[count].push(posts[i]);
    }
    setRows(_rows);
  }, [posts]);

  return (
    <div className="main">
      <div className="container">
        {rows.map((row, i) => (
          <Row row={row} onPostSelected={(post) => setPost(post)} key={i} />
        ))}
      </div>
      <PostContent post={post} onDismiss={() => setPost(null)} />
    </div>
  );
};

export default Main;

import "./Feed.css";

function Feed({ title, link }) {
  return (
    <div className="feed-card">
      <h3 className="feed-title">{title}</h3>
      <a
        className="feed-link"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read more →
      </a>
    </div>
  );
}

export default Feed;

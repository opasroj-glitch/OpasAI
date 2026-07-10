type NewsCardProps = {
  title: string;
  category: string;
  date: string;
  url: string;
};


function NewsCard({
  title,
  category,
  date,
  url,
}: NewsCardProps) {

  return (
    <div
      onClick={() => window.open(url, "_blank")}
      style={{
        background: "white",
        padding: "16px",
        borderRadius: "15px",
        marginBottom: "15px",
        cursor: "pointer",
        fontSize:"16px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >

      <h3>{title}</h3>

      <p>{category}</p>

      <small>{date}</small>

      <p>
        🔗 อ่านเพิ่มเติม →
      </p>

    </div>
  );
}

export default NewsCard;
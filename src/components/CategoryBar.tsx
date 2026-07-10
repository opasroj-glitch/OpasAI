type CategoryBarProps = {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
};


function CategoryBar({
  selectedCategory,
  setSelectedCategory,
}: CategoryBarProps) {

  const categories = [
    "All",
    "🤖 AI",
    "💻 Semiconductor",
    "🚗 EV",
    "☀️ Solar",
    "📈 Investment",
    "🌍 World News",
  ];


  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "20px",
      }}
    >

      {categories.map((item) => (

        <button
          key={item}
          onClick={() => setSelectedCategory(item)}
          style={{
            padding: "10px 15px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            background:
              selectedCategory === item
                ? "#1e293b"
                : "#e2e8f0",
            color:
              selectedCategory === item
                ? "white"
                : "black",
          }}
        >

          {item}

        </button>

      ))}

    </div>
  );
}


export default CategoryBar;
import { useState } from "react";

import Header from "./components/Header";
import CategoryBar from "./components/CategoryBar";
import NewsCard from "./components/NewsCard";

import { news } from "./data/news";


function App() {

  const [selectedCategory, setSelectedCategory] =
    useState("All");


  const filteredNews =
    selectedCategory === "All"
      ? news
      : news.filter(
          (item) =>
            item.category === selectedCategory
        );


  return (

    <div
      style={{
        padding:"15px",
        background:"#f1f5f9",
        minHeight:"100vh",
        maxWidth:"900px",
        margin:"auto",
      }}
    >

      <Header />


      <CategoryBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />


      <div
        style={{
          background:"white",
          padding:"20px",
          borderRadius:"15px",
        }}
      >

        <h2>🔥 ข่าวล่าสุด</h2>


        {
          filteredNews.map((item)=>(
            <NewsCard
              key={item.id}
              title={item.title}
              category={item.category}
              date={item.date}
              url={item.url}
            />
          ))
        }


      </div>


    </div>

  );

}


export default App;
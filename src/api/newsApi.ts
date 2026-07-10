export async function getNews() {

  const response = await fetch(
    "https://api.rss2json.com/v1/api.json?rss_url=https://feeds.bbci.co.uk/news/technology/rss.xml"
  );

  const data = await response.json();

  return data.items.map((item:any)=>({
    id: item.guid,
    title: item.title,
    category: "🤖 AI",
    date: item.pubDate,
    url: item.link
  }));

}
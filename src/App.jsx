import { useState, useEffect } from 'react'
import './App.css'
import axios from "axios"
import Feed from './Feed'

function App() {
  const [articles, setArticles] = useState([])

  console.log(articles);
  

  const getArticles = async () => {
    try {
      const res = await axios.get("http://localhost:4000/")
      setArticles(res.data)
      console.log(res.data);
      
    } catch (error) {
      console.log(error);
      
    }
  }


  useEffect(()=>{
      getArticles();
    }, []);

  return (
    <div className="app">
      <h1 className="title">📰 RSS News Feed</h1>
      <div className="feed-grid">
        {articles.map((item, i) => (
          <Feed key={i} title={item.item.title} link={item.item.link} />
        ))}
      </div>
    </div>
  );
}

export default App

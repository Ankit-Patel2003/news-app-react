import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import NewsCard from './components/NewsCard';
import LocationInput from './components/LocationInput';

const App = () => {
  const [location, setLocation] = useState('Tesla'); // Default keyword
  const [articles, setArticles] = useState([]);

  const fetchNews = async (query) => {
    try {
      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&from=2025-07-07&sortBy=publishedAt&apiKey=6f0bc193cd2b4b8e96d2cdb9de41b7a7`
      );
      const data = await res.json();
      setArticles(data.articles);
      gsap.from('.news-card', { duration: 1, y: 50, opacity: 0, stagger: 0.2 });
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  useEffect(() => {
    fetchNews(location);
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">🗞️ Live News from Your Area</h1>
      <LocationInput setLocation={setLocation} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {articles.map((article, index) => (
          <NewsCard key={index} article={article} />
        ))}
      </div>
    </div>
  );
};

export default App;
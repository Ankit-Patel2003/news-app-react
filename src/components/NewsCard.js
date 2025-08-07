
import React from 'react';

const NewsCard = ({ article }) => {
  return (
    <div className="news-card bg-white shadow-md rounded-lg overflow-hidden p-4">
      <img
        src={article.urlToImage || 'https://via.placeholder.com/300'}
        alt={article.title}
        className="w-full h-48 object-cover rounded"
      />
      <h2 className="text-lg font-semibold mt-2">{article.title}</h2>
      <p className="text-sm text-gray-600 mt-1">{article.description}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-2 text-blue-500 hover:underline"
      >
        Read More →
      </a>
    </div>
  );
};

export default NewsCard;

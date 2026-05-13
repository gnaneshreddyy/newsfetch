import React from 'react';

export default function Card({ articles }) {
  if (!Array.isArray(articles)) {
    return <p className="text-red-500 text-center">Articles is not an array</p>;
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold mb-2">{article.title}</h2>
          <p className="text-sm text-gray-700 mb-2">{article.description || 'No description available.'}</p>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline text-sm"
          >
            Read more
          </a>
        </div>
      ))}
    </div>
  );
}

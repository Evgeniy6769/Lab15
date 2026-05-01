import React from 'react';
import './Article.css';

function Article({ children }) {
  return (
    <article className="article">
      {children}
    </article>
  );
}

export default Article;
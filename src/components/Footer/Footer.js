import React from 'react';
import './Footer.css';

function Footer() {
  const creationDate = '01.05.2026';
  const author = 'Шевцов Евгений Артемович';

  return (
    <footer className="footer">
      <p>Сайт создан: {creationDate}</p>
      <p>Автор: {author}</p>
    </footer>
  );
}

export default Footer;
import React from 'react';
import './Section.css';
import image from './example.jpg'; // Ваша картинка

function Section() {
  return (
    <section className="section">
      <img src={image} alt="Картинка" />
    </section>
  );
}

export default Section;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Section from '../Section/Section';
import Article from '../Article/Article';
import Aside from '../Aside/Aside';
import News from '../pages/News';
import About from '../pages/About';
import Contacts from '../pages/Contacts';
import NotFound from '../pages/NotFound';
import './Main.css';

function Main() {
  return (
    <main className="main">
      <Section />
      <Article>
        <Routes>
          <Route path="/news" element={<News />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Article>
      <Aside />
    </main>
  );
}

export default Main;
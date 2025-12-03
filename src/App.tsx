import React from 'react';
import Header from './components/Header';
import List from './pages/List';
import './App.css';

const App: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <List />
      </main>
    </>
  );
};

export default App;

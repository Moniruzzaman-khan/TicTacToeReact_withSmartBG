import React from 'react';
import '../../index.css';

const BackgroundWrapper = ({ children }) => {

  const spans = Array.from({ length: 200 }, (_, i) => i);

  return (
    <div className="main-container">
      <section>
        {spans.map((i) => (
          <span key={i}></span>
        ))}
        
        <div className="game-content">
          {children}
        </div>
      </section>
    </div>
  );
};

export default BackgroundWrapper;
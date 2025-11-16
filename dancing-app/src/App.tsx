import React, { useState } from 'react';
import './App.css';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [danceStyle, setDanceStyle] = useState('bounce');

  const toggleDance = () => {
    setIsPlaying(!isPlaying);
  };

  const changeDanceStyle = (style: string) => {
    setDanceStyle(style);
    setIsPlaying(true);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>💃 Faça Eles Dançarem! 🕺</h1>
        
        <div className={`image-container ${isPlaying ? danceStyle : ''}`}>
          <img src="/photo.jpg" alt="Dancing" className="dancing-image" />
        </div>

        <div className="controls">
          <button 
            className="control-btn primary"
            onClick={toggleDance}
          >
            {isPlaying ? '⏸️ Pausar' : '▶️ Dançar!'}
          </button>
        </div>

        <div className="dance-styles">
          <h3>Escolha o estilo de dança:</h3>
          <div className="style-buttons">
            <button onClick={() => changeDanceStyle('bounce')} className="style-btn">
              🎾 Pular
            </button>
            <button onClick={() => changeDanceStyle('spin')} className="style-btn">
              🌀 Girar
            </button>
            <button onClick={() => changeDanceStyle('shake')} className="style-btn">
              🔥 Tremer
            </button>
            <button onClick={() => changeDanceStyle('swing')} className="style-btn">
              🎸 Balançar
            </button>
            <button onClick={() => changeDanceStyle('wave')} className="style-btn">
              🌊 Ondular
            </button>
            <button onClick={() => changeDanceStyle('disco')} className="style-btn">
              ✨ Disco
            </button>
            <button onClick={() => changeDanceStyle('robot')} className="style-btn">
              🤖 Robô
            </button>
            <button onClick={() => changeDanceStyle('crazy')} className="style-btn">
              🎉 Maluco
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;

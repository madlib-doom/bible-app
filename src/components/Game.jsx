import { useState, useRef } from 'react';
import { bibleWords } from '../data/bibleWords.js';
import { shuffleLetters } from '../utils/shuffleLetters.js';
import HexLetter from './HexLetter.jsx';
import './Game.css';

function Game() {
  const initializeGame = () => {
    const word = bibleWords[Math.floor(Math.random() * bibleWords.length)];
    return {
      targetWord: word,
      shuffledLetters: shuffleLetters(word)
    };
  };

  const [gameState, setGameState] = useState(initializeGame);
  const [currentGuess, setCurrentGuess] = useState([]);
  const [clickedIndices, setClickedIndices] = useState([]);
  const [usedIndices, setUsedIndices] = useState(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [isIncorrect, setIsIncorrect] = useState(false);
  const letterRefs = useRef({});
  const gridRef = useRef(null);

  const handleLetterClick = (letter, index) => {
    if (usedIndices.has(index) || isComplete || isIncorrect) return;
  
    setCurrentGuess(prev => [...prev, letter]);
    setClickedIndices(prev => [...prev, index]);
    setUsedIndices(prev => new Set([...prev, index]));
  };
  

  const handleClear = () => {
    setCurrentGuess([]);
    setClickedIndices([]);
    setUsedIndices(new Set());
    setIsIncorrect(false);
  };
  

  const handleSubmit = () => {
    if (currentGuess.join('') === gameState.targetWord) {
      setIsComplete(true);
    } else {
      setIsIncorrect(true);
    }
  };
  

  const handleReset = () => {
    setGameState(initializeGame());
    setCurrentGuess([]);
    setClickedIndices([]);
    setUsedIndices(new Set());
    setIsComplete(false);
    setIsIncorrect(false);
  };

  if (isComplete) {
    return (
      <div className="game-container">
        <div className="success-message">
          <h2>Correct! The word was "{gameState.targetWord}"</h2>
          <button onClick={handleReset} className="reset-button">
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <h2>Form the Bible word!</h2>
      
      <div className="hex-grid" ref={gridRef}>
        {gameState.shuffledLetters.map((letter, index) => {
          const totalLetters = gameState.shuffledLetters.length;
          const angle = (index / totalLetters) * 2 * Math.PI - Math.PI / 2;
          const radius = 120;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <div
              key={index}
              ref={el => letterRefs.current[index] = el}
              className="letter-wrapper"
              style={{
                position: 'absolute',
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <HexLetter
                letter={letter}
                isUsed={usedIndices.has(index)}
                isSelected={clickedIndices.includes(index)}
                onClick={() => handleLetterClick(letter, index)}
              />
            </div>
          );
        })}
        {clickedIndices.map((index, i) => {
          if (i === 0) return null;
          const prevIndex = clickedIndices[i - 1];
          const fromEl = letterRefs.current[prevIndex];
          const toEl = letterRefs.current[index];
          
          if (!fromEl || !toEl) return null;
          
          const fromRect = fromEl.getBoundingClientRect();
          const toRect = toEl.getBoundingClientRect();
          const gridRect = gridRef.current?.getBoundingClientRect();
          
          if (!gridRect) return null;
          
          const fromX = fromRect.left + fromRect.width / 2 - gridRect.left;
          const fromY = fromRect.top + fromRect.height / 2 - gridRect.top;
          const toX = toRect.left + toRect.width / 2 - gridRect.left;
          const toY = toRect.top + toRect.height / 2 - gridRect.top;
          
          const length = Math.sqrt(Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2));
          const angle = Math.atan2(toY - fromY, toX - fromX) * 180 / Math.PI;
          
          return (
            <div
              key={`line-${prevIndex}-${index}`}
              className="connection-line"
              style={{
                left: `${fromX}px`,
                top: `${fromY}px`,
                width: `${length}px`,
                transform: `rotate(${angle}deg)`,
              }}
            />
          );
        })}
      </div>

      <div className={`word-formation ${isIncorrect ? 'incorrect' : ''}`}>
        <div className="word-label">Current Guess:</div>
        <div className="current-word">
          {currentGuess.length === 0 ? (
            <span className="empty-hint">Click letters above to form a word</span>
          ) : (
            <span className="word-text">{currentGuess.join('')}</span>
          )}
        </div>
        {isIncorrect && (
          <div className="error-message">
            Incorrect! Clear and try again.
          </div>
        )}
      </div>


      <div className="guess-section">
        <div className="button-group">
          <button onClick={handleSubmit} className="btn btn-submit" disabled={currentGuess.length === 0}>
            Submit
          </button>
          <button onClick={handleClear} className="btn btn-clear">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default Game;


function HexLetter({ letter, isUsed, onClick }) {
  return (
    <button
      className={`hex-letter${isUsed ? ' used' : ''}`}
      onClick={onClick}
      disabled={isUsed}
    >
      {letter}
    </button>
  );
}

export default HexLetter;


function HexLetter({ letter, isUsed, isSelected, onClick }) {
  return (
    <button
      className={`hex-letter${isUsed ? ' used' : ''}${isSelected ? ' selected' : ''}`}
      onClick={onClick}
      disabled={isUsed}
      data-index={letter}
    >
      {letter}
    </button>
  );
}

export default HexLetter;


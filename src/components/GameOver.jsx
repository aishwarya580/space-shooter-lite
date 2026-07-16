function GameOver({ score, playAgain, exitGame }) {
  return (
    <div className="game-over">
      <h2>🎮 Game Over 🎮</h2>
      <p>Your score: {score}</p>
      <div className="game-over-actions">
        <button onClick={playAgain}>Play Again</button>
        <button onClick={exitGame}>Exit</button>
      </div>
    </div>
  );
}

export default GameOver;

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTicTacToe } from "./hooks/useTicTacToe";
import Button from "./components/Button";
import Square from "./components/Square";

// RuleBox component for showing game rules with fade + typing effect
function useTypingEffect(textLines, speed = 50) {
  const [displayedText, setDisplayedText] = useState(
    Array(textLines.length).fill("")
  );
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= textLines.length) return;

    if (charIndex < textLines[lineIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => {
          const newText = [...prev];
          newText[lineIndex] += textLines[lineIndex][charIndex];
          return newText;
        });
        setCharIndex((ci) => ci + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setLineIndex((li) => li + 1);
        setCharIndex(0);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, lineIndex, speed, textLines]);

  return displayedText;
}

function RuleBox() {
  const rulesLines = [
    "👉 In Normal Mode, you can choose to play as 1st Player (X) or 2nd Player (O).",
    "👉 In AI Mode, you always play as 1st Player (X). The AI will play as O.",
    "👉 Now For Normal Mode.......",
  ];

  const displayedRules = useTypingEffect(rulesLines, 35);

  return (
    <div
      className="rule-box"
      style={{
        maxWidth: 400,
        margin: "1.5rem auto",
        padding: "1.2rem 1.8rem",
        background: "#222",
        borderRadius: 12,
        color: "#eee",
        boxShadow: "0 0 20px #f107a3aa",
        fontFamily: "Consolas, monospace",
        textAlign: "left",
        userSelect: "none",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          color: "#f107a3",
          textShadow: "0 0 6px #f107a3cc",
          marginBottom: "1rem",
          fontSize: "1.6rem",
          fontWeight: "700",
        }}
      >
        Game Rules
      </motion.h2>

      <div
        style={{
          fontSize: 16,
          lineHeight: 1.6,
          minHeight: 72,
          whiteSpace: "pre-line",
          letterSpacing: 0.5,
        }}
      >
        {displayedRules.map((line, i) => (
          <p key={i} style={{ marginBottom: "0.5rem" }}>
            {line}
            <span className="cursor" style={{ opacity: 1 }}>
              {i === displayedRules.length - 1 && line.length < rulesLines[i].length
                ? "|"
                : ""}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [playerSymbol, setPlayerSymbol] = useState(null); // Player chooses 'x' or 'o'

  // Pass playerSymbol to your hook if needed (modify hook accordingly)
  const {
    squares,
    turn,
    winner,
    isAiMode,
    difficulty,
    updateSquares,
    resetGame,
    toggleAiMode,
    changeDifficulty,
  } = useTicTacToe(/* pass playerSymbol if your hook supports it */);

  // When player picks their symbol
  function chooseSymbol(symbol) {
    setPlayerSymbol(symbol);
    resetGame(); // Reset game to start fresh with new choice
  }

  return (
    <div
      className="tic-tac-toe"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      {/* Show rules box only before player chooses */}
      {!playerSymbol && <RuleBox />}

      {/* Symbol selection buttons only before player chooses */}
      {!playerSymbol && (
        <div
          className="tic-tac-toe symbol-select"
          style={{ marginTop: 20, textAlign: "center" }}
        >
          <h1>Choose Your Symbol</h1>
          <div
            className="symbol-buttons"
            style={{
              display: "flex",
              gap: 20,
              justifyContent: "center",
              marginTop: 12,
            }}
          >
            <button onClick={() => chooseSymbol("x")} className="choose-x">
              Play as X  1st Player
            </button>
            <button onClick={() => chooseSymbol("o")} className="choose-o">
              Play as O  2nd Player
            </button>
          </div>
        </div>
      )}

      {/* Show game UI only after player chooses */}
      {playerSymbol && (
        <>
          <h1>
            TIC-TAC-TOE GAME
            {isAiMode
              ? ` (AI Mode Activated - ${
                  difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
                } Level)`
              : ""}
          </h1>
          <div className="game-controls">
            <Button
              resetGame={() => {
                resetGame();
                setPlayerSymbol(null); // Allow player to re-choose symbol on reset
              }}
              text="Reset Game"
            />
            <button onClick={toggleAiMode} className="ai-toggle">
              {isAiMode ? "Disable AI" : "Enable AI"}
            </button>
            {isAiMode && (
              <button onClick={changeDifficulty} className="difficulty-toggle">
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </button>
            )}
          </div>
          <div className="game">
            {Array.from("012345678").map((ind) => (
              <Square
                key={ind}
                ind={ind}
                updateSquares={updateSquares}
                clsName={squares[ind]}
              />
            ))}
          </div>
          <div className={`turn ${turn === "x" ? "left" : "right"}`}>
            <Square clsName="x" />
            <Square clsName="o" />
          </div>
          <AnimatePresence>
            {winner && (
              <motion.div
                key={"parent-box"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="winner"
              >
                <motion.div
                  key={"child-box"}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{
                    scale: 0,
                    opacity: 0,
                  }}
                  className="text"
                >
                  <motion.h2
                    initial={{
                      scale: 0,
                      y: 100,
                    }}
                    animate={{
                      scale: 1,
                      y: 0,
                      transition: {
                        y: {
                          delay: 0.7,
                        },
                        duration: 0.7,
                      },
                    }}
                  >
                    {winner === "x | o"
                      ? "Tie :/"
                      : winner === playerSymbol
                      ? "Congrats 😍 Proma. You Win!"
                      : "😭 Your Opponent Wins!"}
                  </motion.h2>
                  <motion.div
                    initial={{
                      scale: 0,
                    }}
                    animate={{
                      scale: 1,
                      transition: {
                        delay: 1.3,
                        duration: 0.2,
                      },
                    }}
                    className="win"
                  >
                    {winner === "x | o" ? (
                      <>
                        <Square clsName="x" />
                        <Square clsName="o" />
                      </>
                    ) : (
                      <>
                        <Square clsName={winner} />
                      </>
                    )}
                  </motion.div>
                  <motion.div
                    initial={{
                      scale: 0,
                    }}
                    animate={{
                      scale: 1,
                      transition: {
                        delay: 1.5,
                        duration: 0.3,
                      },
                    }}
                  >
                    <Button
                      resetGame={() => {
                        resetGame();
                        setPlayerSymbol(null); // Reset symbol choice on play again
                      }}
                      text="Play Again"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default App;

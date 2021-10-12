import React, { useState } from "react";
import { validateWinner } from "../utils/logics";
import Box from "./Box";

const Board = () => {
  const [moves, setMoves] = useState(Array(9).fill(""));
  const [turns, setTurns] = useState("X");
  const switchTurn = () => setTurns(turns === "X" ? "O" : "X");

  const onPlayerClick = (index) => {
    const _moves = moves.slice();
    if (validateWinner(moves) || moves[index]) {
      return;
    }
    _moves[index] = turns;
    setMoves(_moves);
    switchTurn();
  };

  const winner = validateWinner(moves);
  let status;
  if (winner) {
    status = "Winner is " + winner;
  } else {
    status = "Next player is " + turns;
  }

  const renderBox = (index) => {
    return (
      <Box
        className="border border-5"
        status={moves[index]}
        onClick={() => onPlayerClick(index)}
      />
    );
  };

  return (
    <div className="board">
      <div>{status}</div>
      <div className="row">
        {renderBox(0)}
        {renderBox(1)}
        {renderBox(2)}
      </div>
      <div className="row">
        {renderBox(3)}
        {renderBox(4)}
        {renderBox(5)}
      </div>
      <div className="row">
        {renderBox(6)}
        {renderBox(7)}
        {renderBox(8)}
      </div>
    </div>
  );
};

export default Board;

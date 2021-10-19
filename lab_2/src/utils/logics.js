export const validateWinner = (moves) => {
  const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < winningLines.length; i++) {
    const [ia, ib, ic] = winningLines[i];
    if (moves[ia] === moves[ib] && moves[ib] === moves[ic]) {
      return moves[ia];
    }
  }
  return "";
};

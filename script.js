/* Desenvolva seu código abaixo */

function playRockPaperScissor(player1, player2) {
  if (player1 === player2) {
    return "Empate!";
  }

  const winsAgainst = {
    Pedra: "Tesoura",
    Tesoura: "Papel",
    Papel: "Pedra",
  };

  return winsAgainst[player1] === player2
    ? "Jogador 1 venceu!"
    : "Jogador 2 venceu!";
}

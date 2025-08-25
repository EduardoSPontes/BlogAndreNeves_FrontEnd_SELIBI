// Seleciona todos os cards
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    // Preenche o modal com os dados do card clicado
    document.getElementById("modal-title").innerText = card.dataset.title;
    document.getElementById("modal-desc").innerText = card.dataset.desc;

    // Exibe o modal
    document.getElementById("modal").style.display = "flex";
  });
});

// Fecha o modal ao clicar no "X"
document.getElementById("close").addEventListener("click", () => {
  document.getElementById("modal").style.display = "none";
});

// Fecha o modal ao clicar fora dele
window.addEventListener("click", (e) => {
  if (e.target.id === "modal") {
    document.getElementById("modal").style.display = "none";
  }
});

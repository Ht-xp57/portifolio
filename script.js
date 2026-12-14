// ===== Botão de tema claro/escuro =====
// Pega o botão pelo id definido no HTML
const botaoTema = document.getElementById("botao-tema");

// Quando o botão é clicado, liga ou desliga a classe "escuro" no body.
// O CSS usa essa classe para trocar as cores da página.
botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  // Troca o ícone conforme o tema atual
  const temaEscuroAtivo = document.body.classList.contains("escuro");
  botaoTema.textContent = temaEscuroAtivo ? "☀️" : "🌙";
});

// ===== Ano automático no rodapé =====
// Pega o ano atual do computador e mostra no rodapé,
// assim nunca fica um ano antigo escrito na página.
document.getElementById("ano").textContent = new Date().getFullYear();

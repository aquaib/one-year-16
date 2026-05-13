const dataInicio = new Date("2025-05-16T00:00:00");

/* ========================= */
/* 💖 CONTADOR */
/* ========================= */

function atualizarContador() {
  const agora = new Date();
  const diff = agora - dataInicio;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  const el = document.getElementById("contador");

  if (el) {
    el.innerText =
      `✨ Te beijando faz: ${dias} dias, ${horas}h, ${minutos}m e ${segundos}s 💕`;
  }
}

setInterval(atualizarContador, 1000);
atualizarContador();
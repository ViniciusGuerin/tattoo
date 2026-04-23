document.addEventListener('DOMContentLoaded', () => {

  // ===== CARROSSEL DE VÍDEOS =====
  const videosCarrossel = document.getElementById("videosCarrossel");
  const videosPrev = document.getElementById("videosPrev");
  const videosNext = document.getElementById("videosNext");

  if (videosCarrossel && videosPrev && videosNext) {
    const scrollValor = 340;

    videosPrev.addEventListener("click", () => {
      videosCarrossel.scrollBy({
        left: -scrollValor,
        behavior: "smooth"
      });
    });

    videosNext.addEventListener("click", () => {
      videosCarrossel.scrollBy({
        left: scrollValor,
        behavior: "smooth"
      });
    });
  }


  // ===== CARROSSEL DE PREÇOS =====
  const precosCarrossel = document.getElementById("precosCarrossel");
  const precosPrev = document.getElementById("precosPrev");
  const precosNext = document.getElementById("precosNext");

  if (precosCarrossel && precosPrev && precosNext) {
    const scrollPreco = 320;

    precosPrev.addEventListener("click", () => {
      precosCarrossel.scrollBy({
        left: -scrollPreco,
        behavior: "smooth"
      });
    });

    precosNext.addEventListener("click", () => {
      precosCarrossel.scrollBy({
        left: scrollPreco,
        behavior: "smooth"
      });
    });
  }


  // ===== MENU MOBILE =====
  const menuMobile = document.getElementById("menuMobile");
  const menu = document.getElementById("menu");

  if (menuMobile && menu) {
    menuMobile.addEventListener("click", () => {
      menu.classList.toggle("ativo");
    });
  }

});
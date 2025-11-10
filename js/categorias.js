const btnMenus = document.querySelectorAll(".btn-menu");

btnMenus.forEach((btn) => {
  btn.addEventListener("click", () => {
    const categoria = btn.nextElementSibling; // usado para ter listas individuais e melhorar a escalabilidade do site, isso basicamente pega a lista nao ordenada que está abaixo de cada botão podendo alterar o conteúdo de cada um conforme necessário
    const ativo = btn.classList.contains("ativo");

    document.querySelectorAll(".btn-menu").forEach((btnRemove) => btnRemove.classList.remove("ativo"));
    document.querySelectorAll(".categoria").forEach((categorias) => (categorias.style.display = "none"));

    if (!ativo) {
      btn.classList.add("ativo");
      categoria.style.display = "flex";
    }
  });
});

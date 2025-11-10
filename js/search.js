const form = document.querySelector("#form-avanti");
const input = document.querySelector("#input-navbar");
const btnSearch = document.querySelector("#btn-search");
const res = document.querySelector("#res-search");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // para resetar o evento de reload
    const assunto = input.value;

    
    res.textContent = `"Você buscou por: ${assunto}"`;
    res.style.display = "block";
    
    if (assunto === "") {
        res.style.display = "none";
    } // faz com que ao clicar novamente na lupa não fique a mensagem embaixo sem o assunto nem o bloco

    input.value = "";
    
});
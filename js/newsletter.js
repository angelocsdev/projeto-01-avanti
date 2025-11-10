const formNewsletter = document.querySelector(".newsletter-form");

formNewsletter.addEventListener("submit", (e) => {
    e.preventDefault(); // a página não vai fazer reload
    console.log("Formulário Enviado!")

    formNewsletter.reset(); // reseta o form após o envio
})
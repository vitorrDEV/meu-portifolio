// ===============================
// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// ===============================

const formulario = document.getElementById("formContato");

if (formulario) {

    const campos = {
        nome: document.getElementById("nome"),
        email: document.getElementById("email"),
        assunto: document.getElementById("assunto"),
        mensagem: document.getElementById("mensagem")
    };

    const statusEnvio = document.getElementById("statusEnvio");

    function mostrarErro(campo, mostrar) {
        const erro = document.getElementById(`erro-${campo}`);
        const input = campos[campo];

        if (erro) erro.classList.toggle("visivel", mostrar);
        if (input) input.classList.toggle("campo-erro", mostrar);
    }

    function validarCampos() {

        let valido = true;

        const nome = campos.nome.value.trim();
        const email = campos.email.value.trim();
        const assunto = campos.assunto.value.trim();
        const mensagem = campos.mensagem.value.trim();

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        mostrarErro("nome", nome === "");
        if (nome === "") valido = false;

        mostrarErro("email", email === "" || !regexEmail.test(email));
        if (email === "" || !regexEmail.test(email)) valido = false;

        mostrarErro("assunto", assunto === "");
        if (assunto === "") valido = false;

        mostrarErro("mensagem", mensagem.length < 10);
        if (mensagem.length < 10) valido = false;

        return valido;
    }

    // remove o destaque de erro assim que a pessoa corrige o campo
    Object.keys(campos).forEach((chave) => {
        campos[chave].addEventListener("input", () => {
            mostrarErro(chave, false);
        });
    });

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        statusEnvio.classList.remove("visivel", "sucesso", "erro");

        if (!validarCampos()) {
            statusEnvio.textContent = "Verifique os campos destacados abaixo.";
            statusEnvio.classList.add("visivel", "erro");
            return;
        }

        const botaoEnviar = formulario.querySelector("button[type='submit']");
        const textoOriginal = botaoEnviar.textContent;

        botaoEnviar.disabled = true;
        botaoEnviar.textContent = "Enviando...";

        // Aqui entraria a chamada real para um backend/serviço de e-mail
        // (ex.: EmailJS, Formspree, ou uma API própria). Por enquanto,
        // simulamos o envio para demonstrar o fluxo completo.
        setTimeout(() => {

            statusEnvio.textContent = "Mensagem enviada com sucesso! Em breve retorno o contato.";
            statusEnvio.classList.add("visivel", "sucesso");

            formulario.reset();
            botaoEnviar.disabled = false;
            botaoEnviar.textContent = textoOriginal;

        }, 900);

    });

}

// ===============================
// MENU MOBILE
// ===============================

const menu = document.getElementById("menu");
const menuMobile = document.getElementById("menuMobile");

if (menuMobile && menu) {

    menuMobile.addEventListener("click", () => {

        const aberto = menu.classList.toggle("ativo");

        menuMobile.setAttribute("aria-expanded", aberto ? "true" : "false");
        menuMobile.innerHTML = aberto
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    // fecha o menu ao clicar em um link (mobile)
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("ativo");
            menuMobile.setAttribute("aria-expanded", "false");
            menuMobile.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

}

// ===============================
// BOTÃO VOLTAR AO TOPO
// ===============================

const btnTopo = document.getElementById("topo");

if (btnTopo) {

    window.addEventListener("scroll", () => {

        btnTopo.style.display = window.scrollY > 300 ? "flex" : "none";

    });

    btnTopo.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===============================
// ANIMAÇÃO DOS CARDS AO ROLAR A TELA
// ===============================

const cards = document.querySelectorAll(".card");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
        }

    });

}, {
    threshold: 0.2
});

cards.forEach((card) => observador.observe(card));

// Observação: o efeito de hover dos botões (.botao) é controlado
// somente via CSS (:hover em style.css) para evitar que o JavaScript
// sobrescreva o "transform" e deixe o botão com aparência "torta"
// durante a transição.

// ===============================
// MODAL DE IMAGEM (usado em projetos.html)
// ===============================

function abrirModal(imagem) {

    const modal = document.getElementById("modal");
    const img = document.getElementById("imgModal");

    if (!modal || !img) return;

    modal.style.display = "flex";
    img.src = imagem;
}

function fecharModal() {

    const modal = document.getElementById("modal");
    if (modal) modal.style.display = "none";
}

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharModal();
});

// evita que o clique na própria imagem feche o modal
document.addEventListener("DOMContentLoaded", () => {
    const imgModal = document.getElementById("imgModal");
    if (imgModal) {
        imgModal.addEventListener("click", (e) => e.stopPropagation());
    }
});

// ===============================
// MENSAGEM NO CONSOLE
// ===============================

console.log("Portfólio carregado com sucesso!");

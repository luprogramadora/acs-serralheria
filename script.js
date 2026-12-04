
// MENU RESPONSIVO

const botaoMenu = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");

function fecharMenu() {
    menu.classList.remove("ativo");
        botaoMenu.textContent = "☰";
            botaoMenu.setAttribute("aria-expanded", "false");
                botaoMenu.setAttribute("aria-label", "Abrir menu");
                }

                botaoMenu.addEventListener("click", () => {
                    const aberto = menu.classList.toggle("ativo");

                        botaoMenu.textContent = aberto ? "✕" : "☰";

                            botaoMenu.setAttribute("aria-expanded", aberto);
                                botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
                                });

                                // FECHAR MENU AO CLICAR EM UM LINK

                                document.querySelectorAll(".menu a").forEach(link => {
                                    link.addEventListener("click", fecharMenu);
                                    });

                                    // FECHAR MENU AO CLICAR FORA

                                    document.addEventListener("click", evento => {
                                        if (!evento.target.closest(".cabecalho")) {
                                                fecharMenu();
                                                    }
                                                    });

                                                    // FECHAR MENU COM ESC

                                                    document.addEventListener("keydown", evento => {
                                                        if (evento.key === "Escape") {
                                                                fecharMenu();
                                                                    }
                                                                    });

                                                                    // ANIMAÇÕES AO ROLAR A PÁGINA

                                                                    const elementos = document.querySelectorAll(
                                                                        ".card-servico, .foto-projeto, .sobre-conteudo, .diferenciais-grid div"
                                                                        );

                                                                        if (
                                                                            "IntersectionObserver" in window &&
                                                                                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                                                                                ) {
                                                                                    const observador = new IntersectionObserver(entradas => {
                                                                                            entradas.forEach(entrada => {
                                                                                                        if (entrada.isIntersecting) {
                                                                                                                        entrada.target.animate(
                                                                                                                                            [
                                                                                                                                                                    { opacity: 0, transform: "translateY(25px)" },
                                                                                                                                                                                            { opacity: 1, transform: "translateY(0)" }
                                                                                                                                                                                                                ],
                                                                                                                                                                                                                                    {
                                                                                                                                                                                                                                                            duration: 650,
                                                                                                                                                                                                                                                                                    easing: "ease-out"
                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        );

                                                                                                                                                                                                                                                                                                                                        observador.unobserve(entrada.target);
                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                            });
                                                                                                                                                                                                                                                                                                                                                                }, { threshold: 0.15 });

                                                                                                                                                                                                                                                                                                                                                                    elementos.forEach(elemento => {
                                                                                                                                                                                                                                                                                                                                                                            observador.observe(elemento);
                                                                                                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                              //  GALERIA INTERATIVA

const fotos = document.querySelectorAll(".foto-projeto");
const lightbox = document.getElementById("lightbox");
const fotoAmpliada = document.getElementById("foto-ampliada");
const legenda = document.getElementById("legenda-foto");

let indiceAtual = 0;

function abrirFoto(indice) {
    indiceAtual = (indice + fotos.length) % fotos.length;

    const imagem = fotos[indiceAtual].querySelector("img");

    fotoAmpliada.src = imagem.src;
    fotoAmpliada.alt = imagem.alt;
    legenda.textContent = imagem.alt;

    lightbox.classList.add("aberta");
    document.body.style.overflow = "hidden";
}

function fecharFoto() {
    lightbox.classList.remove("aberta");
    document.body.style.overflow = "";
}

fotos.forEach((foto, indice) => {
    foto.addEventListener("click", () => {
        abrirFoto(indice);
    });
});

document.getElementById("fechar-foto")
    .addEventListener("click", fecharFoto);

document.getElementById("foto-anterior")
    .addEventListener("click", () => {
        abrirFoto(indiceAtual - 1);
    });

document.getElementById("proxima-foto")
    .addEventListener("click", () => {
        abrirFoto(indiceAtual + 1);
    });

lightbox.addEventListener("click", evento => {
    if (evento.target === lightbox) {
        fecharFoto();
    }
});

document.addEventListener("keydown", evento => {
    if (!lightbox.classList.contains("aberta")) return;

    if (evento.key === "Escape") fecharFoto();

    if (evento.key === "ArrowLeft") {
        abrirFoto(indiceAtual - 1);
    }

    if (evento.key === "ArrowRight") {
        abrirFoto(indiceAtual + 1);
    }
});
// EFEITO MÁQUINA DE ESCREVER

document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.getElementById("texto-digitando");

    if (!titulo) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const texto = titulo.textContent.trim();
    let posicao = 0;

    titulo.textContent = "";
    titulo.classList.add("digitando");

    function digitarTexto() {
        if (posicao < texto.length) {
            titulo.textContent += texto.charAt(posicao);
            posicao++;
            setTimeout(digitarTexto, 65);
        } else {
            titulo.classList.remove("digitando");
        }
    }

    digitarTexto();
});

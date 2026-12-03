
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
                                                                                                                                                                                                                                                                                                                                                                                
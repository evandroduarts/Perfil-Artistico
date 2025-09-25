const navSlide = () => {
    // Seleciona os elementos do menu
    const burger = document.getElementById('mobile-menu');
    const nav = document.getElementById('nav-list');
    const navLinks = document.querySelectorAll('#nav-list li');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            // 1. Alternar a classe 'active' para exibir/ocultar a navegação
            nav.classList.toggle('active');

            // 2. Animação dos links (só acontece quando o menu abre)
            navLinks.forEach((link, index) => {
                if (nav.classList.contains('active')) {
                    // Adiciona um pequeno atraso para cada link
                    link.style.transition = `opacity 0.5s ease-in-out ${index / 7 + 0.3}s`;
                } else {
                    link.style.transition = 'none'; // Reseta a transição ao fechar
                }
            });
            
            // 3. Animação do Hamburger (transforma em Cruz)
            burger.classList.toggle('toggle');
        });

        // 4. Fechar menu ao clicar em um link (para melhor UX em mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                burger.classList.remove('toggle');
            });
        });
    }
}

// Inicializa a função de navegação
document.addEventListener('DOMContentLoaded', navSlide);
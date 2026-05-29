/* ========================================
   FUNCIONALIDADES PRINCIPAIS
   ======================================== */

// Menu Mobile - Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar-container')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/* ========================================
   ANIMAÇÕES - SCROLL REVEAL
   ======================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Opcional: parar de observar após animação
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos os elementos com fade-in-on-scroll
const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
fadeElements.forEach(el => observer.observe(el));

/* ========================================
   EFEITO DE SCROLL NA NAVEGAÇÃO
   ======================================== */

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Adicionar sombra quando scrollar
    if (scrollTop > 10) {
        navbar.style.boxShadow = '0 4px 15px rgba(78, 111, 58, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(78, 111, 58, 0.1)';
    }

    lastScrollTop = scrollTop;
});

/* ========================================
   SMOOTH SCROLL BEHAVIOR (Fallback)
   ======================================== */

// Para navegadores que não suportam scroll-behavior: smooth no CSS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ========================================
   EFEITO PARALLAX LEVE NO HERO
   ======================================== */

const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    
    if (scrollPosition < window.innerHeight) {
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    }
});

/* ========================================
   ANIMAÇÃO DE NÚMEROS (Counter)
   ======================================== */

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

/* ========================================
   INTERATIVIDADE NOS CARDS
   ======================================== */

const cards = document.querySelectorAll('.about-card, .solution-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ========================================
   MODO ESCURO (Opcional - Futuro)
   ======================================== */

function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (!darkModeToggle) return;

    // Verificar preferência salva
    const darkMode = localStorage.getItem('darkMode');
    
    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }

    darkModeToggle.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.setItem('darkMode', 'disabled');
        }
    });
}

// Inicializar modo escuro quando disponível
window.addEventListener('DOMContentLoaded', initDarkMode);

/* ========================================
   VALIDAÇÃO DE FORMULÁRIO (Futuro)
   ======================================== */

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#e74c3c';
                    isValid = false;
                } else {
                    input.style.borderColor = '#89A74D';
                }
            });
            
            if (isValid) {
                console.log('Formulário validado com sucesso');
                // Aqui você pode enviar os dados
                form.submit();
            }
        });
    });
}

window.addEventListener('DOMContentLoaded', initFormValidation);

/* ========================================
   FUNÇÃO DE SCROLL SUAVE PARA BOTÕES
   ======================================== */

function setupScrollButtons() {
    const buttons = document.querySelectorAll('button[onclick*="scrollIntoView"]');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Já tratado no HTML, mas aqui como exemplo
            console.log('Botão clicado:', button.textContent);
        });
    });
}

window.addEventListener('DOMContentLoaded', setupScrollButtons);

/* ========================================
   DETECTAR VISIBILIDADE DE ELEMENTOS
   ======================================== */

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= window.innerHeight &&
        rect.bottom >= 0
    );
}

/* ========================================
   ADICIONAR CLASSE ATIVA NA NAVEGAÇÃO
   ======================================== */

function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

window.addEventListener('DOMContentLoaded', updateActiveNav);

/* ========================================
   PERFORMANCE - LAZY LOADING
   ======================================== */

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

window.addEventListener('DOMContentLoaded', initLazyLoading);

/* ========================================
   TOAST NOTIFICATION (Utilitário)
   ======================================== */

function showToast(message, type = 'success', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#4E6F3A' : '#e74c3c'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInToast 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/* ========================================
   ADICIONAR ESTILOS DE ANIMAÇÃO TOAST
   ======================================== */

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInToast {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutToast {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .nav-menu a.active {
        color: var(--verde-medio);
        font-weight: 600;
    }
`;

document.head.appendChild(style);

/* ========================================
   INICIALIZAÇÃO GERAL
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 Site Agrinho 2026 carregado com sucesso!');
    console.log('Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente');
    
    // Verificar se o navegador suporta as APIs necessárias
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver não suportado neste navegador');
    }

    if (!('localStorage' in window)) {
        console.warn('localStorage não suportado neste navegador');
    }
});

/* ========================================
   FUNÇÕES UTILITÁRIAS
   ======================================== */

// Função para throttle (limitar chamadas de função)
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Função para debounce (esperar antes de executar)
function debounce(func, delay) {
    let inDebounce;
    return function() {
        const args = arguments;
        const context = this;
        clearTimeout(inDebounce);
        inDebounce = setTimeout(() => func.apply(context, args), delay);
    }
}

// Aplicar throttle no scroll
window.addEventListener('scroll', throttle(() => {
    // Ações de scroll otimizadas aqui
}, 100));

/* ========================================
   ACESSIBILIDADE - SUPORTE A TECLADO
   ======================================== */

document.addEventListener('keydown', (e) => {
    // Fechar menu mobile com ESC
    if (e.key === 'Escape' && hamburger && hamburger.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ========================================
   DETECÇÃO DE CONEXÃO
   ======================================== */

window.addEventListener('online', () => {
    showToast('✅ Conexão restaurada', 'success');
});

window.addEventListener('offline', () => {
    showToast('⚠️ Sem conexão com internet', 'error');
});

/* ========================================
   SUPORTE PARA MODO PRINT
   ======================================== */

window.addEventListener('beforeprint', () => {
    console.log('Preparando para impressão...');
});

window.addEventListener('afterprint', () => {
    console.log('Impressão concluída');
});

/* ========================================
   FIM DO ARQUIVO
   ======================================== */

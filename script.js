// script.js - Versão Aprimorada

// Dicionário de traduções
const translations = {
    pt: {
        // Navegação
        "nav.home": "Início",
        "nav.about": "Sobre Nós",
        "nav.services": "Serviços",
        "nav.destinations": "Destinos",
        "nav.contact": "Contacte-nos",
        
        // Hero Slider
        "slide1.title": "Carga Aérea Doméstica e Internacional",
        "slide1.description": "Transporte rápido e seguro para qualquer destino. Sua carga nas mãos de especialistas.",
        "slide1.button": "Solicitar Orçamento",
        
        "slide2.title": "Encomendas e Correios na Sua Porta",
        "slide2.description": "Entregamos suas encomendas com agilidade e precisão, onde você estiver.",
        "slide2.button": "Rastrear Encomenda",
        
        "slide3.title": "Em Todo Lugar, a Todo Momento",
        "slide3.description": "Nossa rede de logística abrange mais de 150 países, sempre ao seu dispor.",
        "slide3.button": "Conhecer Destinos",
        
        "slide4.title": "Mudanças com Segurança e Confiança",
        "slide4.description": "Descanse, que nós tratamos da sua mudança com todo cuidado e profissionalismo.",
        "slide4.button": "Agendar Mudança",
        
        // Sobre Nós
        "about.title": "Sobre Nós",
        "about.subtitle": "Conectando Moçambique ao mundo desde 2017",
        "about.description": "A MZ Express, S.A, é uma empresa Moçambicana de logística especializada no frete aéreo, marítimo e rodoviário. Fundada em dezembro de 2017 com o objectivo de melhor servir o mercado nacional e internacional pois, exportamos para mais de 150 países. Contamos com profissionais altamente qualificados e experientes com capacidade de assistir em qualquer tipo de operação focando-se na satisfação do cliente.",
        
        "mission.title": "Missão",
        "mission.description": "Criamos soluções de transporte de carga e de logística proporcionando a melhor qualidade do mercado sem nos desviar do principal objectivo que é a satisfação do cliente",
        
        "vision.title": "Visão",
        "vision.description": "Ser uma referencia no mercado de transporte de carga e de logística em Moçambique, maximizando a eficiencia produtiva e satisfação ao cliente",
        
        "values.title": "Valores",
        "values.item1": "Ética",
        "values.item2": "Compromisso",
        "values.item3": "Team Work",
        "values.item4": "Inovação",
        "values.item5": "Responsabilidade Social",
        
        // Serviços
        "services.title": "Nossos Serviços",
        "services.subtitle": "Soluções logísticas completas para suas necessidades",
        "services.button": "Saiba Mais",
        
        "services.air.title": "Frete Aéreo",
        "services.air.description": "A globalização dos mercados internacionais requer que conte com o melhor aliado para transportar os seus produtos por via aérea, ao melhor preço e com a maior eficiência.",
        
        "services.sea.title": "Frete Marítimo",
        "services.sea.description": "Oferecemos soluções de transporte marítimo de Moçambique para o Mundo ao preço mais baixo do mercado. Incluímos contentores completos (FCL) e grupagem (LCL).",
        
        "services.road.title": "Frete Rodoviário",
        "services.road.description": "Temos todo o tipo de soluções para o envio de carga rodoviária, desde correio expresso até carga perigosa. Operamos em todo o país e em países da região.",
        
        "services.express.title": "Correio Expresso",
        "services.express.description": "Oferecemos serviços de transporte de correspondência e encomendas expressas para todo o mundo. Garantimos a entrega rápida e segura de seus pacotes e documentos.",
        
        "services.perishable.title": "Carga Perecível",
        "services.perishable.description": "Oferecemos as melhores soluções de transporte de carga perecível de Moçambique para o mundo, incluindo carga com controlo de temperatura para produtos alimentares.",
        
        "services.storage.title": "Armazenamento",
        "services.storage.description": "Foi a pensar na segurança da sua mercadoria que criamos soluções de armazenamento, consolidação, empacotamento e etiquetagem para curta e longa duração.",
        
        "services.consulting.title": "Consultoria de Logística e Serviços Adicionais",
        "services.consulting.item1": "Rastreamento da carga",
        "services.consulting.item2": "Despachos e trâmites aduaneiros",
        "services.consulting.item3": "Seguro de transporte de mercadorias",
        "services.consulting.item4": "Legalização de documentos e obtenção de certificados oficiais",
        "services.consulting.item5": "Consultoria",
        "services.consulting.item6": "Voos Charters de Carga e de Passageiros",
        
        "services.special.title": "Transportamos Também",
        "services.special.item1": "Carga valiosa",
        "services.special.item2": "Carga vulnerável",
        "services.special.item3": "Animais vivos",
        "services.special.item4": "Restos mortais",
        "services.special.item5": "Carga perigosa",
        
        // Destinos
        "destinations.title": "Destinos",
        "destinations.subtitle": "Com a nossa vasta rede de parceiros e companhias aéreas fazemos chegar a sua mercadoria a vários cantos do mundo. Contamos com uma equipa operacional altamente qualificada e focada no cliente, com capacidade para oferecer todo o tipo de solução logística e de forma eficiente.",
        "destinations.countries": "Países Alcançados",
        "destinations.support": "Suporte ao Cliente",
        "destinations.clients": "Clientes Satisfeitos",
        
        // Contactos
        "contact.title": "Contacte-nos",
        "contact.subtitle": "Entre em contato para mais informações sobre nossos serviços e tarifas",
        
        "contact.form.name": "Nome Completo",
        "contact.form.email": "E-mail",
        "contact.form.phone": "Telefone",
        "contact.form.service": "Serviço de Interesse",
        "contact.form.message": "Mensagem",
        "contact.form.button": "Enviar Mensagem",
        
        "contact.services.air": "Frete Aéreo",
        "contact.services.sea": "Frete Marítimo",
        "contact.services.road": "Frete Rodoviário",
        "contact.services.express": "Correio Expresso",
        "contact.services.perishable": "Carga Perecível",
        "contact.services.storage": "Armazenamento",
        "contact.services.consulting": "Consultoria",
        "contact.services.other": "Outro",
        
        "contact.info.address": "Endereço",
        "contact.info.phone": "Telefone",
        "contact.info.email": "E-mail",
        "contact.info.location": "Localização",
        "contact.info.follow": "Siga-nos",
        
        // Footer
        "footer.description": "Conectando Moçambique ao mundo através de soluções logísticas inovadoras e confiáveis.",
        "footer.services": "Serviços",
        "footer.company": "Empresa",
        "footer.about": "Sobre Nós",
        "footer.contact": "Contacte-nos",
        "footer.privacy": "Política de Privacidade",
        "footer.rights": "Todos os Direitos Reservados."
    },
    en: {
        // Navigation
        "nav.home": "Home",
        "nav.about": "About Us",
        "nav.services": "Services",
        "nav.destinations": "Destinations",
        "nav.contact": "Contact Us",
        
        // Hero Slider
        "slide1.title": "Domestic and International Air Cargo",
        "slide1.description": "Fast and secure transport to any destination. Your cargo in the hands of experts.",
        "slide1.button": "Request Quote",
        
        "slide2.title": "Parcels and Mail at Your Door",
        "slide2.description": "We deliver your parcels with agility and precision, wherever you are.",
        "slide2.button": "Track Package",
        
        "slide3.title": "Everywhere, Anytime",
        "slide3.description": "Our logistics network spans over 150 countries, always at your disposal.",
        "slide3.button": "View Destinations",
        
        "slide4.title": "Moving with Security and Confidence",
        "slide4.description": "Rest assured, we handle your move with all care and professionalism.",
        "slide4.button": "Schedule Move",
        
        // About Us
        "about.title": "About Us",
        "about.subtitle": "Connecting Mozambique to the world since 2017",
        "about.description": "MZ Express, S.A. is a Mozambican logistics company specialized in air, sea and road freight. Founded in December 2017 with the objective of better serving the national and international market as we export to more than 150 countries. We have highly qualified and experienced professionals with the capacity to assist in any type of operation focusing on customer satisfaction.",
        
        "mission.title": "Mission",
        "mission.description": "We create cargo transport and logistics solutions providing the best quality in the market without deviating from the main objective which is customer satisfaction",
        
        "vision.title": "Vision",
        "vision.description": "To be a reference in the cargo transport and logistics market in Mozambique, maximizing productive efficiency and customer satisfaction",
        
        "values.title": "Values",
        "values.item1": "Ethics",
        "values.item2": "Commitment",
        "values.item3": "Team Work",
        "values.item4": "Innovation",
        "values.item5": "Social Responsibility",
        
        // Services
        "services.title": "Our Services",
        "services.subtitle": "Complete logistics solutions for your needs",
        "services.button": "Learn More",
        
        "services.air.title": "Air Freight",
        "services.air.description": "The globalization of international markets requires that you have the best ally to transport your products by air, at the best price and with the greatest efficiency.",
        
        "services.sea.title": "Sea Freight",
        "services.sea.description": "We offer sea transport solutions from Mozambique to the World at the lowest market price. We include full containers (FCL) and groupage (LCL).",
        
        "services.road.title": "Road Freight",
        "services.road.description": "We have all types of solutions for road cargo shipment, from express mail to dangerous goods. We operate throughout the country and in neighboring countries.",
        
        "services.express.title": "Express Mail",
        "services.express.description": "We offer express mail and parcel transport services worldwide. We guarantee fast and secure delivery of your packages and documents.",
        
        "services.perishable.title": "Perishable Cargo",
        "services.perishable.description": "We offer the best perishable cargo transport solutions from Mozambique to the world, including temperature-controlled cargo for food products.",
        
        "services.storage.title": "Storage",
        "services.storage.description": "Thinking about the safety of your goods, we created storage, consolidation, packaging and labeling solutions for short and long term.",
        
        "services.consulting.title": "Logistics Consulting and Additional Services",
        "services.consulting.item1": "Cargo tracking",
        "services.consulting.item2": "Customs clearance and procedures",
        "services.consulting.item3": "Goods transport insurance",
        "services.consulting.item4": "Document legalization and obtaining official certificates",
        "services.consulting.item5": "Consulting",
        "services.consulting.item6": "Cargo and Passenger Charter Flights",
        
        "services.special.title": "We Also Transport",
        "services.special.item1": "Valuable cargo",
        "services.special.item2": "Vulnerable cargo",
        "services.special.item3": "Live animals",
        "services.special.item4": "Human remains",
        "services.special.item5": "Dangerous goods",
        
        // Destinations
        "destinations.title": "Destinations",
        "destinations.subtitle": "With our vast network of partners and airlines, we deliver your goods to various corners of the world. We have a highly qualified and customer-focused operational team, capable of offering all types of logistics solutions efficiently.",
        "destinations.countries": "Countries Reached",
        "destinations.support": "Customer Support",
        "destinations.clients": "Satisfied Clients",
        
        // Contact
        "contact.title": "Contact Us",
        "contact.subtitle": "Get in touch for more information about our services and rates",
        
        "contact.form.name": "Full Name",
        "contact.form.email": "Email",
        "contact.form.phone": "Phone",
        "contact.form.service": "Service of Interest",
        "contact.form.message": "Message",
        "contact.form.button": "Send Message",
        
        "contact.services.air": "Air Freight",
        "contact.services.sea": "Sea Freight",
        "contact.services.road": "Road Freight",
        "contact.services.express": "Express Mail",
        "contact.services.perishable": "Perishable Cargo",
        "contact.services.storage": "Storage",
        "contact.services.consulting": "Consulting",
        "contact.services.other": "Other",
        
        "contact.info.address": "Address",
        "contact.info.phone": "Phone",
        "contact.info.email": "Email",
        "contact.info.location": "Location",
        "contact.info.follow": "Follow Us",
        
        // Footer
        "footer.description": "Connecting Mozambique to the world through innovative and reliable logistics solutions.",
        "footer.services": "Services",
        "footer.company": "Company",
        "footer.about": "About Us",
        "footer.contact": "Contact Us",
        "footer.privacy": "Privacy Policy",
        "footer.rights": "All Rights Reserved."
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Initialize everything
    initLoadingScreen();
    initParticles();
    initMobileMenu();
    initHeroSlider();
    initScrollEffects();
    initLanguageSwitcher();
    initContactForm();
    initBackToTop();
    initAnimations();
    
    // Set initial language
    setLanguage('pt');
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after animation
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2000);
}

// Particles Background
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#0066cc" },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#0066cc",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "grab" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                }
            },
            retina_detect: true
        });
    }
}

// Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        nav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }

    // Event listeners for slider controls
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Event listeners for indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    // Auto slide
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    startInterval();

    // Pause slider on hover
    const heroSlider = document.querySelector('.hero-slider');
    heroSlider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    heroSlider.addEventListener('mouseleave', () => {
        startInterval();
    });
}

// Scroll Effects
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        // Header scroll effect
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
        
        // Show/hide back to top button
        toggleBackToTop();
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update active nav link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            const nav = document.querySelector('.nav');
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Active navigation based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPos = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// Language Switcher
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            
            // Update active button
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function setLanguage(lang) {
    // Update all elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.setAttribute('placeholder', translations[lang][key]);
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.setAttribute('lang', lang);
    
    // Store language preference
    localStorage.setItem('preferred-language', lang);
}

// Contact Form
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        if (name && email && phone && service && message) {
            // Show success message with confetti
            showSuccessMessage();
            contactForm.reset();
        } else {
            showErrorMessage();
        }
    });
}

function showSuccessMessage() {
    // Create success message element
    const successMsg = document.createElement('div');
    successMsg.className = 'form-message success';
    successMsg.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span data-i18n="contact.success">Mensagem enviada com sucesso! Entraremos em contato em breve.</span>
    `;
    
    // Add to form
    const form = document.getElementById('contactForm');
    form.appendChild(successMsg);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successMsg.remove();
    }, 5000);
    
    // Trigger confetti effect
    triggerConfetti();
}

function showErrorMessage() {
    // Create error message element
    const errorMsg = document.createElement('div');
    errorMsg.className = 'form-message error';
    errorMsg.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span data-i18n="contact.error">Por favor, preencha todos os campos obrigatórios.</span>
    `;
    
    // Add to form
    const form = document.getElementById('contactForm');
    form.appendChild(errorMsg);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorMsg.remove();
    }, 5000);
}

function triggerConfetti() {
    // Simple confetti effect
    const confettiCount = 100;
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        confettiContainer.appendChild(confetti);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        confettiContainer.remove();
    }, 5000);
}

function getRandomColor() {
    const colors = ['#0066cc', '#004080', '#25d366', '#ff6b6b', '#ffd93d', '#6bcf7f'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function toggleBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}

// Animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    const elementsToAnimate = document.querySelectorAll('.value-card, .service-card, .info-card, .destination-stat');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add animate-in class
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        @keyframes confetti-fall {
            0% {
                transform: translateY(-100px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        .form-message {
            padding: 15px;
            border-radius: 4px;
            margin-top: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease;
        }
        
        .form-message.success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        
        .form-message.error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Load preferred language from localStorage
function loadPreferredLanguage() {
    const preferredLang = localStorage.getItem('preferred-language') || 'pt';
    setLanguage(preferredLang);
    
    // Update active language button
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === preferredLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize preferred language when DOM is loaded
document.addEventListener('DOMContentLoaded', loadPreferredLanguage);
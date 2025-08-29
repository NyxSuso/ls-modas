// Main JavaScript for LS Modas

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // WhatsApp Product Button
    function initWhatsAppButtons() {
        document.querySelectorAll('.whatsapp-product-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productName = this.dataset.product;
                const whatsappNumber = this.dataset.whatsapp;
                const message = `Olá, tenho interesse no produto ${productName}.`;
                const whatsappUrl = `https://wa.me/55${whatsappNumber}?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            });
        });
    }

    // Initialize WhatsApp buttons
    initWhatsAppButtons();

    // Image Lazy Loading
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('opacity-0');
                    img.classList.add('opacity-100');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Initialize lazy loading if supported
    if ('IntersectionObserver' in window) {
        initLazyLoading();
    }

    // Carousel Functionality
    function initCarousel() {
        const carousels = document.querySelectorAll('.carousel');
        
        carousels.forEach(carousel => {
            const slides = carousel.querySelectorAll('.carousel-slide');
            const prevBtn = carousel.querySelector('.carousel-prev');
            const nextBtn = carousel.querySelector('.carousel-next');
            const dots = carousel.querySelectorAll('.carousel-dot');
            
            let currentSlide = 0;
            const totalSlides = slides.length;
            
            if (totalSlides === 0) return;

            function showSlide(index) {
                slides.forEach((slide, i) => {
                    slide.style.display = i === index ? 'block' : 'none';
                });
                
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
                
                currentSlide = index;
            }

            function nextSlide() {
                currentSlide = (currentSlide + 1) % totalSlides;
                showSlide(currentSlide);
            }

            function prevSlide() {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                showSlide(currentSlide);
            }

            // Event listeners
            if (nextBtn) nextBtn.addEventListener('click', nextSlide);
            if (prevBtn) prevBtn.addEventListener('click', prevSlide);
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => showSlide(index));
            });

            // Auto-play
            setInterval(nextSlide, 5000);

            // Initialize
            showSlide(0);
        });
    }

    // Initialize carousel
    initCarousel();

    // Form Validation
    function initFormValidation() {
        const forms = document.querySelectorAll('form[data-validate]');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                let isValid = true;
                const requiredFields = form.querySelectorAll('[required]');
                
                requiredFields.forEach(field => {
                    const errorElement = field.parentNode.querySelector('.error-message');
                    
                    if (!field.value.trim()) {
                        isValid = false;
                        field.classList.add('border-red-500');
                        if (errorElement) {
                            errorElement.textContent = 'Este campo é obrigatório';
                            errorElement.classList.remove('hidden');
                        }
                    } else {
                        field.classList.remove('border-red-500');
                        if (errorElement) {
                            errorElement.classList.add('hidden');
                        }
                    }
                });

                // Email validation
                const emailFields = form.querySelectorAll('input[type="email"]');
                emailFields.forEach(field => {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    const errorElement = field.parentNode.querySelector('.error-message');
                    
                    if (field.value && !emailRegex.test(field.value)) {
                        isValid = false;
                        field.classList.add('border-red-500');
                        if (errorElement) {
                            errorElement.textContent = 'Email inválido';
                            errorElement.classList.remove('hidden');
                        }
                    }
                });

                if (!isValid) {
                    e.preventDefault();
                }
            });
        });
    }

    // Initialize form validation
    initFormValidation();

    // Product Filter
    function initProductFilter() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const products = document.querySelectorAll('.product-item');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.dataset.category;
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter products
                products.forEach(product => {
                    const productCategory = product.dataset.category;
                    if (category === 'todos' || productCategory === category) {
                        product.style.display = 'block';
                        product.classList.add('fade-in-up');
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
    }

    // Initialize product filter
    initProductFilter();

    // Back to Top Button
    function initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        
        if (backToTopBtn) {
            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 300) {
                    backToTopBtn.classList.remove('hidden');
                } else {
                    backToTopBtn.classList.add('hidden');
                }
            });
            
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // Initialize back to top
    initBackToTop();

    // Loading States
    function showLoading(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="loading"></span> Carregando...';
        button.disabled = true;
        
        return function hideLoading() {
            button.innerHTML = originalText;
            button.disabled = false;
        };
    }

    // Expose utilities globally
    window.LSModas = {
        showLoading,
        initWhatsAppButtons
    };

    // Animation on Scroll
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => observer.observe(el));
    }

    // Initialize scroll animations
    if ('IntersectionObserver' in window) {
        initScrollAnimations();
    }
});



// Modern Enhancements for LS Modas

// Parallax Effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    });
}

// Modern Card Hover Effects
function initModernCardEffects() {
    const cards = document.querySelectorAll('.modern-card, .product-card-modern');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Typing Animation Effect
function initTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing-animation');
    
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #8B4513';
        
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    });
}

// Modern Loading Animation
function createModernLoader() {
    const loader = document.createElement('div');
    loader.className = 'fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50';
    loader.innerHTML = `
        <div class="flex flex-col items-center">
            <div class="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p class="mt-4 text-primary font-medium">Carregando...</p>
        </div>
    `;
    return loader;
}

// Smooth Page Transitions
function initPageTransitions() {
    const links = document.querySelectorAll('a[href^="/"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.target === '_blank') return;
            
            e.preventDefault();
            const href = this.href;
            
            // Add fade out effect
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
}

// Enhanced WhatsApp Integration
function initEnhancedWhatsApp() {
    // Add floating WhatsApp button
    const floatingWhatsApp = document.createElement('div');
    floatingWhatsApp.className = 'fixed bottom-6 right-6 z-50';
    floatingWhatsApp.innerHTML = `
        <a href="https://wa.me/5542982553336?text=Olá! Gostaria de saber mais sobre os produtos." 
           target="_blank" 
           class="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 pulse-whatsapp">
            <i class="fab fa-whatsapp text-2xl"></i>
        </a>
    `;
    document.body.appendChild(floatingWhatsApp);
    
    // Enhanced product WhatsApp buttons
    document.querySelectorAll('.whatsapp-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            const productName = this.dataset.product || 'um produto';
            const message = `Olá! Tenho interesse no produto: ${productName}. Gostaria de mais informações sobre preço, disponibilidade e formas de pagamento.`;
            const whatsappUrl = `https://wa.me/5542982553336?text=${encodeURIComponent(message)}`;
            
            window.open(whatsappUrl, '_blank');
        });
    });
}

// Modern Image Gallery
function initModernGallery() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4';
            modal.innerHTML = `
                <div class="relative max-w-4xl max-h-full">
                    <img src="${this.src}" alt="${this.alt}" class="max-w-full max-h-full object-contain rounded-lg">
                    <button class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 transition-colors">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Close modal
            modal.addEventListener('click', function(e) {
                if (e.target === modal || e.target.closest('button')) {
                    document.body.removeChild(modal);
                }
            });
        });
    });
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'fixed top-0 left-0 h-1 bg-gradient-to-r from-primary to-accent z-50 transition-all duration-300';
    progressBar.style.width = '0%';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Modern Testimonial Carousel
function initTestimonialCarousel() {
    const testimonialContainer = document.querySelector('.testimonials-container');
    if (!testimonialContainer) return;
    
    const testimonials = testimonialContainer.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.transform = `translateX(${(i - index) * 100}%)`;
            testimonial.style.opacity = i === index ? '1' : '0.5';
        });
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
    
    // Auto-rotate testimonials
    setInterval(nextTestimonial, 4000);
    showTestimonial(0);
}

// Initialize all modern features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize modern features with delay to ensure DOM is ready
    setTimeout(() => {
        initParallax();
        initModernCardEffects();
        initTypingAnimation();
        initPageTransitions();
        initEnhancedWhatsApp();
        initModernGallery();
        initScrollProgress();
        initTestimonialCarousel();
    }, 100);
});

// Add modern utility functions to global scope
window.LSModas = {
    ...window.LSModas,
    createModernLoader,
    initModernCardEffects,
    initEnhancedWhatsApp
};


    // ===== FUNCIONALIDADES MODERNAS AVANÇADAS =====

    // Scroll Reveal Animation
    function initScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }

    // Parallax Effect
    function initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Typing Animation
    function initTypingAnimation() {
        const typingElements = document.querySelectorAll('.typing-text');
        
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.borderRight = '2px solid #8B4513';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    // Remove cursor after typing
                    setTimeout(() => {
                        element.style.borderRight = 'none';
                    }, 1000);
                }
            };
            
            // Start typing when element is visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(element);
        });
    }

    // Modern Loading Animation
    function showLoading() {
        const loader = document.createElement('div');
        loader.id = 'modern-loader';
        loader.innerHTML = `
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-lg p-8 flex flex-col items-center">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p class="mt-4 text-primary font-medium">Carregando<span class="loading-dots"></span></p>
                </div>
            </div>
        `;
        document.body.appendChild(loader);
    }

    function hideLoading() {
        const loader = document.getElementById('modern-loader');
        if (loader) {
            loader.remove();
        }
    }

    // Smooth Page Transitions
    function initPageTransitions() {
        document.querySelectorAll('a[href^="/"]').forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.target !== '_blank') {
                    e.preventDefault();
                    showLoading();
                    
                    setTimeout(() => {
                        window.location.href = this.href;
                    }, 500);
                }
            });
        });
    }

    // Advanced Image Lazy Loading
    function initLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.classList.add('fade-in');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Modern Tooltip System
    function initTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(element => {
            element.addEventListener('mouseenter', function() {
                const tooltip = document.createElement('div');
                tooltip.className = 'absolute bg-gray-800 text-white px-2 py-1 rounded text-sm z-50 pointer-events-none';
                tooltip.textContent = this.dataset.tooltip;
                tooltip.id = 'tooltip';
                
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
                tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
            });
            
            element.addEventListener('mouseleave', function() {
                const tooltip = document.getElementById('tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });
    }

    // Advanced Search Functionality
    function initAdvancedSearch() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            let searchTimeout;
            
            searchInput.addEventListener('input', function() {
                clearTimeout(searchTimeout);
                const query = this.value.toLowerCase();
                
                searchTimeout = setTimeout(() => {
                    const products = document.querySelectorAll('.product-card');
                    
                    products.forEach(product => {
                        const productName = product.querySelector('h3').textContent.toLowerCase();
                        const productDesc = product.querySelector('p').textContent.toLowerCase();
                        
                        if (productName.includes(query) || productDesc.includes(query)) {
                            product.style.display = 'block';
                            product.classList.add('bounce-in');
                        } else {
                            product.style.display = 'none';
                        }
                    });
                }, 300);
            });
        }
    }

    // Modern Notification System
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
        
        const colors = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-black',
            info: 'bg-blue-500 text-white'
        };
        
        notification.className += ` ${colors[type]}`;
        notification.innerHTML = `
            <div class="flex items-center">
                <span>${message}</span>
                <button class="ml-4 text-xl" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Enhanced Form Validation
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                const inputs = form.querySelectorAll('input[required], textarea[required]');
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('border-red-500');
                        input.classList.remove('border-gray-300');
                        
                        // Show error message
                        let errorMsg = input.nextElementSibling;
                        if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                            errorMsg = document.createElement('span');
                            errorMsg.className = 'error-message text-red-500 text-sm mt-1 block';
                            errorMsg.textContent = 'Este campo é obrigatório';
                            input.parentNode.insertBefore(errorMsg, input.nextSibling);
                        }
                    } else {
                        input.classList.remove('border-red-500');
                        input.classList.add('border-green-500');
                        
                        // Remove error message
                        const errorMsg = input.nextElementSibling;
                        if (errorMsg && errorMsg.classList.contains('error-message')) {
                            errorMsg.remove();
                        }
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    showNotification('Por favor, preencha todos os campos obrigatórios', 'error');
                }
            });
        });
    }

    // Modern Counter Animation
    function initCounterAnimation() {
        const counters = document.querySelectorAll('.counter');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.target);
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = Math.floor(current);
                    }, 16);
                    
                    observer.unobserve(counter);
                }
            });
        });
        
        counters.forEach(counter => observer.observe(counter));
    }

    // Initialize all modern features
    initScrollReveal();
    initParallax();
    initTypingAnimation();
    initPageTransitions();
    initLazyLoading();
    initTooltips();
    initAdvancedSearch();
    initFormValidation();
    initCounterAnimation();

    // Show welcome notification
    setTimeout(() => {
        showNotification('Bem-vindo à LS Modas e Acessórios! 🛍️', 'success');
    }, 1000);

    console.log('🎨 LS Modas - Sistema moderno carregado com sucesso!');
});


    // ===== SISTEMA DE ANIMAÇÕES SOFISTICADAS =====

    // Intersection Observer para Animações de Entrada
    function initAdvancedAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animationType = element.dataset.animation || 'fade-scale';
                    const delay = element.dataset.delay || index * 100;
                    
                    setTimeout(() => {
                        element.classList.add(`animate-${animationType}`);
                        element.style.opacity = '1';
                    }, delay);
                    
                    animationObserver.unobserve(element);
                }
            });
        }, observerOptions);

        // Aplicar animações a elementos específicos
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.style.opacity = '0';
            animationObserver.observe(el);
        });
    }

    // Sistema de Microinterações Avançadas
    function initMicroInteractions() {
        // Efeito Magnético em Botões
        document.querySelectorAll('.btn-magnetic').forEach(button => {
            button.addEventListener('mouseenter', function(e) {
                this.style.transform = 'translateY(-3px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', function(e) {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            button.addEventListener('mousedown', function(e) {
                this.style.transform = 'translateY(-1px) scale(0.98)';
            });
            
            button.addEventListener('mouseup', function(e) {
                this.style.transform = 'translateY(-3px) scale(1.02)';
            });
        });

        // Efeito de Inclinação em Cards
        document.querySelectorAll('.card-tilt').forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    // Sistema de Parallax Avançado
    function initAdvancedParallax() {
        let ticking = false;
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            
            document.querySelectorAll('.parallax-slow').forEach(element => {
                const speed = element.dataset.speed || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
            
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);
    }

    // Sistema de Animação de Texto Avançado
    function initTextAnimations() {
        // Efeito Typewriter
        document.querySelectorAll('.text-typewriter').forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.width = '0';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    element.style.width = ((i + 1) / text.length * 100) + '%';
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    setTimeout(() => {
                        element.style.borderRight = 'none';
                    }, 1000);
                }
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(element);
        });

        // Efeito Shimmer em Textos
        document.querySelectorAll('.text-shimmer').forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.animationDuration = '1s';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.animationDuration = '3s';
            });
        });
    }

    // Sistema de Loading States Avançado
    function initAdvancedLoading() {
        // Skeleton Loading para Imagens
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.classList.add('loading-skeleton');
            
            const imageLoader = new Image();
            imageLoader.onload = function() {
                img.src = this.src;
                img.classList.remove('loading-skeleton');
                img.classList.add('animate-fade-scale');
            };
            imageLoader.src = img.dataset.src;
        });

        // Loading States para Botões
        document.querySelectorAll('.btn-async').forEach(button => {
            button.addEventListener('click', function(e) {
                if (this.classList.contains('btn-loading')) return;
                
                this.classList.add('btn-loading');
                
                // Simular operação assíncrona
                setTimeout(() => {
                    this.classList.remove('btn-loading');
                    this.classList.add('animate-elastic');
                }, 2000);
            });
        });
    }

    // Sistema de Scroll Reveal Escalonado
    function initStaggeredReveal() {
        const staggerGroups = document.querySelectorAll('.stagger-group');
        
        staggerGroups.forEach(group => {
            const children = group.children;
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        Array.from(children).forEach((child, index) => {
                            setTimeout(() => {
                                child.classList.add('animate-stagger');
                                child.style.opacity = '1';
                            }, index * 150);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            Array.from(children).forEach(child => {
                child.style.opacity = '0';
            });
            
            observer.observe(group);
        });
    }

    // Sistema de Hover States Inteligente
    function initIntelligentHover() {
        // Detectar se é dispositivo touch
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        
        if (!isTouchDevice) {
            document.querySelectorAll('.hover-intelligent').forEach(element => {
                element.addEventListener('mouseenter', function(e) {
                    this.classList.add('is-hovered');
                });
                
                element.addEventListener('mouseleave', function(e) {
                    this.classList.remove('is-hovered');
                });
            });
        }
    }

    // Sistema de Feedback Visual para Formulários
    function initFormFeedback() {
        document.querySelectorAll('input, textarea').forEach(field => {
            field.addEventListener('focus', function() {
                this.parentElement.classList.add('field-focused');
            });
            
            field.addEventListener('blur', function() {
                this.parentElement.classList.remove('field-focused');
                
                if (this.value.trim() !== '') {
                    this.parentElement.classList.add('field-filled');
                } else {
                    this.parentElement.classList.remove('field-filled');
                }
            });
            
            field.addEventListener('input', function() {
                if (this.checkValidity()) {
                    this.parentElement.classList.add('field-valid');
                    this.parentElement.classList.remove('field-invalid');
                } else {
                    this.parentElement.classList.add('field-invalid');
                    this.parentElement.classList.remove('field-valid');
                }
            });
        });
    }

    // Sistema de Performance para Animações
    function initPerformanceOptimization() {
        // Pausar animações quando a aba não está ativa
        document.addEventListener('visibilitychange', function() {
            const animatedElements = document.querySelectorAll('[class*="animate-"]');
            
            if (document.hidden) {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'paused';
                });
            } else {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            }
        });

        // Reduzir animações em dispositivos com bateria baixa
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                if (battery.level < 0.2) {
                    document.body.classList.add('reduced-motion');
                }
            });
        }
    }

    // Inicializar todos os sistemas de animação
    initAdvancedAnimations();
    initMicroInteractions();
    initAdvancedParallax();
    initTextAnimations();
    initAdvancedLoading();
    initStaggeredReveal();
    initIntelligentHover();
    initFormFeedback();
    initPerformanceOptimization();

    // Aplicar animações iniciais após carregamento
    setTimeout(() => {
        document.body.classList.add('animations-loaded');
        
        // Animar elementos do header
        document.querySelectorAll('nav a').forEach((link, index) => {
            setTimeout(() => {
                link.classList.add('animate-slide-bottom');
            }, index * 100);
        });
        
        // Animar logo
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.classList.add('animate-elastic');
        }
        
    }, 500);

    console.log('🎨 Sistema de animações sofisticadas carregado!');
});


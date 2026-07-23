// ===== Welcome Screen =====
window.addEventListener('load', () => {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const loader = document.getElementById('loader');
    
    createCodeRain();
    
    setTimeout(() => {
        if (welcomeScreen) welcomeScreen.classList.add('hide');
        setTimeout(() => {
            if (welcomeScreen) welcomeScreen.style.display = 'none';
            if (loader) loader.classList.add('hide');
            setTimeout(() => {
                if (loader) loader.style.display = 'none';
            }, 500);
        }, 800);
    }, 2500); // تم تقليل الوقت ليكون أسرع
});

function createCodeRain() {
    const codeRain = document.getElementById('codeRain');
    if (!codeRain) return;
    
    const chars = '0123456789ABCDEF<>{}/\\-=+*;:,._|';
    for (let i = 0; i < 40; i++) {
        const span = document.createElement('span');
        span.style.position = 'absolute';
        span.style.left = Math.random() * 100 + '%';
        span.style.top = '-20px';
        span.style.color = '#00ff88';
        span.style.fontSize = Math.random() * 14 + 10 + 'px';
        span.style.opacity = Math.random() * 0.5;
        span.textContent = chars[Math.floor(Math.random() * chars.length)];
        span.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
        span.style.animationDelay = Math.random() * 3 + 's';
        codeRain.appendChild(span);
    }
    
    const style = document.createElement('style');
    style.textContent = `@keyframes fall { to { transform: translateY(100vh) rotate(360deg); } }`;
    document.head.appendChild(style);
}

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// ===== Mobile Menu =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Typing Animation =====
const typedText = document.getElementById('typed');
const words = [
    'Front-End Developer', 
    'Back-End Developer', 
    'Full Stack Developer', 
    'Web Developer', 
    'UI/UX Designer',
    'Mobile App Developer',
    'Laravel Developer'
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    if (!typedText) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typedText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }
    
    setTimeout(type, typeSpeed);
}
type();

// ===== Particles Background =====
function createParticles() {
    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = '#00ff88';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5;
        particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.boxShadow = '0 0 10px rgba(0, 255, 136, 0.5)';
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// ===== Animated Counters =====
const statNumbers = document.querySelectorAll('.stat-number');
const animateCounters = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const count = parseInt(stat.innerText) || 0;
        const increment = target / 50;
        
        if (count < target) {
            stat.innerText = Math.ceil(count + increment);
            setTimeout(animateCounters, 30);
        } else {
            stat.innerText = target + (target === 100 ? '%' : '+');
        }
    });
};

const aboutSection = document.querySelector('.about');
const observerOptions = { threshold: 0.5 };

if (aboutSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    observer.observe(aboutSection);
}

// ===== Skills Animation (✅ تم الإصلاح بالكامل - يبدأ من 0% ويتحرك) =====
const skillFills = document.querySelectorAll('.skill-fill');

// 1. اجعل عرض كل الشرائط 0% في البداية
skillFills.forEach(skill => {
    skill.style.width = '0%';
});

const animateSkills = () => {
    // 2. انتظر قليلاً ثم ابدأ التحريك لضمان عمل الـ Transition في CSS
    setTimeout(() => {
        skillFills.forEach(skill => {
            const width = skill.getAttribute('data-width');
            if (width) {
                skill.style.width = width + '%';
            }
        });
    }, 100);
};

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                skillsObserver.unobserve(entry.target); // تشغيل مرة واحدة فقط
            }
        });
    }, { threshold: 0.3 });
    skillsObserver.observe(skillsSection);
}
// (تم حذف التكرار الخاطئ الذي كان يسبب توقف الكود هنا)

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ===== Image Protection =====
document.querySelectorAll('.project-image img, .profile-image img, .about-img-container img').forEach(img => {
    img.addEventListener('dragstart', (e) => { e.preventDefault(); return false; });
    img.addEventListener('contextmenu', (e) => { e.preventDefault(); return false; });
    img.addEventListener('mousedown', (e) => { if (e.button === 2) { e.preventDefault(); return false; } });
});

// ===== Back to Top Button =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (backToTop) {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== Security & Protection =====
document.addEventListener('contextmenu', (e) => { e.preventDefault(); return false; });

document.addEventListener('keydown', (e) => {
    if (e.keyCode === 123) { e.preventDefault(); return false; } // F12
    if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) { e.preventDefault(); return false; } // Ctrl+Shift+I/J/C
    if (e.ctrlKey && (e.keyCode === 85 || e.keyCode === 83 || e.keyCode === 65 || e.keyCode === 67 || e.keyCode === 80)) { e.preventDefault(); return false; } // Ctrl+U/S/A/C/P
});

document.addEventListener('copy', (e) => { e.preventDefault(); return false; });
document.addEventListener('cut', (e) => { e.preventDefault(); return false; });
document.addEventListener('paste', (e) => { e.preventDefault(); return false; });
document.addEventListener('dragstart', (e) => { e.preventDefault(); return false; });
document.addEventListener('selectstart', (e) => { e.preventDefault(); return false; });

// DevTools Detection
let devtoolsOpen = false;
const threshold = 160;
setInterval(() => {
    const widthThreshold = window.outerWidth - window.innerWidth > threshold;
    const heightThreshold = window.outerHeight - window.innerHeight > threshold;
    
    if (widthThreshold || heightThreshold) {
        if (!devtoolsOpen) {
            devtoolsOpen = true;
            console.clear();
            console.log('%c⚠️ DevTools Detected!', 'color: red; font-size: 40px; font-weight: bold;');
            document.body.style.filter = 'blur(10px)';
            document.body.style.pointerEvents = 'none';
        }
    } else {
        if (devtoolsOpen) {
            devtoolsOpen = false;
            document.body.style.filter = 'none';
            document.body.style.pointerEvents = 'auto';
        }
    }
}, 1000);

// Console Protection
(function() {
    const originalConsole = console.log;
    console.log = function() {
        originalConsole.apply(console, ['%c🚫 Console is protected!', 'color: red; font-size: 20px; font-weight: bold;']);
    };
})();

console.clear();
console.log('%c👋 Welcome to Ramez Samy Portfolio!', 'color: #00ff88; font-size: 24px; font-weight: bold;');
console.log('%cDeveloped with ❤️ by Ramez Samy', 'color: #00ff88; font-size: 14px;');

// Performance Optimization
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {}, 100);
}, { passive: true });

// Easter Egg
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) konamiCode.shift();
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        console.log('%c🎉 You found the Easter Egg!', 'color: #00ff88; font-size: 30px; font-weight: bold;');
    }
});

// Error Handling
window.addEventListener('error', (e) => { e.preventDefault(); });
window.addEventListener('unhandledrejection', (e) => { e.preventDefault(); });
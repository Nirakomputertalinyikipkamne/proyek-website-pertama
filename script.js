// ===========================
// MOBILE MENU FUNCTIONALITY
// ===========================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        hamburger.style.opacity = '0.5';
        setTimeout(() => {
            hamburger.style.opacity = '1';
        }, 200);
    });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===========================
// SMOOTH SCROLLING & ACTIVE NAV
// ===========================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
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

// ===========================
// CONTACT FORM HANDLING
// ===========================

function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    // Validasi form
    if (!name || !email || !phone || !service || !message) {
        alert('Silakan isi semua field!');
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Masukkan email yang valid!');
        return;
    }

    // Create message body
    const messageBody = `
    Nama: ${name}
    Email: ${email}
    Telepon: ${phone}
    Layanan: ${service}
    Pesan: ${message}
    `;

    // Send via mailto (or you can integrate with backend)
    const mailtoLink = `mailto:info@techinstall.com?subject=Pemesanan Layanan TechInstall&body=${encodeURIComponent(messageBody)}`;
    
    // For demonstration, show success message
    alert('Terima kasih! Pesan Anda telah dikirim. Tim kami akan menghubungi Anda segera.');
    
    // Reset form
    document.querySelector('.contact-form form').reset();

    // Optional: Uncomment to actually open email client
    // window.location.href = mailtoLink;
}

// ===========================
// SCROLL REVEAL ANIMATION
// ===========================

const revealOnScroll = () => {
    const reveals = document.querySelectorAll('.service-card, .feature-item, .pricing-card, .contact-card');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize reveal animation
const reveals = document.querySelectorAll('.service-card, .feature-item, .pricing-card, .contact-card');
reveals.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===========================
// COUNTER ANIMATION
// ===========================

const countUp = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('id-ID');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('id-ID');
        }
    }, 16);
};

// Trigger counter animation when about section is in view
const aboutSection = document.querySelector('.about-stats');
let hasAnimated = false;

const animateCounters = () => {
    if (!aboutSection) return;
    
    const aboutTop = aboutSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (aboutTop < windowHeight && !hasAnimated) {
        hasAnimated = true;
        const stats = document.querySelectorAll('.stat h4');
        
        stats.forEach(stat => {
            const text = stat.textContent;
            // Extract number from text
            const number = parseInt(text.replace(/[^\d]/g, ''));
            countUp(stat, number, 2000);
        });
    }
};

window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);

// ===========================
// PRICING CARD ANIMATION
// ===========================

const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===========================
// ACTIVE BUTTON FEEDBACK
// ===========================

const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255,255,255,0.6)';
        ripple.style.animation = 'ripple-animation 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// SMOOTH PAGE LOAD
// ===========================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===========================
// PARALLAX EFFECT
// ===========================

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ===========================
// TOOLTIP FUNCTIONALITY
// ===========================

const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        const title = this.getAttribute('title');
        if (title) {
            this.style.position = 'relative';
        }
    });
});

// ===========================
// FORM INPUT VALIDATION
// ===========================

const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^\d+\s\-()]/g, '');
    });
}

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailPattern.test(this.value)) {
            this.style.borderColor = '#dc3545';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
}

// ===========================
// LOCAL STORAGE PREFERENCES
// ===========================

// Save form data to localStorage
const form = document.querySelector('.contact-form form');
if (form) {
    const inputs = form.querySelectorAll('input, textarea, select');
    
    // Load saved data
    inputs.forEach(input => {
        const saved = localStorage.getItem(input.name);
        if (saved) {
            input.value = saved;
        }
        
        // Save on input
        input.addEventListener('change', () => {
            localStorage.setItem(input.name, input.value);
        });
    });
}

// ===========================
// BACK TO TOP BUTTON
// ===========================

const createBackToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.2rem;
        cursor: pointer;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.justifyContent = 'center';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
    });

    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
    });
};

createBackToTopButton();

// ===========================
// LAZY LOADING IMAGES
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===========================
// CODE EDITOR FUNCTIONALITY
// ===========================

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        const tabId = tabName + '-tab';
        const tabElement = document.getElementById(tabId);
        if (tabElement) {
            tabElement.classList.add('active');
        }
        
        // Run code automatically when switching tabs
        runCode();
    });
});

// Run Code Function
function runCode() {
    const htmlCode = document.getElementById('html-editor').value;
    const cssCode = document.getElementById('css-editor').value;
    const jsCode = document.getElementById('js-editor').value;
    
    const preview = document.getElementById('preview');
    
    // Create a complete HTML document
    const completeHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                }
                ${cssCode}
            </style>
        </head>
        <body>
            ${htmlCode}
            <script>
                ${jsCode}
            </script>
        </body>
        </html>
    `;
    
    // Clear preview
    preview.innerHTML = '';
    
    // Create iframe for sandboxed execution
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.minHeight = '400px';
    iframe.sandbox.add('allow-scripts');
    iframe.sandbox.add('allow-same-origin');
    
    preview.appendChild(iframe);
    
    // Write content to iframe
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(completeHTML);
    iframeDoc.close();
}

// Clear Code Function
function clearCode() {
    if (confirm('Apakah Anda yakin ingin menghapus semua code?')) {
        document.getElementById('html-editor').value = '';
        document.getElementById('css-editor').value = '';
        document.getElementById('js-editor').value = '';
        document.getElementById('preview').innerHTML = '<p style="color: #999; text-align: center; padding: 50px;">Klik "Run Code" untuk melihat preview</p>';
    }
}

// Download Code Function
function downloadCode() {
    const htmlCode = document.getElementById('html-editor').value;
    const cssCode = document.getElementById('css-editor').value;
    const jsCode = document.getElementById('js-editor').value;
    
    const completeHTML = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Code</title>
    <style>
${cssCode}
    </style>
</head>
<body>
${htmlCode}

    <script>
${jsCode}
    </script>
</body>
</html>`;
    
    // Create blob and download
    const blob = new Blob([completeHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-code.html';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Load Examples Function
function loadExample(exampleType) {
    const examples = {
        card: {
            html: `<div class="card">
  <div class="card-header">
    <h2>Beautiful Card</h2>
  </div>
  <div class="card-body">
    <p>Ini adalah contoh kartu yang indah dengan styling modern.</p>
  </div>
  <div class="card-footer">
    <button class="card-btn">Learn More</button>
  </div>
</div>`,
            css: `.card {
  max-width: 400px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-10px);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 25px;
}

.card-header h2 {
  margin: 0;
  font-size: 1.5rem;
}

.card-body {
  padding: 20px;
  color: #333;
}

.card-footer {
  padding: 20px 25px;
  background: #f8f9fa;
  text-align: center;
}

.card-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 10px 30px;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.card-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}`,
            js: `document.querySelectorAll('.card-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Button clicked! 🎉');
  });
});`
        },
        form: {
            html: `<div class="form-container">
  <h2>Contact Form</h2>
  <form class="contact-form">
    <div class="form-group">
      <label>Nama:</label>
      <input type="text" placeholder="Masukkan nama Anda" required>
    </div>
    <div class="form-group">
      <label>Email:</label>
      <input type="email" placeholder="nama@email.com" required>
    </div>
    <div class="form-group">
      <label>Pesan:</label>
      <textarea placeholder="Tulis pesan Anda..." rows="5" required></textarea>
    </div>
    <button type="submit" class="form-btn">Kirim Pesan</button>
  </form>
</div>`,
            css: `.form-container {
  max-width: 500px;
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.form-container h2 {
  margin-bottom: 30px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #555;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.form-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}`,
            js: `document.querySelector('.contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Terima kasih! Pesan Anda telah dikirim.');
  e.target.reset();
});`
        },
        button: {
            html: `<div class="button-showcase">
  <button class="btn-animated">Hover Me</button>
  <button class="btn-animated btn-secondary">Click Me</button>
  <button class="btn-animated btn-success">Submit</button>
</div>`,
            css: `.button-showcase {
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  flex-wrap: wrap;
}

.btn-animated {
  padding: 12px 40px;
  border: none;
  border-radius: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.btn-animated::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: rgba(255,255,255,0.2);
  transition: left 0.3s ease;
}

.btn-animated:hover::before {
  left: 100%;
}

.btn-animated:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.btn-success {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}`,
            js: `document.querySelectorAll('.btn-animated').forEach(btn => {
  btn.addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'translateY(-3px)';
    }, 100);
  });
});`
        },
        modal: {
            html: `<div class="modal-demo">
  <button class="open-modal">Open Modal</button>
  
  <div class="modal" id="myModal">
    <div class="modal-content">
      <span class="close">&times;</span>
      <h2>Modal Dialog</h2>
      <p>Ini adalah contoh modal dialog yang dapat ditutup.</p>
      <button class="modal-btn">Got It!</button>
    </div>
  </div>
</div>`,
            css: `.modal-demo {
  padding: 50px;
  text-align: center;
}

.open-modal {
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.open-modal:hover {
  transform: scale(1.05);
}

.modal {
  display: none;
  position: fixed;
  z-index: 1;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  animation: fadeIn 0.3s;
}

.modal.show {
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 40px;
  border-radius: 10px;
  max-width: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.3s;
}

.close {
  color: #aaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s;
}

.close:hover {
  color: black;
}

.modal-btn {
  margin-top: 20px;
  padding: 10px 30px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from { transform: translateY(-50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}`,
            js: `const modal = document.getElementById('myModal');
const openBtn = document.querySelector('.open-modal');
const closeBtn = document.querySelector('.close');
const modalBtn = document.querySelector('.modal-btn');

openBtn.addEventListener('click', () => {
  modal.classList.add('show');
});

const closeModal = () => {
  modal.classList.remove('show');
};

closeBtn.addEventListener('click', closeModal);
modalBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
  if (e.target == modal) {
    closeModal();
  }
});`
        },
        animation: {
            html: `<div class="animation-demo">
  <div class="box box-1"></div>
  <div class="box box-2"></div>
  <div class="box box-3"></div>
</div>`,
            css: `.animation-demo {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  min-height: 300px;
}

.box {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.box-1 {
  animation: bounce 1s infinite;
}

.box-2 {
  animation: spin 2s linear infinite;
}

.box-3 {
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-30px); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.7; }
}`,
            js: `console.log('CSS Animations are running smoothly!');`
        },
        responsive: {
            html: `<div class="responsive-grid">
  <div class="grid-item">Item 1</div>
  <div class="grid-item">Item 2</div>
  <div class="grid-item">Item 3</div>
  <div class="grid-item">Item 4</div>
  <div class="grid-item">Item 5</div>
  <div class="grid-item">Item 6</div>
</div>`,
            css: `.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  padding: 20px;
}

.grid-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  font-weight: 600;
  transition: all 0.3s;
  cursor: pointer;
}

.grid-item:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}`,
            js: `document.querySelectorAll('.grid-item').forEach((item, index) => {
  item.addEventListener('click', () => {
    alert('Item ' + (index + 1) + ' diklik!');
  });
});`
        }
    };
    
    const example = examples[exampleType];
    if (example) {
        document.getElementById('html-editor').value = example.html;
        document.getElementById('css-editor').value = example.css;
        document.getElementById('js-editor').value = example.js;
        
        // Switch to HTML tab
        document.querySelector('[data-tab="html"]').click();
        
        // Run code
        setTimeout(runCode, 100);
        
        // Scroll to editor
        document.querySelector('.code-editor-container').scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize code editor with default preview
window.addEventListener('load', () => {
    setTimeout(runCode, 500);
});

console.log('TechInstall Website Script Loaded Successfully!');


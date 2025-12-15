function createPetal() {
    const petalContainer = document.getElementById('petalContainer');
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    const colors = ['#ffc2d1', '#ff8fab', '#ffb3c1', '#ff99aa', '#ffe0e9'];
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    const size = Math.random() * 15 + 8; 
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.top = '-20px';
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    const duration = Math.random() * 12 + 6;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * 5}s`;
    
    petalContainer.appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, duration * 1000 + 5000);
}


setInterval(createPetal, 300);


const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});
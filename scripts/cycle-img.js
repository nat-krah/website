function scrambleText(element, newText) {
    const chars    = '!<>-_\\/[]{}—=+*^?#________';
    const duration = 600;   // total animation time in ms
    const steps    = 18;    // number of scramble frames
    const interval = duration / steps;
    let frame = 0;
    
    const tick = setInterval(() => {
        frame++;
        const progress = frame / steps;

        element.textContent = newText
            .split('')
            .map((char, i) => {
                if (char === ' ') return ' ';
                if (i / newText.length < progress) return char;
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if (frame >= steps) {
            clearInterval(tick);
            element.textContent = newText;
        }
    }, interval);
}

(function (){
    const section = document.querySelector('.project-content');

    const images   = JSON.parse(section.dataset.img      || '[]');
    const captions = JSON.parse(section.dataset.captions || '[]');

    if (images.length <= 1) return;

    // Preload all images so cycling feels instant
    images.forEach(src => { new Image().src = src; });

    let current = 0;

    const img     = section.querySelector('.img-project');
    const caption = section.querySelector('.img-caption');
    const prevBtn = section.querySelector('.prev-btn');
    const nextBtn = section.querySelector('.next-btn');

    function goTo(index) {
        current = (index + images.length) % images.length;

        img.style.opacity = '0';

        setTimeout(() => {
            img.src = images[current];
            img.alt = captions[current] ?? '';
            img.style.opacity = '1';
        }, 300);

        scrambleText(caption, captions[current] ?? '');
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
})();
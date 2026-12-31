const overlay = document.getElementById('imageOverlay');
const overlayImage = document.getElementById('overlayImage');
const inFrame = window.parent !== window;

function openOverlay(src) {
    if (!overlay) return;
    overlay.style.display = 'flex';
    overlayImage.src = src;
    document.body.style.overflow = 'hidden';
}

function closeOverlay() {
    if (!overlay) return;
    overlay.style.display = 'none';
    overlayImage.src = '';
    document.body.style.overflow = '';
}

document.querySelectorAll('.enlargeable').forEach((img) => {
    img.addEventListener('click', () => {
        if (inFrame) {
            parent.postMessage({ type: 'enlarge-image', src: img.src }, '*');
        } else {
            openOverlay(img.src);
        }
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (inFrame) {
        parent.postMessage({ type: 'close-image' }, '*');
    } else {
        closeOverlay();
    }
});

if (overlay) {
    overlay.style.display = 'none';
    overlay.addEventListener('click', closeOverlay);

    window.addEventListener('message', (event) => {
        if (event.data?.type === 'enlarge-image') openOverlay(event.data.src);
        if (event.data?.type === 'close-image') closeOverlay();
    });
}
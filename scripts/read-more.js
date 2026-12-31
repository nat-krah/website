function typeScramble(element) {
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const parts = [];
    let node, total = 0;

    while ((node = walker.nextNode())) {
        const text = node.textContent;
        if (!text.trim()) continue;
        parts.push({ node, text, start: total });
        total += text.length;
    }

    const duration = Math.min(1800, 400 + total * 18);
    const startTime = performance.now();
    let frameId;

    function render(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const revealed = Math.floor(progress * total);

        for (const { node, text, start } of parts) {
            const count = revealed - start; // characters revealed in this node
            let output = text.slice(0, Math.max(count, 0));

            if (count >= 0 && count < text.length) {
                output += /\s/.test(text[count])
                    ? text[count]
                    : chars[Math.floor(Math.random() * chars.length)];
            }
            node.textContent = output;
        }

        if (progress < 1) frameId = requestAnimationFrame(render);
    }

    render(startTime);

    return () => {
        cancelAnimationFrame(frameId);
        parts.forEach(({ node, text }) => node.textContent = text);
    };
}

(function () {
    const btn = document.querySelector('.read-more-btn');
    const content = document.querySelector('.read-more-content');
    if (!btn || !content) return;

    const label = btn.querySelector('p');
    let stopScramble;

    btn.addEventListener('click', () => {
        const expand = content.style.display !== 'block';
        content.style.display = expand ? 'block' : 'none';
        label.textContent = expand ? 'Read less' : 'Read more';

        if (expand) stopScramble = typeScramble(content);
        else stopScramble();
    });
})();

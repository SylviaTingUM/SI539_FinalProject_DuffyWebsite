function openLightbox(src) {
    lastFocusedElement = document.activeElement;
    const modal = document.getElementById('lightbox');
    const modalImg = document.getElementById('modal-img');
    const downloadLink = document.getElementById('download-btn');
    const closeBtn = modal.querySelector('.close-btn');

    modalImg.src = src;
    downloadLink.href = src;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        downloadLink.focus();
    }, 100);

    modal.onkeydown = function(e) {
        if (e.key === 'Tab') {
            const focusableElements = [closeBtn, downloadLink];
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    };
}

function closeLightbox() {
    const modal = document.getElementById('lightbox');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") closeLightbox();
});

const downloadBtn = document.querySelector('.download-btn');

downloadBtn.addEventListener('click', (e) => {
    // Pequena animação de clique
    downloadBtn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        downloadBtn.style.transform = 'scale(1)';
    }, 150);

    
});
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('.login-btn');
    const originalText = btn.dataset.text;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let interval = null;

    btn.addEventListener('mouseover', () => {
        let iteration = 0;
        
        clearInterval(interval);
        
        interval = setInterval(() => {
            btn.innerText = originalText.split("")
                .map((letter, index) => {
                    if(index < iteration) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");

            if(iteration >= originalText.length) {
                clearInterval(interval);
            }
            
            iteration += 1 / 3;
        }, 30);
    });
});
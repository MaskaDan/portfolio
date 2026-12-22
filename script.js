const switcher = document.getElementById('themeSwitcher');
const desSection = document.getElementById('desSection');
const devSection = document.getElementById('devSection');

switcher.addEventListener('click', () => {
    document.body.classList.toggle('dev-mode');
});
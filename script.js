// 1. On attrape le bouton et le body du HTML
const bouton = document.getElementById('bouton-theme');
const corpsPage = document.body;

// 2. On écoute le clic sur le bouton
bouton.addEventListener('click', function() {
    // 3. La fonction .toggle() ajoute la classe si elle n'y est pas, 
    // et l'enlève si elle y est déjà (comme un interrupteur de lumière)
    corpsPage.classList.toggle('dark-theme');

    // 4. Bonus : On change le texte du bouton selon le mode actif
    if (corpsPage.classList.contains('dark-theme')) {
        bouton.innerHTML = "☀️ Mode Clair";
    } else {
        bouton.innerHTML = "🌙 Mode Sombre";
    }
});

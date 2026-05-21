// Gestionnaire de langue fictif (démonstration interactive)
document.addEventListener('DOMContentLoaded', () => {
    const langLinks = document.querySelectorAll('.lang-link');
    
    langLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = link.getAttribute('data-lang');
            
            // Retirer la classe active de tous
            langLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Simulation de changement de langue (tu pourras plus tard remplacer les textes)
            if(selectedLang === 'en') {
                alert('🌍 Language switched to English (démo) — tu pourras traduire tout le contenu plus tard.');
                // Ici tu pourrais modifier dynamiquement les textes
            } else {
                alert('🇫🇷 Langue française activée');
            }
        });
    });
    
    // Ajouter un effet d'animation au scroll (optionnel)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.style.padding = '6px 0';
        } else {
            navbar.style.padding = '12px 0';
        }
    });
    
    console.log('Site CERIG prêt — version professionnelle');
});
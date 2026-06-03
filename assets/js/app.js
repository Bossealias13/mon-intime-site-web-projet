"use strict";

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SÉLECTION DES ÉLÉMENTS ---
    const preloader = document.getElementById('preloader');
    const promoModal = document.getElementById('promo-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const newsletterForm = document.getElementById('newsletter-form');
    
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mainNav = document.getElementById('main-nav');
    const dropdownTrigger = document.querySelector('.dropdown-trigger');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    // --- 2. GESTION DU PRELOADER & SÉQUENÇAGE ---
    window.addEventListener('load', () => {
        // Temps minimal d'affichage du preloader (1 seconde)
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('hidden');
                
                // Après la transition CSS (0.6s), on retire le preloader
                setTimeout(() => {
                    preloader.remove();
                    
                    // Une fois le site prêt, on attend 5 secondes avant la modale
                    setTimeout(() => {
                        if (promoModal) {
                            promoModal.showModal();
                        }
                    }, 5000); 
                    
                }, 600); 
            }
        }, 1000);
    });

    // --- 3. MENU BURGER (Mobile) ---
    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
            const iconImg = hamburgerBtn.querySelector('.icon-burger');
            
            // Basculer l'état
            hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('open');
            
            if (iconImg) {
                const currentSrc = iconImg.src;
                if (!isExpanded) {
                    // Si on ouvre le menu, on affiche la croix
                    iconImg.src = currentSrc.replace('menu.svg', 'fermer.svg');
                } else {
                    // Si on ferme le menu, on remet le menu burger
                    iconImg.src = currentSrc.replace('fermer.svg', 'menu.svg');
                }
            }
        });
    }

    // --- 4. MENU DÉROULANT "PRODUITS" ---
    if (dropdownTrigger && dropdownMenu) {
        dropdownTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            dropdownMenu.classList.toggle('show');
        });

        // Fermer le menu si on clique ailleurs sur la page
        window.addEventListener('click', (e) => {
            if (!e.target.matches('.dropdown-trigger')) {
                dropdownMenu.classList.remove('show');
            }
        });
    }

    // --- 5. MODALE : FERMETURE ---
    // Par la croix
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (promoModal) promoModal.close();
        });
    }

    // Par le clic extérieur (le backdrop)
    if (promoModal) {
        promoModal.addEventListener('click', (e) => {
            const dialogDimensions = promoModal.getBoundingClientRect();
            if (
                e.clientX < dialogDimensions.left ||
                e.clientX > dialogDimensions.right ||
                e.clientY < dialogDimensions.top ||
                e.clientY > dialogDimensions.bottom
            ) {
                promoModal.close();
            }
        });
    }

    // --- 6. SOUMISSION FORMULAIRE ---
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Empêche le rechargement réel de la page
            
            const nom = document.getElementById('nom')?.value || 'Visiteur';
            
            console.log(`Données reçues : ${nom}`);
            alert(`Merci ${nom} ! Nous avons bien reçu votre demande.`);
            
            if (promoModal) promoModal.close();
        });
    }
});
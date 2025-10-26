let activeCard = null;
let modal = null;
let fileInput = null;
let fileName = null;
let modalForm = null;

document.addEventListener('DOMContentLoaded', () => {
    initializeThemeSystem();
    initializeFormToggles();
    setupEventListeners();
});

function initializeThemeSystem() {
    const themeSwitch = document.getElementById('theme-switch');
    if (!themeSwitch) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeSwitch.checked = savedTheme === 'dark';

    themeSwitch.addEventListener('change', () => {
        const theme = themeSwitch.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });
}

function initializeFormToggles() {
    const formToggles = document.querySelectorAll('.form-toggle');
    if (formToggles.length === 0) return;

    const forms = {
        individual: document.getElementById('individual-form'),
        company: document.getElementById('company-form')
    };

    if (!forms.individual || !forms.company) return;

    formToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const formType = toggle.getAttribute('data-form');
            if (formType !== 'individual' && formType !== 'company') return;

            formToggles.forEach(t => t.classList.remove('active'));
            toggle.classList.add('active');

            forms.individual.classList.toggle('hidden', formType !== 'individual');
            forms.company.classList.toggle('hidden', formType !== 'company');
        });
    });
}

function setupEventListeners() {
    modal = document.getElementById('application-modal');
    if (modal) {
        fileInput = modal.querySelector('input[type="file"]');
        fileName = modal.querySelector('.file-name');
        modalForm = modal.querySelector('form');

        if (fileInput && fileName) {
            fileInput.addEventListener('change', function() {
                fileName.textContent = this.files[0] ? this.files[0].name : 'Aucun fichier choisi';
            });
        }

        if (modalForm) {
            modalForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Candidature envoyée avec succès !');
                closeModal();
            });
        }
    }

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('learn-more-btn')) {
            const card = e.target.closest('.job-card');
            const details = card?.querySelector('.job-details');
            if (card && details) {
                toggleJobDetails(card, details);
            }
        }
        
        if (e.target.classList.contains('apply-now-btn')) {
            const jobTitle = e.target.getAttribute('data-job-title');
            const company = e.target.getAttribute('data-company');
            openModal(jobTitle, company);
        }

        if (e.target.classList.contains('modal-close') || e.target === modal) {
            closeModal();
        }
    });

    const menuToggle = document.querySelector('.menu');
    const nav = document.querySelector('.nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    const resetFiltersBtn = document.querySelector('.reset-filters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            document.querySelectorAll('.filter-checkbox, .filters input[type="text"]').forEach(input => {
                if(input.type === 'checkbox') input.checked = false;
                if(input.type === 'text') input.value = '';
            });
        });
    }
}

/**
 * Déplie ou replie les détails d'une carte d'annonce.
 * @param {HTMLElement} card - La carte d'annonce.
 * @param {HTMLElement} details - La section des détails à afficher/cacher.
 */
function toggleJobDetails(card, details) {
    if (activeCard && activeCard !== card) {
        const prevDetails = activeCard.querySelector('.job-details');
        activeCard.classList.remove('expanded');
        if (prevDetails) {
            prevDetails.style.maxHeight = '0';
        }
    }

    if (card.classList.contains('expanded')) {
        card.classList.remove('expanded');
        details.style.maxHeight = '0';
        activeCard = null;
    } else {
        card.classList.add('expanded');
        details.style.maxHeight = `${details.scrollHeight}px`;
        activeCard = card;
    }
}

/**
 * Ouvre la modale de candidature.
 * @param {string} jobTitle - Le titre du poste.
 * @param {string} company - Le nom de l'entreprise.
 */
async function openModal(jobTitle, company) {
    if (!modal) return;

    const modalJobTitle = modal.querySelector('#modal-job-title');
    const jobTitleInput = modal.querySelector('#job-title');
    const companyInput = modal.querySelector('#company');
    const fullNameInput = modal.querySelector('#full-name');
    const emailInput = modal.querySelector('#email');

    if (modalJobTitle) modalJobTitle.textContent = `Candidature : ${jobTitle} - ${company}`;
    if (jobTitleInput) jobTitleInput.value = jobTitle;
    if (companyInput) companyInput.value = company;

    try {
        const response = await fetch('/api/me');
        if (response.ok) {
            const userData = await response.json();
            if (fullNameInput) fullNameInput.value = userData.fullName;
            if (emailInput) emailInput.value = userData.email;
        }
    } catch (error) {
        console.log('Utilisateur non connecté, affichage du formulaire vide.');
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!modal) return;
    
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    if (modalForm) modalForm.reset();
    if (fileName) fileName.textContent = 'Aucun fichier choisi';
}
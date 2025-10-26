let state = {
    jobs: [],
    companies: [],
    users: [],
    applications: []
};

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.dashboard-section');
const addButtons = document.querySelectorAll('.add-button');
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close-modal');
const forms = document.querySelectorAll('form');
const themeSwitch = document.getElementById('theme-switch');
let currentSection = 'jobs';

function toggleTheme(e) {
    document.body.classList.toggle('dark-theme', e.target.checked);
    localStorage.setItem('theme', e.target.checked ? 'dark' : 'light');
}

if (themeSwitch) {
    themeSwitch.addEventListener('change', toggleTheme);
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-theme');
        themeSwitch.checked = true;
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        const form = modal.querySelector('form');
        if (form) form.reset();
    }
}

function loadSectionData(sectionId) {
    if (state[sectionId]) {
        renderTable(sectionId, state[sectionId]);
    }
}

function switchSection(sectionId) {
    currentSection = sectionId;
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
    });
    sections.forEach(section => {
        section.style.display = section.id === `${sectionId}-section` ? 'block' : 'none';
    });
    loadSectionData(sectionId);
}

function handleFormSubmit(formId, data) {
    let updatedData = { ...data, id: Date.now() };
    switch (formId) {
        case 'job-form':
            state.jobs.push(updatedData);
            updateJobsCount();
            break;
        case 'company-form':
            state.companies.push(updatedData);
            updateCompaniesCount();
            break;
        case 'user-form':
            state.users.push(updatedData);
            updateUsersCount();
            break;
    }
    closeModal(`${formId.replace('form', '')}-modal`);
    renderTable(currentSection, state[currentSection]);
    showNotification('Enregistrement réussi', 'success');
}

function updateJobsCount() {
    document.getElementById('jobs-count').textContent = state.jobs.length;
}

function updateCompaniesCount() {
    document.getElementById('companies-count').textContent = state.companies.length;
}

function updateUsersCount() {
    document.getElementById('users-count').textContent = state.users.length;
}

function updateApplicationsCount() {
    document.getElementById('applications-count').textContent = state.applications.length;
}

function createTableCell(text) {
    const td = document.createElement('td');
    td.textContent = text || '';
    return td;
}

function createActionButton(className, text, id) {
    const button = document.createElement('button');
    button.className = `action-btn ${className}`;
    button.textContent = text;
    button.dataset.id = id;
    return button;
}

function renderTable(section, data) {
    const tbody = document.querySelector(`#${section}-table tbody`);
    tbody.textContent = '';
    
    data.forEach(item => {
        const tr = document.createElement('tr');
        
        switch (section) {
            case 'jobs': {
                tr.appendChild(createTableCell(item.title));
                tr.appendChild(createTableCell(item.company));
                tr.appendChild(createTableCell(item.type));
                tr.appendChild(createTableCell(item.location));
                tr.appendChild(createTableCell(item.date ? new Date(item.date).toLocaleDateString() : ''));
                
                const actionsTd = document.createElement('td');
                actionsTd.appendChild(createActionButton('edit', 'Éditer', item.id));
                actionsTd.appendChild(createActionButton('delete', 'Supprimer', item.id));
                tr.appendChild(actionsTd);
                break;
            }
            case 'companies': {
                tr.appendChild(createTableCell(item.name));
                tr.appendChild(createTableCell(item.sector));
                tr.appendChild(createTableCell(item.location));
                tr.appendChild(createTableCell(item.website));
                
                const actionsTd = document.createElement('td');
                actionsTd.appendChild(createActionButton('edit', 'Éditer', item.id));
                actionsTd.appendChild(createActionButton('delete', 'Supprimer', item.id));
                tr.appendChild(actionsTd);
                break;
            }
            case 'users': {
                tr.appendChild(createTableCell(item.name));
                tr.appendChild(createTableCell(item.email));
                tr.appendChild(createTableCell(item.role));
                tr.appendChild(createTableCell(item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''));
                
                const actionsTd = document.createElement('td');
                actionsTd.appendChild(createActionButton('edit', 'Éditer', item.id));
                actionsTd.appendChild(createActionButton('delete', 'Supprimer', item.id));
                tr.appendChild(actionsTd);
                break;
            }
            case 'applications': {
                tr.appendChild(createTableCell(item.candidate));
                tr.appendChild(createTableCell(item.job));
                tr.appendChild(createTableCell(item.company));
                tr.appendChild(createTableCell(item.date ? new Date(item.date).toLocaleDateString() : ''));
                tr.appendChild(createTableCell(item.status));
                
                const actionsTd = document.createElement('td');
                actionsTd.appendChild(createActionButton('view', 'Voir', item.id));
                actionsTd.appendChild(createActionButton('update-status', 'Statut', item.id));
                tr.appendChild(actionsTd);
                break;
            }
        }
        tbody.appendChild(tr);
    });
    setupActionButtons(section);
}

function setupActionButtons(section) {
    const table = document.getElementById(`${section}-table`);
    table.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (!btn) return;
        const id = btn.getAttribute('data-id');
        const action = btn.classList.contains('edit') ? 'edit' : 
                      btn.classList.contains('delete') ? 'delete' : 
                      btn.classList.contains('view') ? 'view' : 'update-status';

        switch (action) {
            case 'edit':
                handleEdit(section, id);
                break;
            case 'delete':
                handleDelete(section, id);
                break;
            case 'view':
                handleView(section, id);
                break;
            case 'update-status':
                handleStatusUpdate(id);
                break;
        }
    });
}

function handleEdit(section, id) {
    const item = state[section].find(item => item.id == id);
    if (item) {
        const modalId = `${section.slice(0, -1)}-modal`;
        const form = document.getElementById(`${section.slice(0, -1)}-form`);
        Object.entries(item).forEach(([key, value]) => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) input.value = value;
        });
        openModal(modalId);
    }
}

function handleDelete(section, id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
        state[section] = state[section].filter(item => item.id != id);
        renderTable(section, state[section]);
        showNotification('Élément supprimé', 'success');
    }
}

function handleView(section, id) {
    console.log(`Viewing ${section} with ID ${id}`);
}

function handleStatusUpdate(id) {
    const application = state.applications.find(app => app.id == id);
    if (application) {
        const newStatus = prompt('Nouveau statut :', application.status);
        if (newStatus) {
            application.status = newStatus;
            renderTable('applications', state.applications);
            showNotification('Statut mis à jour', 'success');
        }
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal.id);
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal.id);
        });
    });

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            handleFormSubmit(form.id, data);
        });
    });

    updateJobsCount();
    updateCompaniesCount();
    updateUsersCount();
    updateApplicationsCount();

    const hash = window.location.hash.slice(1) || 'jobs';
    switchSection(hash);
});
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mdpRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/;
const nameRegex = /^[a-zA-ZÀ-ÿ\s'\-]+$/;
const companyRegex = /^[a-zA-Z0-9À-ÿ\s'\-&]+$/;
const phoneRegex = /^\+?[0-9\s\-]{7,15}$/;
const registrationRegex = /^\d{14}$/;

function showMessage(form, message, isSuccess = false) {
    let feedback = form.querySelector('.feedback-message');
    if (!feedback) {
        feedback = document.createElement('div');
        feedback.className = 'feedback-message';
        feedback.style.fontSize = '14px';
        feedback.style.marginTop = '10px';
        feedback.style.textAlign = 'center';
        form.appendChild(feedback);
    }
    feedback.style.color = isSuccess ? 'green' : 'red';
    feedback.textContent = message;
}

function clearMessage(form) {
    const feedback = form.querySelector('.feedback-message');
    if (feedback) {
        feedback.remove();
    }
}

async function handleFormSubmit(form, url) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    clearMessage(form);

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.status === 201) {
            const result = await response.json();
            showMessage(form, result.message, true);
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        } else if (response.ok) {
            window.location.href = response.url;
        } else {
            const errorText = await response.text();
            showMessage(form, errorText);
        }
    } catch (err) {
        showMessage(form, "Erreur de connexion au serveur.");
    }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleFormSubmit(loginForm, '/login');
    });
}

const individualForm = document.getElementById("individual-form");
if (individualForm) {
    individualForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleFormSubmit(individualForm, '/register');
    });
}

const companyForm = document.getElementById("company-form");
if (companyForm) {
    companyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleFormSubmit(companyForm, '/register');
    });
}
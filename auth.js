// Sistema de Autenticação
class AuthSystem {
    constructor() {
        this.users = [
            {
                email: 'aluno@academiadobaixo.com',
                password: '123456',
                name: 'Aluno VIP'
            }
        ];
        this.init();
    }

    init() {
        this.checkLoginStatus();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const registerLink = document.getElementById('registerLink');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        
        if (registerLink) {
            registerLink.addEventListener('click', (e) => this.handleRegister(e));
        }
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.setUserSession(user);
            window.location.href = 'courses.html';
        } else {
            if (errorMessage) {
                errorMessage.style.display = 'block';
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                }, 5000);
            }
        }
    }

    handleRegister(e) {
        e.preventDefault();
        alert('Sistema de cadastro em desenvolvimento! Use os dados de demonstração.');
    }

    setUserSession(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    getUserSession() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }

    checkLoginStatus() {
        const currentUser = this.getUserSession();
        const protectedPages = ['courses.html'];
        const currentPage = window.location.pathname.split('/').pop();

        if (protectedPages.includes(currentPage) && !currentUser) {
            window.location.href = 'index.html';
            return;
        }

        if (currentUser) {
            this.updateUIWithUser(currentUser);
        }
    }

    updateUIWithUser(user) {
        const userNameElements = document.querySelectorAll('#userName, #displayUserName');
        userNameElements.forEach(element => {
            if (element) element.textContent = user.name;
        });
    }

    logout() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// Inicializar sistema de autenticação
const auth = new AuthSystem();

// Logout button
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => auth.logout());
}
// Variables globales para almacenar datos
let users = [];
let doctors = [];
let currentUser = null;

// Cargar datos del almacenamiento al iniciar
window.onload = function() {
    loadData();
    displayDoctors();
};

function loadData() {
    // Simular carga de datos (en una aplicación real, esto vendría de una base de datos)
    if (!users.length) {
        // Usuario administrador por defecto
        users.push({
            id: 'admin001',
            name: 'Administrador',
            email: 'admin@hospital.com',
            password: 'admin123',
            phone: '555-0000'
        });
    }

    if (!doctors.length) {
        // Algunos médicos de ejemplo
        doctors.push(
            {
                id: 'DOC001',
                name: 'Dr. Juan Pérez',
                specialty: 'Cardiología',
                phone: '555-1234',
                email: 'juan.perez@hospital.com'
            },
            {
                id: 'DOC002',
                name: 'Dra. María García',
                specialty: 'Pediatría',
                phone: '555-5678',
                email: 'maria.garcia@hospital.com'
            }
        );
    }
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        tabs[0].classList.add('active');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        tabs[1].classList.add('active');
    }
}

function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);

    setTimeout(() => {
        alertContainer.innerHTML = '';
    }, 5000);
}

function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('main-section').classList.remove('hidden');
        showAlert('Inicio de sesión exitoso', 'success');
        displayDoctors();
    } else {
        showAlert('Credenciales incorrectas', 'error');
    }
}

function register(event) {
    event.preventDefault();

    const id = document.getElementById('reg-id').value;
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const phone = document.getElementById('reg-phone').value;

    // Verificar si el usuario ya existe
    if (users.find(u => u.email === email || u.id === id)) {
        showAlert('El usuario ya existe con ese correo o ID', 'error');
        return;
    }

    // Crear nuevo usuario
    const newUser = { id, name, email, password, phone };
    users.push(newUser);

    showAlert('Usuario registrado exitosamente', 'success');
    switchAuthTab('login');
    
    // Limpiar formulario
    document.getElementById('register-form').reset();
}

function addDoctor(event) {
    event.preventDefault();

    const id = document.getElementById('doctor-id').value;
    const name = document.getElementById('doctor-name').value;
    const specialty = document.getElementById('doctor-specialty').value;
    const phone = document.getElementById('doctor-phone').value;
    const email = document.getElementById('doctor-email').value;

    // Verificar si el médico ya existe
    if (doctors.find(d => d.id === id || d.email === email)) {
        showAlert('Ya existe un médico con ese ID o correo', 'error');
        return;
    }

    // Agregar nuevo médico
    const newDoctor = { id, name, specialty, phone, email };
    doctors.push(newDoctor);

    showAlert('Médico agregado exitosamente', 'success');
    displayDoctors();
    
    // Limpiar formulario
    event.target.reset();
}

function deleteDoctor(doctorId) {
    if (confirm('¿Está seguro de que desea eliminar este médico?')) {
        doctors = doctors.filter(d => d.id !== doctorId);
        displayDoctors();
        showAlert('Médico eliminado exitosamente', 'success');
    }
}

function displayDoctors() {
    const doctorsList = document.getElementById('doctors-list');
    
    if (doctors.length === 0) {
        doctorsList.innerHTML = '<p style="text-align: center; color: #666;">No hay médicos registrados</p>';
        return;
    }

    doctorsList.innerHTML = doctors.map(doctor => `
        <div class="doctor-card">
            <div class="doctor-info">
                <div class="doctor-details">
                    <h4>${doctor.name}</h4>
                    <p><strong>ID:</strong> ${doctor.id}</p>
                    <p><strong>Especialidad:</strong> ${doctor.specialty}</p>
                    <p><strong>Teléfono:</strong> ${doctor.phone}</p>
                    <p><strong>Email:</strong> ${doctor.email}</p>
                </div>
                <button class="btn btn-danger" onclick="deleteDoctor('${doctor.id}')">
                    🗑️ Eliminar
                </button>
            </div>
        </div>
    `).join('');
}

function logout() {
    currentUser = null;
    document.getElementById('auth-section').classList.remove('hidden');
    document.getElementById('main-section').classList.add('hidden');
    document.getElementById('login-form').reset();
    showAlert('Sesión cerrada exitosamente', 'success');
}


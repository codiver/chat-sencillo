// Inicializar Socket.io
const socket = io();

// Elementos del DOM
const loginScreen = document.getElementById('loginScreen');
const chatScreen = document.getElementById('chatScreen');
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('usernameInput');
const currentUserSpan = document.getElementById('currentUser');
const leaveBtn = document.getElementById('leaveBtn');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const messagesContainer = document.getElementById('messages');
const usersList = document.getElementById('usersList');

let currentUsername = '';

// Manejar el login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    
    if (username) {
        currentUsername = username;
        currentUserSpan.textContent = username;
        
        // Ocultar pantalla de login y mostrar chat
        loginScreen.classList.add('hidden');
        chatScreen.classList.remove('hidden');
        
        // Unirse al chat
        socket.emit('join', username);
        
        // Enfocar el input de mensaje
        messageInput.focus();
    }
});

// Manejar envío de mensajes
messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value.trim();
    
    if (message) {
        socket.emit('chat message', { message });
        messageInput.value = '';
    }
});

// Manejar botón de salir
leaveBtn.addEventListener('click', () => {
    socket.disconnect();
    location.reload();
});

// Escuchar mensajes del chat
socket.on('chat message', (data) => {
    addMessage(data, data.username === currentUsername);
});

// Escuchar cuando un usuario se une
socket.on('user joined', (data) => {
    addSystemMessage(data.message);
});

// Escuchar cuando un usuario se va
socket.on('user left', (data) => {
    addSystemMessage(data.message);
});

// Actualizar lista de usuarios
socket.on('users list', (users) => {
    updateUsersList(users);
});

// Función para agregar un mensaje al chat
function addMessage(data, isOwnMessage = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isOwnMessage ? 'own' : ''}`;
    
    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-username">${data.username}</span>
            <span class="message-time">${data.timestamp}</span>
        </div>
        <div class="message-text">${escapeHtml(data.message)}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Función para agregar mensajes del sistema
function addSystemMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message system';
    messageDiv.innerHTML = `<div class="message-text">${escapeHtml(message)}</div>`;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Función para actualizar la lista de usuarios
function updateUsersList(users) {
    usersList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = user.username;
        if (user.username === currentUsername) {
            li.style.fontWeight = 'bold';
            li.style.color = '#667eea';
        }
        usersList.appendChild(li);
    });
}

// Función para hacer scroll hacia abajo
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Función para escapar HTML y prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Manejar Enter en el input de mensaje
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        messageForm.dispatchEvent(new Event('submit'));
    }
});

// Manejar Enter en el input de username
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        loginForm.dispatchEvent(new Event('submit'));
    }
});

// Enfocar el input de username al cargar la página
window.addEventListener('load', () => {
    usernameInput.focus();
});

// Manejar desconexión
socket.on('disconnect', () => {
    addSystemMessage('Se ha perdido la conexión con el servidor');
});

// Manejar reconexión
socket.on('connect', () => {
    if (currentUsername) {
        socket.emit('join', currentUsername);
    }
});

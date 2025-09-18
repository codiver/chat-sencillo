# Chat Sencillo 💬

Un chat en tiempo real desarrollado con Node.js, Express y Socket.io con una interfaz moderna y responsive.

## Características

- ✨ Interfaz moderna y atractiva
- 🚀 Mensajería en tiempo real
- 👥 Lista de usuarios conectados
- 📱 Diseño responsive
- 🔒 Prevención básica de XSS
- 🎨 Gradientes y animaciones suaves

## Tecnologías Utilizadas

- **Backend**: Node.js, Express.js, Socket.io
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Fuentes**: Google Fonts (Inter)

## Instalación Local

1. Clona el repositorio o descarga los archivos
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor:
   ```bash
   npm start
   ```
   O para desarrollo con auto-reload:
   ```bash
   npm run dev
   ```
4. Abre tu navegador en `http://localhost:3000`

## Estructura del Proyecto

```
chat-sencillo/
├── server.js          # Servidor principal con Socket.io
├── package.json       # Dependencias y scripts
├── README.md         # Documentación
└── public/           # Archivos estáticos
    ├── index.html    # Interfaz principal
    ├── style.css     # Estilos CSS
    └── script.js     # Lógica del cliente
```

## Funcionalidades

### Backend (server.js)
- Servidor Express con Socket.io
- Manejo de conexiones y desconexiones
- Gestión de usuarios conectados
- Retransmisión de mensajes en tiempo real

### Frontend
- Pantalla de login elegante
- Chat en tiempo real con mensajes propios destacados
- Sidebar con usuarios conectados
- Mensajes del sistema para uniones/salidas
- Diseño responsive para móviles

## Despliegue en Render

El proyecto está configurado para desplegarse fácilmente en Render:

1. El `package.json` incluye el script `start` requerido
2. La variable `PORT` se lee desde el entorno
3. Los archivos estáticos se sirven correctamente

## Variables de Entorno

- `PORT`: Puerto del servidor (por defecto 3000)

## Licencia

MIT

// Configuração da API por ambiente
const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

window.ARENA_API_URL = isLocal
    ? 'http://localhost:3000'
    : 'https:https://arena-saude-lazer-landing-page.vercel.app';
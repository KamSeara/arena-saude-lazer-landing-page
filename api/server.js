'use strict';

/* ==================================================
   ARENA SAÚDE & LAZER
   Servidor principal da API
================================================== */

// 1. IMPORTAÇÃO DAS DEPENDÊNCIAS
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const { verifyConnection, sendContactEmails } = require('./services/emailService');

// 2. CONFIGURAÇÕES DO SERVIDOR
const app = express();
const PORT = process.env.PORT || 3000;
const isVercel = process.env.VERCEL === '1';
const allowedOrigins = [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:5501',
    'http://127.0.0.1:5501',
    'https://kamseara.github.io'
];
app.disable('x-powered-by');
if (isVercel) {
    app.set('trust proxy', 1);
}

// 3. MIDDLEWARES DE SEGURANÇA
app.use(helmet());
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origem não autorizada.'));
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '16kb' }));

// 4. LIMITE INDIVIDUAL DE REQUISIÇÕES
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        ok: false,
        message: 'Muitas tentativas. Aguarde alguns minutos.'
    }
});

// 5. LIMITE GLOBAL DE CONTATOS
const globalContactLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000,
    limit: 50,
    keyGenerator: () => 'arena-global-contact',
    standardHeaders: false,
    legacyHeaders: false,
    message: {
        ok: false,
        message: 'Limite temporário de contatos atingido. Tente novamente mais tarde.'
    }
});

// 6. FUNÇÕES AUXILIARES
function sanitize(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email) {
    return (
        email.length <= 254 &&
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email)
    );
}

function formatSource(value) {
    const sources = {
        google: 'Google',
        instagram: 'Instagram',
        indicado: 'Indicação de amigo',
        outro: 'Outro'
    };
    const source = sanitize(value).toLowerCase();
    return Object.hasOwn(sources, source) ? sources[source] : '';
}

// 7. TRATAMENTO DOS DADOS DO FORMULÁRIO
function getContactData(body = {}) {
    return {
        name: sanitize(body.name || body.nome),
        email: sanitize(body.email),
        phone: sanitize(body.phone || body.telefone),
        subject: sanitize(body.subject || body.assunto || body.motivo),
        source: formatSource(body.source || body.origem || body.indicacao || body.comoConheceu),
        message: sanitize(body.message || body.mensagem)
    };
}

// 8. VALIDAÇÃO DOS DADOS
function validateContact(contact) {
    if (contact.name.length < 2 || contact.name.length > 120) {
        return 'Informe um nome válido.';
    }
    if (!isValidEmail(contact.email)) {
        return 'Informe um e-mail válido.';
    }
    if (contact.phone.length > 40) {
        return 'Informe um telefone válido.';
    }
    const allowedSubjects = [
        'informacao',
        'parceria',
        'elogio',
        'reclamacao',
        'outro'
    ];
    if (!allowedSubjects.includes(contact.subject)) {
        return 'Selecione um motivo de contato válido.';
    }
    if (contact.source.length > 150) {
        return 'Origem do contato inválida.';
    }
    if (contact.message.length < 10 || contact.message.length > 3000) {
        return 'A mensagem deve conter entre 10 e 3000 caracteres.';
    }
    return null;
}

// 9. PROTEÇÃO HONEYPOT
function honeypotProtection(req, res, next) {
    if (req.body?.website) {
        console.warn('Envio automatizado bloqueado.');
        return res.status(200).json({
            ok: true,
            confirmation: true,
            message: 'Mensagem recebida com sucesso.'
        });
    }
    return next();
}

// 10. MIDDLEWARE DE VALIDAÇÃO
function contactValidation(req, res, next) {
    const contact = getContactData(req.body || {});
    const validationError = validateContact(contact);
    if (validationError) {
        return res.status(400).json({
            ok: false,
            message: validationError
        });
    }
    req.contact = contact;
    return next();
}

// 11. ROTA PRINCIPAL
app.get('/', (req, res) => {
    return res.json({
        ok: true,
        message: 'API Arena Saúde e Lazer em funcionamento.'
    });
});

// 12. HEALTH CHECK
app.get('/health', (req, res) => {
    return res.json({
        ok: true,
        status: 'online'
    });
});

// 13. ROTA DO FORMULÁRIO DE CONTATO
app.post(
    '/contact',
    contactLimiter,
    honeypotProtection,
    contactValidation,
    globalContactLimiter,
    async (req, res) => {
        try {
            const result = await sendContactEmails(req.contact);
            return res.status(200).json(result);
        } catch (error) {
            console.error(
                'Falha no processamento do contato:',
                error.code || 'CONTACT_ERROR'
            );
            return res.status(502).json({
                ok: false,
                message: 'Não foi possível enviar sua mensagem. Tente novamente mais tarde.'
            });
        }
    }
);

// 14. TRATAMENTO DE ROTAS INEXISTENTES
app.use((req, res) => {
    return res.status(404).json({
        ok: false,
        message: 'Rota não encontrada.'
    });
});

// 15. TRATAMENTO GLOBAL DE ERROS
app.use((error, req, res, next) => {
    console.error(
        'Erro na API:',
        error.type || error.code || 'API_ERROR'
    );
    if (res.headersSent) {
        return next(error);
    }
    const status = error.status === 413 ? 413 : 400;
    return res.status(status).json({
        ok: false,
        message: 'Não foi possível processar a requisição.'
    });
});

// 16. INICIALIZAÇÃO DO SERVIDOR
async function startServer() {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.error('Configure as credenciais no arquivo .env.');
        process.exitCode = 1;
        return;
    }
    try {
        await verifyConnection();
        app.listen(PORT, () => {
            console.log(`API disponível em http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Falha na inicialização:', error.message);
        process.exitCode = 1;
    }
}

// Inicialização local e exportação para a Vercel
if (!isVercel && require.main === module) {
    startServer();
}
module.exports = app;
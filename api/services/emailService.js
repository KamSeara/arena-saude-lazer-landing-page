'use strict';

const nodemailer = require('nodemailer');
const fs = require('node:fs');
const path = require('node:path');
const { createResponse } = require('../templates/responses');
const { createNotification } = require('../templates/notification');

/* ==================================================
   ARENA SAÚDE & LAZER
   Serviço centralizado de envio de e-mails
================================================== */

// 1. CONFIGURAÇÃO DO TRANSPORTE SMTP
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    disableFileAccess: true,
    disableUrlAccess: true
});

// 2. CONFIGURAÇÕES INSTITUCIONAIS
const sender = {
    name: 'Arena Saúde e Lazer',
    address: process.env.EMAIL_USER
};

const receiver = process.env.EMAIL_RECEIVER || process.env.EMAIL_USER;
const logoPath = path.join(__dirname, '../assets/logo.jpg');

// 3. INCORPORAÇÃO DO LOGOTIPO
function getAttachments() {
    return [
        {
            filename: 'arena-logo.jpg',
            content: fs.readFileSync(logoPath),
            contentType: 'image/jpeg',
            contentDisposition: 'inline',
            cid: 'arena-logo'
        }
    ];
}

// 4. VERIFICAÇÃO DA CONEXÃO SMTP
async function verifyConnection() {
    fs.accessSync(logoPath, fs.constants.R_OK);
    await transporter.verify();
    console.log('Serviço SMTP conectado com sucesso.');
    return true;
}

// 5. ENVIO DA NOTIFICAÇÃO PARA A EMPRESA
async function sendNotification(contact) {
    const notification = createNotification(contact);

    const result = await transporter.sendMail({
        from: sender,
        to: { address: receiver },
        replyTo: { address: contact.email },
        subject: notification.subject,
        html: notification.html,
        text: notification.text,
        attachments: getAttachments()
    });

    console.log('Notificação enviada para a empresa.');
    return result;
}

// 6. ENVIO DA RESPOSTA AUTOMÁTICA AO VISITANTE
async function sendConfirmation(contact) {
    const response = createResponse({
        name: contact.name,
        subject: contact.subject
    });

    const result = await transporter.sendMail({
        from: sender,
        to: { address: contact.email },
        replyTo: { address: receiver },
        subject: response.subject,
        html: response.html,
        text: response.text,
        attachments: getAttachments()
    });

    console.log('Confirmação automática enviada.');
    return result;
}

// 7. PROCESSAMENTO COMPLETO DO CONTATO
async function sendContactEmails(contact) {
    await sendNotification(contact);

    let confirmation = false;

    try {
        await sendConfirmation(contact);
        confirmation = true;
    } catch (error) {
        console.error(
            'Falha no envio da confirmação automática:',
            error.code || 'EMAIL_ERROR'
        );
    }

    return {
        ok: true,
        confirmation,
        message: 'Mensagem recebida com sucesso.'
    };
}

// 8. EXPORTAÇÃO DO SERVIÇO
module.exports = {
    verifyConnection,
    sendNotification,
    sendConfirmation,
    sendContactEmails
};
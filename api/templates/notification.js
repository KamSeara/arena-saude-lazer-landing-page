'use strict';

const emailLayout = require('./layout');
const { getResponse } = require('./responses');

/* ==================================================
   ARENA SAÚDE & LAZER
   Notificação de novos contatos
================================================== */


/* ==================================================
   1. PROTEÇÃO DO CONTEÚDO HTML
================================================== */

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}


/* ==================================================
   2. COMPONENTE DE INFORMAÇÃO
================================================== */

function informationRow(label, value) {
    return `
        <tr>
            <td style="padding:14px 16px;
                border-bottom:1px solid #e2e4ef;">

                <p style="margin:0 0 5px;
                    color:#666666;
                    font-size:12px;">

                    ${escapeHtml(label)}

                </p>

                <p style="margin:0;
                    color:#191970;
                    font-size:15px;
                    font-weight:bold;
                    overflow-wrap:anywhere;">

                    ${escapeHtml(value || 'Não informado')}

                </p>

            </td>
        </tr>
    `;
}


/* ==================================================
   3. CONSTRUÇÃO DA NOTIFICAÇÃO
================================================== */

function createNotification({
    name,
    email,
    phone,
    subject,
    source,
    message
}) {

    const category = getResponse(subject).category;

    const safeMessage = escapeHtml(message)
        .replace(/\r?\n/g, '<br>');

    const date = new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'America/Bahia'
    }).format(new Date());

    const replyLink = escapeHtml(
        `mailto:${encodeURIComponent(email)}?subject=${
            encodeURIComponent(
                'Retorno do seu contato | Arena Saúde e Lazer'
            )
        }`
    );

    const content = `

        <!-- INTRODUÇÃO -->

        <p style="margin:0 0 22px;">
            Uma nova mensagem foi enviada através do
            formulário de contato do site da Arena
            Saúde &amp; Lazer.
        </p>


        <!-- MOTIVO DO CONTATO -->

        <table role="presentation"
            width="100%"
            cellspacing="0"
            cellpadding="0"
            style="background-color:#191970;
                border-radius:8px;">

            <tr>
                <td style="padding:20px; color:#ffffff;">

                    <p style="margin:0 0 6px;
                        font-size:12px;
                        color:#dadaf0;">

                        MOTIVO DO CONTATO

                    </p>

                    <p style="margin:0;
                        font-size:19px;
                        font-weight:bold;">

                        ${escapeHtml(category)}

                    </p>

                </td>
            </tr>

        </table>


        <!-- DADOS DO VISITANTE -->

        <h3 style="color:#191970;
            font-size:17px;
            margin:28px 0 14px;">

            Dados do contato

        </h3>

        <table role="presentation"
            width="100%"
            cellspacing="0"
            cellpadding="0"
            style="background-color:#f5f6fb;
                border-radius:8px;">

            ${informationRow('Nome completo', name)}

            ${informationRow('E-mail', email)}

            ${phone ? informationRow('Telefone', phone) : ''}

            ${informationRow('Como conheceu a Arena', source)}

            ${informationRow('Data do recebimento', date)}

        </table>


        <!-- MENSAGEM DO VISITANTE -->

        <h3 style="color:#191970;
            font-size:17px;
            margin:28px 0 14px;">

            Mensagem recebida

        </h3>

        <table role="presentation"
            width="100%"
            cellspacing="0"
            cellpadding="0"
            style="background-color:#f5f6fb;
                border-radius:8px;">

            <tr>
                <td style="padding:20px;
                    color:#333333;
                    line-height:1.8;
                    overflow-wrap:anywhere;">

                    ${safeMessage}

                </td>
            </tr>

        </table>


        <!-- BOTÃO DE RESPOSTA -->

        <table role="presentation"
            width="100%"
            cellspacing="0"
            cellpadding="0">

            <tr>
                <td align="center"
                    style="padding:30px 0 18px;">

                    <a href="${replyLink}"
                        style="display:inline-block;
                            background-color:#191970;
                            color:#ffffff;
                            padding:15px 28px;
                            border-radius:8px;
                            text-decoration:none;
                            font-size:14px;
                            font-weight:bold;">

                        Responder ao contato

                    </a>

                </td>
            </tr>

        </table>

        <p style="text-align:center;
            color:#777777;
            font-size:12px;">

            Utilize o botão acima ou responda
            diretamente a este e-mail.

        </p>
    `;


    /* VERSÃO HTML */

    const html = emailLayout({
        title: 'Novo contato recebido!',
        content
    });


    /* VERSÃO EM TEXTO SIMPLES */

    const text = [
        'NOVO CONTATO — ARENA SAÚDE & LAZER',
        '',
        `Motivo: ${category}`,
        `Nome: ${name}`,
        `E-mail: ${email}`,
        ...(phone ? [`Telefone: ${phone}`] : []),
        `Como conheceu a Arena: ${source || 'Não informado'}`,
        `Data: ${date}`,
        '',
        'Mensagem:',
        message,
        '',
        'Responda diretamente ao visitante.'
    ].join('\n');


    /* RETORNO DO MODELO */

    return {
        subject: `Novo contato | ${category}`,
        html,
        text
    };
}


/* ==================================================
   4. EXPORTAÇÃO DO MÓDULO
================================================== */

module.exports = {
    createNotification
};
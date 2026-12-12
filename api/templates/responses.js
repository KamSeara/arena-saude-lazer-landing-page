'use strict';

const emailLayout = require('./layout');
const emailSignature = require('./signature');

/* ==================================================
   ARENA SAÚDE & LAZER
   Respostas automáticas personalizadas
================================================== */


/* ==================================================
   1. MODELOS DE RESPOSTA
================================================== */

const responses = {

    // SOLICITAÇÃO DE INFORMAÇÕES
    informacoes: {
        category: 'Solicitação de informações',
        subject: 'Recebemos sua solicitação de informações!',
        title: 'Vamos conversar?',
        paragraphs: [
            'Agradecemos pelo seu interesse em conhecer a Arena Saúde & Lazer.',

            'Recebemos sua solicitação de informações. Nossa equipe irá analisar sua mensagem e entrar em contato para esclarecer suas dúvidas e apresentar nossas soluções.',

            'Será um prazer ajudar você a conhecer melhor nossos serviços e projetos.'
        ]
    },

    // PROPOSTA DE PARCERIA
    parceria: {
        category: 'Proposta de parceria',
        subject: 'Recebemos sua proposta de parceria!',
        title: 'Vamos construir juntos?',
        paragraphs: [
            'Ficamos felizes com seu interesse em estabelecer uma parceria com a Arena Saúde & Lazer.',

            'Acreditamos que grandes projetos nascem de boas conexões. Nossa equipe irá analisar sua proposta e entrar em contato para conversarmos sobre as possibilidades de colaboração.',

            'Agradecemos pela oportunidade de construir algo juntos.'
        ]
    },

    // ELOGIO
    elogio: {
        category: 'Elogio',
        subject: 'Agradecemos pelo seu carinho!',
        title: 'Seu reconhecimento faz a diferença!',
        paragraphs: [
            'Receber sua mensagem nos deixa muito felizes!',

            'Seu reconhecimento é uma motivação para continuarmos desenvolvendo nosso trabalho com dedicação, responsabilidade e compromisso.',

            'Agradecemos por dedicar um momento do seu dia para compartilhar sua experiência conosco.'
        ]
    },

    // RECLAMAÇÃO
    reclamacao: {
        category: 'Reclamação',
        subject: 'Recebemos seu relato',
        title: 'Sua opinião é importante para nós',
        paragraphs: [
            'Agradecemos por compartilhar sua experiência conosco.',

            'Lamentamos que sua experiência não tenha correspondido às suas expectativas. Sua mensagem será encaminhada para análise da nossa equipe.',

            'Trabalhamos continuamente para melhorar nossos serviços e entraremos em contato para tratar da situação relatada.'
        ]
    },

    // OUTROS ASSUNTOS
    outro: {
        category: 'Outro',
        subject: 'Recebemos sua mensagem!',
        title: 'Agradecemos pelo seu contato!',
        paragraphs: [
            'Agradecemos por entrar em contato com a Arena Saúde & Lazer.',

            'Sua mensagem foi recebida e será analisada pela nossa equipe, que retornará assim que possível.',

            'Estamos à disposição e será um prazer conversar com você.'
        ]
    }
};


/* ==================================================
   2. PROTEÇÃO DO CONTEÚDO HTML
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
   3. NORMALIZAÇÃO DO MOTIVO DE CONTATO
================================================== */

function normalizeSubject(subject) {
    return String(subject ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}


/* ==================================================
   4. SELEÇÃO DO MODELO DE RESPOSTA
================================================== */

function getResponse(subject) {

    const normalized = normalizeSubject(subject);

    if (normalized.includes('informac')) {
        return responses.informacoes;
    }

    if (normalized.includes('parceria')) {
        return responses.parceria;
    }

    if (normalized.includes('elogio')) {
        return responses.elogio;
    }

    if (normalized.includes('reclamac')) {
        return responses.reclamacao;
    }

    return responses.outro;
}


/* ==================================================
   5. CONSTRUÇÃO DO E-MAIL PERSONALIZADO
================================================== */

function createResponse({ name, subject }) {

    const response = getResponse(subject);
    const safeName = escapeHtml(name);

    const paragraphs = response.paragraphs
        .map(paragraph => `
            <p style="margin:0 0 18px;">
                ${escapeHtml(paragraph)}
            </p>
        `)
        .join('');

    const content = `

        <!-- SAUDAÇÃO PERSONALIZADA -->

        <p style="margin:0 0 20px;
            font-size:17px;
            color:#191970;
            font-weight:bold;">

            Olá, ${safeName}!

        </p>


        <!-- MENSAGEM PERSONALIZADA -->

        ${paragraphs}


        <!-- CONFIRMAÇÃO DE RECEBIMENTO -->

        <table role="presentation"
            width="100%"
            cellspacing="0"
            cellpadding="0"
            style="margin-top:26px;
                background-color:#f1f3fa;
                border-radius:8px;">

            <tr>
                <td style="padding:18px;">

                    <p style="margin:0 0 6px;
                        color:#191970;
                        font-size:14px;
                        font-weight:bold;">

                        Mensagem recebida com sucesso

                    </p>

                    <p style="margin:0;
                        color:#666666;
                        font-size:12px;">

                        Motivo do contato:
                        ${escapeHtml(response.category)}

                    </p>

                </td>
            </tr>

        </table>
    `;


    /* VERSÃO HTML */

    const html = emailLayout({
        title: response.title,
        content,
        signature: emailSignature()
    });


    /* VERSÃO EM TEXTO SIMPLES */

    const text = [
        `Olá, ${name}!`,
        '',
        ...response.paragraphs,
        '',
        'Mensagem recebida com sucesso.',
        `Motivo do contato: ${response.category}`,
        '',
        'Atenciosamente,',
        'Equipe Arena Saúde & Lazer',
        'Educação, Saúde e Qualidade de Vida',
        '',
        'https://kamseara.github.io/arena-saude-lazer-landing-page/'
    ].join('\n');


    /* RETORNO DO MODELO */

    return {
        subject: `${response.subject} | Arena Saúde e Lazer`,
        html,
        text
    };
}


/* ==================================================
   6. EXPORTAÇÃO DO MÓDULO
================================================== */

module.exports = {
    createResponse,
    getResponse
};
'use strict';

/* ==================================================
   ARENA SAÚDE & LAZER
   Template visual padrão dos e-mails
================================================== */

function emailLayout({ title, content, signature = '' }) {
    return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${title}</title>
        </head>
        <body style="margin:0; padding:0; background-color:#f1f3fa; font-family:Arial,sans-serif;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f3fa;">
                <tr>
                    <td align="center" style="padding:24px 12px;">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                            style="max-width:600px; background-color:#ffffff; border-radius:14px; overflow:hidden;">

                            <!-- CABEÇALHO INSTITUCIONAL -->
                            <tr>
                                <td align="center" style="padding:24px 20px; border-top:8px solid #191970;">
                                    <img src="cid:arena-logo" alt="Arena Saúde e Lazer"
                                        width="190" style="display:block; width:190px; max-width:100%; height:auto;">
                                    <p style="margin:10px 0 0; color:#191970; font-size:13px;">
                                        Educação, Saúde e Qualidade de Vida
                                    </p>
                                </td>
                            </tr>

                            <!-- FAIXA INSTITUCIONAL -->
                            <tr>
                                <td style="height:5px; background-color:#191970;"></td>
                            </tr>

                            <!-- CONTEÚDO PRINCIPAL -->
                            <tr>
                                <td style="padding:32px 26px; color:#333333; font-size:14px; line-height:1.8;">
                                    <h2 style="margin:0 0 24px; color:#191970; font-size:22px;">
                                        ${title}
                                    </h2>
                                    ${content}
                                    ${signature}
                                </td>
                            </tr>

                            <!-- RODAPÉ INSTITUCIONAL -->
                            <tr>
                                <td align="center" style="background-color:#191970; color:#ffffff; padding:28px 20px;">
                                    <p style="margin:0 0 8px; font-size:16px; font-weight:bold;">
                                        Arena Saúde &amp; Lazer
                                    </p>
                                    <p style="margin:0 0 20px; font-size:12px; color:#dadaf0;">
                                        Educação, Saúde e Qualidade de Vida
                                    </p>

                                    <!-- REDES SOCIAIS -->
                                    <p style="margin:0 0 20px; font-size:12px;">
                                        <a href="https://www.instagram.com/arena.saude.lazer/"
                                            style="color:#ffffff; text-decoration:none;">Instagram</a>
                                        &nbsp; | &nbsp;
                                        <a href="https://www.facebook.com/arena.saude.lazer/"
                                            style="color:#ffffff; text-decoration:none;">Facebook</a>
                                        &nbsp; | &nbsp;
                                        <a href="https://www.linkedin.com/in/arena-sa%C3%BAde-e-lazer-827a041b4/"
                                            style="color:#ffffff; text-decoration:none;">LinkedIn</a>
                                        &nbsp; | &nbsp;
                                        <a href="https://wa.me/5571988333190"
                                            style="color:#ffffff; text-decoration:none;">WhatsApp</a>
                                    </p>

                                    <p style="margin:0 0 16px; font-size:12px;">
                                        &copy; ${new Date().getFullYear()} Todos os direitos reservados.
                                    </p>
                                    <p style="margin:0; font-size:11px; color:#dadaf0;">
                                        Esta mensagem foi enviada automaticamente pelo nosso site.
                                    </p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </body>
        </html>
    `;
}

module.exports = emailLayout;
'use strict';

/* ==================================================
   ARENA SAÚDE & LAZER
   Assinatura institucional dos e-mails
================================================== */

function emailSignature() {
    return `
        <div style="margin-top:32px;">
            <p style="margin:0 0 20px;">Atenciosamente,</p>

            <table role="presentation" width="100%" cellspacing="0" cellpadding="0"
                style="border-top:1px solid #dedee8;">
                <tr>
                    <td style="padding-top:22px;">
                        <table role="presentation" cellspacing="0" cellpadding="0">
                            <tr>
                                <td width="4" style="background-color:#191970;">&nbsp;</td>
                                <td style="padding-left:16px;">

                                    <!-- IDENTIDADE INSTITUCIONAL -->
                                    <p style="margin:0 0 5px; color:#191970; font-size:17px; font-weight:bold;">
                                        Equipe Arena Saúde &amp; Lazer
                                    </p>
                                    <p style="margin:0 0 14px; color:#666666; font-size:12px;">
                                        Educação, Saúde e Qualidade de Vida
                                    </p>

                                    <!-- TELEFONE -->
                                    <p style="margin:0 0 6px; font-size:13px;">
                                        <strong style="color:#191970;">Telefone:</strong>
                                        <a href="tel:+5571988333190" style="color:#555555; text-decoration:none;">
                                            (71) 98833-3190
                                        </a>
                                    </p>

                                    <!-- WHATSAPP -->
                                    <p style="margin:0 0 6px; font-size:13px;">
                                        <strong style="color:#191970;">WhatsApp:</strong>
                                        <a href="https://wa.me/5571988333190" style="color:#555555; text-decoration:none;">
                                            Converse com nossa equipe
                                        </a>
                                    </p>

                                    <!-- SITE INSTITUCIONAL -->
                                    <p style="margin:0; font-size:13px;">
                                        <strong style="color:#191970;">Website:</strong>
                                        <a href="https://kamseara.github.io/arena-saude-lazer-landing-page/"
                                            style="color:#191970; text-decoration:none;">
                                            Conheça nosso trabalho
                                        </a>
                                    </p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </div>
    `;
}

module.exports = emailSignature;
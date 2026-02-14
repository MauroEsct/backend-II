import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: process.env.MAILING_USER,
        pass: process.env.MAILING_PASSWORD
    }
});

export const sendRecoveryMail = async (email, link) => {
    try {
        const info = await transporter.sendMail({
            from: 'Ecommerce Coder <noreply@ethereal.email>',
            to: email,
            subject: 'Recuperación de contraseña',
            html: `
                <div style="font-family: Arial, sans-serif;">
                    <h1>Restablece tu contraseña</h1>
                    <p>Recibimos una solicitud para cambiar tu contraseña. Si no fuiste tú, ignora este correo.</p>
                    <p>Este enlace tiene una validez de <strong>1 hora</strong>.</p>
                    <a href="${link}" style="padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; display: inline-block;">Restablecer Contraseña</a>
                </div>
            `
        });

        console.log("Vista previa del correo de recuperación: %s", nodemailer.getTestMessageUrl(info));
        return info;
    } catch (error) {
        console.error("Error al enviar el correo:", error);
    }
};
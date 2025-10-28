import { createTransporter } from '../config/nodemailer.js';

import dotenv from 'dotenv';
dotenv.config();

export const sendEmailverification = async ({ name, email, token }) => {
  const transporter = createTransporter(
    process.env.EMAIL_HOST,
    process.env.EMAIL_PORT,
    process.env.EMAIL_USER,
    process.env.EMAIL_PASS,
  );

  const info = await transporter.sendMail({
    from: 'AppSalon',
    to: email,
    subject: 'Appsalon - Confirma tu cuenta',
    text: 'Appsalon - Confirma tu cuenta',
    html: `<p> Hola: ${name}, confirma tu cuenta en AppSalon</p>
      <p> Tu cuenta esta casi lista, solo debes confirmarla en el siguiente enlace</p>
      <a href="${process.env.FRONTEND_URL}/auth/confirmar-cuenta/${token}"> Confirmar cuenta </a>
      <p> Si tu no creaste esta cuenta, puedes ignorar este mensaje</p>
      `,
  });
  console.log('mensaje enviado', info.messageId);
};

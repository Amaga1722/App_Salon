import User from '../models/user.js';
import { sendEmailverification } from '../emails/authEmailService.js';
import { generateJWT, uniqueId } from '../utils/index.js';

const register = async (req, res) => {
  if (Object.values(req.body).includes('')) {
    const error = new Error('Todos los campos son obligatorios');
    return res.status(400).json({ msg: error.message });
  }

  const { email, password } = req.body;

  const userExist = await User.findOne({ email });
  if (userExist) {
    const error = new Error('Usuario ya registrado');
    return res.status(400).json({ msg: error.message });
  }

  const MIN_PASSWORD_LENGHT = 8;
  if (password.trim().length < MIN_PASSWORD_LENGHT) {
    const error = new Error(
      `El password debe contener ${MIN_PASSWORD_LENGHT} caracteres`,
    );
    return res.status(400).json({ msg: error.message });
  }

  try {
    const user = new User(req.body);
    const result = await user.save();

    const { name, email, token } = result;
    sendEmailverification({ name, email, token });

    res.json({ msg: 'El usuario se creó correctamente, revisa tu email' });
  } catch (error) {
    console.log(error);
  }
};

const verifyAccount = async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({ token });

  if (!user) {
    const alreadyVerified = await User.findOne({ token: '', verified: true });
    if (alreadyVerified) {
      return res.json({
        msg: 'Tu cuenta ya está confirmada. Puedes iniciar sesión.',
      });
    }

    const error = new Error('Hubo un error, token no válido');
    return res.status(401).json({ msg: error.message });
  }

  try {
    user.verified = true;
    user.token = '';
    await user.save();
    res.json({ msg: 'Usuario confirmado correctamente' });
  } catch (error) {
    console.log(error);
  }
};

const user = (req, res) => {
  res.json({ user: req.user });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('El usuario no existe');
    return res.status(401).json({ msg: error.message });
  }

  if (!user.verified) {
    const error = new Error('El usuario no ha sido confirmado aún');
    return res.status(401).json({ msg: error.message });
  }

  if (await user.checkPassword(password)) {
    const token = generateJWT(user._id);
    res.json({ msg: 'Usuario autenticado', token });
  } else {
    const error = new Error('La contraseña no es correcta');
    return res.status(401).json({ msg: error.message });
  }
};

export { register, verifyAccount, login, user };

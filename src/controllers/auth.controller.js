import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export const register = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      const error = new Error('Todos los campos (username, email, password) son obligatorios.');
      error.status = 400;
      throw error;
    }

    // Verificar si el email ya está registrado
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      const error = new Error('El email ya está registrado.');
      error.status = 409;
      throw error;
    }

    // Encriptar contraseña (10 rondas de salt)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Roles permitidos en el registro
    const allowedRoles = ['lector', 'autor', 'editorial'];
    const assignedRole = allowedRoles.includes(role) ? role : 'lector';

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      role: assignedRole,
    });

    res.status(201).json({
      ok: true,
      message: 'Usuario registrado exitosamente en SeedLibra',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const error = new Error('Debe proporcionar email y contraseña.');
      error.status = 400;
      throw error;
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      const error = new Error('Credenciales inválidas.');
      error.status = 401;
      throw error;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error = new Error('Credenciales inválidas.');
      error.status = 401;
      throw error;
    }

    // Firmar el token JWT
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    // Guardar el token en una cookie HTTPOnly para mitigar ataques XSS
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 2 * 60 * 60 * 1000, // 2 horas
    });

    res.status(200).json({
      ok: true,
      message: `Bienvenido/a, ${user.username}`,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie('token');
  res.status(200).json({
    ok: true,
    message: 'Sesión cerrada correctamente.',
  });
};
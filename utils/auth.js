const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET;

// FUNCION PARA GENERAR UN TOKEN DESPUES DE UN LOGUEO EXITOSO
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }); // TOKEN VALIDO POR UNA HORA
};

// Middleware para verificar el token en cada peticion
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }
  try {
    const decoded = jwt.verify(token.split(' ')[1], JWT_SECRET);
    req.user = decoded; // Añadir la informacion del usuario a la peticion
    next(); // Permitir que la peticion continúe
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' });
  }
};

module.exports = { generateToken, verifyToken };
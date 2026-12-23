const { body, validationResult } = require('express-validator');

// Middleware para comprobar los resultados de las validaciones
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Error de validación',
      detalles: errors.array().map(err => ({
        campo: err.path,
        mensaje: err.msg
      }))
    });
  }

  next();
};

// Validaciones para registrar usuarios
const registerValidator = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio'),

  body('correo')
    .trim()
    .notEmpty()
    .withMessage('El correo es obligatorio')
    .isEmail()
    .withMessage('El correo no tiene un formato válido'),

  body('contrasena')
    .notEmpty()
    .withMessage('La contraseña es obligatoria')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener mínimo 8 caracteres'),

  body('fidelidadPuntos')
    .optional()
    .isNumeric()
    .withMessage('Los puntos de fidelidad deben ser numéricos'),

  body('direccionEnvio')
    .trim()
    .notEmpty()
    .withMessage('La dirección de envío es obligatoria'),

  validateRequest
];

// Validaciones para iniciar sesión
const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('El correo es obligatorio')
    .isEmail()
    .withMessage('El correo no tiene un formato válido'),

  body('password')
    .notEmpty()
    .withMessage('La contraseña es obligatoria'),

  validateRequest
];

// Validaciones para crear usuarios
const createUserValidator = registerValidator;

// Validaciones para actualizar usuarios
const updateUserValidator = [
  body('nombre')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El nombre no puede estar vacío'),

  body('correo')
    .optional()
    .trim()
    .isEmail()
    .withMessage('El correo no tiene un formato válido'),

  body('contrasena')
    .optional()
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener mínimo 8 caracteres'),

  body('fidelidadPuntos')
    .optional()
    .isNumeric()
    .withMessage('Los puntos de fidelidad deben ser numéricos'),

  body('direccionEnvio')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La dirección de envío no puede estar vacía'),

  validateRequest
];

module.exports = {
  registerValidator,
  loginValidator,
  createUserValidator,
  updateUserValidator
};

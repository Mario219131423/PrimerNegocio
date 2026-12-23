const { Router } = require('express');

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controller');

const verifyToken = require('../middlewares/auth.middleware');

const {
  createUserValidator,
  updateUserValidator
} = require('../middlewares/validators');

const router = Router();

// Consultar todos los usuarios
router.get('/', verifyToken, getUsers);

// Consultar usuario por ID
router.get('/:id', verifyToken, getUserById);

// Crear usuario
router.post('/', verifyToken, createUserValidator, createUser);

// Actualizar usuario
router.put('/:id', verifyToken, updateUserValidator, updateUser);

// Eliminar usuario
router.delete('/:id', verifyToken, deleteUser);

module.exports = router;

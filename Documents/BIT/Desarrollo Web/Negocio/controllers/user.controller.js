const User = require('../models/User');

// OBTENER TODOS LOS USUARIOS
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-contrasena');

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({
      error: 'Error al consultar los usuarios',
      detalle: error.message
    });
  }
};

// OBTENER UN USUARIO POR ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-contrasena');

    if (!user) {
      return res.status(404).json({
        error: 'Usuario no encontrado'
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      error: 'Error al consultar el usuario',
      detalle: error.message
    });
  }
};

// CREAR UN USUARIO
const createUser = async (req, res) => {
  try {
    const {
      nombre,
      correo,
      contrasena,
      fidelidadPuntos,
      direccionEnvio
    } = req.body;

    const existingUser = await User.findOne({ correo });

    if (existingUser) {
      return res.status(400).json({
        error: 'El correo ya está registrado'
      });
    }

    const newUser = new User({
      nombre,
      correo,
      contrasena,
      fidelidadPuntos,
      direccionEnvio
    });

    await newUser.save();

    res.status(201).json({
      message: 'Usuario creado con éxito',
      user: {
        id: newUser._id,
        nombre: newUser.nombre,
        correo: newUser.correo,
        fidelidadPuntos: newUser.fidelidadPuntos,
        direccionEnvio: newUser.direccionEnvio
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Error al crear el usuario',
      detalle: error.message
    });
  }
};

// ACTUALIZAR UN USUARIO
const updateUser = async (req, res) => {
  try {
    const {
      nombre,
      correo,
      contrasena,
      fidelidadPuntos,
      direccionEnvio
    } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: 'Usuario no encontrado'
      });
    }

    if (correo && correo !== user.correo) {
      const existingUser = await User.findOne({ correo });

      if (existingUser) {
        return res.status(400).json({
          error: 'El correo ya está registrado'
        });
      }
    }

    if (nombre !== undefined) user.nombre = nombre;
    if (correo !== undefined) user.correo = correo;
    if (fidelidadPuntos !== undefined) {
      user.fidelidadPuntos = fidelidadPuntos;
    }
    if (direccionEnvio !== undefined) {
      user.direccionEnvio = direccionEnvio;
    }
    if (contrasena) user.contrasena = contrasena;

    await user.save();

    res.status(200).json({
      message: 'Usuario actualizado con éxito',
      user: {
        id: user._id,
        nombre: user.nombre,
        correo: user.correo,
        fidelidadPuntos: user.fidelidadPuntos,
        direccionEnvio: user.direccionEnvio
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Error al actualizar el usuario',
      detalle: error.message
    });
  }
};

// ELIMINAR UN USUARIO
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      message: 'Usuario eliminado con éxito'
    });

  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar el usuario',
      detalle: error.message
    });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

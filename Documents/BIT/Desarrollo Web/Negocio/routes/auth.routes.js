const { Router } = require('express');

const {
  registerUser,
  loginUser
} = require('../controllers/auth.controller');

const {
  registerValidator,
  loginValidator
} = require('../middlewares/validators');

const router = Router();

router.post('/register', registerValidator, registerUser);
router.post('/login', loginValidator, loginUser);

module.exports = router;

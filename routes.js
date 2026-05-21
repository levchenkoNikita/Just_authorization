const { Router } = require('express');
const router = new Router();
const controller = require('./controllers');
const { check } = require('express-validator');
const checkAuthorization = require('./middlewares/middlewareAuthorization');
const checkRoles = require('./middlewares/middlewareRoles');

router.post(
    '/registration',
    [
        check('username', 'Имя пользователя не может быть пустым').notEmpty(),
        check('password', 'Пароль не может быть меньше 4 и больше 10 символов').isLength({ min: 4, max: 10 })
    ],
    controller.registration);
router.get('/login', controller.login);
router.get(
    '/users', 
    [
        checkAuthorization,
        checkRoles(['ADMIN'])
    ],
    controller.getUsers);


router.put('/updateuser', checkAuthorization, controller.updateUser);
router.patch('/patchuser', checkAuthorization, controller.patchUser);
router.delete('/deleteuser', checkAuthorization, controller.delUser);

module.exports = router;
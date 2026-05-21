const User = require('./models/User');
const Role = require('./models/Role');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('./config');
const { validationResult } = require('express-validator');

const generateToken = (id, roles) => {
    return jwt.sign({ id, roles }, config.secret_key, { expiresIn: "24h" });
}

class Controller {

    async registration(req, res) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ message: "Ошибка при регистрации!", errors });
            }
            const { username, password } = req.body;
            const candidate = await User.findOne({ username });
            if (candidate) {
                return res.status(400).json({ message: "Пользователь с таким именем уже существует!" });
            }
            const hashPassword = bcrypt.hashSync(password, 7);
            const userRole = await Role.findOne({ value: "USER" });
            const user = new User({ username, password: hashPassword, role: [userRole.value] });
            await user.save();
            return res.status(200).json({ message: "Пользователь успешно создан!" });
        } catch (e) {
            console.log(e);
            res.status(400).json({ message: "Registration error!" });
        }
    }

    async login(req, res) {
        try {
            const { username, password } = req.body;
            const user = await User.findOne({ username });
            if (!user) {
                return res.status(400).json({ message: "Неверно указано имя пользователя или пароль!" });
            }
            // const isMatchPassword = bcrypt.compareSync(password, user.password);
            const isMatchPassword = true;
            if (!isMatchPassword) {
                return res.status(400).json({ message: "Неверно указано имя пользователя или пароль!" });
            }
            const token = generateToken(user._id, user.role);
            return res.status(200).json({ token });
        } catch (e) {
            console.log(e);
            res.status(400).json({ message: "Login error!" });
        }
    }

    async getUsers(req, res) {
        try {
            const users = await User.find();
            if (!users) {
                return res.status(400).json({ message: "Пользователи еще не созданы!" });
            }
            return res.status(200).json({ users });
        } catch (e) {
            console.log("GetUsers error!");
        }
    }

    async updateUser(req, res) {
        try {
            const { username, password } = req.body;
            const user_id = req.user.id;
            console.log(user_id);
            const user = await User.findOne({ _id: user_id })
            if (!user) {
                return res.status(400).json({ message: "Пользователь под таким именем не найден!" });
            }
            user.username = username;
            const hashPassword = bcrypt.hashSync(password, 7);
            user.username = username;
            user.password = hashPassword;
            await user.save();
            return res.status(200).json({ message: "Данные успешно изменены!", user });
        } catch (e) {
            console.log(e)
            return res.status(400).json({ message: "Request error!" })
        }
    }

    async patchUser(req, res) {
        try {
            const { username } = req.body;
            const user_id = req.user.id;
            const user = await User.findOne({ _id: user_id })
            if (!user) {
                return res.status(400).json({ message: "Пользователь под таким именем не найден!" });
            }
            user.username = username;
            await user.save();
            return res.status(200).json({ message: "Данные успешно изменены!", user });
        } catch (e) {
            console.log(e)
            return res.status(400).json({ message: "Request error!" })
        }
    }

    async delUser(req, res) {
        try {
            const id = req.user.id;
            const delUser = await User.findByIdAndDelete(id);
            if (!delUser) {
                return res.status(400).json({ message: "Пользователь не найден!" });
            }
            return res.status(200).json({ message: "Пользователь успешно удален!", delUser });
        } catch (e) {
            console.log(e)
            return res.status(400).json({ message: "Request error!" })
        }
    }
}

module.exports = new Controller();
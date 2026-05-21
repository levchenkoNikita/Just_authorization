module.exports = function (roles) {
    return function (req, res, next) {
        if (req.method === "OPTIONS") {
            next();
        }
        try {
            const {roles: userRoles} = req.user;
            let hasAccess = false;
            userRoles.forEach(role => {
                if(roles.includes(role)) {
                    hasAccess = true;
                }
            });
            if(!hasAccess) {
                return res.status(400).json({message: "Нет прав доступа!"});
            }
            next();
        } catch (e) {
            console.log(e)
            return res.status(400).json({ message: "Ошибка при проверке прав доступа!" });
        }
    }
}
const User = require('../model/User');
const bcrypt = require('bcrypt');

const handleNewUser = async (req, res) => {
    const { username, password, email, roles } = req.body;
    if (!username || !password || !email) {
        return res.status(400).json({ 'message': 'Username, password, and email are required.' });
    }

    const duplicate = await User.findOne({ email: email }).exec();
    if (duplicate) {
        return res.sendStatus(409);
    }

    try {
        const hashedPwd = await bcrypt.hash(password, 10);

        const newUser = {
            username,
            password: hashedPwd,
            email,
        };

        if (roles) {
            newUser.roles = roles;
        }

        const result = await User.create(newUser);

        res.status(201).json({ 'success': `New user ${username} created!` });
    } catch (err) {
        res.status(500).json({ 'message': err.message });
    }
}

module.exports = { handleNewUser };

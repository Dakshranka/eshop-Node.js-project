const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../../utils/jwt');

exports.register = async (req, res, next) => {
    try {
        const { firstname, lastname, email, mobile, password } = req.body;

        if (!firstname || !lastname || !email || !mobile || !password) {
            return res.status(400).json({
                error: true,
                message: 'First name, last name, email, mobile and password are required',
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                error: true,
                message: 'Email already exists',
            });
        }

        const existingMobile = await User.findOne({ mobile });
        if (existingMobile) {
            return res.status(400).json({
                error: true,
                message: 'Mobile number already exists',
            });
        }

        const saltRounds = parseInt(process.env.BYCRYPT_SALT_ROUNDS, 10) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const user = await User.create({ firstname, lastname, email, mobile, password: hashedPassword });

        const token = generateToken(user._id.toString());

        res.status(201).json({
            error: false,
            message: 'User registered successfully',
            data: user,
            token,
        });
    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: true,
                message: 'Email and password are required',
            });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({
                error: true,
                message: 'Invalid email or password',
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                error: true,
                message: 'Invalid email or password',
            });
        }

        const token = generateToken(user._id.toString());
        const userObject = user.toObject();
        delete userObject.password;

        res.status(200).json({
            error: false,
            message: 'Login successful',
            data: userObject,
            token,
        });
    } catch (error) {
        next(error);
    }
};
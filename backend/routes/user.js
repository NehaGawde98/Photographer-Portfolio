const router = require('express').Router()
const User = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const nodemailer = require('nodemailer')
const {authenticateToken} = require('./userAuth')


//test
// router.post('/login', (req, res) => {
//     res.send("login route hit");
// });



//Login
router.post('/login', async (req, res) => {
    try {
        // console.log("Login API hit");
        const { username, password} = req.body 
        // console.log("Username:", username);
        const existingUser = await User.findOne({ username })
//         const allUsers = await User.find({});
// console.log("All Users:", allUsers);

        
        // if (!existingUser)
        //     {
        //         res.status(400).json({message: 'Invalid credentials'})
        //     }

        // await bcrypt.compare(password, existingUser.password, (err,data) => {
        //     if (data)
        //     {
        //         const authClaims = [
        //             { name: existingUser.username},
        //         ]
        //         const token = jwt.sign({authClaims}, 'photospp', {expiresIn: '30d'})
        //         res.status(200).json({id: existingUser._id, token: token})
        //     }
        //     else {
        //         res.status(400).json({message: 'Invalid credentials'})
        //     }
        // })

        if (!existingUser) {
    return res.status(400).json({
        message: 'Invalid credentials'
    });
}

       if (password === existingUser.password) {
    const authClaims = [
        { name: existingUser.username },
    ];

    const token = jwt.sign(
        { authClaims },
        'photospp',
        { expiresIn: '30d' }
    );

    return res.status(200).json({
        id: existingUser._id,
        token
    });
} else {
    return res.status(400).json({
        message: 'Invalid credentials'
    });
}
    }
    catch(error) {
        res.status(500).json({message: 'Internal server error'})
    }
})




module.exports = router
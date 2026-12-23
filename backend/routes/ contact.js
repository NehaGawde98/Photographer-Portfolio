const router = require('express').Router()
const User = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const nodemailer = require('nodemailer')

router.post('/contact', async (req, res) => {
  try {
    console.log("email= ", process.env.EMAIL);
    console.log("password= ", process.env.APP_PASSWORD);
    
    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: 'gawdeneha98@gmail.com',
      subject: 'New Portfolio Inquiry',
      html: `
        <h3>${req.body.name}</h3>
        <p>${req.body.email}</p>
        <p>${req.body.type}</p>
        <p>${req.body.message}</p>
      `
    });

    res.json({
      message: 'Message sent successfully'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to send message'
    });
  }
});

module.exports = router
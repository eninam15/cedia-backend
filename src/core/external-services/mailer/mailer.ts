//const nodemailer = require('nodemailer')
//import nodemailer from 'nodemailer'
import * as nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // Use `true` for port 465, `false` for all other ports
  auth: {
    user: 'ivermenacho123@gmail.com',
    pass: 'stsy fayy xkzj rjey',
  },
})

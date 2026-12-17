const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");
const FromMail = require("../models/fromMailModel")

async function generatePassword(password) {

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);
    return hashedPassword;
}
const getFromMail = async (emailData)=>{
  let whereData= {};
    if(emailData){
        whereData = {
            current_user_email:{
                $eq:emailData
            }
        }
    }
    try {
      const result = await FromMail.find(whereData);

      return result;

    } catch (error) {
        return error.message;
    }
}

  async function sendMail(fromMail,password, email,subject, body){
    if(!fromMail) return {rejected:[]};

    const transporter = nodemailer.createTransport({
      service:'gmail',
      secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
      auth: {
        user: fromMail,
        pass: password,
      },
    });
    const mailer = await transporter.sendMail({
        form:fromMail,
        to:email,
        subject:subject,
        html:body
    });
    return mailer;
  }

  module.exports = {sendMail,getFromMail,
    generatePassword
}
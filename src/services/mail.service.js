const dotenv = require("dotenv");

// WITH GMAIL
const nodemailer = require("nodemailer");
const { google } = require("googleapis");

const oAuth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  "https://developers.google.com/oauthplayground"
);
oAuth2Client.setCredentials({ refresh_token: process.env.REFRESH_TOKEN });

exports.sendMailWithGmail = async (data) => {
  console.log(data);
  const accessToken = await oAuth2Client.getAccessToken();

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      // user: data.from,
      user: process.env.SENDER_MAIL,
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      refreshToken:
        "process.env.REFRESH_TOKEN",
      // refreshToken: process.env.REFRESH_TOKEN,
      accessToken: accessToken,
    },
  });

  const mailData = {
    from: process.env.SENDER_MAIL, // sender address
    // from: data.from, // sender address
    to: data?.email, // list of receivers
    subject: data?.subject,
    // text: data.text,
    html: `<div style="font-family: Helvetica,Arial,sans-serif;min-width:1000px;overflow:auto;line-height:2">
  <div style="margin:50px auto;width:70%;padding:20px 0">
    <div style="border-bottom:1px solid #eee">
      <a href="" style="font-size:1.4em;color: #00466a;text-decoration:none;font-weight:600"></a>
    </div>
    <p style="font-size:1.1em">Hi ${data?.name},</p>
    <p>Thank you for getting in touch!</p>
    <p>${data?.reply}</p>
    <p style="font-size:0.9em;">Regards,<br />Shanto Hobby Development Construction LTD.</p>
    <hr style="border:none;border-top:1px solid #eee" />
   
  </div>
</div>`,
  };
  let info = await transporter.sendMail(mailData);

  return info.messageId;
};

exports.sendOTP = async (email, OTP) => {
  const accessToken = await oAuth2Client.getAccessToken();
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      // user: data.from,
      user: process.env.SENDER_MAIL,
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      refreshToken:
        "process.env.REFRESH_TOKEN",
      // refreshToken: process.env.REFRESH_TOKEN,
      accessToken: accessToken,
    },
  });

  const mailData = {
    from: process.env.SENDER_MAIL, // sender address
    // from: data.from, // sender address
    to: email, // list of receivers
    subject: "Reset Your SHDCL Password",
    // text: data.text,
    html: `<div style="font-family: Helvetica,Arial,sans-serif;min-width:1000px;overflow:auto;line-height:2">
  <div style="margin:50px auto;width:70%;padding:20px 0">
    <div style="border-bottom:1px solid #eee">
      <a href="" style="font-size:1.4em;color: #00466a;text-decoration:none;font-weight:600">SHDCL</a>
    </div>
    <p style="font-size:1.1em">Hi,</p>
    <p>Are you want to reset your password? Use the following OTP to complete your reset password procedures. OTP is valid for 5 minutes</p>
    <h2 style="background: #00466a;margin: 0 auto;width: max-content;padding: 0 10px;color: #fff;border-radius: 4px;">${OTP}</h2>
    <p style="font-size:0.9em;">Regards,<br />Shanto Hobby Development Construction Ltd.</p>
    <hr style="border:none;border-top:1px solid #eee" />
    
  </div>
</div>`,
  };
  let info = await transporter.sendMail(mailData);

  console.log("Message sent: %s", info.messageId);

  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

  return info.messageId;
};
// // WITH MAILGUN
// const formData = require("form-data");
// const Mailgun = require("mailgun.js");
// const mailgun = new Mailgun(formData);

// const mg = mailgun.client({
//   username: "api",
//   key: process.env.MAILGUN_API_KEY,
// });

// module.exports.sendMailWithMailGun = async (data) => {
//   const result = await mg.messages.create(
//     "sandboxf3104014604b45b09c95dd762669be2b.mailgun.org",
//     {
//       from: "Mailgun Sandbox <postmaster@sandboxf3104014604b45b09c95dd762669be2b.mailgun.org>",
//       to: data.to,
//       subject: data.subject,
//       text: data.text,
//     }
//   );

//   return result.id;
// };

exports.sendPassword = async (email, password) => {
  console.log(email, password);
  const accessToken = await oAuth2Client.getAccessToken();
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      // user: data.from,
      user: process.env.SENDER_MAIL,
      clientId: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      refreshToken:
        "process.env.REFRESH_TOKEN",
      // refreshToken: process.env.REFRESH_TOKEN,
      accessToken: accessToken,
    },
  });

  const mailData = {
    from: process.env.SENDER_MAIL, // sender address
    // from: data.from, // sender address
    to: email, // list of receivers
    subject: "User Account Information",
    // text: data.text,
    html: `<div style="font-family: Helvetica,Arial,sans-serif;min-width:1000px;overflow:auto;line-height:2">
  <div style="margin:50px auto;width:70%;padding:20px 0">
    <div style="border-bottom:1px solid #eee">
      <a href="" style="font-size:1.4em;color: #00466a;text-decoration:none;font-weight:600">SHDCL</a>
    </div>
    <p style="font-size:1.1em">Hi, Here is your SHDCL Account Infomation:</p>
    <p>This infomation must be kept secret. </p>
    <p style="font-size:1.1em">Email:${email}</p>
    <h4 style="font-size:1.1em">Password:${password}</h4>
    <p style="font-size:0.9em;">Regards,<br />Shanto Hobby Development Construction Ltd.</p>
    <hr style="border:none;border-top:1px solid #eee" />
    
  </div>
</div>`,
  };
  let info = await transporter.sendMail(mailData);

  console.log("Message sent: %s", info.messageId);

  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

  return info.messageId;
};

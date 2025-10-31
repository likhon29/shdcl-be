const jwt = require("jsonwebtoken");
const moment = require("moment");
const config = require("../config/config");
const { Token } = require("../models");

const generateToken = (userId, expires, type, secret = config.jwt.secret)=>{
    const payload = {
        sub: userId,
        iat: moment().unix(),
        exp: expires.unix(),
        type,
    };
    return jwt.sign(payload, secret);
};

const generateAuthTokens = async(user)=>{
    const accessTokenExpires = moment().add(
        config.jwt.accessExpirationMinutes,
        "minutes"
    );
    const accessToken = generateToken(user._id, accessTokenExpires, "access");
    return accessToken;
};

const generateFCMToken = async (user)=>{
    return{
        access:{
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
    };
}

module.exports = {
    generateAuthTokens,
    generateToken,
    generateFCMToken,
}
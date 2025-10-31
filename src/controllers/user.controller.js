const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { userService } = require("../services");

const login = catchAsync( async(req, res)=>{
    const result = await userService.login(req.body.email, req.body.password);
    res.status(httpStatus.CREATED).json({ success: true, data: result});
});

const findUserById = catchAsync( async(req, res)=>{
    const result = await userService.findUserById(req.params.id);
    res.status(httpStatus.CREATED).json({ success: true, data: result});
});

const deleteUserById = catchAsync( async(req, res)=>{
    const result = await userService.deleteUserById(req.params.id);
    res.status(httpStatus.OK).json({ success: true, data: result});
});

const findAllUser = catchAsync( async(req, res)=>{
    const result = await userService.findAllUser();
    res.status(httpStatus.OK).json({ success:true, data: result});
})

module.exports = {
    login,
    findUserById,
    deleteUserById,
    findAllUser,
}
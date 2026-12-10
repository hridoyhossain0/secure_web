import {  type Request, type Response } from "express";
import userService from "./user.service.ts";

const getAllUser = async(req:Request, res: Response) => {
    const users = await userService.allUserData();

    res.send({data: users,
        gello: "himan"
    })
};


export default {
    UserController: getAllUser
}


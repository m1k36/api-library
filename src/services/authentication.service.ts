import {User} from "../models/user.model";
import {CustomError} from "../middlewares/errorHandler";
import jwt from "jsonwebtoken";

export class AuthenticationService {
    public async authenticate(username: string, password: string): Promise<string> {
        const user = await User.findOne({where: {username: username, password: password}, raw: true});

        if (!user) {
            const error: CustomError = new Error("Username or password is invalid");
            error.status = 401;
            throw error;
        }

        const token = jwt.sign(
            {roles: user.roles},
            process.env.JWT_SECRET as string,
            {expiresIn: "1h"}
        );
        return token;
    }
}

export const authenticationService = new AuthenticationService();
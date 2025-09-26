import {Controller, Post, Route, Body, Tags} from "tsoa";
import {AuthenticationDto} from "../dto/authentication.dto";
import {CustomError} from "../middlewares/errorHandler";
import {authenticationService} from "../services/authentication.service";

@Route("auth")
@Tags("Auth")
export class AuthenticationController extends Controller {
    // Crée un nouvel auteur
    @Post("/")
    public async createUser(
        @Body() requestBody: AuthenticationDto
    ) {
        const {grant_type, username, password} = requestBody;

        if (grant_type !== "password") {
            const error: CustomError = new Error('Unsupported grant type');
            error.status = 329;
            throw error;
        }

        const token = await authenticationService.authenticate(username, password);
        return {
            token: token
        };
    }
}

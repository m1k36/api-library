import express from "express";
import jwt, {decode} from "jsonwebtoken";

export function expressAuthentication(
    request: express.Request,
    securityName: string,
    scopes?: string[],
): Promise<any> {
    if (securityName === "jwt") {
        const token = request.headers["authorization"];

        return new Promise((resolve, reject) => {
            if (!token) {
                reject(new Error("No token provided"));
            } else {
                jwt.verify(token, process.env.JWT_SECRET as string,
                    function (error, decoded) {
                        if (scopes !== undefined) {
                            if (decoded) {
                                const parsed_decoded = decoded as any as {roles: string};
                                const roles: string[] = JSON.parse(parsed_decoded.roles)

                                if (!roles) {
                                    reject(new Error("Unauthorized"));
                                }

                                let isInScopes = false;
                                for(const scope of scopes) {
                                    if (roles.includes(scope)){
                                        isInScopes = true;
                                        break;
                                    }
                                }

                                if (isInScopes) resolve(decoded)
                                else reject(new Error("Unauthorized"));
                            }
                        }
                        reject(new Error("An internal error occurred"))
                    }
                )
            }
        })
    } else {
        throw new Error("Only support JWT authentification");
    }
}
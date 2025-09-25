import express from "express";
import jwt from "jsonwebtoken";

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
                    function(erreur, decoded) {
                        if (scopes !== undefined) {
                            // TODO: Gestion des droits
                        }
                        resolve(decoded);
                    }
                )
            }
        })
    } else {
        throw new Error("Only support JWT authentification");
    }
}
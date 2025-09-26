import express from "express";
import jwt from "jsonwebtoken";

export function expressAuthentication(
    request: express.Request,
    securityName: string,
    scopes?: string[],
): Promise<unknown> {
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
                                const parsed_decoded = decoded as { roles: string };
                                const roles: string[] = JSON.parse(parsed_decoded.roles);

                                if (!roles) {
                                    reject(new Error("Unauthorized"));
                                }

                                for (const role of roles) {
                                    for (const scope of scopes) {
                                        const roleSplit: string[] = role.split("/");
                                        const scopeSplit: string[] = scope.split("/");

                                        console.log(roleSplit);
                                        console.log(scopeSplit);
                                        // I'm assuming that roleSplit and scopeSplit are array of size 2
                                        try {
                                            if (
                                                roleSplit[0] === scopeSplit[0] &&
                                                (
                                                    roleSplit[1] === scopeSplit[1] ||
                                                    roleSplit[1] === "all"
                                                )
                                            ) {
                                                resolve(decoded);
                                            }
                                        } catch {}
                                    }
                                }
                                reject(new Error("An internal error occurred"));
                            }
                        }
                        reject(new Error("An internal error occurred"));
                    }
                );
            }
        });
    } else {
        throw new Error("Only support JWT authentification");
    }
}
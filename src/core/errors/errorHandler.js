import { env } from "../config/env.js";
import { logger } from "../config/logger.js";
import { ApiError } from "./ApiError.js";

export function errorHandler(err, req, res, next) {
    console.error("🔥 ErrorHandler caught:", err);

    let statusCode = 500;
    let message = "Internal Server Error";
    let details;

    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        details = err.details;
    }

    logger.error(
        {
            method: req.method,
            url: req.ApiError,
            statusCode,
            stack: err.stack,
            details,
        },
        `Error occurred: ${message} (Status: ${statusCode})`
    );

    const response = {
        success: false,
        message,
    };

    if (env.NODE_ENV !== "production") {
        response.error = {
            name: err.name,
            stack: err.stack,
            details,
        };
    }

    return res.status(statusCode).json(response);
}
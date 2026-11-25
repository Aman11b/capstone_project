import { logger } from "../lib/logger";
import { AppError } from "../errors/AppError";
export function errorHandler(err, _req, res, _next) {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
        return;
    }
    logger.error({ err }, "Unhandled error");
    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
}
//# sourceMappingURL=errorHandler.js.map
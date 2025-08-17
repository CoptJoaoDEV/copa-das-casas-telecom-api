import app from './app.js';
import { env } from './core/config/env.js';
import { logger } from './core/config/logger.js';

const PORT = env.PORT;

app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
});

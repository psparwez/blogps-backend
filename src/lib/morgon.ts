import config from '@/config';
import { logger } from '@/lib/winston';

const morganStream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

const morganFormat =
  ':remote-addr :method :url :status :res[content-length] - :response-time ms';

const morganSkip = () => config.NODE_ENV === 'test';

export { morganFormat, morganStream, morganSkip };

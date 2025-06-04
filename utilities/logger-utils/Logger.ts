import winston from 'winston';

export class Logger {
  private logger = winston.createLogger({
    transports: [new winston.transports.Console()]
  });

  info = async (message: string) => {
    this.logger.info(message);
  };

  warn = async (message: string) => {
    this.logger.warn(message);
  };

  error = async (message: string) => {
    this.logger.error(message);
  };

  debug = async (message: string) => {
    this.logger.debug(message);
  };
}

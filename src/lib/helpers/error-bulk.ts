type HumanizedError = {
  code: string;
  message: string;
};

export function humanizeError(err: unknown): HumanizedError {
  if (err instanceof Error) {
    if (err.message.includes('ENOTFOUND')) {
      return {
        code: 'URL_NOT_FOUND',
        message: 'Sorry but we can not resolve the URL given.',
      };
    }
    if (err.message.includes('timeout')) {
      return {
        code: 'TIMEOUT',
        message: 'The request just took to long to send a response.',
      };
    }
    if (err.message.includes('invalid')) {
      return {
        code: 'INVALID_REQUEST',
        message: 'The request have invalid params.',
      };
    }

    return {
      code: 'UNKNOWN_ERROR',
      message: 'Uup!! something when wrong, we have a unexpected response.',
    };
  }

  return {
    code: 'UNHANDLED',
    message: 'Unknown error trying to get de audit.',
  };
}

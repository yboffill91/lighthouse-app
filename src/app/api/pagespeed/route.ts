import { pagespeedProbe } from '@/lib/helpers/google/pageSpeedClient';
import { NextResponse } from 'next/server';

type HumanizedError = {
  code: string;
  message: string;
};

function humanizeError(err: unknown): HumanizedError {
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

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const url = searchParams.get('url');
    const strategy = searchParams.get('strategy') as 'desktop' | 'mobile';

    if (!url || !strategy) {
      return NextResponse.json(
        {
          error: {
            code: 'MISSING_PARAMS',
            message: 'Missing URL or Strategy Params',
          },
        },
        { status: 400 }
      );
    }

    const data = await pagespeedProbe({ url, strategy });
    return NextResponse.json(data);
  } catch (err) {
    const errorObj = humanizeError(err);

    // 🔒 Errores de infraestructura (red, DNS, etc.)
    if (['URL_NOT_FOUND', 'TIMEOUT'].includes(errorObj.code)) {
      // TODO: loggear estos errores en un sistema de monitoring
      return NextResponse.json(
        {
          error: {
            code: 'SERVICE_UNAVAILABLE',
            message: 'The service it&apos;s unavailable in this moment.',
          },
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ error: errorObj }, { status: 500 });
  }
}

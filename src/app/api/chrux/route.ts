import { humanizeError } from '@/lib/helpers/error-bulk';
import { pagespeedProbe } from '@/lib/helpers/google/pageSpeedClient';
import { NextResponse } from 'next/server';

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

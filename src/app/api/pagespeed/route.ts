// app/api/pagespeed/route.ts
import { pagespeedProbe } from '@/lib/helpers/google/pageSpeedClient';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const url = searchParams.get('url');
    const strategy = searchParams.get('strategy') as 'desktop' | 'mobile';

    if (!url || !strategy) {
      return NextResponse.json(
        { error: 'Missing required params: url and strategy' },
        { status: 400 }
      );
    }

    const data = await pagespeedProbe({ url, strategy });
    return NextResponse.json(data);
  } catch (err) {
    if (err instanceof Error) {
      return NextResponse.json(
        { error: err.message || 'Unexpected error' },
        { status: 500 }
      );
    }
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

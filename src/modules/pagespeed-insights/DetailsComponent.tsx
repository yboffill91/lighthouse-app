import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/ui';

interface Heading {
  key: string;
  label: string;
  valueType?: string;
}

export interface AuditDetails {
  type: string;
  items?: Record<string, unknown>[];
  headings?: Heading[];
  overallSavingsMs?: number;
  overallSavingsBytes?: number;
  debugData?: Record<string, unknown>;
  node?: { snippet?: string; selector?: string };
}

type SourceLocationCandidate = {
  type?: string;
  url?: string;
  line?: number;
  column?: number;
};
export default function AuditDetailsRenderer({
  details,
}: {
  details: AuditDetails;
}) {
  if (!details || !details.type) return null;

  // Tipos que no se renderizan
  if (
    ['screenshot', 'filmstrip', 'criticalrequestchain'].includes(details.type)
  )
    return null;

  return (
    <Card className='p-4 bg-foreground/5 mx-auto shadow-none overflow-x-auto w-80 sm:w-96 md:w-[32rem] lg:w-full'>
      <div className='flex items-center justify-between mb-1'>
        <h3 className='font-semibold'>Audit Details</h3>
        <Badge variant='outline'>{details.type}</Badge>
      </div>

      {(details.type === 'table' || details.type === 'opportunity') && (
        <>
          {Array.isArray(details.items) && details.items.length > 0 ? (
            <Table className='-2'>
              <TableHeader>
                <TableRow>
                  {details.headings?.map((h) => (
                    <TableHead key={h.key}>{h.label}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {details.items.map((item, i) => (
                  <TableRow key={i}>
                    {details.headings?.map((h) => (
                      <TableCell key={h.key}>
                        {renderCell(item?.[h.key], h.valueType)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className='text-sm text-muted-foreground'>No items</p>
          )}
          {details.overallSavingsMs !== undefined && (
            <p className='text-sm text-warning bg-warning/5 px-2 py-1 rounded mt-2'>
              Potential savings: {details.overallSavingsMs} ms •{' '}
              {details.overallSavingsBytes ?? 0} bytes
            </p>
          )}
        </>
      )}

      {(details.type === 'diagnostic' || details.type === 'debugdata') && (
        <Accordion type='single' collapsible>
          <AccordionItem value='debug'>
            <AccordionTrigger>Debug Data</AccordionTrigger>
            <AccordionContent>
              <pre className='text-xs bg-muted p-2 rounded-md overflow-x-auto'>
                {JSON.stringify(details.debugData ?? details, null, 2)}
              </pre>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {details.type === 'node' && details.node && (
        <div className='bg-muted p-3 rounded-md'>
          <code className='text-xs'>{details.node.snippet}</code>
          {details.node.selector && (
            <p className='text-xs text-muted-foreground mt-1'>
              Selector: {details.node.selector}
            </p>
          )}
        </div>
      )}

      {!['table', 'opportunity', 'diagnostic', 'debugdata', 'node'].includes(
        details.type
      ) && (
        <p className='text-sm text-muted-foreground'>
          Unsupported details type: {details.type}
        </p>
      )}
    </Card>
  );
}

// Renderizado seguro de celdas
function renderCell(value: unknown, valueType?: string) {
  if (value == null) return '-';

  if (typeof value === 'object') {
    if ((value as SourceLocationCandidate).type === 'source-location') {
      const v = value as SourceLocationCandidate;
      return (
        <div className='flex flex-col text-xs'>
          {v.url && (
            <a
              href={v.url}
              target='_blank'
              rel='noopener noreferrer'
              className='text-blue-600 underline'
            >
              {v.url}
            </a>
          )}
          <span className='text-muted-foreground'>
            Line {v.line ?? '-'}, Col {v.column ?? '-'}
          </span>
        </div>
      );
    }

    return (
      <pre className='text-xs bg-muted p-1 rounded overflow-x-auto'>
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }

  switch (valueType) {
    case 'url':
      return (
        <a
          href={String(value)}
          target='_blank'
          rel='noopener noreferrer'
          className='text-blue-600 underline'
        >
          {String(value)}
        </a>
      );
    case 'bytes':
      return `${Number(value) / 1024} KB`;
    case 'ms':
      return `${value} ms`;
    case 'code':
      return (
        <code className='text-xs bg-gray-100 px-1 py-0.5 rounded'>
          {String(value)}
        </code>
      );
    default:
      return String(value);
  }
}

import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Progress,
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/modules/ui';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function PageSpeedReport() {
  return (
    <div className='space-y-6 p-6'>
      {/* Header */}
      <Card className='bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 text-white rounded-2xl'>
        <CardHeader className='text-center'>
          <CardTitle className='text-3xl font-bold'>
            PageSpeed Insights Report
          </CardTitle>
          <p className='opacity-80'>Analyzed: www.tamer.com</p>
        </CardHeader>
        <CardContent className='flex justify-center'>
          <div className='text-center'>
            <div className='text-6xl font-extrabold'>0.80</div>
            <p className='uppercase text-sm'>Overall Score</p>
          </div>
        </CardContent>
        <Tabs defaultValue='desktop' className='mt-4 flex justify-center'>
          <TabsList>
            <TabsTrigger value='mobile'>Mobile</TabsTrigger>
            <TabsTrigger value='desktop'>Desktop</TabsTrigger>
          </TabsList>
        </Tabs>
      </Card>

      {/* Core Web Vitals */}
      <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
        <Card>
          <CardHeader>
            <CardTitle>First Contentful Paint</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={70} className='h-2' />
            <p className='text-sm mt-2'>1.3s</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Largest Contentful Paint</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={85} className='h-2' />
            <p className='text-sm mt-2'>1.4s</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Blocking Time</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={4} className='h-2 bg-red-500' />
            <p className='text-sm mt-2'>1040ms</p>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Best Practices</CardTitle>
        </CardHeader>
        <CardContent className='space-y-2'>
          <div className='flex items-center gap-2'>
            <CheckCircle className='text-green-500 w-4 h-4' />
            <span>Displays images with correct aspect ratio</span>
            <Badge variant='success'>Passed</Badge>
          </div>
          <div className='flex items-center gap-2'>
            <XCircle className='text-red-500 w-4 h-4' />
            <span>Browser errors logged to console</span>
            <Badge variant='destructive'>Failed</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>SEO</CardTitle>
        </CardHeader>
        <CardContent className='space-y-2'>
          <div className='flex items-center gap-2'>
            <CheckCircle className='text-green-500 w-4 h-4' />
            <span>Document has meta description</span>
            <Badge variant='success'>Passed</Badge>
          </div>
          <div className='flex items-center gap-2'>
            <AlertTriangle className='text-yellow-500 w-4 h-4' />
            <span>Document has valid hreflang</span>
            <Badge variant='warning'>Warning</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

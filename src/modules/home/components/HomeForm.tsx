'use client';
import { Button } from '@/modules/ui/athoms';
import { RootInput } from '@/modules/ui/molecules/RootInput';
import { Link, Zap } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

const urlSchema = z.object({
  url: z
    .string()
    .regex(
      /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
      'URL Must be a valid website, ex: www.myweb.com'
    )
    .min(2, 'Please enter a valid URL')
    .max(2048, 'URL is too long'),
});

type URL = z.infer<typeof urlSchema>;

export const HomeForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<URL>({
    resolver: zodResolver(urlSchema),
  });

  const router = useRouter();
  const onSubmit = (data: URL) => {
    router.push(`/pagespeed?url=${data.url}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='w-full mt-12 bg-card shadow-sm max-w-xl mx-auto p-4 rounded-lg border flex flex-col gap-2'
    >
      <RootInput
        htmlFor='url'
        placeholder='www.myweb.com'
        type='text'
        icon={Link}
        label='Your Website URL'
        {...register('url')}
        error={errors.url?.message as string}
      />
      <Button type='submit' size={'lg'} variant={'secondary'}>
        <Zap />
        Analyze Now
      </Button>
    </form>
  );
};

import { notFound } from 'next/navigation';
import z from 'zod';

import { ResultShareContainer } from '@/src/modules/result/ResultShareContainer';
import { Coordinate } from '@/src/types/coordinate-axis.types';

export const dynamic = 'force-dynamic';

export default function SharePage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  if (!paramsSchema.safeParse(searchParams)) return notFound();

  const coordinate: Coordinate = {
    x: Number(searchParams.x),
    y: Number(searchParams.y),
  };

  return <ResultShareContainer coordinate={coordinate} />;
}

const paramsSchema = z.object({
  x: z
    .string()
    .transform(Number)
    .refine((val) => !isNaN(val) && val >= -10 && val <= 10, {
      message: 'x must be a number between -10 and 10',
    }),
  y: z
    .string()
    .transform(Number)
    .refine((val) => !isNaN(val) && val >= -10 && val <= 10, {
      message: 'y must be a number between -10 and 10',
    }),
});

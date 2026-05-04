import { ImageResponse } from '@vercel/og';
import z from 'zod';

import { ResultOGImage } from '@/src/modules/result/og';
import { Coordinate } from '@/src/types/coordinate-axis.types';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const coordinate: Coordinate = coordinateSchema.parse({
    x: +(searchParams.get('x') ?? 'NaN'),
    y: +(searchParams.get('y') ?? 'NaN'),
  });

  const fontData = await fetch(
    new URL('@/public/assets/fonts/yekan-font/Yekan.ttf', import.meta.url)
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(<ResultOGImage coordinate={coordinate} />, {
    width: 630,
    height: 630,
    fonts: [
      {
        name: 'IranYekan',
        data: fontData,
        weight: 400,
      },
    ],
  });
}

const coordinateSchema = z.object({
  x: z.number().min(-10).max(10),
  y: z.number().min(-10).max(10),
});

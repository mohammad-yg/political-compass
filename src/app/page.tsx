import { redirect } from 'next/navigation';

import paths from '@/src/lib/paths';

export default function Home() {
  redirect(paths.landing);
}

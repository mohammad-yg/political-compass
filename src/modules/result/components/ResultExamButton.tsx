'use client';

import { RocketLaunchIcon } from '@heroicons/react/16/solid';
import Link from 'next/link';
import React, { FC } from 'react';

import { Button } from '@/src/components/ul';
import paths from '@/src/lib/paths';

export const ResultExamButton: FC = () => {
  return (
    <Link href={paths.landing}>
      <Button size="lg" className="w-full space-x-2">
        <span>تو هم امتحان کن</span>
        <RocketLaunchIcon className="size-6" />
      </Button>
    </Link>
  );
};

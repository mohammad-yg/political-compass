'use client';

import { ShareIcon } from '@heroicons/react/16/solid';
import React, { FC } from 'react';

import { Button } from '@/src/components/ul';
import { logger } from '@/src/lib/logging';

type Props = {
  shareLink: string;
};

export const ResultShareButton: FC<Props> = ({ shareLink }) => {
  const handleShare = async () => {
    const shareData = {
      title: 'تحلیل طیف‌سنجی سیاسی',
      text: 'نتیجه تحلیل موقعیت سیاسی من را مشاهده کنید.',
      url: shareLink,
    };

    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        logger.error('result', 'share', { error }).catch();
      }
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('لینک کپی شد.');
    }
  };

  return (
    <Button size="lg" className="w-full space-x-2" onClick={handleShare}>
      <span>اشتراک گذاری نتیجه</span>
      <ShareIcon className="size-6" />
    </Button>
  );
};

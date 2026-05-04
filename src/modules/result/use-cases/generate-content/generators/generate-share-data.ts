import paths from '@/src/lib/paths';
import { Coordinate } from '@/src/types/coordinate-axis.types';

type Args = {
  quadrantTitle: string;
  quadrantDescription: string;
  coordinate: Coordinate;
};

export const generateShareData = ({
  coordinate,
  quadrantDescription,
  quadrantTitle,
}: Args): ShareData => {
  const moreInfoLink = new URL(
    paths.share(coordinate),
    process.env.NEXT_PUBLIC_URL_BASE
  );
  const examLink = new URL(paths.landing, process.env.NEXT_PUBLIC_URL_BASE);
  const title = 'نتیجه آزمون نمودار سیاسی';

  const text = new ShareTextBuilder()
    .addLine(title)
    .addBlankLine()
    .addLine(`مختصات و گرایش: ${quadrantTitle}`)
    .addLine(`توضیحات: ${quadrantDescription}`)
    .addBlankLine()
    .addLine('دسترسی به گزارش کامل و کالبدشکافی داده‌ها:')
    .addLine(`${moreInfoLink}`)
    .addBlankLine()
    .addLine('لینک آزمون:')
    .addLine(`${examLink}`)
    .toString();

  return { title, text, url: moreInfoLink.toString() };
};

class ShareTextBuilder {
  private lines: string[] = [];

  addLine(line: string) {
    this.lines.push(line);
    return this;
  }

  addBlankLine() {
    this.lines.push('');
    return this;
  }

  toString() {
    return this.lines.join('\n');
  }
}

import { FC } from 'react';

import { ResultBackground } from './components/ResultBackground';
import { ResultCompass } from './components/ResultCompass';
import { ResultExamButton } from './components/ResultExamButton';
import { ResultTitle } from './components/ResultTitle';
import {
  ResultAuthorityAxisCard,
  ResultDescriptionCard,
  ResultEconomicAxisCard,
  ResultExample,
  ResultImpressiveCharacters,
  ResultJusticeDefinitionCard,
} from './components/cards';
import { resultRegistry } from './result-registry';

import { Coordinate } from '@/src/types/coordinate-axis.types';
import { cn } from '@/src/utils/cn';

type Props = {
  coordinate: Coordinate;
};

export const ResultShareContainer: FC<Props> = async ({ coordinate }) => {
  const result = await resultRegistry.initResult({ coordinate });

  if (!result.success)
    throw new Error('Failed to generate result for the provided coordinate.');

  const { content, quadrant } = result.data;

  return (
    <>
      <div
        className={cn(
          'prose min-h-full p-2 pb-6 space-y-4',
          'prose-invert',
          'prose-headings:text-white',
          'prose-p:text-white/85',
          'prose-ul:text-white/80 prose-ul:my-0 prose-li:my-0.5'
        )}
      >
        <ResultTitle title={content.quadrantTitle} />
        <ResultCompass coordinate={coordinate} />
        <ResultDescriptionCard
          title={content.quadrantDescription.title}
          text={content.quadrantDescription.text}
        />
        <ResultExamButton />
        <ResultEconomicAxisCard
          label={content.economicAxis.label}
          overview={content.economicAxis.overview}
          strengths={content.economicAxis.strengths}
          weaknesses={content.economicAxis.weaknesses}
        />
        <ResultAuthorityAxisCard
          label={content.authorityAxis.label}
          overview={content.authorityAxis.overview}
          strengths={content.authorityAxis.strengths}
          weaknesses={content.authorityAxis.weaknesses}
        />
        <ResultJusticeDefinitionCard definition={content.justiceDefinition} />
        <ResultExample
          similarStatesText={content.similarStatesText}
          historicalExamples={content.historicalModels}
        />
        <ResultImpressiveCharacters
          againstTheorists={content.impressiveCharacters.againstTheorists}
          alignedTheorists={content.impressiveCharacters.alignedTheorists}
          politics={content.impressiveCharacters.politics}
        />
      </div>
      <ResultBackground type={quadrant} />
    </>
  );
};

import { FC, useEffect } from 'react';

import { ResultBackground } from './components/ResultBackground';
import { ResultCompass } from './components/ResultCompass';
import { ResultShareButton } from './components/ResultShareButton';
import { ResultTitle } from './components/ResultTitle';
import {
  ResultAuthorityAxisCard,
  ResultDescriptionCard,
  ResultEconomicAxisCard,
  ResultExample,
  ResultImpressiveCharacters,
  ResultJusticeDefinitionCard,
} from './components/cards';
import { useClientAnswers } from './hooks/use-client-answers';
import { useResult } from './hooks/use-result';
import { resultRegistry } from './result-registry';
import { initResultInServer } from './server/init-result-in-server';

import { LoadingPage } from '@/src/components/loading';
import { useMountedRef } from '@/src/hooks';
import paths from '@/src/lib/paths';
import { cn } from '@/src/utils/cn';

type Props = {
  redirect: (path: string) => void;
};

export const ResultContainer: FC<Props> = ({ redirect }) => {
  const mounted = useMountedRef();
  const answersState = useClientAnswers(resultRegistry.getStoredState);

  const result = useResult(
    answersState.status === 'success' ? answersState.answers : null,
    mounted,
    initResultInServer
  );

  useEffect(() => {
    if (
      answersState.status === 'in_progress' ||
      answersState.status == 'invalid'
    ) {
      redirect(paths.exam);
    }
  }, [redirect, answersState.status]);

  if (result.status !== 'ready') return <LoadingPage />;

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
        <ResultTitle title={result.content.quadrantTitle} />
        <ResultCompass coordinate={result.coordinate} />
        <ResultDescriptionCard
          title={result.content.quadrantDescription.title}
          text={result.content.quadrantDescription.text}
        />
        <ResultShareButton shareLink={result.shareLink} />
        <ResultEconomicAxisCard
          label={result.content.economicAxis.label}
          overview={result.content.economicAxis.overview}
          strengths={result.content.economicAxis.strengths}
          weaknesses={result.content.economicAxis.weaknesses}
        />
        <ResultAuthorityAxisCard
          label={result.content.authorityAxis.label}
          overview={result.content.authorityAxis.overview}
          strengths={result.content.authorityAxis.strengths}
          weaknesses={result.content.authorityAxis.weaknesses}
        />
        <ResultJusticeDefinitionCard
          definition={result.content.justiceDefinition}
        />
        <ResultExample
          similarStatesText={result.content.similarStatesText}
          historicalExamples={result.content.historicalModels}
        />
        <ResultImpressiveCharacters
          againstTheorists={
            result.content.impressiveCharacters.againstTheorists
          }
          alignedTheorists={
            result.content.impressiveCharacters.alignedTheorists
          }
          politics={result.content.impressiveCharacters.politics}
        />
      </div>
      <ResultBackground type={result.quadrant} />
    </>
  );
};

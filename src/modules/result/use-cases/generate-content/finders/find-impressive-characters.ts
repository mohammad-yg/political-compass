import { AnalysisContext, CharacterInfo, ResultContent } from '../../../types';

export const findImpressiveCharacters = (
  context: AnalysisContext,
  allImpressiveCharacters: CharacterInfo[]
): ResultContent['impressiveCharacters'] => {
  const { economicTendency, socialTendency } = context;

  const politics = allImpressiveCharacters.filter(
    (character) =>
      character.role === 'politician' &&
      character.economicTendency === economicTendency &&
      character.socialTendency === socialTendency
  );

  const alignedTheorists = allImpressiveCharacters.filter(
    (character) =>
      character.role === 'theorist' &&
      character.economicTendency === economicTendency &&
      character.socialTendency === socialTendency
  );

  // Find againstTheorists (opponents) and limit to 3 per axis (economic and social)
  const economicOpponents = allImpressiveCharacters
    .filter((character) => {
      if (character.role !== 'theorist') return false;
      return (
        economicTendency !== 'center' &&
        character.economicTendency !== 'center' &&
        character.economicTendency !== economicTendency
      );
    })
    .slice(0, 3);

  const socialOpponents = allImpressiveCharacters
    .filter((character) => {
      if (character.role !== 'theorist') return false;
      return (
        socialTendency !== 'center' &&
        character.socialTendency !== 'center' &&
        character.socialTendency !== socialTendency
      );
    })
    .slice(0, 3);

  // Merge and deduplicate (by name) the two lists
  const seenNames = new Set<string>();
  const againstTheorists: CharacterInfo[] = [];

  for (const person of [...economicOpponents, ...socialOpponents]) {
    if (!seenNames.has(person.name)) {
      againstTheorists.push(person);
      seenNames.add(person.name);
    }
    if (againstTheorists.length >= 6) break; // hard upper bound for total just in case
  }

  return {
    alignedTheorists,
    againstTheorists,
    politics,
  };
};

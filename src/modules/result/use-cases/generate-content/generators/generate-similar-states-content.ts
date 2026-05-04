export const generateSimilarStatesContent = (countries: string[]) => {
  if (!countries.length) return [];

  const intro = 'دولت های کشور هایی مانند ';
  const outro = ' نزدیک ترین نمونه های خارجی حال حاضر در این گرایش هستند';

  let countriesText = '';

  if (countries.length === 1) {
    countriesText = countries[0];
  } else if (countries.length === 2) {
    countriesText = `${countries[0]} و ${countries[1]}`;
  } else {
    const allButLast = countries.slice(0, -1).join('، ');
    const last = countries[countries.length - 1];
    countriesText = `${allButLast} و ${last}`;
  }

  return [`${intro}${countriesText}${outro}`];
};

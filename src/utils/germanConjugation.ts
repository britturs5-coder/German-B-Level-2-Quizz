export interface Conjugations {
  ich: string;
  du: string;
  er_sie_es: string;
  wir: string;
  ihr: string;
  Sie_sie: string;
}

export function conjugateRegularVerb(infinitive: string): Conjugations {
  const lower = infinitive.toLowerCase().trim();

  // Handle reflexive verbs (sich...)
  if (lower.startsWith('sich ') || lower.startsWith('(sich) ')) {
    const verb = lower.replace('sich ', '').replace('(sich) ', '').trim();
    const conj = conjugateRegularVerb(verb);
    return {
      ich: `ich ${conj.ich.replace('ich ', '')} mich`,
      du: `du ${conj.du.replace('du ', '')} dich`,
      er_sie_es: `er/sie/es ${conj.er_sie_es.replace('er/sie/es ', '')} sich`,
      wir: `wir ${conj.wir.replace('wir ', '')} uns`,
      ihr: `ihr ${conj.ihr.replace('ihr ', '')} euch`,
      Sie_sie: `Sie/sie ${conj.Sie_sie.replace('Sie/sie ', '')} sich`
    };
  }

  // Handle separable verbs (verb with prefix)
  const separablePrefixes = [
    'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los',
    'mit', 'nach', 'vor', 'weg', 'zu', 'zurück', 'zusammen', 'weiter', 'teil'
  ];

  for (const prefix of separablePrefixes) {
    if (lower.startsWith(prefix)) {
      const stem = lower.slice(prefix.length);
      if (stem.endsWith('en') || stem.endsWith('n')) {
        const baseConj = conjugateRegularVerb(stem);
        return {
          ich: `ich ${baseConj.ich.replace('ich ', '')} ${prefix}`,
          du: `du ${baseConj.du.replace('du ', '')} ${prefix}`,
          er_sie_es: `er/sie/es ${baseConj.er_sie_es.replace('er/sie/es ', '')} ${prefix}`,
          wir: `wir ${baseConj.wir.replace('wir ', '')} ${prefix}`,
          ihr: `ihr ${baseConj.ihr.replace('ihr ', '')} ${prefix}`,
          Sie_sie: `Sie/sie ${baseConj.Sie_sie.replace('Sie/sie ', '')} ${prefix}`
        };
      }
    }
  }

  // Get stem by removing -en or -n
  let stem = lower;
  if (lower.endsWith('en')) {
    stem = lower.slice(0, -2);
  } else if (lower.endsWith('n')) {
    stem = lower.slice(0, -1);
  }

  // Special cases for stem endings
  const endsWithT = stem.endsWith('t');
  const endsWithD = stem.endsWith('d');
  const endsWithCons = /[bcdfghjklmnpqrstvwxyz]$/.test(stem.slice(-2, -1) + stem.slice(-1));

  // Add 'e' before endings for certain stems (arbeiten -> arbeitest)
  const needsE = (endsWithT || endsWithD) && stem.length > 1;

  // Handle verbs ending in -eln (basteln, wechseln)
  if (stem.endsWith('el')) {
    return {
      ich: `ich ${stem.slice(0, -1)}le`,
      du: `du ${stem}st`,
      er_sie_es: `er/sie/es ${stem}t`,
      wir: `wir ${stem}n`,
      ihr: `ihr ${stem}t`,
      Sie_sie: `Sie/sie ${stem}n`
    };
  }

  // Handle verbs ending in -ern (ändern)
  if (stem.endsWith('er')) {
    return {
      ich: `ich ${stem}e`,
      du: `du ${stem}st`,
      er_sie_es: `er/sie/es ${stem}t`,
      wir: `wir ${stem}n`,
      ihr: `ihr ${stem}t`,
      Sie_sie: `Sie/sie ${stem}n`
    };
  }

  // Regular conjugation
  if (needsE) {
    return {
      ich: `ich ${stem}e`,
      du: `du ${stem}est`,
      er_sie_es: `er/sie/es ${stem}et`,
      wir: `wir ${stem}en`,
      ihr: `ihr ${stem}et`,
      Sie_sie: `Sie/sie ${stem}en`
    };
  }

  // Standard conjugation
  return {
    ich: `ich ${stem}e`,
    du: `du ${stem}st`,
    er_sie_es: `er/sie/es ${stem}t`,
    wir: `wir ${stem}en`,
    ihr: `ihr ${stem}t`,
    Sie_sie: `Sie/sie ${stem}en`
  };
}

// For irregular verbs, we'll need to look up or provide the forms
export function getIrregularVerbForms(infinitive: string): Conjugations | null {
  // Common irregular verbs - this is a simplified list
  const irregularVerbs: Record<string, Conjugations> = {
    'sein': {
      ich: 'ich bin',
      du: 'du bist',
      er_sie_es: 'er/sie/es ist',
      wir: 'wir sind',
      ihr: 'ihr seid',
      Sie_sie: 'Sie/sie sind'
    },
    'haben': {
      ich: 'ich habe',
      du: 'du hast',
      er_sie_es: 'er/sie/es hat',
      wir: 'wir haben',
      ihr: 'ihr habt',
      Sie_sie: 'Sie/sie haben'
    },
    'werden': {
      ich: 'ich werde',
      du: 'du wirst',
      er_sie_es: 'er/sie/es wird',
      wir: 'wir werden',
      ihr: 'ihr werdet',
      Sie_sie: 'Sie/sie werden'
    }
  };

  return irregularVerbs[infinitive.toLowerCase()] || null;
}

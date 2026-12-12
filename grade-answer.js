// Teacher-specified accepted combinations. Match one complete combination in order.
// Case, intervening words and punctuation are ignored. Each match earns 1 mark.
const definitionMarkingRules = {
  "kinematics-01": [
    [
      "mass",
      "/",
      "volume"
    ],
    [
      "mass",
      "divided",
      "by",
      "volume"
    ],
    [
      "mass",
      "per",
      "unit",
      "volume"
    ]
  ],
  "kinematics-02": [
    [
      "speed",
      "direction"
    ],
    [
      "direction",
      "speed"
    ],
    [
      "displacement",
      "per",
      "unit",
      "time"
    ]
  ],
  "kinematics-03": [
    [
      "rate",
      "change",
      "velocity"
    ],
    [
      "change",
      "velocity",
      "per",
      "unit",
      "time"
    ],
    [
      "change",
      "velocity",
      "second"
    ]
  ],
  "kinematics-04": [
    [
      "decrease",
      "velocity",
      "per",
      "time"
    ],
    [
      "rate",
      "of",
      "decrease",
      "velocity"
    ],
    [
      "v",
      "/",
      "t"
    ],
    [
      "negative",
      "acceleration"
    ],
    [
      "change",
      "velocity",
      "per",
      "time"
    ],
    [
      "rate",
      "change",
      "velocity"
    ]
  ],
  "kinematics-05": [
    [
      "gravitational",
      "force",
      "mass"
    ],
    [
      "gravitational",
      "force",
      "object"
    ],
    [
      "the",
      "effect",
      "gravitational",
      "field"
    ]
  ],
  "kinematics-06": [
    [
      "force",
      "per",
      "unit",
      "mass"
    ]
  ],
  "forces-07": [
    [
      "maximum",
      "extension",
      "proportional",
      "to"
    ]
  ],
  "forces-08": [
    [
      "force",
      "perpendicular",
      "distance"
    ]
  ],
  "forces-09": [
    [
      "mass",
      "velocity"
    ]
  ],
  "forces-10": [
    [
      "force",
      "time"
    ]
  ],
  "forces-11": [
    [
      "force",
      "distance",
      "direction",
      "force"
    ]
  ],
  "forces-12": [
    [
      "work",
      "time"
    ],
    [
      "energy",
      "time"
    ],
    [
      "rate",
      "doing",
      "work"
    ]
  ],
  "forces-13": [
    [
      "force",
      "area"
    ]
  ],
  "forces-14": [
    [
      "extension",
      "proportional",
      "load"
    ],
    [
      "extension",
      "proportional",
      "force"
    ],
    [
      "extension",
      "proportional",
      "weight"
    ]
  ],
  "thermal-wave-01": [
    [
      "energy",
      "mass",
      "temperature",
      "change"
    ],
    [
      "energy",
      "temperature",
      "change",
      "mass"
    ]
  ],
  "thermal-wave-02": [
    [
      "distance",
      "highest"
    ],
    [
      "distance",
      "crest"
    ],
    [
      "rest",
      "crest"
    ]
  ],
  "thermal-wave-03": [
    [
      "wavefronts",
      "1"
    ],
    [
      "oscillation",
      "time"
    ],
    [
      "oscillation",
      "1"
    ],
    [
      "oscillations",
      "time"
    ],
    [
      "oscillations",
      "1"
    ]
  ],
  "thermal-wave-04": [
    [
      "distance",
      "compressions"
    ]
  ],
  "thermal-wave-05": [
    [
      "vibration",
      "perpendicular",
      "to",
      "travel"
    ],
    [
      "vibration",
      "perpendicular",
      "to",
      "move"
    ],
    [
      "vibration",
      "perpendicular",
      "to",
      "wave"
    ],
    [
      "vibration",
      "perpendicular",
      "to",
      "motion"
    ]
  ],
  "thermal-wave-06": [
    [
      "vibrations",
      "parallel",
      "to",
      "direction"
    ],
    [
      "vibrations",
      "parallel",
      "to",
      "wave"
    ]
  ],
  "thermal-wave-07": [
    [
      "particles",
      "close"
    ],
    [
      "pressure"
    ]
  ],
  "thermal-wave-08": [
    [
      "particles",
      "further"
    ],
    [
      "particles",
      "far",
      "apart"
    ],
    [
      "low",
      "pressure"
    ]
  ],
  "thermal-wave-09": [
    [
      "frequency",
      "20"
    ]
  ],
  "thermal-wave-10": [
    [
      "single",
      "frequency"
    ]
  ],
  "thermal-wave-11": [
    [
      "speed",
      "light",
      "medium"
    ],
    [
      "speed",
      "light",
      "media"
    ],
    [
      "speed",
      "light",
      "reagion"
    ]
  ],
  "thermal-wave-12": [
    [
      "speed",
      "light",
      "medium"
    ],
    [
      "speed",
      "light",
      "media"
    ],
    [
      "speed",
      "light",
      "reagion"
    ]
  ],
  "thermal-wave-13": [
    [
      "incidence",
      "refraction",
      "90"
    ],
    [
      "refraction",
      "90",
      "incidence"
    ]
  ],
  "thermal-wave-14": [
    [
      "all",
      "light",
      "reflected",
      "more",
      "dense",
      "less",
      "dense"
    ],
    [
      "more",
      "dense",
      "less",
      "dense",
      "all",
      "light",
      "reflected"
    ]
  ],
  "thermal-wave-15": [
    [
      "parallel",
      "rays",
      "meet"
    ]
  ],
  "thermal-wave-16": [
    [
      "distance",
      "between",
      "principal",
      "focus",
      "optical",
      "centre"
    ],
    [
      "distance",
      "between",
      "principal",
      "focus",
      "lens"
    ],
    [
      "distance",
      "between",
      "focal",
      "point",
      "and",
      "optical",
      "centre"
    ],
    [
      "distance",
      "between",
      "focal",
      "point",
      "and",
      "lens"
    ]
  ],
  "thermal-wave-17": [
    [
      "screen"
    ],
    [
      "rays",
      "cross"
    ],
    [
      "rays",
      "meet"
    ],
    [
      "actual"
    ],
    [
      "ray",
      "crossing"
    ]
  ],
  "thermal-wave-18": [
    [
      "not",
      "screen"
    ],
    [
      "rays",
      "not",
      "cross"
    ],
    [
      "rays",
      "not",
      "meet"
    ],
    [
      "actual"
    ]
  ]
};

function answerTokens(answer) {
  return String(answer).normalize('NFKC').toLowerCase()
    .replace(/[−–]/g, '-').replace(/\*/g, '×').replace(/\bx\b/g, '×')
    .match(/[\p{L}\p{N}]+|\/|-|×/gu) || [];
}

function canonicalWord(word) {
  const variants = {
    centre: 'center', centres: 'centers', metre: 'meter', metres: 'meters',
    centimetre: 'centimeter', centimetres: 'centimeters',
    millimetre: 'millimeter', millimetres: 'millimeters',
    kilometre: 'kilometer', kilometres: 'kilometers',
    colour: 'color', colours: 'colors', coloured: 'colored',
    vapour: 'vapor', vapours: 'vapors', aluminium: 'aluminum',
    travelling: 'traveling', travelled: 'traveled',
    labelled: 'labeled', labelling: 'labeling',
    focussed: 'focused', focussing: 'focusing',
    analyse: 'analyze', analysed: 'analyzed', analysing: 'analyzing'
  };
  return variants[word] || word.replace(/isation/g, 'ization').replace(/ising$/, 'izing').replace(/ised$/, 'ized');
}

function wordsMatch(actual, expected) {
  actual = canonicalWord(actual);
  expected = canonicalWord(expected);
  if (actual === expected) return true;
  // Numbers and operators must match exactly, never approximately.
  if (!/^[a-z]+$/.test(actual) || !/^[a-z]+$/.test(expected)) return false;
  if (Math.abs(actual.length - expected.length) > 1) return false;
  let a = 0, b = 0, edits = 0;
  while (a < actual.length && b < expected.length) {
    if (actual[a] === expected[b]) { a++; b++; continue; }
    if (++edits > 1) return false;
    if (actual.length >= expected.length) a++;
    if (expected.length >= actual.length) b++;
  }
  return edits + (actual.length - a) + (expected.length - b) <= 1;
}

function matchesOrderedCombination(tokens, combination) {
  if (!tokens.length || !combination.length) return false;
  const memo = new Map();
  function match(next, start, omitted) {
    if (next === combination.length) return true;
    const key = next + ':' + start + ':' + omitted;
    if (memo.has(key)) return memo.get(key);
    const expected = combination[next];
    for (let i = start; i < tokens.length; i++) {
      if (wordsMatch(tokens[i], expected) && match(next + 1, i + 1, omitted)) {
        memo.set(key, true);
        return true;
      }
    }
    // One absent word may be omitted. A word present in the wrong order
    // cannot be reclassified as missing. Keep all numbers and symbols.
    const mayOmit = !omitted && combination.length > 1 && /^[a-z]+$/.test(expected)
      && !tokens.some(token => wordsMatch(token, expected));
    const result = mayOmit && match(next + 1, start, true);
    memo.set(key, result);
    return result;
  }
  return match(0, 0, false);
}

function gradeDefinition(question, answer) {
  const combinations = definitionMarkingRules[question.id];
  if (!combinations) return null;
  const tokens = answerTokens(answer);
  return combinations.some(combination =>
    matchesOrderedCombination(tokens, combination)
  );
}

if (typeof module !== 'undefined') {
  module.exports = { gradeDefinition, definitionMarkingRules, wordsMatch, matchesOrderedCombination };
}

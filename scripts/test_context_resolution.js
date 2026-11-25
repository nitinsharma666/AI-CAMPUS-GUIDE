const { VERIFIED_IMAGES } = require('./verified_images_data.js');

// 1. Comprehensive faculty directory with aliases
const FACULTY_DIRECTORY = [
  {
    canonical: 'Prof. Vijaysekhar Chellaboina',
    shortName: 'Vijaysekhar Chellaboina',
    aliases: ['vc', 'vc sir', 'vice chancellor', 'vice-chancellor', 'vijaysekhar', 'vijay sekhar', 'chellaboina', 'vijaysekhar chellaboina']
  },
  {
    canonical: 'Dr. Alka Mahajan',
    shortName: 'Alka Mahajan',
    aliases: ['pro vc', 'pro-vc', 'pro vice chancellor', 'alka mahajan', 'alka']
  },
  {
    canonical: 'Shri Bharat Hari Singhania',
    shortName: 'Bharat Hari Singhania',
    aliases: ['chancellor', 'singhania', 'singhania sir', 'bharat hari singhania']
  },
  {
    canonical: 'Dr. Amar Nath Patra',
    shortName: 'Amar Nath Patra',
    aliases: ['ananth patra', 'anant patra', 'amar nath patra', 'amarnath patra', 'patra sir', 'dr patra', 'prof patra', 'patra']
  },
  {
    canonical: 'Dr. Anant Pratap Singh',
    shortName: 'Anant Pratap Singh',
    aliases: ['anant pratap', 'anant pratap singh', 'ananth pratap']
  },
  {
    canonical: 'Dr. Tapas Kumar',
    shortName: 'Tapas Kumar',
    aliases: ['tapas kumar', 'tapas', 'dean iet', 'dean engineering', 'tapas sir']
  },
  {
    canonical: 'Rattan Gangadhar',
    shortName: 'Rattan Gangadhar',
    aliases: ['rattan gangadhar', 'rattan', 'dean iod', 'dean design', 'rattan sir']
  },
  {
    canonical: 'A Balasubramaniam',
    shortName: 'A Balasubramaniam',
    aliases: ['a balasubramaniam', 'balasubramaniam', 'director design', 'director iod', 'bala sir']
  },
  {
    canonical: 'Dr. Sheetal Mundra',
    shortName: 'Sheetal Mundra',
    aliases: ['sheetal mundra', 'sheetal', 'head management', 'head im', 'sheetal mam', 'sheetal maam']
  },
  {
    canonical: 'Dr. Umesh Gupta',
    shortName: 'Umesh Gupta',
    aliases: ['umesh gupta', 'umesh', 'dean academics', 'dean academic affairs', 'umesh sir']
  },
  {
    canonical: 'Dr. Jyoti Prakash CR Naidu',
    shortName: 'Jyoti Prakash CR Naidu',
    aliases: ['jyoti prakash', 'naidu', 'dean r&d', 'dean research', 'jyoti prakash cr naidu']
  },
  {
    canonical: 'Dr. Devisha Arunadevi Tiwari',
    shortName: 'Devisha Arunadevi Tiwari',
    aliases: ['devisha', 'devisha tiwari', 'devisha arunadevi tiwari', 'devisha mam', 'devisha maam']
  }
];

// Dynamically add all remaining faculty from VERIFIED_IMAGES
VERIFIED_IMAGES.filter(x => x.category === 'faculty').forEach(f => {
  const fullTitle = f.title.split(' - ')[0];
  const clean = fullTitle.replace(/^(Dr\.|Prof\.|Shri|Mr\.|Ms\.|Mrs\.)\s+/i, '').trim();
  const exists = FACULTY_DIRECTORY.find(item => item.shortName.toLowerCase() === clean.toLowerCase());
  if (!exists) {
    const tokens = clean.toLowerCase().split(/\s+/);
    const aliases = [clean.toLowerCase()];
    if (tokens.length >= 2) {
      aliases.push(tokens[0] + ' ' + tokens[tokens.length - 1]);
    }
    FACULTY_DIRECTORY.push({
      canonical: fullTitle,
      shortName: clean,
      aliases
    });
  }
});

const CAMPUS_TOPICS = [
  'hostel', 'hostels', 'boys hostel', 'girls hostel',
  'library', 'lrc', 'learning resource centre',
  'sports', 'ground', 'gym', 'gymnasium', 'football', 'cricket', 'basketball', 'badminton',
  'mess', 'canteen', 'cafeteria', 'food court',
  'sabrang', 'spardha', 'campus', 'academic block', 'academic building',
  'fountain', 'amphitheatre', 'makerspace', 'design studio', 'lab', 'labs', 'classroom'
];

function detectFaculty(text) {
  if (!text) return null;
  const t = text.toLowerCase();
  // Check exact word boundaries for aliases, sorted by length descending so longer phrases match first
  for (const f of FACULTY_DIRECTORY) {
    const sortedAliases = [...f.aliases].sort((a, b) => b.length - a.length);
    for (const a of sortedAliases) {
      const reg = new RegExp(`(^|[^a-z0-9])${a.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
      if (reg.test(t)) {
        return f;
      }
    }
  }
  return null;
}

function detectCampusTopic(text) {
  if (!text) return null;
  const t = text.toLowerCase();
  for (const topic of CAMPUS_TOPICS) {
    const reg = new RegExp(`(^|[^a-z0-9])${topic.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
    if (reg.test(t)) {
      return topic;
    }
  }
  return null;
}

function isPureFollowupOrPronoun(text) {
  if (!text) return false;
  const t = text.toLowerCase().trim();
  
  // Third-person pronouns referring back to a person
  const hasPronoun = /\b(?:her|his|him|she|he|they|them|their|unka|unki|unke|iska|iski|iske|inhe|unhe|unko)\b/i.test(t);
  
  // Pure visual request without entity ("show pic", "photo dikhao", "pics", "photo please")
  const isPureVisual = /^(?:show\s+)?(?:pic|pics|photo|photos|image|images|tasveer|picture|pictures)(?:\s+(?:dikhao|bhi\s+dikhao|please|send|karo))?$/i.test(t) ||
                       /^(?:dikhao|show|send|bhejo)\s+(?:pic|pics|photo|photos|image|images|tasveer)?$/i.test(t);
  
  // Pure details follow-up without entity
  const isPureDetails = /^(?:tell me more|more details|aur batao|aur details|qualification|qualifications|research|background|courses|subjects|contact|email)\b/i.test(t);

  return hasPronoun || isPureVisual || isPureDetails;
}

// Multi-turn resolution simulator
function resolveTurn(userMessage, conversationHistory = []) {
  const currentFaculty = detectFaculty(userMessage);
  const currentTopic = detectCampusTopic(userMessage);

  let activeFaculty = null;
  let activeTopic = null;

  if (currentFaculty) {
    // Current turn explicitly named a faculty!
    activeFaculty = currentFaculty;
  } else if (currentTopic) {
    // Current turn explicitly named a topic!
    activeTopic = currentTopic;
  } else if (isPureFollowupOrPronoun(userMessage)) {
    // ONLY fall back to history if the user asked a pure pronoun or follow-up
    const reversed = [...conversationHistory].reverse();
    for (const msg of reversed) {
      const prevText = msg.content || '';
      if (!activeFaculty) {
        activeFaculty = detectFaculty(prevText);
      }
      if (!activeTopic) {
        activeTopic = detectCampusTopic(prevText);
      }
      if (activeFaculty || activeTopic) break;
    }
  }

  return { activeFaculty, activeTopic };
}

// TEST CASES
if (require.main === module) {
  console.log('--- TEST CASES ---');
  const history = [];

  // Turn 1:
  const t1 = resolveTurn('tell me about devisha maam', history);
  console.log('Turn 1 ("tell me about devisha maam"):', t1.activeFaculty?.shortName);
  history.push({ role: 'user', content: 'tell me about devisha maam' });
  history.push({ role: 'assistant', content: 'Dr. Devisha Arunadevi Tiwari is an Assistant Professor...' });

  // Turn 2:
  const t2 = resolveTurn('tell me about vc sir', history);
  console.log('Turn 2 ("tell me about vc sir"):', t2.activeFaculty?.shortName);
  history.push({ role: 'user', content: 'tell me about vc sir' });
  history.push({ role: 'assistant', content: 'Prof. Vijaysekhar Chellaboina is the Vice Chancellor...' });

  // Turn 3:
  const t3 = resolveTurn('tell me about ananth patra sir', history);
  console.log('Turn 3 ("tell me about ananth patra sir"):', t3.activeFaculty?.shortName);
  history.push({ role: 'user', content: 'tell me about ananth patra sir' });
  history.push({ role: 'assistant', content: 'Dr. Amar Nath Patra is an Associate Professor...' });

  // Turn 4 (Follow-up pronoun):
  const t4 = resolveTurn('show his pic', history);
  console.log('Turn 4 ("show his pic"):', t4.activeFaculty?.shortName);

  // Turn 5 (Campus topic):
  const t5 = resolveTurn('show me the hostel', history);
  console.log('Turn 5 ("show me the hostel"):', t5.activeTopic, '| Faculty should be null:', t5.activeFaculty);

  // Turn 6 (General non-followup question):
  const t6 = resolveTurn('what is the admission process?', history);
  console.log('Turn 6 ("what is the admission process?"): Faculty should be null:', t6.activeFaculty);
}

module.exports = { resolveTurn, detectFaculty, detectCampusTopic, FACULTY_DIRECTORY, CAMPUS_TOPICS };


const fs = require('fs');
const chatCode = fs.readFileSync('js/chat.js', 'utf8');

// Extract the FACULTY_DIRECTORY and CAMPUS_TOPICS and the functions
const extractBlock = (startMarker, endMarker) => {
  const s = chatCode.indexOf(startMarker);
  const e = chatCode.indexOf(endMarker, s);
  return chatCode.substring(s, e);
};

const block = extractBlock('const FACULTY_DIRECTORY = [', 'const qLower = userMessage.toLowerCase();');
eval(block);

function simulateTurn(userMessage, conversationMessages = []) {
  const currentTurnFaculty = detectFacultyInText(userMessage);
  const currentTurnTopic = detectCampusTopicInText(userMessage);

  let activeFaculty = null;
  let activeTopic = null;

  if (currentTurnFaculty) {
    activeFaculty = currentTurnFaculty;
  } else if (currentTurnTopic) {
    activeTopic = currentTurnTopic;
  } else if (isPureFollowupOrPronoun(userMessage)) {
    const reversedHistory = [...conversationMessages].reverse();
    for (const msg of reversedHistory) {
      const prevText = msg.content || '';
      if (!activeFaculty) {
        activeFaculty = detectFacultyInText(prevText);
      }
      if (!activeTopic) {
        activeTopic = detectCampusTopicInText(prevText);
      }
      if (activeFaculty || activeTopic) break;
    }
  }

  return { activeFaculty, activeTopic };
}

const tests = [
  { prompt: 'tell me about devisha maam', expected: 'Devisha Arunadevi Tiwari' },
  { prompt: 'tell me about divisha maam', expected: 'Devisha Arunadevi Tiwari' },
  { prompt: 'tell me about vc sir', expected: 'Vijaysekhar Chellaboina' },
  { prompt: 'tell me about ananth patra sir', expected: 'Amar Nath Patra' },
  { prompt: 'tell me about tapas kumar', expected: 'Tapas Kumar' },
  { prompt: 'who is vice chancellor', expected: 'Vijaysekhar Chellaboina' },
  { prompt: 'tell me about director', expected: 'A Balasubramaniam' },
  { prompt: 'show me hostel', expected: null, expectedTopic: 'hostel' }
];

let allPassed = true;
for (const t of tests) {
  const res = simulateTurn(t.prompt, []);
  const actualFaculty = res.activeFaculty ? res.activeFaculty.shortName : null;
  const actualTopic = res.activeTopic;
  const passFaculty = actualFaculty === t.expected;
  const passTopic = t.expectedTopic ? actualTopic === t.expectedTopic : true;
  console.log(t.prompt, '--> Faculty:', actualFaculty, '| Topic:', actualTopic, (passFaculty && passTopic ? '✅ PASS' : '❌ FAIL'));
  if (!passFaculty || !passTopic) allPassed = false;
}

// Multi-turn test sequence
console.log('\n--- Multi-turn Sequence Test ---');
let conv = [];

let r1 = simulateTurn('tell me about devisha maam', conv);
console.log('Turn 1: "tell me about devisha maam" ->', r1.activeFaculty?.shortName);
conv.push({ role: 'user', content: 'tell me about devisha maam' });
conv.push({ role: 'assistant', content: 'Dr. Devisha Arunadevi Tiwari is Assistant Professor...' });

let r2 = simulateTurn('tell me about vc sir', conv);
console.log('Turn 2: "tell me about vc sir" ->', r2.activeFaculty?.shortName);
conv.push({ role: 'user', content: 'tell me about vc sir' });
conv.push({ role: 'assistant', content: 'Prof. Vijaysekhar Chellaboina is Vice Chancellor...' });

let r3 = simulateTurn('tell me about ananth patra sir', conv);
console.log('Turn 3: "tell me about ananth patra sir" ->', r3.activeFaculty?.shortName);
conv.push({ role: 'user', content: 'tell me about ananth patra sir' });
conv.push({ role: 'assistant', content: 'Dr. Amar Nath Patra is Associate Professor...' });

let r4 = simulateTurn('show his pic', conv);
console.log('Turn 4: "show his pic" ->', r4.activeFaculty?.shortName);

let r5 = simulateTurn('tell me about hostel', conv);
console.log('Turn 5: "tell me about hostel" -> Faculty:', r5.activeFaculty, '| Topic:', r5.activeTopic);


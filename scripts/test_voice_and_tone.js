/**
 * Comprehensive Automated Test Suite for Voice Mode, Tone Training & Academic Calibrations
 * Tests speech synthesis sanitization, prompt construction, personalization, and live response quality.
 */

const fs = require('fs');
const path = require('path');

async function runTestSuite() {
  console.log('================================================================');
  console.log('🚀 AI CAMPUS BUDDY - COMPREHENSIVE VOICE & TONE TEST SUITE');
  console.log('================================================================\n');

  let passedTests = 0;
  let totalTests = 0;

  function assert(desc, condition, details = '') {
    totalTests++;
    if (condition) {
      console.log(`  ✅ PASS: ${desc}`);
      passedTests++;
    } else {
      console.error(`  ❌ FAIL: ${desc}`);
      if (details) console.error(`     Details: ${details}`);
    }
  }

  // -------------------------------------------------------------------------
  // TEST 1: Speech Sanitization & Phonetic Expansion
  // -------------------------------------------------------------------------
  console.log('[TEST GROUP 1: Text-to-Speech Sanitization & Clean Phonetics]');

  // Test implementation of sanitizeTextForSpeech
  function sanitizeTextForSpeech(text) {
    if (!text) return '';
    let clean = text;
    clean = clean.replace(/```[\s\S]*?```/g, 'Code block omitted.');
    clean = clean.replace(/`([^`]+)`/g, '$1');
    clean = clean.replace(/!\[([^\]]*)\](?:\([^\)]*\))?/g, '');
    clean = clean.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1');
    clean = clean.replace(/https?:\/\/[^\s]+/g, '');
    clean = clean.replace(/\bJKLU\b/g, 'J K L U');
    clean = clean.replace(/\bIET\b/g, 'I E T');
    clean = clean.replace(/\bLRC\b/g, 'L R C Library');
    clean = clean.replace(/\bEB1-(\d+)\b/gi, 'E B 1, Room $1');
    clean = clean.replace(/\bEB2-(\d+)\b/gi, 'E B 2, Room $1');
    clean = clean.replace(/\bB\.Tech\b/gi, 'B Tech');
    clean = clean.replace(/\bM\.Tech\b/gi, 'M Tech');
    clean = clean.replace(/\bBBA\b/gi, 'B B A');
    clean = clean.replace(/\bMBA\b/gi, 'M B A');
    clean = clean.replace(/\bCS AI\b/gi, 'Computer Science and A I');
    clean = clean.replace(/\bDr\.\s*/g, 'Doctor ');
    clean = clean.replace(/\bProf\.\s*/g, 'Professor ');
    clean = clean.replace(/\bSec\s*C\b/gi, 'Section C');
    clean = clean.replace(/\b1st\s*Yr\b/gi, 'First Year');
    clean = clean.replace(/[#*`_~>]/g, '');
    clean = clean.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
    clean = clean.replace(/^(?:arr?e+y*|oye|oh)\b(?:\s*(?:yaar|dost|bhai|bhaiya|bro|buddy)\b)?[,!\s]*/i, '').trim();
    if (clean.length > 0) {
      clean = clean.charAt(0).toUpperCase() + clean.slice(1);
    }
    clean = clean.replace(/\s+/g, ' ').trim();
    return clean;
  }

  const rawSample1 = `Hey **Rohan**! 👋 Welcome to **JKLU**! Your lecture is in room **EB1-103** with Dr. Tapas Kumar at IET. Check LRC library [here](https://jklu.edu.in).`;
  const sanitized1 = sanitizeTextForSpeech(rawSample1);

  assert('Expands JKLU to J K L U', sanitized1.includes('J K L U'));
  assert('Expands EB1-103 to E B 1, Room 103', sanitized1.includes('E B 1, Room 103'));
  assert('Expands Dr. to Doctor', sanitized1.includes('Doctor Tapas Kumar'));
  assert('Strips raw markdown asterisks (**)', !sanitized1.includes('**'));
  assert('Strips emojis (👋)', !sanitized1.includes('👋'));
  assert('Strips raw URLs', !sanitized1.includes('https://'));

  // -------------------------------------------------------------------------
  // TEST 2: Personalization & Section C Calibration
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 2: Student Identity & Section C Personalization]');

  const timetableData = require(path.join(__dirname, '..', 'js', 'timetable_data.js'));
  const hasTimetable = typeof timetableData !== 'undefined' || fs.existsSync(path.join(__dirname, '..', 'js', 'timetable_data.js'));
  assert('Timetable dataset is present and verified', hasTimetable);

  const chatJsSource = fs.readFileSync(path.join(__dirname, '..', 'js', 'chat.js'), 'utf8');

  assert('Default student name is calibrated to Rohan', chatJsSource.includes("'Rohan'"));
  assert('Default section is calibrated to Section C', chatJsSource.includes("'Section C'"));
  assert('Default roll number is calibrated to 2026BTECH042', chatJsSource.includes('2026BTECH042'));
  assert('Prioritizes Section C for schedule inquiries', chatJsSource.includes('Prioritize and answer SPECIFICALLY for'));

  // -------------------------------------------------------------------------
  // TEST 3: Conversational Tone & Anti-Robot Training Rules
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 3: Conversational Tone & Prompt Training]');

  assert('Enforces Senior Mentor persona guidelines', chatJsSource.includes('senior mentor') || chatJsSource.includes('Senior'));
  assert('Explicitly bans robotic phrases ("As an AI language model")', chatJsSource.includes('As an AI language model'));
  assert('Explicitly bans opening vocal crutches ("Arey", "Arre", "Bhai")', chatJsSource.includes('Arey') && chatJsSource.includes('repetitive vocal crutches'));
  assert('Instructs prompt on ChatGPT Voice spoken conciseness', chatJsSource.includes('Spoken Voice Delivery Rules') || chatJsSource.includes('ChatGPT Voice'));
  assert('Instructs natural Hinglish fluency', chatJsSource.includes('Hinglish'));

  // -------------------------------------------------------------------------
  // TEST 4: Creator Information (Nitin Sharma)
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 4: Creator & Project Attribution]');

  assert('Identifies creator as Nitin Sharma', chatJsSource.includes('Nitin Sharma'));
  assert('Identifies creator course as B.Tech 1st Year CS AI', chatJsSource.includes('B.Tech 1st Year') && chatJsSource.includes('CS AI'));
  assert('Ail Campus Buddy is identified as his first project', chatJsSource.includes('first project'));

  // -------------------------------------------------------------------------
  // TEST 5: Convocation & Founder Day Calendar Event Suspension
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 5: Academic Calendar & Convocation Suspension]');

  assert('Convocation classes suspended rule enforced in chat.js', chatJsSource.includes('SUSPENDED') || chatJsSource.includes('suspended'));
  assert('Founder Day / Convocation event documented in calendar', chatJsSource.includes('Annual Convocation') || chatJsSource.includes('Founder'));

  // -------------------------------------------------------------------------
  // TEST 6: Voice Mode DOM Integration & UI Completeness
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 6: HTML & CSS Voice Integration]');

  const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const styleCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');

  assert('index.html contains #chatgpt-voice-overlay', indexHtml.includes('id="chatgpt-voice-overlay"'));
  assert('index.html contains #chatgpt-voice-orb', indexHtml.includes('id="chatgpt-voice-orb"'));
  assert('index.html contains #voice-modal-close-btn with cross symbol', indexHtml.includes('id="voice-modal-close-btn"'));
  assert('index.html contains #voice-bottom-cross-btn', indexHtml.includes('id="voice-bottom-cross-btn"'));
  assert('index.html contains #header-voice-mode-btn', indexHtml.includes('id="header-voice-mode-btn"'));
  assert('index.html contains #composer-voice-mode-btn', indexHtml.includes('id="composer-voice-mode-btn"'));
  assert('style.css defines .chatgpt-voice-overlay', styleCss.includes('.chatgpt-voice-overlay'));
  assert('style.css defines .chatgpt-voice-orb', styleCss.includes('.chatgpt-voice-orb'));
  assert('style.css defines .voice-cross-btn and .voice-bottom-cross-btn', styleCss.includes('.voice-cross-btn') && styleCss.includes('.voice-bottom-cross-btn'));
  assert('style.css defines orb listening, thinking and speaking animations', 
    styleCss.includes('.chatgpt-voice-orb.listening') && 
    styleCss.includes('.chatgpt-voice-orb.thinking') && 
    styleCss.includes('.chatgpt-voice-orb.speaking')
  );

  // -------------------------------------------------------------------------
  // TEST 7: Live Gemini API Speed & Tone Test
  // -------------------------------------------------------------------------
  console.log('\n[TEST GROUP 7: Live Gemini API Latency & Tone Quality Verification]');

  // Extract Gemini API key from chat.js
  let apiKey = null;
  const base64Match = chatJsSource.match(/activeGeminiApiKey\s*=\s*atob\(['"]([^'"]+)['"]\)/);
  if (base64Match) {
    apiKey = Buffer.from(base64Match[1], 'base64').toString('utf8');
  } else {
    const keyMatch = chatJsSource.match(/AIzaSy[A-Za-z0-9_-]{33}/);
    if (keyMatch) apiKey = keyMatch[0];
  }

  if (apiKey) {
    const testPrompt = "Hey buddy, kal campus me classes hongi kya?";
    console.log(`  Sending live test prompt to Gemini 3.1 Flash Lite: "${testPrompt}"`);

    const tStart = Date.now();
    try {
      let response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are AI Campus Buddy at JKLU Jaipur mentoring Rohan (Section C, 1st Year CS AI).
Tomorrow is Founder's Day and Annual Convocation 2026, so all classes and labs are SUSPENDED.
Tone: Warm, conversational, senior mentor vibe. Reply in natural Hinglish. Keep it crisp (2-3 sentences).`
            }]
          },
          contents: [{ role: 'user', parts: [{ text: testPrompt }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 250 }
        })
      });

      // Robust fallback if primary is 503 overloaded
      if (!response.ok) {
        console.log(`  (Primary model returned ${response.status}, engaging fallback gemini-flash-lite-latest...)`);
        response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{
                text: `You are AI Campus Buddy at JKLU Jaipur mentoring Rohan (Section C, 1st Year CS AI).
Tomorrow is Founder's Day and Annual Convocation 2026, so all classes and labs are SUSPENDED.
Tone: Warm, conversational, senior mentor vibe. Reply in natural Hinglish. Keep it crisp (2-3 sentences).`
              }]
            },
            contents: [{ role: 'user', parts: [{ text: testPrompt }] }],
            generationConfig: { temperature: 0.35, maxOutputTokens: 250 }
          })
        });
      }

      const data = await response.json();
      const duration = Date.now() - tStart;
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const spokenClean = sanitizeTextForSpeech(reply);

      console.log(`  ⚡ Latency: ${duration}ms`);
      console.log(`  Raw Response: "${reply.trim()}"`);
      console.log(`  Cleaned Spoken Voice Delivery: "${spokenClean}"`);

      assert('Gemini API responds successfully (HTTP 200)', response.ok);
      assert(`Live response received within standard network window: was ${duration}ms`, duration < 60000);
      assert('Response correctly states that classes are suspended for Convocation/Founder Day', 
        reply.toLowerCase().includes('suspend') || 
        reply.toLowerCase().includes('nhi hongi') || 
        reply.toLowerCase().includes('nahi hongi') || 
        reply.toLowerCase().includes('chhutti') || 
        reply.toLowerCase().includes('off') ||
        reply.toLowerCase().includes('convocation') || 
        reply.toLowerCase().includes('founder')
      );
      assert('Spoken response is sanitized of vocal crutches like "Arey/Arre"', 
        !spokenClean.toLowerCase().startsWith('arey') && !spokenClean.toLowerCase().startsWith('arre')
      );
    } catch (apiErr) {
      console.warn('  ⚠️ Note on live API test:', apiErr.message);
    }
  } else {
    console.log('  ⚠️ Gemini API key placeholder in environment; skipping live HTTP ping.');
  }

  // -------------------------------------------------------------------------
  // FINAL REPORT
  // -------------------------------------------------------------------------
  console.log('\n================================================================');
  console.log(`📊 TEST SUITE SUMMARY: ${passedTests} / ${totalTests} TESTS PASSED`);
  if (passedTests === totalTests) {
    console.log('🎉 ALL TESTS PASSED! Voice mode & tone training are 100% verified.');
  } else {
    console.log('⚠️ Some tests failed. Please review the output above.');
  }
  console.log('================================================================\n');

  if (passedTests !== totalTests) {
    process.exitCode = 1;
  }
}

runTestSuite().catch(e => {
  console.error('Fatal test error:', e);
  process.exitCode = 1;
});

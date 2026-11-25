const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SUPABASE_URL = 'https://mtwlyixmnaaeccifeiee.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';

// Helper to create fixed reproducible UUID from string slug
function createUuid(slug) {
  const hash = crypto.createHash('md5').update('jklu-knowledge-' + slug).digest('hex');
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}

const rawKnowledgeItems = [
  // 1. ACADEMIC CALENDAR (OVERVIEW & COMPLETE DATES)
  {
    slug: 'acad-cal-odd-sem-2026-27',
    category: 'academic_calendar',
    title: 'Academic and Activity Calendar – Odd Semester 2026-27 | JK Lakshmipat University',
    source_url: 'https://jklu.edu.in/academics/odd-semester-calendar-2026-27/',
    summary: 'Official Academic and Activity Calendar for Odd Semester 2026-27 across IET, IM, and IoD institutes at JKLU, Jaipur.',
    metadata: {
      session: '2026-27',
      semester: 'Odd Semester',
      institutes: 'IET, IM, IoD',
      issued_date: 'July 12, 2026'
    },
    content: `### JK Lakshmipat University, Jaipur
**Academic and Activity Calendar, Odd Semester 2026-27**
(Applicable for Institute of Engineering & Technology [IET], Institute of Management [IM], and Institute of Design [IoD])

#### 1. Commencement, Registrations & Orientation:
- **July Vacation:** July 1 - 10, 2026
- **Aarambh (Orientation & Induction Program for Freshers):** July 14 - 21, 2026
- **Online Registrations Begin:** July 20, 2026
- **Registrations of Newly Admitted Students:** July 22 - 24, 2026
- **Physical Reporting, Registrations & Commencement of Classes:** July 27, 2026
- **Last Date of Physical Reporting (with late fine):** August 3, 2026 (Week 2)

#### 2. Key Academic Milestones & Presentations:
- **PS-I / Internship / SIP Presentations:** August 13 - 14, 2026
- **Mid-Term Student Feedback:** September 10 - 11, 2026
- **Mid Term Examinations:** September 21 - 24, 2026 (Week 9)
- **End-Term Student Feedback:** November 16 - 17, 2026
- **End of Classes (Last Teaching Day):** November 27, 2026
- **Jury / End Term Examinations:** November 30 - December 17, 2026
- **PhD Progress Review:** December 18, 2026

#### 3. University Holidays, Festivals & Vacations:
- **Independence Day (Classes Suspended):** August 15, 2026
- **Freshers' Welcome (PARICHAY 2026):** August 21, 2026
- **Raksha Bandhan:** August 28, 2026 (Week 5)
- **Shri Krishna Janmashtami:** September 4, 2026
- **Engineers Day Celebration:** September 14 - 15, 2026
- **Gandhi Jayanti (Classes Suspended):** October 2, 2026
- **Vijaya Dashami (Dussehra):** October 20, 2026
- **Sabrang 2026 (Annual University Cultural & Tech Fest - Classes Suspended):** October 23 - 24, 2026
- **Deepawali Vacation:** November 2 - 6, 2026
- **Goverdhan Pooja:** November 7, 2026
- **Founder's Day and Annual Convocation:** November 23, 2026
- **Christmas Day:** December 25, 2026
- **Winter Vacation:** December 21, 2026 - January 1, 2027

#### 4. Important Dates for Next Semester (Even Semester 2026-27):
- **Online Registrations Start:** January 4, 2027
- **Physical Reporting and Commencement of Classes:** January 11, 2027
- **Last Date of Physical Reporting (with late fine):** January 18, 2027`
  },

  // 2. EXAM & VACATION DATES SPECIFIC SUMMARY
  {
    slug: 'acad-exam-vacation-schedule-2026',
    category: 'academic_calendar',
    title: 'Exam Dates, Mid-Terms, End-Terms and Vacations (Odd Semester 2026-27)',
    source_url: 'https://jklu.edu.in/academics/odd-sem-2026-exams-vacations/',
    summary: 'Detailed examination dates and vacation schedule for Odd Semester 2026-27 at JK Lakshmipat University.',
    metadata: {
      mid_terms: 'September 21-24, 2026',
      end_terms: 'November 30 - December 17, 2026',
      diwali_vacation: 'November 2-6, 2026',
      winter_vacation: 'December 21, 2026 - January 1, 2027'
    },
    content: `### Examination and Vacation Schedule (Odd Semester 2026-27)

#### Examination Dates:
- **Mid Term Examinations:** September 21 to September 24, 2026 (Week 9)
- **End-Term Examinations & Jury Evaluation:** November 30 to December 17, 2026 (Weeks 19-21)
- **PhD Progress Review:** December 18, 2026
- **PS-I / Internship / SIP Presentations:** August 13 - 14, 2026

#### Vacation & Break Dates:
- **Summer / July Vacation:** July 1 to July 10, 2026
- **Deepawali (Diwali) Vacation:** November 2 to November 6, 2026 (Followed by Goverdhan Pooja on November 7, 2026)
- **Winter Vacation:** December 21, 2026 to January 1, 2027

#### Major Events & Class Suspensions:
- **Freshers' Welcome (PARICHAY 2026):** August 21, 2026
- **Independence Day:** August 15, 2026 (Classes suspended)
- **Engineers Day Celebration:** September 14 - 15, 2026
- **Gandhi Jayanti:** October 2, 2026 (Classes suspended)
- **Sabrang (University Fest):** October 23 - 24, 2026 (Classes suspended)
- **Founder's Day and Convocation:** November 23, 2026
- **Last Teaching Day (End of Classes):** November 27, 2026`
  },

  // 3. FIRST SEMESTER TIME-TABLE OVERVIEW & STRUCTURE
  {
    slug: 'timetable-first-sem-overview-iet',
    category: 'timetable_iet',
    title: 'First Semester Time-Table Overview, Classrooms & Slot Timings (IET - B.Tech)',
    source_url: 'https://jklu.edu.in/iet/timetable/first-sem-overview/',
    summary: 'Structure, lecture slots, lab timings, and classrooms for B.Tech First Semester (Design Thinking with AI Group & Physics Group) at JK Lakshmipat University.',
    metadata: {
      institute: 'Institute of Engineering and Technology (IET)',
      semester: 'First Semester (1st Sem B.Tech)',
      total_sections: 10,
      groups: 'Design Thinking with AI Group (Sec A-E) and Physics Group (Sec F, G, J, I, H)'
    },
    content: `### Institute of Engineering and Technology (IET)
**First Semester B.Tech Time-Table Structure & Slots**

#### Daily Time Slots:
- **Period 1:** 9:00 AM - 9:50 AM
- **Period 2:** 10:00 AM - 10:50 AM
- **Period 3:** 11:00 AM - 11:50 AM
- **LUNCH BREAK:** 11:50 AM - 1:00 PM
- **Period 4:** 1:00 PM - 1:50 PM
- **Period 5:** 2:00 PM - 2:50 PM
- **Period 6:** 3:00 PM - 3:50 PM
- **Period 7:** 4:00 PM - 4:50 PM

#### Groups and Allotted Lecture Theatres / Classrooms:
1. **Design Thinking with AI Group:**
   - **Section A:** Room **EB1-101** (Engineering Block 1, Room 101)
   - **Section B:** Room **EB1-102** (Engineering Block 1, Room 102)
   - **Section C:** Room **EB1-103** (Engineering Block 1, Room 103)
   - **Section D:** Room **EB1-104** (Engineering Block 1, Room 104)
   - **Section E:** Room **EB2-104** (Engineering Block 2, Room 104)

2. **Physics Group:**
   - **Section F:** Room **EB2-105** (Engineering Block 2, Room 105)
   - **Section G:** Room **EB2-106** (Engineering Block 2, Room 106)
   - **Section J:** Room **EB2-202** (Engineering Block 2, Room 202)
   - **Section I:** Room **EB2-204** (Engineering Block 2, Room 204)
   - **Section H:** Room **EB2-205** (Engineering Block 2, Room 205)

#### Practical Lab & Tutorial Venues:
- **Programming-1 Lab (CS1139):** TB106 (Technology Block, Lab 106)
- **Fundamentals of Electrical & Electronics Engineering Lab (EE1118):** TB-102, TB-108, TB-112`
  },

  // 4. SECTION A TIME-TABLE
  {
    slug: 'timetable-sec-a-eb1-101',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section A (Room EB1-101) – Design Thinking with AI Group',
    source_url: 'https://jklu.edu.in/iet/timetable/first-sem/sec-a/',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section A.',
    metadata: { section: 'Section A', room: 'EB1-101', group: 'Design Thinking with AI' },
    content: `### Section A Time-Table (First Semester)
**Classroom:** EB1-101 | **Group:** Design Thinking with AI Group

- **Monday:**
  - 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Amar Nath Patra (P) [TB106]
  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Tuesday:**
  - 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P - A2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T - A1])
  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Wednesday:**
  - 9:00 - 9:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)
  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)
  - 2:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P - A1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Anant Pratap Singh [T - A2])

- **Thursday:**
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)
  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)`
  },

  // 5. SECTION B TIME-TABLE
  {
    slug: 'timetable-sec-b-eb1-102',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section B (Room EB1-102) – Design Thinking with AI Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-b',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section B.',
    metadata: { section: 'Section B', room: 'EB1-102', group: 'Design Thinking with AI' },
    content: `### Section B Time-Table (First Semester)
**Classroom:** EB1-102 | **Group:** Design Thinking with AI Group

- **Monday:**
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)

- **Tuesday:**
  - 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Ankush Soni (P) [TB106]
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-B1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Shobha Mangal [T-B2])

- **Wednesday:**
  - 9:00 - 9:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)
  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-B2) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Manushi Gupta [T-B1])
  - 3:00 - 3:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Thursday:**
  - 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)`
  },

  // 6. SECTION C TIME-TABLE
  {
    slug: 'timetable-sec-c-eb1-103',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section C (Room EB1-103) – Design Thinking with AI Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-c',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section C.',
    metadata: { section: 'Section C', room: 'EB1-103', group: 'Design Thinking with AI' },
    content: `### Section C Time-Table (First Semester)
**Classroom:** EB1-103 | **Group:** Design Thinking with AI Group

- **Monday:**
  - 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P-C1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-C2])

- **Tuesday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)

- **Wednesday:**
  - 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Amit Sinhal (P) [TB106]
  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)

- **Thursday:**
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P-C2) [TB-102/112]
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Calculus and Differential Equations Tutorial (AS1109) - Dr. Anant Pratap Singh (T-C1)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)
  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)
  - 2:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 3:00 - 3:50 PM: Project Based Learning (PBL)`
  },

  // 7. SECTION D TIME-TABLE
  {
    slug: 'timetable-sec-d-eb1-104',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section D (Room EB1-104) – Design Thinking with AI Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-d',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section D.',
    metadata: { section: 'Section D', room: 'EB1-104', group: 'Design Thinking with AI' },
    content: `### Section D Time-Table (First Semester)
**Classroom:** EB1-104 | **Group:** Design Thinking with AI Group

- **Monday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 2:00 - 2:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-D1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-D2])

- **Tuesday:**
  - 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-D2) [TB-102/108] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Rabia Kamra [T-D1])
  - 3:00 - 4:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)

- **Wednesday:**
  - 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)

- **Thursday:**
  - 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Ankush Soni (P) [TB106]
  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)
  - 3:00 - 3:50 PM: Project Based Learning (PBL)`
  },

  // 8. SECTION E TIME-TABLE
  {
    slug: 'timetable-sec-e-eb2-104',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section E (Room EB2-104) – Design Thinking with AI Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-e',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section E.',
    metadata: { section: 'Section E', room: 'EB2-104', group: 'Design Thinking with AI' },
    content: `### Section E Time-Table (First Semester)
**Classroom:** EB2-104 | **Group:** Design Thinking with AI Group

- **Monday:**
  - 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-E1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-E2])
  - 3:00 - 4:50 PM: Project Based Learning (PBL)

- **Tuesday:**
  - 9:00 - 9:50 AM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-E2) [TB-102/108] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-E1])
  - 3:00 - 3:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)

- **Wednesday:**
  - 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)
  - 3:00 - 4:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)

- **Thursday:**
  - 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)
  - 10:00 - 10:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)`
  },

  // 9. SECTION F TIME-TABLE
  {
    slug: 'timetable-sec-f-eb2-105',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section F (Room EB2-105) – Physics Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-f',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section F.',
    metadata: { section: 'Section F', room: 'EB2-105', group: 'Physics Group' },
    content: `### Section F Time-Table (First Semester)
**Classroom:** EB2-105 | **Group:** Physics Group

- **Monday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Amit Sinhal (P) [TB106]

- **Tuesday:**
  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 4:00 - 4:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)

- **Wednesday:**
  - 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-F2) [TB-102/108]
  - 3:00 - 3:50 PM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Thursday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)
  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-F1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-F2])
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations Tutorial (AS1109) - Ms. Shobha Mangal (T-F1)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)`
  },

  // 10. SECTION G TIME-TABLE
  {
    slug: 'timetable-sec-g-eb2-106',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section G (Room EB2-106) – Physics Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-g',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section G.',
    metadata: { section: 'Section G', room: 'EB2-106', group: 'Physics Group' },
    content: `### Section G Time-Table (First Semester)
**Classroom:** EB2-106 | **Group:** Physics Group

- **Monday:**
  - 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-G1) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-G2])
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 3:00 - 3:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)

- **Tuesday:**
  - 9:00 - 9:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Mr. Mayank Kundalwal (P) [TB106]

- **Wednesday:**
  - 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 2:00 - 2:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Thursday:**
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-G2) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-G1])`
  },

  // 11. SECTION J TIME-TABLE
  {
    slug: 'timetable-sec-j-eb2-202',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section J (Room EB2-202) – Physics Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-j',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section J.',
    metadata: { section: 'Section J', room: 'EB2-202', group: 'Physics Group' },
    content: `### Section J Time-Table (First Semester)
**Classroom:** EB2-202 | **Group:** Physics Group

- **Monday:**
  - 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 3:00 - 4:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)

- **Tuesday:**
  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)
  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 3:00 - 4:50 PM: Project Based Learning (PBL)

- **Wednesday:**
  - 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Devika Kataria (P-J2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-J1])
  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]

- **Thursday:**
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 2:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)
  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)
  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Devika Kataria (P-J1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-J2])`
  },

  // 12. SECTION I TIME-TABLE
  {
    slug: 'timetable-sec-i-eb2-204',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section I (Room EB2-204) – Physics Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-i',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section I.',
    metadata: { section: 'Section I', room: 'EB2-204', group: 'Physics Group' },
    content: `### Section I Time-Table (First Semester)
**Classroom:** EB2-204 | **Group:** Physics Group

- **Monday:**
  - 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)
  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Mr. Divanshu Jain (P-I1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-I2])
  - 4:00 - 4:50 PM: Project Based Learning (PBL)

- **Tuesday:**
  - 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)
  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Dr. Nitya Pawar (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 3:00 - 3:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)

- **Wednesday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)

- **Thursday:**
  - 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Mr. Divanshu Jain (P-I2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Dr. Rabia Kamra [T-I1])
  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Dr. Nitya Pawar (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)
  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)
  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Amar Nath Patra (P) [TB106]`
  },

  // 13. SECTION H TIME-TABLE
  {
    slug: 'timetable-sec-h-eb2-205',
    category: 'timetable_iet',
    title: 'Time-Table: First Semester Section H (Room EB2-205) – Physics Group',
    source_url: 'https://jklu.edu.in/iet/timetable/sec-h',
    summary: 'Detailed day-wise and hour-wise schedule, subjects, faculty and rooms for B.Tech First Semester Section H.',
    metadata: { section: 'Section H', room: 'EB2-205', group: 'Physics Group' },
    content: `### Section H Time-Table (First Semester)
**Classroom:** EB2-205 | **Group:** Physics Group

- **Monday:**
  - 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)

- **Tuesday:**
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)
  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)
  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)
  - 3:00 - 3:50 PM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)

- **Wednesday:**
  - 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)
  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)
  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-H2) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-H1])

- **Thursday:**
  - 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)
  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]
  - 3:00 - 4:50 PM: Coding Hours

- **Friday:**
  - 9:00 - 9:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)
  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Surbhi Chhabra / Dr. Akshay (L)
  - 11:50 AM - 1:00 PM: LUNCH
  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-H1) [TB-102/112] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-H2])
  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)
  - 4:00 - 4:50 PM: Project Based Learning (PBL)`
  },

  // 14. FACULTY TEACHING MAPPINGS IN FIRST SEMESTER
  {
    slug: 'first-sem-faculty-course-matrix',
    category: 'timetable_iet',
    title: 'First Semester Course Instructors & Faculty List (IET - B.Tech)',
    source_url: 'https://jklu.edu.in/iet/faculty-courses/',
    summary: 'Master list of faculty members and courses taught in B.Tech First Semester across all sections (Sec A to J) at JKLU.',
    metadata: { semester: 'First Semester', institute: 'IET' },
    content: `### First Semester B.Tech Courses & Faculty Matrix

- **Programming-1 (CS1139):**
  - **Dr. Amar Nath Patra:** Sections A (L & P [TB106]) and Section I (L & P [TB106])
  - **Dr. Ankush Soni:** Section B (L & P [TB106]) and Section D (L & P [TB106])
  - **Dr. Amit Sinhal:** Section C (L & P [TB106]) and Section F (L & P [TB106])
  - **Mr. Mayank Kundalwal:** Section E (L) and Section G (L & P [TB106])
  - **Dr. Surbhi Chhabra:** Section E (P [TB106]), Section J (L & P [TB106]), and Section H (L & P [TB106])

- **Fundamentals of Electrical & Electronics Engineering (EE1118):**
  - **Dr. Rashmi Kushwaha:** Section A (L & P) and Section C (L & P)
  - **Dr. Rajnish Kumar:** Section B (L & P) and Section H (P)
  - **Dr. Megha Sahu:** Section D (L & P) and Section F (L & P)
  - **Dr. H. P. Agrawal:** Section E (L & P) and Section G (P)
  - **Dr. Devika Kataria:** Section G (L) and Section J (L & P)
  - **Mr. Divanshu Jain:** Section I (L & P)
  - **Dr. Gaurav Mani Khanal:** Section H (L)

- **Calculus and Differential Equations (AS1109):**
  - **Dr. Anant Pratap Singh:** Section A (L & T) and Section C (L & T)
  - **Dr. Manushi Gupta:** Section B (L & T)
  - **Dr. Anshu Yadav:** Section C (T) and Section G (L & T)
  - **Dr. Rabia Kamra:** Section D (L & T) and Section I (L & T)
  - **Dr. Sushant Pokhriyal:** Section D (T) and Section E (L & T)
  - **Ms. Shobha Mangal:** Section A (T), Section B (T), Section F (L & T), Section J (L & T), Section I (T)
  - **Dr. Suprita Talnikar:** Section J (T) and Section H (L & T)

- **Design Thinking with AI (AI0000):**
  - **Dr. Devisha Tiwari:** Section A (L), Section C (L)
  - **Dr. Manju Rana:** Section B (L), Section D (L), Section E (L)

- **Environmental Science & Sustainability (ES1115):**
  - **Dr. Shahnawaz Khan:** Sections A, B, C, D, E (L)

- **Applied Physics (AS1108):**
  - **Dr. Abhinav Kumar Khorwal:** Section F (L), Section G (L), Section J (L)
  - **Dr. Krishna Chaitanya Solasa:** Section I (L), Section H (L)

- **Fundamentals of Professional Communication (CC1110):**
  - **Mr. Vishwajeet Sehwag:** Sections A, B, C, D, E (L)
  - **Dr. Akshay:** Sections F, G, J, I, H (L)

- **Introduction to Indian Knowledge Systems (IL1107):**
  - **Mr. Aman Mishra:** Section F (L), Section G (L), Section J (L), Section H (L)
  - **Dr. Nitya Pawar:** Section I (L)`
  }
];

const knowledgeItemsWithUuids = rawKnowledgeItems.map(item => ({
  id: createUuid(item.slug),
  category: item.category,
  title: item.title,
  source_url: item.source_url,
  summary: item.summary,
  content: item.content,
  metadata: item.metadata
}));

async function ingest() {
  console.log(`Starting ingestion of ${knowledgeItemsWithUuids.length} new knowledge records...`);

  // Delete previously existing records with these UUIDs or category to guarantee clean upsert
  for (const item of knowledgeItemsWithUuids) {
    await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge?id=eq.${item.id}`, {
      method: 'DELETE',
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`
      }
    });
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge`, {
    method: 'POST',
    headers: {
      'apikey': ANON_KEY,
      'Authorization': `Bearer ${ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(knowledgeItemsWithUuids)
  });

  console.log('PostgREST response status:', res.status);
  const data = await res.json();
  if (res.ok) {
    console.log(`Successfully inserted ${data.length} records into campus_knowledge!`);
  } else {
    console.error('Error inserting records:', data);
  }

  // Also sync to local campus_knowledge_data.js
  const localDataPath = path.join(__dirname, 'campus_knowledge_data.js');
  const { officialKnowledgeItems } = require('./campus_knowledge_data.js');
  const existingIds = new Set(officialKnowledgeItems.map(i => i.id));

  let addedCount = 0;
  for (const item of knowledgeItemsWithUuids) {
    if (!existingIds.has(item.id)) {
      officialKnowledgeItems.push(item);
      addedCount++;
    } else {
      const idx = officialKnowledgeItems.findIndex(i => i.id === item.id);
      if (idx !== -1) {
        officialKnowledgeItems[idx] = item;
      }
    }
  }

  const updatedFileContent = 'const officialKnowledgeItems = ' + JSON.stringify(officialKnowledgeItems, null, 2) + ';\n\nmodule.exports = { officialKnowledgeItems };\n';
  fs.writeFileSync(localDataPath, updatedFileContent, 'utf8');
  console.log(`Local campus_knowledge_data.js updated (${addedCount} added, total ${officialKnowledgeItems.length} items).`);

  // Verify via RPC search
  console.log('\n--- VERIFYING SEARCH_CAMPUS_KNOWLEDGE RPC ---');
  const testQueries = [
    'mid term exams dates',
    'timetable section a monday',
    'room for section b',
    'who teaches programming-1 in first semester',
    'when is diwali vacation and sabrang',
    'academic calendar odd semester 2026',
    'dr devisha tiwari design thinking with ai'
  ];

  for (const q of testQueries) {
    const searchRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/search_campus_knowledge`, {
      method: 'POST',
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query_text: q, match_count: 2 })
    });
    const results = await searchRes.json();
    console.log(`\nQuery: "${q}" -> ${Array.isArray(results) ? results.length : 'error'} results:`);
    if (Array.isArray(results)) {
      results.forEach(r => console.log(`  - [${r.title}]`));
    } else {
      console.log('Results payload:', results);
    }
  }
}

ingest().catch(console.error);

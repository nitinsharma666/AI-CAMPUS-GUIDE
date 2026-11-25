const TIMETABLE_BY_DAY = {
  "Monday": [
    {
      "section": "Section A",
      "room": "EB1-101",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Amar Nath Patra (P) [TB106]\n  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section B",
      "room": "EB1-102",
      "group": "Design Thinking with AI",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)"
    },
    {
      "section": "Section C",
      "room": "EB1-103",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P-C1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-C2])"
    },
    {
      "section": "Section D",
      "room": "EB1-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 2:00 - 2:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-D1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-D2])"
    },
    {
      "section": "Section E",
      "room": "EB2-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-E1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-E2])\n  - 3:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section F",
      "room": "EB2-105",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Amit Sinhal (P) [TB106]"
    },
    {
      "section": "Section G",
      "room": "EB2-106",
      "group": "Physics Group",
      "schedule": "- 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-G1) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-G2])\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 3:00 - 3:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)"
    },
    {
      "section": "Section J",
      "room": "EB2-202",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 3:00 - 4:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)"
    },
    {
      "section": "Section I",
      "room": "EB2-204",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)\n  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Mr. Divanshu Jain (P-I1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-I2])\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section H",
      "room": "EB2-205",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)"
    }
  ],
  "Tuesday": [
    {
      "section": "Section A",
      "room": "EB1-101",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P - A2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T - A1])\n  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section B",
      "room": "EB1-102",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Ankush Soni (P) [TB106]\n  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-B1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Shobha Mangal [T-B2])"
    },
    {
      "section": "Section C",
      "room": "EB1-103",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)"
    },
    {
      "section": "Section D",
      "room": "EB1-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-D2) [TB-102/108] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Rabia Kamra [T-D1])\n  - 3:00 - 4:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)"
    },
    {
      "section": "Section E",
      "room": "EB2-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-E2) [TB-102/108] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Sushant Pokhriyal [T-E1])\n  - 3:00 - 3:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)"
    },
    {
      "section": "Section F",
      "room": "EB2-105",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 4:00 - 4:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)"
    },
    {
      "section": "Section G",
      "room": "EB2-106",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Mr. Mayank Kundalwal (P) [TB106]"
    },
    {
      "section": "Section J",
      "room": "EB2-202",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)\n  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 3:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section I",
      "room": "EB2-204",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)\n  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Dr. Nitya Pawar (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 3:00 - 3:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)"
    },
    {
      "section": "Section H",
      "room": "EB2-205",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)\n  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)\n  - 3:00 - 3:50 PM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)"
    }
  ],
  "Wednesday": [
    {
      "section": "Section A",
      "room": "EB1-101",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)\n  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)\n  - 2:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P - A1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Anant Pratap Singh [T - A2])"
    },
    {
      "section": "Section B",
      "room": "EB1-102",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)\n  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-B2) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Manushi Gupta [T-B1])\n  - 3:00 - 3:50 PM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section C",
      "room": "EB1-103",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Amit Sinhal (P) [TB106]\n  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)"
    },
    {
      "section": "Section D",
      "room": "EB1-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)"
    },
    {
      "section": "Section E",
      "room": "EB2-104",
      "group": "Design Thinking with AI",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)\n  - 3:00 - 4:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)"
    },
    {
      "section": "Section F",
      "room": "EB2-105",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-F2) [TB-102/108]\n  - 3:00 - 3:50 PM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section G",
      "room": "EB2-106",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 11:00 - 11:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 2:00 - 2:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section J",
      "room": "EB2-202",
      "group": "Physics Group",
      "schedule": "- 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Devika Kataria (P-J2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-J1])\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]"
    },
    {
      "section": "Section I",
      "room": "EB2-204",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 10:00 - 10:50 AM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)"
    },
    {
      "section": "Section H",
      "room": "EB2-205",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Gaurav Mani Khanal (L)\n  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-H2) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-H1])"
    }
  ],
  "Thursday": [
    {
      "section": "Section A",
      "room": "EB1-101",
      "group": "Design Thinking with AI",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)\n  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section B",
      "room": "EB1-102",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rajnish Kumar (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Dr. Manushi Gupta (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section C",
      "room": "EB1-103",
      "group": "Design Thinking with AI",
      "schedule": "- 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anant Pratap Singh (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rashmi Kushwaha (P-C2) [TB-102/112]\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section D",
      "room": "EB1-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Ankush Soni (P) [TB106]\n  - 11:00 - 11:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 2:00 - 2:50 PM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section E",
      "room": "EB2-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. H. P. Agrawal (L)\n  - 10:00 - 10:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section F",
      "room": "EB2-105",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)\n  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Megha Sahu (P-F1) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Ms. Shobha Mangal [T-F2])\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section G",
      "room": "EB2-106",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Anshu Yadav (L)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section J",
      "room": "EB2-202",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)\n  - 11:00 - 11:50 AM: Calculus and Differential Equations (AS1109) - Ms. Shobha Mangal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 2:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section I",
      "room": "EB2-204",
      "group": "Physics Group",
      "schedule": "- 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering Lab (EE1118) - Mr. Divanshu Jain (P-I2) [TB-102/108] | (10:00-10:50 AM: Calculus Tutorial AS1109 - Dr. Rabia Kamra [T-I1])\n  - 11:00 - 11:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Dr. Nitya Pawar (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Mr. Divanshu Jain (L)\n  - 2:00 - 2:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)\n  - 3:00 - 4:50 PM: Coding Hours"
    },
    {
      "section": "Section H",
      "room": "EB2-205",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Suprita Talnikar (L)\n  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]\n  - 3:00 - 4:50 PM: Coding Hours"
    }
  ],
  "Friday": [
    {
      "section": "Section A",
      "room": "EB1-101",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Amar Nath Patra (L)\n  - 2:00 - 2:50 PM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)"
    },
    {
      "section": "Section B",
      "room": "EB1-102",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Design Thinking with AI (AI0000) - Dr. Manju Rana (L)\n  - 10:00 - 10:50 AM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 2:00 - 2:50 PM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)"
    },
    {
      "section": "Section C",
      "room": "EB1-103",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 9:50 AM: Calculus and Differential Equations Tutorial (AS1109) - Dr. Anant Pratap Singh (T-C1)\n  - 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Rashmi Kushwaha (L)\n  - 11:00 - 11:50 AM: Environmental Sc. & Sustainability (ES1115) - Dr. Shahnawaz Khan (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Design Thinking with AI (AI0000) - Dr. Devisha Tiwari (L)\n  - 2:00 - 2:50 PM: Fundamentals of Prof. Communication (CC1110) - Mr. Vishwajeet Sehwag (L)\n  - 3:00 - 3:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section D",
      "room": "EB1-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Megha Sahu (L)\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Ankush Soni (L)\n  - 3:00 - 3:50 PM: Project Based Learning (PBL)"
    },
    {
      "section": "Section E",
      "room": "EB2-104",
      "group": "Design Thinking with AI",
      "schedule": "- 9:00 - 10:50 AM: Programming-1 Lab (CS1139) - Dr. Surbhi Chhabra (P) [TB106]\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Mr. Mayank Kundalwal (L)\n  - 2:00 - 2:50 PM: Calculus and Differential Equation (AS1109) - Dr. Sushant Pokhriyal (L)"
    },
    {
      "section": "Section F",
      "room": "EB2-105",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations Tutorial (AS1109) - Ms. Shobha Mangal (T-F1)\n  - 11:00 - 11:50 AM: Programming-1 (CS1139) - Dr. Amit Sinhal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Intro. to Indian Knowledge Systems (IL1107) - Mr. Aman Mishra (L)"
    },
    {
      "section": "Section G",
      "room": "EB2-106",
      "group": "Physics Group",
      "schedule": "- 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. H. P. Agrawal (P-G2) [TB-102/112] | (2:00-2:50 PM: Calculus Tutorial AS1109 - Dr. Anshu Yadav [T-G1])"
    },
    {
      "section": "Section J",
      "room": "EB2-202",
      "group": "Physics Group",
      "schedule": "- 10:00 - 10:50 AM: Fundamentals of E. & E. Engineering (EE1118) - Dr. Devika Kataria (L)\n  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Abhinav Kumar Khorwal (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 1:50 PM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)\n  - 3:00 - 4:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Devika Kataria (P-J1) [TB-102/108] | (3:00-3:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-J2])"
    },
    {
      "section": "Section I",
      "room": "EB2-204",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 10:00 - 10:50 AM: Calculus and Differential Equations (AS1109) - Dr. Rabia Kamra (L)\n  - 11:00 - 11:50 AM: Applied Physics (AS1108) - Dr. Krishna Chaitanya Solasa (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 3:00 - 4:50 PM: Programming-1 Lab (CS1139) - Dr. Amar Nath Patra (P) [TB106]"
    },
    {
      "section": "Section H",
      "room": "EB2-205",
      "group": "Physics Group",
      "schedule": "- 9:00 - 9:50 AM: Programming-1 (CS1139) - Dr. Surbhi Chhabra (L)\n  - 11:00 - 11:50 AM: Fundamentals of Prof. Communication (CC1110) - Dr. Surbhi Chhabra / Dr. Akshay (L)\n  - 11:50 AM - 1:00 PM: LUNCH\n  - 1:00 - 2:50 PM: Fundamentals of E. & E. Engineering Lab (EE1118) - Dr. Rajnish Kumar (P-H1) [TB-102/112] | (1:00-1:50 PM: Calculus Tutorial AS1109 - Dr. Suprita Talnikar [T-H2])\n  - 3:00 - 3:50 PM: Fundamentals of Prof. Communication (CC1110) - Dr. Akshay (L)\n  - 4:00 - 4:50 PM: Project Based Learning (PBL)"
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TIMETABLE_BY_DAY };
}
if (typeof window !== 'undefined') {
  window.TIMETABLE_BY_DAY = TIMETABLE_BY_DAY;
}

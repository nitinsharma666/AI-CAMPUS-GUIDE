
INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('about', 'About JK Lakshmipat University (JKLU) & Institutes', 'https://jklu.edu.in/about-us/', '### JK Lakshmipat University (JKLU) Overview
- **Establishment & Heritage:** Established in 2011 in Jaipur, Rajasthan, sponsored by the 125+ year-old industrial conglomerate JK Organisation. Named in honor of the visionary industrialist Lala Lakshmipat Singhania.
- **Accreditation & Recognition:** Recognized by the University Grants Commission (UGC) and recognized as a Scientific and Industrial Research Organization (SIRO) by the Department of Scientific and Industrial Research (DSIR), Ministry of Science & Technology, Government of India.
- **Location:** Situated near Mahindra World City / SEZ, P.O. Mahapura, Ajmer Road, Jaipur - 302026, Rajasthan, India.
- **Constituent Institutes:**
  1. **Institute of Engineering & Technology (IET):** Offers B.Tech (Computer Science & Engineering, AI & Data Science, Robotics & Automation), M.Tech, and Ph.D. programs with practice-based learning.
  2. **Institute of Management (IM):** Offers BBA, MBA, and doctoral programs focused on entrepreneurship, innovation, and digital business.
  3. **Institute of Design (ID):** Offers B.Des and M.Des across Product Design, Interaction / UX Design, and Communication Design with studio-based pedagogy.
  4. **Interdisciplinary Studies:** Computer Applications (BCA) and collaborative cross-institute minors.
- **Academic Philosophy:** Experiential learning, interdisciplinary curriculum, project-based pedagogy, strong industry tie-ups, and global academic partnerships.', 'Overview of JK Lakshmipat University, legacy of the JK Organisation, SIRO recognition, and constituent institutes.', '{"location":"Near Mahindra SEZ, P.O. Mahapura, Ajmer Road, Jaipur - 302026, Rajasthan","recognitions":["UGC Approved","SIRO Recognized by DSIR, Govt. of India"],"legacy":"Established in 2011 by the 125+ year-old JK Organisation","campus_area":"Lush green, eco-friendly campus spanning ~30 acres"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('leadership_faculty', 'University Leadership, Deans & Faculty Structure', 'https://jklu.edu.in/leadership/', '### Leadership & Academic Governance
- **Chancellor:** Shri Bharat Hari Singhania (President, JK Organisation).
- **Pro Chancellors:** Dr. R.P. Singhania and Shri H.P. Singhania.
- **Vice Chancellor:** Prof. Vijaysekhar Chellaboina (took charge in August 2025; distinguished researcher in dynamic systems and control engineering).
- **Pro Vice-Chancellor:** Asheesh Gupta.
- **Institute Leadership & Deans:**
  - **Institute of Engineering & Technology (IET):** Dr. Tapas Kumar (Dean).
  - **Institute of Management (IM):** Dr. Sheetal Mundra (Acting Head / Leadership).
  - **Institute of Design (ID):** Prof. A. Balasubramaniam (Director); Prof. Rattan Gangadhar (Dean).
  - **Dean Academic Affairs:** Dr. Umesh Gupta.
  - **Dean Research & Development (R&D):** Dr. Jyoti Prakash CR Naidu.
- **Faculty Pedagogy & Mentorship:**
  - Highly qualified faculty with doctorates and degrees from IITs, IIMs, NID, and top global institutions.
  - Student-to-faculty mentorship ratio is maintained closely (approx 1:15 in Design and core Engineering) ensuring one-on-one academic guidance.
  - Faculty participate actively in student project evaluation, research publications in indexed journals, and committee governance (Anti-Ragging, Sports Board, Library Committee).
- **Official Profiles:** Detailed faculty directory is available at https://jklu.edu.in/faculty-profiles/', 'Governing leadership, Vice Chancellor, Deans, and academic mentorship structure at JKLU.', '{"vice_chancellor":"Prof. Vijaysekhar Chellaboina","chancellor":"Shri Bharat Hari Singhania","pro_vice_chancellor":"Asheesh Gupta","faculty_ratio":"1:15 personalized student mentorship ratio in design and engineering"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('facilities_hostels', 'Campus Facilities, Hostels, Mess & Residential Amenities', 'https://jklu.edu.in/campus-facilities/', '### Hostels & Residential Living
- **Hostel Buildings:** Separate residential blocks for boys and girls inside the secure gated campus.
- **Room Configurations:** Options of Air-Conditioned (AC) and Air-Cooled rooms, available on double or triple occupancy. Fully furnished with study tables, chairs, wardrobes, and beds.
- **Mandatory Stay for Freshers:** Newly admitted students are generally required to reside on campus during the induction and orientation (Aarambh) period to foster peer bonding.
- **Hostel Amenities:**
  - High-speed campus-wide Wi-Fi connectivity.
  - Dedicated study rooms and common activity lounges with television and indoor recreation.
  - On-campus laundry services and housekeeping.
  - 24/7 security personnel, CCTV coverage across corridors and entry gates, and biometric/warden attendance check-in.
  - Chief Warden and Assistant Wardens have resident offices on campus for student support and maintenance requests.

### Dining & Food Facilities
- **Central Mess / Dining Hall:** Serves 4 scheduled meals every day:
  1. Breakfast (healthy options, milk, tea, Indian breakfast staples)
  2. Lunch (dal, vegetables, roti, rice, curd/salad)
  3. Evening Snacks (tea/coffee with light snacks)
  4. Dinner (complete nutritional meal, dessert/sweet on special days)
- **Mess Committee:** A student-faculty mess committee regularly reviews menu cycles, hygiene, and raw material quality.
- **Night Canteen & Cafeteria:** On-campus eateries and cafeterias provide sandwiches, rolls, beverages, noodles, and quick bites during late-night study and project work.', 'Residential hostels, dining halls, night canteen, labs, and amenities at JKLU campus.', '{"hostel_types":["Air-Cooled Rooms","Air-Conditioned (AC) Rooms"],"sharing":["Double Sharing","Triple Sharing"],"dining":"Central Dining Hall serving 4 meals daily (Breakfast, Lunch, Evening Snacks with Tea, Dinner)","amenities":["Wi-Fi across campus","Biometric / Warden Security","Laundry Services","Power Backup"]}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('lrc_library', 'Learning Resource Centre (LRC Library) & Digital Resources', 'https://jklu.edu.in/learning-resource-centre/', '### Learning Resource Centre (LRC)
- **Central Location:** Located within the central academic complex, acting as the university''s knowledge nerve center.
- **Zoned Learning Spaces:**
  - **Quiet Study & Reading Hall:** Silent zone dedicated to individual deep focus and revision.
  - **Collaborative Workspaces:** Group discussion rooms with LED screens and projection equipment for team assignments.
  - **Digital Lab & Research Section:** High-speed internet workstations for accessing e-journals and databases.
- **Book Collections & Specialized Archives:**
  - Extensive collection of textbooks, reference works, monographs, and research dissertations across Engineering, Management, Computer Science, and Design.
  - **MP Ranjan Design Resource Centre:** A prestigious special collection housing over 1,200 specialized design and thinking books from the personal library of the renowned design educator Prof. MP Ranjan.
- **Digital Library & E-Databases:**
  - Subscribed access to IEEE Xplore Digital Library, DELNET, National Digital Library of India (NDLI), and J-Gate.
  - Web OPAC (Online Public Access Catalogue) available across the campus network for real-time book search and reservation.
- **Circulation & Borrowing Rules:**
  - All book issues and returns are conducted using the official **JKLU Student ID Card**.
  - RFID-enabled security and automated tracking for seamless book issuing.', 'LRC library facilities, book borrowing policies, digital databases, and MP Ranjan Design Centre.', '{"card_required":"JKLU Student ID Card","special_collection":"MP Ranjan Design Resource Centre (1,200+ design volumes)","e_resources":["IEEE Xplore","DELNET","NDLI","J-Gate","OPAC Online Catalog"],"zones":["Quiet Reading Zone","Collaborative Discussion Zone","Digital Research Terminals"]}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('student_life_clubs', 'Student Clubs, Societies & Department of Student Affairs', 'https://jklu.edu.in/student-clubs/', '### Student Clubs & Societies (approx. 14 Active Clubs)
- **Technical & Innovation Clubs:**
  - **Coding Club:** Organizes hackathons, coding sprints, algorithmic workshops, and open-source contributions.
  - **Robotics Club:** Hands-on hardware prototyping, autonomous bots, sensor integrations, and national robotics contests.
  - **Competitive Programming Club:** Focuses on Data Structures & Algorithms (DSA), Codeforces/LeetCode contests.
  - **Astronomy Club:** Sky-watching sessions, telescope sessions, astrophysics workshops.
  - **Design Club:** Graphic design, UI/UX bootcamps, portfolio reviews, and creative jams.
  - **Media Club:** Photography, videography, campus journalism, and documenting university events.
- **Cultural & Performing Arts Clubs:**
  - **Music Club (Anunaad):** Band jams, vocal training, acoustic nights, instrumental performances.
  - **Drama Club (NAKAB):** Nukkad Natak (street plays), stage dramas, scriptwriting, and national theatre fests.
  - **Dance Club:** Western and classical choreography, Bollywood Day, and Dandiya Night.
  - **Art Club:** Canvas painting, mural creation, installations, and creative art workshops.
- **Literary, Business & Social Impact Clubs:**
  - **Literary Club:** Parliamentary debates, Model United Nations (MUN), creative writing, slam poetry.
  - **Community & Development Club (CDC):** Social outreach, teaching underprivileged children, environmental drives, blood donation camps.
  - **Business & Finance Club (Finanza):** Stock market simulations, case study competitions, startup pitch sessions.
- **Student Council:** The central elected student governing body operating under the Dean / Department of Student Affairs, managing club budgets and leading university fests.', 'Active student clubs, technical societies, performing arts, and Student Council at JKLU.', '{"total_clubs":"Approximately 14 active student-run clubs","annual_events":"Over 40 student-driven cultural, technical, and sports events per year","governance":"Department of Student Affairs in coordination with elected Student Council"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('festivals_events', 'Annual Festivals: Sabrang, Spardha, Aarambh & Campus Celebrations', 'https://jklu.edu.in/festivals-and-events/', '### Flagship University Festivals & Events
- **Sabrang (Annual National Cultural Fest):**
  - The biggest cultural festival of JKLU, attracting participants from dozens of colleges and universities across India.
  - Highlights include Battle of the Bands, celebrity artist pro-nights, fashion shows, street play (Nukkad Natak), dance face-offs, and literary competitions.
- **Spardha (Annual National Sports Fest):**
  - A premier 2-to-3 day inter-university sports tournament featuring intense competitions in Cricket, Football, Basketball, Volleyball, Lawn Tennis, Table Tennis, Badminton, Chess, and Athletics.
- **Aarambh (Freshers Induction Program):**
  - The comprehensive multi-day orientation program welcoming incoming freshers to JKLU. Features icebreaker sessions, campus treasure hunts, workshops, faculty interactions, and introduction to student clubs.
- **Parichay:** The official, fun-filled Freshers'' Welcome party organized by seniors, featuring talent showcases and Mr. & Ms. Fresher titles.
- **Aarohan:** Annual Leadership and Entrepreneurship Summit bringing startup founders, venture capitalists, and industry leaders to inspire student innovators.
- **Other Signature Campus Events:**
  - **Hack JKLU:** 24-36 hour flagship student hackathon.
  - **Jaipur Design Week & Design Guru Day:** Hosted by the Institute of Design featuring leading Indian and global designers.
  - **Sangam & Laureate Awards:** Celebrating annual student achievements, academic toppers, and club leadership.', 'Flagship annual festivals, national cultural fest Sabrang, sports fest Spardha, and freshers orientation Aarambh.', '{"flagship_cultural":"Sabrang (Annual National Cultural Festival)","flagship_sports":"Spardha (Annual National Inter-College Sports Fest)","freshers_orientation":"Aarambh (Induction Program for Incoming Students)","freshers_welcome":"Parichay (Official Freshers Welcome Night)","leadership_summit":"Aarohan (Leadership & Entrepreneurship Summit)"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('health_safety', 'Medical Center, Health Services, Ambulance & Campus Safety', 'https://jklu.edu.in/health-wellness/', '### Medical Services & Health Care
- **On-Campus Medical Centre / Infirmary:**
  - Staffed health room equipped with medical observation beds, basic medical supplies, first-aid kits, and vital sign monitors.
  - A qualified healthcare professional / nurse is stationed on campus 24/7 to attend to student illnesses, minor injuries, or sudden sickness.
  - Visiting medical doctors visit the health centre on designated days for student consultations and prescriptions.
- **24/7 Emergency Ambulance:**
  - A dedicated ambulance is stationed on the university campus round-the-clock for immediate transportation to nearby hospitals in Jaipur (including hospitals along Ajmer Road and near Mahindra SEZ) during emergencies.
- **Campus Safety & Security:**
  - Fully enclosed, gated campus with security checkpoints at all entry and exit gates.
  - Strict visitor logbook and gate pass procedures for students leaving campus.
  - Comprehensive CCTV surveillance covering campus pathways, academic complexes, and hostel gates.', 'Medical centre on campus, 24/7 nursing care, doctor visits, emergency ambulance, and campus security.', '{"ambulance":"24x7 Ambulance stationed on campus for emergencies","infirmary":"On-campus Health Centre / Medical Room with first aid and observation beds","staff":"Qualified nurse available 24/7 and visiting doctor on scheduled days","security":"24/7 guarded security gates, CCTV cameras, and warden coverage"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('contacts_official', 'Official University Contacts, Admissions, Registrar & Campus Address', 'https://jklu.edu.in/contact-us/', '### Verified Official JKLU Contacts & Addresses
- **General Campus Address:**
  JK Lakshmipat University,
  Near Mahindra SEZ, P.O. Mahapura,
  Ajmer Road, Jaipur - 302026, Rajasthan, India.
- **Admissions Office:**
  - Phone: **+91 830 222 3344**
  - Email: **admissions@jklu.edu.in**
  - Inquiries: Undergraduate (B.Tech, BBA, B.Des, BCA) & Postgraduate admissions.
- **Registrar Office:**
  - Phone: **+91 141 7107500**
  - Email: **registrar@jklu.edu.in**
  - For academic verification, university records, and formal administrative queries.
- **Placement & Industry Engagement Office:**
  - Phone: **+91 97604 04458**
  - Email: **placement@jklu.edu.in**
- **Human Resources Office:**
  - Email: **hr@jklu.edu.in**
- **Media & Communications:**
  - Phone: **+91 999 931 0283**
  - Email: **gokul.bhagabati@jklu.edu.in**
- **University Shuttle Bus / Transport:**
  - Scheduled shuttle buses operate between the JKLU campus and major pickup/drop nodes across Jaipur city for commuting students and day scholars.', 'Verified contact phone numbers, email addresses, office locations, and transport details for JKLU.', '{"admissions_phone":"+91 830 222 3344","admissions_email":"admissions@jklu.edu.in","registrar_phone":"+91 141 7107500","registrar_email":"registrar@jklu.edu.in","placement_phone":"+91 97604 04458","placement_email":"placement@jklu.edu.in","hr_email":"hr@jklu.edu.in"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('academics_freshers', 'Academic Calendars, ERP Portal, Attendance Rules & Fresher Guidelines', 'https://jklu.edu.in/academic-calendars/', '### Academic Schedules & Student Support
- **Academic Calendars:**
  - The academic year is organized into two primary semesters:
    1. **Odd Semester:** Usually runs from August through December (classes commence post-Aarambh, mid-terms in October, end-terms in December).
    2. **Even Semester:** Usually runs from January through May (mid-terms in March, end-terms in May).
  - Official approved calendar PDFs for each academic year are published on https://jklu.edu.in/academic-calendars/
- **JKLU ERP Portal:**
  - Central online system where every student logs in with their university credentials.
  - Used for daily subject attendance monitoring, course registration, exam hall tickets, semester grade cards, and fee receipts.
- **Attendance Policy:**
  - JKLU strictly enforces a **minimum 75% attendance** requirement in each registered course to be eligible to sit for the semester End-Term Examinations.
- **Examination System:**
  - Continuous evaluation consisting of quizzes, lab assignments, project demonstrations, Mid-Term Examinations, and comprehensive End-Term Examinations overseen by the Examination Cell.
- **Anti-Ragging & Student Grievances:**
  - Strict zero-tolerance Anti-Ragging policy adhering to UGC guidelines. Anti-Ragging Committee and Squad patrol campus hostels and academic blocks.', 'Academic calendars, ERP portal, attendance 75% requirement, examination windows, and student support.', '{"erp_portal":"JKLU Student ERP Portal for attendance, timetables, and grade sheets","attendance_rule":"Minimum 75% attendance mandatory across courses to appear for semester end-term exams","academic_sessions":"Odd Semester (August - December) and Even Semester (January - May)","orientation":"Aarambh Fresher Induction"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Prof. Vijaysekhar Chellaboina - Vice Chancellor & Senior Professor (JK Lakshmipat University (Leadership & Engineering))', 'https://jklu.edu.in/about-us/leadership-insights', '### Prof. Vijaysekhar Chellaboina - Vice Chancellor & Senior Professor
**Institute:** JK Lakshmipat University (Leadership & Engineering)
**Official Profile:** https://jklu.edu.in/about-us/leadership-insights
**Official Email:** vc@jklu.edu.in
**Photograph:** https://jklu.edu.in/uploads/images/JKLU-VC.webp

#### Biography
Prof. Vijaysekhar Chellaboina is the Vice Chancellor of JK Lakshmipat University (JKLU), Jaipur. He is an internationally renowned scholar and researcher in systems science, control theory, non-linear dynamics, and engineering education. Before taking over as Vice Chancellor at JKLU, he held leadership roles at prestigious institutions globally and in India, driving curriculum innovation, research excellence, and multidisciplinary education.

#### Education & Academic Background
Ph.D. in Aerospace Engineering & Control Systems (Georgia Institute of Technology, USA)
M.S. in Mechanical Engineering
B.Tech in Mechanical Engineering

#### Research Areas & Interests
Control Systems, Non-linear Dynamical Systems, Aerospace Engineering, Multi-agent Systems, Higher Education Innovation and Outcome-Based Learning.

#### Courses & Teaching
Systems & Control Theory, Advanced Mathematics, Engineering Dynamics.

#### Professional Experience & Industry Engagement
Over 25 years of global academic, administrative, and research leadership across premier universities in the United States and India.

#### Key Publications & Scholarly Works
Over 150 peer-reviewed journal and conference publications, authored multiple landmark books on dynamical systems and control theory.', 'Prof. Vijaysekhar Chellaboina is Vice Chancellor & Senior Professor at JK Lakshmipat University (Leadership & Engineering), JKLU Jaipur. Prof. Vijaysekhar Chellaboina is the Vice Chancellor of JK Lakshmipat University (JKLU), Jaipur. He is an internationally renowned scholar and researcher in sys...', '{"name":"Prof. Vijaysekhar Chellaboina","designation":"Vice Chancellor & Senior Professor","institute":"JK Lakshmipat University (Leadership & Engineering)","email":"vc@jklu.edu.in","image":"https://jklu.edu.in/uploads/images/JKLU-VC.webp","profile_url":"https://jklu.edu.in/about-us/leadership-insights","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Shri Bharat Hari Singhania - Chancellor (JK Lakshmipat University)', 'https://jklu.edu.in/about-us/leadership-governance', '### Shri Bharat Hari Singhania - Chancellor
**Institute:** JK Lakshmipat University
**Official Profile:** https://jklu.edu.in/about-us/leadership-governance
**Official Email:** chancellor@jklu.edu.in
**Photograph:** https://jklu.edu.in/uploads/images/chancellor-new.webp

#### Biography
Shri Bharat Hari Singhania is the Chancellor of JK Lakshmipat University and President of the renowned JK Organisation, one of India’s foremost industrial conglomerates. With his visionary leadership, he has steered JKLU into a modern, forward-thinking university focused on experiential learning, interdisciplinary collaboration, and moral integrity.

#### Education & Academic Background
Distinguished industrialist and alumnus of premier educational institutions.

#### Research Areas & Interests
Industrial Strategy, Corporate Governance, Philanthropy and Higher Education Ecosystems.

#### Courses & Teaching
Institutional Vision & Industry-Academia Synergy.

#### Professional Experience & Industry Engagement
More than 5 decades of industrial and philanthropic leadership heading JK Organisation, JK Tyre, and associated enterprises.

#### Key Publications & Scholarly Works
Keynote addresses and visionary policy papers on Indian higher education and industrial development.', 'Shri Bharat Hari Singhania is Chancellor at JK Lakshmipat University, JKLU Jaipur. Shri Bharat Hari Singhania is the Chancellor of JK Lakshmipat University and President of the renowned JK Organisation, one of India’s foremost industrial congl...', '{"name":"Shri Bharat Hari Singhania","designation":"Chancellor","institute":"JK Lakshmipat University","email":"chancellor@jklu.edu.in","image":"https://jklu.edu.in/uploads/images/chancellor-new.webp","profile_url":"https://jklu.edu.in/about-us/leadership-governance","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Alka Mahajan - Pro Vice Chancellor (JK Lakshmipat University (Leadership & Engineering))', 'https://jklu.edu.in/faculty/dr-alka-mahajan', '### Dr. Alka Mahajan - Pro Vice Chancellor
**Institute:** JK Lakshmipat University (Leadership & Engineering)
**Official Profile:** https://jklu.edu.in/faculty/dr-alka-mahajan
**Official Email:** provc@jklu.edu.in
**Photograph:** https://jklu.edu.in/uploads/images/pro-vc.webp

#### Biography
Dr. Alka Mahajan is the Pro Vice Chancellor of JK Lakshmipat University. An eminent academician with extensive experience in leading engineering and technological institutions, she has made substantial contributions to curriculum modernization, academic administration, and accreditation systems.

#### Education & Academic Background
Ph.D. in Electronics Engineering
M.Tech & B.Tech in Electronics and Communication Engineering

#### Research Areas & Interests
Signal Processing, Embedded Systems, Outcome-Based Education, Institutional Accreditation.

#### Courses & Teaching
Digital Signal Processing, Microprocessors, Engineering Ethics.

#### Professional Experience & Industry Engagement
Over 30 years of teaching, research, and senior administrative leadership in premier universities.

#### Key Publications & Scholarly Works
Numerous publications in national and international journals and IEEE conferences.', 'Dr. Alka Mahajan is Pro Vice Chancellor at JK Lakshmipat University (Leadership & Engineering), JKLU Jaipur. Dr. Alka Mahajan is the Pro Vice Chancellor of JK Lakshmipat University. An eminent academician with extensive experience in leading engineering and technologic...', '{"name":"Dr. Alka Mahajan","designation":"Pro Vice Chancellor","institute":"JK Lakshmipat University (Leadership & Engineering)","email":"provc@jklu.edu.in","image":"https://jklu.edu.in/uploads/images/pro-vc.webp","profile_url":"https://jklu.edu.in/faculty/dr-alka-mahajan","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'A Balasubramaniam - Director (Institute of Design)', 'https://jklu.edu.in/faculty/a-balasubramaniam', '### A Balasubramaniam - Director
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/a-balasubramaniam
**Photograph:** https://jklu.edu.in/uploads/faculty_images/balasubramaniam.webp

#### Biography
He is the founding Director of the Institute of Design at JKLU. He is also the President of ADI (Association of Designers of India) for the term 2022-24.

He was the Dean of IILM School of Design in Gurgaon from 2007 to 2010 and has also been a member of the Academic Board for several design institutes, including SPA, New Delhi and Nirma University.  He is a regular jury member at NID, NIFT and other places. Bala has been a Design Consultant to Oxfam, where he helped Indian artisans develop products for the European market. He was instrumental in setting up the Prototype Initiative for Design Excellence (PRIDE), the design division at NSIC for the Government of India Initiative. He holds the unique experience of creating one of the first programmes in Design based on digital delivery.

He has designed market-leading products as diverse as tractors and torches for Eveready, Eicher, Usha, Hero Motors, Bajaj, NIF and UNDP. He writes on the subject of Design in leading magazines and newspapers and on his blog.

Read More

#### Education & Academic Background
National Institute of Design (1977-1985)
5-1/2 Year Professional Education Programme, Industrial Design- Product Design

St. John''s Higher Secondary School (1971 – 1977)
Higher Secondary, Maths, Physics, Chemistry', 'A Balasubramaniam is Director at Institute of Design, JKLU Jaipur. He is the founding Director of the Institute of Design at JKLU. He is also the President of ADI (Association of Designers of India) for the term 2022-24.

He wa...', '{"name":"A Balasubramaniam","designation":"Director","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/balasubramaniam.webp","profile_url":"https://jklu.edu.in/faculty/a-balasubramaniam","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Rattan Gangadhar - Dean (Institute of Design)', 'https://jklu.edu.in/faculty/rattan-gangadhar', '### Rattan Gangadhar - Dean
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/rattan-gangadhar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/rattan-nagapattinam.webp

#### Biography
Rattan Gangadhar joined the Institute of Design, JKLU in December 2025. Prior to this, he served as the Dean of DJ Academy of Design, Coimbatore.

With extensive experience in design education, Prof. Gangadhar has held academic and leadership roles at RV University, Anant National University, and DSK International School of Design.

His industry experience spans leading organisations, including a key role in establishing the design studio at the General Motors Technical Centre – India. He has also worked as an Application Artist for 3ds Max at Autodesk India Ltd. and as a Technical Specialist for Industrial Design, Film, and Video at Tata Elxsi. Earlier in his career, he was part of the motorcycle division at Escorts Ltd., where he contributed to the design of the iconic Yamaha RX-Z.

#### Education & Academic Background
Industrial Design Centre, Indian Institute of Technology Bombay
1994 – MDes

K J Somaiya College of Engineering, University of Bombay
1990 – Bdes', 'Rattan Gangadhar is Dean at Institute of Design, JKLU Jaipur. Rattan Gangadhar joined the Institute of Design, JKLU in December 2025. Prior to this, he served as the Dean of DJ Academy of Design, Coimbatore.

With extensiv...', '{"name":"Rattan Gangadhar","designation":"Dean","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/rattan-nagapattinam.webp","profile_url":"https://jklu.edu.in/faculty/rattan-gangadhar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Tapas Kumar - Dean (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/tapas-kumar', '### Dr. Tapas Kumar - Dean
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/tapas-kumar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/tapas.webp

#### Biography
Professor Tapas Kumar is a distinguished academic leader, accomplished researcher, and visionary administrator with over 28 years of experience across higher education, research, innovation ecosystems, and industry engagement. At JK Lakshmipat University (JKLU), his leadership focuses on advancing Outcome-Based Education (OBE), strengthening research capabilities, fostering entrepreneurship, and deepening industry and international collaborations.

Throughout his career, he has spearheaded high-impact initiatives in curriculum transformation, admissions growth, and institutional quality frameworks, successfully navigating accreditations such as NBA, NAAC, and NIRF. He is known for blending strong theoretical foundations with practical, industry-oriented learning, consistently promoting innovation and student-centric pedagogy.

#### Education & Academic Background
California Public University, USA
Postdoctoral Research Fellowship, 2025

Birla Institute of Technology (BIT), Mesra, Ranchi
Ph.D. in Engineering

Shri Venkateshwara University, Uttar Pradesh
MTech. in Computer Science & Engineering

Guru Jambheshwar University of Science & Technology, Hisar, Haryana
M.S. in Computer Science

Amravati University, Maharashtra
Bachelor of Engineering (B.E.)', 'Dr. Tapas Kumar is Dean at Institute of Engineering & Technology, JKLU Jaipur. Professor Tapas Kumar is a distinguished academic leader, accomplished researcher, and visionary administrator with over 28 years of experience across higher ed...', '{"name":"Dr. Tapas Kumar","designation":"Dean","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/tapas.webp","profile_url":"https://jklu.edu.in/faculty/tapas-kumar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Sheetal Mundra - Acting Head (Institute of Management)', 'https://jklu.edu.in/faculty/sheetal-mundra', '### Dr. Sheetal Mundra - Acting Head
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/sheetal-mundra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/dr-sheetal-mundra.webp

#### Biography
Dr. Sheetal Mundra is an economist and enthusiastic entrepreneurship educator with the aim to equip the new generations with economic life skills and providing them a platform to explore and develop their entrepreneurial skill.

She is a post-graduate and doctorate in economics (MDS University, Rajasthan) having 18 years of post-doctorate experience in teaching, training, and research. Prior to JKLU, she served Northcap University, Gurgaon. Being a merit holder, she is ‘Advance Data Analytics’ from IIM Kozhikode; FDP from IIM, Ahmedabad, certified in ''Digital Marketing and Analytics'' from ISB; and ''Certified in Entrepreneurship Education’ by Wadhwani Foundation.

She has won Best Research Paper awards. Published more than two dozen research articles in International and National Journals and presented papers in international and national conferences organized by leading reputed Institutes (IIMA, IIML, MDI, IITR, FORE, NTU Singapore, Abu Dhabi University UAE, Symbiosis, etc.). Authored one textbook and edited one book. She has participated and organized various FDP''s, MDP’s, Seminars, Workshops, Entrepreneurship Colloquium, and Entrepreneurship Seminars on various themes. She is associated with start-up initiatives and actively collaborates and network with various institutions to build the entrepreneurship ecosystem at university. She has mentored 80+ students’ start-ups.

She was a member of the Research Team of ‘The UK-India SME Knowledge Initiative’, sponsored by the British Council under the UKIERI. She was a core member for Setting up E-Cells in Educational Institutions (A project from RICCO) and was also a core member of the AIC- JKLU project. She is an innovation Ambassador of IIC of MHRD, GOI at JKLU, a member of the AIC – JKLU, NEN, IEA, and ISTD.

She was awarded the ''Women Achievers Award 2020'' in the category of BEST PRACTICES IN EDUCATION.

Read More

#### Education & Academic Background
MDS University, Ajmer, 2005
PhD

Focus: “Women Development: Economic Status of Women and Caste”

MDS University, Ajmer, 1997
M.A.

Major: Economics

MDS University, Ajmer, 1995
B.A.

Major: Economics, Political Science and English Literature', 'Dr. Sheetal Mundra is Acting Head at Institute of Management, JKLU Jaipur. Dr. Sheetal Mundra is an economist and enthusiastic entrepreneurship educator with the aim to equip the new generations with economic life skills and providing ...', '{"name":"Dr. Sheetal Mundra","designation":"Acting Head","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/dr-sheetal-mundra.webp","profile_url":"https://jklu.edu.in/faculty/sheetal-mundra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Jyoti Prakash CR Naidu - Dean of Research and Development (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/jyoti-prakash-cr-naidu', '### Dr. Jyoti Prakash CR Naidu - Dean of Research and Development
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/jyoti-prakash-cr-naidu
**Photograph:** https://jklu.edu.in/uploads/faculty_images/jyoti-prakash-naidu.webp

#### Biography
Prof. Jyoti Prakash Naidu is Dean (R&D) at JK Lakshmipat University. Having worked in both industrial R&D and academia for more than three decades with international expertise and passion that converges with an endeavour to re-imagine education, he holds vast experience in Learner-Centric and PBL (Project Based Learning) pedagogy.

He has been affiliated with leading institutions, laboratories, and industry as well as start-ups and SMEs in the UK (University College, London; University of Derby); USA (MIT-Spin-off Companies at Boston; University of Phoenix, Arizona); Canada (University of Toronto and Spin-offs, Meritus University, Carleton University), and India (Centre for Artificial Intelligence & Robotics:

CAIR-DRDO under late Dr. APJ Abdul Kalam;  Institute for Robotics and Intelligent Systems: IRIS, HMT, VTU, MSRUAS, Presidency) in different capacities ranging from R&D Engineer to HOD, Director, Dean and Advisor.

He has been conferred with several awards and honours including the Canadian Commonwealth Scholarship & Fellowship (1992-96), Defence Technology Spin-off Award received from the Hon&rsquo;ble Prime Minister of India as Project Director of IRIS (2005); National Design Awards (Senior-2003, Student-1979) from National Design and Research Forum, Institution of Engineers, India; and Canadian Star of Global Health Award (2013) from Grand Challenges, Canada funded by the Government of Canada for Bold Ideas.

He is the originator of the field of Design for Automation as an extension of the Axiomatic Design Theory established at MIT. His research interests include Design Theory and Methodology with applications for Design of Intelligent Systems, Design for Patentability and Sustainability in the fields of medical devices, biotechnology, advanced manufacturing, mechatronics, robotics, automation, virtual reality, business methods and other areas overlapping with multi-disciplinary aspects of humanities and social sciences.

He has an extensive hands-on design, development, and product realisation experience ranging from manufacturing systems for specialised aerospace components to biomedical devices with several patents issued or under process; one of his major achievements being development of pioneering DNA Arraying System for biomedical applications culminating in sale of technology to industry for considerable fees and royalty. He is a licensed member of the Association of Professional Engineers of Ontario, Canada.

Read more

#### Education & Academic Background
University of Toronto, 1997
Ph.D.

 Indian Institute of Technology, Madras, 1987
MTech

Engineering (Design and Advanced Manufacturing specialization)

 Bangalore University, 1984
Post Graduate Diploma, Business Administration', 'Dr. Jyoti Prakash CR Naidu is Dean of Research and Development at Institute of Engineering & Technology, JKLU Jaipur. Prof. Jyoti Prakash Naidu is Dean (R&D) at JK Lakshmipat University. Having worked in both industrial R&D and academia for more than three decades with internat...', '{"name":"Dr. Jyoti Prakash CR Naidu","designation":"Dean of Research and Development","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/jyoti-prakash-naidu.webp","profile_url":"https://jklu.edu.in/faculty/jyoti-prakash-cr-naidu","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Umesh Gupta - Professor and Dean of Academic Affairs (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/umesh-gupta', '### Dr. Umesh Gupta - Professor and Dean of Academic Affairs
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/umesh-gupta
**Photograph:** https://jklu.edu.in/uploads/faculty_images/umesh-gupta.webp

#### Biography
Professor (Dr.) Umesh Gupta has 25 years of experience in teaching and research. He is working as Dean of Academic Affairs and Professor in Mathematics at JK Lakshmipat University, Jaipur. His areas of expertise are Statistical Data Analysis and Optimization Techniques. He had also worked as a Visiting Professor at St. Cloud State University, USA. He is a member of the American Mathematical Society, Indian Mathematical Society, Soft Computing Research Society, ISTD Jaipur, Vigyan Bharti Rajasthan, Operational Research Society of India, and the Rajasthan Academy of Physical Sciences. Umesh Gupta is a senior member of IACSIT, Singapore. He has a number of research publications in various International & National Journals & Conference Proceedings to his credit. Umesh Gupta has written the textbooks of Engineering Mathematics and Research Methods in Management. Umesh Gupta was the founder and president of the Institution&rsquo;s Innovation Council of MHRD, Govt. of India at JKLU, and also the core team member of the Atal Incubation Center &ndash; JKLU. His research interest includes Statistical Data Analysis, Optimization Techniques, and Fluid Mechanics.

#### Education & Academic Background
University of Rajasthan, Jaipur, 2009
Ph.D

Topic: Studies in Problems of Steady and Unsteady Flows of Viscous Fluid

University of Rajasthan, Jaipur, 2002
MPhil

Major: Mathematics

University of Rajasthan, Jaipur, 2000
MSc

Major: Mathematics

University of Rajasthan, 1998
BSc

Subjects: Physics, Chemistry, and Mathematics', 'Dr. Umesh Gupta is Professor and Dean of Academic Affairs at Institute of Engineering & Technology, JKLU Jaipur. Professor (Dr.) Umesh Gupta has 25 years of experience in teaching and research. He is working as Dean of Academic Affairs and Professor in Mathematics at JK La...', '{"name":"Dr. Umesh Gupta","designation":"Professor and Dean of Academic Affairs","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/umesh-gupta.webp","profile_url":"https://jklu.edu.in/faculty/umesh-gupta","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Sonali Vyas - Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/sonali-vyas', '### Dr. Sonali Vyas - Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/sonali-vyas
**Photograph:** https://jklu.edu.in/uploads/faculty_images/sonali.webp

#### Biography
With 15+ years of teaching and research experience in Computer Science & Engineering, Professor Sonali Vyas specializes in AI, Data Science, and Smart Technologies, focusing on impactful research and real-world innovation. She holds a PhD in Computer Science, along with an M.Tech in Data Science from BITS Pilani. Her work spans Healthcare Informatics, Data Science, and Computational Intelligence. She has authored and edited 12+ internationally published books (including Elsevier, Springer and CRC Press), with 140+ publications and 8 patents in smart and sustainable technologies. She actively contributes as a keynote speaker, IEEE/AICTE-ISTE resource person, mentor, and research collaborator in AI, healthcare, IoT, and emerging technologies. Recognised with multiple awards, including Women in Research (2025) and Research Excellence (2023). She is a Senior Member of IEEE and affiliated with ACM, CSI, IFERP, IAENG, and ISOC, committed to advancing AI-driven solutions for a sustainable digital future.

#### Education & Academic Background
Jaipur National University, Jaipur
PhD, 2016

Focus: Analysis and Design of Virtualization Technique for Distributed Database using XML Schema.

BITS Pilani
MTech, 2024

Major: Data Science

Mody University Laxmangargh
MCA, 2010

Major: Computer Science

MDS University Ajmer
BCA, 2007

Major: Computer Science', 'Dr. Sonali Vyas is Professor at Institute of Engineering & Technology, JKLU Jaipur. With 15+ years of teaching and research experience in Computer Science & Engineering, Professor Sonali Vyas specializes in AI, Data Science, and Smart Technolog...', '{"name":"Dr. Sonali Vyas","designation":"Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/sonali.webp","profile_url":"https://jklu.edu.in/faculty/sonali-vyas","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Amit Kumar Sinhal - Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/amit-kumar-sinhal', '### Dr. Amit Kumar Sinhal - Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/amit-kumar-sinhal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/amit-kumar-sinhal.webp

#### Biography
Dr. Amit Kumar Sinhal is currently working as a Professor and coordinator of the Department of Computer Science and Engineering at JK Lakshmipat University (JKLU). He has over 27 years of extensive experience in software development, project management, research, and academia.  He served as visiting Professor at Sardar Vallabhbhai National Institute of Technology (SVNIT). Dr. Sinhal holds a PhD and M.Tech in Computer Science and Engineering from Rajiv Gandhi Technical University and completed his Postdoctoral research at the University of Louisiana at Lafayette. Additionally, he is a Certified Master Trainer in High-Performance Computing (HPC) by AICTE-CDAC and hold professional certifications in Computer Science Education from IIIT Delhi and Project-Based Learning from Olin College of Engineering, USA.

#### Education & Academic Background
University of Louisiana at Lafayette, USA, 2023
PostDoc, Computer Science and Engineering

Rajeev Gandhi Technical University, Bhopal, 2016
PhD, Computer Science and Engineering

Rajeev Gandhi Technical University, Bhopal, 2005
MTech, Computer Science and Engineering

SVNIT, Surat, 1996
B.E., Computer Engineering', 'Dr. Amit Kumar Sinhal is Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Amit Kumar Sinhal is currently working as a Professor and coordinator of the Department of Computer Science and Engineering at JK Lakshmipat University (JKL...', '{"name":"Dr. Amit Kumar Sinhal","designation":"Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/amit-kumar-sinhal.webp","profile_url":"https://jklu.edu.in/faculty/amit-kumar-sinhal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Devika Kataria - Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/devika-kataria', '### Dr. Devika Kataria - Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/devika-kataria
**Photograph:** https://jklu.edu.in/uploads/faculty_images/devika-kataria.webp

#### Biography
Dr. Devika Kataria earned her Ph.D. in Microelectronics and VLSI from IIT Kanpur. She holds a B.E. and M.Tech. in Electronics and Digital Communication from MANIT, Bhopal. With nine years of experience in the optical fiber industry, she played a pivotal role in establishing an optical fiber manufacturing plant, leading it to achieve ISO certification.

In academia, Dr. Kataria was honored as the Best Tutor at IIT Kanpur in 2013 for Fundamentals for Electronics and received good feedback consistently for the course. She is deeply committed to mentoring students on projects and internships in Cyber-Physical Systems and Cybersecurity. Her guidance has also extended to fostering innovation in sustainable development and the circular economy, where her teams have secured international incubation grants through the Circular Cities Enterprise Program.

#### Education & Academic Background
Indian Institute of Technology, Kanpur, 2017
PhD

Focus: Flexible Electronics.

 MANIT Bhopal, 2006
M.Tech

Major: Digital Communication

 MANIT Bhopal, 1991
B.Tech

Major: Electronics Engineering', 'Dr. Devika Kataria is Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Devika Kataria earned her Ph.D. in Microelectronics and VLSI from IIT Kanpur. She holds a B.E. and M.Tech. in Electronics and Digital Communication from MAN...', '{"name":"Dr. Devika Kataria","designation":"Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/devika-kataria.webp","profile_url":"https://jklu.edu.in/faculty/devika-kataria","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Lokanath Mishra - Professor (Institute of Management)', 'https://jklu.edu.in/faculty/lokanath-mishra', '### Dr. Lokanath Mishra - Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/lokanath-mishra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/loknath-mishra.webp

#### Biography
Dr. Lokanath Mishra is an avid learner and passionate teacher. He is dedicated to inspiring his students to discover their purpose and true potential. Lokanath Mishra has the opportunity to impact the lives of students and takes this role seriously.

He has over 18 years of academic experience of teaching postgraduate and Graduate students in Accounting, Financial management, Derivative, Security Analysis and Portfolio Management, Forex Management and Business Law. ​ He is certified data analytics from IIM(K), Certified Biz Lab trainer from AIMA and on FICO Module from SAP.

He is a Ph.D. from Central University of Tripura in corporate disclosure and reporting practices of Indian Companies. His Research Interest Includes the area of Corporate Reporting Practices, Fintech application, Behavioral Finance, Corporate Governance, Corporate Social Responsibility and sustainability issues. He has presented and published research papers in national and international journals of repute of Scopus indexed J​journal with ABDC&rsquo;s &lsquo;B&rsquo; Category, to name a few &ldquo;Journal of Public Affairs&rdquo; of Wiley Publication, &ldquo;International Journal of Finance & Economics&rdquo; of Wiley Publication, &ldquo;Journal of Sustainable Finance & Investment&rdquo; of Taylor & Francis, &ldquo;International Journal of Business Excellence&rdquo; of Inder science Publication. He has published more than 20 papers in reputed Journals and participated in many national and international Conference.

He is also the recipient of Best Research paper award in the area of &ldquo;Corporate Social Responsibility&rdquo; from Delhi School of Economics, Delhi University at the annual Commerce Convention, 2014. ​He has conducted many executive training programs for the employees of JK Tyres, JK Papers, JK Lakshmi Cement and schoolteachers training program at MPS, Jaipur.

Read More

#### Education & Academic Background
Tripura University (A Central University)
PhD

Focus: Narrative Accounting and Corporate Disclosure Practices 2018

 IIM Kozhikode 2020
Advance Data Analytics

Sikkim Manipal University / Institute of Cost and Works Accountant of India(ICWAI), 2008
MBA

Major: Finance

 Sikkim Manipal University / Institute of Cost and Works Accountant of India(ICWAI), 2016
ICWAI

Major: Finance

Berhampur University, Odisha, 2006
LLB

Major: Law and Accounts

Berhampur University, Odisha, 1997
BCom

Major: Law and Accounts', 'Dr. Lokanath Mishra is Professor at Institute of Management, JKLU Jaipur. Dr. Lokanath Mishra is an avid learner and passionate teacher. He is dedicated to inspiring his students to discover their purpose and true potential. Lokanath ...', '{"name":"Dr. Lokanath Mishra","designation":"Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/loknath-mishra.webp","profile_url":"https://jklu.edu.in/faculty/lokanath-mishra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Taruna Sunil - Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/taruna-sunil', '### Dr. Taruna Sunil - Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/taruna-sunil
**Photograph:** https://jklu.edu.in/uploads/faculty_images/taruna.webp

#### Biography
Dr. Taruna Sunil holds a PhD from Banasthali Vidyapith, in the area of Computer Networks with focus on Wireless Sensor Networks. Her research expertise is anchored around Computer Network, Cloud computing and Machine Learning. Her research contributions have been presented in leading national as well as international conferences and published in renowned journals. Five students have completed their PhD under her mentorship. She is currently the Coordinator of B.Tech CSE program at JK Lakshmipat University.

#### Education & Academic Background
Banasthali Vidyapith, Rajasthan, 2013
Ph.D.

Focus: Performance Evaluation of Routing Protocols for Wireless Sensor Network

DOEACC, Professional Certification
&lsquo;C&rsquo; Level Equivalent to M.Tech

&lsquo;O&rsquo; Level

Rajasthan University, 1991
M.Sc

Major: Statistics

Rajasthan University, 1989
B.Sc

Major: PCM', 'Dr. Taruna Sunil is Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Taruna Sunil holds a PhD from Banasthali Vidyapith, in the area of Computer Networks with focus on Wireless Sensor Networks. Her research expertise is ancho...', '{"name":"Dr. Taruna Sunil","designation":"Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/taruna.webp","profile_url":"https://jklu.edu.in/faculty/taruna-sunil","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Ashish Jain - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/ashish-jain', '### Dr. Ashish Jain - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/ashish-jain
**Photograph:** https://jklu.edu.in/uploads/faculty_images/Aashish-jain.webp

#### Biography
Dr. Ashish Jain is a faculty member serving as Associate Professor at the Institute of Engineering & Technology, JK Lakshmipat University (JKLU), Jaipur.

#### Education & Academic Background
Indian Institute of Technology (IIT), Indore

PhD (CSE), 2018
Title of the Ph.D. Thesis: Investigations in Metaheuristic Techniques with Application to Cryptology

Devi Ahilya Vishwavidyalaya (DAVV), Indore

M. E. (CSE), 2008

Rajiv Gandhi Prodyougiki Vishwavidyalaya (RGPV), Madhya Pradesh

B. E. (CSE), 2002', 'Dr. Ashish Jain is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur.', '{"name":"Dr. Ashish Jain","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/Aashish-jain.webp","profile_url":"https://jklu.edu.in/faculty/ashish-jain","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Akshat Agrawal - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/akshat-agrawal', '### Dr. Akshat Agrawal - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/akshat-agrawal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/akshat.webp

#### Biography
Dr. Akshat Agrawal holds a B.Tech in Computer Science & Engineering from Uttar Pradesh Technical University (UPTU) and an M.Tech from USICT, Guru Gobind Singh Indraprastha University (GGSIPU), New Delhi. He earned his PhD from USICT, GGSIPU, New Delhi. Prior to joining JKLU’s Institute of Engineering and Technology, he worked as a Cluster Lead at the School of Computer Science & Engineering, IILM University, Gurugram and, served as an Assistant Professor at Amity University Haryana. Dr. Agrawal has over 17 years of teaching and research experience. His primary research interests include Artificial Intelligence, Deep Learning, Artificial Neural Networks, Speech Processing, and Image Processing. He has published 67 research papers in Scopus/SCIE-indexed international journals and conferences.

He has successfully guided 20 M.Tech students and supervised 42 B.Tech projects. As part of international academic collaborations, he visited the Technical University of Kosice, Slovakia, and the University of Nova, Portugal, in June 2019 under the CABCIN project (ERASMUS-funded). In May 2023, he received a scholarship to visit the Wroclaw University of Science & Technology, Wroclaw, Poland. Dr. Agrawal is actively involved in peer reviewing research papers and book chapters and has served on the programme committees of several conferences. He has edited several books from IGI Global, Elsevier, Springer Nature, Wiley publishers.

#### Education & Academic Background
Usict, (Main Campus) Guru Gobind Singh Indraprastha University, New Delhi
PhD, 2025

Focus: Speech Emotion Recognition Framework Using Meta-Heuristic Based Machine Learning Approach.

Usict, (Main Campus) Guru Gobind Singh Indraprastha University, New Delhi
MTech, 2011

Major: Information Technology

F.E.T Agra College, Agra, Uttar Pradesh Technical University, Lucknow
BTech, 2007

Major: Computer Science & Engineering', 'Dr. Akshat Agrawal is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Akshat Agrawal holds a B.Tech in Computer Science & Engineering from Uttar Pradesh Technical University (UPTU) and an M.Tech from USICT, Guru Gobind Singh I...', '{"name":"Dr. Akshat Agrawal","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/akshat.webp","profile_url":"https://jklu.edu.in/faculty/akshat-agrawal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Amar Nath Patra - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/amar-nath-patra', '### Dr. Amar Nath Patra - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/amar-nath-patra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/amar-nath-patra.webp

#### Biography
Dr. Amar Nath Patra holds a Ph.D. in Computer Science & Engineering from the University of Nevada, Reno, bringing over a decade of combined academic and corporate experience to his role. Prior to joining JKLU, he worked as an Assistant Professor in the School of Computing and Information Sciences at Radford University in Virginia, USA. His research contributions include publications in the areas of UAV networks, Secure Distributed Machine Learning (ML), and the Metaverse. Bridging the gap between theory and practice, Dr. Patra previously worked in the industry as a Lead Engineer at HCL Technologies and a Project Engineer at Wipro Technologies. He is also a Cisco and AWS Certified Instructor, reflecting a deep expertise in both theoretical and applied computing.

#### Education & Academic Background
University of Nevada, Reno, USA
PhD, 2020

Focus: Self-Reconfigurable Unmanned Aerial Vehicle Networks for Wireless Communication Provisioning

ISM-IIT Dhanbad
MTech, 2013

Major: Computer Applications

ITER, Bhubaneswar
BE, 2005

Major: Information Technology', 'Dr. Amar Nath Patra is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Amar Nath Patra holds a Ph.D. in Computer Science & Engineering from the University of Nevada, Reno, bringing over a decade of combined academic and corpora...', '{"name":"Dr. Amar Nath Patra","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/amar-nath-patra.webp","profile_url":"https://jklu.edu.in/faculty/amar-nath-patra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Punam Mishra - Associate Professor (Institute of Management)', 'https://jklu.edu.in/faculty/punam-mishra', '### Dr. Punam Mishra - Associate Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/punam-mishra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/dr-punam-mishra.webp

#### Biography
Dr. Punam Mishra is Chairperson of Ph.D. Programme at Institute of Management, JK Lakshmipat University, Jaipur. She is actively involved in teaching, training and research. She is Post-Graduate with Marketing Specialization and has been awarded Ph.D. from University of Rajasthan, Jaipur.  She has about 20 years of work experience both in the industry as well as in academics. Dr. Mishra has designed and conducted training programmes/sessions on the topics related with marketing and communication skills. She has held various administrative positions like BBA Program Coordinator, Head of the Department (Marketing) and Faculty Coordinator in her academic career. She has presented her research work in number of National and International conferences organized by IIM- Indore, IIM- Ranchi, IIM- Shillong, IIM- Amritsar, IIM- Nagpur, IIM- Bodh Gaya, Management Development Institute (MDI), Institute of Management, Nirma University; Delhi School of Economics, BITS, and Universiti Sains Malaysia, Mahidol University, Thailand.

She has published various research articles in International and National Journals. She has participated and organized various seminars, conferences and workshops. She has received award for her research papers at National Conference. She has been part of Editorial Committee for many publication series at FMS-IRM, Jaipur and JK Lakshmipat University, Jaipur. She is a member of Indian Society for Training and Development. Her area of interest for Research, Training and Consultancy includes Sales Management, Consumer Behavior, Integrated Marketing Communications, Customer Engagement and Retention Strategies, Branding, Target Market Strategy, and Digital Marketing.

Read More

#### Education & Academic Background
UGC-NET 2012
In Management

University of Rajasthan, Jaipur 2012
PhD

Focus: Financial Appraisal of Mutual Funds Industry in India

University of Rajasthan, Jaipur 2003
MBA

Major: Marketing

University of Rajasthan, Jaipur
B. Sc.

Major: Biology', 'Dr. Punam Mishra is Associate Professor at Institute of Management, JKLU Jaipur. Dr. Punam Mishra is Chairperson of Ph.D. Programme at Institute of Management, JK Lakshmipat University, Jaipur. She is actively involved in teaching, training ...', '{"name":"Dr. Punam Mishra","designation":"Associate Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/dr-punam-mishra.webp","profile_url":"https://jklu.edu.in/faculty/punam-mishra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Deepika Prakash - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/deepika-prakash', '### Dr. Deepika Prakash - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/deepika-prakash
**Photograph:** https://jklu.edu.in/uploads/faculty_images/deepika-prakash.webp

#### Biography
Dr. Deepika Prakash is currently Associate Professor in the Department of Computer Science at JK Lakshmipat University, Jaipur. She has done her M.Tech. from IIIT Bangalore and Ph.D, in Data Warehouse Systems from Delhi Technological University (formerly Delhi College of Engineering). She has over 10 years Industrial and Academic experience. In industry, Dr. Prakash worked in Motherson Sumi Infotech and Designs Ltd where she developed data marts in several areas She has worked in Big Data and has experience in the Hadoop eco system. Besides academic teaching, she has delivered long-term training programs to industrial professionals. As part of her research, Dr. Prakash is the co-author of two books published by Springer and IGI Global. She has published extensively and is on the Program Committee of several National and prestigious International Conferences notably ENASE. She also serves as a reviewer of various SCI journals.

#### Education & Academic Background
Delhi Technological University, Delhi, 2016
PhD

IIIT Bangalore, 2009
MTech

Vellore Institute of Technology, 2005
BTech', 'Dr. Deepika Prakash is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Deepika Prakash is currently Associate Professor in the Department of Computer Science at JK Lakshmipat University, Jaipur. She has done her M.Tech. from II...', '{"name":"Dr. Deepika Prakash","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/deepika-prakash.webp","profile_url":"https://jklu.edu.in/faculty/deepika-prakash","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Mohd. Shahnawaz Khan - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/mohd-shahnawaz-khan', '### Dr. Mohd. Shahnawaz Khan - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/mohd-shahnawaz-khan
**Photograph:** https://jklu.edu.in/uploads/faculty_images/mohd-shahnawaz-khan.webp

#### Biography
Dr. Mohd. Shahnawaz Khan is an Associate Professor in the Department of Chemistry at the Institute of Engineering & Technology, JKLU. He holds a PhD in Synthetic Organic & Medicinal Chemistry from St. Johns College, Agra. He is a fellow of the Indian Council of Chemists (ICC) and Indian Chemical Society (I.C.S), Calcutta. He has 17 years of teaching experience at the graduate and post-graduate levels with twenty-eight research papers published in several national and international journals of repute. He has also participated in and presented his research papers at numerous national and international conferences, workshops, and training programs. Dr. Khan completed various online advanced certification courses in waste management, chemical health, environment, and safety from reputed university platforms like Johns Hopkins University, Health and Safety Authority Ireland, Ecole Polytechnique Federale De Lausanne & ETH Switzerland, University at Buffalo (UB, National Safety Council of India, and NPTL IIT Kharagpur. At JKLU, Dr. Mohd. Shahnawaz Khan is actively engaged in teaching, research & administrative work.

#### Education & Academic Background
ST Johns College, Agra (B. R. Ambedkar University), 2010
PhD

Enzyme-mediated organic synthesis and preparation of medicinally important potential heterocyclics.

Jiwaji University, Gwalior, 2002
MSc

Major: Chemistry

Holkar Science College, Indore (Devi Ahilya University), 1999
BSc(Hons)

Major: Chemistry', 'Dr. Mohd. Shahnawaz Khan is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Mohd. Shahnawaz Khan is an Associate Professor in the Department of Chemistry at the Institute of Engineering & Technology, JKLU. He holds a PhD in Syntheti...', '{"name":"Dr. Mohd. Shahnawaz Khan","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/mohd-shahnawaz-khan.webp","profile_url":"https://jklu.edu.in/faculty/mohd-shahnawaz-khan","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Richa Sharma - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/richa-sharma', '### Dr. Richa Sharma - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/richa-sharma
**Photograph:** https://jklu.edu.in/uploads/faculty_images/richa-sharma.webp

#### Biography
Dr. Richa Sharma is an Associate Professor of Mathematics in JK Lakshmipat University, Jaipur. She received her M. Sc. and Ph. D. degrees in Mathematics from Dr B. R. Ambedkar University, Agra. She was awarded for the &ldquo;Best Researcher Award&rdquo; at Jaipur during September 24, 2023, &ldquo;Best Researcher Award&rdquo; at Jaipur during September 13, 2020, &ldquo;Bharat Excellence Award&rdquo; at Delhi during February 24, 2019, &ldquo;Leading Educationist of India Award&rdquo; at Delhi during February 24, 2019, &ldquo;Best Paper&rdquo; at Jaipur during February 1-3, 2019, &ldquo;Excellent Service Award&rdquo; at Jaipur during September 10, 2017, &ldquo;Young Faculty in Science Award&rdquo; at Chennai during July 8, 2017, &ldquo;Certificate of Merit&rdquo; at Hong Kong during March 18-20, and &ldquo;Best Paper Presentation Award&rdquo; at Meerut during March 24-26, 2011, respectively. She was appointed as reviewer of many reputed international journals.

She has fourteen years of research and teaching experience. Her research area includes queueing theory, probability theory, reliability theory, stochastic modelling and optimization. She has published fifty-seven research papers in refereed International/National journals and conference proceedings. She has also published four patents by Government of India. She has presented her research papers in forty-two International/National conferences. She has participated in twenty-four workshops/FDP/training programs and coordinated two training programs. She has presented her research work in various international conferences held at Italy; China; Hong Kong; Turkey; Thailand and Nepal.  

Read more

#### Education & Academic Background
Dr. B. R. Ambedkar University, Agra, 2013
PhD

Focus: Operation Research- Queueing Theory

 Dr. B. R. Ambedkar University, Agra, 2008
M.Sc

Major: Mathematics

Dr. B. R. Ambedkar University, Agra, 2006
B.Sc

Major: Physics, Chemistry, Mathematics', 'Dr. Richa Sharma is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Richa Sharma is an Associate Professor of Mathematics in JK Lakshmipat University, Jaipur. She received her M. Sc. and Ph. D. degrees in Mathematics from Dr...', '{"name":"Dr. Richa Sharma","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/richa-sharma.webp","profile_url":"https://jklu.edu.in/faculty/richa-sharma","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Hanuman Prasad Agrawal - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/hanuman-prasad-agrawal', '### Dr. Hanuman Prasad Agrawal - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/hanuman-prasad-agrawal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/hanuman-prasad.webp

#### Biography
Dr. Hanuman Prasad Agrawal serves as an Associate Professor in the Department of Electrical and Electronic Engineering at JK Lakshmipat University. He earned his PhD from Jagannath University, Jaipur, and his MTech from Malaviya National Institute of Technology (MNIT), Jaipur. With over 23 years of experience in teaching and administration across various engineering institutions, Dr. Agrawal has held key positions such as Head of Department, Controller of Examinations, Coordinator of the MTech Program, and Vice Principal at Sobhasaria Engineering College, Sikar, and Shekhawati Engineering College, Dundlod. He has guided numerous MTech students in their thesis work and has been instrumental in designing and organizing Faculty Development Programs, workshops, and seminars.

Dr. Agrawal is a highly motivated member of JKLU faculty, seeking constant improvement in teaching and research methodology.

#### Education & Academic Background
Jagannath University, jaipur, 2022
Ph.D.

Title: Modeling and Control of FACTs Controller and Active Power Filter to Improve the Performance of Power System

MNIT, Jaipur, 2001
MTech

Major: Power System

GOVT. ENGG. College, kota , 1999
BTech

Major: Electrical Engineering', 'Dr. Hanuman Prasad Agrawal is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Hanuman Prasad Agrawal serves as an Associate Professor in the Department of Electrical and Electronic Engineering at JK Lakshmipat University. He earned hi...', '{"name":"Dr. Hanuman Prasad Agrawal","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/hanuman-prasad.webp","profile_url":"https://jklu.edu.in/faculty/hanuman-prasad-agrawal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Jaya Gupta - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/jaya-gupta', '### Dr. Jaya Gupta - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/jaya-gupta
**Photograph:** https://jklu.edu.in/uploads/faculty_images/jaya-gupta2.webp

#### Biography
Dr. Jaya Gupta earned her Ph.D. from the University of Rajasthan, Jaipur, specializing in Special Functions and Integral Transforms. With nearly two decades of academic experience, she has taught a wide range of subjects, including Calculus, Integral Transforms, Discrete Mathematics, Optimization for Computer Science, Computational Engineering Analysis, Advanced Statistics, and Research Methodology, at prestigious institutes and universities across India.

Dr. Gupta excels in interdisciplinary collaboration, working closely with faculty from mechanical, electrical, and computer science departments to integrate mathematics with engineering and technology. She has been deeply involved in implementing Project-Based Learning in mathematics courses, enhancing student engagement and practical understanding.

She has published numerous research papers in peer-reviewed journals, presented her work at prestigious conferences, and delivered many invited lectures, reflecting her active engagement with the academic and research community. In addition to her teaching contributions, Dr. Jaya Gupta has guided a Ph.D. scholar and supervised numerous undergraduate student projects, highlighting her commitment to academic guidance and research excellence.

Read more

#### Education & Academic Background
University of Rajasthan, Jaipur, 2010
Ph.D.

Thesis Title: A Study of Fractional Integro Differential Equations, Multivariable Polynomials and Generalized Hypergeometric Functions With Applications

CSIR, 2005
NET (National Elligibility Test)

Mathematics

University of Rajasthan, Jaipur, 2005
MSc

Mathematics

MDS University, Ajmer, 2003
BSc

Major: Physics, Chemistry, Mathematics', 'Dr. Jaya Gupta is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Jaya Gupta earned her Ph.D. from the University of Rajasthan, Jaipur, specializing in Special Functions and Integral Transforms. With nearly two decades of ...', '{"name":"Dr. Jaya Gupta","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/jaya-gupta2.webp","profile_url":"https://jklu.edu.in/faculty/jaya-gupta","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Pranab Roy - Associate Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/pranab-roy', '### Dr. Pranab Roy - Associate Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/pranab-roy
**Photograph:** https://jklu.edu.in/uploads/faculty_images/pranab-roy.webp

#### Biography
Dr Pranab Roy holds a PhD from Indian Institute of Engineering Science and Technology, Shibpur in the area of Computational Microfluidics with focus on EDA algorithms and Cyberphysical architecture. In his academic career spanning more than 18 years, he has taught Object Oriented Programming, Computer Organization and Architecture, Embedded systems, Algorithm Design, Embedded systems, VLSI Physical Design, SoC Design and Data Structures with C and Java ,Mobile Application Development at Engineering institutions and Universities in India. His research expertise is anchored around Algorithm design for EDA, Computational Microfluidics and Cognitive Computing. His research contributions have been presented in leading international conferences and published in peer reviewed journals(IEEE, ACM, Springer and Elsevier). His earlier career was as Marine Engineer Officer onboard foreign Going Ships with different International Shipping companies. He is currently Associate Professor of Computer Science and Engineering at J.K.Lakshmipat University,Jaipur.

#### Education & Academic Background
Indian Institute of Engineering Science and Technology, Shibpur, 2016
Ph.D.

Focus: Computational Microfluidics with EDA Algorithm design and Cyberphysical Architecture.

Bengal Engineering and Science University, Shibpur(Currently IIEST,Shibpur), 2007
MTech

Major: Information Technology

Marine Engineering and Research Institute, Calcutta(Currently Indian Maritime University), 1989
Graduation in Engineering

Major: Marine Engineering

 Institute of Engineers, India
A.M.I.E(Section B)

Major: Electronics and Communication Engineering', 'Dr. Pranab Roy is Associate Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr Pranab Roy holds a PhD from Indian Institute of Engineering Science and Technology, Shibpur in the area of Computational Microfluidics with focus on EDA algo...', '{"name":"Dr. Pranab Roy","designation":"Associate Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/pranab-roy.webp","profile_url":"https://jklu.edu.in/faculty/pranab-roy","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Vijaylakshmi - Associate Professor and Co-ordinator (Institute of Management)', 'https://jklu.edu.in/faculty/vijaylakshmi', '### Dr. Vijaylakshmi - Associate Professor and Co-ordinator
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/vijaylakshmi
**Photograph:** https://jklu.edu.in/uploads/faculty_images/dr-vijaylakshmi.webp

#### Biography
Dr Vijaylakshmi holds a PhD from Nirwan University, Jaipur in 2024 in the area of teaching English Language to students through English Literature. Her other PhD is in 2013 that talks about the Trojan War and the Characterisation of Great Alexander. In her academic career spanning around 2 decades, she has taught English literature, Accent neutralisation, English language, Life skills, and Critical thinking at Government and private universities of good repute. Her research expertise is anchored around Greek literature and English Language Teaching (ELT). Her research contributions have been presented in leading national as well as international conferences and published in renowned journals. Her research and teaching have been recognised through ‘Star Award’ by Satr iEngineering. She is currently the Team Leader for Cambridge Assessment English for hiring and training Speaking Examiners.

#### Education & Academic Background
Nirwan University, Jaipur, 2024
PhD

Focus: Applications of Literary Writings on EFL Students

Chandra Mohan Jha University, Shillong, 2013
PhD

Focus: Trojan War and the Characterisation of Great Alexander

Banasthali Vidyapith, 2005
MPhil

Major: English Language Teaching (ELT)

Banasthali Vidyapith
MA

Major: English Literature', 'Dr. Vijaylakshmi is Associate Professor and Co-ordinator at Institute of Management, JKLU Jaipur. Dr Vijaylakshmi holds a PhD from Nirwan University, Jaipur in 2024 in the area of teaching English Language to students through English Literature. Her other Ph...', '{"name":"Dr. Vijaylakshmi","designation":"Associate Professor and Co-ordinator","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/dr-vijaylakshmi.webp","profile_url":"https://jklu.edu.in/faculty/vijaylakshmi","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Nitin Vishwakarma - Associate Professor (Institute of Design)', 'https://jklu.edu.in/faculty/nitin-vishwakarma', '### Dr. Nitin Vishwakarma - Associate Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/nitin-vishwakarma
**Photograph:** https://jklu.edu.in/uploads/faculty_images/nitin-vishwakarma.webp

#### Biography
Mr. Nitin Vishwakarma has a 20+ years of professional experience in communication design for print, interactive and digital media and 10+ years of experience in academics.

#### Education & Academic Background
Banasthali University, Newai (Tonk), Rajasthan
Ph.D.

Focus: Digital Technologies and Impact on Illustration Techniques in Visual Communication

Rajasthan University, 2019
MVA

Major: Applied Art

 Delhi University, 2000
BFA, College of Arts

Major: Applied Art

Sheridan Institute of Technology, Canada, 2004
PGNMD

Major: New Media Design', 'Dr. Nitin Vishwakarma is Associate Professor at Institute of Design, JKLU Jaipur. Mr. Nitin Vishwakarma has a 20+ years of professional experience in communication design for print, interactive and digital media and 10+ years of experience in...', '{"name":"Dr. Nitin Vishwakarma","designation":"Associate Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/nitin-vishwakarma.webp","profile_url":"https://jklu.edu.in/faculty/nitin-vishwakarma","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Ashwini Sharma - Associate Professor (Institute of Management)', 'https://jklu.edu.in/faculty/ashwini-sharma', '### Dr. Ashwini Sharma - Associate Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/ashwini-sharma
**Photograph:** https://jklu.edu.in/uploads/faculty_images/ashwini.webp

#### Biography
Dr. Ashwini Sharma is currently Associate Professor at Institute of Management. He has been associated with JKLU since 2010 and has since contributed significantly towards institution building in various roles and capacities. He is an accomplished faculty in the area of IT/ IS, Data Analytics and General Management with over 23 years of teaching, research, training and administrative experience.

He has conducted numerous training programs for Executives of various organisations and is regularly invited as a Guest Faculty for FDPs conducted by a number of higher education institutes.

As a freelancer, he has successfully developed and implemented a number of information systems for organisations across various verticals like Automobiles, Pharmaceuticals, Paper, and Hospitality. He has also been associated with Container Corporation of India Limited for maintenance and enhancement of their information system.

Dr. Ashwini Sharma is on the Board of Studies of a number of Institutes and has also been empanelled as a Paper Setter and PhD Supervisor/ Examiner by a number of Universities.

He has varied teaching interests that include courses like Information Systems, Business Data Analysis, Research Methods, Statistics and Computer Programming.

He is a member of various professional bodies, such as Indian Society for Training and Development (ISTD), New Delhi; NHRD Network; Computer Society of India; Indian Science Congress Association and Insurance Institute of India.

He has authored/ co-authored more than fifty publications that include research articles published in refereed national and international journals, case studies, monographs, books, research reports, and manuals. Several case studies authored by him have been published by European Case Clearing House and have also been adopted by various publishers in their Case books.

He has attended over 100 conferences, seminars, and workshops and presented his research work at leading institutions across the country and abroad, such as Abu Dhabi University, UAE; IIM-Bangalore; IIM-Indore; IIM-Shillong, IIM-Ranchi, IIM-Amrtisar, IIM-Nagpur, AIMA, New Delhi; Indian School of Business (ISB), Hyderabad to name a few. He has also won Best Research Paper awards for three of his research publications at various international and national conferences.

Read More

#### Education & Academic Background
Devi Ahilya Vishwavidyalaya, Indore , 2012 
Ph.D in Management,

Focus: Information System Success/Effectiveness

 IIM, Indore , 2017
FDP-M (Batch of 2017)

Devi Ahilya Vishwavidyalaya, Indore , 2000
MBA

Major: Information Systems

 Indira Gandhi National Open University, New Delhi , 2019
MCA

Devi Ahilya Vishwavidyalaya, Indore , 1996
B.Sc. (Comp. Sc. - Hons.)

Major: Computer Science', 'Dr. Ashwini Sharma is Associate Professor at Institute of Management, JKLU Jaipur. Dr. Ashwini Sharma is currently Associate Professor at Institute of Management. He has been associated with JKLU since 2010 and has since contributed significan...', '{"name":"Dr. Ashwini Sharma","designation":"Associate Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/ashwini.webp","profile_url":"https://jklu.edu.in/faculty/ashwini-sharma","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Manish Sharma - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/manish-sharma-', '### Manish Sharma - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/manish-sharma-
**Photograph:** https://jklu.edu.in/uploads/faculty_images/manish-sharma-new.webp

#### Biography
Manish Sharma holds a Master of Design degree from IDC School of Design, IIT Bombay, specializing in Mobility and Vehicle Design. He also holds a Bachelor of Design (B.Des) degree from NID Ahmedabad, two of India’s most prestigious design institutions. With a deep passion for 2-wheelers and expertise in automobile design, Manish has contributed to innovative projects, including integrating AI in car experiences with Gensol EV and working on conceptual designs with TVS Motors.

In his academic career, he has taught Visual Representation, Material Exploration, Elements of Design, Space and Form Studies etc. emphasizing hands-on learning, fostering creativity, and exploring the interplay between materials and technology. Additionally, he has led workshops like "The Art of Innovation," inspiring young minds to engage with design thinking.

Read More

#### Education & Academic Background
M.Des, Indian Institute of Technology, Bombay 2021-23 
Focus: Mobility and Vehicle Design

B.Des, NID Ahmedabad, 2013-17
Major: Industrial

Space Design, ENSA- Dijon (France), 2016
Erasmus Programme

#### Courses & Teaching
Visual Representation

Form Studies

Material Explorations

Simple Product Design

Elements of Design', 'Manish Sharma is Assistant Professor at Institute of Design, JKLU Jaipur. Manish Sharma holds a Master of Design degree from IDC School of Design, IIT Bombay, specializing in Mobility and Vehicle Design. He also holds a Bachelor of De...', '{"name":"Manish Sharma","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/manish-sharma-new.webp","profile_url":"https://jklu.edu.in/faculty/manish-sharma-","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Megha Sahu - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/megha-sahu-', '### Dr. Megha Sahu - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/megha-sahu-
**Photograph:** https://jklu.edu.in/uploads/faculty_images/megha-sahu.webp

#### Biography
Dr. Megha Sahu is a faculty member serving as Assistant Professor at the Institute of Engineering & Technology, JK Lakshmipat University (JKLU), Jaipur.

#### Education & Academic Background
Indian Institute of Technology, Bhilai

PhD, 2022
Focus: End-to-end Delay Jitter Analysis in Multi-access Systems.

VNIT Nagpur

MTech, 2015
Major: Communication Systems

Bhilai Institute of Technology, Durg

BTech, 2012
Major: Electronics and Telecommunication', 'Dr. Megha Sahu is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur.', '{"name":"Dr. Megha Sahu","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/megha-sahu.webp","profile_url":"https://jklu.edu.in/faculty/megha-sahu-","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Gaurav Raj - Assistant Professor – IET (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/gaurav-raj', '### Gaurav Raj - Assistant Professor – IET
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/gaurav-raj
**Photograph:** https://jklu.edu.in/uploads/faculty_images/gaurav-raj-faculty.webp

#### Biography
Dynamic and passionate educator and software professional with over 14 years of experience spanning software engineering, higher education, and edtech industry leadership. Adept at teaching core GATE CS subjects (CN, DBMS, DSA), developing scalable backend systems, and mentoring thousands of learners in MERN Stack, React Native, and Flutter. Proven track record of leading training programs for industry professionals, in-house engineering teams, and college students. Recognized for research contributions, hackathon judging, and active involvement in placement-oriented training and competitive programming.

#### Education & Academic Background
Indian Institute of Technology, Jodhpur – 2013
M.Tech

Focus: Information and Communication Technology

Government Engineering College, Bhagalpur – 2009
B.Tech

Major: Computer Science and Engineering', 'Gaurav Raj is Assistant Professor – IET at Institute of Engineering & Technology, JKLU Jaipur. Dynamic and passionate educator and software professional with over 14 years of experience spanning software engineering, higher education, and edtech industry ...', '{"name":"Gaurav Raj","designation":"Assistant Professor – IET","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/gaurav-raj-faculty.webp","profile_url":"https://jklu.edu.in/faculty/gaurav-raj","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Rajnish Kumar - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/rajnish-kumar', '### Dr. Rajnish Kumar - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/rajnish-kumar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/Rajnish.webp

#### Biography
Dr Rajnish Kumar holds a PhD from Ben-Gurion University of the Negev, Israel in the area of Electrical and Computer Engineering with a focus on Wireless and Satellite Communication. In his academic career spanning 7 years, he has taught Electrical Engineering, Electronics, Signals and Systems, Digital Signal Processing, Electromagnetic Field Theory, Circuit Theory and Antennas at Banasthali University and K L University in India. His research expertise is anchored around Wireless communication, signal processing, machine learning and quantum computing. His research contributions have been presented in leading national as well as international conferences and published in renowned journals.

#### Education & Academic Background
Ben- Gurion University of the Negev, 2023
PhD

Focus: Satellite and Wireless Communication

IIT Kanpur, 2012
MTech

Major: Electrical Engineering

Netaji Subhash Engineering College, 2010
BTech

Major: Electronics and Communication Engineering', 'Dr. Rajnish Kumar is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr Rajnish Kumar holds a PhD from Ben-Gurion University of the Negev, Israel in the area of Electrical and Computer Engineering with a focus on Wireless and Sat...', '{"name":"Dr. Rajnish Kumar","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/Rajnish.webp","profile_url":"https://jklu.edu.in/faculty/rajnish-kumar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Anant Pratap Singh - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/anant-pratap-singh', '### Dr. Anant Pratap Singh - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/anant-pratap-singh
**Photograph:** https://jklu.edu.in/uploads/faculty_images/anand-pratap-singh-new.webp

#### Biography
Dr. Anant Pratap Singh completed his doctoral degree from the Department of Mathematical Sciences, IIT (BHU). He has worked at IIT Delhi as a postdoctoral researcher in the area of Probabilistic Machine Learning. He holds his masters from NIT Jamshedpur and undergraduate from Ramjas College, University of Delhi.

He has received prestigious DST-Inspire fellowship from Govt. of India and holds a gold medal in M.Sc. He has given several research presentations both at international and national level. He has visited Shanghai University, Shanghai, China for research collaborations and invited talks. He has worked in collaboration with several foreign researchers and scientists. His current area of research lies in Numerical computation, Statistical inference, Stochastic PDEs, Fractional calculus, etc.

#### Education & Academic Background
Postdoctoral Researcher at IIT Delhi and working in the area of Scientific Machine Learning and Statistical inference.

Academic year 2019 – 2024 
Indian Institute of Technology (Banaras Hindu University), Varanasi, UP, India. PhD(Awarded), Mathematics, IIT(BHU) Department of Mathematical Sciences.

Thesis Title: Analysis and Computational Algorithms for Stochastic and Deterministic Mathematical Models.

Academic year 2016 – 2018 
National Institute of Technology, Jamshedpur, India; Masters of Science in Mathematics; CGPA- 9.02 (Distinction).

Ranked 1st in my M.Sc. programme (2016-18) in Department of Mathematics.

Academic year 2013 – 2016 Ramjas College, University of Delhi, India; Bachelors of Science (Honours) in Mathematics. Percentage- 86.33 (Distinction).

Academic year 2012—2013 Modern School, Noida, India; Intermediate (XII) (CBSE Board) in PCM; Percentage-93 (Distinction).

Academic year 2010—2011 Modern School, Noida, India; High School (X) (CBSE Board); CGPA-9.0 (Distinction).', 'Dr. Anant Pratap Singh is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Anant Pratap Singh completed his doctoral degree from the Department of Mathematical Sciences, IIT (BHU). He has worked at IIT Delhi as a postdoctoral resea...', '{"name":"Dr. Anant Pratap Singh","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/anand-pratap-singh-new.webp","profile_url":"https://jklu.edu.in/faculty/anant-pratap-singh","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Rashmi Kushwaha - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/rashmi-kushwaha', '### Dr. Rashmi Kushwaha - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/rashmi-kushwaha
**Photograph:** https://jklu.edu.in/uploads/faculty_images/rashmi-kushwaha.webp

#### Biography
Dr. Rashmi Kushwaha holds a PhD from Indian Institute of Technology, Kanpur, in the area of Peer-to-Peer Network, Distributed Systems and Blockchain. She has taught subjects like Basic Electronics, Data Communication & Networks and Peer-to-Peer Networks. Her research expertise is anchored around Peer-to-Peer video streaming, Blockchain, Distributed Systems, Smart Grid and Game Theory. Her research contributions have been presented in leading national as well as international conferences. She has also published various patents.

#### Education & Academic Background
Indian Institute of Technology Kanpur, 2025
PhD

Focus: Peer-to-Peer video streaming, Blockchain, Distributed Systems and Game Theory.

 Motilal Nehru National Institute of Technology Allahabad, Prayagraj, 2017
MTech

Major: Digital System, ECE

MPEC, Affiliated to AKTU Lucknow, 2014
BTech

Major: Electronics and Communication Engineering', 'Dr. Rashmi Kushwaha is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Rashmi Kushwaha holds a PhD from Indian Institute of Technology, Kanpur, in the area of Peer-to-Peer Network, Distributed Systems and Blockchain. She has ta...', '{"name":"Dr. Rashmi Kushwaha","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/rashmi-kushwaha.webp","profile_url":"https://jklu.edu.in/faculty/rashmi-kushwaha","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Shubham Ranjan - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/shubham-ranjan', '### Dr. Shubham Ranjan - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/shubham-ranjan
**Photograph:** https://jklu.edu.in/uploads/faculty_images/shubham-ranjan-faculty-profile.jpg

#### Biography
Shubham Ranjan is an Assistant Professor at the Institute of Management, JK Lakshmipat University (JKLU), Jaipur. He completed his Ph.D. at the Indian Institute of Technology (IIT) Mandi, with a doctoral thesis titled “Intersection of Gender and Diabetes in India: Determinants and Consequences.” His research examines how socio-economic, psychological, and physical health factors influence life satisfaction among diabetes patients in India. His academic interests lie in health economics, gender studies, and public health, with a focus on understanding social and economic determinants of well-being. Shubham teaches courses in economics, business statistics, and data analysis, integrating real-world applications with analytical and software-based learning. He actively incorporates tools such as MS Excel, Stata, RStudio, and SPSS to strengthen students’ quantitative and decision-making abilities. Currently, his research extends to developing a Health Insurance Equity Index (HIEI) to evaluate disparities in healthcare access, utilization, and financial protection across India. He is passionate about evidence-based policymaking and experiential teaching, and strives to bridge research and practice to promote inclusive and sustainable development.

#### Education & Academic Background
Indian Institute of Technology, Mandi – PhD
Focus: Intersection of Gender and Diabetes in India: Determinants and Consequences

Banaras Hindu University – MA, 2018
Major: Economics

University of Delhi – BA, 2016
Major: Economics', 'Dr. Shubham Ranjan is Assistant Professor at Institute of Management, JKLU Jaipur. Shubham Ranjan is an Assistant Professor at the Institute of Management, JK Lakshmipat University (JKLU), Jaipur. He completed his Ph.D. at the Indian Institute...', '{"name":"Dr. Shubham Ranjan","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/shubham-ranjan-faculty-profile.jpg","profile_url":"https://jklu.edu.in/faculty/shubham-ranjan","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Nitya Pawar - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/nitya-pawar', '### Dr. Nitya Pawar - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/nitya-pawar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/Nitya.jpg

#### Biography
Nitya Pawar holds a PhD in English from Ashoka University in India. Her scholarly pursuits revolve around the profound world of Marathi bhakti focusing on the medieval Marathi saint-poet, Janabai and foregrounds bhakti saints as critical thinkers and translators. Trained initially as an engineer at the Indian Institute of Technology Gandhinagar, she transitioned to the humanities through an M.A. in Society and Culture from the same place. During this period, she produced a master''s thesis on Sant Namdev, which laid the foundation for her current work on devotion, language, and translation. She is especially interested in how acts of devotion and interpretation become sites of both personal and collective transformation through critical engagement. Her scholarship, situated at the intersection of literary studies, translation theory, and cultural studies, has been presented at national and international platforms, with a co-authored forthcoming book-chapter in a Routledge volume on comparative mysticism. She is also the recipient of the Society for Medieval Feminist Scholarship''s Rising Star Grant for the year 2022–23. Her work explores themes of mobility, caste, gender, and spirituality through the lens of translation, with broader interests in Indian Knowledge Systems, Indian Literature in Translation, pedagogical practices, and academic writing.

#### Education & Academic Background
Ashoka University, Sonipat
PhD, 2024
Title: Janabai and her Disciples: Modes of Translation

IIT Gandhinagar
MA, 2018
Major: Society and Culture (Literature and Media)

IIT Gandhinagar
BTech, 2014
Major: Electrical Engineering', 'Dr. Nitya Pawar is Assistant Professor at Institute of Management, JKLU Jaipur. Nitya Pawar holds a PhD in English from Ashoka University in India. Her scholarly pursuits revolve around the profound world of Marathi bhakti focusing on the m...', '{"name":"Dr. Nitya Pawar","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/Nitya.jpg","profile_url":"https://jklu.edu.in/faculty/nitya-pawar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Ankush Soni - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/ankush-soni', '### Dr. Ankush Soni - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/ankush-soni
**Photograph:** https://jklu.edu.in/uploads/faculty_images/ankush-singh-new.webp

#### Biography
Dr. Ankush Soni holds a PhD from the Birla Institute of Technology and Science, Pilani, K.K. Birla Goa Campus, in the area of IoT Security with a focus on UAV Security and Applied Cryptography. His research is anchored around designing secure and efficient communication protocols for UAVs using cryptographic primitives, including lightweight variants of AES built on SHA-3 based key derivation and their integration into TLS 1.3 and QUIC transport stacks. His research contributions have been published in leading national and international conferences, including IEEE SMC and IC3. During his PhD he assisted as a teaching assistant in courses such as Data Structures and Algorithms, Computer Programming, and Cryptography, and his efforts were recognised through the Best Teaching Assistant Award 2023 by BITS Pilani, K.K. Birla Goa Campus.

#### Education & Academic Background
Birla Institute of Technology and Science, Pilani, K.K. Birla Goa Campus 
PhD, 2025

Focus: Investigation of Hash Functions for Secure and Efficient Communication in IoT Devices

Guru Gobind Singh Indraprastha University, Delhi
BTech, 2018

Major: Computer Science and Engineering', 'Dr. Ankush Soni is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Ankush Soni holds a PhD from the Birla Institute of Technology and Science, Pilani, K.K. Birla Goa Campus, in the area of IoT Security with a focus on UAV S...', '{"name":"Dr. Ankush Soni","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/ankush-singh-new.webp","profile_url":"https://jklu.edu.in/faculty/ankush-soni","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Sonali Gupta - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/sonali-gupta', '### Sonali Gupta - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/sonali-gupta
**Photograph:** https://jklu.edu.in/uploads/faculty_images/sonali-g.webp

#### Biography
With a strong foundation in design education and practice across India and the United Kingdom, Sonali Gupta brings a multidisciplinary perspective to the classroom. She holds a Master of Design (M.Des) from the School of Art and Design, Nottingham Trent University, England and a Bachelor of Design (B.Des) from the Symbiosis Institute of Design, Pune, India. With experience in both academic leadership and creative practice, she is passionate about exploring how design thinking and research can drive innovation, empathy, and impact in diverse contexts. Her approach to teaching blends conceptual exploration with practical application, encouraging students to think critically, prototype boldly, and design responsibly.

#### Education & Academic Background
M.Des, School of Art and Design, Nottingham Trent University – Nottingham, England, 2011
MDes

B.Des, Symbiosis Institute of Design – Pune, India, 2009
Bdes

Summer School, The Royal Central School of Speech & Drama – London, England, 2012
Programme: Summer School', 'Sonali Gupta is Assistant Professor at Institute of Design, JKLU Jaipur. With a strong foundation in design education and practice across India and the United Kingdom, Sonali Gupta brings a multidisciplinary perspective to the classr...', '{"name":"Sonali Gupta","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/sonali-g.webp","profile_url":"https://jklu.edu.in/faculty/sonali-gupta","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Devisha Arunadevi Tiwari - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/devisha-arunadevi-tiwari', '### Dr. Devisha Arunadevi Tiwari - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/devisha-arunadevi-tiwari
**Photograph:** https://jklu.edu.in/uploads/faculty_images/dr-devisha.webp

#### Biography
Dr. Devisha Arunadevi Tiwari holds a PhD in Computer Science and Engineering from the National Institute of Technology (NIT) Patna, India. She also earned an M. Tech in Computer Science and Engineering and a B.E. in Computer Technology from Rashtrasant Tukodoji Maharaj Nagpur University, India. With more than a decade of academic teaching and research experience, her work focuses on emerging areas of computer science, data science, and artificial intelligence. Tiwari is an Axelos Certified Project Manager and has also completed the Data Scientist & AI Engineer Master’s Program from Simplilearn in collaboration with the Apache Alliance under the Apache Software Foundation. Her academic and research interests span across advanced computing technologies, data-driven systems, and innovative applications of artificial intelligence.

#### Education & Academic Background
National Institute of Technology, Patna, 2025
PhD

Focus: Hi-focus cryptography using hybrid chaotic maps for lightweight applications.

Simplilearn Pvt Ltd (Co-developed by IBM, Apache Alliance Partner – Purdue University, Online), 2020
Master Program

Major: Artificial Intelligence & Data Science

Indian Institute of Technology, Madras, 2025
Advanced Certification

Major: AI Engineer & Data Scientist

Rashtrasant Tukodoji Maharaj Nagpur University, 2014
MTech

Major: Computer Science & Engineering

Rashtrasant Tukodoji Maharaj Nagpur University, 2010
BTech

Major: Computer Technology', 'Dr. Devisha Arunadevi Tiwari is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Devisha Arunadevi Tiwari holds a PhD in Computer Science and Engineering from the National Institute of Technology (NIT) Patna, India. She also earned an M....', '{"name":"Dr. Devisha Arunadevi Tiwari","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/dr-devisha.webp","profile_url":"https://jklu.edu.in/faculty/devisha-arunadevi-tiwari","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Satveer Singh - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/satveer-singh', '### Dr. Satveer Singh - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/satveer-singh
**Photograph:** https://jklu.edu.in/uploads/faculty_images/satveer-singh.webp

#### Biography
Dr Satveer Singh holds a PhD from Jawaharlal Nehru University, New Delhi, in the area of Fog-integrated Cloud computing with focus on Fog Device Deployment and IoT Workload Distribution. In his academic career spanning more than 4 years, he has taught Data Structures and Algorithms, Computer Networks, Theory of Computation, Compiler Design, and Cloud and Edge Computing at Engineering institutions in India. His research expertise is anchored around optimal deployment of computing devices and user requests using metaheuristic approaches. His research contributions have been presented in leading national as well as international conferences and published in renowned journals. He has cleared GATE exam for seven times and cleared UGC-JRF entrance test two times. He is currently working as an Assistant Professor in the Institute of Engineering & Technology at JK Lakshmipat University, Jaipur.

#### Education & Academic Background
Jawaharlal Nehru University (JNU), New Delhi
PhD, 2024

Focus: Fog device deployment and IoT workload distribution in Fog-integrated Cloud environment: A Metaheuristic Approach

Sant Longowal Institute of Engineering and Technology (SLIET), Sangrur, Punjab
MTech, 2016

Major: Computer Science and Engineering

Rajasthan Technical University (RTU), Kota, Rajasthan
BTech, 2013

Major: Computer Science and Engineering', 'Dr. Satveer Singh is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr Satveer Singh holds a PhD from Jawaharlal Nehru University, New Delhi, in the area of Fog-integrated Cloud computing with focus on Fog Device Deployment and ...', '{"name":"Dr. Satveer Singh","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/satveer-singh.webp","profile_url":"https://jklu.edu.in/faculty/satveer-singh","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Vishwajeet - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/vishwajeet', '### Vishwajeet - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/vishwajeet
**Photograph:** https://jklu.edu.in/uploads/faculty_images/vishwajeet-new-profile.webp

#### Biography
Mr. Vishwajeet is an Assistant Professor at the Centre for Communication and Critical Thinking, JK Lakshmipat University. His research engages evolutionary literary theory and biocultural criticism, with a focus on how literary texts represent dynamics of power, sexuality, and social competition within specific cultural and historical contexts. He is the author of Research Methodology in Humanities and Social Sciences, a former top-seller on Amazon.in and Evolution in Pair-Bonding: A Critique of Hetero-Socio-Sexual Intercourse, a monograph detailing his MPhil research. His recent publications with Taylor & Francis (Q1) (2026), Peter Lang (2025, 2026), Routledge (2026) Cambridge Scholars Publishing (2025), and Atlantic (2025) engage with sensory studies, diasporic disillusionment, and affect in postcolonial writing.

He has qualified the UGC NET with a 99.65 percentile and is also HPSC 2025 (Asst. Prof) pre-qualified. Alongside his academic work, he is the founder of ‘VP by Vishwajeet,’ an educational web and app-based platform designed to support learners across the nation. He is also a recognized World Record Holder by the IBR.

#### Education & Academic Background
UNIVERSITY OF RAJASTHAN, JAIPUR
PhD in English, 2024-2027

Thesis Title: “The Dialectics of Power and Sexuality: A Philosophy of Literature, Language, and Legacies”

UNIVERSITY OF RAJASTHAN, JAIPUR
MPhil in English, 2023

Dissertation: “Evolution in Pair-bonding: A Critique of Hetero-Socio-Sexual Intercourse”

UNIVERSITY OF RAJASTHAN, JAIPUR
MA in English Literature and Language, 2021

ST. XAVIER’S COLLEGE, JAIPUR
BA (Honours) in English, 2019', 'Vishwajeet is Assistant Professor at Institute of Management, JKLU Jaipur. Mr. Vishwajeet is an Assistant Professor at the Centre for Communication and Critical Thinking, JK Lakshmipat University. His research engages evolutionary lite...', '{"name":"Vishwajeet","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/vishwajeet-new-profile.webp","profile_url":"https://jklu.edu.in/faculty/vishwajeet","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Sushant Pokhriyal - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/sushant-pokhriyal', '### Dr. Sushant Pokhriyal - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/sushant-pokhriyal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/shushant.webp

#### Biography
Dr. Sushant Pokhriyal holds a Ph.D. in Mathematics from Shiv Nadar University, India, with a thesis on invariant subspaces associated with near-isometry and unicellular operators. His research interests span Dynamical Systems, Operator Theory, Applied Harmonic Analysis, and Machine Learning, with a current focus on data-driven modeling and learning of nonlinear dynamical systems. He studies how finite-dimensional nonlinear dynamics can be embedded into infinite-dimensional function spaces, particularly Reproducing Kernel Hilbert Spaces (RKHS), using linear operators such as the Liouville and Koopman operators. A key component of his work is the integration of deep learning techniques to learn operator representations, latent coordinates, and reduced-order models directly from data, enabling scalable and interpretable modeling of complex dynamical processes. His research achievements include the CSIR-JRF (All India Rank 63) and GATE (All India Rank 268) qualifications.

#### Education & Academic Background
Shiv Nadar University, UP, India
2022 – Ph.D. in Mathematics

Advisor: Prof. Sneh Lata

Thesis: Invariant subspaces associated with near-isometry and unicellular operators

Ramjas College, University of Delhi, New Delhi, India
2014 – M.Sc. in Mathematics

Acharya Narendra Dev College, University of Delhi, New Delhi, India
2011 – B.Sc. (Hons.) in Mathematics', 'Dr. Sushant Pokhriyal is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Sushant Pokhriyal holds a Ph.D. in Mathematics from Shiv Nadar University, India, with a thesis on invariant subspaces associated with near-isometry and uni...', '{"name":"Dr. Sushant Pokhriyal","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/shushant.webp","profile_url":"https://jklu.edu.in/faculty/sushant-pokhriyal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Mayank Kumar Kundalwal - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/mayank-kumar-kundalwal', '### Mayank Kumar Kundalwal - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/mayank-kumar-kundalwal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/mayank.webp

#### Biography
Mayank Kumar Kundalwal is an Assistant Professor in the Department of Computer Science and Engineering at JK Lakshmipat University (JKLU), Jaipur. He is currently pursuing his Ph.D. at the Indian Institute of Technology (IIT) Jodhpur, where his research focuses on Machine Learning and Federated Learning, with particular emphasis on statistical heterogeneity, robustness, and privacy-preserving techniques in distributed learning systems. He holds an M.Tech. from NIT Patna and a B.Tech. from Poornima University, Jaipur. His broader research interests span deep learning, federated learning, and privacy-preserving AI, with applications in healthcare and other domains.

#### Education & Academic Background
Indian Institute of Technology, Jodhpur, 2026
PhD

Focus: Machine Learning and Federated Learning

National Institute of Technology, Patna, 2018
MTech

Major: Computer Science and Engineering

Poornima University, Jaipur, 2016
BTech

Major: Computer Science and Engineering', 'Mayank Kumar Kundalwal is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Mayank Kumar Kundalwal is an Assistant Professor in the Department of Computer Science and Engineering at JK Lakshmipat University (JKLU), Jaipur. He is current...', '{"name":"Mayank Kumar Kundalwal","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/mayank.webp","profile_url":"https://jklu.edu.in/faculty/mayank-kumar-kundalwal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Anshu Yadav - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/anshu-yadav', '### Dr. Anshu Yadav - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/anshu-yadav
**Photograph:** https://jklu.edu.in/uploads/faculty_images/anshu.webp

#### Biography
Dr. Anshu Yadav is an Assistant Professor in the Department of Engineering & Technology. She obtained her Ph.D. in Mathematics from the Indian Institute of Technology Delhi in 2024, where her research focused on entropy stable numerical schemes for conservation laws and non-conservative hyperbolic systems.

Her research interests lie in Computational Mathematics, Numerical Analysis, Hyperbolic Partial Differential Equations, Entropy Stable Schemes, Finite Difference Methods, and Scientific Computing. Her work has been published in reputed international journals including the Journal of Scientific Computing, Computers & Mathematics with Applications, and the Journal of Computational Physics.

She believes that effective learning takes place through active interaction between students and teachers. Her teaching philosophy emphasizes conceptual understanding, critical thinking, and encouraging students to participate in discussions during lectures.

Her long-term research goal is to develop efficient and reliable numerical methods for non-conservative hyperbolic partial differential equations while fostering collaborations with researchers working in computational mathematics and scientific computing.

#### Education & Academic Background
Indian Institute of Technology, DELHI, 2024
PhD

Thesis: Entropy Stable Schemes for Conservation Laws and Non-Conservative Hyperbolic Systems

Indian Institute of Technology, ROORKEE, 2017
MSc

CGPA: 8.818/10', 'Dr. Anshu Yadav is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Anshu Yadav is an Assistant Professor in the Department of Engineering & Technology. She obtained her Ph.D. in Mathematics from the Indian Institute of Tech...', '{"name":"Dr. Anshu Yadav","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/anshu.webp","profile_url":"https://jklu.edu.in/faculty/anshu-yadav","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Abhinav Kumar Khorwal - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/abhinav-kumar-khorwal', '### Dr. Abhinav Kumar Khorwal - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/abhinav-kumar-khorwal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/abhinav.webp

#### Biography
Dr. Abhinav holds a PhD from Central University of Rajasthan, Ajmer and Postdoctoral Research from Indian Institute of Technology, Madras, in the area of Experimental Condensed Matter Physics with focus on Magnetic materials, Frustrated magnetism, Magnetic phase transition and Magnetocaloric effect (MCE). His research expertise is anchored around Spin glasses, Critical phenomena and MCE. His research contributions have been presented in leading national as well as international conferences and published in renowned journals like Journal of Alloys and Compounds and Journal of Magnetism and Magnetic Materials. His research and efforts have been recognised through ‘Best Poster Award’ by ISMS-2024’ by CURAJ.

#### Education & Academic Background
Indian Institute of Technology, Madras (June 2025 – May 2026)
Postdoctoral Research Associate

Focus: Valorization of Waste and Decarbonization of Blast Furnace

Central University of Rajasthan, Ajmer (Aug 2019 – Jan 2025)
Ph.D.

Topic: Physical Properties of Mn-based Full Heusler Alloys

University of Rajasthan, Jaipur (2012 – 2014)
M.Sc. - Physics

Major: Electronics and Communications', 'Dr. Abhinav Kumar Khorwal is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Abhinav holds a PhD from Central University of Rajasthan, Ajmer and Postdoctoral Research from Indian Institute of Technology, Madras, in the area of Experi...', '{"name":"Dr. Abhinav Kumar Khorwal","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/abhinav.webp","profile_url":"https://jklu.edu.in/faculty/abhinav-kumar-khorwal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Suprita Talnikar - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/suprita-talnikar', '### Suprita Talnikar - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/suprita-talnikar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/jklu-faculty-dummy-s.webp

#### Biography
Dr Suprita Talnikar is an Assistant Professor of Mathematics at the Institute of Engineering & Technology, JK Lakshmipat University, Jaipur. She holds a PhD in Computer Science from the Indian Statistical Institute (ISI), Kolkata, where her doctoral research focused on theoretical cryptography. Her research primarily concerns provable security in classical symmetric-key cryptography and authenticated encryption, with emerging interests in post-quantum symmetric-key cryptography and robust cryptography, and applied interests in secret sharing, IoT security, blockchain, privacy-preserving machine learning and AI security. She has held post-doctoral research positions at Radboud University, Kyushu University and the Indian Statistical Institute, and has published in venues including ASIACRYPT, EUROCRYPT, IACR Transactions on Symmetric Cryptology, Designs, Codes and Cryptography, and Advances in Mathematics of Communications. She is also an Institute Medallist and rank holder in M.Sc. Mathematics from VNIT Nagpur.

#### Education & Academic Background
Indian Statistical Institute, Kolkata
PhD in Computer Science, July 2016 – January 2023

Visvesvaraya National Institute of Technology (VNIT), Nagpur
M.Sc. in Mathematics, July 2013 – June 2015

Institute Medallist (Rank 1)

Dr. Ambedkar College, RTM Nagpur University
B.Sc. in Physics, Computer Science and Mathematics, July 2011 – June 2013', 'Suprita Talnikar is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr Suprita Talnikar is an Assistant Professor of Mathematics at the Institute of Engineering & Technology, JK Lakshmipat University, Jaipur. She holds a PhD in ...', '{"name":"Suprita Talnikar","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/jklu-faculty-dummy-s.webp","profile_url":"https://jklu.edu.in/faculty/suprita-talnikar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Shobha Mangal - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/shobha-mangal', '### Shobha Mangal - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/shobha-mangal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/shobha.webp

#### Biography
Ms. Shobha Mangal submitted her Ph.D. thesis at the LNM Institute of Information Technology (LNMIIT), Jaipur, in the area of computational finance. Her doctoral research focuses on the development and analysis of efficient, higher-order numerical methods for solving generalized, fractional, and jump-diffusion option pricing models. She completed her master''s degree from the Indian Institute of Technology (IIT) Gandhinagar. During her M.Sc., she qualified CSIR-NET, JRF, and GATE, and was subsequently awarded the CSIR-JRF fellowship to pursue her doctoral studies. She has presented her research at reputed international conferences, including those held at IIT Ropar and South Asian University. Her current research interests lie in numerical analysis and higher-order finite difference methods, with applications to option pricing models such as time-fractional models, partial integro-differential jump-diffusion models, and regime-switching models. Alongside her research, Ms. Mangal has served as a Teaching Assistant at LNMIIT, mentoring undergraduate students in Real Analysis, Complex Analysis, Ordinary and Partial Differential Equations, and Linear Algebra.

#### Education & Academic Background
LNMIIT, Jaipur
PhD, Submitted

Focus: Efficient and accurate numerical methods and their analysis for solving generalized, fractional, and jump-diffusion option pricing models

IIT Gandhinagar
M.Sc., 2019

Major: Mathematics

University of Kota
B.Sc., 2017

Major: Physics, Chemistry, Mathematics', 'Shobha Mangal is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Ms. Shobha Mangal submitted her Ph.D. thesis at the LNM Institute of Information Technology (LNMIIT), Jaipur, in the area of computational finance. Her doctoral...', '{"name":"Shobha Mangal","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/shobha.webp","profile_url":"https://jklu.edu.in/faculty/shobha-mangal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Ashutosh Kumar - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/ashutosh-kumar', '### Ashutosh Kumar - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/ashutosh-kumar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/ashutosh-pic.webp

#### Biography
Mr. Ashutosh Kumar is an Assistant Professor in the Department of Computer Science and Engineering, JK Lakshmipat University, Jaipur. He has about ten years of teaching and four years of research experience. He completed his B.E. in Computer Science and Engineering from Rajiv Gandhi Prodyogiki Vishwavidyalaya, Bhopal in 2010, and an M.Tech in Information Technology (Networking) from VIT University, Vellore, in 2012. He is pursuing his Ph.D. (Thesis Submitted) from the Indian Institute of Information Technology Allahabad (IIITA) where his research focuses on IoT device security auditing and secure communication techniques. His broader research interests span Cybersecurity, IoT Security, Network Security, and Penetration Testing, with particular emphasis on vulnerability assessment and security auditing of connected devices. As part of his doctoral research, he was awarded a six-month Erasmus+ research exchange grant in 2025 and worked as a Researcher at Technische Hochschule Mittelhessen (THM), Germany, fostering international collaboration in the area of IoT Security. His research contributions have been published in reputed international journals and conferences, including IEEE and ACM venues. He has also discovered multiple high-severity vulnerabilities in consumer routers, resulting in the assignment of five CVEs by MITRE.

#### Education & Academic Background
Indian Institute of Information Technology Allahabad
PhD (Thesis Submitted), 2026

Focus: IoT Device Security Audit and Secure Communication Technique

VIT University Vellore
MTech, 2012

Major: Information Technology (Networking)

RGPV Bhopal
BE, 2010

Major: Computer Science and Engineering', 'Ashutosh Kumar is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Mr. Ashutosh Kumar is an Assistant Professor in the Department of Computer Science and Engineering, JK Lakshmipat University, Jaipur. He has about ten years of ...', '{"name":"Ashutosh Kumar","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/ashutosh-pic.webp","profile_url":"https://jklu.edu.in/faculty/ashutosh-kumar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Krishna Chaitanya Solasa - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/krishna-chaitanya-solasa', '### Dr. Krishna Chaitanya Solasa - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/krishna-chaitanya-solasa
**Photograph:** https://jklu.edu.in/uploads/faculty_images/krishna.webp

#### Biography
Krishna Chaitanya Solasa received his PhD from the École Centrale School of Engineering at Mahindra University, Hyderabad, India, where he investigated the tribological behaviour of wear-resistant metal nitride coatings. His earlier research during his master’s studies at the University of Nevada, Las Vegas, and the University at Buffalo focused on energy materials, smart and functional materials, and biomaterials. His research interests include tribology, spectroscopy, materials science and materials characterization, with an emphasis on establishing structure-property-performance relationships of materials for mechanical, manufacturing, functional, and energy-related applications.

#### Education & Academic Background
École Centrale School of Engineering, Mahindra University, Hyderabad, India
PhD, 2026

Thesis title: Tribology of Wear-Resistant Metal Nitride Coatings: A Micro-Raman Spectroscopic Study

University of Nevada, Las Vegas, USA
Master of Science, 2021

Major: Mechanical Engineering

State University of New York at Buffalo, USA
Master of Science, 2014

Major: Mechanical Engineering

Indian Institute of Information Technology, Design and Manufacturing, Jabalpur, India
BTech, 2012

Major: Mechanical Engineering', 'Dr. Krishna Chaitanya Solasa is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Krishna Chaitanya Solasa received his PhD from the École Centrale School of Engineering at Mahindra University, Hyderabad, India, where he investigated the trib...', '{"name":"Dr. Krishna Chaitanya Solasa","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/krishna.webp","profile_url":"https://jklu.edu.in/faculty/krishna-chaitanya-solasa","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Azhar Ahmed Sheikh - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/azhar-ahmed-sheikh', '### Azhar Ahmed Sheikh - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/azhar-ahmed-sheikh
**Photograph:** https://jklu.edu.in/uploads/faculty_images/azhar-ahmed-pic.webp

#### Biography
Dr Azhar A. Sheikh holds a PhD from Mohanlal Sukhadia University, Udaipur (Raj), in the area of commerce with a focus on financial statement analysis. Over a decade of experience in academia, he has taught Cost Accounting, Corporate Accounting, Business Statistics, Banking & Fintech courses at reputed Business schools in India. His research expertise is anchored around Financial Statement Analysis, Sustainable Finance, and Earnings Management. His research contributions have been presented in leading national as well as international conferences and published in renowned journals.

#### Education & Academic Background
Mohanlal Sukhadia University, Udaipur (Raj)
PhD, 2019

Focus: Financial Statement Analysis using DEA

Mohanlal Sukhadia University, Udaipur (Raj)
Master of Finance & Control (MFC), 2010

Major: Finance

Mohanlal Sukhadia University, Udaipur (Raj)
M.COM., 2020

Major: Accountancy and Statistics

Mohanlal Sukhadia University, Udaipur (Raj)
BBM, 2008

Major: Management', 'Azhar Ahmed Sheikh is Assistant Professor at Institute of Management, JKLU Jaipur. Dr Azhar A. Sheikh holds a PhD from Mohanlal Sukhadia University, Udaipur (Raj), in the area of commerce with a focus on financial statement analysis. Over a de...', '{"name":"Azhar Ahmed Sheikh","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/azhar-ahmed-pic.webp","profile_url":"https://jklu.edu.in/faculty/azhar-ahmed-sheikh","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Manju Rana - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/manju-rana', '### Dr. Manju Rana - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/manju-rana
**Photograph:** https://jklu.edu.in/uploads/faculty_images/manju-rana.webp

#### Biography
Dr. Manju Rana is a research-focused academic and technology professional with over 10 years of combined experience across academia, research, industry, and entrepreneurship. She completed her Ph.D. in Electronics & Communication Engineering from NIT Kurukshetra in 2025, following an M.Tech. in Information & Communication Technology from Guru Gobind Singh Indraprastha University and a B.Tech. from Banasthali University. Dr. Rana has established a strong research profile with multiple SCIE-indexed journal publications and IEEE conference papers in wearable sensor technology, sports performance analytics, and machine learning. She was recognized among the Top 20 Innovations at GITEX Technology Week 2016 and has qualified GATE in both 2014 and 2016. Her unique blend of academic excellence, research expertise, industry exposure, and leadership in emerging technologies makes her a well-rounded educator and researcher in the field of engineering and data-driven sports analytics.

#### Education & Academic Background
National Institute of Technology Kurukshetra
PhD, 2025

Title of the Thesis: Wearable Inertial Sensors and Machine Learning based Kinematic Analysis in Sports

Guru Gobind Singh Indraprastha University
MTech, 2018

Major: Electronics & Communication Engineering

Banasthali University
BTech, 2011

Major: Electronics & Communication Engineering', 'Dr. Manju Rana is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Manju Rana is a research-focused academic and technology professional with over 10 years of combined experience across academia, research, industry, and ent...', '{"name":"Dr. Manju Rana","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/manju-rana.webp","profile_url":"https://jklu.edu.in/faculty/manju-rana","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Rohit Singh - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/rohit-singh', '### Dr. Rohit Singh - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/rohit-singh
**Photograph:** https://jklu.edu.in/uploads/faculty_images/rohit-singh.webp

#### Biography
Dr. Rohit Singh is an Assistant Professor in the Institute of Engineering and Technology at JK Lakshmipat University (JKLU), Jaipur. He holds a Ph.D. in Computer Science and Engineering from Dr B R Ambedkar National Institute of Technology (NIT) Jalandhar, where his doctoral research focused on secure authentication and communication in IoT environments. He earned his M.Tech. in Computer Science and Engineering from NIT Hamirpur and B.Tech. in Information Technology from IIET Bareilly. Before joining JKLU, he served as an Assistant Professor (Senior Scale) at Manipal University Jaipur. His research interests include Security and Privacy, Internet of Things (IoT), Artificial Intelligence, and Machine Learning, with a particular focus on secure IoT communication, authentication, threat detection, and privacy-preserving technologies. His research contributions span peer-reviewed journals, conferences, book chapters, and patents, with applications in healthcare security, smart systems, and blockchain-based threat detection. Alongside research, he is actively involved in student mentoring, internship coordination, and entrepreneurial initiatives, contributing to student learning, innovation, and professional development.

#### Education & Academic Background
Dr B R Ambedkar National Institute of Technology, Jalandhar, 2025
PhD

Focus: Security Enhancement in IoT Environment through Secure Authentication and Secure Communication

National Institute of Technology, Hamirpur, 2012
MTech

Major: Computer Science and Engineering

Uttar Pradesh Technical University, Lucknow, 2009
BTech

Major: Information Technology', 'Dr. Rohit Singh is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Rohit Singh is an Assistant Professor in the Institute of Engineering and Technology at JK Lakshmipat University (JKLU), Jaipur. He holds a Ph.D. in Compute...', '{"name":"Dr. Rohit Singh","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/rohit-singh.webp","profile_url":"https://jklu.edu.in/faculty/rohit-singh","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Anamika Satrawala - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/anamika-satrawala', '### Dr. Anamika Satrawala - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/anamika-satrawala
**Photograph:** https://jklu.edu.in/uploads/faculty_images/anamika-satrawala.webp

#### Biography
Dr. Anamika Satrawala holds a PhD from Malaviya National Institute of Technology, Jaipur, in the area of Computer Science and Engineering with focus on Internet of Vehicles. In her academic career spanning more than 3 years, she has taught C programming, Object Oriented Programming, Web Application Development, Signals and Systems and Operating Systems. Her research is focussed mainly in the domain of Internet of Things. Her research contributions have been presented in leading national as well as international conferences and published in renowned journals. She is currently working in the Institute of Engineering and Technology, JK Lakshmipat University, Jaipur.

#### Education & Academic Background
Malaviya National Institute of Technology, Jaipur, Rajasthan, 2024
PhD

Focus: Adaptive Model for Driver Behaviour Analysis in IoV

Malaviya National Institute of Technology, Jaipur, Rajasthan, 2016
MTech

Major: Computer Science and Engineering

JIET School of Engineering and Technology for Girls(JIETSETG), Jodhpur, Rajasthan, 2012
BTech

Major: Computer Science and Engineering', 'Dr. Anamika Satrawala is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Anamika Satrawala holds a PhD from Malaviya National Institute of Technology, Jaipur, in the area of Computer Science and Engineering with focus on Internet...', '{"name":"Dr. Anamika Satrawala","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/anamika-satrawala.webp","profile_url":"https://jklu.edu.in/faculty/anamika-satrawala","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Monika Soni - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/monika-soni', '### Dr. Monika Soni - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/monika-soni
**Photograph:** https://jklu.edu.in/uploads/faculty_images/monika-soni.webp

#### Biography
Dr. Monika Soni holds a Ph.D. in Carbon Management from Mohanlal Sukhadia University. With a stellar academic record as a gold medalist in both BBM and MBA, she has been an Assistant Professor in the OB/HR area, teaching courses such as Human Resource Management and Organisational Behaviour at reputed institutions. Her research expertise lies in Human Resource Management and Organisational Behavior, with a focus on transformational leadership and pro-environmental practices in organizations. Her work has been published in prestigious ABDC-category journals, and she has presented at leading national and international conferences.

Recognized for her contributions, she has completed the Faculty Development Programme at IIM Ahmedabad, an HR Analytics certification from IIM Rohtak, and a certification in SMART PLS 4 software. Dr. Soni&rsquo;s teaching pedagogy emphasizes interactive and experiential learning through case studies, role plays, group discussions, and technology-based analytics tools to foster practical understanding and application

Read More

#### Education & Academic Background
Mohanl Lal Sukhadia University, 2018
PhD

Focus: Sustainable Leadership and Carbon Trading Practices

R.A. Podar Institute of Management, 2011
MBA

Major: Organisation Behaviour/ Human Resource Management', 'Dr. Monika Soni is Assistant Professor at Institute of Management, JKLU Jaipur. Dr. Monika Soni holds a Ph.D. in Carbon Management from Mohanlal Sukhadia University. With a stellar academic record as a gold medalist in both BBM and MBA, she...', '{"name":"Dr. Monika Soni","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/monika-soni.webp","profile_url":"https://jklu.edu.in/faculty/monika-soni","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Devendra Bhavsar - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/devendra-bhavsar', '### Devendra Bhavsar - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/devendra-bhavsar
**Photograph:** https://jklu.edu.in/uploads/faculty_images/deepak.webp

#### Biography
Mr. Devendra Bhavsar is Assistant Professor in the Department of Computer Science Engineering. He did his M. Tech. in Computer Science & Engineering from IIT Bombay in 2009, and B.E. in Computer Science from Ujjain Engineering College Ujjain in 2006. He has over 15 years of academic experience. He is pursuing his Ph.D. in the area of Big Data Analytics. He is CISCO Certified Academy Instructor (CCAI) from CISCO. He has published several research papers in refereed International and National journals (ESCI/Scopus indexed/Web of science/UGC indexed) and conference proceedings. During his academic career, he has held various administrative positions such as Academic Coordinator IT, CISCO Networking Academy In-charge, Chief Warden, member of Anti-ragging committee, member of Library committee Sports Club In-charge etc.

He has actively participated in various conferences and workshops. He has appointed as paper setter and an external examiner for the viva-voce exams of B.Tech/M.Tech students at various universities. Prior to joining JK Lakshmipat University, Jaipur he was associated with Govt. Ujjain Engineering College Ujjain and ICFAI University Dehradun.

Read More

#### Education & Academic Background
Indian Institute of Technology, Bombay, 2009
MTech

Major: Computer Science and Engineering

 Government Engineering College Ujain, 2006
B.E.

Major: Computer Science and Engineering', 'Devendra Bhavsar is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Mr. Devendra Bhavsar is Assistant Professor in the Department of Computer Science Engineering. He did his M. Tech. in Computer Science & Engineering from IIT Bo...', '{"name":"Devendra Bhavsar","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/deepak.webp","profile_url":"https://jklu.edu.in/faculty/devendra-bhavsar","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Divanshu Jain - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/divanshu-jain', '### Divanshu Jain - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/divanshu-jain
**Photograph:** https://jklu.edu.in/uploads/faculty_images/divanshu-jain.webp

#### Biography
Mr. Divanshu Jain is currently working as Assistant Professor in the Department of Electronics & Communication Engineering. He did his M.E. in Communication Engineering from BITS Pilani, Pilani Campus in 2011, and B.E. in Electronics and Communication Engineering from Rajasthan University in 2008. He has over 14 years of academic experience. He is pursuing his Ph.D. in the area of Antenna Designing and Internet of Things. He has published several research papers in refereed International/National journals and conference proceedings. He has four patents published by Government of India.

At JKLU, He has worked in various academic and non-academic committees such as IET Result Moderation committee, Alumni Coordinator, IET student farewell Committee, Fraternity Club, EEE Curriculum Committee, Community Development Committee etc.

Earlier, He has taken the students to various industry visits such as, Maruti Suzuki India Limited, Gurgaon, Aksh OptiFibre Ltd, Reengus, Advanced Level Telecom Training Centre (ALTTC), Noida, Himachal Futuristic Communications Ltd. (HFCL), Goa, Neosol Gurgaon etc. He is working on various ranking platforms for JKLU such as NAAC, NIRF, THE ranking, India Today, Career360 etc.

He has appointed as paper setter at various reputed universities.  He is also very much devoted to Community Services; he was active member from 2013 to 2021 for Community services through JKLU Community Development Club. He is also awarded from Jaipur Nagar Nigam Heritage in year 2021. Also at the time of COVID-19, He was serving for the society through Elder Care Helpline and Samarth Foundation. It was a life mesmerizing experience to serve the society in the tough situation.

He is also helping the school students or nurturing them in project making through JKLU ATAL Incubation centre, JKLU. He was also the project evaluator in Toycathon-2021 organised by Ministry of Education&rsquo;s Innovation Cell and AICTE.

Read More

#### Education & Academic Background
Birla Institute of Technology and science, Pilani, 2011
Master of Engineering (M.E.)

Communication Engineering

Rajasthan University, Jaipur, 2008
Bachelor of Engineering (B.E)

Electronics and Communication Engineering', 'Divanshu Jain is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Mr. Divanshu Jain is currently working as Assistant Professor in the Department of Electronics & Communication Engineering. He did his M.E. in Communication Eng...', '{"name":"Divanshu Jain","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/divanshu-jain.webp","profile_url":"https://jklu.edu.in/faculty/divanshu-jain","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Riya Sureka - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/riya-sureka', '### Dr. Riya Sureka - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/riya-sureka
**Photograph:** https://jklu.edu.in/uploads/faculty_images/Riya Sureka.webp

#### Biography
Dr. Riya Sureka holds a Ph.D. from Malaviya National Institute of Technology, Jaipur, in the area of Behavioral Finance and Financial Technology. In her academic career spanning several years, she has taught Financial Accounting, Financial Markets, Financial Systems, and Investments at leading institutions. Her research expertise is centered on Behavioral Finance, Financial Technology, and Bibliometric Analysis.

Her research contributions have been presented at prominent national and international conferences and published in leading ABDC A and B-category journals. Dr. Sureka''s work has been recognized in the prestigious ABDC 2019 Author Rankings and P-Ranking 2020, and she has received accolades such as the UGC Junior Research Fellowship and the Venus International Women Researcher Award. She is currently an Assistant Professor at the Institute of Management, J.K. Lakshmipat University, Rajasthan.

#### Education & Academic Background
Malaviya National Institute Of Technology, 2023
PhD

Focus: Behavioural finance aspects of Capital Budgeting practices among SMEs

Symbiosis, 2017
PGSBM

Major: Human Resource Management

GNOU, 2017
M.COM

Major: Finance

Gauhati University, 2015
B.COM

Major: Management', 'Dr. Riya Sureka is Assistant Professor at Institute of Management, JKLU Jaipur. Dr. Riya Sureka holds a Ph.D. from Malaviya National Institute of Technology, Jaipur, in the area of Behavioral Finance and Financial Technology. In her academi...', '{"name":"Dr. Riya Sureka","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/Riya Sureka.webp","profile_url":"https://jklu.edu.in/faculty/riya-sureka","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Surbhi Chhabra - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/surbhi-chhabra', '### Dr. Surbhi Chhabra - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/surbhi-chhabra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/surbhi-chhabra.webp

#### Biography
Dr. Surbhi Chhabra holds a PhD from The LNM Institute of Information Technology, Jaipur, in Electronics and Communication Engineering with focus on Security of 128-Bit AES IP Core by using RTL Hardware Obfuscation Techniques. She received her Bachelor of Technology in 2014, and Master of Technology in 2016. Currently, she is working as Assistant Professor in the Institute of Engineering and Technology (Department of Computer Science and Engineering) at JK Lakshmipat University, Jaipur. Prior to joining JKLU, she was a hardware security consultant at Data Security Council of India. She has published and reviewed many papers in refereed journals, magazines, book chapters, and recognized conferences. Her research interests include Digital System Design using FPGAs, Hardware Security, Hardware Obfuscation for Cryptosystems, and Physical Unclonable Functions.

#### Education & Academic Background
The LNM Institute of Information Technology, Jaipur, 2023
Ph.D

Focus: Enhanced Security and Protection of 128-Bit AES IP Core by using RTL Hardware Obfuscation Techniques with Minimal Design Overheads

 The LNM Institute of Information Technology, Jaipur, 2016
MTech

Major: Electronics and Communication Engineering

Marudhar Engineering College, Bikaner, 2014
BTech

Major: Electronics and Communication Engineering', 'Dr. Surbhi Chhabra is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Surbhi Chhabra holds a PhD from The LNM Institute of Information Technology, Jaipur, in Electronics and Communication Engineering with focus on Security of ...', '{"name":"Dr. Surbhi Chhabra","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/surbhi-chhabra.webp","profile_url":"https://jklu.edu.in/faculty/surbhi-chhabra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Supriya Mishra - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/supriya-mishra', '### Supriya Mishra - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/supriya-mishra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/supriya-mishra.webp

#### Biography
Ms. Supriya is pursuing Ph.D from NIT, Surat in the field of databases with a focus on spatial data management. Prior to academia, she has an experience of working as software engineer at a product based company. Her research interest are spatial data management, ML in databases.

#### Education & Academic Background
NIT Surat
PhD, (Pursuing)

Focus: Spatial Data Management

NIT Bhopal, 2018
MTech

Major: CSE with specialization in Computer Networking

 JNU Jodhpur, 2015
BTech

Major: CSE', 'Supriya Mishra is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Ms. Supriya is pursuing Ph.D from NIT, Surat in the field of databases with a focus on spatial data management. Prior to academia, she has an experience of work...', '{"name":"Supriya Mishra","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/supriya-mishra.webp","profile_url":"https://jklu.edu.in/faculty/supriya-mishra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Manushi Gupta - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/manushi-gupta', '### Dr. Manushi Gupta - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/manushi-gupta
**Photograph:** https://jklu.edu.in/uploads/faculty_images/manushi-gupta.webp

#### Biography
Dr. Manushi Gupta completed her PhD under Prof. Santwana Mukhopadhyay at IIT (BHU), Varanasi. She holds a B.Sc. (Hons.) and M.Sc. in Mathematics from Delhi University. As an accomplished researcher, she has published five papers as a first author and co-authored three others, focusing on Mathematical Modelling of Coupled Thermomechanical Problems. Manushi has also worked as an online tutor and subject matter expert at Trivium Education Services. She believes in composite learning and thinks of teaching as a mutual process of knowledge exchange between students and teachers. She sees herself as a competent faculty member and an aspiring researcher in future.

#### Education & Academic Background
Indian Institute of Technology (BHU), Varanasi, 2021
Ph.D.

Focus: Mathematical Aspects of Some Non-Conventional Thermoelastic Models

Ramjas College, Delhi University, 2014
MSc

Major: Mathematics

Lady Shri Ram College for Women, Delhi University, 2012
BSc (Hons)

Major: Mathematics', 'Dr. Manushi Gupta is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Manushi Gupta completed her PhD under Prof. Santwana Mukhopadhyay at IIT (BHU), Varanasi. She holds a B.Sc. (Hons.) and M.Sc. in Mathematics from Delhi Univ...', '{"name":"Dr. Manushi Gupta","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/manushi-gupta.webp","profile_url":"https://jklu.edu.in/faculty/manushi-gupta","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Gaurav Mani Khanal - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/gaurav-mani-khanal', '### Dr. Gaurav Mani Khanal - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/gaurav-mani-khanal
**Photograph:** https://jklu.edu.in/uploads/faculty_images/gaurav-mani.webp

#### Biography
Dr. Gaurav Mani Khanal is Assistant Professor in the Department of Electronics Engineering at the Institute of Engineering and Technology, JKLU. He has more than 5 years of teaching and research experience in India and Abroad. He completed PhD in Electronics Engineering with focus on Modelling, Fabrication and Application (system development) of novel nanoelectronics device (Memristor) for low power brain inspired electronics system design, from the University of Rome Tor Vergata, Rome, Italy. Dr. Gaurav have hands- on experience on electronics device modeling and circuit design using SPICE and digital system design and synthesis using VERILOG HDL.

Prior to joining the JKLU, he worked as Assistant Professor and Co-coradinator semiconductor research centre at Punjab Engineering College (Deemed to be University), Chandigarh, and also worked as post doctoral research fellow with Professor Gian Carlo Caradrillli&rsquo;s The Hardware Architecture for Digital Signal Processing Lab located in the Department of Electronic Engineering of University of Rome Tor Vergata.

Dr. Gaurav has expertise in Memristor/Resistive switching device design, modeling, fabrication and characterization. He is an expert user of Spice tools for modeling of CMOS as well as beyond CMOS devices and circuits. He has published two books on VLSI design and has more than more than 12 research articles in the area of Memristor, VLSI design and novel nano-electronics and MEMS devices. He along with Semiconductor research centre team headed by Prof Arun Kumar Singh had organized two  7 days hands on workshops fully sponsored by SERB and DST GOI on Semiconductor devices design modeling, fabrication and characterization.

Recently his Project as (CO-PI) Titled &ldquo;Memristor- FPGA hybrid hardware system for brain inspired analog computing&rdquo; has received Funding from Ministry of Electronics & Information Technology (MeitY) under Chips to Start-up (C2S) programme. The project is in collaboration with Dr Arun Kumar Singh (PI) Professor and Co-coordinator of Semiconductor Research Centre, Department of ECE, Punjab Engineering College, Chandigarh. Technical collaborators for the projects are Sankalp Semiconductor an HCL Tech Company and Professor Gian Carlo Caradrilli&rsquo;s Hardware Architectures for Digital Signal Processing Lab, Department of Electronics Engineering, University of Rome &ldquo;Tor Vergata&rdquo;, Rome, IT. Duration: 5 years (Starting 2023) Total Amount: 81 Lakh INR

Read More

#### Education & Academic Background
University of Tor Vergata, Rome, Italy, 2017
PhD

Electronics Engineering

Polytechnic University of Turin, Italy, 2013
Advance Master

Major: Wireless Systems and Related Technology

Liverpool John Moores University U.K., 2010
M.S.

Major: Microelectronics and System Design

Bundelkhand University, 2006
BTech

Major: ECE', 'Dr. Gaurav Mani Khanal is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Gaurav Mani Khanal is Assistant Professor in the Department of Electronics Engineering at the Institute of Engineering and Technology, JKLU. He has more tha...', '{"name":"Dr. Gaurav Mani Khanal","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/gaurav-mani.webp","profile_url":"https://jklu.edu.in/faculty/gaurav-mani-khanal","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Rabia Kamra - Assistant Professor (Institute of Engineering & Technology)', 'https://jklu.edu.in/faculty/rabia-kamra', '### Dr. Rabia Kamra - Assistant Professor
**Institute:** Institute of Engineering & Technology
**Official Profile:** https://jklu.edu.in/faculty/rabia-kamra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/rabia-kamra.webp

#### Biography
Dr. Rabia Kamra holds a PhD in Mathematics from the Indian Institute of Technology (IIT) Delhi, specializing in Numerical Analysis and Parallel Computing. Her research focuses on developing parallel algorithms for solving large-scale linear systems with special structures and properties. She has published high-quality research papers in internationally renowned journals. With over six years of teaching experience, she has served as an Assistant Professor at Punjab Engineering College (Deemed to be University), Chandigarh, NIT Delhi and currently contributes to the Institute of Engineering and Technology at JK Lakshmipat University, Jaipur

#### Education & Academic Background
Indian Institute of Technology, Delhi, 2017
Ph.D.

Focus: Parallel Computation of Diagonally Dominant Linear Systems

 Punjab University, Chandigarh, 2010
MSc (Hons.)

Major: Mathematics

 Punjab University, Chandigarh, 2007
BSc

Major: Physics, Chemistry, Mathematics', 'Dr. Rabia Kamra is Assistant Professor at Institute of Engineering & Technology, JKLU Jaipur. Dr. Rabia Kamra holds a PhD in Mathematics from the Indian Institute of Technology (IIT) Delhi, specializing in Numerical Analysis and Parallel Computing. Her r...', '{"name":"Dr. Rabia Kamra","designation":"Assistant Professor","institute":"Institute of Engineering & Technology","email":"","image":"https://jklu.edu.in/uploads/faculty_images/rabia-kamra.webp","profile_url":"https://jklu.edu.in/faculty/rabia-kamra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Abhishek Meena - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/abhishek-meena', '### Abhishek Meena - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/abhishek-meena
**Photograph:** https://jklu.edu.in/uploads/faculty_images/abhishek-meena.webp

#### Biography
Abhishek Meena is a graduate from National Institute of Design, Ahmedabad in Furniture and Interior design with over two and half years of academic experience and more than seven years of industrial and entrepreneurial expertise. His teaching philosophy emphasizes Design Thinking, creativity, and critical problem-solving, combining hands-on experiential learning with theoretical insights to equip students for real-world challenges.

Abhishek has taught a range of courses, including Interaction with Materials, Workshop Skills and Manufacturing Processes, Elements of Form, Nature and Form, Simple Product Design, and Technically Complex Products. His industry experience adds depth and relevance to his teaching, helping students bridge the gap between academic concepts and professional practice.

Dedicated to mentoring, he fosters an approachable and empathetic environment, offering personalized guidance on design portfolios, internships, and career planning. With a passion for nurturing curiosity and innovation, Abhishek aims to inspire students to think critically and creatively, shaping them into confident and capable designers.

Read More

#### Education & Academic Background
NID Ahmedabad, 2016
B.Des

Major: Furniture and Interior Design', 'Abhishek Meena is Assistant Professor at Institute of Design, JKLU Jaipur. Abhishek Meena is a graduate from National Institute of Design, Ahmedabad in Furniture and Interior design with over two and half years of academic experience a...', '{"name":"Abhishek Meena","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/abhishek-meena.webp","profile_url":"https://jklu.edu.in/faculty/abhishek-meena","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Yash Bahadur Raizada - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/yash-bahadur-raizada', '### Yash Bahadur Raizada - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/yash-bahadur-raizada
**Photograph:** https://jklu.edu.in/uploads/faculty_images/yash-bahadur.webp

#### Biography
Yash is a design professional with over 7 years of experience in the corporate and public sectors, coupled with 5+ years in design academia. Throughout his career, he has collaborated with prominent organizations, including the Government of Rajasthan and the Government of Bihar, on various grassroots-level awareness campaigns and public sector projects. These initiatives encompassed advertising, media management, and procurement. Yash''s expertise lies in data-driven design, information visualization, campaign design, and management.

#### Education & Academic Background
International Forensic Sciences Institute, 2017
PG Diploma in Forensic Science and Forensic Photography

Focus: Forensic Photography

 Times Pro, 2015
PG Diploma in Banking and Marketing

Focus: Banking and Marketing

Punjab Technical University, 2014
B.Sc Multimedia

Major: Animation

Seagull Institute of Gaming and Animation, 2008
Specialisation in Animation Programme

Major: Animation', 'Yash Bahadur Raizada is Assistant Professor at Institute of Design, JKLU Jaipur. Yash is a design professional with over 7 years of experience in the corporate and public sectors, coupled with 5+ years in design academia. Throughout his care...', '{"name":"Yash Bahadur Raizada","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/yash-bahadur.webp","profile_url":"https://jklu.edu.in/faculty/yash-bahadur-raizada","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Amitanshu Rajesh Shrivastav - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/amitanshu-rajesh-shrivastav', '### Amitanshu Rajesh Shrivastav - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/amitanshu-rajesh-shrivastav
**Photograph:** https://jklu.edu.in/uploads/faculty_images/amitanshu-rajesh-shrivastav.webp

#### Biography
Amitanshu Shrivastava is an Assistant Professor at the JKLU Institute of Design, with over a decade of expertise in product design, creative storytelling, and education. He is passionate about merging traditional Indian crafts with modern design principles to create innovative and engaging solutions. A significant focus of his work is the design and development of educational games and puzzles, which inspire curiosity, foster learning, and encourage creative problem-solving among both children and adults.

As the founder of Ubiquitous Objects , Amitanshu has led diverse projects that celebrate cultural heritage, innovation, and play. His work often involves creating meaningful experiences that bridge the gap between design and education, making learning an engaging and enjoyable journey. Through his games and puzzles, he seeks to simplify complex concepts, promote critical thinking, and connect learners with the joy of discovery.

In his academic role, Amitanshu is deeply committed to mentoring future designers, helping them explore the intersections of culture, creativity, and functionality. He believes in the transformative power of design to solve real-world problems and create impact. His dedication to playful learning, combined with his rich professional experience, makes him a key contributor to the fields of design education and creative exploration.

Read More

#### Education & Academic Background
Indian Institute of Crafts and Design , Jaipur
B.des in Product Design', 'Amitanshu Rajesh Shrivastav is Assistant Professor at Institute of Design, JKLU Jaipur. Amitanshu Shrivastava is an Assistant Professor at the JKLU Institute of Design, with over a decade of expertise in product design, creative storytelling, and e...', '{"name":"Amitanshu Rajesh Shrivastav","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/amitanshu-rajesh-shrivastav.webp","profile_url":"https://jklu.edu.in/faculty/amitanshu-rajesh-shrivastav","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Binil Mohan - Assistant Professor (Institute of Design)', 'https://jklu.edu.in/faculty/binil-mohan', '### Binil Mohan - Assistant Professor
**Institute:** Institute of Design
**Official Profile:** https://jklu.edu.in/faculty/binil-mohan
**Photograph:** https://jklu.edu.in/uploads/faculty_images/binil-new-pic.webp

#### Biography
Binil Mohan is an academic working at the intersection of design, systems and crafts.

#### Education & Academic Background
Ashoka University, 2020
Fellowship

Focus: Philanthropic Models in Indian Crafts Sector

NIFT, New Delhi, 2008
MFM

Major: Fashion

IITTM, Gwalior, 2006
BTM

Major: Tourism', 'Binil Mohan is Assistant Professor at Institute of Design, JKLU Jaipur. Binil Mohan is an academic working at the intersection of design, systems and crafts.', '{"name":"Binil Mohan","designation":"Assistant Professor","institute":"Institute of Design","email":"","image":"https://jklu.edu.in/uploads/faculty_images/binil-new-pic.webp","profile_url":"https://jklu.edu.in/faculty/binil-mohan","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Shivram Choudhary - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/shivram-choudhary', '### Dr. Shivram Choudhary - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/shivram-choudhary
**Photograph:** https://jklu.edu.in/uploads/faculty_images/dr-shivram-choudhary.webp

#### Biography
Dr. Shivram Choudhary has 17 years of experience in industry and academia. He has worked with companies like Genpact, Tech Mahindra, Clear Edge Filtration, WMW Metal Fabrics and Vibrant Technik. He has been associated with institutes like Taxila Business School, Poornima University & R.A Podar Institute of Management. His area of expertise in management are Marketing Management, Brand Management and Operations Management

#### Education & Academic Background
Rajasthan University, 2019
Ph.D.

Focus: Strategic reorientation and business turnaround in Indian airline industry with special focus on Air India 2019

IGNOU
MBA

Major: Human Resource Management

Sadhna Centre for Management and Leadership Development (SCMLD)
PGDM

Major: Manufacturing and Operations Management 2008

MBM Engineering College
B.E

Major: Mechanical Engineering 2004', 'Dr. Shivram Choudhary is Assistant Professor at Institute of Management, JKLU Jaipur. Dr. Shivram Choudhary has 17 years of experience in industry and academia. He has worked with companies like Genpact, Tech Mahindra, Clear Edge Filtration, WMW ...', '{"name":"Dr. Shivram Choudhary","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/dr-shivram-choudhary.webp","profile_url":"https://jklu.edu.in/faculty/shivram-choudhary","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Dr. Anusha Hegde - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/anusha-hegde', '### Dr. Anusha Hegde - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/anusha-hegde
**Photograph:** https://jklu.edu.in/uploads/faculty_images/anusha-hegde.webp

#### Biography
Dr. Anusha Hegde is an Assistant Professor at the Centre for Communication and Critical Thinking, Institute of Management, JKLU, with a specialization in English literature, feminist theory, and speculative fiction. She holds a PhD from the Central University of Punjab, Bathinda (2025), where her doctoral research focused on female subjectivity, dystopian science fiction, and posthumanism. She earned her MA in English from the Central University of Karnataka — where she was awarded the Gold Medal for academic excellence — and her BA in Journalism, English, and Psychology from NMKRV College, Bengaluru.

Her research spans feminism, posthumanism, science fiction, ecocriticism, philosophy, mythology, and children''s and young adult literature. Dr. Hegde has published widely in peer-reviewed and indexed journals, including Prabuddha Bharata, Literary Voice (Web of Science-indexed), and the IIS University Journal of Arts, and has contributed book chapters to volumes published by Cambridge Scholars Publishing and Authorspress, among others. She has presented her work at numerous national and international conferences across India.

Beyond her scholarly output, Dr. Hegde has been invited as a keynote speaker and resource person at academic seminars and lecture series, and has served as an editorial member for The Ornate Circle and a reviewer for the International Humanities Research Nexus. She also publishes creative writing, with short stories featured in The Children''s Magazine since 2014. Dr. Hegde brings a rich interdisciplinary perspective to her teaching of Critical Thinking and Communication, drawing on her interests in science fiction, Indian knowledge systems, and philosophy.

Read More

#### Education & Academic Background
Central University of Punjab, Bathinda
PhD, 2025

Focus: Female Subjectivity, Dystopian Science Fiction, Posthumanism

Central University of Karnataka, Kalaburagi
MA, 2020

Major: English

NMKRV College, Bengaluru
BA, 2018

Major: Journalism, English, Psychology', 'Dr. Anusha Hegde is Assistant Professor at Institute of Management, JKLU Jaipur. Dr. Anusha Hegde is an Assistant Professor at the Centre for Communication and Critical Thinking, Institute of Management, JKLU, with a specialization in Englis...', '{"name":"Dr. Anusha Hegde","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/anusha-hegde.webp","profile_url":"https://jklu.edu.in/faculty/anusha-hegde","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Afreen Gani Faridi - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/afreen-gani-faridi', '### Afreen Gani Faridi - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/afreen-gani-faridi
**Photograph:** https://jklu.edu.in/uploads/faculty_images/Afreen Fairidi.webp

#### Biography
Afreen is an Assistant Professor at the Centre for Communication and Critical Thinking, JK Lakshmipat University. Afreen is a recipient of the ICSSR Doctoral Fellowship and MCRG- Rosa Luxemburg Grant for research on pastoralism. He has been awarded a Gold Medal for his Master’s in Public Administration and has qualified UGC-NET in Political Science.

Afreen is a founding member and lead organiser of the Peoples of Himalayas Academic Discourse Network and a member of the Ecologies of Labour network. His interests lie in utilising Political-Economy to analyse shifts in Labour Practices and Mobility amongst nomadic communities in the Western Himalayas. He aims to decolonise epistemes and pedagogies and empower academic scholars belonging to the Western Himalayas. His work on Covid, nomads and mobility has been published in edited volumes by Routledge and Lexington.  Afreen believes that a well cooked meal can be a potent challenge to bigotry, and a heartfelt poem can be a good tool for introspection.

Read More

#### Education & Academic Background
Jawaharlal Nehru University 
ICSSR Doctoral Fellow in Law and Governance

PhD Course at Department of Sociology and Human Geography University of Oslo, Oslo Shifts in Labour Practices: A Comparative Analysis of Tribes in Western Himalayas.

Jawaharlal Nehru University Delhi, 2017
MPhil Law and Governance

Child Labour in Select Tribes of Jammu and Kashmir

Jamia Millia Islamia. New Delhi, 2014
MA Public Administration

Gold Medal

University of Jammu, 2012
MA English', 'Afreen Gani Faridi is Assistant Professor at Institute of Management, JKLU Jaipur. Afreen is an Assistant Professor at the Centre for Communication and Critical Thinking, JK Lakshmipat University. Afreen is a recipient of the ICSSR Doctoral Fe...', '{"name":"Afreen Gani Faridi","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/Afreen Fairidi.webp","profile_url":"https://jklu.edu.in/faculty/afreen-gani-faridi","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Aman Mishra - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/aman-mishra', '### Aman Mishra - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/aman-mishra
**Photograph:** https://jklu.edu.in/uploads/faculty_images/aman-mishra.webp

#### Biography
Mr. Aman Mishra possesses an impressive academic background in History. He is currently in the final stage of his Ph.D. from the Indian Institute of Technology (IIT) Mandi. He completed his M.A. in History from the University of Rajasthan and B.A. (Hons.) in History from Rajasthan College, University of Rajasthan. In addition, he has pursued specialized certification courses in Basic Brāhmī Script Writing & Deciphering and Basic Sanskrit from reputed institutions. A dedicated scholar and researcher, he has contributed significantly through research publications, conference presentations, workshops, and academic collaborations at national and international platforms. His passion for research, interdisciplinary learning, and student engagement certainly adds immense value to the academic community in education.

#### Education & Academic Background
Indian Institute of Technology Mandi, 2026
PhD

Focus: Economic Foundations and Development of Third Urbanization in South Asia

University of Rajasthan, 2018
MA

Major: Medieval Indian History

University Rajasthan College, 2016
BA

Major: History', 'Aman Mishra is Assistant Professor at Institute of Management, JKLU Jaipur. Mr. Aman Mishra possesses an impressive academic background in History. He is currently in the final stage of his Ph.D. from the Indian Institute of Technology ...', '{"name":"Aman Mishra","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/aman-mishra.webp","profile_url":"https://jklu.edu.in/faculty/aman-mishra","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();


INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES ('faculty_biography', 'Shiva Singh - Assistant Professor (Institute of Management)', 'https://jklu.edu.in/faculty/shiva-singh', '### Shiva Singh - Assistant Professor
**Institute:** Institute of Management
**Official Profile:** https://jklu.edu.in/faculty/shiva-singh
**Photograph:** https://jklu.edu.in/uploads/faculty_images/shiva.webp

#### Biography
Shiva has pursued an interdisciplinary academic path in the social sciences, beginning with a BA (Hons.) in Economics from the University of Delhi (2013–2016), followed by a Masters in Development Studies from Tata Institute of Social Sciences, Hyderabad (2018–2020), and is currently completing a PhD in Sociology at IIIT Delhi (2020–present), with her dissertation focused on gender, care, and labour within scheme work.

She has served as a Teaching Assistant at IIIT Delhi, supporting courses in sociology, ethics, and research methods. She has also been a Visiting Research Scholar at the University of Göttingen, Germany. Earlier, she worked in the corporate sector as an Analyst at the Royal Bank of Scotland (2016–2018) before transitioning fully into academia. She actively contributes to academic networks, publications, conferences and popular writings. Her profile blends rigorous sociological research with teaching, translation, and literary pursuits, highlighting her interdisciplinary engagement across academia and culture.

#### Education & Academic Background
Indraprastha Institute of Information Technology (IIIT), Delhi
PhD, 2020 – Present

Focus: Women ‘Volunteers’ and Scheme Work: A Study of ASHAs and Anganwadi Workers in Delhi

Tata Institute of Social Sciences, Hyderabad
MA, 2020

Major: Development Studies

University of Delhi
BA (Hons), 2016

Major: Economics

Informal Labour

Digitalisation

Capitalist Transformations

Gender and Caste

Popular Culture', 'Shiva Singh is Assistant Professor at Institute of Management, JKLU Jaipur. Shiva has pursued an interdisciplinary academic path in the social sciences, beginning with a BA (Hons.) in Economics from the University of Delhi (2013–2016), ...', '{"name":"Shiva Singh","designation":"Assistant Professor","institute":"Institute of Management","email":"","image":"https://jklu.edu.in/uploads/faculty_images/shiva.webp","profile_url":"https://jklu.edu.in/faculty/shiva-singh","type":"faculty"}'::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();

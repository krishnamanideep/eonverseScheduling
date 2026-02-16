// EONVERSE Scheduling — Seed Data
export const COLORS = [
  '#2563EB', '#7C3AE8', '#EC4899', '#F59E0B', '#10B981',
  '#06B6D4', '#EF4444', '#8B5CF6', '#F97316', '#14B8A6'
];

export const sampleProject = {
  id: 'proj-001',
  name: 'Echoes of Tomorrow',
  type: 'Feature Film',
  director: 'Sarah Mitchell',
  producer: 'James Chen',
  status: 'In Production',
  startDate: '2026-03-01',
  endDate: '2026-04-15',
  description: 'A sci-fi drama about a quantum physicist who discovers she can communicate with her past self through dreams.',
};

export const sampleCast = [
  { id: 'cast-001', name: 'Emma Rodriguez', role: 'Dr. Maya Chen', contactEmail: 'emma.r@talent.com', color: COLORS[0], avatar: 'ER' },
  { id: 'cast-002', name: 'David Kim', role: 'Prof. James Liu', contactEmail: 'david.k@talent.com', color: COLORS[1], avatar: 'DK' },
  { id: 'cast-003', name: 'Aisha Patel', role: 'Dr. Sarah Winters', contactEmail: 'aisha.p@talent.com', color: COLORS[2], avatar: 'AP' },
  { id: 'cast-004', name: 'Marcus Johnson', role: 'Agent Cole', contactEmail: 'marcus.j@talent.com', color: COLORS[3], avatar: 'MJ' },
  { id: 'cast-005', name: 'Lisa Wang', role: 'Young Maya', contactEmail: 'lisa.w@talent.com', color: COLORS[4], avatar: 'LW' },
  { id: 'cast-006', name: 'Robert Fischer', role: 'Dean Morrison', contactEmail: 'robert.f@talent.com', color: COLORS[5], avatar: 'RF' },
  { id: 'cast-007', name: 'Priya Sharma', role: 'Lab Assistant Nina', contactEmail: 'priya.s@talent.com', color: COLORS[6], avatar: 'PS' },
  { id: 'cast-008', name: 'Tommy Blake', role: 'Security Guard', contactEmail: 'tommy.b@talent.com', color: COLORS[7], avatar: 'TB' },
];

export const sampleCrew = [
  { id: 'crew-001', name: 'Mike Torres', department: 'Camera', role: 'Director of Photography', contactEmail: 'mike.t@crew.com' },
  { id: 'crew-002', name: 'Anna Lee', department: 'Camera', role: '1st AC', contactEmail: 'anna.l@crew.com' },
  { id: 'crew-003', name: 'Chris Walker', department: 'Lighting', role: 'Gaffer', contactEmail: 'chris.w@crew.com' },
  { id: 'crew-004', name: 'Rachel Green', department: 'Lighting', role: 'Best Boy', contactEmail: 'rachel.g@crew.com' },
  { id: 'crew-005', name: 'Daniel Park', department: 'Art', role: 'Production Designer', contactEmail: 'daniel.p@crew.com' },
  { id: 'crew-006', name: 'Sofia Ruiz', department: 'Art', role: 'Set Decorator', contactEmail: 'sofia.r@crew.com' },
  { id: 'crew-007', name: 'Jake Miller', department: 'Sound', role: 'Sound Mixer', contactEmail: 'jake.m@crew.com' },
  { id: 'crew-008', name: 'Nina Brooks', department: 'Wardrobe', role: 'Costume Designer', contactEmail: 'nina.b@crew.com' },
  { id: 'crew-009', name: 'Omar Hassan', department: 'Makeup', role: 'Key Makeup Artist', contactEmail: 'omar.h@crew.com' },
  { id: 'crew-010', name: 'Tina Chang', department: 'Production', role: '1st AD', contactEmail: 'tina.c@crew.com' },
  { id: 'crew-011', name: 'Brandon Scott', department: 'Production', role: '2nd AD', contactEmail: 'brandon.s@crew.com' },
  { id: 'crew-012', name: 'Lucy Adams', department: 'Production', role: 'Script Supervisor', contactEmail: 'lucy.a@crew.com' },
  { id: 'crew-013', name: 'Victor Diaz', department: 'Grip', role: 'Key Grip', contactEmail: 'victor.d@crew.com' },
  { id: 'crew-014', name: 'Hana Yoo', department: 'VFX', role: 'VFX Supervisor', contactEmail: 'hana.y@crew.com' },
];

export const sampleLocations = [
  { id: 'loc-001', name: 'Quantum Physics Lab', address: '456 University Blvd, Stage 3', notes: 'Main lab set — built on Stage 3. 40x60ft.', type: 'Stage' },
  { id: 'loc-002', name: 'Maya\'s Apartment', address: '789 Oak Street, Apt 12B', notes: 'Practical location. Street parking only.', type: 'Practical' },
  { id: 'loc-003', name: 'University Campus', address: 'Caltech Campus, Pasadena', notes: 'Permit required. Shoot windows 6AM–2PM weekdays.', type: 'Exterior' },
  { id: 'loc-004', name: 'Government Facility', address: 'Building 12, Warner Bros Lot', notes: 'Stage 7. Security clearance props needed.', type: 'Stage' },
  { id: 'loc-005', name: 'Dream Sequence Lake', address: 'Lake Arrowhead, CA', notes: 'Remote location. Requires base camp. Weather dependent.', type: 'Exterior' },
  { id: 'loc-006', name: 'Hospital Room', address: 'Stage 5, Paramount Studios', notes: 'Redress of existing hospital set.', type: 'Stage' },
];

export const sampleScenes = [
  {
    id: 'sc-001', sceneNumber: '1', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-001', description: 'Maya arrives at the lab, discovers anomalous readings on the quantum sensor.',
    synopsis: 'Opening scene. Maya enters the deserted lab early morning, coffee in hand. She notices the quantum sensor showing impossible readings. Her reaction establishes her as meticulous and curious.',
    cast: ['cast-001', 'cast-007'], props: ['Quantum Sensor', 'Coffee Cup', 'Lab Notebook'],
    wardrobe: ['Lab Coat (Maya)', 'Casual clothes (Nina)'], vehicles: [],
    pages: 2.5, estimatedDuration: 45, status: 'Completed', notes: 'Need practical monitor displays running quantum data visualizations.'
  },
  {
    id: 'sc-002', sceneNumber: '2', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-001', description: 'Maya and Prof. Liu examine the data. Liu is skeptical but intrigued.',
    synopsis: 'Liu reviews Maya\'s findings with growing concern. They debate the implications. Liu warns Maya about publishing prematurely.',
    cast: ['cast-001', 'cast-002'], props: ['Research Papers', 'Whiteboard', 'Laser Pointer'],
    wardrobe: ['Lab Coat (Maya)', 'Tweed Jacket (Liu)'], vehicles: [],
    pages: 3, estimatedDuration: 60, status: 'Completed', notes: 'Complex dialogue scene. Need whiteboard equations pre-written.'
  },
  {
    id: 'sc-003', sceneNumber: '3', intExt: 'EXT', dayNight: 'DAY',
    location: 'loc-003', description: 'Maya walks across campus, phone call with Sarah about the discovery.',
    synopsis: 'Walking-and-talking scene. Maya calls her mentor Dr. Winters to discuss the anomaly. Background extras as students.',
    cast: ['cast-001', 'cast-003'], props: ['Phone', 'Backpack'],
    wardrobe: ['Casual (Maya)'], vehicles: [],
    pages: 1.5, estimatedDuration: 30, status: 'Scheduled', notes: 'Steadicam walk. Need 20 background extras.'
  },
  {
    id: 'sc-004', sceneNumber: '4', intExt: 'INT', dayNight: 'NIGHT',
    location: 'loc-002', description: 'Maya has the first dream. She sees herself as a child in the lab.',
    synopsis: 'Dream sequence begins. Maya falls asleep at her apartment. The dream world is a surreal version of the lab where Young Maya experiments with time.',
    cast: ['cast-001', 'cast-005'], props: ['Dream Journal', 'Childhood Toy'],
    wardrobe: ['Sleepwear (Maya)', 'Child Outfit (Young Maya)'], vehicles: [],
    pages: 4, estimatedDuration: 90, status: 'Scheduled', notes: 'VFX heavy — dream distortion effects. Soft lighting required.'
  },
  {
    id: 'sc-005', sceneNumber: '5', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-001', description: 'Maya replicates the anomaly deliberately. The sensor explodes.',
    synopsis: 'Maya secretly returns to the lab to run unauthorized experiments. She manages to trigger the anomaly but the equipment overloads. Emergency alarms sound.',
    cast: ['cast-001'], props: ['Quantum Sensor (Breakaway)', 'Fire Extinguisher', 'Safety Goggles'],
    wardrobe: ['Lab Coat (Damaged)'], vehicles: [],
    pages: 3, estimatedDuration: 75, status: 'Not Started', notes: 'SFX: sparks, small explosion. Safety officer on set. Breakaway sensor prop.'
  },
  {
    id: 'sc-006', sceneNumber: '6', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-004', description: 'Agent Cole arrives at the university to investigate the explosion.',
    synopsis: 'Government agent Cole interviews university staff about the incident. He suspects the anomaly is connected to a classified project.',
    cast: ['cast-004', 'cast-006'], props: ['FBI Badge', 'Briefcase', 'Case Files'],
    wardrobe: ['Black Suit (Cole)', 'University Suit (Dean)'], vehicles: ['Black SUV'],
    pages: 2, estimatedDuration: 40, status: 'Not Started', notes: 'Government office aesthetic. Dark, moody lighting.'
  },
  {
    id: 'sc-007', sceneNumber: '7', intExt: 'EXT', dayNight: 'NIGHT',
    location: 'loc-003', description: 'Maya sneaks into the lab at night to retrieve her research data.',
    synopsis: 'Tense scene. Maya breaks into the now-sealed lab to download data before the government confiscates everything. Security guard almost catches her.',
    cast: ['cast-001', 'cast-008'], props: ['USB Drive', 'Flashlight', 'Lockpick Set'],
    wardrobe: ['Dark Hoodie (Maya)', 'Security Uniform (Guard)'], vehicles: ['Security Cart'],
    pages: 3.5, estimatedDuration: 70, status: 'Not Started', notes: 'Night EXT — need generator lights. Fog machine for atmosphere.'
  },
  {
    id: 'sc-008', sceneNumber: '8', intExt: 'INT', dayNight: 'NIGHT',
    location: 'loc-002', description: 'Maya and Sarah analyze the stolen data. They realize the implications.',
    synopsis: 'Sarah visits Maya\'s apartment. Together they decode the data and realize the anomaly could allow communication through time. The weight of the discovery hits them.',
    cast: ['cast-001', 'cast-003'], props: ['Laptop', 'Printed Data Sheets', 'Wine Glasses'],
    wardrobe: ['Casual (Maya)', 'Casual (Sarah)'], vehicles: [],
    pages: 4, estimatedDuration: 80, status: 'Not Started', notes: 'Intimate conversation scene. Warm apartment lighting.'
  },
  {
    id: 'sc-009', sceneNumber: '9', intExt: 'EXT', dayNight: 'DAY',
    location: 'loc-005', description: 'Dream sequence: Maya meets her younger self at the lake.',
    synopsis: 'Second major dream. Adult Maya and Young Maya sit by a dreamlike lake. Young Maya reveals she has been sending messages to the future. The lake reflects impossible skies.',
    cast: ['cast-001', 'cast-005'], props: ['Old Photograph', 'Paper Boats'],
    wardrobe: ['Dream Dress (Maya)', 'Summer Outfit (Young Maya)'], vehicles: [],
    pages: 3.5, estimatedDuration: 65, status: 'Not Started', notes: 'Remote location shoot. VFX sky replacement. Golden hour crucial.'
  },
  {
    id: 'sc-010', sceneNumber: '10', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-004', description: 'Cole confronts Maya. She must choose between helping the government or protecting her discovery.',
    synopsis: 'Interrogation-style scene. Cole presents Maya with evidence and a choice. Maya realizes the government wants to weaponize her discovery.',
    cast: ['cast-001', 'cast-004'], props: ['Evidence Folder', 'Recording Device'],
    wardrobe: ['Business Casual (Maya)', 'Suit (Cole)'], vehicles: [],
    pages: 5, estimatedDuration: 100, status: 'Not Started', notes: 'Key dramatic scene. Single-camera coverage. Allow extra time.'
  },
  {
    id: 'sc-011', sceneNumber: '11', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-001', description: 'Maya and Liu build a controlled communication device using the quantum anomaly.',
    synopsis: 'Montage of Maya and Liu working together to build the "Temporal Communicator." Quick cuts of equations, soldering, testing. They celebrate small victories.',
    cast: ['cast-001', 'cast-002', 'cast-007'], props: ['Circuit Boards', 'Oscilloscope', 'Soldering Iron', 'Prototype Device'],
    wardrobe: ['Lab Coat (All)'], vehicles: [],
    pages: 2, estimatedDuration: 50, status: 'Not Started', notes: 'Montage — need upbeat temp music on set. Multiple camera setups.'
  },
  {
    id: 'sc-012', sceneNumber: '12', intExt: 'INT', dayNight: 'NIGHT',
    location: 'loc-001', description: 'First successful communication with the past. Maya hears her own voice from 10 years ago.',
    synopsis: 'Climactic scene. The device works. Maya hears her 15-year-old self through static. She cries. Liu watches in awe. The timestamp confirms: it\'s real.',
    cast: ['cast-001', 'cast-002'], props: ['Temporal Communicator (Prototype)', 'Headphones', 'Monitor Displays'],
    wardrobe: ['Lab Coat (Maya)', 'Lab Coat (Liu)'], vehicles: [],
    pages: 4, estimatedDuration: 90, status: 'Not Started', notes: 'Emotional peak scene. Closed set. Pre-record young Maya\'s voice lines.'
  },
  {
    id: 'sc-013', sceneNumber: '13', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-006', description: 'Maya visits Sarah in the hospital. Sarah is dying.',
    synopsis: 'Emotional scene. Sarah reveals she has terminal cancer — the reason she pushed Maya toward time communication. She wants Maya to warn her past self.',
    cast: ['cast-001', 'cast-003'], props: ['Flowers', 'Medical Equipment', 'Get Well Cards'],
    wardrobe: ['Casual (Maya)', 'Hospital Gown (Sarah)'], vehicles: [],
    pages: 3, estimatedDuration: 60, status: 'Not Started', notes: 'Hospital set. Need practical medical monitors. Sensitive material — closed set.'
  },
  {
    id: 'sc-014', sceneNumber: '14', intExt: 'EXT', dayNight: 'DAY',
    location: 'loc-003', description: 'Cole\'s team raids the university lab. Maya barely escapes with the device.',
    synopsis: 'Action sequence. Government vehicles surround the campus. Maya grabs the prototype and runs. Chase through campus hallways and exterior grounds.',
    cast: ['cast-001', 'cast-004', 'cast-008'], props: ['Prototype Device', 'Walkie Talkies', 'Tactical Gear'],
    wardrobe: ['Running Outfit (Maya)', 'Tactical (Cole)', 'Security Uniform (Guard)'], vehicles: ['Black SUV x3', 'Campus Van'],
    pages: 5, estimatedDuration: 120, status: 'Not Started', notes: 'Action scene — stunt coordinator required. Multiple camera units. Road closures needed.'
  },
  {
    id: 'sc-015', sceneNumber: '15', intExt: 'INT', dayNight: 'NIGHT',
    location: 'loc-002', description: 'Maya makes the final transmission. She sends a message to save Sarah.',
    synopsis: 'Climax. Maya barricades herself in her apartment and uses the prototype one last time. She sends a message to the past: the medical warning that could save Sarah. The device burns out.',
    cast: ['cast-001'], props: ['Prototype Device (Damaged)', 'Phone', 'Barricade Materials'],
    wardrobe: ['Disheveled Casual (Maya)'], vehicles: [],
    pages: 3.5, estimatedDuration: 75, status: 'Not Started', notes: 'Solo performance. SFX: device sparking and dying. Emotional climax.'
  },
  {
    id: 'sc-016', sceneNumber: '16', intExt: 'EXT', dayNight: 'DAY',
    location: 'loc-005', description: 'Final dream: Maya and Young Maya say goodbye at the lake.',
    synopsis: 'Bittersweet finale. In one last dream, adult Maya sits with her younger self. They watch the impossible sky. Young Maya fades away. Maya wakes up smiling.',
    cast: ['cast-001', 'cast-005'], props: ['Paper Boats'],
    wardrobe: ['Dream Dress (Maya)', 'Summer Outfit (Young Maya)'], vehicles: [],
    pages: 2, estimatedDuration: 45, status: 'Not Started', notes: 'VFX heavy — Young Maya dissolves. Sunset magic hour required.'
  },
  {
    id: 'sc-017', sceneNumber: '17', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-006', description: 'Epilogue: Maya visits a healthy Sarah. The message worked.',
    synopsis: 'Time skip. Maya visits Sarah — who is now healthy. Sarah doesn\'t remember the other timeline, but Maya does. They laugh together. Maya sees a newspaper about quantum physics breakthroughs.',
    cast: ['cast-001', 'cast-003'], props: ['Flowers', 'Newspaper', 'Coffee Cups'],
    wardrobe: ['Smart Casual (Maya)', 'Healthy Casual (Sarah)'], vehicles: [],
    pages: 2, estimatedDuration: 35, status: 'Not Started', notes: 'Warm, hopeful scene. Bright hospital room vs. earlier dark version.'
  },
  {
    id: 'sc-018', sceneNumber: '18', intExt: 'INT', dayNight: 'DAY',
    location: 'loc-001', description: 'Final shot: Maya returns to the lab. A new anomaly appears on the sensor.',
    synopsis: 'Tag scene. Maya back in the rebuilt lab. She smiles at the new readings. Cut to black. The cycle may continue.',
    cast: ['cast-001'], props: ['New Quantum Sensor', 'Lab Equipment'],
    wardrobe: ['New Lab Coat (Maya)'], vehicles: [],
    pages: 1, estimatedDuration: 20, status: 'Not Started', notes: 'Final shot. Callback to Scene 1. Music swell. End credits.'
  },
];

export const sampleShootDays = [
  {
    id: 'sd-001', date: '2026-03-01', dayNumber: 1, unit: 'Main Unit',
    scenes: ['sc-001', 'sc-002'], location: 'loc-001',
    callTime: '06:00', wrapTime: '18:00',
    notes: 'First day of production. Lab set. Focus on establishing shots and key dialogue.',
    weather: 'Indoor — N/A', status: 'Completed',
    sunrise: '06:22', sunset: '17:48',
    hospital: 'St. Mary\'s Medical Center — (555) 123-4567',
    parking: 'Lot C, Studio Gate 3. Crew parking passes required.',
  },
  {
    id: 'sd-002', date: '2026-03-03', dayNumber: 2, unit: 'Main Unit',
    scenes: ['sc-003', 'sc-007'], location: 'loc-003',
    callTime: '05:30', wrapTime: '19:00',
    notes: 'Campus exteriors. Day scenes first, transition to night work after lunch.',
    weather: 'Partly Cloudy, 68°F / 20°C', status: 'Completed',
    sunrise: '06:20', sunset: '17:50',
    hospital: 'Huntington Memorial — (555) 234-5678',
    parking: 'University Lot B. Shuttle from base camp.',
  },
  {
    id: 'sd-003', date: '2026-03-05', dayNumber: 3, unit: 'Main Unit',
    scenes: ['sc-004', 'sc-008'], location: 'loc-002',
    callTime: '10:00', wrapTime: '22:00',
    notes: 'Night interior scenes at Maya\'s apartment. Late call for night work.',
    weather: 'Indoor — N/A', status: 'Scheduled',
    sunrise: '06:18', sunset: '17:52',
    hospital: 'Cedars-Sinai — (555) 345-6789',
    parking: 'Street parking. No overnight vehicles.',
  },
  {
    id: 'sd-004', date: '2026-03-08', dayNumber: 4, unit: 'Main Unit',
    scenes: ['sc-005', 'sc-011', 'sc-012'], location: 'loc-001',
    callTime: '07:00', wrapTime: '20:00',
    notes: 'Heavy SFX day (sensor explosion). Long day covering 3 scenes.',
    weather: 'Indoor — N/A', status: 'Scheduled',
    sunrise: '06:15', sunset: '17:55',
    hospital: 'St. Mary\'s Medical Center — (555) 123-4567',
    parking: 'Lot C, Studio Gate 3.',
  },
  {
    id: 'sd-005', date: '2026-03-10', dayNumber: 5, unit: 'Main Unit',
    scenes: ['sc-006', 'sc-010'], location: 'loc-004',
    callTime: '07:00', wrapTime: '18:00',
    notes: 'Government facility scenes. Agent Cole featured. Moody lighting setup.',
    weather: 'Indoor — N/A', status: 'Scheduled',
    sunrise: '06:13', sunset: '17:57',
    hospital: 'Providence St. Joseph — (555) 456-7890',
    parking: 'Warner Bros Lot. Gate passes will be distributed.',
  },
  {
    id: 'sd-006', date: '2026-03-12', dayNumber: 6, unit: 'Main Unit',
    scenes: ['sc-009', 'sc-016'], location: 'loc-005',
    callTime: '05:00', wrapTime: '17:00',
    notes: 'Remote location — Lake Arrowhead. Golden hour shoots. VFX plates.',
    weather: 'Sunny, 62°F / 17°C', status: 'Scheduled',
    sunrise: '06:10', sunset: '18:00',
    hospital: 'Mountains Community Hospital — (555) 567-8901',
    parking: 'Base camp at Lake Arrowhead Resort. Shuttle to location.',
  },
  {
    id: 'sd-007', date: '2026-03-15', dayNumber: 7, unit: 'Main Unit',
    scenes: ['sc-013', 'sc-017'], location: 'loc-006',
    callTime: '07:00', wrapTime: '17:00',
    notes: 'Hospital room scenes. Both versions — sick and healthy Sarah. Set redress between scenes.',
    weather: 'Indoor — N/A', status: 'Not Started',
    sunrise: '06:07', sunset: '18:02',
    hospital: 'On-set medic available.',
    parking: 'Paramount Lot. Gate 5.',
  },
  {
    id: 'sd-008', date: '2026-03-17', dayNumber: 8, unit: 'Main Unit',
    scenes: ['sc-014'], location: 'loc-003',
    callTime: '06:00', wrapTime: '20:00',
    notes: 'Action day — campus chase. Stunt coordinator. Road closures 8AM–4PM. Multiple camera units.',
    weather: 'Clear, 72°F / 22°C', status: 'Not Started',
    sunrise: '06:05', sunset: '18:04',
    hospital: 'Huntington Memorial — (555) 234-5678',
    parking: 'Dedicated base camp. No personal vehicles on campus.',
  },
  {
    id: 'sd-009', date: '2026-03-19', dayNumber: 9, unit: 'Main Unit',
    scenes: ['sc-015'], location: 'loc-002',
    callTime: '14:00', wrapTime: '02:00',
    notes: 'Night shoot — Maya\'s final transmission. Solo Emma. Closed set. SFX sparks.',
    weather: 'Indoor — N/A', status: 'Not Started',
    sunrise: '06:02', sunset: '18:06',
    hospital: 'Cedars-Sinai — (555) 345-6789',
    parking: 'Street parking. Quiet on residential street.',
  },
  {
    id: 'sd-010', date: '2026-03-20', dayNumber: 10, unit: 'Main Unit',
    scenes: ['sc-018'], location: 'loc-001',
    callTime: '08:00', wrapTime: '14:00',
    notes: 'Final scene / wrap day. Callback to Scene 1. Half day. Wrap party at 3PM.',
    weather: 'Indoor — N/A', status: 'Not Started',
    sunrise: '06:00', sunset: '18:08',
    hospital: 'St. Mary\'s Medical Center — (555) 123-4567',
    parking: 'Lot C. Wrap party catering arriving 2PM.',
  },
];

export const sampleCallSheets = [
  {
    id: 'cs-001', shootDayId: 'sd-001', status: 'Sent', createdAt: '2026-02-27',
    generalCallTime: '06:00',
    castCalls: [
      { castId: 'cast-001', callTime: '06:00', muCallTime: '06:15', onSetTime: '07:30', status: 'Confirmed', notes: 'Scenes 1 & 2' },
      { castId: 'cast-002', callTime: '08:00', muCallTime: '08:15', onSetTime: '09:00', status: 'Confirmed', notes: 'Scene 2 only' },
      { castId: 'cast-007', callTime: '06:00', muCallTime: '06:15', onSetTime: '07:30', status: 'Confirmed', notes: 'Scene 1 only' },
    ],
    crewCalls: [
      { department: 'Camera', callTime: '06:00' },
      { department: 'Lighting', callTime: '05:30' },
      { department: 'Art', callTime: '05:00' },
      { department: 'Sound', callTime: '06:00' },
      { department: 'Wardrobe', callTime: '05:30' },
      { department: 'Makeup', callTime: '05:30' },
      { department: 'Production', callTime: '05:30' },
    ],
    notes: 'First day of production! Safety briefing at 06:45. Breakfast served from 05:30.',
    advanceSchedule: 'Tomorrow (Day 2): Campus Exteriors — Call Time 05:30',
  },
  {
    id: 'cs-002', shootDayId: 'sd-002', status: 'Draft', createdAt: '2026-02-28',
    generalCallTime: '05:30',
    castCalls: [
      { castId: 'cast-001', callTime: '05:30', muCallTime: '05:45', onSetTime: '07:00', status: 'Pending', notes: 'Scenes 3 & 7' },
      { castId: 'cast-003', callTime: '05:30', muCallTime: '05:45', onSetTime: '07:00', status: 'Pending', notes: 'Scene 3: Phone — can do voice later' },
      { castId: 'cast-008', callTime: '14:00', muCallTime: '14:15', onSetTime: '15:00', status: 'Pending', notes: 'Scene 7 only — night work' },
    ],
    crewCalls: [
      { department: 'Camera', callTime: '05:30' },
      { department: 'Lighting', callTime: '05:00' },
      { department: 'Sound', callTime: '05:30' },
      { department: 'Production', callTime: '05:00' },
      { department: 'Grip', callTime: '05:00' },
    ],
    notes: 'Transition from day to night. Meal break at 12:00. Night call for Scene 7 at 14:00.',
    advanceSchedule: 'Day 3 (Mar 5): Maya\'s Apartment — Call Time 10:00',
  },
];

// Helper to generate unique IDs
let idCounter = 1000;
export const generateId = (prefix = 'id') => `${prefix}-${++idCounter}`;

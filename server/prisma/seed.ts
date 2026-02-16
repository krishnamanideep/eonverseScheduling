import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const COLORS = ['#2563EB', '#7C3AE8', '#EC4899', '#F59E0B', '#10B981', '#06B6D4', '#EF4444', '#8B5CF6', '#F97316', '#14B8A6'];

async function main() {
    console.log('🌱 Seeding EONVERSE database...');

    // Clean existing data
    await prisma.$transaction([
        prisma.crewCall.deleteMany(),
        prisma.castCall.deleteMany(),
        prisma.callSheet.deleteMany(),
        prisma.shootDayScene.deleteMany(),
        prisma.shootDay.deleteMany(),
        prisma.sceneCast.deleteMany(),
        prisma.scene.deleteMany(),
        prisma.crewMember.deleteMany(),
        prisma.castMember.deleteMany(),
        prisma.location.deleteMany(),
        prisma.project.deleteMany(),
    ]);

    // ─── Project ────────────────────────────────────
    const project = await prisma.project.create({
        data: {
            name: 'Echoes of Tomorrow',
            type: 'Feature Film',
            director: 'Sarah Mitchell',
            producer: 'James Chen',
            status: 'In Production',
            startDate: new Date('2026-03-01'),
            endDate: new Date('2026-04-15'),
            genre: 'Sci-Fi Drama',
            description: 'A quantum physicist discovers she can communicate with her past self through dreams.',
        },
    });

    // ─── Locations ──────────────────────────────────
    const locations = await Promise.all([
        prisma.location.create({ data: { projectId: project.id, name: 'Quantum Physics Lab', address: '456 University Blvd, Stage 3', type: 'Stage', notes: 'Main lab set — built on Stage 3. 40x60ft.' } }),
        prisma.location.create({ data: { projectId: project.id, name: 'Maya\'s Apartment', address: '789 Elm Street, Practical Location', type: 'Practical', notes: '2nd floor walkup. Permit secured.' } }),
        prisma.location.create({ data: { projectId: project.id, name: 'University Campus', address: 'UCLA Campus, Westwood', type: 'Exterior', notes: 'Exteriors only. Weekday permits 6AM-2PM.' } }),
        prisma.location.create({ data: { projectId: project.id, name: 'Dream Lake', address: 'Lake Sherwood, Thousand Oaks', type: 'Exterior', notes: 'Magic hour shoots. 45 min drive from base.' } }),
        prisma.location.create({ data: { projectId: project.id, name: 'Government Office', address: 'Stage 4, Paramount Studios', type: 'Stage', notes: 'Shared with another production. Check schedule.' } }),
        prisma.location.create({ data: { projectId: project.id, name: 'Hospital Room', address: 'Stage 5, Paramount Studios', type: 'Stage', notes: 'Redress of existing hospital set.' } }),
    ]);

    // ─── Cast ──────────────────────────────────────
    const cast = await Promise.all([
        prisma.castMember.create({ data: { projectId: project.id, name: 'Emma Rodriguez', role: 'Dr. Maya Chen', contactEmail: 'emma.r@talent.com', color: COLORS[0], avatar: 'ER' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'David Kim', role: 'Prof. Liu Wei', contactEmail: 'david.k@talent.com', color: COLORS[1], avatar: 'DK' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Sarah James', role: 'Sarah Chen (Sister)', contactEmail: 'sarah.j@talent.com', color: COLORS[2], avatar: 'SJ' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Marcus Cole', role: 'Agent Cole', contactEmail: 'marcus.c@talent.com', color: COLORS[3], avatar: 'MC' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Lily Zhang', role: 'Young Maya', contactEmail: 'lily.z@talent.com', color: COLORS[4], avatar: 'LZ' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Tom Wright', role: 'Dean Harrison', contactEmail: 'tom.w@talent.com', color: COLORS[5], avatar: 'TW' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Ana Petrova', role: 'Dr. Rivera', contactEmail: 'ana.p@talent.com', color: COLORS[6], avatar: 'AP' } }),
        prisma.castMember.create({ data: { projectId: project.id, name: 'Tommy Blake', role: 'Security Guard', contactEmail: 'tommy.b@talent.com', color: COLORS[7], avatar: 'TB' } }),
    ]);

    // ─── Crew ──────────────────────────────────────
    const crewData = [
        { name: 'Mike Torres', department: 'Camera', role: 'Director of Photography' },
        { name: 'Anna Lee', department: 'Camera', role: '1st AC' },
        { name: 'Rachel Foster', department: 'Sound', role: 'Sound Mixer' },
        { name: 'Jake Nguyen', department: 'Sound', role: 'Boom Operator' },
        { name: 'Carlos Mendez', department: 'Art', role: 'Production Designer' },
        { name: 'Priya Sharma', department: 'Art', role: 'Set Decorator' },
        { name: 'Derek Johnson', department: 'Electric', role: 'Gaffer' },
        { name: 'Sam Lee', department: 'Electric', role: 'Best Boy Electric' },
        { name: 'Nina Park', department: 'Wardrobe', role: 'Costume Designer' },
        { name: 'Chris Evans', department: 'Makeup', role: 'Key Makeup Artist' },
        { name: 'Brandon Scott', department: 'Production', role: '2nd AD' },
        { name: 'Lucy Adams', department: 'Production', role: 'Script Supervisor' },
        { name: 'Victor Diaz', department: 'Grip', role: 'Key Grip' },
        { name: 'Hana Yoo', department: 'VFX', role: 'VFX Supervisor' },
    ];
    await prisma.crewMember.createMany({
        data: crewData.map(c => ({ ...c, projectId: project.id, contactEmail: `${c.name.split(' ')[0].toLowerCase()}.${c.name.split(' ')[1][0].toLowerCase()}@crew.com` })),
    });

    // ─── Scenes ──────────────────────────────────────
    type SceneSeed = {
        sceneNumber: string; intExt: string; dayNight: string; locIdx: number; description: string;
        castIdx: number[]; props: string[]; wardrobe: string[]; vehicles: string[];
        pages: number; estimatedDuration: number; status: string; notes: string;
    };

    const scenesData: SceneSeed[] = [
        { sceneNumber: '1', intExt: 'INT', dayNight: 'DAY', locIdx: 0, description: 'Maya arrives at the lab, discovers anomalous readings on the quantum sensor.', castIdx: [0, 1], props: ['Quantum Sensor', 'Whiteboard', 'Lab Equipment'], wardrobe: ['Lab Coat (Maya)', 'Tweed Jacket (Liu)'], vehicles: [], pages: 3, estimatedDuration: 60, status: 'Completed', notes: 'Complex dialogue scene. Need whiteboard equations pre-written.' },
        { sceneNumber: '3', intExt: 'EXT', dayNight: 'DAY', locIdx: 2, description: 'Maya walks across campus, phone call with Sarah about the discovery.', castIdx: [0], props: ['Phone'], wardrobe: ['Casual (Maya)'], vehicles: [], pages: 2, estimatedDuration: 30, status: 'Completed', notes: 'Walking and talking. Steadicam needed.' },
        { sceneNumber: '4', intExt: 'INT', dayNight: 'NIGHT', locIdx: 1, description: 'Maya has her first dream — she sees herself as a child in the old apartment.', castIdx: [0, 4], props: ['Dream Journal', 'Childhood Drawing'], wardrobe: ['Sleepwear (Maya)', 'Child Outfit (Young Maya)'], vehicles: [], pages: 4, estimatedDuration: 90, status: 'Scheduled', notes: 'VFX heavy — dream distortion effects.' },
        { sceneNumber: '5', intExt: 'INT', dayNight: 'DAY', locIdx: 0, description: 'Maya replicates the anomaly deliberately. The sensor explodes.', castIdx: [0, 1, 6], props: ['Quantum Sensor (Breakaway)', 'Fire Extinguisher'], wardrobe: ['Lab Coat (Maya)', 'Lab Coat (Liu)', 'Lab Coat (Rivera)'], vehicles: [], pages: 3, estimatedDuration: 75, status: 'Scheduled', notes: 'SFX explosion. Safety meeting required.' },
        { sceneNumber: '6', intExt: 'INT', dayNight: 'DAY', locIdx: 4, description: 'Government agents visit the university dean. Cole demands access to Maya\'s research.', castIdx: [3, 5], props: ['Classified Folder', 'Government ID Badges'], wardrobe: ['Black Suit (Cole)', 'University Suit (Dean)'], vehicles: ['Black SUV'], pages: 2, estimatedDuration: 40, status: 'Not Started', notes: 'Government office aesthetic.' },
        { sceneNumber: '7', intExt: 'EXT', dayNight: 'NIGHT', locIdx: 2, description: 'Maya sneaks into the lab at night to retrieve her research data.', castIdx: [0, 7], props: ['USB Drive', 'Flashlight', 'Key Card'], wardrobe: ['Dark Clothes (Maya)', 'Uniform (Guard)'], vehicles: [], pages: 3, estimatedDuration: 60, status: 'Not Started', notes: 'Night exterior — bring plenty of lighting.' },
        { sceneNumber: '8', intExt: 'INT', dayNight: 'NIGHT', locIdx: 1, description: 'Maya confides in Sarah about the voices she hears in her dreams.', castIdx: [0, 2], props: ['Wine Glasses', 'Photo Album'], wardrobe: ['Casual (Maya)', 'Casual (Sarah)'], vehicles: [], pages: 4, estimatedDuration: 80, status: 'Not Started', notes: 'Intimate conversation scene.' },
        { sceneNumber: '9', intExt: 'EXT', dayNight: 'DAY', locIdx: 3, description: 'Dream sequence: Maya meets her younger self at the lake.', castIdx: [0, 4], props: ['Paper Boat', 'Childhood Toy'], wardrobe: ['Dream Dress (Maya)', 'Summer Outfit (Young Maya)'], vehicles: [], pages: 3, estimatedDuration: 60, status: 'Not Started', notes: 'VFX — dreamy atmosphere. Magic hour shoot.' },
        { sceneNumber: '10', intExt: 'INT', dayNight: 'DAY', locIdx: 0, description: 'Confrontation: Cole arrives at the lab with agents. Maya must hide her breakthrough.', castIdx: [0, 1, 3], props: ['Government Seizure Order', 'Hidden USB'], wardrobe: ['Business Casual (Maya)', 'Suit (Cole)'], vehicles: [], pages: 5, estimatedDuration: 100, status: 'Not Started', notes: 'Key dramatic scene.' },
        { sceneNumber: '11', intExt: 'INT', dayNight: 'DAY', locIdx: 0, description: 'Maya and Liu build a controlled communication device using the quantum anomaly.', castIdx: [0, 1], props: ['Custom Device (Hero Prop)', 'Oscilloscope', 'Soldering Iron'], wardrobe: ['Lab Coat (Maya)', 'Lab Coat (Liu)'], vehicles: [], pages: 4, estimatedDuration: 90, status: 'Not Started', notes: 'Montage with time-lapse.' },
        { sceneNumber: '12', intExt: 'INT', dayNight: 'NIGHT', locIdx: 0, description: 'First successful contact: Maya talks to her younger self through the device.', castIdx: [0, 4], props: ['Communication Device', 'Headphones', 'Recording Equipment'], wardrobe: ['Lab Coat (Maya)'], vehicles: [], pages: 4, estimatedDuration: 90, status: 'Not Started', notes: 'Emotional peak scene. Closed set.' },
        { sceneNumber: '13', intExt: 'INT', dayNight: 'DAY', locIdx: 5, description: 'Maya visits Sarah in the hospital. Sarah is dying.', castIdx: [0, 2, 6], props: ['Hospital Bed', 'Monitors', 'Flowers'], wardrobe: ['Casual (Maya)', 'Hospital Gown (Sarah)', 'Scrubs (Rivera)'], vehicles: [], pages: 3, estimatedDuration: 60, status: 'Not Started', notes: 'Emotional scene. Minimal crew on set.' },
        { sceneNumber: '14', intExt: 'EXT', dayNight: 'DAY', locIdx: 2, description: 'Chase sequence: Cole\'s agents pursue Maya across campus.', castIdx: [0, 3, 7], props: ['Stunt Pads', 'Radios'], wardrobe: ['Running Outfit (Maya)', 'Suit (Cole)', 'Tactical (Guard)'], vehicles: ['Black SUV', 'Campus Security Cart'], pages: 5, estimatedDuration: 120, status: 'Not Started', notes: 'Action scene — stunt coordinator required.' },
        { sceneNumber: '15', intExt: 'INT', dayNight: 'NIGHT', locIdx: 1, description: 'Maya makes the final transmission. She sends a message to save Sarah.', castIdx: [0], props: ['Communication Device', 'Dream Journal', 'Family Photo'], wardrobe: ['Casual (Maya)'], vehicles: [], pages: 4, estimatedDuration: 80, status: 'Not Started', notes: 'Solo performance. Emotional climax.' },
        { sceneNumber: '16', intExt: 'EXT', dayNight: 'DAY', locIdx: 3, description: 'Final dream: Maya and Young Maya say goodbye at the lake.', castIdx: [0, 4], props: ['Paper Boat'], wardrobe: ['Dream Dress (Maya)', 'Summer Outfit (Young Maya)'], vehicles: [], pages: 2, estimatedDuration: 45, status: 'Not Started', notes: 'VFX heavy — dissolve. Sunset magic hour.' },
        { sceneNumber: '17', intExt: 'INT', dayNight: 'DAY', locIdx: 5, description: 'Epilogue: Maya visits a healthy Sarah. The message worked.', castIdx: [0, 2], props: ['Flowers', 'Coffee Cups'], wardrobe: ['Casual (Maya)', 'Casual (Sarah)'], vehicles: [], pages: 2, estimatedDuration: 30, status: 'Not Started', notes: 'Final shot. Callback to Scene 1.' },
        { sceneNumber: '18', intExt: 'INT', dayNight: 'DAY', locIdx: 0, description: 'Final scene: Maya returns to the lab, sees new readings on the sensor.', castIdx: [0], props: ['Quantum Sensor (New)', 'Lab Equipment'], wardrobe: ['New Lab Coat (Maya)'], vehicles: [], pages: 1, estimatedDuration: 20, status: 'Not Started', notes: 'End credits. Music swell.' },
    ];

    const sceneRecords = [];
    for (let i = 0; i < scenesData.length; i++) {
        const s = scenesData[i];
        const scene = await prisma.scene.create({
            data: {
                projectId: project.id,
                sceneNumber: s.sceneNumber,
                intExt: s.intExt,
                dayNight: s.dayNight,
                locationId: locations[s.locIdx].id,
                description: s.description,
                props: s.props,
                wardrobe: s.wardrobe,
                vehicles: s.vehicles,
                pages: s.pages,
                estimatedDuration: s.estimatedDuration,
                status: s.status,
                notes: s.notes,
                sortOrder: i,
                cast: {
                    create: s.castIdx.map(ci => ({ castId: cast[ci].id })),
                },
            },
        });
        sceneRecords.push(scene);
    }

    // ─── Shoot Days ──────────────────────────────────
    const shootDaysData = [
        { dayNumber: 1, date: '2026-03-03', locIdx: 0, callTime: '07:00', sceneIdx: [0, 3] },
        { dayNumber: 2, date: '2026-03-04', locIdx: 2, callTime: '06:00', sceneIdx: [1, 5] },
        { dayNumber: 3, date: '2026-03-05', locIdx: 1, callTime: '14:00', sceneIdx: [2, 6] },
        { dayNumber: 4, date: '2026-03-06', locIdx: 4, callTime: '08:00', sceneIdx: [4] },
        { dayNumber: 5, date: '2026-03-07', locIdx: 0, callTime: '07:00', sceneIdx: [8, 9] },
        { dayNumber: 6, date: '2026-03-10', locIdx: 0, callTime: '16:00', sceneIdx: [10] },
        { dayNumber: 7, date: '2026-03-11', locIdx: 3, callTime: '05:30', sceneIdx: [7, 14] },
        { dayNumber: 8, date: '2026-03-12', locIdx: 5, callTime: '07:00', sceneIdx: [11, 15] },
        { dayNumber: 9, date: '2026-03-13', locIdx: 2, callTime: '06:00', sceneIdx: [12] },
        { dayNumber: 10, date: '2026-03-14', locIdx: 1, callTime: '18:00', sceneIdx: [13, 16] },
    ];

    const shootDayRecords = [];
    for (const sd of shootDaysData) {
        const day = await prisma.shootDay.create({
            data: {
                projectId: project.id,
                dayNumber: sd.dayNumber,
                date: new Date(sd.date),
                locationId: locations[sd.locIdx].id,
                callTime: sd.callTime,
                status: sd.dayNumber <= 2 ? 'Completed' : sd.dayNumber <= 4 ? 'Scheduled' : 'Not Started',
                scenes: {
                    create: sd.sceneIdx.map((si, idx) => ({
                        sceneId: sceneRecords[si].id,
                        sortOrder: idx,
                    })),
                },
            },
        });
        shootDayRecords.push(day);
    }

    // ─── Call Sheets ──────────────────────────────────
    await prisma.callSheet.create({
        data: {
            projectId: project.id,
            shootDayId: shootDayRecords[0].id,
            status: 'Sent',
            generalCallTime: '07:00',
            sentAt: new Date('2026-03-02'),
            notes: 'First day of principal photography. Full crew call.',
            castCalls: {
                create: [
                    { castId: cast[0].id, callTime: '06:00', muCallTime: '06:00', onSetTime: '07:00' },
                    { castId: cast[1].id, callTime: '06:30', muCallTime: '06:30', onSetTime: '07:30' },
                ],
            },
            crewCalls: {
                create: [
                    { department: 'Camera', callTime: '06:30' },
                    { department: 'Sound', callTime: '06:30' },
                    { department: 'Art', callTime: '05:30' },
                    { department: 'Electric', callTime: '06:00' },
                ],
            },
        },
    });

    await prisma.callSheet.create({
        data: {
            projectId: project.id,
            shootDayId: shootDayRecords[1].id,
            status: 'Draft',
            generalCallTime: '06:00',
            notes: 'Exterior day — weather contingency plan needed.',
            castCalls: {
                create: [
                    { castId: cast[0].id, callTime: '05:00', muCallTime: '05:00', onSetTime: '06:00' },
                    { castId: cast[7].id, callTime: '10:00', muCallTime: '10:00', onSetTime: '11:00' },
                ],
            },
            crewCalls: {
                create: [
                    { department: 'Camera', callTime: '05:30' },
                    { department: 'Sound', callTime: '05:30' },
                    { department: 'Grip', callTime: '05:00' },
                ],
            },
        },
    });

    console.log(`✅ Seeded:
    1 Project: ${project.name}
    ${locations.length} Locations
    ${cast.length} Cast Members
    ${crewData.length} Crew Members
    ${sceneRecords.length} Scenes
    ${shootDayRecords.length} Shoot Days
    2 Call Sheets
  `);
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());

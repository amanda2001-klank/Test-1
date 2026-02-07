export const MOCK_SUPERVISORS = [
    {
        id: 'sup1',
        name: 'Dr. Robert AI',
        department: 'Computer Science',
        email: 'robert@test.com',
        expertise: ['Artificial Intelligence', 'Machine Learning', 'NLP'],
        capacity: 5,
        occupied: 2,
        interests: 'Deep learning applications in healthcare and natural language understanding.',
        avatar: 'BR'
    },
    {
        id: 'sup2',
        name: 'Prof. Sarah Data',
        department: 'Data Science',
        email: 'sarah@test.com',
        expertise: ['Big Data', 'Data Visualization', 'Analytics'],
        capacity: 6,
        occupied: 5,
        interests: 'Visualizing complex datasets and predictive analytics for business.',
        avatar: 'SD'
    },
    {
        id: 'sup3',
        name: 'Dr. James Security',
        department: 'Cyber Security',
        email: 'james@test.com',
        expertise: ['Network Security', 'Cryptography', 'Blockchain'],
        capacity: 4,
        occupied: 0,
        interests: 'Blockchain protocols and securing IoT devices.',
        avatar: 'JS'
    },
    {
        id: 'sup4',
        name: 'Ms. Emily Web',
        department: 'Software Engineering',
        email: 'emily@test.com',
        expertise: ['Web Development', 'UX/UI', 'React'],
        capacity: 5,
        occupied: 1,
        interests: 'Modern web frameworks and accessibility in user interfaces.',
        avatar: 'EW'
    }
];

export const MOCK_REQUESTS = [
    { id: '1', supervisorId: 'sup1', groupId: 'g1', status: 'PENDING' }
];

export const MOCK_CYCLES = [
    { id: 'c1', name: 'Fortnight 1 (Oct 1-15)', status: 'CLOSED', deadline: 'Oct 15, 2026' },
    { id: 'c2', name: 'Fortnight 2 (Oct 16-31)', status: 'OPEN', deadline: 'Oct 31, 2026' },
    { id: 'c3', name: 'Fortnight 3 (Nov 1-15)', status: 'UPCOMING', deadline: 'Nov 15, 2026' },
];

export const MOCK_LOGS = [
    {
        id: 'l1',
        cycleId: 'c1',
        studentId: '1',
        content: 'Completed literature review for the AI module. Researched available datasets on Kaggle and set up the initial Python environment.',
        hours: 12,
        status: 'APPROVED',
        supervisorComment: 'Good start. Make sure to document the dataset sources clearly in the next log.'
    },
    {
        id: 'l2',
        cycleId: 'c2',
        studentId: '1',
        content: 'Implemented the data preprocessing pipeline. Cleaned 50k records and handled missing values.',
        hours: 15,
        status: 'SUBMITTED',
        supervisorComment: ''
    }
];

export const MOCK_DOCUMENTS = [
    {
        id: 'd1',
        title: 'Project Proposal',
        type: 'PDF',
        url: '#',
        version: 1,
        status: 'ACCEPTED',
        deadline: 'Oct 01, 2026',
        submittedAt: 'Sep 29, 2026'
    },
    {
        id: 'd2',
        title: 'Requirement Analysis (Chapters 1-3)',
        type: 'DOCX',
        url: '#',
        version: 2,
        status: 'NEEDS_CHANGES',
        deadline: 'Nov 01, 2026',
        submittedAt: 'Oct 30, 2026'
    },
    {
        id: 'd3',
        title: 'Research Paper Draft',
        type: 'PDF',
        url: '#',
        version: 1,
        status: 'UPLOADED',
        deadline: 'Dec 15, 2026',
        submittedAt: 'Dec 10, 2026'
    }
];

export const MOCK_RUBRIC = [
    { id: 'r1', category: 'Content Quality', maxScore: 40, description: 'Depth of research, accuracy, and relevance.' },
    { id: 'r2', category: 'Methodology', maxScore: 30, description: 'Appropriateness of methods and technical implementation.' },
    { id: 'r3', category: 'Presentation', maxScore: 20, description: 'Clarity, structure, and writing style.' },
    { id: 'r4', category: 'Formatting', maxScore: 10, description: 'Adherence to citation and styling guidelines.' },
];

export const MOCK_MESSAGES = [
    { id: '1', senderId: 'sup1', senderName: 'Dr. Robert AI', content: 'Hello team, welcome to the project! Please review the initial roadmap.', timestamp: '10:00 AM', channel: 'general' },
    { id: '2', senderId: '1', senderName: 'Alice Student', content: 'Hi Dr. Robert! We have uploaded the proposal draft.', timestamp: '10:15 AM', channel: 'general' },
    { id: '3', senderId: 'sup1', senderName: 'Dr. Robert AI', content: 'Great, I will review it by the weekend.', timestamp: '10:20 AM', channel: 'general' },
    { id: '4', senderId: '1', senderName: 'Alice Student', content: 'Can we schedule a meeting for Friday?', timestamp: '11:00 AM', channel: 'supervisor' },
];

export const MOCK_GROUPS = [
    { id: 'g1', name: 'ResearchFlow Team', members: ['Alice', 'Bob', 'Charlie', 'Dave'], supervisor: 'Dr. Robert AI', status: 'ACTIVE' },
    { id: 'g2', name: 'AI Medics', members: ['Eve', 'Frank'], supervisor: 'Prof. Sarah Data', status: 'ACTIVE' },
    { id: 'g3', name: 'BlockChain Z', members: ['Grace', 'Heidi'], supervisor: 'Dr. James Security', status: 'PENDING_APPROVAL' },
];

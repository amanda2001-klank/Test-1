import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // 1. Create Admin
    const admin = await prisma.user.upsert({
        where: { email: 'admin@test.com' },
        update: {},
        create: {
            email: 'admin@test.com',
            name: 'Admin Coordinator',
            role: 'ADMIN',
            passwordHash: 'password', // In real app, hash this
        },
    });

    // 2. Create Supervisors
    const supervisor1 = await prisma.user.upsert({
        where: { email: 'supervisor@test.com' },
        update: {},
        create: {
            email: 'supervisor@test.com',
            name: 'Dr. Bob Supervisor',
            role: 'SUPERVISOR',
            department: 'Computer Science',
            capacity: 5,
            passwordHash: 'password',
        },
    });

    // 3. Create Student
    const student = await prisma.user.upsert({
        where: { email: 'student@test.com' },
        update: {},
        create: {
            email: 'student@test.com',
            name: 'Alice Student',
            role: 'STUDENT',
            department: 'Computer Science',
            passwordHash: 'password',
        },
    });

    // 4. Create Panel Member
    const panel = await prisma.user.upsert({
        where: { email: 'panel@test.com' },
        update: {},
        create: {
            email: 'panel@test.com',
            name: 'Dr. Grading Panel',
            role: 'PANEL_MEMBER',
            department: 'Data Science',
            passwordHash: 'password',
        },
    });

    console.log({ admin, supervisor1, student, panel });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });

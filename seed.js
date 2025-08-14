const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('🌱 Starting database seed...');

    // Create test users
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const user1 = await prisma.user.create({
      data: {
        name: 'John Doe',
        phone: '+1234567890',
        passwordHash: hashedPassword,
        language: 'en',
        emergencyContacts: ['+9876543210', '+1122334455'],
      },
    });

    const user2 = await prisma.user.create({
      data: {
        name: 'Jane Smith',
        phone: '+0987654321',
        passwordHash: hashedPassword,
        language: 'hi',
        emergencyContacts: ['+5566778899'],
      },
    });

    // Create test incidents
    await prisma.incident.createMany({
      data: [
        {
          userId: user1.id,
          latitude: 28.6139,
          longitude: 77.2090,
          category: 'THEFT',
          description: 'Wallet stolen near metro station',
          status: 'OPEN',
        },
        {
          userId: user2.id,
          latitude: 28.6129,
          longitude: 77.2295,
          category: 'HARASSMENT',
          description: 'Verbal harassment incident',
          status: 'RESOLVED',
        },
        {
          userId: user1.id,
          latitude: 28.7041,
          longitude: 77.1025,
          category: 'ACCIDENT',
          description: 'Road accident witnessed',
          status: 'IN_PROGRESS',
        },
      ],
    });

    console.log('✅ Database seeded successfully!');
    console.log('Test users created with phone numbers:');
    console.log('- +1234567890 (password: password123)');
    console.log('- +0987654321 (password: password123)');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
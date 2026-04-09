import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@agroia.ao' },
    update: {},
    create: {
      email: 'admin@agroia.ao',
      password: adminPassword,
      name: 'Administrador',
      role: 'ADMIN',
      province: 'Luanda',
      consentGiven: true,
    },
  });

  console.log('✅ Admin user created');

  // Create regular users
  const userPassword = await bcrypt.hash('user123', 10);
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'joao@agroia.ao' },
      update: {},
      create: {
        email: 'joao@agroia.ao',
        password: userPassword,
        name: 'João Manuel',
        role: 'USER',
        province: 'Huambo',
        consentGiven: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'maria@agroia.ao' },
      update: {},
      create: {
        email: 'maria@agroia.ao',
        password: userPassword,
        name: 'Maria António',
        role: 'USER',
        province: 'Benguela',
        consentGiven: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'pedro@agroia.ao' },
      update: {},
      create: {
        email: 'pedro@agroia.ao',
        password: userPassword,
        name: 'Pedro José',
        role: 'USER',
        province: 'Uíge',
        consentGiven: true,
      },
    }),
  ]);

  console.log('✅ Regular users created');

  // Create sample analyses
  const analyses = await Promise.all([
    prisma.analysis.create({
      data: {
        userId: users[0].id,
        imageUrl: 'https://example.com/corn-caterpillar.jpg',
        cropType: 'CORN',
        pestType: 'CATERPILLAR',
        confidence: 0.92,
        recommendation: 'Use pesticida orgânico de neem. Evite químicos para preservar o solo.',
        waterSaved: 50,
        carbonAvoided: 2.5,
        chemicalReduction: 100,
        latitude: -12.7766,
        longitude: 15.7395,
      },
    }),
    prisma.analysis.create({
      data: {
        userId: users[1].id,
        imageUrl: 'https://example.com/cassava-fungi.jpg',
        cropType: 'CASSAVA',
        pestType: 'FUNGI',
        confidence: 0.87,
        recommendation: 'Remova partes afetadas e aplique fungicida natural. Use rotação de culturas.',
        waterSaved: 30,
        carbonAvoided: 1.8,
        chemicalReduction: 80,
        latitude: -12.5754,
        longitude: 13.4054,
      },
    }),
    prisma.analysis.create({
      data: {
        userId: users[2].id,
        imageUrl: 'https://example.com/coffee-healthy.jpg',
        cropType: 'COFFEE',
        pestType: 'HEALTHY',
        confidence: 0.95,
        recommendation: 'Continue com práticas sustentáveis. Monitore regularmente.',
        waterSaved: 0,
        carbonAvoided: 0,
        chemicalReduction: 0,
        latitude: -7.6177,
        longitude: 15.0401,
      },
    }),
  ]);

  console.log('✅ Sample analyses created');

  // Create forum posts
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        content: 'Como combater lagartas no milho em Huambo? Tenho usado neem e funciona bem!',
        userId: users[0].id,
        userName: 'João Manuel',
        province: 'Huambo',
      },
    }),
    prisma.post.create({
      data: {
        content: 'A chuva tem sido escassa em Benguela. Alguém tem dicas sobre irrigação sustentável?',
        userId: users[1].id,
        userName: 'Maria António',
        province: 'Benguela',
      },
    }),
  ]);

  // Create replies
  await prisma.post.create({
    data: {
      content: 'Use mulching para reter umidade no solo. Funciona muito bem!',
      userId: users[2].id,
      userName: 'Pedro José',
      province: 'Uíge',
      parentId: posts[1].id,
    },
  });

  console.log('✅ Forum posts created');

  // Create alerts
  await Promise.all([
    prisma.alert.create({
      data: {
        type: 'DROUGHT',
        title: 'Alerta de Seca',
        message: 'Previsão de baixa precipitação nos próximos dias em Huambo. Reduza irrigação.',
        province: 'Huambo',
        severity: 'HIGH',
      },
    }),
    prisma.alert.create({
      data: {
        type: 'PEST_OUTBREAK',
        title: 'Surto de Fungos',
        message: 'Reportados casos de fungos em mandioca na região de Benguela. Monitore suas plantações.',
        province: 'Benguela',
        severity: 'MEDIUM',
      },
    }),
  ]);

  console.log('✅ Alerts created');

  // Create map markers
  await Promise.all([
    prisma.mapMarker.create({
      data: {
        latitude: -12.7766,
        longitude: 15.7395,
        type: 'RISK',
        description: 'Lagartas detectadas em plantação de milho',
        province: 'Huambo',
      },
    }),
    prisma.mapMarker.create({
      data: {
        latitude: -7.6177,
        longitude: 15.0401,
        type: 'SUCCESS',
        description: 'Plantação saudável com boas práticas',
        province: 'Uíge',
      },
    }),
  ]);

  console.log('✅ Map markers created');

  // Create sustainability log
  await prisma.sustainabilityLog.create({
    data: {
      totalWaterSaved: 80,
      totalCarbonAvoided: 4.3,
      totalChemicalReduction: 180,
    },
  });

  console.log('✅ Sustainability log created');

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

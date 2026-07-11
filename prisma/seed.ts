import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  console.log("🌱 Seeding DQ-ENROLL database...");

  // ---------- Users ----------
  const adminPassword = await bcrypt.hash("Admin@1234", 10);
  const studentPassword = await bcrypt.hash("Student@1234", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@dq-enroll.com" },
    update: {},
    create: {
      name: "DQ Admin",
      email: "admin@dq-enroll.com",
      hashedPassword: adminPassword,
      role: Role.ADMIN,
      emailVerified: new Date(),
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@dq-enroll.com" },
    update: {},
    create: {
      name: "Sample Student",
      email: "student@dq-enroll.com",
      hashedPassword: studentPassword,
      role: Role.STUDENT,
      emailVerified: new Date(),
      profile: {
        create: {
          phone: "+2348012345678",
          nationality: "Nigeria",
          city: "Lagos",
          country: "Nigeria",
          educationLevel: "Bachelor's Degree",
          gpa: "4.2/5.0",
          intendedIntake: "Fall 2026",
          bio: "Aspiring data scientist looking to study abroad.",
        },
      },
    },
  });

  // ---------- Countries ----------
  const countriesData = [
    { name: "United States", code: "US", flag: "🇺🇸", visaSuccess: 96 },
    { name: "Canada", code: "CA", flag: "🇨🇦", visaSuccess: 98 },
    { name: "Germany", code: "DE", flag: "🇩🇪", visaSuccess: 97 },
    { name: "United Kingdom", code: "GB", flag: "🇬🇧", visaSuccess: 95 },
    { name: "Australia", code: "AU", flag: "🇦🇺", visaSuccess: 96 },
    { name: "New Zealand", code: "NZ", flag: "🇳🇿", visaSuccess: 97 },
    { name: "Ireland", code: "IE", flag: "🇮🇪", visaSuccess: 98 },
  ];

  const countries: Record<string, string> = {};
  for (const c of countriesData) {
    const country = await prisma.country.upsert({
      where: { code: c.code },
      update: {},
      create: c,
    });
    countries[c.code] = country.id;
  }

  // ---------- Universities ----------
  const universitiesData = [
    {
      name: "University of Toronto",
      code: "CA",
      city: "Toronto",
      tuition: 45000,
      ranking: 21,
      featured: true,
      programs: ["Computer Science", "Business", "Engineering", "Medicine"],
      requirements: ["Transcript", "English Test", "Personal Statement"],
      website: "https://www.utoronto.ca",
      scholarshipsAvailable: true,
    },
    {
      name: "Technical University of Munich",
      code: "DE",
      city: "Munich",
      tuition: 3000,
      ranking: 37,
      featured: true,
      programs: ["Mechanical Engineering", "Data Science", "Physics"],
      requirements: ["Transcript", "Degree", "English Test"],
      website: "https://www.tum.de",
      scholarshipsAvailable: true,
    },
    {
      name: "University of Melbourne",
      code: "AU",
      city: "Melbourne",
      tuition: 40000,
      ranking: 14,
      featured: true,
      programs: ["Medicine", "Law", "Arts", "Science"],
      requirements: ["Transcript", "English Test", "Recommendation Letter"],
      website: "https://www.unimelb.edu.au",
      scholarshipsAvailable: false,
    },
    {
      name: "University College Dublin",
      code: "IE",
      city: "Dublin",
      tuition: 25000,
      ranking: 171,
      featured: true,
      programs: ["Finance", "Nursing", "Computer Science"],
      requirements: ["Transcript", "Personal Statement"],
      website: "https://www.ucd.ie",
      scholarshipsAvailable: true,
    },
    {
      name: "Imperial College London",
      code: "GB",
      city: "London",
      tuition: 38000,
      ranking: 6,
      featured: false,
      programs: ["Engineering", "Computing", "Medicine"],
      requirements: ["Transcript", "English Test", "Personal Statement"],
      website: "https://www.imperial.ac.uk",
      scholarshipsAvailable: true,
    },
  ];

  const universities: Record<string, string> = {};
  for (const u of universitiesData) {
    const uni = await prisma.university.upsert({
      where: { slug: slugify(u.name) },
      update: {},
      create: {
        name: u.name,
        slug: slugify(u.name),
        countryId: countries[u.code],
        city: u.city,
        tuition: u.tuition,
        ranking: u.ranking,
        featured: u.featured,
        programs: u.programs,
        requirements: u.requirements,
        website: u.website,
        scholarshipsAvailable: u.scholarshipsAvailable,
        deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90),
        description: `${u.name} is a leading institution in ${u.city}, welcoming international students.`,
      },
    });
    universities[u.name] = uni.id;
  }

  // ---------- Scholarships ----------
  const scholarships = [
    {
      title: "Global Excellence Scholarship",
      provider: "DQ-ENROLL Partners",
      amount: "Up to $20,000",
      country: "Multiple",
      level: "Undergraduate & Postgraduate",
      description: "Merit-based award for high-achieving international students.",
    },
    {
      title: "STEM Future Leaders Grant",
      provider: "Tech Universities Alliance",
      amount: "Full Tuition",
      country: "Germany",
      level: "Postgraduate",
      description: "For outstanding students in science and engineering fields.",
    },
    {
      title: "Women in Leadership Award",
      provider: "DQ-ENROLL Foundation",
      amount: "$10,000",
      country: "Canada",
      level: "Undergraduate",
      description: "Empowering the next generation of women leaders.",
    },
  ];
  for (const s of scholarships) {
    await prisma.scholarship.upsert({
      where: { slug: slugify(s.title) },
      update: {},
      create: { ...s, slug: slugify(s.title) },
    });
  }

  // ---------- Testimonials ----------
  const testimonials = [
    {
      name: "Amara Okoye",
      role: "MSc Data Science",
      country: "Germany",
      quote:
        "DQ-ENROLL took the stress out of everything. I got my visa and a scholarship I didn't even know existed!",
      featured: true,
    },
    {
      name: "Daniel Mensah",
      role: "BEng Mechanical Engineering",
      country: "Canada",
      quote:
        "From application to landing in Toronto, the team guided me at every step. Highly recommended.",
      featured: true,
    },
    {
      name: "Fatima Bello",
      role: "MBA",
      country: "United Kingdom",
      quote:
        "The dashboard made tracking my documents and deadlines effortless. Truly study abroad without stress.",
      featured: true,
    },
  ];
  for (const t of testimonials) {
    const exists = await prisma.testimonial.findFirst({
      where: { name: t.name },
    });
    if (!exists) await prisma.testimonial.create({ data: t });
  }

  // ---------- Sample application + documents for the student ----------
  const existingApp = await prisma.application.findFirst({
    where: { userId: student.id },
  });
  if (!existingApp) {
    await prisma.application.create({
      data: {
        userId: student.id,
        universityId: universities["University of Toronto"],
        program: "Computer Science",
        intake: "Fall 2026",
        stage: "UNDER_REVIEW",
        submittedAt: new Date(),
        documents: {
          create: [
            {
              userId: student.id,
              type: "PASSPORT",
              status: "APPROVED",
              url: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
              fileName: "passport.pdf",
            },
            {
              userId: student.id,
              type: "TRANSCRIPT",
              status: "PENDING",
              url: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
              fileName: "transcript.pdf",
            },
          ],
        },
      },
    });
  }

  // ---------- Notifications ----------
  const notifExists = await prisma.notification.findFirst({
    where: { userId: student.id },
  });
  if (!notifExists) {
    await prisma.notification.createMany({
      data: [
        {
          userId: student.id,
          type: "APPLICATION",
          title: "Application under review",
          message: "Your University of Toronto application is now under review.",
        },
        {
          userId: student.id,
          type: "DOCUMENT",
          title: "Document approved",
          message: "Your passport was approved.",
        },
      ],
    });
  }

  // ---------- Blog post sample ----------
  await prisma.blogPost.upsert({
    where: { slug: "how-to-choose-the-right-university" },
    update: {},
    create: {
      title: "How to Choose the Right University Abroad",
      slug: "how-to-choose-the-right-university",
      excerpt: "Five factors every international student should weigh.",
      content:
        "Choosing a university is a big decision. Consider ranking, cost, location, scholarships and career outcomes...",
      category: "Guides",
      tags: ["admissions", "guide"],
      published: true,
      author: "DQ-ENROLL Team",
      publishedAt: new Date(),
    },
  });

  console.log("✅ Seed complete.");
  console.log("   Admin:   admin@dq-enroll.com / Admin@1234");
  console.log("   Student: student@dq-enroll.com / Student@1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { faker } from "@faker-js/faker";
import { prisma } from "../lib/db";

const JOB_COUNT = 1000;
const BATCH_SIZE = 100;

const titles = [
  "Senior Front-End Developer",
  "Backend Engineer",
  "Full-Stack Developer",
  "Product Designer",
  "Data Analyst",
  "DevOps Engineer",
  "Mobile App Developer",
  "QA Engineer",
  "Engineering Manager",
  "Machine Learning Engineer",
  "Site Reliability Engineer",
  "UI Engineer",
];

const indianLocations = [
  "Bangalore, Karnataka",
  "Mumbai, Maharashtra",
  "Delhi, Delhi",
  "Hyderabad, Telangana",
  "Pune, Maharashtra",
  "Chennai, Tamil Nadu",
  "Kolkata, West Bengal",
  "Gurgaon, Haryana",
  "Noida, Uttar Pradesh",
  "Ahmedabad, Gujarat",
  "Jaipur, Rajasthan",
  "Kochi, Kerala",
  "Chandigarh, Chandigarh",
  "Indore, Madhya Pradesh",
  "Coimbatore, Tamil Nadu",
  "Lucknow, Uttar Pradesh",
  "Bhubaneswar, Odisha",
  "Visakhapatnam, Andhra Pradesh",
  "Thiruvananthapuram, Kerala",
  "Nagpur, Maharashtra",
];

const jobTypes = ["full-time", "part-time", "contract", "internship"] as const;
const experienceLevels = [
  "0-1 years",
  "1-2 years",
  "2-5 years",
  "5+ years",
] as const;

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function createSalary() {
  const min = faker.number.int({ min: 25000, max: 120000 });
  const max = min + faker.number.int({ min: 10000, max: 80000 });
  return `${formatInr(min)}-${formatInr(max)} per month`;
}

function createJob() {
  const title = faker.helpers.arrayElement(titles);
  const companyName = faker.company.name();

  return {
    title,
    companyName,
    companyImage: `https://picsum.photos/seed/${faker.string.alphanumeric(10)}/96/96`,
    location: faker.helpers.arrayElement(indianLocations),
    jobType: faker.helpers.arrayElement(jobTypes),
    experience: faker.helpers.arrayElement(experienceLevels),
    salary: createSalary(),
    description: `<p>${faker.lorem.sentences(2)}</p><p>${faker.lorem.sentences(2)}</p>`,
    postedAt: faker.date.recent({ days: 180 }),
    applicants: faker.number.int({ min: 0, max: 200 }),
  };
}

async function seed() {
  await prisma.job.deleteMany();

  const rows = Array.from({ length: JOB_COUNT }, createJob);

  for (let index = 0; index < rows.length; index += BATCH_SIZE) {
    const batch = rows.slice(index, index + BATCH_SIZE);
    await prisma.job.createMany({ data: batch });
  }

  const value = await prisma.job.count();
  const sample = await prisma.job.findMany({
    select: {
      location: true,
      salary: true,
    },
    take: 5,
  });

  const locations = await prisma.job.findMany({
    select: { location: true },
  });
  const salaries = await prisma.job.findMany({
    select: { salary: true },
  });

  const invalidLocations = locations.filter(
    (row) => !indianLocations.includes(row.location),
  );
  const invalidSalaries = salaries.filter(
    (row) => !row.salary.includes("₹") || row.salary.includes("$"),
  );

  console.log(`Inserted ${value} jobs`);
  console.log(`Indian locations only: ${invalidLocations.length === 0}`);
  console.log(`INR salaries only: ${invalidSalaries.length === 0}`);
  console.log("Sample rows:", sample);
}

seed()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

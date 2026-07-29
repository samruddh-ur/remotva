import {
  PrismaClient,
  Category,
  Level,
  EmploymentType,
  Stage,
} from "@prisma/client";
import { jobs } from "../src/data/jobs";
import { applications, experiences, alertPrefs } from "../src/data/dashboard";

const db = new PrismaClient();

// Fixed demo seeker so the dashboard has data in dev.
// (Real users come from Supabase Auth; this id is a placeholder.)
const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";

const categoryMap: Record<string, Category> = {
  Engineering: Category.ENGINEERING,
  Design: Category.DESIGN,
  Product: Category.PRODUCT,
  Marketing: Category.MARKETING,
  Data: Category.DATA,
  "Customer Success": Category.CUSTOMER_SUCCESS,
};

const levelMap: Record<string, Level> = {
  Junior: Level.JUNIOR,
  Mid: Level.MID,
  Senior: Level.SENIOR,
  Staff: Level.STAFF,
  Lead: Level.LEAD,
};

const typeMap: Record<string, EmploymentType> = {
  "Full-time": EmploymentType.FULL_TIME,
  "Part-time": EmploymentType.PART_TIME,
  Contract: EmploymentType.CONTRACT,
};

const stageMap: Record<string, Stage> = {
  Saved: Stage.SAVED,
  Applied: Stage.APPLIED,
  Interviewing: Stage.INTERVIEWING,
  Offer: Stage.OFFER,
};

async function main() {
  console.log("🌱 Seeding Remotva…");

  // Demo seeker
  await db.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {},
    create: {
      id: DEMO_USER_ID,
      email: "demo@remotva.dev",
      role: "SEEKER",
      name: "Amara Mensah",
      profile: {
        create: {
          headline: "Senior Product Designer",
          skills: ["Figma", "Design systems", "Prototyping"],
          timezone: "UTC+0",
          targetSalaryLow: 140,
          targetSalaryHigh: 165,
        },
      },
      alerts: {
        create: {
          minMatch: parseInt(alertPrefs[0].value) || 85,
          minSalary: 130,
          minTzOverlap: 4,
          worldwideOnly: true,
        },
      },
    },
  });

  // Companies (unique by name) + jobs
  const companyIdByName = new Map<string, string>();
  for (const j of jobs) {
    let companyId = companyIdByName.get(j.company);
    if (!companyId) {
      const company = await db.company.upsert({
        where: { id: `seed-${j.company.toLowerCase().replace(/\s+/g, "-")}` },
        update: {},
        create: {
          id: `seed-${j.company.toLowerCase().replace(/\s+/g, "-")}`,
          name: j.company,
          logo: j.logo,
          about: j.about,
        },
      });
      companyId = company.id;
      companyIdByName.set(j.company, companyId);
    }

    await db.job.upsert({
      where: { slug: j.slug },
      update: {},
      create: {
        slug: j.slug,
        role: j.role,
        companyId,
        category: categoryMap[j.category],
        level: levelMap[j.level],
        type: typeMap[j.type],
        tags: j.tags,
        salaryLow: j.salaryLow,
        salaryHigh: j.salaryHigh,
        timezone: j.timezone,
        region: j.region,
        summary: j.summary,
        about: j.about,
        responsibilities: j.responsibilities,
        requirements: j.requirements,
        niceToHave: j.niceToHave,
        benefits: j.benefits,
        source: "EMPLOYER",
        postedAt: new Date(Date.now() - j.postedDays * 86400_000),
      },
    });
  }

  // Demo applications for the seeker
  for (const a of applications) {
    const job = await db.job.findUnique({ where: { slug: a.slug } });
    if (!job) continue;
    await db.application.upsert({
      where: { userId_jobId: { userId: DEMO_USER_ID, jobId: job.id } },
      update: {},
      create: {
        userId: DEMO_USER_ID,
        jobId: job.id,
        stage: stageMap[a.stage],
        match: a.match,
        resumeTuned: a.resumeTuned,
        coverDrafted: a.coverDrafted,
        nextStep: a.nextStep,
      },
    });
  }

  // Community interview experiences
  for (const e of experiences) {
    const companyId = companyIdByName.get(e.company);
    if (!companyId) continue;
    // idempotent-ish: skip if an identical quote already exists
    const existing = await db.communityPost.findFirst({
      where: { quote: e.quote },
    });
    if (existing) continue;
    await db.communityPost.create({
      data: {
        userId: DEMO_USER_ID,
        companyId,
        roleTitle: e.role,
        quote: e.quote,
        helpful: e.helpful,
      },
    });
  }

  const counts = {
    companies: await db.company.count(),
    jobs: await db.job.count(),
    applications: await db.application.count(),
    posts: await db.communityPost.count(),
  };
  console.log("✅ Seed complete:", counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

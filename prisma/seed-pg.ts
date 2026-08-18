/**
 * Seed via node-postgres (pg) instead of the Prisma engine — used to seed the
 * database from environments where the Prisma query engine can't open its own
 * network connections. Same data as prisma/seed.ts. Idempotent.
 *
 * Run: node --env-file=.env --import tsx prisma/seed-pg.ts
 */
import { Client } from "pg";
import { jobs } from "../src/data/jobs";
import { applications, experiences, alertPrefs } from "../src/data/dashboard";

const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";

const categoryMap: Record<string, string> = {
  Engineering: "ENGINEERING",
  Design: "DESIGN",
  Product: "PRODUCT",
  Marketing: "MARKETING",
  Data: "DATA",
  "Customer Success": "CUSTOMER_SUCCESS",
};
const levelMap: Record<string, string> = {
  Junior: "JUNIOR",
  Mid: "MID",
  Senior: "SENIOR",
  Staff: "STAFF",
  Lead: "LEAD",
};
const typeMap: Record<string, string> = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACT",
};
const stageMap: Record<string, string> = {
  Saved: "SAVED",
  Applied: "APPLIED",
  Interviewing: "INTERVIEWING",
  Offer: "OFFER",
};

const companyId = (name: string) =>
  "seed-" + name.toLowerCase().replace(/\s+/g, "-");

async function main() {
  const c = new Client({
    connectionString: process.env.DIRECT_URL,
    ssl: { rejectUnauthorized: false },
  });
  await c.connect();

  // Demo seeker + profile + alert
  await c.query(
    `INSERT INTO "User"(id,email,role,name) VALUES($1,$2,$3::"UserRole",$4)
     ON CONFLICT (id) DO NOTHING`,
    [DEMO_USER_ID, "demo@remotva.dev", "SEEKER", "Amara Mensah"]
  );
  await c.query(
    `INSERT INTO "Profile"("userId",headline,skills,timezone,"targetSalaryLow","targetSalaryHigh","updatedAt")
     VALUES($1,$2,$3,$4,$5,$6,now()) ON CONFLICT ("userId") DO NOTHING`,
    [DEMO_USER_ID, "Senior Product Designer", ["Figma", "Design systems", "Prototyping"], "UTC+0", 140, 165]
  );
  await c.query(
    `INSERT INTO "Alert"(id,"userId","minMatch","minSalary","minTzOverlap","worldwideOnly","updatedAt")
     VALUES($1,$2,$3,$4,$5,$6,now()) ON CONFLICT (id) DO NOTHING`,
    ["alert-demo", DEMO_USER_ID, parseInt(alertPrefs[0].value) || 85, 130, 4, true]
  );

  // Companies + jobs
  const seen = new Set<string>();
  for (const j of jobs) {
    const cid = companyId(j.company);
    if (!seen.has(cid)) {
      seen.add(cid);
      await c.query(
        `INSERT INTO "Company"(id,name,logo,about) VALUES($1,$2,$3,$4)
         ON CONFLICT (id) DO NOTHING`,
        [cid, j.company, j.logo, j.about]
      );
    }
    await c.query(
      `INSERT INTO "Job"(id,slug,role,"companyId",category,level,type,tags,"salaryLow","salaryHigh",timezone,region,summary,about,responsibilities,requirements,"niceToHave",benefits,source,"postedAt")
       VALUES($1,$2,$3,$4,$5::"Category",$6::"Level",$7::"EmploymentType",$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19::"JobSource",$20)
       ON CONFLICT (slug) DO NOTHING`,
      [
        "job-" + j.slug, j.slug, j.role, cid, categoryMap[j.category], levelMap[j.level],
        typeMap[j.type], j.tags, j.salaryLow, j.salaryHigh, j.timezone, j.region,
        j.summary, j.about, j.responsibilities, j.requirements, j.niceToHave, j.benefits,
        "EMPLOYER", new Date(Date.now() - j.postedDays * 86400000),
      ]
    );
  }

  // Demo applications
  for (const a of applications) {
    await c.query(
      `INSERT INTO "Application"(id,"userId","jobId",stage,match,"resumeTuned","coverDrafted","nextStep","updatedAt")
       VALUES($1,$2,$3,$4::"Stage",$5,$6,$7,$8,now())
       ON CONFLICT ("userId","jobId") DO NOTHING`,
      ["app-" + a.slug, DEMO_USER_ID, "job-" + a.slug, stageMap[a.stage], a.match, a.resumeTuned, a.coverDrafted, a.nextStep]
    );
  }

  // Community interview experiences
  let n = 0;
  for (const e of experiences) {
    const cid = companyId(e.company);
    await c.query(
      `INSERT INTO "CommunityPost"(id,"userId","companyId","roleTitle",quote,helpful)
       VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO NOTHING`,
      ["post-" + n++, DEMO_USER_ID, cid, e.role, e.quote, e.helpful]
    );
  }

  const counts = await c.query(
    `select (select count(*) from "Company") as companies,
            (select count(*) from "Job") as jobs,
            (select count(*) from "Application") as applications,
            (select count(*) from "CommunityPost") as posts`
  );
  console.log("Seed complete:", counts.rows[0]);
  await c.end();
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});

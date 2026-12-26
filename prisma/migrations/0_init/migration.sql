-- CreateTable
CREATE TABLE "jobs" (
    "id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "jobs_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
    "title" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "company_image" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "job_type" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "salary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "posted_at" TIMESTAMPTZ(6) NOT NULL,
    "applicants" INTEGER NOT NULL,
    CONSTRAINT "jobs_job_type_check" CHECK ("job_type" in ('full-time', 'part-time', 'contract', 'internship')),
    CONSTRAINT "jobs_experience_check" CHECK ("experience" in ('0-1 years', '1-2 years', '2-5 years', '5+ years')),
    CONSTRAINT "jobs_applicants_check" CHECK ("applicants" >= 0)
);

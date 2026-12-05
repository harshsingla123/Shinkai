-- This migration originally re-created every type and table from
-- 20250723163534_create_models, which fails on any database where that
-- migration already ran. Only the changes it actually adds are kept:
-- a one-resume-per-user constraint and an index on Resume.userId.

-- CreateIndex
CREATE UNIQUE INDEX "Resume_userId_key" ON "Resume"("userId");

-- CreateIndex
CREATE INDEX "Resume_userId_idx" ON "Resume"("userId");

-- CreateTable
CREATE TABLE "Link" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sourceProjectId" TEXT,
    "sourceTaskId" TEXT,
    "targetProjectId" TEXT,
    "targetTaskId" TEXT,

    CONSTRAINT "Link_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Link_sourceProjectId_idx" ON "Link"("sourceProjectId");

-- CreateIndex
CREATE INDEX "Link_sourceTaskId_idx" ON "Link"("sourceTaskId");

-- CreateIndex
CREATE INDEX "Link_targetProjectId_idx" ON "Link"("targetProjectId");

-- CreateIndex
CREATE INDEX "Link_targetTaskId_idx" ON "Link"("targetTaskId");

-- AddForeignKey
ALTER TABLE "Link" ADD CONSTRAINT "Link_sourceProjectId_fkey" FOREIGN KEY ("sourceProjectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Link" ADD CONSTRAINT "Link_sourceTaskId_fkey" FOREIGN KEY ("sourceTaskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Link" ADD CONSTRAINT "Link_targetProjectId_fkey" FOREIGN KEY ("targetProjectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Link" ADD CONSTRAINT "Link_targetTaskId_fkey" FOREIGN KEY ("targetTaskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- у связи ровно одно начало и ровно один конец
ALTER TABLE "Link" ADD CONSTRAINT "Link_one_source"
  CHECK (num_nonnulls("sourceProjectId", "sourceTaskId") = 1);

ALTER TABLE "Link" ADD CONSTRAINT "Link_one_target"
  CHECK (num_nonnulls("targetProjectId", "targetTaskId") = 1);

-- доступ для роли, под которой работает API в проде
ALTER TABLE "Link" ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'taskflow_app') THEN
    GRANT SELECT, INSERT, UPDATE, DELETE ON "Link" TO taskflow_app;
    CREATE POLICY app_access ON "Link" TO taskflow_app
      USING (true) WITH CHECK (true);
  END IF;
END $$;
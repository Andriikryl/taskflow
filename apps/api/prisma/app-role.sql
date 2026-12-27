-- Роль, под которой работает API: только чтение и запись своих таблиц.
-- Запускать под владельцем таблиц (postgres). Пароль задаётся отдельно.
BEGIN;

CREATE ROLE taskflow_app LOGIN;

GRANT USAGE ON SCHEMA public TO taskflow_app;
GRANT SELECT, INSERT, UPDATE, DELETE
  ON "User", "Project", "Task", "Session"
  TO taskflow_app;

-- с включённым RLS роль без политики не видит ни одной строки
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Project" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Task" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;

CREATE POLICY app_access ON "User" TO taskflow_app USING (true) WITH CHECK (true);
CREATE POLICY app_access ON "Project" TO taskflow_app USING (true) WITH CHECK (true);
CREATE POLICY app_access ON "Task" TO taskflow_app USING (true) WITH CHECK (true);
CREATE POLICY app_access ON "Session" TO taskflow_app USING (true) WITH CHECK (true);

COMMIT;

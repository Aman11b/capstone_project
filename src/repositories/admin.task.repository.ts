import { pool } from "../lib/db";
import { Task } from "../types/task";

type TaskRow = Task;
type AdminTaskListFilters = {
  search?: string;
  status?: string;
};

export async function findAllTasks(
  filters: AdminTaskListFilters,
): Promise<Task[]> {
  const conditions: string[] = [];
  const values: unknown[] = [];

  let paraIndex = 1;

  if (filters.search) {
    conditions.push(`title ILIKE $${paraIndex}`);
    values.push(`%${filters.search}%`);
    paraIndex++;
  }

  if (filters.status) {
    conditions.push(`status = $${paraIndex}`);
    values.push(`${filters.status}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const result = await pool.query<TaskRow>(
    `
    SELECT id,title,status,user_id,created_at,updated_at
    FROM support_tasks
    ${whereClause}
    ORDER BY created_at DESC
    `,
    values,
  );

  return result.rows;
}

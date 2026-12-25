import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM scenarios ORDER BY created_at DESC",
    );

    return Response.json(result.rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    const result = await pool.query(
      `INSERT INTO scenarios
       (workload, recommendation, costs, elasticity)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        JSON.stringify(body.workload),
        JSON.stringify(body.recommendation),
        JSON.stringify(body.costs),
        JSON.stringify(body.elasticity),
      ],
    );

    return Response.json(result.rows[0], { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

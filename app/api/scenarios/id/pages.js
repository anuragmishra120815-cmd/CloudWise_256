import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default async function ScenarioPage({ params }) {
  const { id } = await params;

  let scenario;

  try {
    const result = await pool.query("SELECT * FROM scenarios WHERE id = $1", [
      id,
    ]);

    scenario = result.rows[0];
  } catch (error) {
    return (
      <main>
        <h1>Unable to load scenario</h1>
        <p>{error.message}</p>
      </main>
    );
  }

  if (!scenario) {
    return (
      <main>
        <h1>Scenario not found</h1>
      </main>
    );
  }

  return (
    <main style={{ padding: "30px" }}>
      <h1>CloudWise - Saved Scenario</h1>

      <h2>Workload Information</h2>
      <pre>{JSON.stringify(scenario.workload, null, 2)}</pre>

      <h2>Cloud Recommendation</h2>
      <pre>{JSON.stringify(scenario.recommendation, null, 2)}</pre>

      <h2>Monthly Cost Comparison</h2>
      <pre>{JSON.stringify(scenario.costs, null, 2)}</pre>

      <h2>Elasticity Simulation</h2>
      <pre>{JSON.stringify(scenario.elasticity, null, 2)}</pre>
    </main>
  );
}

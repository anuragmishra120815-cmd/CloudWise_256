"use client";

import { useEffect, useState } from "react";

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadScenarios() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load scenarios");
        }

        setScenarios(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadScenarios();
  }, []);

  function handleSelect(id) {
    setSelected((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      if (previous.length >= 2) {
        return previous;
      }

      return [...previous, id];
    });
  }

  const first = scenarios.find((item) => item.id === selected[0]);
  const second = scenarios.find((item) => item.id === selected[1]);

  function formatValue(value) {
    if (value === null || value === undefined) return "-";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  }

  function compareValues(label, firstValue, secondValue) {
    return (
      <tr key={label}>
        <td>{label}</td>
        <td>{formatValue(firstValue)}</td>
        <td>{formatValue(secondValue)}</td>
      </tr>
    );
  }

  return (
    <main className="container">
      <h1>Saved Scenarios</h1>
      <p>View and compare your saved CloudWise scenarios.</p>

      <p>
        <a href="/">Back to Dashboard</a>
      </p>

      {loading && <p>Loading scenarios...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && scenarios.length === 0 && (
        <p>No saved scenarios found. Save a workload first.</p>
      )}

      <section>
        <h2>Available Scenarios</h2>

        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            style={{
              border: "1px solid #888",
              padding: "15px",
              marginBottom: "12px",
              borderRadius: "8px",
            }}
          >
            <label>
              <input
                type="checkbox"
                checked={selected.includes(scenario.id)}
                onChange={() => handleSelect(scenario.id)}
                disabled={
                  selected.length === 2 && !selected.includes(scenario.id)
                }
              />{" "}
              Select for comparison
            </label>

            <p>
              <strong>Scenario ID:</strong> {scenario.id}
            </p>

            <p>
              <strong>Users:</strong> {scenario.workload?.users}
            </p>

            <p>
              <strong>Service Model:</strong>{" "}
              {scenario.recommendation?.serviceModel}
            </p>

            <p>
              <strong>Deployment Model:</strong>{" "}
              {scenario.recommendation?.deploymentModel}
            </p>

            <a href={`/scenario/${scenario.id}`}>Open Scenario</a>
          </div>
        ))}
      </section>

      <section>
        <h2>Side-by-Side Comparison</h2>
        <p>Select any two scenarios above to compare them.</p>

        {first && second ? (
          <div style={{ overflowX: "auto" }}>
            <table
              border="1"
              cellPadding="10"
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Scenario 1</th>
                  <th>Scenario 2</th>
                </tr>
              </thead>

              <tbody>
                {compareValues(
                  "Users",
                  first.workload?.users,
                  second.workload?.users,
                )}

                {compareValues(
                  "Storage (GB)",
                  first.workload?.storage,
                  second.workload?.storage,
                )}

                {compareValues(
                  "Data Transfer (GB)",
                  first.workload?.dataOut,
                  second.workload?.dataOut,
                )}

                {compareValues(
                  "Service Model",
                  first.recommendation?.serviceModel,
                  second.recommendation?.serviceModel,
                )}

                {compareValues(
                  "Deployment Model",
                  first.recommendation?.deploymentModel,
                  second.recommendation?.deploymentModel,
                )}

                {compareValues(
                  "Peak Instances",
                  first.elasticity?.peakInstances,
                  second.elasticity?.peakInstances,
                )}

                {compareValues(
                  "Money Saved (₹)",
                  first.elasticity?.moneySaved,
                  second.elasticity?.moneySaved,
                )}

                {compareValues(
                  "Over-Provisioning Waste (%)",
                  first.elasticity?.waste,
                  second.elasticity?.waste,
                )}

                {compareValues(
                  "SLA Breach Hours",
                  first.elasticity?.breachHours?.join(", "),
                  second.elasticity?.breachHours?.join(", "),
                )}

                {first.costs?.map((cost, index) =>
                  compareValues(
                    cost.name + " Total (₹)",
                    cost.total,
                    second.costs?.find((item) => item.name === cost.name)
                      ?.total,
                  ),
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Select exactly two scenarios to compare.</p>
        )}
      </section>
    </main>
  );
}

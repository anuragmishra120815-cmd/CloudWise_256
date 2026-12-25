"use client";

import { useState } from "react";
import { getRecommendation } from "../lib/recommendation";
import { calculateCosts } from "../lib/costCalculator";
import { simulateElasticity } from "../lib/elasticity";

export default function Home() {
  const [users, setUsers] = useState("");
  const [storage, setStorage] = useState("");
  const [dataOut, setDataOut] = useState("");
  const [osControl, setOsControl] = useState("No");
  const [campusData, setCampusData] = useState("No");
  const [traffic, setTraffic] = useState(Array(24).fill("0"));

  const [result, setResult] = useState(null);
  const [costs, setCosts] = useState([]);
  const [elasticity, setElasticity] = useState(null);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [savedScenarioId, setSavedScenarioId] = useState("");

  function updateTraffic(index, value) {
    const updated = [...traffic];
    updated[index] = value;
    setTraffic(updated);
  }

  async function handleRecommendation() {
    if (!users || !storage || !dataOut) {
      setMessage("Please fill all workload details.");
      return;
    }

    if (
      Number(users) < 1 ||
      Number(storage) < 0 ||
      Number(dataOut) < 0 ||
      !Number.isFinite(Number(users)) ||
      !Number.isFinite(Number(storage)) ||
      !Number.isFinite(Number(dataOut)) ||
      traffic.some(
        (value) =>
          value === "" || !Number.isFinite(Number(value)) || Number(value) < 0,
      )
    ) {
      setMessage("Please enter valid non-negative workload values.");
      return;
    }

    setSaving(true);
    setMessage("");
    setSavedScenarioId("");

    try {
      const workload = {
        users: Number(users),
        storage: Number(storage),
        dataOut: Number(dataOut),
        osControl,
        campusData,
        traffic: traffic.map(Number),
      };

      const recommendation = getRecommendation(workload);
      const costResult = calculateCosts(workload);
      const elasticityResult = simulateElasticity(workload.traffic);

      setResult(recommendation);
      setCosts(costResult);
      setElasticity(elasticityResult);

      const response = await fetch("/api/scenarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          workload,
          recommendation,
          costs: costResult,
          elasticity: elasticityResult,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not save scenario.");
      }

      setSavedScenarioId(data.id);
      setMessage("Recommendation generated and saved successfully!");
    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="container">
      <h1>CloudWise</h1>
      <p>Cloud Service Model and Cost Advisor</p>

      <p>
        <a href="/how-we-decide">How We Decide</a>
        {" | "}
        <a href="/scenarioss">Saved Scenarios</a>
      </p>

      <section>
        <h2>Workload Information</h2>

        <label>Number of Users</label>
        <input
          type="number"
          min="1"
          value={users}
          onChange={(e) => setUsers(e.target.value)}
          placeholder="Enter number of users"
        />

        <label>Storage Required (GB)</label>
        <input
          type="number"
          min="0"
          value={storage}
          onChange={(e) => setStorage(e.target.value)}
          placeholder="Enter storage"
        />

        <label>Data Transfer Out (GB)</label>
        <input
          type="number"
          min="0"
          value={dataOut}
          onChange={(e) => setDataOut(e.target.value)}
          placeholder="Enter data transfer"
        />

        <label>OS-level Control Required?</label>
        <select
          value={osControl}
          onChange={(e) => setOsControl(e.target.value)}
        >
          <option>No</option>
          <option>Yes</option>
        </select>

        <label>Does Data Need to Stay on Campus?</label>
        <select
          value={campusData}
          onChange={(e) => setCampusData(e.target.value)}
        >
          <option>No</option>
          <option>Yes</option>
        </select>
      </section>

      <section>
        <h2>24-Hour Traffic Curve</h2>
        <p>Enter requests per second for each hour.</p>

        <div className="traffic">
          {traffic.map((value, index) => (
            <div key={index}>
              <label>{index}:00</label>
              <input
                type="number"
                min="0"
                value={value}
                onChange={(e) => updateTraffic(index, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <button onClick={handleRecommendation} disabled={saving}>
          {saving ? "Saving..." : "Get Recommendation"}
        </button>

        {message && <p>{message}</p>}

        {savedScenarioId && (
          <p>
            Scenario ID: {savedScenarioId}
            <br />
            Shareable Link:{" "}
            <a
              href={`/scenario/${savedScenarioId}`}
              target="_blank"
              rel="noreferrer"
            >
              Open Saved Scenario
            </a>
          </p>
        )}
      </section>

      {result && (
        <section>
          <h2>Cloud Recommendation</h2>

          <h3>Service Model: {result.serviceModel}</h3>
          <p>{result.serviceReason}</p>

          <h3>Deployment Model: {result.deploymentModel}</h3>
          <p>{result.deploymentReason}</p>
        </section>
      )}

      {costs.length > 0 && (
        <section>
          <h2>Monthly Cost Comparison</h2>

          <table>
            <thead>
              <tr>
                <th>Cloud Model</th>
                <th>Compute (₹)</th>
                <th>Storage (₹)</th>
                <th>Transfer (₹)</th>
                <th>Total (₹)</th>
              </tr>
            </thead>

            <tbody>
              {costs.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.compute}</td>
                  <td>{item.storage}</td>
                  <td>{item.transfer}</td>
                  <td>{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {elasticity && (
        <section>
          <h2>24-Hour Elasticity Simulation</h2>

          <p>Peak Instances: {elasticity.peakInstances}</p>
          <p>Fixed Provisioning Cost: ₹{elasticity.fixedCost}</p>
          <p>Auto Scaling Cost: ₹{elasticity.scalingCost}</p>
          <p>Money Saved: ₹{elasticity.moneySaved}</p>
          <p>Over-Provisioning Waste: {elasticity.waste}%</p>

          <h3>Elasticity Scaling Chart</h3>

          <p>Hourly running instances compared with fixed peak capacity.</p>

          <div
            style={{
              display: "flex",
              alignItems: "end",
              gap: "5px",
              height: "200px",
              padding: "15px 5px 0",
              borderBottom: "2px solid #888",
              overflowX: "auto",
            }}
          >
            {elasticity.simulation.map((item) => (
              <div
                key={item.hour}
                title={`Hour ${item.hour}: Required ${item.required}, Running ${item.running}`}
                style={{
                  minWidth: "18px",
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "end",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    height: `${(item.running / elasticity.peakInstances) * 150}px`,
                    width: "100%",
                    backgroundColor: item.breach ? "#dc2626" : "#2563eb",
                    borderRadius: "4px 4px 0 0",
                  }}
                />
                <small>{item.hour}</small>
              </div>
            ))}
          </div>

          <p>
            <span style={{ color: "#2563eb" }}>■</span> Running instances
            {" | "}
            <span style={{ color: "#dc2626" }}>■</span> SLA breach
          </p>

          <p>
            Fixed provisioning: {elasticity.peakInstances} instances throughout
            24 hours.
          </p>

          <h3>Hourly Instance Comparison</h3>

          <table>
            <thead>
              <tr>
                <th>Hour</th>
                <th>Traffic</th>
                <th>Instances Needed</th>
                <th>Running Instances</th>
                <th>SLA Status</th>
              </tr>
            </thead>

            <tbody>
              {elasticity.simulation.map((item) => (
                <tr key={item.hour}>
                  <td>{item.hour}:00</td>
                  <td>{item.traffic}</td>
                  <td>{item.required}</td>
                  <td>{item.running}</td>
                  <td>{item.breach ? "Breach" : "OK"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>SLA Breach Hours</h3>

          {elasticity.breachHours.length > 0 ? (
            elasticity.breachHours.map((hour) => (
              <p key={hour}>Hour {hour}:00</p>
            ))
          ) : (
            <p>No SLA breaches.</p>
          )}
        </section>
      )}
    </main>
  );
}

import { calculateCosts } from "../../../../lib/costCalculator.js";

export async function POST(request) {
  try {
    const workload = await request.json();

    if (
      !workload ||
      !Array.isArray(workload.traffic) ||
      workload.traffic.length !== 24
    ) {
      return Response.json(
        { error: "Traffic must contain exactly 24 values." },
        { status: 400 },
      );
    }

    const users = Number(workload.users);
    const storage = Number(workload.storage);
    const dataOut = Number(workload.dataOut);

    if (
      !Number.isFinite(users) ||
      users < 0 ||
      !Number.isFinite(storage) ||
      storage < 0 ||
      !Number.isFinite(dataOut) ||
      dataOut < 0
    ) {
      return Response.json(
        { error: "Invalid workload values." },
        { status: 400 },
      );
    }

    const result = calculateCosts({
      ...workload,
      users,
      storage,
      dataOut,
      traffic: workload.traffic.map(Number),
    });

    return Response.json({
      success: true,
      costs: result,
    });
  } catch (error) {
    return Response.json(
      { error: error.message || "Estimate failed." },
      { status: 500 },
    );
  }
}

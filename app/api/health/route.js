export async function GET() {
  return Response.json({
    status: "OK",
    project: "CloudWise",
    message: "Backend is running",
    timestamp: new Date().toISOString(),
  });
}

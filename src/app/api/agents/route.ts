import { NextResponse } from "next/server";
import { guardErrorResponse, requirePermission } from "@/features/auth/guard";
import { listAgents } from "@/features/agents/services/agents";

export async function GET() {
  // RBAC: listing agents requires { agent: ["read"] }.
  try {
    await requirePermission({ agent: ["read"] });
  } catch (error) {
    return guardErrorResponse(error);
  }

  const agents = await listAgents();
  return NextResponse.json({ agents });
}

export async function POST() {
  // RBAC: creating agents requires { agent: ["create"] }.
  try {
    await requirePermission({ agent: ["create"] });
  } catch (error) {
    return guardErrorResponse(error);
  }

  return NextResponse.json(
    { error: "Agents feature is not implemented yet — persistence lands with the agents schema milestone" },
    { status: 501 },
  );
}

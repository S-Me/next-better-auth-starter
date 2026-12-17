import { NextResponse } from "next/server";
import { guardErrorResponse, requirePermission } from "@/features/auth/guard";
import { listRuns } from "@/features/runs/services/runs";

export async function GET() {
  // RBAC: runs are read-only ({ run: ["read"] }); ownership filtering
  // happens in the runs repository once persistence lands.
  try {
    await requirePermission({ run: ["read"] });
  } catch (error) {
    return guardErrorResponse(error);
  }

  const runs = await listRuns();
  return NextResponse.json({ runs });
}

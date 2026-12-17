import { NextResponse } from "next/server";
import { guardErrorResponse, requirePermission } from "@/features/auth/guard";
import { listProviders } from "@/features/providers/services/providers";

export async function GET() {
  // RBAC: listing providers requires { provider: ["read"] }.
  try {
    await requirePermission({ provider: ["read"] });
  } catch (error) {
    return guardErrorResponse(error);
  }

  const providers = await listProviders();
  return NextResponse.json({ providers });
}

export async function POST() {
  // RBAC: creating providers requires { provider: ["create"] }.
  try {
    await requirePermission({ provider: ["create"] });
  } catch (error) {
    return guardErrorResponse(error);
  }

  return NextResponse.json(
    { error: "Providers feature is not implemented yet — persistence lands with the providers schema milestone" },
    { status: 501 },
  );
}

import { NextRequest, NextResponse } from "next/server";

export default function middleware(req: NextRequest) {
    // Add auth checks here later (e.g. protect /dashboard, redirect to /login if not logged in)
    return NextResponse.next();
}
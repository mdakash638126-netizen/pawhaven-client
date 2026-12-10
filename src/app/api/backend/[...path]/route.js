
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// ========================================
// 1. ENVIRONMENT VARIABLES
// ========================================

const BACKEND_API_URL = process.env.BACKEND_API_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

// Debug: Secret-এর আসল value কখনো console-এ দেখাবে না
console.log("========== PROXY ENV CHECK ==========");
console.log("BACKEND_API_URL:", BACKEND_API_URL || "MISSING");
console.log(
    "INTERNAL_API_SECRET:",
    INTERNAL_API_SECRET ? "LOADED" : "MISSING"
);
console.log("=====================================");

// ========================================
// 2. ALLOWED API ROUTES
// ========================================

function isAllowedRoute(method, path, searchParams) {
    const joinedPath = path.join("/");

    // My Listings
    if (
        method === "GET" &&
        joinedPath === "api/pets/my-listings"
    ) {
        return true;
    }

    // Add Pet
    if (
        method === "POST" &&
        joinedPath === "api/pets"
    ) {
        return true;
    }

    // Update / Delete Pet
    if (
        (method === "PATCH" || method === "DELETE") &&
        /^api\/pets\/[a-fA-F0-9]{24}$/.test(joinedPath)
    ) {
        return true;
    }

    // Get Pet Adoption Requests
    if (
        method === "GET" &&
        joinedPath === "api/requests" &&
        searchParams.has("petId")
    ) {
        return true;
    }

    // My Requests
    if (
        method === "GET" &&
        joinedPath === "api/requests/my-requests"
    ) {
        return true;
    }

    // Create Adoption Request
    if (
        method === "POST" &&
        joinedPath === "api/requests"
    ) {
        return true;
    }

    // Cancel Adoption Request
    if (
        method === "DELETE" &&
        /^api\/requests\/[a-fA-F0-9]{24}$/.test(joinedPath)
    ) {
        return true;
    }

    // Approve / Reject Adoption Request
    if (
        method === "PATCH" &&
        /^api\/requests\/[a-fA-F0-9]{24}\/(approve|reject)$/.test(joinedPath)
    ) {
        return true;
    }

    return false;
}

// ========================================
// 3. MAIN PROXY FUNCTION
// ========================================

async function proxyRequest(request, context) {
    try {
        // Check environment configuration
        if (!BACKEND_API_URL || !INTERNAL_API_SECRET) {
            console.error("Backend proxy configuration missing:", {
                backendUrl: Boolean(BACKEND_API_URL),
                internalSecret: Boolean(INTERNAL_API_SECRET),
            });

            return NextResponse.json(
                {
                    success: false,
                    message: "Backend proxy is not configured.",
                },
                { status: 500 }
            );
        }

        // Get dynamic route parameters
        const { path = [] } = await context.params;

        const incomingUrl = new URL(request.url);

        // Check allowed routes
        if (
            !isAllowedRoute(
                request.method,
                path,
                incomingUrl.searchParams
            )
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "API route not allowed.",
                },
                { status: 403 }
            );
        }

        // ========================================
        // 4. VERIFY BETTER AUTH SESSION
        // ========================================

        const session = await auth.api.getSession({
            headers: await headers(),
        });

        if (!session?.user?.id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please login to continue.",
                },
                { status: 401 }
            );
        }

        const user = session.user;

        // ========================================
        // 5. BUILD BACKEND URL
        // ========================================

        const baseUrl = BACKEND_API_URL.endsWith("/")
            ? BACKEND_API_URL
            : `${BACKEND_API_URL}/`;

        const backendUrl = new URL(
            `${path.join("/")}${incomingUrl.search}`,
            baseUrl
        );

        // ========================================
        // 6. TRUSTED REQUEST HEADERS
        // ========================================

        const requestHeaders = {
            "x-internal-api-key": INTERNAL_API_SECRET,
            "x-authenticated-user-id": String(user.id),
            "x-authenticated-user-email": String(user.email || ""),
            "x-authenticated-user-name": String(user.name || ""),
        };

        // ========================================
        // 7. REQUEST BODY
        // ========================================

        let body;

        if (
            request.method !== "GET" &&
            request.method !== "HEAD"
        ) {
            body = await request.text();

            if (body) {
                requestHeaders["Content-Type"] =
                    request.headers.get("content-type") ||
                    "application/json";
            }
        }

        // ========================================
        // 8. SEND REQUEST TO EXPRESS BACKEND
        // ========================================

        const backendResponse = await fetch(backendUrl, {
            method: request.method,
            headers: requestHeaders,
            body,
            cache: "no-store",
        });

        const responseText = await backendResponse.text();

        // ========================================
        // 9. RETURN BACKEND RESPONSE
        // ========================================

        return new NextResponse(responseText, {
            status: backendResponse.status,
            headers: {
                "Content-Type":
                    backendResponse.headers.get("content-type") ||
                    "application/json",
                "Cache-Control": "no-store",
            },
        });

    } catch (error) {
        console.error("Backend Proxy Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Could not connect to the backend.",
            },
            { status: 500 }
        );
    }
}

// ========================================
// 10. HTTP METHODS
// ========================================

export async function GET(request, context) {
    return proxyRequest(request, context);
}

export async function POST(request, context) {
    return proxyRequest(request, context);
}

export async function PATCH(request, context) {
    return proxyRequest(request, context);
}

export async function DELETE(request, context) {
    return proxyRequest(request, context);
}

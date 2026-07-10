import { createClient } from "@deepgram/sdk";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const key = process.env.DEEPGRAM_API_KEY;

        if (!key) {
            console.error("❌ DEEPGRAM_API_KEY is not defined in environment variables.");
            return new NextResponse("Deepgram API key is not configured", { status: 500 });
        }

        const deepgram = createClient(key);
        const projects = await deepgram.manage.getProjects();
        
        if (!projects || !projects.result || !projects.result.projects || projects.result.projects.length === 0) {
            console.error("❌ No Deepgram projects found.");
            return new NextResponse("No Deepgram projects found", { status: 500 });
        }

        const projectId = projects.result.projects[0].project_id;
        
        // Generate a temporary API key with a 60-second Time To Live (TTL)
        const newKey = await deepgram.manage.createProjectKey(projectId, {
            comment: "Temporary client key for Voice Agent",
            scopes: ["usage:write"],
            time_to_live: 60
        });

        if (!newKey || !newKey.result || !newKey.result.key) {
            console.error("❌ Failed to create temporary key:", newKey);
            return new NextResponse("Failed to generate temporary key", { status: 500 });
        }

        return NextResponse.json({ token: newKey.result.key });
    } catch (error) {
        console.error("❌ Token route error:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}


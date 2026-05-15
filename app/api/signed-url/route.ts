import { NextResponse } from "next/server";
import { ElevenLabsClient } from "elevenlabs";

type ElevenLabsErrorDetail = {
  status?: string;
  message?: string;
};

type ElevenLabsError = {
  statusCode?: number;
  message?: string;
  body?: {
    detail?: ElevenLabsErrorDetail;
  };
};

export async function GET() {
  const agentId = process.env.AGENT_ID;
  const apiKey = process.env.ELEVENLABS_API_KEY;
  
  if (!agentId || agentId === "your_agent_id_here") {
    return NextResponse.json(
      { error: "AGENT_ID is not set or using placeholder value. Please set your real ElevenLabs Agent ID in .env" },
      { status: 400 }
    );
  }
  
  if (!apiKey || apiKey === "your_api_key_here") {
    return NextResponse.json(
      { error: "ELEVENLABS_API_KEY is not set or using placeholder value. Please set your real ElevenLabs API key in .env" },
      { status: 400 }
    );
  }
  
  try {
    const client = new ElevenLabsClient({
      apiKey: apiKey
    });
    const response = await client.conversationalAi.getSignedUrl({
      agent_id: agentId,
    });
    return NextResponse.json({ signedUrl: response.signed_url });
  } catch (error: unknown) {
    const typedError = error as ElevenLabsError;
    console.error("Error:", error);
    
    // Handle specific error cases
    if (typedError.statusCode === 401) {
      const errorDetail = typedError.body?.detail;
      if (errorDetail?.status === "missing_permissions") {
        return NextResponse.json(
          { 
            error: "API key missing permissions",
            message: "Your ElevenLabs API key doesn't have 'convai_write' permission. You need a Conversational AI subscription and the right API key permissions.",
            details: errorDetail.message
          },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Unauthorized - Invalid API key" },
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { 
        error: "Failed to get signed URL",
        message: typedError.message || "Unknown error occurred"
      },
      { status: 500 }
    );
  }
}

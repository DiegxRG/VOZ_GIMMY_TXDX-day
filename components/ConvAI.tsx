"use client";

import { Button } from "@/components/ui/button";
import * as React from "react";
import { useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useConversation } from "@11labs/react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

async function requestMicrophonePermission() {
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    return true;
  } catch {
    console.error("Microphone permission denied");
    return false;
  }
}

async function getSignedUrl(): Promise<string> {
  const response = await fetch("/api/signed-url");
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.message || errorData.error || "Failed to get signed url";
    throw Error(errorMessage);
  }
  const data = await response.json();
  return data.signedUrl;
}

export function ConvAI() {
  const [isConnecting, setIsConnecting] = React.useState(false);
  
  const conversation = useConversation({
    onConnect: () => {
      console.log("connected");
      setIsConnecting(false);
    },
    onDisconnect: () => {
      console.log("disconnected");
      setIsConnecting(false);
    },
    onError: error => {
      console.log(error);
      setIsConnecting(false);
      alert("An error occurred during the conversation");
    },
    onMessage: message => {
      console.log(message);
    },
  });

  async function startConversation() {
    try {
      setIsConnecting(true);
      const hasPermission = await requestMicrophonePermission();
      if (!hasPermission) {
        alert("Microphone permission is required to start a conversation.");
        setIsConnecting(false);
        return;
      }
      const signedUrl = await getSignedUrl();
      const conversationId = await conversation.startSession({ signedUrl });
      console.log(conversationId);
    } catch (error: any) {
      console.error("Failed to start conversation:", error);
      alert(`Failed to start conversation: ${error.message}`);
      setIsConnecting(false);
    }
  }

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  return (
    <div className={"flex justify-center items-center gap-x-4"}>
      <Card className={"rounded-3xl"}>
        <CardContent>
          <CardHeader>
            <CardTitle className={"text-center"}>
              {isConnecting
                ? "Connecting..."
                : conversation.status === "connected"
                ? conversation.isSpeaking
                  ? "Agent is speaking"
                  : "Listening..."
                : "Ready to chat"}
            </CardTitle>
          </CardHeader>
          <div className={"flex flex-col gap-y-4 text-center"}>
            <div
              className={cn(
                "orb my-16 mx-12",
                isConnecting
                  ? "animate-pulse orb-inactive"
                  : conversation.status === "connected" && conversation.isSpeaking
                  ? "orb-active animate-orb"
                  : conversation.status === "connected"
                  ? "animate-orb-slow orb-inactive"
                  : "orb-inactive"
              )}
            ></div>

            <Button
              variant={"outline"}
              className={"rounded-full"}
              size={"lg"}
              disabled={
                isConnecting || (conversation !== null && conversation.status === "connected")
              }
              onClick={startConversation}
            >
              {isConnecting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isConnecting ? "Connecting..." : "Start conversation"}
            </Button>
            <Button
              variant={"outline"}
              className={"rounded-full"}
              size={"lg"}
              disabled={conversation === null}
              onClick={stopConversation}
            >
              End conversation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

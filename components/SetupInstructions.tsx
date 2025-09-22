"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ExternalLink, Key, Bot } from "lucide-react";

export function SetupInstructions() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Setup Required
          </CardTitle>
          <CardDescription>
            Configure your ElevenLabs credentials to enable conversational AI
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <Bot className="h-4 w-4" />
            <AlertTitle>Configuration Needed</AlertTitle>
            <AlertDescription>
              This application requires ElevenLabs API credentials and a Conversational AI subscription.
            </AlertDescription>
          </Alert>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Step 1: Get ElevenLabs API Key</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>
                  Go to{" "}
                  <a 
                    href="https://elevenlabs.io/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    ElevenLabs <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>Sign up or log into your account</li>
                <li>Navigate to your profile settings</li>
                <li>Generate an API key with <strong>Conversational AI permissions</strong></li>
                <li>Note: You need a paid subscription for Conversational AI features</li>
              </ol>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Step 2: Create Conversational AI Agent</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>
                  Follow the{" "}
                  <a 
                    href="https://elevenlabs.io/docs/conversational-ai/docs/agent-setup" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    Agent Setup Guide <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>Create a new Conversational AI agent</li>
                <li>Copy the Agent ID from your created agent</li>
              </ol>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Step 3: Update Environment Variables</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Open the <code className="bg-gray-100 px-2 py-1 rounded">.env</code> file in your project root</li>
                <li>Replace <code className="bg-gray-100 px-2 py-1 rounded">your_api_key_here</code> with your actual ElevenLabs API key</li>
                <li>Replace <code className="bg-gray-100 px-2 py-1 rounded">your_agent_id_here</code> with your actual Agent ID</li>
                <li>Save the file and restart the development server</li>
              </ol>
            </div>
            
            <Alert>
              <AlertTitle>Common Issues</AlertTitle>
              <AlertDescription className="space-y-2">
                <p><strong>401 Error (Missing Permissions):</strong> Your API key needs "convai_write" permission. Make sure you have a Conversational AI subscription.</p>
                <p><strong>Agent ID Error:</strong> Ensure your Agent ID is correctly copied from the ElevenLabs dashboard.</p>
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
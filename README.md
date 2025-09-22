# Conversational AI Demo

A Next.js application that enables voice-powered AI conversations using ElevenLabs' Conversational AI SDK. This project provides a clean, modern interface for real-time voice interactions with AI agents.

![Conversational AI Demo](https://img.shields.io/badge/Next.js-15.0.2-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0--rc-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🎤 **Real-time Voice Conversations** with AI agents
- 🎨 **Modern UI** with smooth animations and visual feedback
- 🔄 **Loading States** for better user experience
- 📱 **Responsive Design** that works on all devices
- 🎯 **Clean Interface** focused on voice interaction
- ⚡ **Fast Development** with Next.js 15 and Turbopack

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- ElevenLabs account with Conversational AI subscription
- Microphone access for voice input

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd conversation-ai

# Install dependencies
npm install --legacy-peer-deps
```

### 2. Environment Setup

Copy the environment template:

```bash
cp .env.example .env
```

Edit the `.env` file and add your credentials:

```env
# ElevenLabs Conversational AI Agent ID
AGENT_ID="your_agent_id_here"

# ElevenLabs API Key
ELEVENLABS_API_KEY="your_api_key_here"
```

### 3. Get ElevenLabs Credentials

#### Step 1: Get API Key
1. Go to [ElevenLabs](https://elevenlabs.io/)
2. Sign up or log into your account
3. Navigate to **Profile Settings** → **API Keys**
4. Create a new API key with **Conversational AI permissions**
5. Copy the API key to your `.env` file

> **Note**: You need a paid ElevenLabs subscription with Conversational AI access. The API key must have `convai_write` permission.

#### Step 2: Create Agent
1. Follow the [ElevenLabs Agent Setup Guide](https://elevenlabs.io/docs/conversational-ai/docs/agent-setup)
2. Create a new Conversational AI agent
3. Configure your agent's voice, personality, and behavior
4. Copy the **Agent ID** to your `.env` file

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) to view the application.

## 🏗️ Project Structure

```
conversation-ai/
├── app/                    # Next.js App Router
│   ├── api/
│   │   └── signed-url/     # API endpoint for ElevenLabs signed URLs
│   ├── globals.css         # Global styles and animations
│   ├── layout.tsx          # Root layout component
│   └── page.tsx            # Main page component
├── components/             # React components
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx      # Button component
│   │   ├── card.tsx        # Card component
│   │   └── alert.tsx       # Alert component
│   └── ConvAI.tsx          # Main conversation interface
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── config/                 # Configuration files
└── .env                    # Environment variables (you create this)
```

## 🔧 How It Works

### Architecture Overview

1. **Frontend (ConvAI.tsx)**: The main React component that handles the voice interface
2. **API Route (/api/signed-url)**: Server-side endpoint that generates signed URLs for ElevenLabs
3. **ElevenLabs SDK**: Handles real-time voice communication with AI agents

### Code Flow

#### 1. User Interaction
```typescript
// User clicks "Start conversation"
startConversation() → requestMicrophonePermission() → getSignedUrl() → conversation.startSession()
```

#### 2. API Communication
```typescript
// Client requests signed URL from our API
fetch('/api/signed-url') → ElevenLabsClient.getSignedUrl() → Returns WebSocket URL
```

#### 3. Real-time Voice
```typescript
// ElevenLabs SDK manages WebSocket connection
WebSocket Connection → Voice Input → AI Processing → Voice Output
```

### Key Components

#### ConvAI Component (`components/ConvAI.tsx`)
The main interface component that:
- Manages conversation state and UI
- Handles microphone permissions
- Provides visual feedback through animations
- Controls conversation flow (start/stop)

```typescript
const conversation = useConversation({
  onConnect: () => setIsConnecting(false),
  onDisconnect: () => setIsConnecting(false),
  onError: (error) => handleError(error),
  onMessage: (message) => console.log(message)
});
```

#### API Route (`app/api/signed-url/route.ts`)
Server-side endpoint that:
- Validates environment variables
- Creates ElevenLabs client
- Generates signed URLs for WebSocket connections
- Handles authentication errors

```typescript
const client = new ElevenLabsClient({ apiKey });
const response = await client.conversationalAi.getSignedUrl({
  agent_id: agentId
});
```

### UI States

The interface provides clear visual feedback:

| State | Status Text | Button | Orb Animation |
|-------|-------------|--------|--------------|
| Initial | "Ready to chat" | "Start conversation" | Static |
| Connecting | "Connecting..." | "Connecting..." + Spinner | Pulse |
| Listening | "Listening..." | Disabled | Slow pulse |
| Speaking | "Agent is speaking" | Disabled | Active animation |

## 🎨 Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Custom CSS** for orb animations (`globals.css`)
- **Lucide React** for icons

## 🛠️ Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🚨 Troubleshooting

### Common Issues

#### 401 Error - Missing Permissions
```
Error: The API key you used is missing the permission convai_write
```
**Solution**: Ensure your ElevenLabs API key has Conversational AI permissions and you have an active subscription.

#### Agent ID Not Found
```
Error: AGENT_ID is not set or using placeholder value
```
**Solution**: Make sure you've created an agent and copied the correct Agent ID to your `.env` file.

#### Microphone Permission Denied
```
Error: Microphone permission is required
```
**Solution**: Allow microphone access in your browser when prompted.

#### Dependency Issues
```
npm error ERESOLVE unable to resolve dependency tree
```
**Solution**: Use `npm install --legacy-peer-deps` due to React 19 RC compatibility.

### Debug Mode

To enable detailed logging, check the browser console for:
- Connection status updates
- Message events
- Error details

## 📚 Learn More

- [ElevenLabs Conversational AI Documentation](https://elevenlabs.io/docs/conversational-ai/quickstart)
- [ElevenLabs React SDK](https://elevenlabs.io/docs/libraries/conversational-ai-sdk-js)
- [Next.js Documentation](https://nextjs.org/docs)
- [ElevenLabs Agent Setup Guide](https://elevenlabs.io/docs/conversational-ai/docs/agent-setup)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using ElevenLabs Conversational AI**

"use client";

import * as React from "react";
import { useCallback } from "react";
import { Loader2 } from "lucide-react";
import { useConversation } from "@11labs/react";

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
    const errorMessage = errorData.message || errorData.error || "No se pudo obtener la URL firmada";
    throw Error(errorMessage);
  }
  const data = await response.json();
  return data.signedUrl;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "Error desconocido";
}

type AgentPhase = "idle" | "connecting" | "listening" | "speaking";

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
      alert("Ocurrio un error durante la conversacion.");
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
        alert("Se requiere permiso de microfono para iniciar la conversacion.");
        setIsConnecting(false);
        return;
      }
      const signedUrl = await getSignedUrl();
      const conversationId = await conversation.startSession({ signedUrl });
      console.log(conversationId);
    } catch (error: unknown) {
      console.error("Failed to start conversation:", error);
      alert(`No se pudo iniciar la conversacion: ${getErrorMessage(error)}`);
      setIsConnecting(false);
    }
  }

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const phase: AgentPhase = React.useMemo(() => {
    if (isConnecting) return "connecting";
    if (conversation.status === "connected" && conversation.isSpeaking) return "speaking";
    if (conversation.status === "connected") return "listening";
    return "idle";
  }, [isConnecting, conversation.status, conversation.isSpeaking]);

  const statusLabel = React.useMemo(() => {
    if (phase === "connecting") return "Estableciendo conexion...";
    if (phase === "speaking") return "Agente hablando...";
    if (phase === "listening") return "Escuchando...";
    return "Listo para iniciar";
  }, [phase]);

  return (
    <section className={`agent-shell phase-${phase}`}>
      <div className="agent-card">
        <div className="agent-label">
          <h1 className="agent-name">Agente Jimmy</h1>
          <p className="agent-role">Asistente de Voz Seguro · TxDx Secure</p>
        </div>

        <div className="orb-wrap" aria-hidden="true">
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="orb-halo" />
          <div className="orb-core">
            <div className="orb-icon">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="7" y="15" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 15V11a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="16" cy="21" r="2" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>

        <div className="waveform" aria-hidden="true">
          <span className="wave-bar" /><span className="wave-bar" /><span className="wave-bar" />
          <span className="wave-bar" /><span className="wave-bar" /><span className="wave-bar" />
          <span className="wave-bar" /><span className="wave-bar" /><span className="wave-bar" />
          <span className="wave-bar" /><span className="wave-bar" />
        </div>

        <p className="status-text" aria-live="polite">{statusLabel}</p>

        <div className="divider" />

        <div className="chips" aria-hidden="true">
          <div className="chip orange"><span className="chip-dot" />Cifrado AES-256</div>
          <div className="chip blue"><span className="chip-dot" />Voz segura</div>
          <div className="chip green"><span className="chip-dot" />En linea</div>
        </div>

        <div className="btn-group">
          <button
            className="btn btn-start"
            disabled={isConnecting || conversation.status === "connected"}
            onClick={startConversation}
          >
            {isConnecting ? <Loader2 className="spinner" /> : "▶"}
            <span>{isConnecting ? "Conectando..." : "Iniciar conversacion"}</span>
          </button>

          <button
            className="btn btn-end"
            disabled={isConnecting || conversation.status !== "connected"}
            onClick={stopConversation}
          >
            ◼ Finalizar conversacion
          </button>
        </div>
      </div>
    </section>
  );
}

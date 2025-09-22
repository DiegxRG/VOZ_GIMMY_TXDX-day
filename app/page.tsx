import {ConvAI} from "@/components/ConvAI";
import {SetupInstructions} from "@/components/SetupInstructions";

export default function Home() {
    return (
        <div className="min-h-screen p-4 sm:p-8 font-[family-name:var(--font-geist-sans)]">
            <div className="max-w-6xl mx-auto space-y-8">
                <header className="text-center py-8">
                    <h1 className="text-4xl font-bold mb-4">Conversational AI Demo</h1>
                    <p className="text-lg text-gray-600">Voice-powered AI conversations with ElevenLabs</p>
                </header>
                
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    <div className="order-2 lg:order-1">
                        <SetupInstructions />
                    </div>
                    <div className="order-1 lg:order-2 flex justify-center">
                        <ConvAI />
                    </div>
                </div>
            </div>
        </div>
    );
}

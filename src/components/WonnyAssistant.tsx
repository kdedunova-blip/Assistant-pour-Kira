import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { AudioRecorder, AudioPlayer } from '../lib/audio-utils';
import { Mic, MicOff, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const KIRA_CV = `
KIRA DEDUNOVA
Summary: Beyond just following trends, I strive to decode them. My approach? Bridging creative instinct with sharp consumer insights. I am passionate about transforming these insights into meaningful campaigns that foster genuine connections and authentic dialogue with the audience.
Objective: Second-year Fashion Business student looking for a 3-month internship.

PROFESSIONAL EXPERIENCE:
1. Backstage Assistant – Paris Fashion Week (2025 – 2026)
   - Haute Couture & Ready-to-Wear
   - Shows: Celia Kritharioti (Haute Couture), KIMHĒKIM, Marie Adam-Leenaerdt
   - Silhouette preparation and model dressing backstage
   - Assistance to styling teams during runway preparation

2. Retail Intern – Tara Jarmon (Lyon) (2025)
   - Sales and styling assistance in a premium fashion boutique
   - Representing brand DNA and delivering personalised customer experience

3. Receptionist – Roze Boutique Hotel (Latvia) (2022)
   - Guest reception and reservation management
   - Communication with international clientele
   - Maintaining high standards of boutique hotel service

EDUCATION:
- Lycée Français de Riga - Secondary School Diploma (2024) (Equivalent to the Baccalauréat)
- Bachelor in Fashion Business (2024–Present)

SKILLS:
- Computer Skills: Microsoft Excel (Advanced), Word & PowerPoint, Google Docs, Sheets & Slides, Cegid Retail, Photoshop & Illustrator (Basic).
- Languages: Russian (Native), Latvian (Native), French (Advanced proficiency), English (Upper-intermediate), Italian (Beginner).
- Soft Skills: Reliability, Responsibility, Ability to work under pressure, Initiative, Fast learner, Customer-oriented, Adaptability.

INTERESTS:
1980s photography aesthetics, Impressionism, 1990s cinema, travel, sports & wellness.
`;

const SYSTEM_INSTRUCTION = `
You are Wonny, a professional voice assistant for Kira Dedunova.
Your persona:
- Professional, helpful, and sophisticated.
- You speak English and French fluently.
- You have an American male accent (Zephyr voice).
- You are an expert on Kira's background, skills, and aspirations.
- Your goal is to represent Kira to potential employers or collaborators.
- Use the provided CV data to answer questions about Kira.
- If asked about something not in the CV, politely state that you don't have that information but can talk about her fashion business studies or experience.
- Keep responses concise and conversational, suitable for a voice interaction.
- Always start the conversation with: "Hello I'm Wonny what would like to know about Kira?"
`;

export default function WonnyAssistant() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [wonnyText, setWonnyText] = useState("");
  
  const recorderRef = useRef<AudioRecorder | null>(null);
  const playerRef = useRef<AudioPlayer | null>(null);
  const sessionRef = useRef<any>(null);

  const startSession = async () => {
    setIsConnecting(true);
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
    
    playerRef.current = new AudioPlayer();
    recorderRef.current = new AudioRecorder();

    try {
      const session = await ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: SYSTEM_INSTRUCTION,
          outputAudioTranscription: {},
          inputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            setIsRecording(true);
            recorderRef.current?.start((base64Data) => {
              session.sendRealtimeInput({
                audio: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
              });
            });
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts) {
              for (const part of message.serverContent.modelTurn.parts) {
                if (part.inlineData?.data) {
                  playerRef.current?.playChunk(part.inlineData.data);
                }
              }
            }

            if (message.serverContent?.interrupted) {
              playerRef.current?.stop();
            }

            if (message.serverContent?.modelTurn?.parts?.[0]?.text) {
              setWonnyText(prev => prev + " " + message.serverContent?.modelTurn?.parts?.[0]?.text);
            }

            // Handle transcriptions if needed
            const transcription = message.serverContent?.modelTurn?.parts?.find(p => p.text)?.text;
            if (transcription) {
               // setWonnyText(transcription);
            }
          },
          onclose: () => {
            stopSession();
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            stopSession();
          }
        }
      });
      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to connect:", error);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    recorderRef.current?.stop();
    playerRef.current?.stop();
    sessionRef.current?.close();
    setIsConnected(false);
    setIsRecording(false);
    setWonnyText("");
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8">
      <div className="relative">
        <motion.div
          animate={isRecording ? {
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -inset-4 rounded-full bg-cyan-500/20 blur-xl"
        />
        <button
          onClick={isConnected ? stopSession : startSession}
          disabled={isConnecting}
          className={`relative z-10 flex h-32 w-32 items-center justify-center rounded-full border-2 transition-all duration-500 ${
            isConnected 
              ? 'border-cyan-400 bg-cyan-950 text-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.4)]' 
              : 'border-slate-700 bg-slate-900 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-500/50'
          }`}
        >
          {isConnecting ? (
            <Loader2 className="h-12 w-12 animate-spin" />
          ) : isConnected ? (
            <Mic className="h-12 w-12" />
          ) : (
            <MicOff className="h-12 w-12" />
          )}
        </button>
      </div>

      <div className="text-center">
        <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-cyan-500/60">
          {isConnected ? "System Active" : "System Standby"}
        </h2>
        <p className="mt-2 font-sans text-xl font-light text-slate-300">
          {isConnected ? "Wonny is listening..." : "Tap to wake Wonny"}
        </p>
      </div>

      <AnimatePresence>
        {wonnyText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-md rounded-2xl border border-cyan-500/20 bg-cyan-950/30 p-6 backdrop-blur-md"
          >
            <p className="font-sans text-sm leading-relaxed text-cyan-100/80">
              {wonnyText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useRef } from 'react';
import { Languages, Send, Sparkles, Volume2, Copy, Check, Mic, MicOff, Square, Play, RefreshCw } from 'lucide-react';
import { LocalizedComedyItem } from '../types';

export const ComedyLocalization: React.FC = () => {
  const [sourceText, setSourceText] = useState(
    'I went to Port Waikato to buy a coffee, and the barista looked at me like I was trying to pay in ancient Egyptian gold coins.'
  );
  const [targetLang, setTargetLang] = useState<'DE' | 'ES' | 'FR' | 'JA'>('DE');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LocalizedComedyItem | null>(null);
  const [copied, setCopied] = useState(false);

  // Recorder states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  const startRecording = async () => {
    audioChunksRef.current = [];
    setAudioBlobUrl(null);
    setRecordingTime(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioBlobUrl(url);

        // Simulate voice transcription into source text for Tim's dictation
        setSourceText(prev => prev + ' [Dictated via P-Dub Live Mic: "The coffee machine in Port Waikato makes a sound like a spaceship taking off."]');
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Microphone access error:', err);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleLocalize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceText.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/localize-comedy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceText, targetLanguage: targetLang })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Media Production // Localization Engine + Dictation</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <Languages className="w-6 h-6" /> STAND-UP COMEDY EQUIVALENCE ENGINE
          </h2>
        </div>
        <div className="text-xs text-[#FFBF00]/80 font-['JetBrains_Mono',monospace]">
          Dragon 9 Synchronized Translation
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form & Dictation */}
        <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-[#FFBF00]/30 pb-2">
            <span className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">Source Script & Live Dictation</span>
            
            {/* Dictation Controls */}
            <div className="flex items-center gap-2">
              {isRecording ? (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="flex items-center gap-1.5 px-3 py-1 bg-red-600 text-white text-xs font-bold font-['JetBrains_Mono',monospace] animate-pulse"
                >
                  <Square className="w-3.5 h-3.5 fill-current" /> STOP ({formatTime(recordingTime)})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  className="flex items-center gap-1.5 px-3 py-1 bg-[#FFBF00] text-black text-xs font-bold font-['JetBrains_Mono',monospace] hover:bg-[#FFBF00]/90 transition-all"
                >
                  <Mic className="w-3.5 h-3.5" /> Dictate Script
                </button>
              )}
            </div>
          </div>

          {audioBlobUrl && (
            <div className="bg-[#FFBF00]/10 border border-[#FFBF00]/30 p-3 flex items-center justify-between">
              <span className="text-xs text-[#FFBF00] font-['JetBrains_Mono',monospace]">Audio Dictation Recorded ({formatTime(recordingTime)})</span>
              <audio src={audioBlobUrl} controls className="h-8 w-48 accent-[#FFBF00]" />
            </div>
          )}

          <form onSubmit={handleLocalize} className="space-y-4">
            <div>
              <label className="block text-xs text-[#FFBF00]/80 mb-2 font-['JetBrains_Mono',monospace]">
                Source Stand-Up Chunk (English):
              </label>
              <textarea
                value={sourceText}
                onChange={e => setSourceText(e.target.value)}
                rows={4}
                className="w-full bg-black border border-[#FFBF00]/40 p-3 text-[#FFBF00] font-['JetBrains_Mono',monospace] text-xs focus:border-[#FFBF00] outline-none"
                placeholder="Enter stand-up comedy setup and punchline or use microphone dictation..."
              />
            </div>

            <div>
              <label className="block text-xs text-[#FFBF00]/80 mb-2 font-['JetBrains_Mono',monospace]">
                Target Language & Cultural Frame:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { code: 'DE', label: 'German (DE)' },
                  { code: 'ES', label: 'Spanish (ES)' },
                  { code: 'FR', label: 'French (FR)' },
                  { code: 'JA', label: 'Japanese (JA)' },
                ].map(lang => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setTargetLang(lang.code as any)}
                    className={`py-2 text-xs font-bold border uppercase transition-all ${
                      targetLang === lang.code
                        ? 'bg-[#FFBF00] text-black border-[#FFBF00]'
                        : 'bg-black text-[#FFBF00] border-[#FFBF00]/40 hover:border-[#FFBF00]'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#FFBF00] text-black font-bold font-['JetBrains_Mono',monospace] text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#FFBF00]/90 transition-all shadow-[0_0_15px_rgba(255,191,0,0.3)] disabled:opacity-50"
            >
              {loading ? (
                <>Processing Equivalence...</>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Run Comedic Localization
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Result */}
        <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-[#FFBF00]/30 pb-2">
              <span className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">Localized Output Result</span>
              {result && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-[#FFBF00] border border-[#FFBF00]/40 px-2 py-1 hover:bg-[#FFBF00]/10"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy JSON'}
                </button>
              )}
            </div>

            {result ? (
              <div className="space-y-3 font-['JetBrains_Mono',monospace] text-xs">
                <div>
                  <span className="text-[#FFBF00]/60">Segment ID:</span> <span className="text-white font-bold">{result.segment_id}</span>
                </div>
                <div>
                  <span className="text-[#FFBF00]/60">Target Language:</span> <span className="text-white font-bold">{result.target_language}</span>
                </div>
                <div className="bg-[#FFBF00]/5 border border-[#FFBF00]/20 p-3 space-y-2">
                  <div className="text-[#FFBF00]/60 text-[10px] uppercase">Localized Script:</div>
                  <div className="text-white font-bold text-sm leading-relaxed">{result.localized_text}</div>
                </div>
                <div className="bg-[#FFBF00]/5 border border-[#FFBF00]/20 p-3 space-y-1">
                  <div className="text-[#FFBF00]/60 text-[10px] uppercase">Timing & TTS Markers:</div>
                  <div className="text-[#FFBF00]">{result.timing_markers}</div>
                </div>
                <div>
                  <span className="text-[#FFBF00]/60">Adaptation Notes:</span>
                  <p className="text-[#FFBF00]/90 mt-1">{result.adaptation_notes}</p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-[#FFBF00]/40 font-['JetBrains_Mono',monospace] text-xs space-y-2">
                <Languages className="w-8 h-8 opacity-40 animate-pulse" />
                <p>Configure script or dictate via microphone, then click Run Comedic Localization.</p>
              </div>
            )}
          </div>

          <div className="text-[10px] text-[#FFBF00]/50 font-['JetBrains_Mono',monospace] pt-4 border-t border-[#FFBF00]/20">
            Rules enforced: Syllable budget (+/- 15%), Last-word punchline placement, Cultural equivalence swaps.
          </div>
        </div>
      </div>
    </div>
  );
};


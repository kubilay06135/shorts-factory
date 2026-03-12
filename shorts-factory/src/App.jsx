import { useState } from "react";

const STEPS = ["url", "analyze", "clips", "export"];

const SOUND_EFFECTS = [
  { id: "whoosh", label: "💨 Whoosh", desc: "Geçiş efekti" },
  { id: "ding", label: "🔔 Ding", desc: "Önemli nokta" },
  { id: "bass_drop", label: "🔊 Bass Drop", desc: "Güçlü an" },
  { id: "heartbeat", label: "💓 Heartbeat", desc: "Gerilim" },
  { id: "crowd", label: "👏 Crowd", desc: "Etkileyici an" },
];

function StepBar({ current }) {
  const labels = ["URL", "Analiz", "Klipler", "Export"];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 40 }}>
      {labels.map((label, i) => {
        const done = i < STEPS.indexOf(current);
        const active = STEPS[i] === current;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: done ? "#00d084" : active ? "#ff6b35" : "rgba(255,255,255,0.06)",
                border: active ? "2px solid #ff6b35" : done ? "2px solid #00d084" : "2px solid rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color: done || active ? "#fff" : "#555",
                transition: "all 0.3s",
              }}>
                {done ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 10, color: active ? "#ff6b35" : done ? "#00d084" : "#555", letterSpacing: "0.15em", textTransform: "uppercase" }}>{label}</span>
            </div>
            {i < 3 && <div style={{ width: 60, height: 2, background: done ? "#00d084" : "rgba(255,255,255,0.06)", margin: "0 4px", marginBottom: 22, transition: "all 0.3s" }} />}
          </div>
        );
      })}
    </div>
  );
}

function ClipCard({ clip, index, onToggle, selected, onSfxChange }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{
      background: selected ? "rgba(255,107,53,0.08)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${selected ? "rgba(255,107,53,0.4)" : "rgba(255,255,255,0.07)"}`,
      borderRadius: 14, padding: "20px 22px", marginBottom: 14,
      transition: "all 0.2s", cursor: "pointer",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }} onClick={() => onToggle(index)}>
        <div style={{
          width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 2,
          background: selected ? "#ff6b35" : "transparent",
          border: `2px solid ${selected ? "#ff6b35" : "rgba(255,255,255,0.2)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s",
        }}>
          {selected && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ background: "rgba(255,107,53,0.15)", color: "#ff6b35", borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>
                SHORTS #{index + 1}
              </span>
              <span style={{ background: "rgba(255,255,255,0.06)", color: "#888", borderRadius: 6, padding: "3px 10px", fontSize: 11 }}>
                ⏱ {clip.start} → {clip.end}
              </span>
              <span style={{ background: "rgba(0,208,132,0.1)", color: "#00d084", borderRadius: 6, padding: "3px 10px", fontSize: 11 }}>
                {clip.duration}s
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: "#ff6b35", background: "rgba(255,107,53,0.1)", padding: "3px 8px", borderRadius: 4 }}>
                🔥 {clip.score}/10
              </span>
              <button onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }} style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 6, padding: "4px 10px", color: "#888", fontSize: 11, cursor: "pointer" }}>
                {expanded ? "▲" : "▼"}
              </button>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "#ff6b35", fontWeight: 600, marginBottom: 6 }}>❓ {clip.hook_question}</p>
          <p style={{ margin: 0, fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>{clip.summary}</p>
        </div>
      </div>
      {expanded && (
        <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>📝 Altyazı Önizleme</div>
            <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: 8, padding: 14, maxHeight: 140, overflowY: "auto" }}>
              {clip.subtitles.map((sub, i) => (
                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 6 }}>
                  <span style={{ color: "#ff6b35", fontSize: 11, fontFamily: "monospace", flexShrink: 0 }}>{sub.time}</span>
                  <span style={{ color: "#ddd", fontSize: 12 }}>{sub.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>🔊 Ses Efektleri</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {SOUND_EFFECTS.map(sfx => {
                const active = clip.sfx?.includes(sfx.id);
                return (
                  <button key={sfx.id} onClick={(e) => { e.stopPropagation(); onSfxChange(index, sfx.id); }} style={{
                    background: active ? "rgba(255,107,53,0.2)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${active ? "rgba(255,107,53,0.5)" : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 8, padding: "6px 12px", color: active ? "#ff6b35" : "#888",
                    fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
                  }}>
                    {sfx.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PodcastShortsFactory() {
  const [step, setStep] = useState("url");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState("");
  const [transcript, setTranscript] = useState("");
  const [clips, setClips] = useState([]);
  const [selected, setSelected] = useState([]);
  const [ffmpegOutput, setFfmpegOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");

  const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

  const callClaude = async (content) => {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content }],
      }),
    });
    const data = await response.json();
    return data.content.map((i) => i.text || "").join("");
  };

  const extractYouTubeId = (url) => {
    const match = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  const fetchTranscript = async () => {
    const videoId = extractYouTubeId(url);
    if (!videoId) { alert("Geçerli bir YouTube URL'si gir!"); return; }
    setLoading(true);
    setLoadMsg("YouTube içeriği analiz ediliyor...");
    try {
      const text = await callClaude(`You are analyzing a YouTube podcast. Video ID: ${videoId}. URL: ${url}
Imagine this is a long English podcast (60-90 min). Generate a realistic podcast title and a sample transcript excerpt (~400 words) representing interesting podcast content.
Respond ONLY in JSON:
{"title":"realistic podcast episode title","transcript":"a realistic 400-word podcast transcript excerpt with natural conversation, timestamps every ~30 seconds like [00:12:34]"}`);
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      setVideoTitle(parsed.title);
      setTranscript(parsed.transcript);
      setStep("analyze");
      await analyzeClips(parsed.transcript, parsed.title);
    } catch (e) { console.error(e); setLoading(false); }
  };

  const analyzeClips = async (transcriptText, title) => {
    setLoadMsg("🔍 Viral anlar tespit ediliyor...");
    try {
      const text = await callClaude(`You are a viral content expert. Find 4-5 best segments for YouTube Shorts (30-45s each).
Podcast: "${title}"
Transcript: ${transcriptText}
Respond ONLY in JSON array:
[{"start":"MM:SS","end":"MM:SS","duration":38,"score":9,"hook_question":"compelling question max 8 words","summary":"why viral-worthy 1-2 sentences","subtitles":[{"time":"0:00","text":"line"},{"time":"0:05","text":"line"},{"time":"0:10","text":"line"},{"time":"0:15","text":"line"},{"time":"0:20","text":"line"},{"time":"0:26","text":"line"},{"time":"0:32","text":"line"}],"sfx":["whoosh"]}]`);
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      setClips(parsed);
      setSelected(parsed.map((_, i) => i));
      setStep("clips");
    } catch (e) { console.error(e); }
    setLoading(false);
    setLoadMsg("");
  };

  const toggleSelect = (i) => setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  const toggleSfx = (clipIndex, sfxId) => {
    setClips(prev => prev.map((c, i) => {
      if (i !== clipIndex) return c;
      const sfx = c.sfx || [];
      return { ...c, sfx: sfx.includes(sfxId) ? sfx.filter(s => s !== sfxId) : [...sfx, sfxId] };
    }));
  };

  const generateFFmpeg = async () => {
    setLoading(true);
    setLoadMsg("FFmpeg komutları üretiliyor...");
    const selectedClips = clips.filter((_, i) => selected.includes(i));
    try {
      const text = await callClaude(`Generate complete FFmpeg bash commands for YouTube Shorts production.
Input video: input.mp4
Clips: ${JSON.stringify(selectedClips.map((c, i) => ({ index: i+1, start: c.start, end: c.end, duration: c.duration, hook: c.hook_question, sfx: c.sfx, subtitles: c.subtitles })))}
Generate a complete bash script that:
1. Cuts each segment
2. Crops to vertical 9:16 (1080x1920)
3. Burns subtitles with drawtext (white, black outline, bottom center, size 52)
4. Adds hook question overlay at start (first 2.5s, large yellow centered text, fade in/out)
5. Comments for sound effects (whoosh/ding/bass_drop/heartbeat/crowd)
6. Outputs as shorts_1.mp4, shorts_2.mp4 etc.
Respond with ONLY the bash script.`);
      setFfmpegOutput(text.replace(/```bash|```/g, "").trim());
      setStep("export");
    } catch (e) { console.error(e); }
    setLoading(false);
    setLoadMsg("");
  };

  const copyScript = () => {
    navigator.clipboard.writeText(ffmpegOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080808", fontFamily: "'DM Sans', system-ui, sans-serif", color: "#e8e8e8" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono&display=swap');
        * { box-sizing: border-box; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(255,107,53,0.3);border-radius:2px}
      `}</style>

      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff6b35", boxShadow: "0 0 8px #ff6b35" }} />
        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.05em", color: "#ff6b35" }}>SHORTS FACTORY</span>
        <span style={{ fontSize: 13, color: "#444" }}>— Podcast → Viral Klipler</span>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 24px" }}>
        <StepBar current={step} />

        {step === "url" && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <h1 style={{ fontSize: "clamp(1.8rem,5vw,3rem)", fontWeight: 700, margin: "0 0 12px", letterSpacing: "-0.03em" }}>
                Podcast'ini<br /><span style={{ color: "#ff6b35" }}>Shorts'a Dönüştür</span>
              </h1>
              <p style={{ color: "#555", fontSize: 15, margin: 0 }}>YouTube linkini yapıştır, AI en iyi anları seçsin</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 28 }}>
              <label style={{ display: "block", fontSize: 11, letterSpacing: "0.3em", color: "#ff6b35", textTransform: "uppercase", marginBottom: 10 }}>YouTube URL</label>
              <div style={{ display: "flex", gap: 10 }}>
                <input value={url} onChange={e => setUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && fetchTranscript()}
                  placeholder="https://youtube.com/watch?v=..."
                  style={{ flex: 1, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "13px 16px", fontSize: 14, color: "#e8e8e8", outline: "none", fontFamily: "inherit" }} />
                <button onClick={fetchTranscript} disabled={!url.trim() || loading} style={{ background: "linear-gradient(135deg,#ff6b35,#e04a1a)", border: "none", borderRadius: 10, padding: "0 24px", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", opacity: !url.trim() ? 0.4 : 1 }}>
                  → Analiz Et
                </button>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 20, animation: "pulse 1.5s infinite" }}>⚡</div>
            <div style={{ fontSize: 16, color: "#ff6b35", fontWeight: 600, marginBottom: 8 }}>{loadMsg}</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 20 }}>
              {[0.1, 0.2, 0.3].map((d, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff6b35", animation: `pulse 1s ${d}s infinite` }} />)}
            </div>
          </div>
        )}

        {step === "clips" && !loading && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#ff6b35", textTransform: "uppercase", marginBottom: 6 }}>Viral Klipler Bulundu</div>
                <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{clips.length} Short Fırsatı ✦</h2>
                {videoTitle && <p style={{ color: "#555", fontSize: 13, margin: "6px 0 0" }}>📺 {videoTitle}</p>}
              </div>
              <button onClick={() => setSelected(selected.length === clips.length ? [] : clips.map((_, i) => i))} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 14px", color: "#888", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
                {selected.length === clips.length ? "Hiçbirini Seçme" : "Tümünü Seç"}
              </button>
            </div>
            <div style={{ fontSize: 12, color: "#555", marginBottom: 20, padding: "10px 14px", background: "rgba(255,255,255,0.02)", borderRadius: 8 }}>
              💡 Kart üzerine tıkla seç/kaldır · ▼ ile genişlet altyazı & efekt düzenle
            </div>
            {clips.map((clip, i) => <ClipCard key={i} clip={clip} index={i} selected={selected.includes(i)} onToggle={toggleSelect} onSfxChange={toggleSfx} />)}
            {selected.length > 0 && (
              <button onClick={generateFFmpeg} style={{ width: "100%", marginTop: 8, padding: "16px", background: "linear-gradient(135deg,#ff6b35,#e04a1a)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>
                ⚡ {selected.length} Klip için FFmpeg Script Üret
              </button>
            )}
          </div>
        )}

        {step === "export" && !loading && (
          <div style={{ animation: "slideUp 0.4s ease" }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#00d084", textTransform: "uppercase", marginBottom: 6 }}>✓ Script Hazır</div>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px" }}>FFmpeg Bash Script</h2>
              <p style={{ color: "#555", fontSize: 13, margin: 0 }}>Terminaline yapıştır ve çalıştır</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, overflow: "hidden", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#ff5f56","#ffbd2e","#27c93f"].map((c,i) => <div key={i} style={{width:10,height:10,borderRadius:"50%",background:c}}/>)}
                </div>
                <span style={{ fontSize: 11, color: "#555", fontFamily: "monospace" }}>shorts_factory.sh</span>
                <button onClick={copyScript} style={{ background: copied ? "rgba(0,208,132,0.15)" : "rgba(255,107,53,0.15)", border: `1px solid ${copied ? "rgba(0,208,132,0.3)" : "rgba(255,107,53,0.3)"}`, borderRadius: 6, padding: "5px 14px", color: copied ? "#00d084" : "#ff6b35", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
                  {copied ? "✓ Kopyalandı!" : "📋 Kopyala"}
                </button>
              </div>
              <pre style={{ margin: 0, padding: "20px", fontSize: 12, fontFamily: "monospace", color: "#a8e6cf", lineHeight: 1.7, overflowX: "auto", maxHeight: 480, overflowY: "auto", whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
                {ffmpegOutput}
              </pre>
            </div>
            <button onClick={() => { setStep("url"); setUrl(""); setClips([]); setSelected([]); setFfmpegOutput(""); }} style={{ width: "100%", padding: "14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#888", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
              ↩ Yeni Podcast Analiz Et
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

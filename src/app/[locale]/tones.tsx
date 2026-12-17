"use client";
import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";

export default function Tones({ label }: { label: string }) {
  const audio = useRef<AudioContext | null>(null);
  const [active, setActive] = useState("");
  const [failed, setFailed] = useState(false);
  async function play(note: string, hz: number) {
    try {
      const ctx = (audio.current ??= new AudioContext());
      await ctx.resume();
      const oscillator = ctx.createOscillator(),
        gain = ctx.createGain(),
        now = ctx.currentTime;
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.17, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.onended = () => setActive("");
      oscillator.start();
      oscillator.stop(now + 1.6);
      setActive(note);
    } catch {
      setFailed(true);
    }
  }
  return (
    <div className="tones">
      <div className="strings" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                12 +
                88 *
                  Math.abs(Math.sin(i * 0.32) * Math.sin((i * Math.PI) / 44)) +
                "%",
              animationDelay: -i * 0.04 + "s",
            }}
          />
        ))}
      </div>
      <small>
        <Volume2 size={16} /> {label}
      </small>
      {Object.entries({ C3: 130.81, F3: 174.61, A3: 220, D4: 293.66 }).map(
        ([note, hz]) => (
          <button
            type="button"
            disabled={!!active || failed}
            key={note}
            className={note === active ? "active" : ""}
            onClick={() => play(note, hz)}
          >
            {note}
          </button>
        ),
      )}
      {failed && <span role="alert">Audio unavailable</span>}
    </div>
  );
}

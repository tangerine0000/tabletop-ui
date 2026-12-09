export function createSoundEngine(options = {}) {
    const storageKey = options.storageKey ?? "game_ds_mute";
    function loadMuted() {
        try {
            const raw = window.localStorage?.getItem(storageKey)?.trim();
            return raw === "1" || raw === "true";
        }
        catch {
            return false;
        }
    }
    function saveMuted(next) {
        try {
            window.localStorage?.setItem(storageKey, next ? "1" : "0");
        }
        catch {
            // Ignore storage errors (e.g. private mode / non-browser test env)
        }
    }
    let muted = typeof window !== "undefined" ? loadMuted() : false;
    let audioCtx = null;
    function getCtx() {
        if (muted || typeof window === "undefined")
            return null;
        if (!audioCtx) {
            const Ctor = window.AudioContext ||
                window.webkitAudioContext;
            if (Ctor) {
                try {
                    audioCtx = new Ctor();
                }
                catch {
                    return null;
                }
            }
        }
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => { });
        }
        return audioCtx;
    }
    function tone(freq, dur, type = "sine", gainVal = 0.06, delay = 0) {
        const ctx = getCtx();
        if (!ctx)
            return;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainVal, now + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
    }
    function play(kind) {
        if (muted)
            return;
        switch (kind) {
            case "roll":
                tone(220, 0.05, "triangle", 0.05, 0);
                tone(290, 0.05, "triangle", 0.05, 0.06);
                tone(250, 0.06, "triangle", 0.05, 0.12);
                break;
            case "step":
                tone(520, 0.03, "sine", 0.025, 0);
                break;
            case "confirm":
                tone(523.25, 0.08, "triangle", 0.07, 0);
                tone(659.25, 0.12, "triangle", 0.07, 0.07);
                break;
            case "action":
                tone(392, 0.06, "triangle", 0.06, 0);
                tone(523.25, 0.11, "triangle", 0.06, 0.07);
                break;
            case "celebration":
                tone(523.25, 0.09, "triangle", 0.07, 0);
                tone(659.25, 0.09, "triangle", 0.07, 0.09);
                tone(783.99, 0.18, "triangle", 0.08, 0.18);
                break;
            case "cash_in":
                tone(659.25, 0.07, "sine", 0.06, 0);
                tone(880, 0.14, "sine", 0.06, 0.07);
                break;
            case "cash_out":
                tone(330, 0.08, "sine", 0.05, 0);
                tone(247, 0.14, "sine", 0.05, 0.07);
                break;
            case "alert":
                tone(440, 0.12, "sawtooth", 0.04, 0);
                tone(311, 0.2, "sawtooth", 0.04, 0.13);
                break;
            case "urgent":
                tone(740, 0.04, "sine", 0.035, 0);
                break;
            case "win":
                tone(523.25, 0.1, "triangle", 0.07, 0);
                tone(659.25, 0.1, "triangle", 0.07, 0.1);
                tone(783.99, 0.12, "triangle", 0.07, 0.2);
                tone(1046.5, 0.28, "triangle", 0.08, 0.32);
                break;
        }
    }
    return {
        isMuted: () => muted,
        setMuted: (next) => {
            muted = next;
            saveMuted(next);
            if (next && audioCtx && audioCtx.state === "running") {
                audioCtx.suspend().catch(() => { });
            }
        },
        play,
    };
}
const defaultEngine = createSoundEngine();
export const isSoundMuted = defaultEngine.isMuted;
export const setSoundMuted = defaultEngine.setMuted;
export const playSound = defaultEngine.play;
//# sourceMappingURL=sound.js.map
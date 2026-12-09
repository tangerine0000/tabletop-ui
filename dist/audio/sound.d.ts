export type SoundKind = "roll" | "step" | "confirm" | "action" | "celebration" | "cash_in" | "cash_out" | "alert" | "urgent" | "win";
export interface SoundEngineOptions {
    storageKey?: string;
}
export interface SoundEngine {
    isMuted: () => boolean;
    setMuted: (next: boolean) => void;
    play: (kind: SoundKind) => void;
}
export declare function createSoundEngine(options?: SoundEngineOptions): SoundEngine;
export declare const isSoundMuted: () => boolean;
export declare const setSoundMuted: (next: boolean) => void;
export declare const playSound: (kind: SoundKind) => void;
//# sourceMappingURL=sound.d.ts.map
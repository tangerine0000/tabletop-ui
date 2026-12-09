import { PLAYER_COLORS } from "../tokens.generated";
export type AvatarThemeId = "vehicles" | "animals" | "saigon";
export type Locale = "vi" | "en";
export interface AvatarDef {
    id: string;
    themeId: AvatarThemeId;
    nameVi: string;
    nameEn: string;
    svg: string;
}
export interface AvatarThemeDef {
    id: AvatarThemeId;
    nameVi: string;
    nameEn: string;
}
export declare const DEFAULT_AVATAR_ID = "cub";
export { PLAYER_COLORS };
export declare function playerColor(seatIndex: number): string;
export declare const AVATAR_THEMES: AvatarThemeDef[];
export declare const AVATARS: AvatarDef[];
export declare function getAvatar(avatarId?: string, seatIndex?: number): AvatarDef;
export declare function getAvatarName(avatarId: string | undefined, seatIndex: number, locale?: Locale): string;
//# sourceMappingURL=avatars.d.ts.map
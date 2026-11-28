import { PLAYER_COLORS } from "../tokens.generated";
import { AVATAR_SVGS } from "./svgData.generated";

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

export const DEFAULT_AVATAR_ID = "cub";

export { PLAYER_COLORS };

export function playerColor(seatIndex: number): string {
  return PLAYER_COLORS[Math.abs(seatIndex) % PLAYER_COLORS.length];
}

export const AVATAR_THEMES: AvatarThemeDef[] = [
  { id: "vehicles", nameVi: "Phương tiện", nameEn: "Vehicles" },
  { id: "animals", nameVi: "Động vật", nameEn: "Animals" },
  { id: "saigon", nameVi: "Đặc sản", nameEn: "Saigon Icons" },
];

export const AVATARS: AvatarDef[] = [
  { id: "cub", themeId: "vehicles", nameVi: "Xe Cub", nameEn: "Super Cub", svg: AVATAR_SVGS.avatar_vehicles },
  { id: "xichlo", themeId: "vehicles", nameVi: "Xích lô", nameEn: "Cyclo", svg: AVATAR_SVGS.avatar_xichlo },
  { id: "vespa", themeId: "vehicles", nameVi: "Vespa cổ", nameEn: "Vintage Vespa", svg: AVATAR_SVGS.avatar_vespa },
  { id: "bus", themeId: "vehicles", nameVi: "Xe buýt", nameEn: "City Bus", svg: AVATAR_SVGS.avatar_bus },
  { id: "xelam", themeId: "vehicles", nameVi: "Xe lam", nameEn: "Three-Wheeler", svg: AVATAR_SVGS.avatar_xelam },
  { id: "taxi", themeId: "vehicles", nameVi: "Taxi", nameEn: "Saigon Taxi", svg: AVATAR_SVGS.avatar_taxi },
  { id: "bicycle", themeId: "vehicles", nameVi: "Xe đạp", nameEn: "Bicycle", svg: AVATAR_SVGS.avatar_bicycle },
  { id: "bagac", themeId: "vehicles", nameVi: "Ba gác", nameEn: "Cargo Trike", svg: AVATAR_SVGS.avatar_bagac },
  { id: "shiba", themeId: "animals", nameVi: "Chó Cỏ", nameEn: "Saigon Pup", svg: AVATAR_SVGS.avatar_shiba },
  { id: "cat", themeId: "animals", nameVi: "Mèo Mướp", nameEn: "Tabby Cat", svg: AVATAR_SVGS.avatar_cat },
  { id: "buffalo", themeId: "animals", nameVi: "Trâu Vàng", nameEn: "Water Buffalo", svg: AVATAR_SVGS.avatar_buffalo },
  { id: "rooster", themeId: "animals", nameVi: "Gà Trống", nameEn: "Rooster", svg: AVATAR_SVGS.avatar_rooster },
  { id: "dragon", themeId: "animals", nameVi: "Rồng Nhỏ", nameEn: "Little Dragon", svg: AVATAR_SVGS.avatar_dragon },
  { id: "capybara", themeId: "animals", nameVi: "Capybara", nameEn: "Capybara", svg: AVATAR_SVGS.avatar_capybara },
  { id: "tiger", themeId: "animals", nameVi: "Hổ Vàng", nameEn: "Golden Tiger", svg: AVATAR_SVGS.avatar_tiger },
  { id: "frog", themeId: "animals", nameVi: "Ếch Xanh", nameEn: "Green Frog", svg: AVATAR_SVGS.avatar_frog },
  { id: "phin", themeId: "saigon", nameVi: "Cà phê phin", nameEn: "Phin Coffee", svg: AVATAR_SVGS.avatar_phin },
  { id: "banhmi", themeId: "saigon", nameVi: "Bánh mì", nameEn: "Banh Mi", svg: AVATAR_SVGS.avatar_banhmi },
  { id: "nonla", themeId: "saigon", nameVi: "Nón lá", nameEn: "Conical Hat", svg: AVATAR_SVGS.avatar_nonla },
  { id: "lotus", themeId: "saigon", nameVi: "Hoa sen", nameEn: "Lotus", svg: AVATAR_SVGS.avatar_lotus },
];

export function getAvatar(avatarId?: string, seatIndex = 0): AvatarDef {
  if (avatarId) {
    const found = AVATARS.find((a) => a.id === avatarId);
    if (found) return found;
  }
  return AVATARS[Math.abs(seatIndex) % AVATARS.length];
}

export function getAvatarName(
  avatarId: string | undefined,
  seatIndex: number,
  locale: Locale = "vi"
): string {
  const av = getAvatar(avatarId, seatIndex);
  return locale === "vi" ? av.nameVi : av.nameEn;
}

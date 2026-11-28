import { useState, type CSSProperties } from "react";
import {
  AVATARS,
  AVATAR_THEMES,
  ICON_SVGS,
  PLAYER_COLORS,
  THEMES,
  THEME_IDS,
  isSoundMuted,
  playSound,
  setSoundMuted,
  setTheme,
  type SoundKind,
  type ThemeId,
} from "../src";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  Field,
  IconButton,
  Modal,
  MoneyLabel,
  Select,
  Sheet,
  SheetBody,
  SheetHead,
  Switch,
  Tab,
  Tabs,
  TextInput,
  Toast,
} from "../src/react";

type SectionTab = "tokens" | "typography" | "components" | "assets" | "audio";

const COLOR_TOKENS = [
  "--table",
  "--table-deep",
  "--plaster",
  "--plaster-2",
  "--paper",
  "--ink",
  "--ink-2",
  "--son",
  "--son-deep",
  "--ochre",
  "--gold",
  "--river",
  "--good",
  "--warn",
  "--online",
];

const SFX_LIST: { kind: SoundKind; label: string }[] = [
  { kind: "roll", label: "Roll / Đổ xí ngầu" },
  { kind: "step", label: "Step / Bước đi" },
  { kind: "confirm", label: "Confirm / Xác nhận" },
  { kind: "action", label: "Action / Hành động" },
  { kind: "celebration", label: "Celebration / Chúc mừng" },
  { kind: "cash_in", label: "Cash In / Nhận tiền" },
  { kind: "cash_out", label: "Cash Out / Trả tiền" },
  { kind: "alert", label: "Alert / Cảnh báo" },
  { kind: "urgent", label: "Urgent / Gấp" },
  { kind: "win", label: "Win / Chiến thắng" },
];

export function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>("saigon");
  const [section, setSection] = useState<SectionTab>("components");
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [chipSel, setChipSel] = useState<number>(100);
  const [switchOn, setSwitchOn] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(true);
  const [playerName, setPlayerName] = useState<string>("Tân Sài Gòn");

  function handleThemeChange(next: ThemeId) {
    setActiveTheme(next);
    setTheme(next);
  }

  function handleToggleMute() {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  }

  const themeMeta = THEMES[activeTheme];

  return (
    <div className="sc-shell">
      <header className="sc-topbar">
        <div className="sc-brand">
          <span className="sc-brand-title">GAME DESIGN SYSTEM</span>
          <Badge variant="on-dark">{themeMeta.name}</Badge>
        </div>
        <div className="sc-controls">
          {THEME_IDS.map((id) => (
            <Button
              key={id}
              variant="quiet"
              aria-pressed={activeTheme === id}
              onClick={() => handleThemeChange(id)}
            >
              {THEMES[id].name}
            </Button>
          ))}
          <IconButton
            label={muted ? "Bật âm thanh" : "Tắt âm thanh"}
            tone="on-color"
            onClick={handleToggleMute}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: muted ? ICON_SVGS.icon_sound_off : ICON_SVGS.icon_sound_on,
              }}
            />
          </IconButton>
        </div>
      </header>

      <main className="sc-main">
        <div className="sc-container">
          <Tabs>
            <Tab selected={section === "components"} onClick={() => setSection("components")}>
              Components
            </Tab>
            <Tab selected={section === "tokens"} onClick={() => setSection("tokens")}>
              Tokens & Colors
            </Tab>
            <Tab selected={section === "typography"} onClick={() => setSection("typography")}>
              Typography
            </Tab>
            <Tab selected={section === "assets"} onClick={() => setSection("assets")}>
              Avatars & Icons
            </Tab>
            <Tab selected={section === "audio"} onClick={() => setSection("audio")}>
              Audio SFX
            </Tab>
          </Tabs>

          {section === "components" ? (
            <Card className="sc-section">
              <h2 className="sc-section-title">UI Primitives</h2>
              <p className="sc-subtitle">{themeMeta.description}</p>

              <div className="sc-col">
                <strong>Buttons</strong>
                <div className="sc-row">
                  <Button variant="primary" onClick={() => playSound("confirm")}>
                    Primary Action
                  </Button>
                  <Button variant="gold" onClick={() => playSound("cash_in")}>
                    Gold Action
                  </Button>
                  <Button variant="ghost" onClick={() => playSound("step")}>
                    Ghost
                  </Button>
                  <Button variant="primary" size="sm">
                    Small Primary
                  </Button>
                  <Button variant="link">Link Action</Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                </div>
              </div>

              <div className="sc-col">
                <strong>Chips & Badges</strong>
                <div className="sc-row">
                  {[50, 100, 200, 500].map((v) => (
                    <Chip key={v} selected={chipSel === v} onClick={() => setChipSel(v)}>
                      <MoneyLabel amount={v * 1000} />
                    </Chip>
                  ))}
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="dark">Dark</Badge>
                  <Badge variant="gold">Gold</Badge>
                  <Badge variant="good">Good</Badge>
                  <Badge variant="warn">Warn</Badge>
                  <Badge variant="danger">Danger</Badge>
                </div>
              </div>

              <div className="sc-col">
                <strong>Form Controls & Money</strong>
                <div className="sc-row">
                  <Field label="Tên người chơi" htmlFor="sc-name">
                    <TextInput
                      id="sc-name"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                    />
                  </Field>
                  <Field label="Chế độ chơi" htmlFor="sc-mode">
                    <Select id="sc-mode" defaultValue="standard">
                      <option value="standard">Tiêu chuẩn</option>
                      <option value="mayhem">Hỗn loạn (Mayhem)</option>
                    </Select>
                  </Field>
                  <MoneyLabel amount={1500000} tone="plus" />
                  <MoneyLabel amount={250000} tone="minus" />
                </div>
                <Switch
                  checked={switchOn}
                  onChange={setSwitchOn}
                  label="Âm thanh hiệu ứng"
                  hint="Bật/tắt WebAudio SFX tổng hợp"
                />
              </div>

              <div className="sc-col">
                <strong>Toasts & Modal</strong>
                <div className="sc-row">
                  <Button variant="gold" size="sm" onClick={() => setModalOpen(true)}>
                    Mở Modal mẫu
                  </Button>
                  {showToast ? (
                    <Toast variant="good" onClose={() => setShowToast(false)}>
                      Đã lưu cấu hình giao diện!
                    </Toast>
                  ) : (
                    <Button variant="ghost" size="sm" onClick={() => setShowToast(true)}>
                      Hiện lại Toast
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ) : null}

          {section === "tokens" ? (
            <Card className="sc-section">
              <h2 className="sc-section-title">Color Tokens ({themeMeta.name})</h2>
              <div className="sc-grid">
                {COLOR_TOKENS.map((token) => (
                  <div key={token} className="sc-swatch">
                    <div
                      className="sc-swatch-color"
                      style={{ "--swatch": `var(${token})` } as CSSProperties}
                    />
                    <div className="sc-swatch-meta">
                      <span className="sc-swatch-name">{token}</span>
                      <span className="sc-swatch-val">{themeMeta.colors[token]}</span>
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="sc-section-title">Player Seat Colors</h3>
              <div className="sc-row">
                {PLAYER_COLORS.map((c, idx) => (
                  <Avatar key={c} seatIndex={idx} color={c} size="lg" />
                ))}
              </div>
            </Card>
          ) : null}

          {section === "typography" ? (
            <Card className="sc-section">
              <h2 className="sc-section-title">Typography & Vietnamese Diacritics</h2>
              <p className="font-title sc-type-sample-3xl">
                PHUDU DISPLAY · CỜ TỶ PHÚ SÀI GÒN
              </p>
              <p className="sc-type-sample-lg">
                Be Vietnam Pro: Tiếng Việt có dấu rõ nét — Ă Â Đ Ê Ô Ơ Ư · Đổ xí ngầu, mua đất Sài Gòn!
              </p>
              <p className="num sc-type-sample-2xl">
                Saigon Digits: 0123456789 · +1,500,000đ
              </p>
              <div className="sc-col">
                <div className="sc-type-row">
                  <span className="sc-type-sample-xs">xs (11px) — Nhãn nhỏ & badge</span>
                  <Badge>--fs-xs</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-sm">sm (12px) — Meta & chip</span>
                  <Badge>--fs-sm</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-md">md (14px) — Nội dung chính</span>
                  <Badge>--fs-md</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-lg">lg (16px) — Input & nút nhỏ</span>
                  <Badge>--fs-lg</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-xl">xl (18px) — Nút chính & tiêu đề nhỏ</span>
                  <Badge>--fs-xl</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-2xl">2xl (22px) — Tiêu đề thẻ</span>
                  <Badge>--fs-2xl</Badge>
                </div>
                <div className="sc-type-row">
                  <span className="sc-type-sample-3xl">3xl (26px) — Tiêu đề Sheet</span>
                  <Badge>--fs-3xl</Badge>
                </div>
              </div>
            </Card>
          ) : null}

          {section === "assets" ? (
            <Card className="sc-section">
              <h2 className="sc-section-title">20 Saigon Enamel Avatars</h2>
              {AVATAR_THEMES.map((group) => (
                <div key={group.id} className="sc-col">
                  <strong>{group.nameVi} ({group.nameEn})</strong>
                  <div className="sc-grid">
                    {AVATARS.filter((a) => a.themeId === group.id).map((av, idx) => (
                      <div key={av.id} className="sc-avatar-card">
                        <Avatar avatarId={av.id} seatIndex={idx} size="lg" />
                        <span className="sc-swatch-name">{av.nameVi}</span>
                        <span className="sc-swatch-val">{av.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <h2 className="sc-section-title">29 Shared UI Icons</h2>
              <div className="sc-grid">
                {Object.entries(ICON_SVGS).map(([name, svg]) => (
                  <div key={name} className="sc-icon-card">
                    <span className="sc-icon-fig" dangerouslySetInnerHTML={{ __html: svg }} />
                    <span className="sc-swatch-val">{name}</span>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}

          {section === "audio" ? (
            <Card className="sc-section">
              <h2 className="sc-section-title">WebAudio Synthesized SFX</h2>
              <p className="sc-subtitle">
                Nhấn từng nút để nghe thử hiệu ứng âm thanh tổng hợp trực tiếp bằng WebAudio API.
              </p>
              <div className="sc-row">
                {SFX_LIST.map((item) => (
                  <Button
                    key={item.kind}
                    variant="ghost"
                    size="sm"
                    onClick={() => playSound(item.kind)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </Card>
          ) : null}
        </div>
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} label="Mẫu Sheet Modal">
        <Sheet>
          <SheetHead>
            <h2>XÁC NHẬN HÀNH ĐỘNG</h2>
          </SheetHead>
          <SheetBody>
            <p>
              Đây là mẫu Sheet + Modal chuẩn 2D của hệ thống thiết kế. Nhấn Escape hoặc click ra ngoài để đóng.
            </p>
            <div className="sc-row">
              <Button variant="primary" wide onClick={() => setModalOpen(false)}>
                Đóng lại
              </Button>
            </div>
          </SheetBody>
        </Sheet>
      </Modal>
    </div>
  );
}

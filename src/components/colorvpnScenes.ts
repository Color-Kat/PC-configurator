export interface ColorVpnScene {
    key: string;
    title: string;
    subtitle?: string;
    html: string;
}

const ARCHIVO = "ColorVPNArchivo, 'Arial Narrow', sans-serif";
const HOLO_TEXT =
    "background: linear-gradient(100deg, #C7B0F7 0%, #F3DCFB 12%, #B4C8F7 26%, #F4F6FD 38%, #9FD8F5 52%, #A9A6F4 66%, #F1D8FB 80%, #CFE0F8 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;";

export const COLORVPN_SCENES: ReadonlyArray<ColorVpnScene> = [
    {
        key: "speed",
        title: "Высокая скорость",
        subtitle: "До\u00A01\u00A0Гбит/с*",
        html: `
            <div class="cvpn-in" style="position:relative;width:240px;height:176px;animation-delay:0.05s">
                <svg aria-hidden="true" width="240" height="150" viewBox="0 0 240 150" fill="none" stroke-linecap="round" style="position:absolute;left:0;top:0">
                    <defs>
                        <linearGradient id="cvpnGaugeG" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stop-color="#C7B0F7" />
                            <stop offset=".5" stop-color="#F4F6FD" />
                            <stop offset="1" stop-color="#9FD8F5" />
                        </linearGradient>
                    </defs>
                    <path d="M20 130 A100 100 0 0 1 220 130" stroke="rgba(255,255,255,0.08)" stroke-width="12" />
                    <path class="cvpn-draw" pathLength="1000" d="M20 130 A100 100 0 0 1 209.1 84.6" stroke="url(#cvpnGaugeG)" stroke-width="12" style="animation-delay:0.2s" />
                </svg>
                <span class="cvpn-late" aria-hidden="true" style="position:absolute;left:201px;top:77px;width:16px;height:16px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 18px #9FD8F5;animation-delay:0.1s"></span>
                <span style="position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;gap:2px">
                    <span class="cvpn-in" style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:76px;letter-spacing:-0.03em;line-height:.95;padding-right:0.08em;${HOLO_TEXT}animation-delay:0.3s">1</span>
                    <span class="cvpn-in" style="font-size:17px;font-weight:600;color:#C9CEDD;animation-delay:0.45s">Гбит/с*</span>
                </span>
            </div>
        `,
    },
    {
        key: "ping",
        title: "Низкий пинг",
        subtitle: "Игры и\u00A0звонки без\u00A0задержек",
        html: `
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center">
                <svg class="cvpn-in" aria-hidden="true" width="96" height="60" viewBox="0 0 96 60" fill="none" stroke-linecap="round" style="animation-delay:0.05s">
                    <path class="cvpn-wave" d="M40 50a10 10 0 0 1 16 0" stroke="#F4F6FD" stroke-width="5" />
                    <path class="cvpn-wave" d="M28 38a28 28 0 0 1 40 0" stroke="#B4C8F7" stroke-width="5" style="animation-delay:0.2s" />
                    <path class="cvpn-wave" d="M16 26a46 46 0 0 1 64 0" stroke="#C7B0F7" stroke-width="5" style="animation-delay:0.4s" />
                </svg>
                <span class="cvpn-in" style="display:flex;align-items:baseline;gap:8px;margin-top:4px;animation-delay:0.2s">
                    <span style="font-size:28px;font-style:italic;font-weight:800;color:#EEF0F6;margin-right:4px">от</span>
                    <span style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:112px;letter-spacing:-0.03em;line-height:.95;padding-right:0.08em;${HOLO_TEXT}">20</span>
                    <span style="font-size:28px;font-style:italic;font-weight:800;color:#EEF0F6">мс</span>
                </span>
            </div>
        `,
    },
    {
        key: "traffic",
        title: "Трафика хватит на\u00A0всё",
        subtitle: "Смотрите и\u00A0скачивайте сколько угодно",
        html: `
            <div style="position:relative;width:240px;height:180px;display:flex;align-items:center;justify-content:center">
                <span class="cvpn-in" aria-hidden="true" style="position:absolute;left:50%;top:50%;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:999px;background:radial-gradient(closest-side,rgba(159,216,245,0.18),rgba(199,176,247,0.06) 60%,rgba(9,11,16,0) 100%);animation-delay:0s"></span>
                <svg class="cvpn-in" aria-hidden="true" width="240" height="140" viewBox="0 0 240 140" fill="none" stroke-linecap="round" stroke-linejoin="round" style="position:relative;animation-delay:0.05s">
                    <defs>
                        <linearGradient id="cvpnInfG" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stop-color="#C7B0F7" />
                            <stop offset=".26" stop-color="#B4C8F7" />
                            <stop offset=".38" stop-color="#F4F6FD" />
                            <stop offset=".52" stop-color="#9FD8F5" />
                            <stop offset=".66" stop-color="#A9A6F4" />
                            <stop offset="1" stop-color="#F1D8FB" />
                        </linearGradient>
                    </defs>
                    <path d="M120 70 C 96 34, 44 34, 44 70 C 44 106, 96 106, 120 70 C 144 34, 196 34, 196 70 C 196 106, 144 106, 120 70 Z" stroke="rgba(255,255,255,0.07)" stroke-width="18" />
                    <path class="cvpn-draw" pathLength="1000" d="M120 70 C 96 34, 44 34, 44 70 C 44 106, 96 106, 120 70 C 144 34, 196 34, 196 70 C 196 106, 144 106, 120 70 Z" stroke="url(#cvpnInfG)" stroke-width="18" style="animation-delay:0.1s" />
                </svg>
            </div>
        `,
    },
    {
        key: "devices",
        title: "От\u00A03 до\u00A010 устройств",
        subtitle: "iPhone, Android, Windows, macOS и\u00A0ТВ",
        html: `
            <div style="position:relative;width:340px;height:220px;display:flex;align-items:center;justify-content:center">
                <span class="cvpn-in" aria-hidden="true" style="position:absolute;left:50%;top:50%;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:999px;background:radial-gradient(closest-side,rgba(199,176,247,0.22),rgba(159,216,245,0.06) 60%,rgba(9,11,16,0) 100%);animation-delay:0s"></span>
                <span style="position:relative;width:340px;height:220px">
                    <span class="cvpn-fan" aria-hidden="true" style="position:absolute;left:18px;top:64px;width:148px;height:124px;transform:rotate(-10deg);animation-name:cvpnFanL;animation-delay:0.05s">
                        <svg width="148" height="124" viewBox="0 0 148 124" fill="none" style="display:block;overflow:visible">
                            <defs><linearGradient id="cvpnFanTvG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7B0F7"/><stop offset=".12" stop-color="#F3DCFB"/><stop offset=".26" stop-color="#B4C8F7"/><stop offset=".38" stop-color="#F4F6FD"/><stop offset=".52" stop-color="#9FD8F5"/><stop offset=".66" stop-color="#A9A6F4"/><stop offset=".8" stop-color="#F1D8FB"/><stop offset="1" stop-color="#CFE0F8"/></linearGradient></defs>
                            <rect x="66" y="88" width="16" height="22" fill="url(#cvpnFanTvG)" stroke="#090B10" stroke-width="5"/>
                            <rect x="40" y="106" width="68" height="14" rx="7" fill="url(#cvpnFanTvG)" stroke="#090B10" stroke-width="5"/>
                            <rect x="3" y="3" width="142" height="92" rx="14" fill="url(#cvpnFanTvG)" stroke="#090B10" stroke-width="6"/>
                            <rect x="10" y="10" width="128" height="78" rx="8" fill="#12131C"/>
                            <path d="M10 52 L54 10 H74 L10 72 Z" fill="#FFFFFF" fill-opacity=".06"/>
                            <path d="M66 37 L88 49 L66 61 Z" fill="url(#cvpnFanTvG)" stroke="url(#cvpnFanTvG)" stroke-width="4" stroke-linejoin="round"/>
                        </svg>
                    </span>
                    <span class="cvpn-fan" aria-hidden="true" style="position:absolute;right:4px;top:72px;width:160px;height:116px;transform:rotate(10deg);animation-name:cvpnFanR;animation-delay:0.05s">
                        <svg width="160" height="116" viewBox="0 0 160 116" fill="none" style="display:block;overflow:visible">
                            <defs><linearGradient id="cvpnFanLapG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7B0F7"/><stop offset=".12" stop-color="#F3DCFB"/><stop offset=".26" stop-color="#B4C8F7"/><stop offset=".38" stop-color="#F4F6FD"/><stop offset=".52" stop-color="#9FD8F5"/><stop offset=".66" stop-color="#A9A6F4"/><stop offset=".8" stop-color="#F1D8FB"/><stop offset="1" stop-color="#CFE0F8"/></linearGradient></defs>
                            <rect x="16" y="3" width="128" height="90" rx="12" fill="url(#cvpnFanLapG)" stroke="#090B10" stroke-width="6"/>
                            <rect x="23" y="10" width="114" height="76" rx="6" fill="#12131C"/>
                            <path d="M23 50 L63 10 H83 L23 70 Z" fill="#FFFFFF" fill-opacity=".06"/>
                            <rect x="40" y="30" width="56" height="7" rx="3.5" fill="url(#cvpnFanLapG)"/>
                            <rect x="40" y="45" width="80" height="7" rx="3.5" fill="#FFFFFF" fill-opacity=".14"/>
                            <rect x="40" y="60" width="64" height="7" rx="3.5" fill="#FFFFFF" fill-opacity=".14"/>
                            <path d="M3 96 H157 L151 108 Q149 112 144 112 H16 Q11 112 9 108 Z" fill="url(#cvpnFanLapG)" stroke="#090B10" stroke-width="5" stroke-linejoin="round"/>
                            <rect x="64" y="96" width="32" height="5" rx="2.5" fill="#090B10" fill-opacity=".3"/>
                        </svg>
                    </span>
                    <span class="cvpn-in" aria-hidden="true" style="position:absolute;left:122px;top:26px;width:96px;height:172px;animation-delay:0.05s">
                        <svg width="96" height="172" viewBox="0 0 96 172" fill="none" style="display:block;overflow:visible">
                            <defs><linearGradient id="cvpnFanPhG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7B0F7"/><stop offset=".12" stop-color="#F3DCFB"/><stop offset=".26" stop-color="#B4C8F7"/><stop offset=".38" stop-color="#F4F6FD"/><stop offset=".52" stop-color="#9FD8F5"/><stop offset=".66" stop-color="#A9A6F4"/><stop offset=".8" stop-color="#F1D8FB"/><stop offset="1" stop-color="#CFE0F8"/></linearGradient></defs>
                            <rect x="3" y="3" width="90" height="166" rx="22" fill="url(#cvpnFanPhG)" stroke="#090B10" stroke-width="7"/>
                            <rect x="10" y="10" width="76" height="152" rx="15" fill="#12131C"/>
                            <rect x="37" y="17" width="22" height="7" rx="3.5" fill="#090B10"/>
                            <path d="M10 62 L62 10 H80 L10 82 Z" fill="#FFFFFF" fill-opacity=".06"/>
                            <path d="M37 68 A18 18 0 1 0 59 68" stroke="url(#cvpnFanPhG)" stroke-width="5" stroke-linecap="round"/>
                            <path d="M48 60 V80" stroke="#E9DDFB" stroke-width="5" stroke-linecap="round"/>
                            <rect x="26" y="120" width="44" height="7" rx="3.5" fill="#FFFFFF" fill-opacity=".14"/>
                            <rect x="33" y="134" width="30" height="7" rx="3.5" fill="#FFFFFF" fill-opacity=".14"/>
                            <path d="M6.5 44 V128" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </span>
                </span>
            </div>
        `,
    },
    {
        key: "autopilot",
        title: "Автопилот",
        subtitle: "Сам выберет самый быстрый сервер",
        html: `
            <div class="cvpn-in" style="position:relative;width:220px;height:220px;border-radius:999px;border:2px solid rgba(199,176,247,0.5);box-sizing:border-box;background-image:radial-gradient(rgba(190,188,245,0.55) 1.3px, rgba(190,188,245,0) 1.9px);background-size:14px 14px;animation-delay:0.05s">
                <span class="cvpn-in" style="position:absolute;left:54px;top:58px;animation-delay:0.25s"><span class="cvpn-pulse" style="position:absolute;left:-6px;top:-6px;width:24px;height:24px;border-radius:999px;background:rgba(199,176,247,0.5);animation-delay:0s"></span><span style="position:relative;display:block;width:12px;height:12px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 12px #C7B0F7"></span></span>
                <span class="cvpn-in" style="position:absolute;left:128px;top:44px;animation-delay:0.33s"><span class="cvpn-pulse" style="position:absolute;left:-6px;top:-6px;width:24px;height:24px;border-radius:999px;background:rgba(159,216,245,0.5);animation-delay:0.3s"></span><span style="position:relative;display:block;width:12px;height:12px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 12px #9FD8F5"></span></span>
                <span class="cvpn-in" style="position:absolute;left:64px;top:132px;animation-delay:0.41s"><span class="cvpn-pulse" style="position:absolute;left:-6px;top:-6px;width:24px;height:24px;border-radius:999px;background:rgba(180,200,247,0.5);animation-delay:0.6s"></span><span style="position:relative;display:block;width:12px;height:12px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 12px #B4C8F7"></span></span>
                <span class="cvpn-in" style="position:absolute;left:104px;top:92px;animation-delay:0.49s"><span class="cvpn-pulse" style="position:absolute;left:-6px;top:-6px;width:24px;height:24px;border-radius:999px;background:rgba(169,166,244,0.5);animation-delay:0.9s"></span><span style="position:relative;display:block;width:12px;height:12px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 12px #A9A6F4"></span></span>
                <span class="cvpn-in" style="position:absolute;left:150px;top:120px;animation-delay:0.57s"><span style="position:relative;display:block;width:12px;height:12px;border-radius:999px;background:#F4F6FD;box-shadow:0 0 12px #9FD8F5"></span></span>
                <span class="cvpn-late" aria-hidden="true" style="position:absolute;left:138px;top:108px;width:36px;height:36px;box-sizing:border-box;border-radius:999px;border:2px solid #9FD8F5;box-shadow:0 0 18px rgba(159,216,245,0.6);animation-delay:0s"></span>
                <span style="position:absolute;left:156px;top:154px;width:0;display:flex;justify-content:center">
                    <span class="cvpn-late" style="flex-shrink:0;height:30px;padding:0 12px;display:flex;align-items:center;gap:5px;border-radius:999px;background:linear-gradient(100deg,#C7B0F7 0%,#F3DCFB 12%,#B4C8F7 26%,#F4F6FD 38%,#9FD8F5 52%,#A9A6F4 66%,#F1D8FB 80%,#CFE0F8 100%);color:#090B10;font-size:13px;font-weight:700;white-space:nowrap;animation-delay:0.15s"><span style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:15px">23</span>мс · самый быстрый</span>
                </span>
            </div>
        `,
    },
    {
        key: "support",
        title: "Быстрая поддержка",
        subtitle: "В\u00A0среднем решаем проблему за\u00A015\u00A0минут",
        html: `
            <div style="position:relative;width:290px;display:flex;flex-direction:column;gap:10px">
                <span class="cvpn-in" style="align-self:flex-end;max-width:220px;padding:10px 14px;border-radius:20px 20px 6px 20px;background:rgba(199,176,247,0.18);font-size:17px;line-height:1.35;text-align:left;color:#FFFFFF;animation-delay:0.05s">Не&nbsp;открывается видео</span>
                <span class="cvpn-blink" style="align-self:flex-start;display:flex;gap:5px;padding:14px 16px;border-radius:20px 20px 20px 6px;background:#12131C;animation-delay:0s"><span class="cvpn-dot" style="width:7px;height:7px;border-radius:999px;background:#C9CEDD"></span><span class="cvpn-dot" style="width:7px;height:7px;border-radius:999px;background:#C9CEDD;animation-delay:0.15s"></span><span class="cvpn-dot" style="width:7px;height:7px;border-radius:999px;background:#C9CEDD;animation-delay:0.3s"></span></span>
                <span class="cvpn-late" style="position:absolute;left:0;top:56px;max-width:240px;padding:10px 14px;border-radius:20px 20px 20px 6px;background:#12131C;font-size:17px;line-height:1.35;text-align:left;color:#FFFFFF;animation-delay:0s">Исправили, проверьте&nbsp;— всё работает</span>
                <span class="cvpn-late" style="align-self:center;margin-top:52px;height:36px;padding:0 14px;display:flex;align-items:center;border-radius:999px;background:#12131C;border:1px solid rgba(215,210,255,0.16);gap:6px;animation-delay:0.35s">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9FD8F5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>
                    <span style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:17px;color:#EEF0F6">15</span>
                    <span style="font-size:13px;color:#9A9FB3">мин</span>
                </span>
            </div>
        `,
    },
    {
        key: "trial",
        title: "Попробуйте 3\u00A0дня бесплатно",
        subtitle: "Без привязки карты",
        html: `
            <div class="cvpn-in" style="position:relative;width:200px;height:200px;display:flex;align-items:center;justify-content:center;animation-delay:0.05s">
                <svg aria-hidden="true" width="200" height="200" viewBox="0 0 200 200" fill="none" style="position:absolute;left:0;top:0;transform:rotate(-90deg)">
                    <defs>
                        <linearGradient id="cvpnRingG" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stop-color="#C7B0F7" />
                            <stop offset=".5" stop-color="#9FD8F5" />
                            <stop offset="1" stop-color="#F1D8FB" />
                        </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="88" stroke="rgba(255,255,255,0.08)" stroke-width="10" />
                    <circle class="cvpn-draw" pathLength="1000" cx="100" cy="100" r="88" stroke="url(#cvpnRingG)" stroke-width="10" stroke-linecap="round" style="animation-delay:0.1s" />
                </svg>
                <span class="cvpn-in" style="position:relative;display:flex;flex-direction:column;align-items:center;animation-delay:0.3s">
                    <span style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:112px;letter-spacing:-0.03em;line-height:.9;padding-right:0.08em;${HOLO_TEXT}">3</span>
                    <span style="font-size:17px;font-weight:600;color:#EEF0F6">дня</span>
                </span>
            </div>
        `,
    },
    {
        key: "price",
        title: "Дешевле чашки кофе",
        subtitle: "Около 6\u00A0₽ в\u00A0день за\u00A0безлимитный Premium",
        html: `
            <div style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center">
                <span class="cvpn-in" aria-hidden="true" style="position:absolute;left:50%;top:50%;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:999px;background:radial-gradient(closest-side,rgba(199,176,247,0.20),rgba(159,216,245,0.06) 60%,rgba(9,11,16,0) 100%);animation-delay:0s"></span>
                <span class="cvpn-in" style="position:relative;display:flex;align-items:baseline;gap:6px;animation-delay:0.05s">
                    <span style="font-size:28px;font-style:italic;font-weight:800;color:#EEF0F6;margin-right:4px">от</span>
                    <span style="font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:108px;letter-spacing:-0.03em;line-height:.95;padding-right:0.08em;${HOLO_TEXT}">174</span>
                    <span style="font-size:28px;font-style:italic;font-weight:800;color:#EEF0F6">₽</span>
                </span>
                <span class="cvpn-late" style="position:relative;margin-top:12px;height:36px;padding:0 14px;display:flex;align-items:center;border-radius:999px;background:#12131C;border:1px solid rgba(215,210,255,0.16);font-size:15px;font-weight:600;color:#EEF0F6;animation-delay:0s">в&nbsp;месяц*</span>
            </div>
        `,
    },
    {
        key: "guarantee",
        title: "Гарантия работы",
        subtitle: "Не\u00A0заработает\u00A0— вернём деньги",
        html: `
            <svg class="cvpn-in" aria-hidden="true" width="190" height="210" viewBox="0 0 190 210" fill="none" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:0.05s">
                <defs>
                    <linearGradient id="cvpnShieldG" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#C7B0F7" />
                        <stop offset=".4" stop-color="#F4F6FD" />
                        <stop offset=".7" stop-color="#9FD8F5" />
                        <stop offset="1" stop-color="#F1D8FB" />
                    </linearGradient>
                </defs>
                <path d="M95 12 L170 40 V98 C170 152 138 186 95 200 C52 186 20 152 20 98 V40 Z" fill="rgba(199,176,247,0.08)" stroke="none" />
                <path class="cvpn-draw" pathLength="1000" d="M95 12 L170 40 V98 C170 152 138 186 95 200 C52 186 20 152 20 98 V40 Z" stroke="url(#cvpnShieldG)" stroke-width="8" style="animation-delay:0.1s" />
                <path class="cvpn-draw" pathLength="1000" d="M60 104 L86 130 L134 80" stroke="#F4F6FD" stroke-width="12" style="animation-delay:0.7s" />
            </svg>
        `,
    },
    {
        key: "referral",
        title: "Бонусы за\u00A0друзей",
        subtitle: "От\u00A025% со\u00A0всех пополнений с\u00A0выводом на\u00A0карту",
        html: `
            <div style="position:relative;width:320px;height:220px;display:flex;align-items:center;justify-content:center">
                <span class="cvpn-in" aria-hidden="true" style="position:absolute;left:50%;top:50%;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:999px;background:radial-gradient(closest-side,rgba(199,176,247,0.22),rgba(159,216,245,0.06) 60%,rgba(9,11,16,0) 100%);animation-delay:0s"></span>
                <span style="position:relative;width:320px;height:220px">
                    <svg aria-hidden="true" width="320" height="220" viewBox="0 0 320 220" style="position:absolute;left:0;top:0;overflow:visible">
                        <path class="cvpn-draw" pathLength="1000" d="M160 110 L48 48" stroke="rgba(215,210,255,0.35)" stroke-width="2" fill="none" style="animation-delay:0.1s" />
                        <path class="cvpn-draw" pathLength="1000" d="M160 110 L272 48" stroke="rgba(215,210,255,0.35)" stroke-width="2" fill="none" style="animation-delay:0.18s" />
                        <path class="cvpn-draw" pathLength="1000" d="M160 110 L48 172" stroke="rgba(215,210,255,0.35)" stroke-width="2" fill="none" style="animation-delay:0.26s" />
                        <path class="cvpn-draw" pathLength="1000" d="M160 110 L272 172" stroke="rgba(215,210,255,0.35)" stroke-width="2" fill="none" style="animation-delay:0.34s" />
                    </svg>
                    <span class="cvpn-late" style="position:absolute;left:28px;top:34px;animation-delay:0s"><span class="cvpn-fly" style="display:flex;height:28px;padding:0 10px;align-items:center;border-radius:999px;background:#2B293A;font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:15px;color:#F4F6FD;--tx:112px;--ty:62px;animation-delay:0s">+₽</span></span>
                    <span class="cvpn-late" style="position:absolute;left:252px;top:34px;animation-delay:0s"><span class="cvpn-fly" style="display:flex;height:28px;padding:0 10px;align-items:center;border-radius:999px;background:#2B293A;font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:15px;color:#F4F6FD;--tx:-112px;--ty:62px;animation-delay:0.35s">+₽</span></span>
                    <span class="cvpn-late" style="position:absolute;left:28px;top:158px;animation-delay:0s"><span class="cvpn-fly" style="display:flex;height:28px;padding:0 10px;align-items:center;border-radius:999px;background:#2B293A;font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:15px;color:#F4F6FD;--tx:112px;--ty:-62px;animation-delay:0.7s">+₽</span></span>
                    <span class="cvpn-late" style="position:absolute;left:252px;top:158px;animation-delay:0s"><span class="cvpn-fly" style="display:flex;height:28px;padding:0 10px;align-items:center;border-radius:999px;background:#2B293A;font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:15px;color:#F4F6FD;--tx:-112px;--ty:-62px;animation-delay:1.05s">+₽</span></span>
                    <span class="cvpn-in" style="position:absolute;left:24px;top:24px;width:48px;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#12131C;border:1.5px solid #9FD8F5;animation-delay:0.2s"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="#C9CEDD"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6z"/></svg></span>
                    <span class="cvpn-in" style="position:absolute;left:248px;top:24px;width:48px;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#12131C;border:1.5px solid #F3DCFB;animation-delay:0.3s"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="#C9CEDD"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6z"/></svg></span>
                    <span class="cvpn-in" style="position:absolute;left:24px;top:148px;width:48px;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#12131C;border:1.5px solid #C7B0F7;animation-delay:0.4s"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="#C9CEDD"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6z"/></svg></span>
                    <span class="cvpn-in" style="position:absolute;left:248px;top:148px;width:48px;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#12131C;border:1.5px solid #B4C8F7;animation-delay:0.5s"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="#C9CEDD"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6z"/></svg></span>
                    <span class="cvpn-in" style="position:absolute;left:116px;top:66px;width:88px;height:88px;border-radius:999px;padding:2px;box-sizing:border-box;background:conic-gradient(from 210deg,#C7B0F7,#F3DCFB,#B4C8F7,#F4F6FD,#9FD8F5,#A9A6F4,#F1D8FB,#CFE0F8,#C7B0F7);animation-delay:0.05s">
                        <span style="width:100%;height:100%;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#0A0B11"><svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="#F4F6FD"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6z"/></svg></span>
                    </span>
                </span>
            </div>
        `,
    },
    {
        key: "bypass",
        title: "Обходит глушилки и\u00A0белые списки",
        subtitle: "Мобильный интернет и\u00A0Wi\u2011Fi",
        html: `
            <div style="width:280px;display:flex;flex-direction:column;gap:10px">
                <span class="cvpn-in" style="height:60px;display:flex;align-items:center;gap:12px;padding:0 16px;box-sizing:border-box;border-radius:16px;background:#0E0F16;animation-delay:0.05s">
                    <span style="flex:1;text-align:left;font-size:17px;color:#6F7487">Обычный <span style="font-family:${ARCHIVO};font-style:italic;font-weight:900">VPN</span></span>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6F7487" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
                </span>
                <span class="cvpn-in" style="height:64px;display:flex;align-items:center;gap:12px;padding:0 16px;box-sizing:border-box;border-radius:16px;background:#12131C;border:2px solid #C7B0F7;box-shadow:0 0 28px rgba(199,176,247,0.35);animation-delay:0.4s">
                    <span aria-label="ColorVPN" style="flex:1;display:inline-flex;align-items:baseline;gap:0.173em;font-family:${ARCHIVO};font-style:italic;font-weight:900;font-size:22px;line-height:1;letter-spacing:-0.02em">
                        <span style="background-image:linear-gradient(180deg,#ffffff 0%,#eef0f6 55%,#c9cedd 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;padding:0 0.14em 0 0.04em;margin:0 -0.14em 0 -0.04em">Color</span><span class="cvpn-vpnw" style="font-size:22px">VPN</span>
                    </span>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9FD8F5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
                </span>
            </div>
        `,
    },
];

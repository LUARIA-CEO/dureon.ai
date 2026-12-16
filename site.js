// 게시 전에 채우는 값. 비어 있는 값을 쓰는 링크와 문구는 화면에 나오지 않는다.
// 한국어 페이지와 영문 페이지(en/)가 이 파일 하나를 함께 쓴다.
const SITE = {
  // 내려받기 카드에 보이는 판 이름. 영문 쪽은 versionEn을 쓴다.
  version: "0.1.14 베타",
  versionEn: "0.1.14 beta",
  // Windows 설치 파일의 이름과 크기(사람이 읽는 표기). 새 판을 올릴 때 주소·해시와 함께 고친다.
  downloadWinFile: "Dureon-0.1.14-x64.exe",
  downloadWinSize: "213MB",
  // Windows 설치 파일(.exe)을 올린 주소와 그 파일의 SHA-256.
  // 주소가 비어 있으면 내려받기 단추가 "곧 공개합니다"로 나온다.
  downloadWinUrl: "https://github.com/LUARIA-CEO/dureon/releases/download/v0.1.14-beta.10/Dureon-0.1.14-x64.exe",
  downloadWinSha256: "7b36af220ac0388bce46472d38dd9fac9074f77e018ee88ebad32de51c9e8ac2",
  // macOS 설치 파일(.dmg)을 올린 주소와 SHA-256. Apple 실리콘용과 Intel용을 따로 적는다.
  // 주소가 비어 있으면 단추가 "준비 중"으로 나온다.
  downloadMacArmUrl: "",
  downloadMacArmSha256: "",
  downloadMacIntelUrl: "",
  downloadMacIntelSha256: "",
  // 소스 코드를 공개한 저장소 주소.
  sourceUrl: "https://github.com/LUARIA-CEO/dureon",
  // 운영자(법인 또는 개인) 이름과 문의처.
  operator: "이상현",
  contactEmail: "hello@dureon.ai",
  // 보안 취약점을 받는 메일. 비워 두면 문의 메일을 쓴다.
  securityEmail: "security@dureon.ai",
  // 약관·처리방침·보안 정책의 시행일. 예: "2027-01-15".
  // 비어 있으면 세 문서 맨 위에 "시행 전 초안" 안내가 나온다.
  effectiveDate: "2026년 12월 16일",
  // 개인정보 보호책임자. 예: "홍길동 (대표)". 연락처는 문의 메일을 함께 보여 준다.
  privacyOfficer: "이상현 (운영자)",
  // 처리방침의 빈칸. 수집 서버를 열기 전에 채운다. 비어 있으면 "수집을 시작하기 전에 정합니다"로 나온다.
  // 예: retention "받은 날부터 3년. 그 전에 철회하면 바로 지웁니다"
  //     recipients "○○ 주식회사 (한국어 AI 모델 학습·평가, 계약 종료 때까지)"
  //     processors "○○클라우드 (수집 서버 운영, 서울 리전)"
  //     overseas   "없음"
  retention: "받은 날부터 3년. 3년이 지나면 지우고, 그 전에 철회하면 바로 지웁니다.",
  recipients: "",
  processors: "Vercel Inc. (수집 서버 운영, 서울 리전) · Supabase Inc. (기부받은 글의 보관, 서울 리전)",
  overseas: "없습니다. 받은 기록은 국내(서울 리전)에 보관합니다.",
  // 특허 출원 표시. 한국어 바닥글의 "…일부는 특허출원 중입니다." 뒤에 나온다.
  // 심사청구를 한 출원에만 "(심사중)"을 붙인다. 등록 전에는 "특허"나 "특허받은"이라고 쓰지 않는다.
  // 영문 쪽 바닥글과 en/legal.html에는 출원번호를 글자로 직접 적어 두었다. 번호가 바뀌면 함께 고친다.
  patentApplication: "특허출원(심사중) 제10-2026-0260625호 · 특허출원 제10-2026-0261027호",
  // 수집 서버를 열고 앱에 그 주소를 넣어 배포했으면 true. false면 "미리보기" 안내가 나온다.
  collectorOpen: true,
};

SITE.securityEmail ||= SITE.contactEmail;
// 영문 쪽(<html lang="en">)에서는 판 이름을 영문 표기로 보여 준다.
if (document.documentElement.lang === "en") SITE.version = SITE.versionEn;

// 방문자의 컴퓨터. 휴대폰과 태블릿은 ""이다(iPad는 Mac으로 보고되므로 터치로 가린다).
const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
const handheld =
  navigator.userAgentData?.mobile ??
  (/Android|iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.maxTouchPoints > 1);
const os = handheld ? "" : /mac/i.test(platform) ? "mac" : /win/i.test(platform) ? "win" : "";

for (const link of document.querySelectorAll("[data-href]")) {
  const value = SITE[link.dataset.href];
  if (value) {
    link.setAttribute("href", link.dataset.href.endsWith("Email") ? `mailto:${value}` : value);
    link.removeAttribute("aria-disabled");
    // data-ready="@"이면 주소 자체를 글자로 보여 준다.
    if (link.dataset.ready) link.textContent = link.dataset.ready === "@" ? value : link.dataset.ready;
  } else if (link.dataset.pending) {
    link.textContent = link.dataset.pending;
    link.setAttribute("aria-disabled", "true");
    link.removeAttribute("href");
  } else {
    link.hidden = true;
  }
}

// 내려받기 파일 카드. 주소가 있으면 카드 전체가 그 파일로 가는 링크가 되고,
// 없으면 단추 글자만 data-pending으로 바꾸고 누를 수 없게 한다.
for (const card of document.querySelectorAll("[data-getfile]")) {
  const value = SITE[card.dataset.getfile];
  if (value) {
    card.setAttribute("href", value);
  } else {
    card.setAttribute("aria-disabled", "true");
    const cta = card.querySelector("[data-cta]");
    if (cta) cta.textContent = card.dataset.pending;
  }
}

// 파일을 받기 시작하면 설치 순서를 알려 준다. 내려받기 쪽에서는 설치 순서(#install)로 옮기고,
// 첫 페이지에서는 카드 아래에 설치 방법으로 가는 한 줄(data-after-download)을 보여 준다.
// 쪽을 옮기면 막 시작한 내려받기가 끊길 수 있어서 다른 쪽으로 보내지는 않는다.
for (const link of document.querySelectorAll("[data-getfile]")) {
  link.addEventListener("click", () => {
    if (!SITE.downloadWinUrl || link.getAttribute("href") !== SITE.downloadWinUrl) return;
    if (document.getElementById("install")) setTimeout(() => (location.hash = "#install"), 400);
    for (const note of link.parentElement.querySelectorAll("[data-after-download]")) note.hidden = false;
  });
}

// 휴대폰과 태블릿에서는 설치 파일이 컴퓨터용이라는 안내를 보여 준다.
if (handheld) for (const node of document.querySelectorAll("[data-handheld]")) node.hidden = false;

// 복사 단추: data-copy에 적힌 값을 클립보드에 넣고 잠깐 "복사했습니다"로 바꾼다.
for (const button of document.querySelectorAll("[data-copy]")) {
  const value = SITE[button.dataset.copy];
  if (!value || !navigator.clipboard) {
    button.hidden = true;
    continue;
  }
  const label = button.textContent;
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(value);
    button.textContent = button.dataset.done;
    setTimeout(() => (button.textContent = label), 1600);
  });
}

// data-unless에 적힌 값이 채워지면(참이면) 그 안내를 숨긴다.
for (const node of document.querySelectorAll("[data-unless]")) {
  if (SITE[node.dataset.unless]) node.hidden = true;
}

// data-if에 적힌 값이 비어 있으면(거짓이면) 그 안내를 숨긴다.
for (const node of document.querySelectorAll("[data-if]")) {
  if (!SITE[node.dataset.if]) node.hidden = true;
}

for (const node of document.querySelectorAll("[data-text]")) {
  const value = SITE[node.dataset.text];
  // 값이 있으면 바로 뒤의 대체 문구(data-fallback)를 숨기고, 없으면 대체 문구만 남긴다.
  const fallback = node.nextElementSibling?.hasAttribute("data-fallback") ? node.nextElementSibling : null;
  if (value) {
    node.textContent = value;
    if (fallback) fallback.hidden = true;
  } else {
    node.hidden = true;
  }
}

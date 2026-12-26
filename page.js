'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const menu = $('.menu');
const nav = $('#sections');
const links = $$('#sections a');
const sections = links.map(link => $(link.hash));
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function markSection() {
  const selected = sections.reduce((position, section, i) =>
    section.getBoundingClientRect().top <= window.innerHeight * 0.32 ? i : position, 0);
  links.forEach((link, i) => {
    if (i === selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
markSection();
addEventListener('scroll', markSection, {passive: true});
addEventListener('resize', () => { setMenu(false); markSection(); });

for (let i=1; i<=29; i++) {
  const dot = document.createElement('i');
  dot.style.cssText = 'left:'+ (i*31.37%99) +'%;top:'+ (i*57.35%92+4) +'%;--time:'+ (4+i%6) +'s;--offset:-'+ (i*1.71) +'s';
  $('.embers').append(dot);
}

const towers = $$('.tower');
function illuminate(active) {
  for (const tower of towers) {
    const lit = tower === active;
    tower.setAttribute('aria-pressed', String(lit));
    const speed = (lit ? 1.7 : 1) / Number(tower.dataset.time);
    tower.querySelector('.rate').textContent = speed.toFixed(2)+'회';
    tower.querySelector('.lamp-action').textContent = lit ? '등불 켜짐' : '등불 옮기기';
  }
  $('#lamp-event').textContent = active.querySelector('.tower-body > b').textContent+'에 등불이 켜졌습니다. 초당 '+active.querySelector('.rate').textContent+' 공격합니다.';
}
towers.forEach(tower => tower.addEventListener('click', () => illuminate(tower)));

const slides = [
  ['placement', '첫 타워를 놓을 자리', '풀밭 위로 타워를 옮겨 보세요. 길 양쪽에 민트색으로 빛나는 구간이 길수록 적을 오래 공격할 수 있습니다.', '굽이 안쪽 연노탑과 사거리 표시'],
  ['upgrade', '타워마다 다른 목표', '앞장서는 적부터 노릴지, 체력이 높은 적에 집중할지 정하세요. 전투 중에도 T 키로 조준 순서를 바꿀 수 있습니다.', '불여우가 달려오는 길과 연노탑의 조준 설정'],
  ['impact', '한 발에 여러 마리', '서리탑으로 적을 늦추고 화포탑에 등불을 켜 보세요. 모여 있는 적들에게 포탄 한 발로 피해를 줄 수 있습니다.', '화포탑의 범위 폭발과 여러 적의 피해 표시'],
  ['boss', '대장 도깨비의 등장', '마지막 웨이브에는 대장 도깨비가 나타납니다. 사원에 한 번만 닿아도 방어에 실패하니 미리 화력을 모아 두세요.', '대장 도깨비가 등장하는 마지막 웨이브'],
  ['fight', '마지막 굽이까지', '적이 타워의 사거리를 벗어나면 다음 타워를 클릭하세요. 등불을 옮겨 남은 적을 끝까지 쫓아갑니다.', '마지막 웨이브에서 등불을 옮기며 싸우는 모습']
];
const viewer = $('#media');
const video = $('video');
const large = $('.large');
let current = 0;
function select(index) {
  current = (index + slides.length) % slides.length;
  const [file, title, caption, alt] = slides[current];
  const image = $('.screen img');
  image.src = 'assets/'+file+'.webp';
  image.alt = alt;
  $('#scene-title').textContent = title;
  $('#scene-text').textContent = caption;
  $('#number').textContent = String(current+1).padStart(2,'0');
  $$('.dots button').forEach((dot,i) => dot.setAttribute('aria-pressed',String(i===current)));
  if (viewer.open && video.hidden) {
    large.src = image.src;
    large.alt = alt;
    $('#media-title').textContent = (current+1)+' / 5　'+title;
  }
}
slides.forEach((slide,i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label',slide[1]);
  dot.addEventListener('click', () => select(i));
  $('.dots').append(dot);
});
select(0);
$$('.prev,.next').forEach(button => button.addEventListener('click', () =>
  select(current+(button.classList.contains('next') ? 1 : -1))));
function showMedia(movie) {
  video.hidden = !movie;
  large.hidden = movie;
  $('.viewer-arrows').hidden = movie;
  viewer.showModal();
  if (movie) {
    $('#media-title').textContent = '반딧불 협곡 · 실제 플레이 영상';
    video.play().catch(() => { /* 브라우저가 재생을 보류하면 기본 재생 버튼을 사용한다. */ });
  } else select(current);
}
$('.watch').addEventListener('click', () => showMedia(true));
$('.screen').addEventListener('click', () => showMedia(false));
function closeMedia() {
  video.pause();
  if (video.readyState) video.currentTime = 0;
  viewer.close();
}
$('.close').addEventListener('click', closeMedia);
viewer.addEventListener('click',event => { if (event.target === viewer) closeMedia(); });
viewer.addEventListener('cancel',event => { event.preventDefault(); closeMedia(); });
document.addEventListener('keydown',event => {
  if (viewer.open ? !video.hidden : !event.target.closest('.gallery')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    select(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
for (const target of [large,$('.screen')]) {
  let start;
  target.addEventListener('touchstart',event => { start = event.touches[0]; },{passive:true});
  target.addEventListener('touchend',event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45,Math.abs(dy)*1.5)) select(current + (dx < 0 ? 1 : -1));
    start = null;
  },{passive:true});
}

// 다운로드는 항상 최신 배포본으로 연결된다. 릴리스 정보는 공개 API가 응답하면 갱신한다.
async function latest() {
  const url = 'https://api.github.com/repos/oct28-yjkim/firefly-pass-releases/releases/latest';
  try {
    const response = await fetch(url, {credentials:'omit',referrerPolicy:'no-referrer'});
    if (!response.ok) return;
    const release = await response.json();
    const zip = release.assets.find(file => file.name === 'FireflyPass-Windows.zip');
    if (!zip || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) return;
    $('#version').textContent = release.tag_name;
    $('#size').textContent = (zip.size/1000000).toFixed(1)+' MB';
  } catch { /* 현재 확인된 배포 정보는 HTML에도 남겨 둔다. */ }
}
latest();

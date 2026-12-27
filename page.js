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

const lessons = $$('.choices button');
const abilityImage = $('#ability-image');
function demonstrate(button) {
  lessons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
  abilityImage.src = 'assets/'+button.dataset.scene+'.webp?v=0220';
  abilityImage.alt = button.dataset.alt;
}
lessons.forEach(button => button.addEventListener('click', () => demonstrate(button)));

const towers = $$('.tower');
function illuminate(active) {
  for (const tower of towers) {
    const lit = tower === active;
    tower.setAttribute('aria-pressed', String(lit));
    const speed = (lit ? 1.7 : 1) / Number(tower.dataset.time);
    tower.querySelector('.rate').textContent = speed.toFixed(2)+'회';
    tower.querySelector('.lamp-action').textContent = lit ? '반딧불 머무는 중' : '반딧불 옮기기';
  }
  $('#lamp-event').textContent = active.querySelector('.tower-body > b').textContent+'에 반딧불이 머뭅니다. 초당 '+active.querySelector('.rate').textContent+' 공격합니다.';
}
towers.forEach(tower => tower.addEventListener('click', () => illuminate(tower)));

const slides = [
  ['blessing','네 장 중 한 장','1~9웨이브를 막으면 축복 세 장과 전술 한 장이 나옵니다. 속사 진형을 고르면 다음 웨이브에만 공격 속도가 32% 오르고 사거리가 25 줄어듭니다.','공격, 방어, 행운 축복과 다음 웨이브에만 적용되는 속사 진형 전술'],
  ['lightning','솟대 끝에서 번지는 번개','반딧가루 12개를 모아 공방에서 솟대탑을 해금하세요. 불꽃이 가장 가까운 적에게 이어지니 무리가 몰려올 때 강합니다.','솟대탑에서 먹구름 세 마리로 이어지는 번개'],
  ['placement','첫 포탑을 놓을 자리','시작 금화 200으로 연노탑과 화포탑을 지으세요. 협곡 첫 웨이브를 모두 막으면 서리탑을 살 수 있는 90금화가 모입니다.','굽이 안쪽의 연노탑과 사거리 표시'],
  ['impact','발사와 명중의 순간','화포가 포신을 뒤로 밀며 불을 뿜습니다. 포탄이 터지면 폭발 중심에서 멀어지는 방향으로 적이 휘청입니다.','화포가 터져 여러 적이 동시에 맞은 장면'],
  ['challenge','산신의 내기','5웨이브를 마치면 산신이 내기를 제안합니다. 다음 웨이브의 적 체력이 50% 늘어나는 대신 한 마리도 흘리지 않으면 반딧가루 6개를 더 받습니다.','6웨이브 시작 전 선택할 수 있는 산신의 내기'],
  ['king','도깨비왕의 마지막 습격','첫 세 전장의 10웨이브에 나타나는 도깨비왕은 체력이 절반이 되면 45% 빨라집니다. 포탑의 조준을 강한 적으로 바꾸고 반딧불을 옮겨 집중 공격하세요.','체력이 절반이 되어 격노한 도깨비왕'],
  ['relics','다음 판에 가져갈 유물','보스에게 강한 범의 발톱, 사원을 보호하는 해태상, 금화를 더 주는 복주머니. 유물과 보물 중 한 개만 장착할 수 있어요. 교체는 무료입니다.','세 가지 유물 중 복주머니를 장착한 화면'],
  ['forge','포탑 공방','방어에 성공하면 반딧가루가 쌓입니다. 주력 포탑을 여섯 단계까지 영구 강화하거나 연쇄 번개를 쓰는 솟대탑을 구매하세요.','포탑 여섯 종류의 강화 단계와 구매 비용']
];
$('#total').textContent = String(slides.length).padStart(2,'0');
const viewer = $('#media');
const video = $('video');
const cuePlayer = $('#cue-player');
const cueButtons = $$('.cue-bank button');
function markCue(current) {
  for (const button of cueButtons) button.setAttribute('aria-pressed',String(button===current));
}
for (const button of cueButtons) {
  button.addEventListener('click', async () => {
    $('#cue-error').hidden = true;
    if (button.getAttribute('aria-pressed') === 'true') {
      cuePlayer.pause();
      markCue(null);
      return;
    }
    markCue(button);
    cuePlayer.src = 'assets/cue-' + button.dataset.cue + '.wav?v=0240';
    try {
      await cuePlayer.play();
    } catch (error) {
      if (error.name !== 'AbortError') {
        markCue(null);
        $('#cue-error').hidden = false;
      }
    }
  });
}
cuePlayer.addEventListener('pause', () => { if (cuePlayer.paused) markCue(null); });
const tracks = [...$$('#music audio'), cuePlayer, video];
for (const media of tracks) {
  media.addEventListener('play', () => {
    if (!media.paused) for (const other of tracks) if (other !== media) other.pause();
  });
}
const large = $('.large');
let current = 0;
function select(index) {
  current = (index + slides.length) % slides.length;
  const [file, title, caption, alt] = slides[current];
  const image = $('.screen img');
  image.src = 'assets/'+file+'.webp?v=0220';
  image.alt = alt;
  $('#scene-title').textContent = title;
  $('#scene-text').textContent = caption;
  $('#number').textContent = String(current+1).padStart(2,'0');
  $$('.dots button').forEach((dot,i) => dot.setAttribute('aria-pressed',String(i===current)));
  if (viewer.open && video.hidden) {
    large.src = image.src;
    large.alt = alt;
    $('#media-title').textContent = (current+1)+' / '+slides.length+'　'+title;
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
  stepImage((button.classList.contains('next') ? 1 : -1))));
const regions = [...$$('.region'),...$$('.foe'),...$$('.relic-view'),...$$('.panorama'),...$$('.tower-look')];
for (const group of $$('.chapter-tabs,.unit-switch')) {
  const tabs = [...group.querySelectorAll('button')];
  tabs.forEach(tab=>tab.addEventListener('click',()=>{
    tabs.forEach(item=>{
      item.setAttribute('aria-pressed', String(item===tab));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item!==tab;
    });
  }));
}
const landscapes = $$('.region img').map(img => ({img, route: img.src, description: img.alt}));
const views = $$('.route-mode button');
views.forEach(control => control.addEventListener('click', () => {
  const combat = control.dataset.view === 'battle';
  for (const {img, route, description} of landscapes) {
    img.src = combat ? img.dataset.battle : route;
    img.alt = combat ? img.dataset.combatAlt : description;
  }
  views.forEach(item => item.setAttribute('aria-pressed', String(item === control)));
}));
let regionIndex = null;
function viewRegion(index) {
  regionIndex = (index+regions.length+1) % (regions.length+1);
  const card = regions[regionIndex];
  const name = card ? card.querySelector('b').textContent : '스테이지 선택';
  const image = card?.querySelector('img');
  large.src = image?.src ?? 'assets/stages.webp?v=0220';
  large.alt = card?.dataset.name ? name+' 적 도감. '+card.nextElementSibling.textContent : image?.alt ?? '전장 여섯 곳의 미리보기와 난이도, 최고 방어 기록을 보여 주는 스테이지 선택 화면';
  $('#media-title').textContent = name;
  video.hidden = true;
  large.hidden = false;
  $('.viewer-arrows').hidden = false;
  if (!viewer.open) viewer.showModal();
}
regions.forEach((item,i) => item.addEventListener('click',()=>viewRegion(i)));
$('.picker-demo').addEventListener('click',()=>viewRegion(regions.length));
function stepImage(delta) {
  if (viewer.open && regionIndex !== null) viewRegion(regionIndex+delta);
  else select(current+delta);
}
function showMedia(movie) {
  regionIndex = null;
  video.hidden = !movie;
  large.hidden = movie;
  $('.viewer-arrows').hidden = movie;
  viewer.showModal();
  if (movie) {
    $('#media-title').textContent = '반딧불 협곡 v0.24.0 · 전투와 성장 / Combat and upgrades';
    video.play().catch(() => { /* 브라우저가 재생을 보류하면 기본 재생 버튼을 사용한다. */ });
  } else select(current);
}
$('.watch').addEventListener('click', () => showMedia(true));
$('.screen').addEventListener('click', () => showMedia(false));
function closeMedia() {
  video.pause();
  if (video.readyState) video.currentTime = 0;
  regionIndex = null;
  viewer.close();
}
$('.close').addEventListener('click', closeMedia);
viewer.addEventListener('click',event => { if (event.target === viewer) closeMedia(); });
viewer.addEventListener('cancel',event => { event.preventDefault(); closeMedia(); });
document.addEventListener('keydown',event => {
  if (viewer.open ? !video.hidden : !event.target.closest('.gallery')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepImage((event.key === 'ArrowRight' ? 1 : -1));
  }
});
for (const target of [large,$('.screen')]) {
  let start;
  target.addEventListener('touchstart',event => { start = event.touches[0]; },{passive:true});
  target.addEventListener('touchend',event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(45,Math.abs(dy)*1.5)) stepImage((dx < 0 ? 1 : -1));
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

const fusionRecipes = {
  "0-0": ["쌍룡연노","두 연노의 공격 속도 +12%","Twin Dragons","Both crossbows fire 12% faster."],
  "0-1": ["불꽃쇠뇌","체력이 가득 찬 적에게 직접 피해 +45%","Firebolt","Deal 45% more direct damage to enemies at full health."],
  "0-2": ["빙결시","둔화된 적에게 직접 피해 +25%","Frost Arrow","Deal 25% more direct damage to slowed enemies."],
  "0-3": ["우레시","각 무기의 네 번째 사격마다 피해 +50%","Thunder Arrow","Every fourth shot from each weapon deals 50% more damage."],
  "0-4": ["가시연노","중독된 적에게 직접 피해 +25%","Thorn Bow","Deal 25% more direct damage to poisoned enemies."],
  "0-5": ["달빛추적자","표식이 있는 적에게 직접 피해 +30%","Moon Seeker","Deal 30% more direct damage to marked enemies."],
  "1-1": ["쌍화포","두 화포의 폭발 반경 +20%","Twin Cannons","Both cannons gain 20% more blast radius."],
  "1-2": ["눈보라포","포탄 폭발에 맞은 적을 0.7초간 둔화","Blizzard Cannon","Cannon blasts slow enemies for 0.7 seconds."],
  "1-3": ["뇌화포","번개 전이 거리 +45, 포탄 폭발 반경 +12%","Storm Cannon","Add 45 to lightning jump range and 12% to blast radius."],
  "1-4": ["독무포","폭발 시 포탄 피해의 15%로 매초 중독 3회","Miasma Cannon","Blasts poison enemies for 15% of shell damage each second for three seconds."],
  "1-5": ["월화포","포탄 폭발에 맞은 적에게 1.5초간 표식","Moonflare","Cannon blasts mark enemies for 1.5 seconds."],
  "2-2": ["한겨울","두 서리탑의 일반 둔화 시간 +0.6초","Midwinter","Both frost towers extend their normal slow by 0.6 seconds."],
  "2-3": ["우박벼락","번개에 맞은 모든 적을 0.8초간 둔화","Hailstorm","Lightning slows each enemy it hits for 0.8 seconds."],
  "2-4": ["서리가시","독초 명중 시 1초간 둔화","Frost Thorn","Poison projectiles slow the target for one second."],
  "2-5": ["설월","서리 공격에 맞은 적에게 1.5초간 표식","Snow Moon","Frost attacks mark enemies for 1.5 seconds."],
  "3-3": ["쌍뇌신","두 솟대의 번개가 각각 한 번 더 전이","Twin Thunder","Each chain of lightning jumps once more."],
  "3-4": ["독벼락","번개 피해의 12%로 매초 중독 3회","Venom Bolt","Lightning poisons each target for 12% of hit damage per second for three seconds."],
  "3-5": ["달벼락","번개가 닿은 적마다 1.5초간 표식","Moon Bolt","Lightning marks each target for 1.5 seconds."],
  "4-4": ["만독초","두 독초의 중독 피해 횟수 +1","Nightshade","Both poison towers inflict one extra tick of poison damage."],
  "4-5": ["월하독","표식이 있는 적에게 중독 피해 +35%","Eclipse","This tower’s poison deals 35% more damage to marked enemies."],
  "5-5": ["쌍월","두 월광탑의 보스 직접 피해 +25%","Twin Moons","Both moon towers deal 25% more direct damage to bosses."]
};
function updateFusion() {
  const pair = [$('#fusion-main').value, $('#fusion-other').value].sort().join('-');
  const [name, effect, title, description] = fusionRecipes[pair];
  $('#fusion-name').textContent = name;
  $('#fusion-description').textContent = effect;
  $('#fusion-en').textContent = title;
  $('#fusion-english').textContent = description;
}
for (const select of $$('.fusion-inputs select')) select.addEventListener('change',updateFusion);
updateFusion();

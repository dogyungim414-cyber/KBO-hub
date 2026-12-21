/* KBO HUB 공통 스크립트: 데이터 로드, 헤더/푸터, 화면 조각 함수 */
const TC={"KT":["#1a1a1a","#EB1C24"],"삼성":["#074CA1","#9FB5D6"],"KIA":["#EA0029","#1a1a1a"],"LG":["#C30452","#1a1a1a"],"두산":["#131230","#E60012"],"SSG":["#CE0E2D","#F2B705"],"롯데":["#041E42","#D00F31"],"NC":["#315288","#AF917B"],"한화":["#E8590C","#1a1a1a"],"키움":["#570514","#C69B5B"]};
const NAV=[["index.html","홈"],["schedule.html","일정"],["results.html","결과"],["standings.html","팀 순위"],["postseason.html","포스트시즌"],["teams.html","팀"],["leaders.html","선수 순위"],["players.html","선수"]];
const $=id=>document.getElementById(id);
function themeNow(){return document.documentElement.dataset.theme==="dark"?"dark":"light"}
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem("kbo-theme",t)}catch(e){}const b=$("themeBtn");if(b)b.textContent=t==="dark"?"☀️":"🌙";b.title=t==="dark"?"라이트 모드로 전환":"다크 모드로 전환";b.setAttribute("aria-label",b.title)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const q=k=>new URLSearchParams(location.search).get(k);
let D,TEAMS;
function sty(t){const c=TC[t];return c?`style="--c1:${c[0]};--c2:${c[1]}"`:""}
const LOGO={"롯데":"lotte","LG":"lg","한화":"hanwha","키움":"kiwoom","NC":"nc","SSG":"ssg","KIA":"kia","삼성":"samsung","두산":"doosan","KT":"kt"};
function bd(t){const tx=t==="키움"?"키":t.length>2?t[0]:t;
 if(!LOGO[t])return `<span class="bd" ${sty(t)}>${tx}</span>`;
 const S="display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin-right:6px;width:28px;height:28px;min-width:28px;background:#fff;border-radius:7px;overflow:hidden;border:1px solid rgba(128,128,128,.35);padding:1px;box-sizing:border-box";
 return `<span class="bd bdl" ${sty(t)} style="${S}"><img src="t-${LOGO[t]}.jpg" alt="${t}" loading="lazy" style="width:100%;height:100%;max-width:100%;object-fit:contain;display:block" onerror="this.parentNode.textContent='${tx}'"></span>`}
function tl(t){return TEAMS.includes(t)?`<a class="clk" href="team.html?t=${encodeURIComponent(t)}">${bd(t)}${t}</a>`:esc(t)}
function pl(n,t){return `<a class="clk" href="player.html?n=${encodeURIComponent(n)}&t=${encodeURIComponent(t)}">${esc(n)}</a>`}
function gameRow(g){return `<div class="game"><div class="t ${g.as>g.hs?'win':''}">${tl(g.away)}</div><div class="m"><span class="score">${g.as} : ${g.hs}</span><br>${g.date} · ${g.place}</div><div class="t r ${g.hs>g.as?'win':''}">${tl(g.home)}</div></div>`}
function schRow(g){return `<div class="game"><div class="t">${tl(g.away)}</div><div class="m"><b>${g.stage}</b>${g.note?' · '+esc(g.note):''}<br>${g.date} ${g.time} · ${g.place}</div><div class="t r">${tl(g.home)}</div></div>`}
function table(h,rows,left=[0]){return `<div class="wrap"><table><thead><tr>${h.map((x,i)=>`<th class="${left.includes(i)?'l':''}">${x}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`}
function stRow(r,i){return `<tr ${sty(r[0])}${favT()===r[0]?' class="fav"':""}><td style="border-left:4px solid var(--c1)">${i+1}</td><td class="l"><b>${tl(r[0])}</b>${favT()===r[0]?" ⭐":""}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td><td>${r[8]}</td></tr>`}
function favT(){try{return localStorage.getItem("kbo-fav")||""}catch(e){return ""}}
function setFav(t){try{t?localStorage.setItem("kbo-fav",t):localStorage.removeItem("kbo-fav")}catch(e){}}
function favBox(){const f=favT();const opts=TEAMS.map(t=>`<option value="${esc(t)}"${t===f?" selected":""}>${esc(t)}</option>`).join("");
 const pick=`<select id="favSel" style="padding:8px 10px;border-radius:8px;font-size:15px"><option value="">응원팀 선택</option>${opts}</select>`;
 if(!f||!TEAMS.includes(f))return `<section><h2>⭐ 내 응원팀</h2><div class="card"><p>응원하는 팀을 고르면 이 자리에 그 팀의 순위와 경기가 먼저 보여요.</p>${pick}</div></section>`;
 const i=D.standings.findIndex(r=>r[0]===f),r=D.standings[i];
 const mine=g=>g.home===f||g.away===f;
 const rc=D.results.filter(mine).slice(0,3),up=D.schedule.filter(mine).slice(0,3);
 return `<section ${sty(f)}><h2>⭐ 내 응원팀</h2><div class="card" style="border-left:5px solid var(--c1)"><h3 style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${bd(f)}${esc(f)} <small style="font-weight:400">${i+1}위 · ${r[3]}승 ${r[4]}패 ${r[5]}무 · 승률 ${r[6]}</small></h3>
 <p><a class="clk" href="team.html?t=${encodeURIComponent(f)}">팀 상세 페이지 →</a> &nbsp; ${pick}</p></div>
 <div class="two" style="margin-top:12px"><div><h3>다음 경기</h3>${up.length?up.map(schRow).join(""):'<p class="empty">예정된 경기가 없습니다.</p>'}</div><div><h3>최근 결과</h3>${rc.length?rc.map(gameRow).join(""):'<p class="empty">최근 경기가 없습니다.</p>'}</div></div></section>`}
function favBind(){const s=$("favSel");if(s)s.onchange=()=>{setFav(s.value);location.reload()}}
const ST_H=["순위","팀","경기","승","패","무","승률","게임차","최근10경기","연속"];
/* 선수 목록: 기록 TOP5에 오른 선수 */
function players(){const m={};Object.entries(D.leaders).forEach(([k,o])=>o.v.forEach((r,i)=>{const key=r[0]+"|"+r[1];(m[key]=m[key]||{n:r[0],t:r[1],g:o.g,recs:[]}).recs.push({k,u:o.u,rank:i+1,val:r[2]})}));return Object.values(m).sort((a,b)=>b.recs.length-a.recs.length)}
function head(active){
  $("hd").innerHTML=`<nav><div class="logo"><a href="index.html"><img src="logo-sm.png" alt="한국 프로야구 한눈에" class="logo-img"><span class="logo-tx">KBO<span>●</span>HUB</span></a></div><ul>${NAV.map(([h,n])=>`<li><a href="${h}" class="${h===active?'on':''}">${n}</a></li>`).join("")}</ul><button class="theme" id="themeBtn" type="button"></button></nav>`;
  $("themeBtn").onclick=()=>setTheme(themeNow()==="dark"?"light":"dark");setTheme(themeNow());
  $("ft").innerHTML=`마지막 갱신: ${esc(D.updated||'-')}<br>KBO HUB · 팬이 만든 비공식 정보 사이트 · 기록 출처 <a href="https://www.koreabaseball.com" target="_blank" rel="noopener">KBO</a>`;
}
function pageHead(title,sub,crumb){return `<div class="pagehead"><div>${crumb?`<div class="crumb">${crumb}</div>`:""}<h1>${title}</h1>${sub?`<p>${sub}</p>`:""}</div></div>`}
async function init(active,render){
  try{D=await (await fetch("data.json?t="+Date.now())).json()}
  catch(e){document.body.innerHTML='<p style="padding:24px">data.json을 불러오지 못했습니다. 파일로 직접 열었다면 <code>python -m http.server</code>로 실행하거나 GitHub Pages에 올려서 확인하세요.</p>';return}
  TEAMS=D.standings.map(r=>r[0]);head(active);render();
}

if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

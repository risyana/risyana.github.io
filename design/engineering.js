const page=location.search.slice(1)||'home'
const pages={home:'Home',experience:'Experience',skills:'Skills',portfolio:'Portfolio'}
const path=k=>'engineering.html'+(k==='home'?'':'?'+k)
links.innerHTML=Object.entries(pages).map(([k,v])=>'<a '+(k===page?'aria-current="page"':'')+' href="'+path(k)+'">'+v+'</a>').join('')+'<a href="#contact">Contact</a>'
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'))
links.onclick=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded',false)}
function paint(){
const light=document.documentElement.classList.contains('light')
theme.title='Switch to '+(light?'dark':'light')+' mode'
theme.setAttribute('aria-label',theme.title)
theme.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+(light?'<path d="M21 13A9 9 0 0 1 11 3A9 9 0 1 0 21 13Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')+'</svg>'
}
theme.onclick=()=>{localStorage.ekaTheme=document.documentElement.classList.toggle('light')?'light':'dark';paint()}
paint()
const hero=`<div class=hero><div><small><span class=dot></span>Currently at Mekari</small><h1>Eka Risyana<em>.</em></h1><h2>Frontend Developer</h2><p>I build responsive interfaces with Vue.js. For the past six years and counting, I’ve worked across startups and enterprise teams.</p><div class=actions><a class="btn primary" href="#projects">View projects ↓</a><a class=btn href="https://github.com/risyana">GitHub ↗</a><a class=btn href="#contact">Contact</a></div></div>
<div class=art><svg viewBox="0 0 480 420" aria-hidden="true"><defs>
<pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" opacity=".22"/></pattern>
<linearGradient id="face" x2="1" y2="1"><stop stop-color="#448e83"/><stop offset="1" stop-color="#142736"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#25495b"/><stop offset=".5" stop-color="#4baf92"/><stop offset=".51" stop-color="#1c5148"/><stop offset="1" stop-color="#152739"/></linearGradient>
<g id="layer" stroke="#8af1c0" stroke-linejoin="round"><path fill="url(#edge)" d="M80 145v16q0 5 9 10l140 77q11 6 22 0l140-77q9-5 9-10v-16Z"/><path fill="url(#face)" d="M90 136 228 60q12-6 24 0l138 76q20 9 0 18l-138 76q-12 6-24 0L90 154q-20-9 0-18Z"/><path fill="none" d="m340 190 26-14" stroke-width="3"/></g></defs>
<rect width="480" height="420" fill="url(#dots)"/>
<g fill="none" stroke="currentColor" stroke-dasharray="4 6" opacity=".55"><path d="M12 250 455 7M28 8l440 242M240 14v383M25 205l375 206M455 205 80 411"/></g>
<use href="#layer" y="126" opacity=".58"/><use href="#layer" y="63" opacity=".85"/><use href="#layer"/>
<path d="m122 145 118-65 118 65-118 65Z" stroke="#98fdd0" opacity=".3" fill="none"/>
<path d="m209 126-35 19 35 19m62-38 35 19-35 19m-14-48-34 58" fill="none" stroke="#bcffda" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
<g fill="currentColor"><circle cx="50" cy="229" r="4"/><circle cx="428" cy="228" r="4"/><circle cx="240" cy="25" r="4"/></g></svg></div></div>`
const about=`<section id=about class=split><div><small>01 / About</small><h2>From ERP<br>to frontend<em>.</em></h2></div><div><p>I started out as an ERP consultant at Fujitsu Indonesia. In 2019, I moved into frontend development at Metranet, working on Vutura and ChatAja.</p><p>Today I work on Talenta at Mekari. I collaborate with designers and product teams to turn ideas into interfaces that are easy to use and maintain.</p><p>I also use coding agents in my daily work. Before I ask an agent to change code, I share the relevant context and work through a plan.</p></div></section>`
const jobs=[['2022 — Present','Mekari','Frontend Developer','I work on Talenta with the frontend, product and design teams.'],['2019 — 2021','Metranet','Frontend Developer','I worked on Vutura and ChatAja at Metranet by Telkom Indonesia.'],['2013 — 2019','Fujitsu Indonesia','ERP Consultant','I spent six years in ERP consulting before moving into frontend development.']]
const work=jobs.map(([date,name,role,text])=>`<details ${page==='experience'?'open':''}><summary><span>${date}</span><b>${name}</b><i>${role}</i></summary><p>${text}</p></details>`).join('')
const tags=a=>a.map(x=>'<span class=tag>'+x+'</span>').join('')
const skills=[['Frontend','Vue.js,Nuxt,Vuex,Vuetify,React,JavaScript,HTML,CSS,Sass'],['Data & backend','Node.js,Express,Firebase,SQL,MySQL,Oracle,SQLite,REST APIs'],['Tools & testing','Git,SVN,Jest,Docker,Jira,Trello'],['Visualization','D3.js,Highcharts,Responsive web design'],['Collaboration','Communication,Teamwork,Leadership'],['Work habits','Problem solving,Time management,Adaptability']]
const compact=page==='home'
const tools=['Claude Code','GitHub Copilot','Codex']
const workflows=['Planning mode','Context engineering','Custom instructions','Reusable skills','MCP integrations','Multi-agent orchestration','Code review','Debugging','Refactoring','Test generation']
const spark=`<svg aria-hidden="true" width="29" height="29" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M13 5Q14 16 24 17Q14 18 13 29Q12 18 2 17Q12 16 13 5ZM25 2Q25 8 31 8Q25 8 25 14Q25 8 19 8Q25 8 25 2Z"/></svg>`
const aiCard=`<article class="card ai" id="ai">
<div class="row"><small>/ 04</small>${spark}</div>
<h3>AI-Assisted ${compact?'':'&amp; Agentic '}Development</h3>
${compact?`<div>${tags(tools)}</div><a href="engineering.html?skills#ai">See how I work →</a>`:
`<p>Claude Code is my primary coding agent. I use it to explore a codebase, plan changes and draft tests. I review the diffs and decide which changes to keep.</p>
<div class="ai-details"><div><small>Tools</small>
<ul>${tools.map((tool,i)=>'<li>'+tool+['<span>Primary</span>','','<span>Exploring</span>'][i]+'</li>').join('')}</ul></div>
<div><small>Development workflows</small><div>${tags(workflows)}</div></div></div>`}
</article>`
const skillCards=skills.map(([title,list],i)=>`<div class=card><small>/ 0${i<3?i+1:i+2}</small><h3>${title}</h3><div>${tags(list.split(','))}</div></div>`)
const stack=`<div class="grid skill-grid ${compact?'compact':''}">${skillCards.slice(0,3).join('')}${aiCard}${compact?'':skillCards.slice(3).join('')}</div>`
function cover(i){
let shape=['0100101010010010110101001011001100101011001010010'.split('').map((n,j)=>n==='1'?'<rect x="'+(34+j%7*16)+'" y="'+(5+Math.floor(j/7)*16)+'" width="13" height="13" rx="3" fill="currentColor"/>':'').join(''),'<rect x="8" y="10" width="164" height="100" rx="7"/><path d="M8 30h164M88 30v80M22 49h48M22 61h32M22 73h41M104 77h51M104 88h30"/><text x="103" y="65" fill="currentColor" stroke="none" font-size="24">Aa</text>','<circle cx="90" cy="60" r="52" opacity=".25"/><circle cx="90" cy="60" r="52" stroke-width="5" stroke-dasharray="230 330" transform="rotate(-90 90 60)"/><text x="90" y="68" text-anchor="middle" font-size="25" stroke="none" fill="currentColor">25:00</text>'][i]
return `<div class="cover c${i}" aria-hidden="true"><svg viewBox="0 0 180 120" fill="none" stroke="currentColor" stroke-width="2">${shape}</svg></div>`
}
const featured=[projects[1],projects[4],projects.find(x=>x.name.includes('Pomodoro'))]
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const cards='<div class=grid>'+[...featured,...(page==='portfolio'?projects.filter(x=>!featured.includes(x)):[])].map((x,i)=>{
const source=x.github?.startsWith('https://github.com/')
const url=source?x.github:x.url
return `<article class=card>${i<3?cover(i):''}<h3>${clean(x.name)}</h3><p>${clean(['A cellular automaton built with React, based on John Conway’s rules.','Write Markdown and preview the formatted text side by side.','A focus timer for alternating work sessions and breaks.'][i]||x.desc)}</p><div>${tags(clean(x.tech).replace(/reactjs/ig,'React').replace(/jquery/ig,'jQuery').split(/, */))}</div>${/^https?:/.test(url)?'<a href="'+clean(url)+'">'+(source?'Source code':'Visit project')+' ↗</a>':''}</article>`}).join('')+'</div>'
const parts={experience:work,skills:stack,portfolio:cards}
function block(key,num,title,id=key){return `<section id="${id}"><div class=row><div><small>0${num} / ${pages[key]}</small><h2>${title}<em>.</em></h2></div><a href="${path(key)}">${key==="portfolio"?"All projects":key==="experience"?"Full experience":"All skills"} ↗</a></div>${parts[key]}</section>`}
const contact=`<section class=contact id=contact><small>Contact</small><h2>Let’s talk<em>.</em></h2><a class="btn primary" href="mailto:risyana@gmail.com">risyana@gmail.com ↗</a></section>`
content.innerHTML=(Object.hasOwn(parts,page)?`<div class=intro><small><a href="engineering.html">← Home</a> / ${pages[page]}</small><h1>${{experience:'Work experience',portfolio:'Project archive',skills:'Skills & tools'}[page]}<em>.</em></h1></div><section>${parts[page]}</section>`:hero+about+block('experience',2,'Work history')+block('portfolio',3,'Selected projects','projects')+block('skills',4,'Tech stack'))+contact

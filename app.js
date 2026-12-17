const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let selectedTemplate = 'software';
let org = null;
let exportFiles = {};
let selectedAgentId = 'chief';

function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function showStep(n){
  [1,2,3].forEach(i=>$('#step'+i).classList.toggle('hidden',i!==n));
  $$('.steps-nav button').forEach(b=>b.classList.toggle('active',Number(b.dataset.step)===n));
  window.scrollTo({top:0,behavior:'smooth'});
}
$$('.steps-nav button').forEach(b=>b.onclick=()=>showStep(Number(b.dataset.step)));
$$('[data-goto]').forEach(b=>b.onclick=()=>showStep(Number(b.dataset.goto)));

$('#templates').innerHTML = AgentFoundry.TEMPLATES.map(t=>`<button data-template="${t.id}" class="${t.id===selectedTemplate?'active':''}">${t.emoji} ${esc(t.name)}<small>${esc(t.mission)}</small></button>`).join('');
$$('#templates button').forEach(b=>b.onclick=()=>{
  selectedTemplate=b.dataset.template;
  $$('#templates button').forEach(x=>x.classList.toggle('active',x===b));
  const t=AgentFoundry.TEMPLATES.find(x=>x.id===selectedTemplate);
  $('#mission').value=t.mission; $('#expertise').value=t.expertise;
  $('#name').value=t.name.replace(/ team| agency| lab| company| academy| unit| studio| centre| crew/i,'')+' Crew';
});

function currentInput(){return {name:$('#name').value,mission:$('#mission').value,expertise:$('#expertise').value,size:$('#size').value,autonomy:$('#autonomy').value,language:$('#language').value,template:selectedTemplate};}
function generate(){
  org=AgentFoundry.generateOrganization(currentInput());
  exportFiles=AgentFoundry.buildExportFiles(org);
  selectedAgentId='chief';
  renderOrg(); renderSkills(''); renderApis(''); renderFiles('');
  $('#researchQuery').value=org.mission;
  showStep(2);
}
$('#generate').onclick=generate;

function agentById(id){return org.agents.find(a=>a.id===id);}
function agentNode(agent){
  const children=org.agents.filter(a=>a.managerId===agent.id);
  return `<div><div class="agent ${agent.id===selectedAgentId?'selected':''}" data-agent="${agent.id}"><b>${esc(agent.icon||'🤖')} ${esc(agent.title)}</b><small>${esc(agent.level)} · ${esc(agent.division)} · ${agent.skills.length} skills</small></div>${children.length?`<div class="children">${children.map(agentNode).join('')}</div>`:''}</div>`;
}
function renderOrg(){
  $('#stats').innerHTML=[
    [org.agents.length,'agents'],[org.divisions.length,'divisions'],[org.skills.length,'skills'],[Object.keys(exportFiles).length,'export files'],[AgentFoundry.API_CATALOG.length,'public APIs']
  ].map(([n,l])=>`<div class="stat"><b>${n}</b>${l}</div>`).join('');
  $('#orgchart').innerHTML=agentNode(agentById('chief'));
  $$('#orgchart .agent').forEach(el=>el.onclick=()=>{selectedAgentId=el.dataset.agent;renderOrg();renderEditor();});
  renderEditor();
}
function renderEditor(){
  const a=agentById(selectedAgentId); if(!a)return;
  $('#editor').classList.remove('muted');
  $('#editor').innerHTML=`
    <label>Title <input id="editTitle" value="${esc(a.title)}"></label>
    <label>Mission <textarea id="editMission" rows="3">${esc(a.mission)}</textarea></label>
    <label>Expertise <textarea id="editExpertise" rows="2">${esc(a.expertise)}</textarea></label>
    <label>Skills (comma separated) <textarea id="editSkills" rows="2">${esc(a.skills.join(', '))}</textarea></label>
    <p class="muted">Manager: ${esc(a.managerId||'Human')} · Tools: ${esc(a.tools.join(', '))}<br>Permissions: ${esc(a.permissions.join(', '))}</p>
    <button id="saveAgent" class="primary">Save agent</button>
    ${a.level==='manager'?'<button id="addSpecialist">+ Add specialist</button>':''}
    ${a.level==='specialist'?'<button id="removeAgent">Remove specialist</button>':''}`;
  $('#saveAgent').onclick=()=>{
    a.title=$('#editTitle').value.trim()||a.title;
    a.name=a.title; a.mission=$('#editMission').value; a.expertise=$('#editExpertise').value;
    a.skills=$('#editSkills').value.split(',').map(s=>s.trim()).filter(Boolean);
    refreshSkills(); exportFiles=AgentFoundry.buildExportFiles(org); renderOrg(); renderSkills($('#skillSearch').value); renderFiles($('#fileSearch').value);
  };
  const add=$('#addSpecialist');
  if(add)add.onclick=()=>{
    const n=org.agents.filter(x=>x.managerId===a.id).length+1;
    const id=AgentFoundry.slug(a.division+'-specialist-'+Date.now());
    org.agents.push({id,name:'New Specialist '+n,title:'New Specialist '+n,level:'specialist',division:a.division,managerId:a.id,icon:'🤖',mission:'Help with: '+org.mission,expertise:'research, execution, verification',skills:['research','execution','clear reporting'],workflow:['Read brief','Research','Produce small result','Test/cite','Report'],tools:['documents','public research'],permissions:['read provided files','search public sources','draft outputs'],never:org.safety.never,inputs:['brief'],outputs:['result','evidence'],evals:['Accurate?','Useful?','Safe?'],escalation:'Escalate to manager when blocked.',modelTier:'balanced free model'});
    const div=org.divisions.find(d=>d.id===a.division); if(div)div.specialistIds.push(id);
    selectedAgentId=id; refreshSkills(); exportFiles=AgentFoundry.buildExportFiles(org); renderOrg(); renderFiles('');
  };
  const remove=$('#removeAgent');
  if(remove)remove.onclick=()=>{
    org.agents=org.agents.filter(x=>x.id!==a.id);
    org.divisions.forEach(d=>d.specialistIds=d.specialistIds.filter(id=>id!==a.id));
    selectedAgentId=a.managerId||'chief'; refreshSkills(); exportFiles=AgentFoundry.buildExportFiles(org); renderOrg(); renderFiles('');
  };
}
function refreshSkills(){
  const names=[...new Set(org.agents.flatMap(a=>a.skills))].sort();
  org.skills=names.map(name=>({id:AgentFoundry.slug(name),name,owners:org.agents.filter(a=>a.skills.includes(name)).map(a=>a.id),workflow:['Understand the goal','Gather evidence','Apply the skill in small steps','Check against evals','Report with uncertainty'],evals:['Accuracy','Usefulness','Evidence','Safety','Clarity']}));
}
function renderSkills(q){
  const list=org.skills.filter(s=>s.name.toLowerCase().includes(q.toLowerCase()));
  $('#skills').innerHTML=list.map(s=>`<span class="chip" title="Owners: ${esc(s.owners.join(', '))}">${esc(s.name)}</span>`).join('')||'<span class="muted">No skill found.</span>';
}
$('#skillSearch').oninput=e=>renderSkills(e.target.value);
function renderApis(q){
  const list=AgentFoundry.API_CATALOG.filter(a=>JSON.stringify(a).toLowerCase().includes(q.toLowerCase()));
  $('#apis').innerHTML=list.map(a=>`<div class="api"><b>${esc(a.name)}</b> · ${esc(a.category)}<small>${esc(a.use)} · Auth: ${esc(a.auth)} · CORS: ${esc(a.cors)} · ${esc(a.licence)}</small><small>${esc(a.endpoint)}</small></div>`).join('');
}
$('#apiSearch').oninput=e=>renderApis(e.target.value);

$('#simulate').onclick=()=>{
  const msgs=AgentFoundry.simulateMission(org,$('#simTask').value||org.mission);
  $('#simulation').innerHTML=msgs.map(m=>`<div class="msg"><b>${esc(agentById(m.from)?.title||m.from)} → ${esc(agentById(m.to)?.title||m.to)}</b><br>${esc(m.text)}</div>`).join('');
};

async function fetchJson(url){const r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}
$('#researchBtn').onclick=async()=>{
  const q=$('#researchQuery').value.trim(); if(!q)return;
  $('#researchResults').innerHTML='<p class="muted">Searching public sources…</p>';
  const jobs=[
    ['Wikipedia',async()=>{const d=await fetchJson('https://en.wikipedia.org/w/api.php?action=opensearch&limit=5&namespace=0&format=json&origin=*&search='+encodeURIComponent(q));return d[1].map((t,i)=>({title:t,url:d[3][i],note:d[2][i]}));}],
    ['OpenAlex',async()=>{const d=await fetchJson('https://api.openalex.org/works?per-page=5&search='+encodeURIComponent(q));return d.results.map(w=>({title:w.display_name,url:w.doi||w.id,note:'Cited by '+(w.cited_by_count||0)+' · '+(w.publication_year||'')}));}],
    ['Crossref',async()=>{const d=await fetchJson('https://api.crossref.org/works?rows=5&query='+encodeURIComponent(q));return d.message.items.map(w=>({title:(w.title||['Untitled'])[0],url:w.URL,note:w.publisher||''}));}],
    ['Hacker News',async()=>{const d=await fetchJson('https://hn.algolia.com/api/v1/search?hitsPerPage=5&query='+encodeURIComponent(q));return d.hits.map(h=>({title:h.title||h.story_title,url:h.url||('https://news.ycombinator.com/item?id='+h.objectID),note:'Points '+(h.points||0)}));}],
    ['GitHub',async()=>{const d=await fetchJson('https://api.github.com/search/repositories?per_page=5&q='+encodeURIComponent(q));return d.items.map(r=>({title:r.full_name,url:r.html_url,note:(r.description||'')+' · ★ '+r.stargazers_count}));}],
  ];
  const settled=await Promise.allSettled(jobs.map(async([name,fn])=>[name,await fn()]));
  $('#researchResults').innerHTML=settled.map((s,i)=>{
    const name=jobs[i][0];
    if(s.status==='rejected')return `<div class="result"><b>${name}</b><small>Blocked/unavailable: ${esc(s.reason.message)}. No fake result substituted.</small></div>`;
    return `<div class="result"><b>${name}</b>${s.value[1].map(r=>`<small><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a> — ${esc(r.note)}</small>`).join('')||'<small>No result.</small>'}</div>`;
  }).join('');
};

function modeBadge(mode){return mode==='direct'?'🟢 Direct':mode==='guided'?'🟡 Guided':'⚪ Manual';}
function renderConnect(){
  const grid=$('#connectGrid'); if(!grid||!org)return;
  grid.innerHTML=AgentFoundry.PLATFORMS.map(p=>{
    const openUrl=p.id==='github'?AgentFoundry.githubNewRepoUrl(org):p.openUrl;
    const install=p.id==='cursor'?`<a class="btn primary" href="${esc(AgentFoundry.cursorMcpInstallLink())}">⚡ Install MCP in Cursor</a>`
      :p.id==='copilot'?`<a class="btn primary" href="${esc(AgentFoundry.vscodeMcpInstallLink())}">⚡ Install MCP in VS Code</a>`:'';
    return `<article class="connect-card">
      <h4>${esc(p.emoji)} ${esc(p.name)} <span class="badge ${esc(p.mode)}">${modeBadge(p.mode)}</span></h4>
      <p>${esc(p.summary)}</p>
      <div class="export-actions">
        ${install}
        <a class="btn" href="${esc(openUrl)}" target="_blank" rel="noopener">${p.id==='github'?'🐙 Open GitHub (prefilled)':'↗ Open platform'}</a>
        <button data-pack="${esc(p.id)}">⬇️ ${p.id==='github'?'Complete ZIP':'Pack ZIP'}</button>
        <button data-prompt="${esc(p.id)}">📋 Copy Chief prompt</button>
        <a class="btn" href="${esc(p.docsUrl)}" target="_blank" rel="noopener">Docs</a>
      </div>
      <details><summary>Steps + limit</summary>
        <ol>${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
        <p class="muted"><b>Files:</b> ${p.files.map(f=>`<code>${esc(f)}</code>`).join(' ')}<br><b>Limit:</b> ${esc(p.limit)}</p>
      </details>
    </article>`;
  }).join('');
  $$('#connectGrid [data-pack]').forEach(b=>b.onclick=()=>{
    const pack=AgentFoundry.platformPackFiles(org,b.dataset.pack,exportFiles);
    download(`${org.slug}-${b.dataset.pack}-pack.zip`,new Blob([AgentFoundry.zipStore(pack)],{type:'application/zip'}));
    $('#connectStatus').textContent=`Downloaded ${b.dataset.pack} pack (${Object.keys(pack).length} files). Unzip it into your project/repo, then follow the card steps.`;
  });
  $$('#connectGrid [data-prompt]').forEach(b=>b.onclick=async()=>{
    await navigator.clipboard.writeText(AgentFoundry.platformPrompt(org,b.dataset.prompt));
    $('#connectStatus').textContent=`Chief prompt for ${b.dataset.prompt} copied. Paste it into the platform — no password needed here.`;
  });
}
function renderFiles(q){
  renderConnect();
  const names=Object.keys(exportFiles).filter(n=>n.toLowerCase().includes(q.toLowerCase())).sort();
  $('#exportStats').textContent=`${Object.keys(exportFiles).length} files · ${org.agents.length} agents · ${org.skills.length} skills · GitHub / Claude Code / Cursor / Codex / Copilot / Gemini / Grok / OpenClaw / MCP`;
  $('#fileList').innerHTML=names.map(n=>`<div class="file" data-file="${esc(n)}">${esc(n)}</div>`).join('');
  $$('#fileList .file').forEach(el=>el.onclick=()=>{$('#preview').textContent=exportFiles[el.dataset.file];});
}
$('#fileSearch').oninput=e=>renderFiles(e.target.value);
function download(name,content,type='text/plain'){
  const blob=content instanceof Blob?content:new Blob([content],{type});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('#downloadZip').onclick=()=>download(org.slug+'-agent-organization.zip',new Blob([AgentFoundry.zipStore(exportFiles)],{type:'application/zip'}));
$('#downloadJson').onclick=()=>download('organization.json',exportFiles['organization.json'],'application/json');
$('#downloadAgents').onclick=()=>download('AGENTS.md',exportFiles['AGENTS.md']);
$('#copyChief').onclick=async()=>{
  await navigator.clipboard.writeText(AgentFoundry.chiefPrompt(org));
  $('#copyChief').textContent='Copied ✓'; setTimeout(()=>$('#copyChief').textContent='Copy Chief prompt',1500);
};

// --- v2: one sentence, examples, guided assistant ---
$('#examples').innerHTML=AgentFoundry.EXAMPLES.map(x=>`<button type="button">${esc(x)}</button>`).join('');
$$('#examples button').forEach(b=>b.onclick=()=>{$('#oneSentence').value=b.textContent;$('#quickGenerate').focus();});
function applyInferred(input){
  selectedTemplate=input.template; $('#name').value=input.name; $('#mission').value=input.mission; $('#expertise').value=input.expertise; $('#size').value=input.size; $('#autonomy').value=input.autonomy; $('#language').value=input.language;
  $$('#templates button').forEach(x=>x.classList.toggle('active',x.dataset.template===selectedTemplate));
}
$('#quickGenerate').onclick=()=>{
  const input=AgentFoundry.inferFromSentence($('#oneSentence').value);
  input.size=$('#guideSize').value||input.size;
  applyInferred(input); generate();
};
$('#oneSentence').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))$('#quickGenerate').click();});
$('#guideBuild').onclick=()=>{
  const base=$('#oneSentence').value.trim()||'Create an agent team';
  const who=$('#guideWho').value.trim(), result=$('#guideResult').value.trim();
  $('#oneSentence').value=base+(who?` for ${who}`:'')+(result?`, to get ${result}`:'');
};

// --- v2: AI connectors + skill generation ---
let pendingPacks=[];
function provider(){return AgentFoundry.AI_PROVIDERS.find(x=>x.id===$('#aiProvider').value)||AgentFoundry.AI_PROVIDERS[0];}
$('#aiProvider').innerHTML=AgentFoundry.AI_PROVIDERS.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('');
function syncProvider(){
  const pr=provider(); $('#aiEndpoint').value=pr.endpoint; $('#aiModel').value=pr.model;
  $('#aiProviderInfo').innerHTML=`<b>Free:</b> ${esc(pr.free)}<br><b>Setup:</b> ${esc(pr.setup)}<br><b>Data:</b> ${esc(pr.data)}`;
}
$('#aiProvider').onchange=syncProvider; syncProvider();

async function publicSources(query){
  const jobs=[
    async()=>{const d=await fetchJson('https://en.wikipedia.org/w/api.php?action=opensearch&limit=3&namespace=0&format=json&origin=*&search='+encodeURIComponent(query));return d[1].map((t,i)=>({title:t,url:d[3][i]}));},
    async()=>{const d=await fetchJson('https://api.openalex.org/works?per-page=3&search='+encodeURIComponent(query));return d.results.map(w=>({title:w.display_name,url:w.doi||w.id}));},
    async()=>{const d=await fetchJson('https://api.github.com/search/repositories?per_page=3&q='+encodeURIComponent(query));return d.items.map(r=>({title:r.full_name,url:r.html_url}));},
  ];
  const settled=await Promise.allSettled(jobs.map(fn=>fn()));
  return settled.flatMap(x=>x.status==='fulfilled'?x.value:[]).filter(x=>x.title&&x.url).slice(0,8);
}
async function callAI(messages){
  const pr=provider(); const endpoint=$('#aiEndpoint').value.trim().replace(/\/$/,''); const model=$('#aiModel').value.trim(); const key=$('#aiKey').value;
  try{
    const r=await fetch(endpoint+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({model,messages,temperature:0.3})});
    if(!r.ok)throw new Error('HTTP '+r.status+' — check endpoint, model, free quota and CORS');
    const d=await r.json(); const text=d.choices?.[0]?.message?.content;
    if(!text)throw new Error('AI returned no text');
    return text;
  }finally{$('#aiKey').value='';}
}
async function makePack(agent){
  const sources=$('#aiResearch').checked?await publicSources(`${agent.title} ${agent.expertise} best practices`):[];
  const pr=provider();
  if(pr.id==='local')return AgentFoundry.localSkillPack(agent,org,sources);
  const prompt=AgentFoundry.skillPackPrompt(agent,org,sources);
  const text=await callAI([{role:'system',content:prompt.system},{role:'user',content:prompt.user}]);
  return AgentFoundry.parseSkillPack(text,agent,pr.id);
}
function renderPackPreview(){
  $('#skillPackPreview').innerHTML=pendingPacks.map((pack,pi)=>{
    const agent=agentById(pack.agentId);
    return `<div class="skill-card"><b>${esc(agent?.title||pack.agentId)}</b> · ${esc(pack.provider)}<br><span class="muted">${esc(pack.summary)}</span>${pack.skills.map((sk,si)=>{const sc=sk.score?.score??sk.score;const cls=sc>=80?'good':sc>=50?'mid':'bad';return `<div class="skill-card"><b>${esc(sk.name)}</b> <span class="score ${cls}">${sc}/100</span><br><small>${esc(sk.when)}</small><textarea data-pack="${pi}" data-skill="${si}" rows="4">${esc(sk.workflow.join('\n'))}</textarea><small>Tools: ${esc(sk.tools.join(', '))}<br>Evals: ${esc(sk.evals.join(' · '))}${sk.sources?.length?'<br>Sources: '+esc(sk.sources.join(' · ')):''}${sk.score?.issues?.length?'<br>Issues: '+esc(sk.score.issues.join(', ')):''}</small></div>`;}).join('')}</div>`;
  }).join('')+(pendingPacks.length?'<button id="acceptPacks" class="primary big">✅ Accept skills scoring 50+ and update exports</button> <button id="discardPacks">Discard</button>':'');
  const accept=$('#acceptPacks'), discard=$('#discardPacks');
  if(discard)discard.onclick=()=>{pendingPacks=[];renderPackPreview();$('#aiStatus').textContent='Discarded. Nothing changed.';};
  if(accept)accept.onclick=()=>{
    $$('#skillPackPreview textarea').forEach(t=>{const pack=pendingPacks[Number(t.dataset.pack)];const sk=pack.skills[Number(t.dataset.skill)];sk.workflow=t.value.split('\n').map(x=>x.trim()).filter(Boolean);sk.score=AgentFoundry.scoreSkill(sk);});
    let accepted=0,rejected=0;
    for(const pack of pendingPacks){const r=AgentFoundry.applySkillPack(org,pack);accepted+=r.accepted;rejected+=r.rejected;}
    pendingPacks=[];exportFiles=AgentFoundry.buildExportFiles(org);renderOrg();renderSkills($('#skillSearch').value);renderFiles($('#fileSearch').value);renderPackPreview();
    $('#aiStatus').textContent=`Accepted ${accepted} skills, rejected ${rejected} below 50/100. Exports updated.`;
  };
}
async function generateSkills(agents){
  $('#aiStatus').textContent=`Creating skills for ${agents.length} agent(s) with ${provider().name}…`;
  pendingPacks=[];
  try{
    for(const agent of agents){pendingPacks.push(await makePack(agent));renderPackPreview();}
    $('#aiStatus').textContent='Review scores, edit workflows if needed, then Accept. Key cleared from the box.';
  }catch(e){
    $('#aiStatus').textContent='AI unavailable: '+e.message+'. Falling back to local generator.';
    pendingPacks=agents.map(a=>AgentFoundry.localSkillPack(a,org,[]));renderPackPreview();
  }
}
$('#aiSkillsSelected').onclick=()=>generateSkills([agentById(selectedAgentId)]);
$('#aiSkillsAll').onclick=()=>generateSkills(org.agents);
$('#aiTest').onclick=async()=>{
  if(provider().id==='local'){$('#aiStatus').textContent='Local generator ready. No key, no network.';return;}
  $('#aiStatus').textContent='Testing connector…';
  try{const text=await callAI([{role:'user',content:'Reply with exactly: OK'}]);$('#aiStatus').textContent='Connector works: '+text.slice(0,80);}
  catch(e){$('#aiStatus').textContent='Connector test failed: '+e.message;}
};

// Generate a useful default organization immediately, without leaving step 1.
org=AgentFoundry.generateOrganization(currentInput());
exportFiles=AgentFoundry.buildExportFiles(org);
renderOrg(); renderSkills(''); renderApis(''); renderFiles('');

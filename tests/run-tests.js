const assert = require('node:assert/strict');
const F = require('../core.js');
let passed = 0;
function test(name, fn){ try{fn(); passed++; console.log('ok -',name);}catch(e){console.error('FAIL -',name); throw e;} }

test('templates cover major domains',()=>assert.ok(F.TEMPLATES.length>=10));
test('api catalogue is large and public',()=>{assert.ok(F.API_CATALOG.length>=30); assert.ok(F.API_CATALOG.every(a=>a.endpoint&&a.licence));});
test('software mission creates hierarchy',()=>{
  const org=F.generateOrganization({name:'Code Crew',mission:'Build a software app with API',expertise:'programming and QA',size:'company',template:'software'});
  assert.equal(org.agents[0].level,'chief');
  assert.ok(org.divisions.some(d=>d.id==='engineering'));
  assert.ok(org.agents.some(a=>a.level==='director'));
  assert.ok(org.agents.some(a=>a.level==='manager'));
  assert.ok(org.agents.some(a=>a.level==='specialist'));
  assert.ok(org.agents.every(a=>a.managerId===null||org.agents.some(m=>m.id===a.managerId)));
});
test('marketing keywords route divisions',()=>{
  const org=F.generateOrganization({mission:'Create TikTok marketing campaign',expertise:'SEO ads content',size:'team'});
  assert.ok(org.divisions.some(d=>d.id==='growth'));
  assert.ok(org.skills.length>15);
});
test('empire is bigger than solo',()=>{
  const solo=F.generateOrganization({mission:'Research science',size:'solo',template:'research'});
  const empire=F.generateOrganization({mission:'Research science',size:'empire',template:'research'});
  assert.ok(empire.agents.length>solo.agents.length);
});
test('simulation goes chief to human approval',()=>{
  const org=F.generateOrganization({mission:'Teach mathematics',template:'education'});
  const msgs=F.simulateMission(org,'Create a fractions lesson');
  assert.equal(msgs[0].from,'chief');
  assert.equal(msgs.at(-1).to,'human');
  assert.match(msgs.at(-1).text,/approval/i);
});
test('exports include every platform',()=>{
  const org=F.generateOrganization({name:'Test Crew',mission:'Build software',template:'software',size:'team'});
  const files=F.buildExportFiles(org);
  for(const p of ['AGENTS.md','CLAUDE.md','.claude/agents/chief.md','.cursor/rules/agent-foundry.mdc','.cursor/agents/chief.md','.codex/agents/chief.toml','.github/copilot-instructions.md','.github/agents/chief.agent.md','openclaw/AGENTS.md','openclaw/SOUL.md','.mcp.json','mcp/server.mjs','organization.json','docs/IMPORT.md','.env.example']) assert.ok(files[p],p);
  assert.ok(Object.keys(files).some(p=>p.startsWith('.claude/skills/')&&p.endsWith('/SKILL.md')));
  assert.ok(Object.keys(files).some(p=>p.startsWith('.agents/skills/')));
  assert.ok(Object.keys(files).some(p=>p.startsWith('openclaw/skills/')));
  assert.doesNotMatch(JSON.stringify(files),/sk-[A-Za-z0-9]{20,}/);
});
test('zip store has valid signatures and crc',()=>{
  const zip=F.zipStore({'a.txt':'hello','dir/b.md':'# Hi'});
  assert.equal(zip[0],0x50); assert.equal(zip[1],0x4B);
  assert.equal(F.crc32(new TextEncoder().encode('123456789')),0xCBF43926);
  const text=Buffer.from(zip).toString('latin1');
  assert.ok(text.includes('a.txt')&&text.includes('dir/b.md'));
});
test('research plan has sources',()=>{
  const org=F.generateOrganization({mission:'Study climate data',expertise:'satellite maps'});
  assert.equal(org.researchPlan.length,5);
  assert.ok(org.researchPlan.every(r=>r.query&&r.source));
});
test('safety gates are explicit',()=>{
  const org=F.generateOrganization({mission:'Sell a product',template:'business'});
  assert.ok(org.safety.humanApproval.includes('spend'));
  assert.ok(org.agents.every(a=>a.never.some(n=>/secrets/i.test(n))));
});

test('one sentence infers team',()=>{const i=F.inferFromSentence('Create a TikTok marketing agency');assert.equal(i.template,'marketing');assert.match(i.expertise,/analytics/);});
test('ai providers include free and local routes',()=>{const ids=F.AI_PROVIDERS.map(x=>x.id);for(const id of ['local','openrouter','groq','gemini','cloudflare','ollama','lmstudio','freellmapi','custom'])assert.ok(ids.includes(id),id);assert.ok(F.AI_PROVIDERS.every(x=>x.free&&x.setup&&x.data));});
test('local skill pack scores and applies',()=>{const org=F.generateOrganization(F.inferFromSentence('make a video game'));const pack=F.localSkillPack(org.agents[1],org,[{title:'Guide',url:'https://example.com'}]);assert.ok(pack.skills.length>=4);assert.ok(pack.skills.every(s=>s.score.score>=80));const r=F.applySkillPack(org,pack);assert.ok(r.accepted>=4);assert.ok(org.skills.some(s=>s.sources.length));});
test('ai skill json parses, scores and rejects weak',()=>{const org=F.generateOrganization({mission:'Teach maths',template:'education'});const pack=F.parseSkillPack('```json {"skills":[{"name":"worked examples","when":"When learners need a clear example before practice","workflow":["Pick example","Solve aloud","Check understanding","Give practice"],"tools":["whiteboard"],"evals":["Clear","Correct","Checked"],"sources":["https://example.com"]},{"name":"x","when":"bad","workflow":[],"tools":[],"evals":[],"sources":[]}]} ```',org.agents[1],'groq');assert.equal(pack.skills.length,2);assert.ok(pack.skills[0].score.score>=80);const r=F.applySkillPack(org,pack);assert.equal(r.rejected,1);});
test('skill prompt contains safety and sources only',()=>{const org=F.generateOrganization({mission:'Sell candles',template:'business'});const p=F.skillPackPrompt(org.agents[1],org,[{title:'Source',url:'https://example.com'}]);assert.match(p.system,/No spam/);assert.match(p.user,/example\.com/);assert.doesNotMatch(p.user,/api[_-]?key/i);});
test('exports include detailed skill sources',()=>{const org=F.generateOrganization(F.inferFromSentence('research climate'));F.applySkillPack(org,F.localSkillPack(org.agents[1],org,[{title:'Paper',url:'https://example.com/paper'}]));const files=F.buildExportFiles(org);assert.ok(Object.values(files).some(v=>v.includes('https://example.com/paper')));assert.ok(files['.gitignore']);});
test('platform catalog covers requested agentic platforms with honest modes',()=>{const ids=F.PLATFORMS.map(p=>p.id);for(const id of ['github','claude-code','claude-web','codex','chatgpt','gemini','gemini-chat','grok','cursor','copilot','openclaw','mcp'])assert.ok(ids.includes(id),id);assert.ok(F.PLATFORMS.every(p=>['direct','guided','manual'].includes(p.mode)&&p.openUrl&&p.docsUrl&&p.steps.length>=3&&p.limit));assert.equal(F.PLATFORMS.find(p=>p.id==='cursor').mode,'direct');assert.equal(F.PLATFORMS.find(p=>p.id==='chatgpt').mode,'manual');});
test('one-click install links are well formed and secret-free',()=>{const c=F.cursorMcpInstallLink();assert.match(c,/^cursor:\/\/anysphere\.cursor-deeplink\/mcp\/install\?name=agent-foundry&config=/);const decoded=JSON.parse(Buffer.from(decodeURIComponent(c.split('config=')[1]),'base64').toString());assert.deepEqual(decoded,{command:'node',args:['mcp/server.mjs']});const v=F.vscodeMcpInstallLink();assert.match(v,/^vscode:mcp\/install\?/);assert.equal(JSON.parse(decodeURIComponent(v.split('?')[1])).name,'agent-foundry');assert.doesNotMatch(c+v,/password|api[_-]?key|sk-/i);});
test('github new repo url is prefilled',()=>{const org=F.generateOrganization({name:'My Crew',mission:'Build apps'});const u=F.githubNewRepoUrl(org);assert.match(u,/^https:\/\/github\.com\/new\?name=my-crew&description=/);});
test('exports include connect configs for every platform',()=>{const org=F.generateOrganization(F.inferFromSentence('Create a TikTok marketing agency'));const files=F.buildExportFiles(org);for(const p of ['.cursor/mcp.json','.vscode/mcp.json','.codex/config.toml','.grok/config.toml','GEMINI.md','gemini-extension.json','.gemini/settings.json','prompts/chief-prompt.md','grok/cloud-agent-payload.json','openclaw/mcp-config.json','connect.json','docs/CONNECT.md'])assert.ok(files[p],p);assert.ok(Object.keys(files).some(p=>p.startsWith('.cursor/skills/')));assert.ok(Object.keys(files).some(p=>p.startsWith('.github/skills/')));const plan=JSON.parse(files['connect.json']);assert.equal(plan.length,F.PLATFORMS.length);assert.ok(plan.find(p=>p.id==='cursor').installLink.startsWith('cursor://'));const payload=JSON.parse(files['grok/cloud-agent-payload.json']);assert.ok(payload.customSubagents.length<=20);assert.match(files['docs/CONNECT.md'],/no website can silently create agents/i);});
test('platform packs contain only that platform plus connect guide',()=>{const org=F.generateOrganization({mission:'Build software',template:'software'});const all=F.buildExportFiles(org);const claude=F.platformPackFiles(org,'claude-code',all);assert.ok(claude['CLAUDE.md']&&claude['CONNECT.md']);assert.ok(!Object.keys(claude).some(p=>p.startsWith('.cursor/')));const grok=F.platformPackFiles(org,'grok',all);assert.ok(grok['.grok/config.toml']&&grok['grok/cloud-agent-payload.json']);assert.equal(F.platformPackFiles(org,'github',all),all);});
test('chief prompt is complete and safe',()=>{const org=F.generateOrganization({mission:'Teach maths',template:'education'});const p=F.platformPrompt(org,'grok');assert.match(p,/You are Chief/);assert.match(p,/Ask me before publishing/);assert.match(p,/Platform: Grok/);assert.doesNotMatch(p,/sk-[A-Za-z0-9]{20,}/);});
console.log(`\n${passed} tests passed`);

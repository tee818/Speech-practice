// Speech practice: the AI connection for the Gestalts mentor.
// The same way Hold the Line and Bloodink do it: your own provider keys, typed into the app
// and kept on this phone only (never in this code, never in a backup file).
// OpenRouter carries most models; Azure, Featherless and Tinker are optional.
(function () {
  'use strict';
  const AI_KEY = 'speech-ai';
  const HTL_KEY = 'htl_ai2'; // Hold the Line's saved keys, used when this app has none of its own (same site)
  const OR_MODELS = [["openai/gpt-4o-2024-11-20","GPT-4o (Nov 2024)","OpenAI"],["openai/gpt-4o","GPT-4o","OpenAI"],["openai/gpt-4o-mini","GPT-4o Mini","OpenAI"],["openai/gpt-5.5","GPT-5.5","OpenAI"],["openai/gpt-5.6-sol","GPT-5.6 Sol","OpenAI"],["openai/gpt-5.6-terra","GPT-5.6 Terra","OpenAI"],["openai/gpt-6.3-astra","GPT-6.3 Astra","OpenAI"],["anthropic/claude-opus-5","Claude Opus 5","Anthropic"],["anthropic/claude-opus-4","Claude Opus 4","Anthropic"],["anthropic/claude-sonnet-4.5","Claude Sonnet 4.5","Anthropic"],["anthropic/claude-haiku-4.5","Claude Haiku 4.5","Anthropic"],["deepseek/deepseek-v3.2","DeepSeek V3.2","DeepSeek"],["deepseek/deepseek-r1","DeepSeek R1","DeepSeek"],["deepseek/deepseek-v4-flash","DeepSeek V4 Flash","DeepSeek"],["deepseek/deepseek-v4-pro","DeepSeek V4 Pro","DeepSeek"],["deepseek/deepseek-v4-pro-0813","DeepSeek V4 Pro (Aug)","DeepSeek"],["deepseek/deepseek-chat-v3-0324","DeepSeek V3 0324","DeepSeek"],["deepseek/deepseek-chat-v3.1","DeepSeek V3.1","DeepSeek"],["deepseek/deepseek-v3.1-terminus","DeepSeek V3.1 Terminus","DeepSeek"],["thinkingmachines/inkling","Inkling","Thinking Machines"],["thinkingmachines/inkling-small","Inkling Small","Thinking Machines"],["thinkingmachines/inkling-2-small","Inkling 2 Small","Thinking Machines"],["thinkingmachines/inkling-2-mini","Inkling 2 Mini","Thinking Machines"],["aion-labs/aion-2.0","Aion 2.0","AionLabs"],["aion-labs/aion-3.5","Aion 3.5","AionLabs"],["x-ai/grok-3","Grok 3","xAI"],["x-ai/grok-3-mini","Grok 3 Mini","xAI"],["x-ai/grok-4.7","Grok 4.7","xAI"],["google/gemini-4-argon","Gemini 4 Argon","Google"],["google/gemini-4-carbon","Gemini 4 Carbon","Google"],["google/gemini-3.8-flash","Gemini 3.8 Flash","Google"],["google/gemini-3.1-pro-preview","Gemini 3.1 Pro","Google"],["google/gemini-2.5-flash","Gemini 2.5 Flash","Google"],["google/gemma-3-27b-it","Gemma 3 27B","Google"],["google/gemma-4-31b-it","Gemma 4 31B","Google"],["qwen/qwen4-max","Qwen4 Max","Qwen"],["qwen/qwen3.8-max-0902","Qwen3.8 Max","Qwen"],["qwen/qwen3.8-27b","Qwen3.8 27B","Qwen"],["qwen/qwen3.7-max","Qwen3.7 Max","Qwen"],["qwen/qwen-2.5-72b-instruct","Qwen 2.5 72B","Qwen"],["mistralai/mistral-large-2407","Mistral Large","Mistral"],["moonshotai/kimi-k3.1-pro","Kimi K3.1 Pro","Moonshot"],["moonshotai/kimi-k3","Kimi K3","Moonshot"],["moonshotai/kimi-k2.5","Kimi K2.5","Moonshot"],["z-ai/glm-5.4","GLM 5.4","Z.ai"],["z-ai/glm-5.3","GLM 5.3","Z.ai"],["xiaomi/mimo-v2.6-pro","MiMo V2.6 Pro","Xiaomi"],["meta/muse-spark-1.3","Muse Spark 1.3","Meta"]];
  const KEY_FIELDS = ['orKey', 'azKey', 'flKey', 'tkKey'];
  const DEFAULT_MODEL = 'openai/gpt-4o-2024-11-20';
  const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') || {}; } catch (e) { return {}; } };
  const own = () => read(AI_KEY);
  // What this app uses: its own settings, with Hold the Line's keys filling any key left empty here.
  function aiCfg() {
    const c = Object.assign({}, own()), h = read(HTL_KEY);
    const borrowed = [];
    [['orKey'], ['azKey', 'azEndpoint', 'azDeps'], ['flKey', 'flModels'], ['tkKey', 'tkModels']].forEach(([k, ...rest]) => {
      if (!c[k] && h[k]) { c[k] = h[k]; rest.forEach(r => { if (!c[r] && h[r]) c[r] = h[r]; }); borrowed.push(k); }
    });
    if (!c.model) c.model = DEFAULT_MODEL;
    c._borrowed = borrowed;
    return c;
  }
  const lines = t => String(t || '').split(/[\n,]/).map(x => x.trim()).filter(Boolean);
  const tinkerList = c => { const l = lines(c.tkModels); return l.length ? l : ['thinkingmachines/Inkling-2-Mini-Base']; };
  const azBase = c => { try { return new URL(String(c.azEndpoint || '').trim()).origin; } catch (e) { return ''; } };
  // Which models can look at a picture. Azure deployments are taken to be GPT-4o.
  function seesPictures(id) {
    id = String(id || '');
    if (id.startsWith('azure:')) return true;
    if (id.startsWith('featherless:') || id.startsWith('tinker:')) return false;
    return /^(openai\/|anthropic\/|google\/gemini|google\/gemma-[34]|x-ai\/grok-4|moonshotai\/kimi-k2\.5|qwen\/qwen4|meta\/muse)/.test(id);
  }
  function aiModels(c) {
    c = c || aiCfg();
    const out = OR_MODELS.map(([id, name, provider]) => ({ id, name, group: 'OpenRouter · ' + provider, ready: !!c.orKey, eyes: seesPictures(id) }));
    if (azBase(c) && c.azKey) lines(c.azDeps).forEach(d => out.push({ id: 'azure:' + d, name: d + ' (Azure)', group: 'Azure', ready: true, eyes: true }));
    if (c.flKey) lines(c.flModels).forEach(m => out.push({ id: 'featherless:' + m, name: m.split('/').pop(), group: 'Featherless', ready: true, eyes: false }));
    if (c.tkKey) tinkerList(c).forEach(m => out.push({ id: 'tinker:' + m, name: (m === 'thinkingmachines/Inkling-2-Mini-Base' ? 'Inkling 2 Mini Base' : m.split('/').pop()) + ' (Tinker)', group: 'Tinker', ready: true, eyes: false }));
    return out;
  }
  function target(c) {
    const id = String(c.model || '');
    const fail = (m) => { const e = new Error(m); e.code = 'not_set_up'; throw e; };
    if (id.startsWith('azure:')) {
      const base = azBase(c); if (!base || !c.azKey) fail('Azure needs its endpoint and key');
      return { via: 'azure', name: 'Azure', url: base + '/openai/v1/chat/completions', model: id.slice(6), headers: { 'Content-Type': 'application/json', 'api-key': c.azKey } };
    }
    if (id.startsWith('featherless:')) {
      if (!c.flKey) fail('Featherless needs its key');
      return { via: 'featherless', name: 'Featherless', url: 'https://api.featherless.ai/v1/chat/completions', model: id.slice(12), headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + c.flKey } };
    }
    if (id.startsWith('tinker:')) {
      if (!c.tkKey) fail('Tinker needs its key');
      return { via: 'tinker', name: 'Tinker', url: 'https://tinker.thinkingmachines.dev/services/tinker-prod/oai/api/v1/completions', model: id.slice(7), headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + c.tkKey } };
    }
    if (!id) fail('Pick a model');
    if (!c.orKey) fail('OpenRouter needs its key');
    return { via: 'openrouter', name: 'OpenRouter', url: 'https://openrouter.ai/api/v1/chat/completions', model: id, headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + c.orKey, 'HTTP-Referer': location.origin, 'X-Title': 'Speech practice' } };
  }
  const aiReady = () => { try { target(aiCfg()); return true; } catch (e) { return false; } };
  // Saves this app's own settings. A key left empty here keeps using Hold the Line's.
  function aiSave(c) {
    const keep = {};
    Object.entries(c || {}).forEach(([k, v]) => { if (k[0] !== '_' && v !== undefined && v !== null) keep[k] = typeof v === 'string' ? v.trim() : v; });
    localStorage.setItem(AI_KEY, JSON.stringify(keep));
  }
  function aiClear() { const c = own(); KEY_FIELDS.forEach(k => delete c[k]); localStorage.setItem(AI_KEY, JSON.stringify(c)); }
  const textOf = content => Array.isArray(content) ? content.filter(p => p && p.type === 'text').map(p => p.text).join('\n') : String(content == null ? '' : content);
  const hasPics = content => Array.isArray(content) && content.some(p => p && p.type === 'image_url');
  // msgs: [{role, content}] where content is text, or [{type:'text'},{type:'image_url'}] for a picture.
  async function aiCall(msgs, opts) {
    const o = opts || {}, c = aiCfg(), t = target(c);
    let m = msgs.filter(x => x && x.content != null).map(x => ({ role: x.role === 'assistant' ? 'assistant' : x.role === 'system' ? 'system' : 'user', content: x.content }));
    let dropped = false;
    if (!seesPictures(c.model) && (t.via === 'featherless' || t.via === 'tinker')) {
      m = m.map(x => { if (hasPics(x.content)) { dropped = true; return { role: x.role, content: textOf(x.content) + '\n[She sent a picture here, but this model can\'t see pictures.]' }; } return x; });
    }
    const temp = Number.isFinite(+c.temp) ? +c.temp : 1;
    let body;
    if (t.via === 'tinker') {
      const sys = m.filter(x => x.role === 'system').map(x => textOf(x.content)).join('\n\n');
      const script = m.filter(x => x.role !== 'system').map(x => (x.role === 'user' ? 'Me: ' : 'Mentor: ') + textOf(x.content)).join('\n\n') + '\n\nMentor:';
      body = { model: t.model, prompt: sys + '\n\n' + script, max_tokens: 800, temperature: temp, stop: ['\nMe:', '\nMentor:'] };
    } else {
      const max = t.via === 'featherless' ? Math.min(4000, parseInt(c.flMax) || 4000) : (o.max || 1500);
      body = { model: t.model, messages: m, max_tokens: max, temperature: temp };
    }
    let r;
    try { r = await fetch(t.url, { method: 'POST', headers: t.headers, body: JSON.stringify(body), signal: o.signal }); }
    catch (e) {
      if (e && e.name === 'AbortError') throw e;
      const er = new Error('Couldn\'t reach ' + t.name + (t.via === 'azure' ? '. Check the endpoint address.' : t.via === 'tinker' ? '. Tinker may not take calls straight from a web page.' : '. Check your connection.')); er.code = 'offline'; throw er;
    }
    const raw = await r.text();
    let j = {}; try { j = JSON.parse(raw); } catch (e) {}
    if (!r.ok) {
      let msg = j.error && (j.error.message || j.error) || j.detail || j.message || raw.slice(0, 200);
      if (typeof msg !== 'string') msg = JSON.stringify(msg);
      const e = new Error(t.name + ' said (' + r.status + '): ' + (msg || 'no details'));
      e.code = (r.status === 401 || r.status === 403) ? 'not_granted' : r.status === 429 ? 'rate_limited' : r.status === 402 ? 'no_credit' : 'http_' + r.status;
      e.status = r.status; throw e;
    }
    const ch = (j.choices && j.choices[0]) || {};
    let text = t.via === 'tinker' ? String(ch.text || '') : String((ch.message && ch.message.content) || '');
    text = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
    return { text, dropped };
  }
  // Writing her words from a recording, with her own OpenRouter key, for when the browser's own speech service fails.
  const STT_MODEL = 'openai/whisper-large-v3';
  const aiHears = () => !!aiCfg().orKey;
  const fmtOf = t => /webm/.test(t) ? 'webm' : /ogg/.test(t) ? 'ogg' : /(mp4|m4a|aac)/.test(t) ? 'm4a' : /mpeg|mp3/.test(t) ? 'mp3' : /wav/.test(t) ? 'wav' : 'webm';
  function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
  const readBuf = blob => blob.arrayBuffer ? blob.arrayBuffer() : new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = () => rej(f.error); f.readAsArrayBuffer(blob); });
  async function toWav(blob) {
    const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!AC || !OAC) throw new Error('no audio tools');
    const buf = await readBuf(blob), ac = new AC();
    let ab;
    try { ab = await new Promise((res, rej) => { const p = ac.decodeAudioData(buf.slice(0), res, rej); if (p && p.then) p.then(res, rej); }); }
    finally { try { ac.close(); } catch (e) {} }
    const rate = 16000, len = Math.max(1, Math.ceil(ab.duration * rate)), oc = new OAC(1, len, rate), src = oc.createBufferSource();
    src.buffer = ab; src.connect(oc.destination); src.start(0);
    const out = await new Promise((res, rej) => { oc.oncomplete = e => res(e.renderedBuffer); const p = oc.startRendering(); if (p && p.then) p.then(res, rej); });
    const d = out.getChannelData(0), b = new ArrayBuffer(44 + d.length * 2), v = new DataView(b);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, d.length * 2, true);
    for (let i = 0; i < d.length; i++) { const x = Math.max(-1, Math.min(1, d[i])); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true); }
    return new Uint8Array(b);
  }
  async function aiTranscribe(blob, opts) {
    const o = opts || {}, c = aiCfg();
    if (!c.orKey) { const e = new Error('Writing your words needs your OpenRouter key.'); e.code = 'not_set_up'; throw e; }
    let data, format;
    try { data = b64(await toWav(blob)); format = 'wav'; } catch (e) { data = b64(new Uint8Array(await readBuf(blob))); format = fmtOf(blob.type || ''); }
    const body = { model: STT_MODEL, input_audio: { data, format } };
    const lang = String(o.lang || '').slice(0, 2).toLowerCase(); if (/^[a-z]{2}$/.test(lang)) body.language = lang;
    let r;
    try { r = await fetch('https://openrouter.ai/api/v1/audio/transcriptions', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + c.orKey, 'HTTP-Referer': location.origin, 'X-Title': 'Speech practice' }, body: JSON.stringify(body), signal: o.signal }); }
    catch (e) { if (e && e.name === 'AbortError') throw e; const er = new Error('Couldn\'t reach OpenRouter to write your words. Check your connection.'); er.code = 'offline'; throw er; }
    const raw = await r.text(); let j = {}; try { j = JSON.parse(raw); } catch (e) {}
    if (!r.ok) { let msg = j.error && (j.error.message || j.error) || raw.slice(0, 200); if (typeof msg !== 'string') msg = JSON.stringify(msg);
      const e = new Error('OpenRouter said (' + r.status + '): ' + (msg || 'no details')); e.code = r.status === 402 ? 'no_credit' : (r.status === 401 || r.status === 403) ? 'not_granted' : 'http_' + r.status; throw e; }
    return String(j.text || '').trim();
  }
  async function aiTest() { const j = await aiCall([{ role: 'user', content: 'Reply with the single word: ready' }], { max: 20 }); return j.text; }
  window.SPAI = { aiOwn: own, aiCfg, aiModels, aiReady, aiSave, aiClear, aiCall, aiTest, seesPictures, aiHears, aiTranscribe, DEFAULT_MODEL };
})();

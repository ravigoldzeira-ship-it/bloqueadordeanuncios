const DEFAULTS = { enabled: true, disabledHosts: [], blockedCount: 0 };
const SUPPORTED = ["twitch.tv", "youtube.com"];
function baseHost(url) { try { const h = new URL(url).hostname.toLowerCase(); return SUPPORTED.find(d => h === d || h.endsWith("." + d)) || null; } catch { return null; } }
async function syncRules() {
  const data = await chrome.storage.local.get(DEFAULTS);
  const active = data.enabled ? SUPPORTED.filter(h => !data.disabledHosts.includes(h)) : [];
  const rules = active.map((host, i) => ({ id: 1000 + i, priority: 2, action: { type: "allowAllRequests" }, condition: { initiatorDomains: [host], resourceTypes: ["main_frame","sub_frame"] } }));
  // Static rules handle known ad domains. Dynamic allow rules allow per-site opt-out.
  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [1000, 1001], addRules: rules.filter(r => !active.includes(r.condition.initiatorDomains[0])) });
  await chrome.declarativeNetRequest.updateEnabledRulesets({ enableRulesetIds: data.enabled ? ["baseline"] : [], disableRulesetIds: data.enabled ? [] : ["baseline"] });
}
async function updateProtection() {
  const data = await chrome.storage.local.get(DEFAULTS);
  const disabled = new Set(data.disabledHosts);
  const domainRules = SUPPORTED.filter(d => disabled.has(d)).map((d,i) => ({ id: 1000+i, priority: 10, action: {type:"allowAllRequests"}, condition: {initiatorDomains:[d], resourceTypes:["main_frame","sub_frame"]} }));
  await chrome.declarativeNetRequest.updateDynamicRules({removeRuleIds:[1000,1001],addRules:data.enabled ? domainRules : []});
  await chrome.declarativeNetRequest.updateEnabledRulesets({enableRulesetIds:data.enabled?["baseline"]:[],disableRulesetIds:data.enabled?[]:["baseline"]});
}
chrome.runtime.onInstalled.addListener(async () => { await chrome.storage.local.get(DEFAULTS).then(async existing => { await chrome.storage.local.set(existing); }); await updateProtection(); });
chrome.runtime.onStartup.addListener(updateProtection);
chrome.storage.onChanged.addListener((changes,area) => { if(area==="local" && (changes.enabled || changes.disabledHosts)) updateProtection(); });
chrome.runtime.onMessage.addListener((message,sender,reply) => {
 if(message?.type==="GET_STATUS") { chrome.storage.local.get(DEFAULTS).then(data=>reply({data})); return true; }
 if(message?.type==="SET_ENABLED" && typeof message.enabled==="boolean"){ chrome.storage.local.set({enabled:message.enabled}).then(()=>reply({ok:true})); return true; }
 if(message?.type==="SET_HOST" && SUPPORTED.includes(message.host) && typeof message.enabled==="boolean"){ chrome.storage.local.get(DEFAULTS).then(async data=> {const disabled=new Set(data.disabledHosts);message.enabled?disabled.delete(message.host):disabled.add(message.host);await chrome.storage.local.set({disabledHosts:[...disabled]});reply({ok:true});});return true;}
});

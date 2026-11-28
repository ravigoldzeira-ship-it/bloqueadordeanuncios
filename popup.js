const $=id=>document.getElementById(id);
const send=m=>chrome.runtime.sendMessage(m);
async function render(){const {data}=await send({type:"GET_STATUS"});const on=data.enabled;$("global").checked=on;$("status").textContent=on?"Proteção ativada":"Proteção desativada";$("subtitle").textContent=on?"Filtragem básica de anúncios ativa":"Todos os filtros estão pausados";for(const [id,host] of [["twitch","twitch.tv"],["youtube","youtube.com"]]){const input=$(id);input.checked=on&&!data.disabledHosts.includes(host);input.disabled=!on;}}
$("global").addEventListener("change",async e=>{await send({type:"SET_ENABLED",enabled:e.target.checked});await render()});
for(const [id,host] of [["twitch","twitch.tv"],["youtube","youtube.com"]]){$(id).addEventListener("change",async e=>{await send({type:"SET_HOST",host,enabled:e.target.checked});await render()})}
render().catch(err=>{$("status").textContent="Falha ao carregar";console.error(err)});

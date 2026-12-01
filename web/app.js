const $=id=>document.getElementById(id);
let seq=0;
function status(msg,erro=false){$('status').textContent=msg;$('status').classList.toggle('error',erro);}
function ocultar(){ $('resultado').hidden=true;$('empty').hidden=false; }
async function get(url){const r=await fetch(url);const data=await r.json();if(!r.ok)throw new Error(data.erro||`Erro HTTP ${r.status}`);return data;}
$('form').addEventListener('submit',async e=>{
 e.preventDefault();const id=++seq;$('locais').replaceChildren();ocultar();status('Buscando cidades…');$('buscar').disabled=true;
 try{const locais=await get('/api/cidades?q='+encodeURIComponent($('cidade').value.trim()));if(id!==seq)return;if(!locais.length){status('Nenhuma cidade encontrada. Tente outro nome.');return;}
 for(const local of locais){const b=document.createElement('button');b.type='button';b.textContent=[local.nome,local.regiao,local.pais].filter(Boolean).join(' · ');b.addEventListener('click',()=>selecionar(local));$('locais').append(b);}status('Selecione o destino desejado.');}
 catch(e){if(id===seq)status(e.message,true);}finally{$('buscar').disabled=false;}
});
async function selecionar(local){const id=++seq;ocultar();status('Consultando previsão…');try{const dados=await get(`/api/previsao?lat=${encodeURIComponent(local.latitude)}&lon=${encodeURIComponent(local.longitude)}`);if(id!==seq)return;render(local,dados);$('resultado').hidden=false;$('empty').hidden=true;status('Consulta concluída.');}catch(e){if(id===seq)status(e.message,true);}}
function render(local,dados){
 $('destino').textContent=[local.nome,local.regiao,local.pais].filter(Boolean).join(' · ');
 // TODO 4: preencher os indicadores atuais, horário/fuso e os três cartões de previsão.
 // Use textContent e createElement; não insira dados externos como HTML.
 $('dias').replaceChildren();
}

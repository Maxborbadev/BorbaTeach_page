const projects = [
 {
  name:"FinBot", image:"assets/projects/finbot.webp", category:"Automação", color:"#3d7fba", icon:"chart",
  description:"Registre despesas, receitas e compras no cartão de crédito pelo WhatsApp e acompanhe suas finanças no painel web.",
  details:[
   "Envie uma mensagem como “Gastei 50 no supermercado” ou “Recebi 2500 de salário”. O FinBot identifica o valor, categoriza a movimentação e faz o registro automaticamente.",
   "No celular ou no computador, consulte o saldo, o histórico e os relatórios financeiros. O painel também permite gerenciar cartões de crédito e visualizar gráficos de gastos por categoria.",
   "A equipe administra usuários, planos e assinaturas em um painel próprio. O sistema envia notificações automáticas e aceita pagamentos via Pix pelo Mercado Pago."
  ],
  signature:"FinBot — Suas finanças organizadas a uma mensagem de distância.",
  tech:"Python · Flask · Node.js · JavaScript · SQLite", repo:"finbot-borba-tech"
 },
 {
  name:"BorbaTech Disparador Whats Pro", image:"assets/projects/whatsapp-pro.webp", category:"Automação", color:"#328e86", icon:"stream",
  description:"Organize contatos por bairro, crie campanhas segmentadas no WhatsApp e acompanhe o histórico de envios.",
  details:[
   "Empresas, comércios, prestadores de serviços e equipes de atendimento podem gerenciar a comunicação com clientes pelo celular ou computador."
  ],
  features:[
   "Conecte o WhatsApp por QR Code ou código de pareamento e proteja as contas com senha.",
   "Cadastre contatos com identificação do bairro pelo CEP e selecione vários bairros na mesma campanha.",
   "Envie textos formatados, emojis, fotos, áudios e arquivos para contatos e grupos.",
   "Identifique os aniversariantes e envie mensagens de parabéns.",
   "Consulte os indicadores e o histórico de envios no painel."
  ],
  signature:"BorbaTech — Criado por Maxborbadev",
  tech:"Flask · Node.js · SQLite", private:true
 },
 {
  name:"SkinDraw", image:"assets/projects/skindraw.webp", category:"Plataforma", color:"#a34dbb", icon:"cube",
  description:"Participe de rifas digitais de skins, escolha seus números e acompanhe os sorteios em uma roleta animada.",
  details:[
   "O SkinDraw reúne rifas gratuitas, rifas com requisitos de participação e rifas pagas via Pix pelo Mercado Pago.",
   "No celular ou no computador, os jogadores têm acesso à área do usuário, ao ranking de participantes e às notificações. A plataforma também conta com um painel administrativo."
  ],
  tech:"Flask · React · SQLite", private:true
 },
 {
  name:"Centro de Comando CS2", image:"assets/projects/centro-comando-cs2.webp", category:"Dashboard", color:"#704aab", icon:"orbit",
  description:"Use seu celular Android como segunda tela para acompanhar o mapa, o placar, o round e o estado da C4 em partidas de Counter-Strike 2.",
  details:[
   "O BorbaTech Centro de Comando CS2 recebe atualizações pelo Game State Integration (GSI) e exibe as estatísticas disponíveis do jogador e da equipe sem precisar sair da tela do jogo.",
   "O painel requer o aplicativo PhoneBox no Android e uma conexão local com o computador. Os dados exibidos dependem das informações que o CS2 disponibiliza pelo GSI."
  ],
  tech:"Game State Integration (GSI) · PhoneBox", repo:"Monitoramento_De_partidas_cs2_nax_cfg"
 },
 {
  name:"StreamHub", image:"assets/projects/streamhub.webp", category:"Plataforma", color:"#7546d8", icon:"stream",
  status:"Em desenvolvimento",
  description:"Central de gerenciamento de lives que integra YouTube, Twitch e Kick em um único painel, com multichat, monitoramento de audiência em tempo real, estatísticas e integração com OBS Studio.",
  intro:"O StreamHub é a central de transmissões ao vivo da BorbaTech. Streamers e criadores de conteúdo podem gerenciar lives do YouTube, da Twitch e da Kick em um único painel.",
  details:[
   "O aplicativo para Windows tem inicialização simplificada, armazena os dados localmente e permite entrar com as contas oficiais de cada plataforma."
  ],
  features:[
   "Converse com as três comunidades em um chat unificado.",
   "Acompanhe o número de espectadores em tempo real e compare o desempenho das lives com gráficos e histórico de audiência.",
   "Gerencie títulos e informações das transmissões. Se quiser, ative a inteligência artificial local para receber sugestões de títulos.",
   "Integre o painel ao OBS Studio."
  ],
  tech:"Python · Flask · React · SQLite · OAuth 2.0 · WebSocket · Webhooks · APIs oficiais", private:true
 },
 {
  name:"BorbaTech Guild", image:"assets/projects/borbatech-guild.webp", category:"Automação", color:"#1478df", icon:"stream",
  status:"Validação final pendente",
  description:"Automatize a gestão do seu servidor no Discord. Organize canais, distribua cargos e modere a comunidade pelo painel web ou com 21 comandos.",
  intro:"O BorbaTech Guild é um bot de gestão e automação para comunidades no Discord. O painel web reúne estatísticas, atividades dos membros e eventos em tempo real.",
  details:[
   "O desenvolvimento está concluído. Faltam as validações finais de integração.",
   "O projeto tem uma página de apresentação, instalação pelo Discord e autenticação via OAuth 2.0. A interface se adapta ao celular e ao computador. Você também pode usar 21 comandos diretamente no Discord."
  ],
  features:[
   "Crie e gerencie canais, categorias, cargos e permissões automaticamente.",
   "Acompanhe há quanto tempo cada membro está no servidor, as mensagens e a participação em canais de voz.",
   "Distribua cargos conforme o nível, a experiência, a atividade e o tempo de participação de cada membro.",
   "Receba novos membros com banners personalizados com foto de perfil, nome e mensagem de boas-vindas.",
   "Configure filtros de conteúdo e aplique advertências, silenciamentos, expulsões e banimentos.",
   "Defina níveis, pontos de XP e recompensas. Acompanhe os rankings semanais, mensais e gerais.",
   "Atenda os membros em tickets privados com a equipe administrativa.",
   "Organize sorteios e enquetes, receba sugestões e agende eventos.",
   "Crie regras com condições e ações automáticas para a rotina do servidor.",
   "Consulte os registros de atividades, alterações administrativas e ações de moderação.",
   "Salve backups das configurações e da estrutura do servidor."
  ],
  signature:"BorbaTech Guild — Seu servidor, suas regras.",
  tech:"Node.js · TypeScript · Discord.js · React · Vite · Tailwind CSS · Express · Prisma · SQLite",
  integrations:"Discord API · OAuth 2.0 · WebSocket", private:true
 }
];
const icons = {
 cube:'<g fill="none" stroke="currentColor" stroke-width="1.6"><path d="m120 20 48 26v49l-48 26-48-26V46z M72 46l48 27 48-27 M120 73v48"/><path opacity=".5" d="m120 32 36 20-36 20-36-20z M84 57v32l26 15 M156 57v32l-26 15"/></g>',
 stream:'<g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="62" y="24" width="116" height="78" rx="9"/><path d="M62 42h116 M78 87l15-19 15 9 19-27 15 18 19-11"/><path opacity=".5" d="M78 33h13 M100 33h5 M105 102v12 M135 102v12 M90 115h60"/></g>',
 chart:'<g fill="none" stroke="currentColor" stroke-width="1.8"><path d="M66 104h111 M76 99V73h18v26 M105 99V58h18v41 M134 99V42h18v57 M68 60l31-15 24 1 32-23 17 2"/><path d="m162 18 11 7-7 10"/></g>',
 orbit:'<g fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(-28 120 70)"/><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(32 120 70)"/><ellipse cx="120" cy="70" rx="59" ry="22" transform="rotate(90 120 70)"/><circle cx="120" cy="70" r="9"/></g>'
};
const filters=["Todos","Plataforma","Automação","Dashboard"];
let active="Todos";
const cards=document.querySelector("#cards");
const dialog=document.querySelector("#detail");
function projectTag(p){
 return `<div class="tag">${p.category}${p.status ? " · "+p.status : ""}</div>`;
}
function projectVisual(p){
 return `<div class="visual" style="--glow:${p.color}88;${p.image ? "--banner:url("+p.image+")" : ""}">
  <svg viewBox="0 0 240 140" aria-hidden="true"><g style="color:#d8c7ff">${icons[p.icon]}</g></svg>
  ${p.image ? `<img class="project-image" src="${p.image}" alt="" loading="lazy" onload="this.classList.add('loaded')" onerror="this.remove()">` : ""}
 </div>`;
}
function render(){
 document.querySelector(".filters").innerHTML=filters.map(f=>'<button class="filter '+(active===f?'active':'')+'" aria-pressed="'+(active===f)+'" data-filter="'+f+'">'+f+'</button>').join("");
 const list=projects.filter(p=>active==="Todos"||p.category===active);
 cards.innerHTML=list.map(p=>`<article class="card">
  ${projectVisual(p)}
  <div class="card-body">
   ${projectTag(p)}<h3>${p.name}</h3><p>${p.description}</p>
   <button class="detail-btn" data-index="${projects.indexOf(p)}" aria-label="Ver detalhes de ${p.name}">Ver detalhes <span>↗</span></button>
  </div>
 </article>`).join("");
 document.querySelector(".empty").hidden=list.length>0;
}
document.querySelector(".filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;active=b.dataset.filter;render();document.querySelector('[data-filter="'+active+'"]').focus()});
cards.addEventListener("click",e=>{
 const b=e.target.closest("[data-index]");if(!b)return;
 const p=projects[Number(b.dataset.index)];
 const content=document.querySelector("#detail-content");
 content.innerHTML=`
  ${p.image ? projectVisual(p) : ""}
  <div class="detail-copy">
   ${projectTag(p)}
   <h2 id="detail-title">${p.name}<span style="color:#ad86ff">.</span></h2>
   <p>${p.intro || p.description}</p>
   ${(p.details || []).map(text=>`<p>${text}</p>`).join("")}
   ${p.features ? `<ul>${p.features.map(text=>`<li>${text}</li>`).join("")}</ul>` : ""}
   ${p.signature ? `<p class="signature">${p.signature}</p>` : ""}
   <p><strong>Tecnologias</strong><br>${p.tech}</p>
   ${p.integrations ? `<p><strong>Integrações</strong><br>${p.integrations}</p>` : ""}
   ${p.private ? "" : `<a class="primary" href="https://github.com/Maxborbadev/${p.repo}" target="_blank" rel="noopener noreferrer">Abrir no GitHub ↗</a>`}
  </div>`;
 dialog.showModal();
 content.scrollTop=0;
});
document.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const menu=document.querySelector(".menu"),nav=document.querySelector("#navigation");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Fechar menu":"Abrir menu")});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Abrir menu")}});
document.querySelector("#year").textContent=new Date().getFullYear();
render();

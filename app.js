/* ============================================================
   CARTE DE L'AMOUR (ex-Mapa do Amor) — configuração e motor de cálculo
   Versão França: textos em francês, preços em euro.
   ============================================================ */
window.CONFIG = {
  // 1) Link do checkout Kiwify do produto de 9,90 € (ex.: https://pay.kiwify.com.br/XXXXXXX)
  CHECKOUT_URL: 'https://pay.kiwify.com/fZB6zva', // checkout França (EUR), antigo BR: pay.kiwify.com.br/Vf6sJnV
  // 2) Google Form para salvar os leads (deixe vazio para não salvar)
  //    action = https://docs.google.com/forms/d/e/<ID>/formResponse
  LEAD_FORM: {
    action: '',
    fields: { etapa: '', nome: '', nascimento: '', email: '', telefone: '', padrao: '' } // entry.xxxxx
  },
  PRECO: '9,90',          // exibido como "9,90 €"
  PRECO_CHEIO: '',        // preço riscado: na França (lei Omnibus) só pode ser o menor preço REAL dos últimos 30 dias. Vazio = não mostra riscado.
  MOEDA: 'EUR',           // moeda enviada ao Pixel
  WHATSAPP: '5531995618248',
  // Upsell "Comment l'oublier en 10 étapes" (página de resultado e ele-voltar.html).
  // Sem link, o botão abre o WhatsApp com uma mensagem pronta.
  CHECKOUT_UPSELL: 'https://pay.kiwify.com/KEmoeQ3', // checkout França (EUR), antigo BR: pay.kiwify.com.br/nGmckGX
  UPSELL_PRECO: '19,90',
  // Pixel da Meta (Facebook/Instagram Ads)
  PIXEL_ID: '1182893744227762'
};

/* ---------- Pixel da Meta ---------- */
(function(){
  if (!window.CONFIG.PIXEL_ID || window.fbq) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/fr_FR/fbevents.js');
  fbq('init', window.CONFIG.PIXEL_ID);
  fbq('track', 'PageView');
})();
// Dispara um evento do Pixel sem quebrar a página se o Pixel estiver bloqueado
window.rastrear = function(evento, dados){ try { window.fbq && fbq('track', evento, dados || {}); } catch(e){} };

/* ---------- utilidades ---------- */
const MA = {};
MA.limpa = s => (s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z ]/g,'');
MA.reduz = n => { while(n>9) n = String(n).split('').reduce((a,b)=>a+ +b,0); return n||9; };
MA.valorLetra = c => ((c.charCodeAt(0)-65)%9)+1; // tabela pitagórica
MA.primeiroNome = n => { const p=(n||'').trim().split(/\s+/)[0]||''; return p.charAt(0).toUpperCase()+p.slice(1).toLowerCase(); };

MA.calcula = function(nome, nascimento){ // nascimento = 'AAAA-MM-DD'
  const letras = MA.limpa(nome).replace(/ /g,'').split('');
  const expressao = MA.reduz(letras.reduce((a,c)=>a+MA.valorLetra(c),0));
  const [a,m,d] = nascimento.split('-').map(Number);
  const destino = MA.reduz((String(a)+String(m)+String(d)).split('').reduce((x,y)=>x+ +y,0));
  const amor = MA.reduz(expressao + destino);
  // ano pessoal e janelas favoráveis (meses pessoais 2 e 6 = vibração do amor)
  const hoje = new Date();
  const janelas = [];
  for(let i=0;i<12;i++){
    const dt = new Date(hoje.getFullYear(), hoje.getMonth()+i, 1);
    const anoP = MA.reduz(d + m + String(dt.getFullYear()).split('').reduce((x,y)=>x+ +y,0));
    const mesP = MA.reduz(anoP + dt.getMonth()+1);
    if(mesP===2||mesP===6) janelas.push({dt, mesP});
  }
  const anoPessoal = MA.reduz(d + m + String(hoje.getFullYear()).split('').reduce((x,y)=>x+ +y,0));
  const letrasAfinidade = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(c=>MA.valorLetra(c)===amor);
  return { expressao, destino, amor, anoPessoal, janelas, letrasAfinidade, perfil: MA.PERFIS[amor] };
};

MA.mesNome = dt => dt.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});

/* ---------- 9 perfis do par compatível ---------- */
MA.PERFIS = {
 1:{titulo:'Le Protecteur Déterminé', cor:['#e9c98b','#b8743a'],
   essencia:'Un homme d’action, qui sait ce qu’il veut et qui ne joue pas avec les sentiments de celle qu’il choisit. Il ne reste pas sur la réserve : quand il décide, c’est vous qu’il choisit.',
   traços:['Allure assurée, regard direct, une présence qu’on remarque dès qu’il entre dans une pièce','Indépendant, travailleur, avec des objectifs clairs','Parle peu de ses sentiments, mais les prouve par ses actes','Aime régler les problèmes de ceux qu’il aime'],
   ama:'Il aime en protégeant. Il voudra vous savoir en sécurité, se souviendra de ce dont vous aviez besoin, apparaîtra quand vous ne l’attendez pas — mais il a besoin de sentir que vous admirez l’homme qu’il est.',
   reconhecer:'Il attirera votre attention par une conversation sur l’avenir et les projets, pas par des compliments vides. Il apparaît souvent au travail, lors d’une formation ou par l’intermédiaire d’un proche.',
   cuidado:'Ne confondez pas le Protecteur avec le contrôleur. Le vrai vous donne de la sécurité et de la liberté ; le faux vous donne de la jalousie et des reproches.'},
 2:{titulo:'Le Partenaire Sensible', cor:['#f2a7b8','#9b4f7a'],
   essencia:'Un homme doux, qui écoute vraiment et qui vous voit tout entière. Avec lui, vous n’avez pas besoin de mendier de l’attention — elle vient d’elle-même.',
   traços:['Sourire calme, voix posée, présence rassurante','Attentif aux détails, se souvient des dates et des petites choses','Loyal, attaché à sa famille et à ses vieilles amitiés','Évite les disputes et préfère le dialogue'],
   ama:'Il aime en prenant soin des détails : le message du matin, le « tu es bien rentrée ? », le café comme vous l’aimez. C’est le genre d’amour qui répare ce que les autres ont brisé.',
   reconhecer:'Il arrive souvent discrètement — quelqu’un qui était déjà là et que vous n’aviez jamais remarqué. Le lien naît de longues conversations, sans précipitation.',
   cuidado:'Il ne se bat pas pour votre attention face aux hommes bruyants. Si vous ne regardez que ceux qui vous rendent anxieuse, vous le laisserez passer.'},
 3:{titulo:'Le Charmeur Solaire', cor:['#ffd38a','#e87a96'],
   essencia:'Un homme joyeux, bavard, qui apporte de la légèreté à vos journées. Avec lui, l’amour retrouve sa saveur.',
   traços:['Sourire facile et un vrai sens de l’humour','Créatif, aime la musique, les voyages et la nouveauté','Sociable, entouré de nombreux amis','Exprime ce qu’il ressent avec des mots'],
   ama:'Il aime en vous faisant rire et en vous sortant de la routine. Surprises, sorties différentes, messages drôles. À ses côtés, vous vous sentez à nouveau vivante.',
   reconhecer:'Il apparaît lors de soirées, chez des amis ou dans des situations inattendues. L’alchimie est immédiate — la conversation coule comme si vous vous connaissiez déjà.',
   cuidado:'Le vrai Charmeur tient parole. S’il ne fait que charmer puis disparaît, ce n’est pas lui — c’est la répétition de votre schéma.'},
 4:{titulo:'L’Homme Port d’Attache', cor:['#a8d5ba','#3f7a62'],
   essencia:'Stable, fiable, constant. Le genre d’homme qui fait ce qu’il dit et dit ce qu’il fait. Avec lui, l’anxiété laisse place à la paix.',
   traços:['Apparence soignée, style discret','Organisé, sérieux avec l’argent et les engagements','Patient, préfère construire pas à pas','Attaché à son foyer, à la routine et à la famille'],
   ama:'Il aime en construisant. Il ne promet pas la lune au premier rendez-vous, mais il est toujours là au dixième, au centième. C’est de l’amour vrai, sans montagnes russes.',
   reconhecer:'Le rapprochement est progressif. Il vous montrera qui il est avec le temps — et vous réaliserez que vous ne vous êtes jamais sentie aussi sereine avec quelqu’un.',
   cuidado:'Après tant de déceptions, le calme peut ressembler à un « manque d’alchimie ». Ce n’en est pas un. C’est de la santé émotionnelle.'},
 5:{titulo:'L’Aventurier Passionné', cor:['#f7b267','#c0392b'],
   essencia:'Intense, curieux, plein de vie. Un homme qui vous réveille et vous invite à vivre ce que vous n’avez jamais vécu.',
   traços:['Énergie magnétique, regard intense','Aime la liberté, les voyages et les expériences','Intelligent, apprend vite, peut parler de tout','Spontané et passionné'],
   ama:'Il aime avec passion et présence. Quand il est avec vous, il est entièrement là. Le secret avec lui, c’est d’être partenaires : l’aventure à deux, pas la cage.',
   reconhecer:'Il surgit souvent dans les moments de changement de votre vie — un voyage, une nouvelle ville, un nouveau travail, une nouvelle passion.',
   cuidado:'Vous méritez l’aventurier qui vous inclut dans ses projets, pas celui qui vous fait attendre entre deux aventures.'},
 6:{titulo:'L’Âme Sœur', cor:['#f2a7b8','#e9c98b'],
   essencia:'Le 6 est la vibration la plus forte de l’amour en numérologie. C’est l’homme qui veut une famille, un foyer et quelqu’un à chérir — et qui veut être chéri en retour.',
   traços:['Tendre, affectueux, aime le contact','Responsable, adore les enfants et les animaux','Romantique à l’ancienne','Juste, défend ceux qu’il aime'],
   ama:'Il aime avec dévotion. Il vous présentera vite à sa famille, voudra faire des projets à deux et vous fera sentir choisie chaque jour.',
   reconhecer:'Il arrive souvent par la famille, des amis communs ou des lieux de foi et de communauté. On a l’impression de « se retrouver ».',
   cuidado:'Il donne beaucoup — et attend la réciprocité. Il ne s’agit pas de vous effacer à nouveau : il s’agit de prendre soin l’un de l’autre.'},
 7:{titulo:'Le Sage Profond', cor:['#b8a9e8','#4b3a8f'],
   essencia:'Réservé, intelligent, mystérieux. Un homme qui ne s’ouvre pas à n’importe qui — mais quand il s’ouvre, c’est pour toujours.',
   traços:['Regard observateur, tempérament plutôt calme','Aime lire, apprendre, réfléchir','Spirituel ou très rationnel','Fidèle et sélectif'],
   ama:'Il aime en profondeur. Des conversations jusqu’au bout de la nuit, une complicité intellectuelle, un amour qui va au-delà de l’apparence.',
   reconhecer:'Il apparaît dans des lieux de savoir ou de calme : formations, librairies, retraites, communautés en ligne autour d’une passion commune.',
   cuidado:'Il a besoin d’espace pour réfléchir. La distance n’est pas du désintérêt — mais des silences répétés sans explication sont un signal d’alerte.'},
 8:{titulo:'Le Bâtisseur Ambitieux', cor:['#e9c98b','#5a2140'],
   essencia:'Ambitieux, sûr de lui, qui a réussi ou qui est en train de réussir. Un homme qui admire les femmes fortes et qui veut une partenaire à sa hauteur.',
   traços:['Élégant, allure de leader','Concentré sur sa carrière et ses réussites','Généreux avec ceux qu’il aime','Pragmatique et décidé'],
   ama:'Il aime en prospérant à deux. Il voudra partager ses réussites, vous emmener découvrir de nouveaux lieux et construire un patrimoine et une histoire à deux.',
   reconhecer:'Il apparaît dans des milieux professionnels, d’affaires ou de développement personnel. Il remarque votre force avant votre apparence.',
   cuidado:'Le pouvoir sans respect, c’est de l’ego. Le vrai 8 vous traite comme une partenaire de vie, pas comme un trophée.'},
 9:{titulo:'Le Romantique Généreux', cor:['#f2a7b8','#7a3b69'],
   essencia:'Bienveillant, mûr, avec un cœur immense. Un homme qui a lui aussi connu la douleur et qui sait donc reconnaître la valeur d’un amour vrai.',
   traços:['Regard doux, présence réconfortante','Humain, aide les autres sans rien attendre en retour','Artiste ou très sensible','Émotionnellement mûr'],
   ama:'Il aime avec abandon et pardon. Il comprend vos cicatrices parce qu’il a les siennes. C’est l’amour qui referme les cycles.',
   reconhecer:'Le lien arrive souvent après une fin importante dans votre vie — comme si l’univers faisait de la place pour lui.',
   cuidado:'Il ne vient pas pour être sauvé, ni pour vous sauver. Il vient pour faire le chemin avec vous.'}
};

/* ---------- padrões de decepção (vindo do quiz) ---------- */
MA.PADROES = {
  indisponivel:{nome:'Le Piège de l’Homme Indisponible', txt:'Vous avez tendance à vous attacher à des hommes émotionnellement fermés — et vous passez la relation à essayer de leur « ouvrir la porte ». Cela vient de la croyance que l’amour doit se mériter à force d’efforts. Ce n’est pas le cas.'},
  some:{nome:'Le Cycle du Coup de Foudre et du Silence', txt:'Vous êtes attirée par l’intensité du début : beaucoup d’attention, beaucoup de promesses… puis le silence. Votre cœur confond l’anxiété avec la passion. Le bon amour est constant, pas des montagnes russes.'},
  controle:{nome:'Le Schéma du Contrôle Déguisé en Attention', txt:'Vous avez déjà confondu jalousie et reproches avec des preuves d’amour. Après vous être si souvent sentie mal aimée, le moindre contrôle ressemblait à de l’intérêt. Le vrai amour vous apporte à la fois sécurité et liberté.'},
  acomodado:{nome:'Le Schéma de la Femme qui Porte la Relation', txt:'Vous finissez aux côtés d’hommes passifs et vous prenez le rôle de celle qui règle tout, prend soin de tout et porte tout. Avec le temps, vous vous épuisez et vous vous sentez seule, même à deux.'}
};
MA.ENTREGA = {
  rapido:'Vous vous donnez vite parce que vous avez beaucoup d’amour à offrir. L’ajustement : le laisser montrer sa constance avant de tout lui montrer.',
  testa:'Vous testez avant de faire confiance — c’est votre protection après les blessures. L’ajustement : observer ses actes, plutôt que d’inventer des épreuves.',
  anula:'Vous avez tendance à vous effacer pour que la relation tienne. L’ajustement : vous rappeler que celui qui vous aime veut vous voir entière, pas plus petite.',
  foge:'Vous fuyez quand vous sentez que vous allez vous attacher. L’ajustement : comprendre que la peur n’est pas un signal de danger — parfois, c’est juste la nouveauté qui arrive.'
};

/* ---------- retrato simbólico (SVG gerado) ---------- */
MA.retrato = function(n){
  const [c1,c2] = MA.PERFIS[n].cor;
  let estrelas=''; for(let i=0;i<26;i++){const x=(i*73+n*31)%320,y=(i*41+n*17)%400,r=((i*7)%3)*0.6+0.4; estrelas+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.3+((i*13)%7)/10}"/>`;}
  return `<svg class="portrait" viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait symbolique du profil ${MA.PERFIS[n].titulo}">
  <defs><radialGradient id="g${n}" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="${c1}" stop-opacity=".9"/><stop offset=".55" stop-color="${c2}" stop-opacity=".55"/><stop offset="1" stop-color="#1a0f1f"/></radialGradient>
  <linearGradient id="s${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0f1f" stop-opacity=".95"/><stop offset="1" stop-color="#2a1430"/></linearGradient></defs>
  <rect width="320" height="400" fill="url(#g${n})"/>${estrelas}
  <path fill="url(#s${n})" d="M160 92c-30 0-52 24-52 58 0 22 8 40 20 52 4 4 6 9 6 15v10c0 6-4 11-10 13-38 12-78 30-90 62-4 12-6 26-6 40v58h264v-58c0-14-2-28-6-40-12-32-52-50-90-62-6-2-10-7-10-13v-10c0-6 2-11 6-15 12-12 20-30 20-52 0-34-22-58-52-58z"/>
  <path d="M110 118c10-26 34-40 56-38 26 2 44 20 46 46-14-10-34-14-52-12-18 2-34 0-50 4z" fill="#140a18" opacity=".9"/>
  <text x="160" y="380" text-anchor="middle" font-family="Playfair Display,serif" font-size="20" fill="${c1}">${n}</text>
  </svg>`;
};

/* ---------- foto ilustrativa conforme a idade dela ---------- */
MA.faixa = function(nasc){
  const [a,m,d]=nasc.split('-').map(Number), h=new Date();
  let idade=h.getFullYear()-a; if(h.getMonth()+1<m||(h.getMonth()+1===m&&h.getDate()<d)) idade--;
  return idade<30?'ate-29-anos':idade<40?'30-a-39-anos':idade<50?'40-a-49-anos':'50-anos-ou-mais';
};
MA.foto = function(nasc, amor){
  const lista=(window.IMAGENS||{})[MA.faixa(nasc)]||[];
  return lista.length ? lista[(amor-1)%lista.length] : null;
};
// retorna HTML da foto (ou o retrato SVG se ainda não houver fotos)
MA.imagemPerfil = function(nasc, amor){
  const src=MA.foto(nasc,amor);
  return src ? `<img class="portrait" src="${src}" alt="Portrait illustratif du profil ${MA.PERFIS[amor].titulo}" style="aspect-ratio:4/5;object-fit:cover">` : MA.retrato(amor);
};

/* ---------- salvar lead (Google Form, padrão iframe) ---------- */
MA.salvaLead = function(dados){
  const f = CONFIG.LEAD_FORM; if(!f.action) return;
  let ifr = document.getElementById('lead-ifr');
  if(!ifr){ ifr=document.createElement('iframe'); ifr.name=ifr.id='lead-ifr'; ifr.style.display='none'; document.body.appendChild(ifr); }
  const form=document.createElement('form'); form.action=f.action; form.method='POST'; form.target='lead-ifr'; form.style.display='none';
  Object.keys(f.fields).forEach(k=>{ if(f.fields[k] && dados[k]!=null){ const i=document.createElement('input'); i.name=f.fields[k]; i.value=dados[k]; form.appendChild(i);} });
  document.body.appendChild(form); form.submit(); setTimeout(()=>form.remove(),2000);
};

MA.guarda = (k,v)=>{ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
MA.le = k=>{ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };

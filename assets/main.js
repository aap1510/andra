import { createClient } from './supabase-client.js';

const apiUrl = "https://jzqgudmvquokizvgehow.supabase.co/functions/v1/andra-api";
const demoMode = false;
const supabase = createClient("https://jzqgudmvquokizvgehow.supabase.co", "sb_publishable_eAPW_Kg8SLYpL43JVe104Q__qvEbyDU", {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
const logo = '/assets/logo.png';
const states = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
const stateNames = { AC:'Acre', AL:'Alagoas', AP:'Amapá', AM:'Amazonas', BA:'Bahia', CE:'Ceará', DF:'Distrito Federal', ES:'Espírito Santo', GO:'Goiás', MA:'Maranhão', MT:'Mato Grosso', MS:'Mato Grosso do Sul', MG:'Minas Gerais', PA:'Pará', PB:'Paraíba', PR:'Paraná', PE:'Pernambuco', PI:'Piauí', RJ:'Rio de Janeiro', RN:'Rio Grande do Norte', RS:'Rio Grande do Sul', RO:'Rondônia', RR:'Roraima', SC:'Santa Catarina', SP:'São Paulo', SE:'Sergipe', TO:'Tocantins' };
const regions = { Norte:['AC','AP','AM','PA','RO','RR','TO'], Nordeste:['AL','BA','CE','MA','PB','PE','PI','RN','SE'], 'Centro-Oeste':['DF','GO','MT','MS'], Sudeste:['ES','MG','RJ','SP'], Sul:['PR','RS','SC'] };
let existingValidation = null;
let loginMarkup;
const app = document.querySelector('#app');
const codeCountdowns = new Map();

function shell(){
  app.innerHTML = `
    <header class="site-head"><a class="brand" href="#inicio"><img src="${logo}" alt="ANDRA"><svg class="brand-name" viewBox="0 0 300 88" role="img" aria-label="Associação Nacional de Defesa e Representação dos Apostadores"><g fill="currentColor" text-anchor="middle"><text x="150" y="22" font-size="23" textLength="296" lengthAdjust="spacingAndGlyphs">ASSOCIAÇÃO NACIONAL DE</text><text x="150" y="50" font-size="23" textLength="296" lengthAdjust="spacingAndGlyphs">DEFESA E REPRESENTAÇÃO</text><text x="150" y="84" font-size="32" textLength="296" lengthAdjust="spacingAndGlyphs">DOS APOSTADORES</text></g></svg></a><nav><a href="#proposta">A iniciativa</a><a href="#mobilizacao">Mobilização</a><a href="#duvidas">Dúvidas</a><button id="loginOpen" class="button button-outline">Área do interessado</button></nav><button class="menu-toggle" aria-label="Abrir navegação">☰</button></header>
    <main id="inicio">${demoMode?'<div class="demo-banner"><b>Prévia local de demonstração</b><span>Nenhum dado digitado aqui é enviado ou salvo. Use somente dados fictícios.</span></div>':''}
      <section class="hero"><div class="hero-copy"><span class="eyebrow"><i></i> EM FASE DE ORGANIZAÇÃO E MOBILIZAÇÃO NACIONAL</span><h1>O futuro das apostas online no Brasil também precisa da sua voz.</h1><p>Estamos construindo a ANDRA para unir os apostadores brasileiros, defender seus direitos e buscar representatividade nos debates e decisões que definirão o futuro das apostas online no país.</p><p>Faça parte, desde o início, de uma história que poderá mudar os rumos das apostas online no Brasil.</p><div class="hero-actions"><a class="button" href="#pre-cadastro">Quero fazer parte dessa história <span>→</span></a><span class="age-note"><b>18+</b> Participação gratuita e exclusiva para pessoas com 18 anos ou mais</span></div></div><div class="hero-mark"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="mark-people"><span></span><span></span><span></span><span></span><span></span></div><div class="mark-caption">DEFESA · REPRESENTAÇÃO · TRANSPARÊNCIA</div></div></section>
      <section id="mobilizacao" class="mobilization"><div class="section-title"><span class="eyebrow">PARTICIPAÇÃO NACIONAL</span><h2>A mobilização começa com a sua voz.</h2></div><section class="national-goal"><h3>Nossa primeira grande meta</h3>
<dl><div><dt>Interessados</dt><dd>1.000</dd></div><div><dt>Estados brasileiros</dt><dd>10</dd></div><div><dt>Interessados por estado</dt><dd>100</dd></div><div><dt>Estados com representantes</dt><dd>10</dd></div></dl>
<p>Estamos mobilizando apostadores de todo o Brasil para reunir pelo menos 100 interessados em cada um de 10 estados brasileiros, além de contar com representantes em pelo menos 10 estados.</p>
<p>Essa mobilização fortalecerá nossa representatividade e nossa capacidade de buscar participação nos debates junto ao STF, ao Congresso Nacional e às demais autoridades competentes. Pessoas de todos os estados brasileiros e do Distrito Federal poderão participar.</p>
<p>Essas são nossas metas estratégicas iniciais, e não requisitos legais que garantam automaticamente participação institucional.</p></section><div class="stats-card"><div class="stats-total"><span>Interessados em todo o Brasil</span><strong id="total">—</strong><small id="statsUpdated">Carregando dados oficiais...</small></div><div class="stats-columns"><div><h3>Participação por estado</h3><div id="stateStats" class="bar-list"></div></div><div><h3>Distribuição regional</h3><div id="regionStats" class="region-grid"></div></div><div><h3>Top 10 de indicações</h3><div id="referralTopStats" class="referral-top-list"></div></div></div><p class="privacy-line">O painel apresenta apenas dados agregados e codinomes autorizados. Nenhuma outra informação pessoal é exibida.</p></div><div class="hero-actions"><a class="button" href="#pre-cadastro">Quero fazer parte dessa história <span aria-hidden="true">→</span></a></div></section>
      <section id="proposta" class="manifesto"><div class="manifesto-label">POR QUE A ANDRA?</div><div><h2>Representação independente, participação gratuita e compromisso permanente.</h2>
<p>A ANDRA está sendo construída para unir os apostadores brasileiros, defender seus direitos, fortalecer a proteção dos consumidores e promover relações mais justas e transparentes com as plataformas de apostas.</p>
<p>Nossa estrutura já está preparada para garantir gratuidade total e permanente aos futuros associados, durante esta fase de mobilização e após a constituição formal da associação.</p>
<p class="free-highlight"><strong>Sem mensalidades. Sem anuidades. Sem taxas. Sem qualquer custo para participar.</strong></p>
<p>Acreditamos que o direito à representação não deve depender da condição financeira de ninguém. Nossa força estará na união, na participação e na representatividade dos apostadores brasileiros.</p>
<div class="pillars"><article><b>01</b><h3>Mobilização nacional e atuação institucional</h3><p>Unir os apostadores brasileiros para fortalecer nossa representatividade e buscar participação nos debates junto ao Supremo Tribunal Federal (STF) e ao Congresso Nacional, para que os interesses e as preocupações dos apostadores também sejam considerados nas decisões sobre o futuro das apostas online no Brasil.</p><p>Nossa prioridade imediata é construir uma representação nacional capaz de participar das discussões relacionadas às medidas que buscam proibir as apostas online no país.</p></article>
<article><b>02</b><h3>Defesa dos direitos dos apostadores</h3><p>Defender os direitos dos apostadores diante de práticas abusivas, bloqueios injustificados de contas, retenção de valores, dificuldades de saque e outros problemas nas relações com as plataformas de apostas.</p></article>
<article><b>03</b><h3>Regulamentação justa e responsável</h3><p>Contribuir para a construção e o aprimoramento de uma regulamentação equilibrada, que considere os direitos dos apostadores, a proteção dos consumidores e as responsabilidades das plataformas de apostas.</p></article>
<article><b>04</b><h3>Transparência, segurança e integridade</h3><p>Defender regras claras, operações transparentes, proteção dos dados pessoais e mecanismos eficientes de prevenção e combate a fraudes, manipulações e práticas desleais.</p></article>
<article><b>05</b><h3>Informação e jogo responsável</h3><p>Promover informação de qualidade, conscientização sobre os riscos das apostas, prevenção ao jogo problemático e proteção de menores de idade, contribuindo para um ambiente mais seguro e responsável.</p></article>
<article><b>06</b><h3>Representação independente e permanente</h3><p>Construir uma entidade nacional independente, democrática, sem fins lucrativos e totalmente gratuita para seus associados, com atuação contínua na defesa dos interesses dos apostadores, na realização de estudos e na elaboração de propostas de melhoria para o setor.</p></article></div></div></section>
      <section id="pre-cadastro" class="signup-section"><div class="signup-intro"><span class="eyebrow">MANIFESTAÇÃO DE INTERESSE</span><h2>Faça parte da construção da ANDRA.</h2>
<p>Seu cadastro é totalmente gratuito e representa sua manifestação de interesse em integrar a futura associação, contribuindo desde agora para nossa mobilização nacional.</p>
<p>Após a fundação da ANDRA, não será necessário realizar um novo cadastro. Serão solicitados apenas os documentos necessários à formalização da sua condição de associado, conforme o estatuto.</p>
<p class="free-highlight"><strong>Sua participação será sempre gratuita, sem mensalidades, anuidades, taxas ou qualquer outro custo.</strong></p>
<p>Faça parte dessa história desde o início e ajude a construir uma representação nacional para os apostadores brasileiros.</p>
<p>Enquanto a associação não estiver formalmente constituída, o cadastro não estabelece vínculo associativo nem concede direitos exclusivos dos associados.</p><div class="guarantee"><span>18+</span><p><b>Exclusivo para maiores de 18 anos.</b><br>A idade será verificada ao preencher seus dados corretamente.</p></div></div><form id="signupForm" class="form-card" autocomplete="off"><div class="form-heading"><h3>Cadastramento</h3><span>Etapa <b id="stepNumber">1</b> de 5</span></div><div class="steps"><i class="active"></i><i></i><i></i><i></i><i></i></div><div id="formAlert" class="alert" hidden></div><section data-step="1"><div class="contact-code-note"><p>O Turbo Tiger é o agente de IA que auxilia a ANDRA e envia seus códigos de validação por e-mail e WhatsApp.</p>
<p>Os e-mails são enviados pelo domínio <strong>@turbotiger.com.br</strong>. Caso não receba a mensagem, verifique sua caixa de spam.</p>
<p>Pelo mesmo WhatsApp em que receber seus códigos, você poderá conversar com o agente, tirar dúvidas e acompanhar o crescimento da mobilização nacional, a organização da ANDRA e os debates no STF e no Congresso Nacional sobre o futuro das apostas online no Brasil.</p>
<p><strong>Nunca compartilhe sua senha ou seus códigos de segurança durante as conversas.</strong></p></div><label>E-mail<input id="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="emailFormatHint"><small id="emailFormatHint" class="field-note" aria-live="polite"></small></label><label class="check"><input id="ageAccept" type="checkbox" required><span>Confirmo que tenho 18 anos ou mais.</span></label><p class="field-note">A partir da confirmação do e-mail, a ANDRA salva os dados validados a cada etapa. Se você interromper o cadastro, enviaremos um lembrete por e-mail após 24 horas. Os dados do cadastro incompleto serão apagados após 7 dias sem avanço. <a href="/privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.</p><div class="otp-row"><button id="sendEmailCode" type="button" class="button button-outline">Solicitar código para validar seu e-mail</button><input id="emailCode" inputmode="numeric" maxlength="6" placeholder="Código" aria-describedby="emailCodeHint" aria-label="Código de confirmação do e-mail"></div><small id="emailCodeHint" class="field-note code-hint" aria-live="polite"></small><button id="existingEmailLogin" class="text-button" type="button" hidden>Acessar a Área do interessado</button></section>
<section data-step="2" hidden>${whatsAppFields(false)}</section>
<section data-step="3" hidden><label>CPF<input id="cpf" inputmode="numeric" autocomplete="off" placeholder="000.000.000-00" maxlength="14" required></label><label>Data de nascimento<input id="birth" type="date" required></label><div class="field-note"><p>Seu CPF e sua data de nascimento serão conferidos por meio do Serpro (Serviço Federal de Processamento de Dados), empresa pública federal, de forma segura e sigilosa.</p><p>Essa validação é necessária para confirmar sua identidade e maioridade, evitar cadastros duplicados e garantir a legitimidade da nossa mobilização nacional.</p><p>Após a validação, seus dados serão armazenados pela ANDRA com acesso restrito, respeitando a Lei Geral de Proteção de Dados (LGPD), e não serão divulgados publicamente.</p></div><div id="identityAlert" class="alert" role="status" hidden></div><button class="button full" id="validateBtn" type="button">Validar dados <span>→</span></button></section>
<section data-step="4" hidden><label>Nome completo<input id="fullName" readonly autocomplete="name" required maxlength="160"></label><label>Estado<select id="state" required><option value="">Selecione</option>${states.map(s=>`<option value="${s}">${s} — ${stateNames[s]}</option>`).join('')}</select><small id="stateAuto" class="field-note" hidden>Estado preenchido pelo DDD. Você pode alterá-lo se morar em outro estado.</small></label><label>Cidade<input id="city" maxlength="100" required list="cityOptions" autocomplete="off" disabled><datalist id="cityOptions"></datalist><small id="cityHint" class="field-note" aria-live="polite">Selecione o estado primeiro.</small></label><label>Codinome<input id="codinome" aria-describedby="nicknameStatus" minlength="6" maxlength="15" autocomplete="nickname" placeholder="6 a 15 caracteres" required><small class="field-note">Use no mínimo 6 e no máximo 15 caracteres. São permitidos letras, números, ponto e sublinhado. <span id="nicknameStatus" aria-live="polite"></span></small></label><label class="check"><input id="showReferralRank" type="checkbox"><span>Autorizo a exibição pública do meu codinome e do número de indicações concluídas no Top 10 da ANDRA.</span></label><label>Crie sua senha<span class="password-input-wrap"><input id="newPassword" type="password" autocomplete="off" minlength="6" maxlength="10" required aria-describedby="passwordRules"><button class="password-toggle" type="button" data-password-target="newPassword" aria-label="Mostrar senha" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label><small id="passwordRules" class="field-note" aria-live="polite">A senha deve conter pelo menos 6 caracteres, uma letra maiúscula, uma minúscula, um número e um símbolo (!@#$%^&amp;*).</small><label>Confirme sua senha<span class="password-input-wrap"><input id="confirmPassword" type="password" autocomplete="off" minlength="6" maxlength="10" required aria-describedby="passwordMatch"><button class="password-toggle" type="button" data-password-target="confirmPassword" aria-label="Mostrar senha" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span><small id="passwordMatch" class="field-note" aria-live="polite"></small></label><label class="check"><input id="legalAccept" type="checkbox" required><span>Li e aceito o <a href="/termo.html" target="_blank">Termo de Manifestação de Interesse</a>, a <a href="/privacidade.html" target="_blank">Política de Privacidade</a> e os <a href="/termos.html" target="_blank">Termos de Uso</a>.</span></label><button class="button full" id="createAccount" type="submit" disabled>Concluir cadastro</button></section><section data-step="5" hidden class="complete"><div class="complete-icon">✓</div><h3>Cadastro concluído</h3><p id="completeText">Sua manifestação de interesse foi registrada. Acesse sua área para acompanhar sua participação.</p></section></form></section>
      <section id="duvidas" class="faq"><span class="eyebrow">TRANSPARÊNCIA</span><h2>Conheça a ANDRA e esclareça suas dúvidas.</h2><div class="faq-grid"><article><h3>A ANDRA já está formalmente constituída?</h3><p>Ainda não. Estamos em fase de organização e mobilização nacional, reunindo pessoas interessadas em construir uma associação independente, sem fins lucrativos e dedicada à defesa e representação dos apostadores brasileiros.</p></article>
<article><h3>Qual é nossa primeira grande missão?</h3><p>Mobilizar os apostadores brasileiros para buscar participação nos debates junto ao Supremo Tribunal Federal (STF) e ao Congresso Nacional, defendendo o direito dos apostadores de serem ouvidos nas decisões sobre o futuro das apostas online no Brasil.</p></article>
<article><h3>Qual é a nossa meta inicial?</h3><p>Reunir pelo menos 100 interessados em cada um de 10 estados brasileiros, totalizando no mínimo 1.000 participantes, além de contar com representantes em pelo menos 10 estados.</p></article>
<article><h3>Preciso morar em algum estado específico para participar?</h3><p>Não. Pessoas de todos os estados brasileiros e do Distrito Federal podem participar da mobilização.</p></article>
<article><h3>O cadastro me torna associado?</h3><p>Nesta etapa, você estará registrando sua manifestação de interesse em integrar a futura associação e participando diretamente da sua construção.</p><p>A formalização da condição de associado ocorrerá após a constituição da ANDRA, conforme as disposições do estatuto. Não será necessário realizar um novo cadastro. Serão solicitados apenas os documentos necessários à formalização da sua condição de associado.</p></article>
<article><h3>Haverá algum custo para ser associado?</h3><p><strong>Não. A gratuidade será total e permanente.</strong> Nossa estrutura já está preparada para garantir que os futuros associados não tenham qualquer custo, mesmo após a constituição formal da associação. Não haverá mensalidades, anuidades, taxas de cadastro, adesão ou manutenção, contribuições obrigatórias ou qualquer outra cobrança obrigatória.</p></article>
<article><h3>A ANDRA continuará atuando após os debates sobre a proibição das apostas?</h3><p>Sim. Nossa proposta é construir uma associação permanente, dedicada à defesa dos direitos dos apostadores, à representação institucional, ao aprimoramento da regulamentação, à transparência das plataformas e à promoção do jogo responsável.</p></article>
<article><h3>Por que preciso informar meu CPF e minha data de nascimento?</h3><p>Esses dados são conferidos por meio do Serpro para validar sua identidade, confirmar sua maioridade e evitar cadastros duplicados, garantindo maior legitimidade à nossa mobilização nacional.</p></article>
<article><h3>Como meus dados serão utilizados?</h3><p>Seus dados serão utilizados para validar e administrar sua participação, permitir o acesso à sua área individual e produzir estatísticas coletivas sobre a mobilização nacional, conforme nossa <a href="/privacidade.html">Política de Privacidade</a> e a Lei Geral de Proteção de Dados (LGPD).</p></article>
<article><h3>Meus dados pessoais serão divulgados publicamente?</h3><p>O painel público apresenta estatísticas coletivas de participação, sem divulgar seu CPF, nome civil, e-mail, telefone ou data de nascimento. No ranking de indicações, somente o codinome e a quantidade de indicações poderão ser divulgados mediante autorização.</p></article>
<article><h3>O que é o Turbo Tiger?</h3><p>O Turbo Tiger é o agente de inteligência artificial que auxilia a ANDRA, realizando o envio dos códigos de validação por e-mail e WhatsApp e oferecendo informações relacionadas à iniciativa.</p></article>
<article><h3>Como posso acompanhar o andamento da ANDRA?</h3><p>Acompanhe a mobilização pelo site e pela sua área individual. O agente Turbo Tiger já atende pelo mesmo número de WhatsApp que envia os códigos de validação <a href="https://wa.me/5517997545225" target="_blank" rel="noopener noreferrer">(17) 99754-5225</a>, se precisar falar com um atendente humano, é só pedir que ele lhe direcionará. Você pode tirar dúvidas e acompanhar informações sobre a organização da associação e os debates no STF e no Congresso Nacional.</p></article>
<article><h3>Preciso indicar outras pessoas para participar?</h3><p>Não. As indicações são totalmente voluntárias e representam uma forma de contribuir para o crescimento da nossa mobilização nacional.</p></article>
<article><h3>A ANDRA é uma casa de apostas?</h3><p>Não. A ANDRA não realiza, recebe ou intermedeia apostas. Nosso propósito é defender direitos, promover informação e construir uma representação independente dos apostadores brasileiros.</p></article>
<article><h3>Como posso contribuir para essa iniciativa?</h3><p>Registre sua manifestação de interesse, compartilhe a iniciativa com outras pessoas e acompanhe nossa mobilização.</p><p><strong>Cada novo participante fortalece nossa representatividade. Juntos, podemos ajudar a construir uma nova história para os apostadores brasileiros.</strong></p></article></div></section>
    </main><footer><div class="footer-links"><a href="/termo.html">Termo de manifestação</a><a href="/privacidade.html">Privacidade</a><a href="/termos.html">Termos de Uso</a></div></footer>
    <dialog id="loginDialog"><form method="dialog" class="dialog-close"><button aria-label="Fechar">×</button></form><div id="loginContent"><span class="eyebrow">ÁREA INDIVIDUAL</span><h2>Acesse sua participação</h2><form id="loginForm"><label>E-mail<input type="email" id="loginEmail" required autocomplete="email"></label><label>Senha<input type="password" id="loginPassword" required autocomplete="current-password"></label><button class="button full">Entrar</button><button id="forgotPassword" type="button" class="text-button">Esqueci minha senha</button><p id="loginAlert" class="alert" hidden></p></form></div></dialog>`;
  loginMarkup = document.querySelector("#loginContent").innerHTML;
  const dialog=document.querySelector('#loginDialog');
  const closeButton=dialog.querySelector('.dialog-close button');
  async function closeArea(event){
    event.preventDefault();
    if(closeButton.disabled)return;
    closeButton.disabled=true;
    try {
      if(supabase){
        const {error}=await supabase.auth.signOut({scope:'local'});
        if(error)throw error;
      }
      existingValidation=null;
      dialog.close();
      document.querySelector('#loginContent').innerHTML=loginMarkup;
    } catch {
      let notice=dialog.querySelector('.logout-error');
      if(!notice){notice=document.createElement('p');notice.className='logout-error';notice.setAttribute('role','alert');dialog.append(notice);}
      notice.textContent='Não foi possível encerrar a sessão. Tente fechar novamente.';
    } finally {closeButton.disabled=false;}
  }
  dialog.querySelector('.dialog-close').onsubmit=closeArea;
  dialog.addEventListener('cancel',closeArea);
  wire();
}
function showAlert(el, text, bad=true){el.textContent=text;el.hidden=false;el.classList.toggle('success',!bad);}
function startCodeCountdown(buttonId,hintId,inputId,seconds,channel){
 const button=document.querySelector('#'+buttonId),hint=document.querySelector('#'+hintId),input=document.querySelector('#'+inputId),initialLabel=button.dataset.initialLabel||button.textContent;
 button.dataset.initialLabel=initialLabel;
 const old=codeCountdowns.get(buttonId);if(old)clearInterval(old);
 const duration=Math.max(1,Number(seconds)||0),deadline=Date.now()+duration*1000;
 button.disabled=true;input.value='';input.hidden=false;input.disabled=false;
 const update=()=>{const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!remaining){clearInterval(timer);codeCountdowns.delete(buttonId);button.disabled=false;button.textContent=channel==='WhatsApp'?'Reenviar código':initialLabel;if(channel==='WhatsApp'){input.value='';input.disabled=true;hint.textContent='';}return;}const minutes=Math.ceil(remaining/60),mm=String(Math.floor(remaining/60)).padStart(2,'0'),ss=String(remaining%60).padStart(2,'0');button.textContent=channel==='WhatsApp'?`Expira em ${minutes} minuto${minutes===1?'':'s'}`:`Código enviado — expira em ${minutes} min (${mm}:${ss})`;};
 update();const timer=setInterval(update,1000);codeCountdowns.set(buttonId,timer);
}
async function api(action,payload={},token=''){
  if(!apiUrl) throw new Error('O serviço da ANDRA ainda não está configurado.');
  const response=await fetch(apiUrl,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify({action,...payload})});
  const data=await response.json().catch(()=>({})); if(!response.ok||data.ok===false) throw new Error((data.message||'Não foi possível concluir esta etapa.').replaceAll('pré-cadastro','cadastro')); return data;
}
 function validCpf(v){const n=v.replace(/\D/g,'');if(n.length!==11||/^([0-9])\1+$/.test(n))return false;for(let t=9;t<11;t++){let sum=0;for(let i=0;i<t;i++)sum+=Number(n[i])*(t+1-i);const d=(sum*10)%11%10;if(d!==Number(n[t]))return false;}return true;}
function validEmail(value){const text=String(value||'').trim();if(text.length>160)return false;const at=text.indexOf('@');if(at<1||text.indexOf('@',at+1)!==-1)return false;const local=text.slice(0,at),domain=text.slice(at+1);return !!local&&!!domain&&!local.startsWith('.')&&!local.endsWith('.')&&!local.includes('..')&&/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)&&!domain.startsWith('.')&&!domain.endsWith('.')&&!domain.includes('..')&&domain.includes('.')&&!/(^|\.)-/.test(domain)&&!/-(\.|$)/.test(domain)&&/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(domain);}
const dddState={'11':'SP','12':'SP','13':'SP','14':'SP','15':'SP','16':'SP','17':'SP','18':'SP','19':'SP','21':'RJ','22':'RJ','24':'RJ','27':'ES','28':'ES','31':'MG','32':'MG','33':'MG','34':'MG','35':'MG','37':'MG','38':'MG','41':'PR','42':'PR','43':'PR','44':'PR','45':'PR','46':'PR','47':'SC','48':'SC','49':'SC','51':'RS','53':'RS','54':'RS','55':'RS','61':'DF','62':'GO','63':'TO','64':'GO','65':'MT','66':'MT','67':'MS','68':'AC','69':'RO','71':'BA','73':'BA','74':'BA','75':'BA','77':'BA','79':'SE','81':'PE','82':'AL','83':'PB','84':'RN','85':'CE','86':'PI','87':'PE','88':'CE','89':'PI','91':'PA','92':'AM','93':'PA','94':'PA','95':'RR','96':'AP','97':'AM','98':'MA','99':'MA'};
const validDdds=new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '));
function validBrazilPhone(value){const n=String(value||'').replace(/\D/g,'');return n.length===11&&n[2]==='9'&&validDdds.has(n.slice(0,2));}
function passwordChecks(value){return {length:value.length>=6&&value.length<=10,upper:/[A-Z]/.test(value),lower:/[a-z]/.test(value),number:/\d/.test(value),symbol:/[!@#$%^&*]/.test(value)};}
function passwordValid(value){return Object.values(passwordChecks(value)).every(Boolean);}
function normalizeLocationRow(row){const c=row||{};return {name:String(c.nome||c.cidade||c.nome_cidade||'').trim(),uf:String(c.uf||c.estado_uf||'').trim().toUpperCase(),ibge:String(c.ibge||c.codigo_ibge||c.cidade_ibge||'').trim(),idCity:String(c.id_cidade||c.cod_cidade||c.codigo_cidade||'').trim(),idState:String(c.id_estado||c.cod_estado||c.codigo_estado||'').trim()};}
function yearsOld(value){const d=new Date(`${value}T12:00:00`),now=new Date();let n=now.getFullYear()-d.getFullYear();if(now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))n--;return Number.isFinite(d.getTime())?n:-1;}
function bindCpfMask(cpf){
  cpf.addEventListener('input',()=>{let v=cpf.value.replace(/\D/g,'').slice(0,11);cpf.value=v.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');});
}
function wire(){
  const sections=[...document.querySelectorAll('[data-step]')], indicators=[...document.querySelectorAll('.steps i')];let verified=false,validationId='',selectedCity=null,cityTimer=null,cityRequest=0;
 const ageAccept=document.querySelector('#ageAccept');
 let attempt=crypto.randomUUID(), identityGeneration=0, step=1;
 function draftApi(action, payload) {
   return api('draft-'+action,{...payload,attempt,adult:ageAccept.checked,ref:new URLSearchParams(location.search).get('ref')||''});
 }
 function setStep(n){if(n===1)document.querySelector('#validateBtn').textContent='Validar dados →';step=n;sections.forEach(x=>x.hidden=Number(x.dataset.step)!==n);indicators.forEach((x,i)=>x.classList.toggle('active',i<n));document.querySelector('#stepNumber').textContent=n;}
  const cpf=document.querySelector('#cpf');bindCpfMask(cpf);
 for(const section of sections){
   const n=Number(section.dataset.step);
   if(n<2 || n>4)continue;
   const back=document.createElement('button');
   back.type='button';back.className='text-button';back.textContent='← Voltar';
   back.onclick=()=>{
     identityGeneration++;
     validateButton.disabled=false;
     document.querySelector('#formAlert').hidden=true;
     setStep(ageAccept.checked?n-1:1);
   };
   section.prepend(back);
 }
 for(const [id,next,confirmed] of [['email',2,()=>verifiedEmail],['phone',3,()=>verifiedPhone]]){
   const section=document.getElementById(id).closest('section');
   const forward=document.createElement('button');
   forward.type='button';forward.className='text-button';forward.textContent='Continuar →';forward.hidden=true;
   forward.onclick=()=>{if(confirmed())setStep(next)};
   section.append(forward);
   new MutationObserver(()=>{forward.hidden=section.hidden || !confirmed()}).observe(section,{attributes:true,attributeFilter:['hidden']});
   document.getElementById(id).addEventListener('input',()=>{forward.hidden=true});
 }
 const birthField=document.querySelector('#birth'), validateButton=document.querySelector('#validateBtn');
 function clearPersonalFields(){
   for(const id of ['fullName','codinome','city','newPassword','confirmPassword'])document.getElementById(id).value='';
   for(const id of ['showReferralRank','legalAccept'])document.getElementById(id).checked=false;
   checkNickname();
   updatePasswordRules();
   updatePasswordMatch();
 }
 function invalidateIdentity() {
   document.querySelector('#identityAlert').hidden=true;
   identityGeneration++;
   verified=false;
   validationId='';
   existingValidation=null;
   document.querySelector('#fullName').value='';
   validateButton.disabled=false;
   if(step===4){clearPersonalFields();setStep(3);}
 }
 cpf.addEventListener('input',invalidateIdentity);
 birthField.addEventListener('input',invalidateIdentity);
 validateButton.onclick=async()=>{
   const alert=document.querySelector('#identityAlert'), birth=birthField.value, number=cpf.value.replace(/\D/g,'');
   alert.hidden=true;
   if(!ageAccept.checked){validateButton.textContent='Validar dados →';setStep(1);email.focus();return;}
   if(step!==3)return;
   if(!validCpf(number)){showAlert(alert,'Informe um CPF válido.');return;}
   if(!birth || !birthField.validity.valid){showAlert(alert,'Informe uma data de nascimento válida.');return;}
   const generation=++identityGeneration;
   validateButton.disabled=true;
   try {
     const r=await draftApi('validate-cpf',{cpf:number,birth_date:birth});
     if(generation!==identityGeneration)return;
     if(r.existing_login){
       existingValidation={cpf:number,birth_date:birth,validation_id:r.validation_id,ref:r.ref};
       openLogin();
       showAlert(document.querySelector('#loginAlert'),'Você já possui cadastro no aplicativo Turbo Tiger! Entre com seu e-mail e senha do aplicativo para confirmar sua participação na ANDRA.',false);
       return;
     }
     if(!r.valid||!r.validation_id)throw new Error('Validação indisponível.');
     document.querySelector('#fullName').value=r.full_name;
     validationId=r.validation_id;
     verified=true;
     setStep(4);
     if(nickname.value)checkNickname();
     updateSubmitEligibility();
   }catch(e){
     if(generation!==identityGeneration)return;
     if(yearsOld(birth)<18 && e.message.includes('descartados')){
       email.dispatchEvent(new Event('input'));
       ageAccept.checked=false;
       ageAccept.dispatchEvent(new Event('change'));
       setStep(3);
       validateButton.textContent='Recomeçar pelo e-mail';
     }
     showAlert(alert,e.message);
   }finally{if(generation===identityGeneration)validateButton.disabled=false;}
 };
    const email=document.querySelector('#email'),emailHint=document.querySelector('#emailFormatHint'),emailCode=document.querySelector('#emailCode'),emailCodeHint=document.querySelector('#emailCodeHint');
    let emailGeneration=0,previousPhone='',verifiedEmail='',emailCodeAttempt='',emailVerifying=false;
    email.addEventListener('blur',()=>{const v=email.value.trim(),normalized=v.toLowerCase();if(normalized&&verifiedEmail===normalized){emailHint.textContent='E-mail validado!';emailHint.dataset.state='valid';return;}emailHint.textContent=!v?'':validEmail(v)?'Formato de e-mail aceitável.':'Formato inválido. Confira o endereço (ex.: nome@dominio.com).';emailHint.dataset.state=!v?'':validEmail(v)?'neutral':'invalid';});
    email.addEventListener('input',()=>{emailGeneration++;emailVerifying=false;clearInterval(codeCountdowns.get('sendEmailCode'));codeCountdowns.delete('sendEmailCode');const btn=document.querySelector('#sendEmailCode');btn.parentElement.classList.remove('contact-verified');btn.disabled=!ageAccept.checked || !validEmail(email.value);btn.textContent='Solicitar código para validar seu e-mail';document.querySelector('#formAlert').hidden=true;emailCode.disabled=true;{verifiedEmail='';emailCode.value='';emailCodeHint.textContent='';emailHint.textContent='';emailHint.dataset.state='';}emailCodeAttempt='';
      attempt=crypto.randomUUID();
      clearPersonalFields();
      invalidateIdentity();
      resetWhatsAppVerification();
      previousPhone=phone.value='';
      stateSelect.value='';stateSelect.dispatchEvent(new Event('change'));lastDetectedDdd='';dddHint.textContent='';
      cpf.value=birthField.value='';
      document.querySelector('#existingEmailLogin').hidden=true;
      setStep(1);
    });
    const phone=document.querySelector('#phone'),dddHint=document.querySelector('#dddHint'),waCode=document.querySelector('#waCode'),waCodeHint=document.querySelector('#waCodeHint'),waSendButton=document.querySelector('#sendCode'),stateSelect=document.querySelector('#state');
    let settingStateFromDdd=false,dddManuallyOverridden=false,lastDetectedDdd='',verifiedPhone='',phoneCodeAttempt='',phoneVerifying=false,phoneSendTimer=0,phoneAttemptedValue='',phoneSending=false,phoneRequestGeneration=0;
    const initialWaButtonText=waSendButton.textContent,waIdleButtonText='Aguardando número…';
    waSendButton.disabled=true;waSendButton.textContent=waIdleButtonText;waCode.disabled=true;waCode.hidden=true;
    function resetWhatsAppVerification(){waSendButton.parentElement.classList.remove('contact-verified');clearInterval(codeCountdowns.get('sendCode'));codeCountdowns.delete('sendCode');phoneVerifying=false;document.querySelector('#formAlert').hidden=true;verifiedPhone='';phoneCodeAttempt='';waCode.value='';waCodeHint.textContent='';waCode.disabled=true;waCode.hidden=true;dddHint.dataset.state='';waSendButton.disabled=true;waSendButton.textContent=waIdleButtonText;phoneAttemptedValue='';phoneRequestGeneration++;if(phoneSendTimer)window.clearTimeout(phoneSendTimer);phoneSending=false;}
    phone.addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,11),ddd=d.slice(0,2),formatted=d.length>2?`(${ddd}) ${d.slice(2,7)}${d.length>7?'-'+d.slice(7):''}`:d;if(d===previousPhone)return;previousPhone=d;if(step>=3)clearPersonalFields();invalidateIdentity();if(step>=2)setStep(2);cpf.value=birthField.value="";resetWhatsAppVerification();e.target.value=formatted;dddHint.dataset.state='';if(ddd.length<2){lastDetectedDdd='';dddManuallyOverridden=false;dddHint.textContent='';}else if(validDdds.has(ddd)){if(ddd!==lastDetectedDdd){lastDetectedDdd=ddd;dddManuallyOverridden=false;}if(!dddManuallyOverridden&&stateSelect.value!==dddState[ddd]){settingStateFromDdd=true;stateSelect.value=dddState[ddd];stateSelect.dispatchEvent(new Event('change'));settingStateFromDdd=false;}const regionText='DDD '+ddd+' - '+stateNames[dddState[ddd]];dddHint.textContent=regionText;if(validBrazilPhone(d)){dddHint.textContent=regionText;waSendButton.disabled=true;waSendButton.textContent='Verificando…';const phoneValue=d;if(phoneAttemptedValue!==phoneValue){if(phoneSendTimer)window.clearTimeout(phoneSendTimer);phoneSendTimer=window.setTimeout(()=>requestWhatsAppCode(true),650);}}}else{lastDetectedDdd=ddd;dddHint.textContent='DDD não reconhecido. Confira os dois primeiros dígitos.';}});
    phone.addEventListener('blur',()=>{const d=phone.value.replace(/\D/g,'');if(!d){dddHint.textContent='';dddHint.dataset.state='';return;}const ddd=d.slice(0,2),uf=dddState[ddd];if(!uf){dddHint.textContent=`DDD ${ddd} não reconhecido.`;dddHint.dataset.state='invalid';return;}if(d.length!==11){dddHint.textContent=`DDD ${ddd} - ${stateNames[uf]}`;dddHint.dataset.state='invalid';return;}if(d[2]!=='9'){dddHint.textContent=`DDD ${ddd} - ${stateNames[uf]}`;dddHint.dataset.state='invalid';return;}if(!verifiedPhone){dddHint.textContent=`DDD ${ddd} - ${stateNames[uf]}`;dddHint.dataset.state='neutral';}});
    function finishCodeVerification(button, field) {
      clearInterval(codeCountdowns.get(button.id));
      codeCountdowns.delete(button.id);
      button.disabled = field.disabled = true;
      button.parentElement.classList.add('contact-verified');
    }
    async function verifyEnteredCode(channel){const isEmail=channel==='email',field=isEmail?emailCode:waCode,hint=isEmail?emailCodeHint:waCodeHint,target=isEmail?email.value.trim().toLowerCase():phone.value.replace(/\D/g,''),attempt=field.value.replace(/\D/g,'');const generation=isEmail?emailGeneration:phoneRequestGeneration;const current=()=>generation===(isEmail?emailGeneration:phoneRequestGeneration);field.value=attempt.slice(0,6);if(field.value.length!==6)return;if(!ageAccept.checked || (!isEmail&&!verifiedEmail))return;const already=isEmail?verifiedEmail===target:verifiedPhone===target;if(already)return;const lastAttempt=isEmail?emailCodeAttempt:phoneCodeAttempt;if(attempt===lastAttempt)return;if(isEmail){emailCodeAttempt=attempt;if(emailVerifying)return;emailVerifying=true;}else{phoneCodeAttempt=attempt;if(phoneVerifying)return;phoneVerifying=true;}hint.textContent='Conferindo o código…';hint.dataset.state='';let result={};try{if(demoMode){if(attempt!=='123456')throw new Error(`O código do ${isEmail?'e-mail':'WhatsApp'} está incorreto.`);}else result=await draftApi(isEmail?'email-verify-code':'whatsapp-verify-code',isEmail?{email:target,code:attempt}:{phone:target,code:attempt});if(!current()||step!==(isEmail?1:2)||(isEmail?email.value.trim().toLowerCase():phone.value.replace(/\D/g,''))!==target)return;if(isEmail){verifiedEmail=target;emailHint.textContent='E-mail validado!';emailHint.dataset.state='valid';}else{verifiedPhone=target;const ddd=target.slice(0,2),uf=dddState[ddd];dddHint.textContent=`WhatsApp validado!`;dddHint.dataset.state='valid';}finishCodeVerification(isEmail ? emailButton : waSendButton, field);hint.textContent='';hint.dataset.state='valid';
      setStep(isEmail?2:3);
      if(isEmail){phone.focus();}
      else{
        if(result.cpf && result.birth_date){cpf.value=result.cpf;cpf.dispatchEvent(new Event('input'));birthField.value=result.birth_date;}
        cpf.focus();
      }
      updateSubmitEligibility();}catch(error){if(!current())return;hint.textContent=/incorreto|inválido/i.test(error.message)?'Código inválido, verifique!':error.message;hint.dataset.state='invalid';}finally{if(current()){
        if(isEmail)emailVerifying=false;else phoneVerifying=false;
        if(field.value.length===6 && field.value!==attempt && !field.disabled){
          if(isEmail)emailCodeAttempt='';else phoneCodeAttempt='';
          verifyEnteredCode(channel);
        }
      }}}
    emailCode.addEventListener('input',()=>{emailCodeAttempt='';emailCodeHint.textContent='';emailCodeHint.dataset.state='';emailCode.value=emailCode.value.replace(/\D/g,'').slice(0,6);if(emailCode.value.length===6)verifyEnteredCode('email');});
    waCode.addEventListener('input',()=>{phoneCodeAttempt='';waCodeHint.textContent='';waCodeHint.dataset.state='';waCode.value=waCode.value.replace(/\D/g,'').slice(0,6);if(waCode.value.length===6)verifyEnteredCode('whatsapp');});
   stateSelect.addEventListener('change',()=>{document.querySelector('#stateAuto').hidden=!settingStateFromDdd;if(!settingStateFromDdd)dddManuallyOverridden=true;selectedCity=null;cityRequest++;window.clearTimeout(cityTimer);window.__andraCities=[];const city=document.querySelector('#city');city.value='';city.disabled=!stateSelect.value;document.querySelector('#cityOptions').replaceChildren();document.querySelector('#cityHint').textContent=city.disabled?'Selecione o estado primeiro.':'Digite para buscar e selecione uma cidade da lista.';});
  const cityInput=document.querySelector('#city');cityInput.addEventListener('input',()=>{const uf=document.querySelector('#state').value,query=cityInput.value.trim(),exact=(window.__andraCities||[]).find(x=>x.uf===uf&&x.name.toLocaleLowerCase('pt-BR')===query.toLocaleLowerCase('pt-BR'));window.clearTimeout(cityTimer);cityRequest++;document.querySelector('#cityOptions').replaceChildren();if(exact){selectedCity=exact;document.querySelector('#cityHint').textContent=`${exact.name} — ${uf}, selecionada do cadastro oficial.`;return;}selectedCity=null;const seq=cityRequest;if(!uf||query.length<2){document.querySelector('#cityHint').textContent=uf?'Digite pelo menos 2 letras para buscar.':'Selecione o estado primeiro.';return;}document.querySelector('#cityHint').textContent='Buscando cidades…';cityTimer=window.setTimeout(async()=>{try{if(!supabase)throw new Error('localização indisponível');const {data,error}=await supabase.rpc('espera_cidades_uf_rpc',{p_uf:uf,p_busca:query,p_limite:40});if(error)throw error;const rows=(data?.cidades||[]).map(normalizeLocationRow).filter(x=>x.name&&x.uf===uf&&/^\d{7}$/.test(x.ibge));if(seq!==cityRequest)return;window.__andraCities=rows;const list=document.querySelector('#cityOptions');rows.forEach(x=>{const option=document.createElement('option');option.value=x.name;list.append(option);});document.querySelector('#cityHint').textContent=rows.length?'Selecione uma cidade apresentada na lista.':`Nenhuma cidade encontrada para ${uf}.`;}catch{if(seq===cityRequest)document.querySelector('#cityHint').textContent='Não foi possível carregar as cidades agora. Tente novamente.';}},260);});
  cityInput.addEventListener('change',()=>{window.clearTimeout(cityTimer);cityRequest++;const uf=document.querySelector('#state').value,typed=cityInput.value.trim().toLocaleLowerCase('pt-BR');selectedCity=(window.__andraCities||[]).find(x=>x.uf===uf&&x.name.toLocaleLowerCase('pt-BR')===typed)||null;document.querySelector('#cityOptions').replaceChildren();document.querySelector('#cityHint').textContent=selectedCity?`${selectedCity.name} — ${uf}, selecionada do cadastro oficial.`:'Selecione uma cidade retornada pela lista.';});

    async function requestWhatsAppCode(automatic=false){if(phoneSending || !verifiedEmail || !ageAccept.checked)return;const value=phone.value.replace(/\D/g,'');if(!validBrazilPhone(value)){phone.dispatchEvent(new Event('blur'));return;}if(phoneSendTimer)window.clearTimeout(phoneSendTimer);phoneAttemptedValue=value;const requestGeneration=++phoneRequestGeneration;phoneSending=true;waSendButton.disabled=true;waSendButton.textContent='Verificando…';waCode.value='';waCodeHint.textContent='';phoneCodeAttempt='';try{let result;if(demoMode){result={expires_in_seconds:180};waCodeHint.textContent='Demonstração: use o código 123456. Nenhuma mensagem foi enviada.';}else result=await draftApi('whatsapp-send-code',{phone:value});if(requestGeneration!==phoneRequestGeneration||phone.value.replace(/\D/g,'')!==value)return;verifiedPhone='';const ddd=value.slice(0,2),uf=dddState[ddd];dddHint.textContent=`DDD ${ddd} - ${stateNames[uf]}`;dddHint.dataset.state='neutral';waCode.hidden=false;waCode.disabled=false;waSendButton.dataset.initialLabel=initialWaButtonText;startCodeCountdown('sendCode','waCodeHint','waCode',result.expires_in_seconds||180,'WhatsApp');}catch(error){if(requestGeneration!==phoneRequestGeneration||phone.value.replace(/\D/g,'')!==value)return;const message=error.message;dddHint.textContent=message;dddHint.dataset.state='invalid';waCode.hidden=true;waCode.disabled=true;const unregistered=message.includes('não está cadastrado no WhatsApp'),duplicate=message.includes('já está associado a um cadastro');waSendButton.disabled=unregistered||duplicate;waSendButton.textContent=unregistered?'Número não localizado':duplicate?'Já cadastrado':'Reenviar código';if(!automatic&&!waSendButton.disabled)showAlert(document.querySelector('#formAlert'),message);}finally{if(requestGeneration===phoneRequestGeneration)phoneSending=false;}}
   const emailButton=document.querySelector('#sendEmailCode');
   emailCode.disabled=emailButton.disabled=true;
   ageAccept.addEventListener('change',()=>{
     if(!ageAccept.checked)email.dispatchEvent(new Event('input'));
     emailButton.disabled=!ageAccept.checked || !validEmail(email.value) || Boolean(verifiedEmail) || codeCountdowns.has(emailButton.id);
   });
   document.querySelector('#existingEmailLogin').onclick=()=>{
     openLogin();
     document.querySelector('#loginEmail').value=email.value.trim();
   };
   emailButton.onclick=async()=>{
     if(!ageAccept.checked || !validEmail(email.value)){email.dispatchEvent(new Event('blur'));return;}
     const generation=++emailGeneration;
     verifiedEmail=emailCode.value=emailCodeHint.textContent=emailCodeAttempt='';
     emailVerifying=false;
     email.dispatchEvent(new Event('blur'));
     updateSubmitEligibility();
     emailButton.disabled=emailCode.disabled=true;
     try {
       const result=demoMode?{}:await draftApi('email-send-code',{email:email.value.trim().toLowerCase()});
       if(generation!==emailGeneration)return;
       startCodeCountdown('sendEmailCode','emailCodeHint','emailCode',result.expires_in_seconds||480,'e-mail');
       emailCode.focus();
       if(demoMode)emailCodeHint.textContent='Demonstração: use 123456.';
     } catch(error){
       if(generation!==emailGeneration)return;
       document.querySelector('#existingEmailLogin').hidden=!/já existe esse e-mail|já está associado/i.test(error.message);
       emailCodeHint.textContent=error.message;
       emailCodeHint.dataset.state='invalid';
       emailButton.disabled=false;
     }
   };
   waSendButton.onclick=()=>requestWhatsAppCode(false);
   const nickname = document.querySelector('#codinome');
   let nicknameTimer, nicknameVersion = 0;
   const status = document.querySelector('#nicknameStatus');
   const choices = document.createElement('div');
   nickname.closest('label').after(choices);
   function choice(text, action) {
     const button = document.createElement('button');
     button.type = 'button';
     button.className = 'button button-outline';
     button.textContent = text;
     button.onclick = action;
     choices.append(button);
   }
   function checkNickname() {
     const version = ++nicknameVersion, value = nickname.value;
     clearTimeout(nicknameTimer);
     choices.replaceChildren();
     nickname.classList.remove('nickname-valid');
     nickname.setCustomValidity('Confirme um codinome disponível.');
     status.textContent = '';
     status.style.color = 'inherit';
     updateSubmitEligibility();
     if (!/^[\p{L}\p{N}._]{6,15}$/u.test(value)) return;
     status.textContent = 'Verificando disponibilidade…';
     nicknameTimer = setTimeout(async () => {
       try {
         const result = await api('nickname-check', {codinome:value,validation_id:validationId});
         if (version !== nicknameVersion) return;
         if (result.available) {
           nickname.setCustomValidity('');
           nickname.classList.add('nickname-valid');
           status.style.color = '#176c38';
           status.textContent = 'Codinome válido e disponível.';
         } else {
           status.textContent = 'Esse codinome já existe ou é muito parecido com outro. Escolha uma alternativa.';
           for (const suggestion of result.suggestions) choice(suggestion, () => {
             nickname.value = suggestion;
             checkNickname();
           });
         }
       } catch (error) {
         if (version !== nicknameVersion) return;
         status.textContent = error.message;
         choice('Verificar novamente', checkNickname);
       }
       updateSubmitEligibility();
     }, 750);
   }
   nickname.addEventListener('input', checkNickname);
   const signupForm=document.querySelector('#signupForm'),passwordInput=document.querySelector('#newPassword'),confirmPassword=document.querySelector('#confirmPassword'),passwordRules=document.querySelector('#passwordRules'),passwordMatch=document.querySelector('#passwordMatch'),createAccount=document.querySelector('#createAccount');
   function updatePasswordRules(){renderPasswordRules(passwordInput,passwordRules);}
   function updatePasswordMatch(force=false){const confirmation=confirmPassword.value,ready=confirmation.length>=passwordInput.value.length;if(!confirmation){passwordMatch.textContent='';passwordMatch.dataset.state='';return;}if(!ready&&!force){passwordMatch.textContent='';passwordMatch.dataset.state='';return;}const matches=confirmation===passwordInput.value;passwordMatch.textContent=matches?'As senhas coincidem.':'As senhas não coincidem.';passwordMatch.dataset.state=matches?'valid':'invalid';}
   function updateSubmitEligibility(){const codinome=document.querySelector('#codinome').value.trim(),ready=nickname.validity.valid&&verified&&Boolean(document.querySelector('#fullName').value.trim())&&validEmail(email.value)&&verifiedEmail===email.value.trim().toLowerCase()&&validBrazilPhone(phone.value)&&verifiedPhone===phone.value.replace(/\D/g,'')&&Boolean(selectedCity)&&/^[\p{L}\p{N}._]{6,15}$/u.test(codinome)&&passwordValid(passwordInput.value)&&passwordInput.value===confirmPassword.value&&document.querySelector('#legalAccept').checked&&document.querySelector('#ageAccept').checked;createAccount.disabled=!ready;}
   passwordInput.addEventListener('focus',()=>passwordInput.setAttribute('autocomplete','off'));passwordInput.addEventListener('input',()=>{updatePasswordRules();updatePasswordMatch();updateSubmitEligibility();});confirmPassword.addEventListener('input',()=>{updatePasswordMatch();updateSubmitEligibility();});confirmPassword.addEventListener('blur',()=>updatePasswordMatch(true));
   bindPasswordToggles(document);
   signupForm.addEventListener('input',updateSubmitEligibility);signupForm.addEventListener('change',updateSubmitEligibility);updatePasswordRules();updateSubmitEligibility();
   document.querySelector('#signupForm').onsubmit=async e=>{e.preventDefault();const alert=document.querySelector('#formAlert');alert.hidden=true;if(!verified){showAlert(alert,'Valide seus dados primeiro.');return;}if(!validEmail(email.value)){email.focus();email.dispatchEvent(new Event('blur'));showAlert(alert,'Informe um e-mail válido.');return;}if(!validBrazilPhone(phone.value)){phone.focus();phone.dispatchEvent(new Event('blur'));showAlert(alert,'Informe um WhatsApp válido, com DDD e 11 dígitos.');return;}if(verifiedEmail!==email.value.trim().toLowerCase()){showAlert(alert,'Confirme o código do e-mail antes de concluir.');return;}if(verifiedPhone!==phone.value.replace(/\D/g,'')){showAlert(alert,'Confirme o código do WhatsApp antes de concluir.');return;}if(!selectedCity){showAlert(alert,'Selecione uma cidade retornada pelo cadastro de localidades.');return;}if(!passwordValid(passwordInput.value)){showAlert(alert,'A senha ainda não atende a todos os requisitos indicados.');return;}if(passwordInput.value!==document.querySelector('#confirmPassword').value){showAlert(alert,'As senhas não coincidem.');return;}const showReferralRank=document.querySelector('#showReferralRank').checked,codinome=document.querySelector('#codinome').value.trim();if(!/^[\p{L}\p{N}._]{6,15}$/u.test(codinome)){showAlert(alert,'Use um codinome de 6 a 15 caracteres, com letras, números, ponto ou sublinhado.');return;}if(!e.currentTarget.reportValidity())return;try{if(demoMode){document.querySelector('#completeText').textContent='Demonstração concluída. Nenhum dado foi enviado, salvo ou usado para criar uma conta.';setStep(5);return;}const emailValue=email.value.trim().toLowerCase(),phoneValue=phone.value.replace(/\D/g,'');const r=await draftApi('complete-registration',{cpf:cpf.value.replace(/\D/g,''),birth_date:document.querySelector('#birth').value,validation_id:validationId,email:emailValue,phone:phoneValue,password:passwordInput.value,state:selectedCity.uf,city:selectedCity.name,location:{ibge:selectedCity.ibge},codinome,show_referral_rank:showReferralRank,ref:new URLSearchParams(location.search).get('ref')||'',accepted:{terms_of_use_version:'1.1',term_version:'1.3',privacy_version:'1.5',term:document.querySelector('#legalAccept').checked,privacy:document.querySelector('#legalAccept').checked,age:document.querySelector('#ageAccept').checked}});if(r.session?.access_token&&supabase)await supabase.auth.setSession({access_token:r.session.access_token,refresh_token:r.session.refresh_token});document.querySelector('#completeText').textContent=`Sua posição é ${String(r.position).padStart(3,'0')}.`;setStep(5);await loadStats();}catch(error){showAlert(alert,error.message);}};
 document.querySelector('#loginOpen').onclick=openLogin;
 document.querySelector('.menu-toggle').onclick=()=>document.querySelector('.site-head nav').classList.toggle('open');
}
function openLogin() {
  document.querySelector('#loginContent').innerHTML=loginMarkup;
  wireLoginOnly();
  const dialog=document.querySelector('#loginDialog');
  if(!dialog.open) dialog.showModal();
}
function offerEnrollment(token) {
  const context=existingValidation;
  const content=document.querySelector('#loginContent');
  content.innerHTML=`<h2>Manifestação de interesse</h2><form id="existingEnroll">
    ${context?'':'<label>CPF<input name="cpf" placeholder="000.000.000-00" inputmode="numeric" required></label><label>Data de nascimento<input name="dob" type="date" required></label>'}
    <p>Para registrar seu interesse, a ANDRA usará o nome, CPF, nascimento, e-mail, WhatsApp, cidade e codinome do seu cadastro no Turbo Tiger. Se você usou um link de convite, a indicação será atribuída ao titular desse link. No acesso direto, a indicação será atribuída a Adriano Arantes Pacheco, responsável pela iniciativa.</p>
    <p><a href="/termo.html" target="_blank" rel="noopener">Termo de manifestação</a> · <a href="/privacidade.html" target="_blank" rel="noopener">Política de privacidade</a> · <a href="/termos.html" target="_blank" rel="noopener">Termos de uso</a></p>
    <label class="enroll-consent"><input name="rankConsent" type="checkbox" checked><span>Autorizo exibir meu codinome e a quantidade de indicações no Top 10 público, caso eu me classifique. Posso desmarcar esta opção e participar normalmente.</span></label>
    <label class="enroll-consent"><input type="checkbox" required><span>Tenho 18 anos ou mais, aceito os documentos acima e autorizo usar esses dados para registrar minha manifestação de interesse.</span></label>
    <button class="button full">Confirmar manifestação de interesse</button><p class="alert" hidden></p></form>`;
  const form=content.querySelector('form'),button=form.querySelector('button');
  if(form.elements.cpf) bindCpfMask(form.elements.cpf);
  form.onsubmit=async event=>{
    event.preventDefault(); button.disabled=true;
    try {
      let proof=context;
      if (!proof) {
        const cpf=form.elements.cpf.value.replace(/\D/g,''),birth_date=form.elements.dob.value;
        const result=await api('validate-cpf',{cpf,birth_date});
        if(!result.existing_login) throw new Error('Confira o CPF e o nascimento do titular do acesso.');
        proof={cpf,birth_date,validation_id:result.validation_id};
      }
      const profile=await api('join-existing',{...proof,accept:true,accept_version:'2',terms_of_use_version:'1.1',term_version:'1.3',privacy_version:'1.5',show_referral_rank:form.elements.rankConsent.checked,ref:proof.ref||new URLSearchParams(location.search).get('ref')||''},token);
      existingValidation=null;
      renderDashboard(profile,token);
      await loadStats();
    } catch(error) {
      existingValidation=null;
      showAlert(form.querySelector('.alert'),error.message);
      if (context) { offerEnrollment(token);showAlert(content.querySelector('.alert'),error.message); }
    } finally {button.disabled=false;}
  };
}
function wireLoginOnly(){document.querySelector('#loginForm').onsubmit=async e=>{e.preventDefault();const alert=document.querySelector('#loginAlert');try{if(!supabase)throw new Error('Autenticação não configurada.');const {data,error}=await supabase.auth.signInWithPassword({email:document.querySelector('#loginEmail').value,password:document.querySelector('#loginPassword').value});if(error?.code==='invalid_credentials'||/^invalid login credentials[.!]?$/i.test(error?.message||''))throw new Error('E-mail ou senha incorretos. Confira os dados e tente novamente.');if(error)throw error;const d=await api('profile',{},data.session.access_token);if(d.needs_consent)offerEnrollment(data.session.access_token);else renderDashboard(d,data.session.access_token);}catch(e){showAlert(alert,e.message);}};document.querySelector('#forgotPassword').onclick=wireForgotPassword;}
function renderPasswordRules(passwordInput,passwordRules){const c=passwordChecks(passwordInput.value),items=[['length','de 6 a 10 caracteres'],['upper','uma letra maiúscula'],['lower','uma letra minúscula'],['number','um número'],['symbol','um símbolo (!@#$%^&*)']];passwordRules.innerHTML=items.map(([key,label])=>`<span class="password-rule" data-valid="${c[key]}">${c[key]?'✓':'○'} ${label}</span>`).join(' · ');passwordRules.dataset.valid=String(Object.values(c).every(Boolean));}
function bindPasswordToggles(root){root.querySelectorAll('.password-toggle').forEach(toggle=>toggle.addEventListener('click',()=>{const target=document.getElementById(toggle.dataset.passwordTarget),show=target.type==='password';target.type=show?'text':'password';toggle.setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha');toggle.setAttribute('aria-pressed',String(show));target.focus();}));}
function wireForgotPassword(){document.querySelector('#loginContent').innerHTML=`<span class="eyebrow">RECUPERAÇÃO DE ACESSO</span><h2>Redefina sua senha</h2><form id="resetForm"><label>E-mail cadastrado<input type="email" id="resetEmail" required></label><div class="otp-row reset-code-row"><button class="button button-outline" id="resetSend" type="button">Enviar código</button><input id="resetCode" aria-label="Código recebido" placeholder="Código recebido" inputmode="numeric" autocomplete="one-time-code" required disabled hidden></div><label>Nova senha<span class="password-input-wrap"><input id="resetPassword" type="password" autocomplete="off" minlength="6" maxlength="10" required aria-describedby="resetPasswordRules"><button class="password-toggle" type="button" data-password-target="resetPassword" aria-label="Mostrar senha" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label><small id="resetPasswordRules" class="field-note">Mínimo de 6 caracteres, uma maiúscula, uma minúscula, um número e um símbolo (!@#$%^&amp;*).</small><button class="button full">Salvar nova senha</button><p id="resetAlert" class="alert" hidden></p><button type="button" id="backLogin" class="text-button">Voltar ao login</button></form>`;document.querySelector('#backLogin').onclick=openLogin;const alert=document.querySelector('#resetAlert'),resetPassword=document.querySelector('#resetPassword'),rules=document.querySelector('#resetPasswordRules');bindPasswordToggles(document.querySelector('#resetForm'));renderPasswordRules(resetPassword,rules);resetPassword.addEventListener('input',()=>renderPasswordRules(resetPassword,rules));
  const form=document.querySelector('#resetForm'), email=form.querySelector('#resetEmail');
  const send=form.querySelector('#resetSend'), code=form.querySelector('#resetCode'), save=form.querySelector('button.full');
  let generation=0, sentTo='';
  function clearCode(){
    sentTo='';code.value='';code.hidden=true;code.disabled=true;save.disabled=true;
  }
  clearCode();
  email.addEventListener('input',()=>{generation++;clearCode();send.disabled=false;alert.hidden=true;});
  send.onclick=async()=>{
    const target=email.value.trim().toLowerCase(), current=++generation;
    clearCode();alert.hidden=true;
    if(!validEmail(target)){showAlert(alert,'Informe um e-mail válido.');return;}
    send.disabled=true;
    try{
      await api('password-reset-send',{email:target});
      if(current!==generation || email.value.trim().toLowerCase()!==target)return;
      sentTo=target;code.hidden=false;code.disabled=false;save.disabled=false;
      showAlert(alert,'Código enviado para o e-mail informado.',false);code.focus();
    }catch(error){if(current===generation)showAlert(alert,error.message);}
    finally{if(current===generation)send.disabled=false;}
  };
  form.onsubmit=async e=>{e.preventDefault();if(!sentTo || sentTo!==email.value.trim().toLowerCase())return;if(!passwordValid(resetPassword.value)){showAlert(alert,'A senha ainda não atende a todos os requisitos.');return;}try{await api('password-reset-confirm',{email:document.querySelector('#resetEmail').value.trim().toLowerCase(),code:document.querySelector('#resetCode').value,password:resetPassword.value});showAlert(alert,'Senha atualizada. Você já pode entrar.',false);}catch(e){showAlert(alert,e.message);}};}
function renderDashboard(data,token){
  const link=data.referral_url||'';
  const first=(data.full_name||'').trim().split(/\s+/)[0].toLocaleLowerCase('pt-BR');
  const name=first.charAt(0).toLocaleUpperCase('pt-BR')+first.slice(1);
  const message='Conheça a ANDRA - Associação Nacional de Defesa e Representação dos Apostadores, uma iniciativa em fase de organização. Faça parte dessa história que poderá mudar os rumos das apostas online no Brasil.\nSe você tem 18 anos ou mais, registre seu interesse em participar pelo meu convite:';
  const invitation=message+'\n\n'+link;
  const mobile=navigator.userAgentData?.mobile || matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  let share=Boolean(mobile && navigator.share);
  document.querySelector('#loginContent').innerHTML=`<span class="eyebrow">MINHA ÁREA</span><h2>Olá${name?', '+escapeHtml(name):''}</h2><div class="member-number">${data.position ? 'Sua posição é '+String(data.position).padStart(3,'0') : 'Cadastro fora da lista de interessados ativos'}</div><div class="dashboard-stats"><span>Total de cadastrados na ANDRA</span><b>${data.total||0}</b></div><div class="dashboard-stats"><span>Cadastros indicados por você</span><b>${data.direct_referrals??0}</b></div><h3>Compartilhe o convite</h3><div class="invite-link">${escapeHtml(invitation)}</div><button id="copyInvite" class="button full" ${link?'':'disabled'}>${share?'Compartilhar link':'Copiar link'}</button><small id="inviteStatus" role="status"></small><details id="residenceEditor"><summary>Meus dados</summary><dl class="member-details"><dt>Nome completo</dt><dd>${escapeHtml(data.full_name)}</dd><dt>Codinome</dt><dd>${escapeHtml(data.codinome)}</dd><dt>E-mail de acesso</dt><dd>${escapeHtml(data.email)}</dd><dt>WhatsApp</dt><dd><span id="memberPhone">${mobileMask(data.whatsapp)}</span>${editPencil('phoneEdit','WhatsApp')}</dd></dl><div class="phone-editor" id="phoneEdit" hidden>${whatsAppFields(true)}</div><dl class="member-details"><dt>Residência</dt><dd><span id="currentResidence"></span>${editPencil('placeEdit','cidade e estado')}</dd></dl><form id="placeEdit" hidden><label>Estado<select name="uf">${states.map(uf=>`<option>${uf}</option>`).join('')}</select></label><label>Cidade<input name="query" list="memberCityOptions" autocomplete="off" placeholder="Digite o nome da cidade" maxlength="100"></label><datalist id="memberCityOptions"></datalist><button class="button full" disabled>Salvar alteração</button><p role="status"></p></form></details>`;
  const editor=document.querySelector('#residenceEditor');
  if(data.status==='valido')wireResidence(editor,data,token);
  else editor.hidden=true;
  const button=document.querySelector('#copyInvite'),status=document.querySelector('#inviteStatus');
  button.onclick=async()=>{
    status.textContent='';
    if(share){
      try{await navigator.share({text:invitation});}
      catch(error){
        if(error.name!=='AbortError'){
          share=false;button.textContent='Copiar link';
          status.textContent='O compartilhamento está indisponível. Toque em Copiar link para copiar o convite.';
        }
      }
      return;
    }
    try{await navigator.clipboard.writeText(invitation);status.textContent='Mensagem e link copiados!';}
    catch{status.textContent='Selecione e copie a mensagem e o link acima.';}
  };
}
function mobileMask(value){
  let n=String(value||'').replace(/\D/g,'');
  if(n.length===13 && n.startsWith('55'))n=n.slice(2);
  n=n.slice(0,11);
  return n.length<=2?n:'('+n.slice(0,2)+') '+n.slice(2,7)+(n.length>7?'-'+n.slice(7):'');
}
function editPencil(target,label){
  return `<button type="button" class="member-pencil" aria-controls="${target}" aria-expanded="false" aria-label="Editar ${label}" title="Editar ${label}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z"/></svg></button>`;
}
function whatsAppFields(edit){
  const phone=edit?'memberNewPhone':'phone', send=edit?'memberSendCode':'sendCode';
  const code=edit?'memberWaCode':'waCode', hint=edit?'memberWaHint':'waCodeHint', ddd=edit?'memberDddHint':'dddHint';
  return `<div class="whatsapp-verify-row"><label for="${phone}">${edit?'Novo WhatsApp':'WhatsApp'}<input id="${phone}" type="tel" autocomplete="tel" placeholder="(00) 00000-0000" required maxlength="16" aria-describedby="${ddd}"></label><button id="${send}" type="button" class="button button-outline">Solicitar código para validar seu WhatsApp</button><input id="${code}" inputmode="numeric" maxlength="6" placeholder="Código" aria-describedby="${hint}" aria-label="Código de confirmação do WhatsApp"></div><small id="${hint}" class="field-note code-hint" aria-live="polite"></small><small id="${ddd}" class="field-note whatsapp-hint" aria-live="polite"></small>`;
}
function wirePhoneChange(editor,token){
  const panel=editor.querySelector('#phoneEdit'),phone=panel.querySelector('input[type=tel]');
  const send=panel.querySelector('button'),code=panel.querySelector('[inputmode=numeric]');
  const hint=panel.querySelector('.code-hint'),ddd=panel.querySelector('.whatsapp-hint');
  let version=0,timer;
  function reset(){
    version++;clearTimeout(timer);clearInterval(codeCountdowns.get(send.id));codeCountdowns.delete(send.id);
    hint.textContent=ddd.textContent='';hint.dataset.state=ddd.dataset.state='';
    code.value='';code.hidden=code.disabled=true;send.hidden=false;send.disabled=true;send.textContent='Aguardando número…';
  }
  reset();
  function isCurrent(number){
    if(!number || number!==editor.querySelector('#memberPhone').textContent.replace(/\D/g,''))return false;
    send.disabled=true;send.textContent='Número atual';ddd.textContent='Este já é o seu WhatsApp cadastrado.';
    return true;
  }
  phone.oninput=()=>{
    reset();phone.value=mobileMask(phone.value);
    const n=phone.value.replace(/\D/g,''),prefix=n.slice(0,2),uf=dddState[prefix];
    if(isCurrent(n))return;
    if(prefix.length===2)ddd.textContent=uf?'DDD '+prefix+' - '+stateNames[uf]:'DDD não reconhecido. Confira os dois primeiros dígitos.';
    if(validBrazilPhone(n)){send.textContent='Verificando…';timer=setTimeout(requestCode,650);}
  };
  async function requestCode(){
    if(!panel.isConnected || panel.hidden || !editor.open || !panel.closest('dialog')?.open)return;
    const request=++version, number=phone.value.replace(/\D/g,'');
    if(isCurrent(number))return;
    send.disabled=true;send.textContent='Verificando…';code.value='';code.hidden=code.disabled=true;hint.textContent='';
    try{
      const result=await api('phone-change-send',{phone:number},token);
      if(request!==version || !panel.isConnected)return;
      ddd.dataset.state='neutral';ddd.textContent='DDD '+number.slice(0,2)+' - '+stateNames[dddState[number.slice(0,2)]];
      startCodeCountdown(send.id,hint.id,code.id,result.expires_in_seconds||180,'WhatsApp');
    }catch(e){
      if(request!==version)return;
      ddd.textContent=e.message;ddd.dataset.state='invalid';
      const missing=e.message.includes('não está cadastrado no WhatsApp'), taken=e.message.includes('já está associado a um cadastro');
      send.disabled=missing||taken;send.textContent=missing?'Número não localizado':taken?'Já cadastrado':'Reenviar código';
    }
  }
  send.onclick=requestCode;
  code.oninput=async()=>{
    code.value=code.value.replace(/\D/g,'').slice(0,6);hint.textContent='';
    if(code.value.length!==6)return;
    const request=version,number=phone.value.replace(/\D/g,'');
    code.readOnly=phone.readOnly=true;hint.dataset.state='';hint.textContent='Conferindo o código…';
    try{
      await api('phone-change-confirm',{phone:number,code:code.value},token);
      if(request!==version)return;
      reset();editor.querySelector('#memberPhone').textContent=mobileMask(number);
      send.hidden=true;ddd.dataset.state='valid';ddd.textContent='WhatsApp validado!';
    }catch(e){
      if(request!==version)return;
      hint.textContent=/incorreto|inválido/i.test(e.message)?'Código inválido, verifique!':e.message;hint.dataset.state='invalid';
    }finally{code.readOnly=phone.readOnly=false;}
  };
  new MutationObserver(()=>{if(panel.hidden){clearTimeout(timer);if(send.textContent==='Verificando…' && !code.readOnly){phone.value='';reset();}}}).observe(panel,{attributes:true,attributeFilter:['hidden']});
}
function wireResidence(editor,data,token){
  wirePhoneChange(editor,token);
  for(const pencil of editor.querySelectorAll('.member-pencil')){
    const panel=document.getElementById(pencil.getAttribute('aria-controls'));
    pencil.onclick=()=>{
      panel.hidden=!panel.hidden;
      pencil.setAttribute('aria-expanded',String(!panel.hidden));
      if(!panel.hidden)panel.querySelector('input,select').focus();
    };
  }
  const form=editor.querySelector('#placeEdit'),{uf,query}=form.elements;
  const save=form.querySelector('.button'),notice=form.querySelector('[role=status]'),list=form.querySelector('datalist');
  const current=editor.querySelector('#currentResidence');
  current.textContent=data.cidade+' — '+data.estado;
  uf.value=data.estado;
  let generation=0, rows=[], timer;
  const selection=()=>rows.find(item=>item.name.toLocaleLowerCase('pt-BR')===query.value.trim().toLocaleLowerCase('pt-BR'));
  function reset(){generation++;clearTimeout(timer);rows=[];list.replaceChildren();save.disabled=true;notice.textContent='';}
  uf.onchange=()=>{query.value='';reset();query.focus();};
  query.oninput=()=>{
    if(selection()){generation++;clearTimeout(timer);save.disabled=false;notice.textContent='';return;}
    reset();
    const version=generation, term=query.value.trim();
    if(term.length<2)return;
    timer=setTimeout(async()=>{
      try{
        const {data:result,error}=await supabase.rpc('espera_cidades_uf_rpc',{p_uf:uf.value,p_busca:term,p_limite:40});
        if(version!==generation)return;
        if(error)throw error;
        rows=(result?.cidades||[]).map(normalizeLocationRow).filter(row=>row.uf===uf.value);
        rows.forEach(row=>list.append(new Option(row.name,row.name)));
        save.disabled=!selection();
        notice.textContent=rows.length?'':'Nenhuma cidade encontrada.';
      }catch{if(version===generation)notice.textContent='Não foi possível buscar as cidades. Tente novamente.';}
    },260);
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    const row=selection();
    if(!row)return;
    for(const field of form.elements)field.disabled=true;
    try{
      const result=await api('update-residence',{state:row.uf,city:row.name,location:{ibge:row.ibge}},token);
      current.textContent=result.cidade+' — '+result.estado;
      query.value='';reset();notice.textContent='Residência atualizada.';loadStats();
    }catch(e){notice.textContent=e.message;}
    finally{uf.disabled=query.disabled=false;save.disabled=!selection();}
  };
}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function loadStats(){
 try{
  const d=await api('public-stats');
  document.querySelector('#total').textContent=Number(d.total||0).toLocaleString('pt-BR');
  document.querySelector('#statsUpdated').textContent='Atualizado agora';
  const rows=Object.entries(d.by_state||{}).sort((a,b)=>Number(b[1])-Number(a[1])||a[0].localeCompare(b[0]));
  const max=Math.max(1,...rows.map(x=>Number(x[1])));
  document.querySelector('#stateStats').innerHTML=rows.length?rows.map(([state,count])=>`<div class="bar-row"><span>${escapeHtml(state)}</span><b>${Number(count).toLocaleString('pt-BR')}</b><i><em style="width:${Math.max(2,Number(count)/max*100)}%"></em></i></div>`).join(''):'<p>Os primeiros dados aparecerão quando houver inscrições válidas.</p>';
  const regional=Object.entries(regions).map(([region,statesInRegion])=>[region,statesInRegion.reduce((total,state)=>total+Number(d.by_state?.[state]||0),0)]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  document.querySelector('#regionStats').innerHTML=regional.map(([region,count])=>`<div><span>${region}</span><b>${count.toLocaleString('pt-BR')}</b><small>${d.total?Math.round(count*100/d.total):0}% do total</small></div>`).join('');
  const leaders=Array.isArray(d.top_referrers)?d.top_referrers:[];
  document.querySelector('#referralTopStats').innerHTML=leaders.length?leaders.map((person,index)=>`<div class="referral-row"><strong>${index+1}</strong><span>${escapeHtml(person.codinome)}</span><b>${Number(person.indicacoes).toLocaleString('pt-BR')}<small> ${Number(person.indicacoes) === 1 ? 'indicação' : 'indicações'}</small></b></div>`).join(''):'<p>A lista aparecerá quando houver indicações concluídas com autorização para exibição.</p>';
 }catch{
  document.querySelector('#statsUpdated').textContent='Indicadores indisponíveis no momento.';
 }
}
function init(){shell();loadStats();}
init();











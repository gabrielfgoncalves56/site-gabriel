(function () {
  var S = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ic = function (n, cls) { return '<svg class="icon ' + (cls || '') + '"><use href="#i-' + n + '"/></svg>'; };

  /* WhatsApp por seção */
  $$('[data-wa]').forEach(function (a) { a.href = window.waLink(a.getAttribute('data-wa')); });

  /* contatos opcionais no rodapé */
  if (S.instagram) { var ig = $('.ig-link'); ig.href = 'https://instagram.com/' + S.instagram.replace('@', ''); ig.hidden = false; }
  if (S.email) { var ml = $('.mail-link'); ml.href = 'mailto:' + S.email; ml.hidden = false; }
  $('#ano').textContent = new Date().getFullYear();

  /* menu mobile */
  var btn = $('.menu-btn'), nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* header / botão flutuante */
  var header = $('.header'), fab = $('#fab');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    fab.classList.toggle('show', y > 520);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Exemplos ---------- */
  var QR = '<svg class="qr"><use href="#i-qrfill"/></svg>';
  var stars = '<div class="stars">' + [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('') + '</div>';
  function ph(label) { return '<div class="ph">' + ic('cam') + '<em>' + label + '</em></div>'; }
  function google(nome, cat, foto, chips) {
    return '<div class="mk mk-g">' + ph(foto) + '<b>' + nome + '</b>' + stars + '<small>' + cat + ' · Anápolis, GO</small><div class="chips">' +
      chips.map(function (c, i) { return '<span class="chip' + (i === 0 ? ' on' : '') + '">' + c + '</span>'; }).join('') + '</div></div>';
  }
  function site(url, titulo, sub, cta, tiles) {
    return '<div class="mk mk-site"><div class="mk-bar"><i></i><i></i><i></i><span>' + url + '</span></div>' +
      '<div class="mk-hero"><b>' + titulo + '</b><small>' + sub + '</small><span class="pill">' + cta + '</span></div>' +
      '<div class="mk-tiles">' + tiles.map(ph).join('') + '</div></div>';
  }

  var DEMOS = [
    {
      id: 'restaurante', nome: 'Restaurante', tone: ['#eadfce', '#d6c3a5'],
      titulo: 'Restaurante: ser a escolha de quem está com fome',
      texto: 'Quem busca onde comer decide em segundos, olhando fotos, avaliações e o cardápio.',
      hoje: 'Perfil incompleto, fotos escuras e sem cardápio à mão.',
      depois: 'Perfil otimizado, fotos que dão água na boca e uma página com cardápio e pedido pelo WhatsApp.',
      itens: ['Perfil do Google otimizado (horário, fotos, cardápio)', 'Fotos profissionais dos pratos mais pedidos', 'Vídeo curto para Reels e anúncios', 'Página simples com cardápio e botão de pedido', 'Placa de avaliação na mesa e no caixa'],
      wa: 'Olá, Gabriel! Vi o exemplo de restaurante no seu site e quero algo assim para minha empresa.',
      html: function () {
        return site('seurestaurante.com.br', 'Sabor que faz voltar', 'Cardápio, endereço e pedido em uma só página.', 'Ver cardápio', ['Prato 1', 'Prato 2', 'Prato 3']) +
          google('Restaurante Exemplo', 'Restaurante', 'Foto do prato', ['Ligar', 'Rotas', 'Cardápio']) +
          '<div class="mk mk-y"><div class="vid">' + ic('play') + '</div><small>Vídeo promocional</small></div>';
      }
    },
    {
      id: 'clinica', nome: 'Clínica', tone: ['#e2e8ee', '#c6d2dd'],
      titulo: 'Clínica: passar confiança antes da primeira consulta',
      texto: 'O paciente pesquisa, compara avaliações e escolhe quem parece mais seguro e fácil de contatar.',
      hoje: 'Pouca informação online e agendamento só por ligação.',
      depois: 'Site claro com equipe e especialidades, perfil do Google otimizado e agendamento em um toque.',
      itens: ['Site institucional com especialidades e equipe', 'Botão de agendamento pelo WhatsApp', 'Perfil do Google otimizado para ser encontrado', 'Fotos profissionais da estrutura e do atendimento', 'Campanhas para receber novos contatos'],
      wa: 'Olá, Gabriel! Vi o exemplo de clínica no seu site e quero algo assim para minha empresa.',
      html: function () {
        return site('suaclinica.com.br', 'Cuidado com quem entende', 'Especialidades, equipe e agendamento direto.', 'Agendar pelo WhatsApp', ['Equipe', 'Estrutura', 'Atendimento']) +
          google('Clínica Exemplo', 'Clínica', 'Foto da fachada', ['Agendar', 'Rotas', 'Site']) +
          '<div class="mk mk-x"><h4>Agendamento</h4><div class="bubble">Olá! Gostaria de agendar uma consulta.</div><div class="bubble me">Claro! Qual o melhor dia para você?</div><div class="row">' + ic('wa') + 'Botão de WhatsApp no site</div></div>';
      }
    },
    {
      id: 'loja', nome: 'Loja comercial', tone: ['#e6e3dc', '#cfcabd'],
      titulo: 'Loja: vitrine aberta o dia todo',
      texto: 'Mostre seus produtos, divulgue ofertas e facilite a avaliação de quem já comprou.',
      hoje: 'Produtos só no balcão e poucos clientes avaliando.',
      depois: 'Catálogo organizado, ofertas divulgadas e placa de avaliação na bancada levando o cliente à avaliação.',
      itens: ['Catálogo de produtos com fotos profissionais', 'Divulgação de ofertas nas redes e no Google', 'Campanhas de tráfego pago para a loja', 'Perfil do Google com produtos cadastrados', 'Placa de avaliação para o cliente avaliar'],
      wa: 'Olá, Gabriel! Vi o exemplo de loja no seu site e quero algo assim para minha empresa.',
      html: function () {
        return site('sualoja.com.br', 'Catálogo e ofertas', 'Produtos organizados e pedido direto no WhatsApp.', 'Ver catálogo', ['Produto 1', 'Produto 2', 'Produto 3']) +
          google('Loja Exemplo', 'Loja', 'Foto da loja', ['Ligar', 'Rotas', 'Produtos']) +
          '<div class="mk mk-y">' + QR + '<h4>Avalie nossa loja</h4><span class="tag">Aproxime ou leia</span></div>';
      }
    },
    {
      id: 'prestador', nome: 'Prestador de serviços', tone: ['#dfe2e8', '#c3c9d4'],
      titulo: 'Prestador de serviços: contato fácil, imagem profissional',
      texto: 'Eletricista, advogado, designer, mecânico: quem se apresenta bem e é fácil de chamar fecha mais conversas.',
      hoje: 'Contato espalhado e nenhuma página para mostrar o trabalho.',
      depois: 'Cartão digital, site enxuto com seus serviços e presença no Google, tudo com botão de WhatsApp.',
      itens: ['Cartão de visita digital para enviar pelo WhatsApp', 'Site profissional com serviços e diferenciais', 'Botão de WhatsApp em todas as páginas', 'Perfil no Google para ser achado na região'],
      wa: 'Olá, Gabriel! Vi o exemplo de prestador de serviços no seu site e quero algo assim para minha empresa.',
      html: function () {
        return site('seunome.com.br', 'Serviço de confiança', 'O que faço, onde atendo e como falar comigo.', 'Chamar no WhatsApp', ['Serviço 1', 'Serviço 2', 'Serviço 3']) +
          google('Profissional Exemplo', 'Serviços', 'Foto do trabalho', ['Ligar', 'Rotas', 'Site']) +
          '<div class="mk mk-x"><h4>Cartão digital</h4><div class="row">' + ic('phone') + 'Salvar contato</div><div class="row">' + ic('wa') + 'Conversar no WhatsApp</div><div class="row">' + ic('share') + 'Compartilhar cartão</div></div>';
      }
    }
  ];

  var tabs = $('#demo-tabs'), panels = $('#demo-panels');
  DEMOS.forEach(function (d, i) {
    var t = document.createElement('button');
    t.className = 'tab'; t.type = 'button'; t.id = 'tab-' + d.id; t.setAttribute('role', 'tab');
    t.setAttribute('aria-selected', i === 0); t.setAttribute('aria-controls', 'pn-' + d.id); t.textContent = d.nome;
    t.addEventListener('click', function () { select(i); });
    tabs.appendChild(t);

    var p = document.createElement('div');
    p.className = 'demo-panel'; p.id = 'pn-' + d.id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id);
    if (i) p.hidden = true;
    p.innerHTML =
      '<div class="demo-info"><span class="badge">Exemplo demonstrativo · conceitual</span>' +
      '<h3>' + d.titulo + '</h3><p>' + d.texto + '</p>' +
      '<div class="ba"><div><span>Hoje</span>' + d.hoje + '</div><div class="after"><span>Com o meu trabalho</span>' + d.depois + '</div></div>' +
      '<h4 class="recebe">O que você recebe</h4>' +
      '<ul>' + d.itens.map(function (it) { return '<li>' + ic('check') + it + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(d.wa) + '">' + ic('wa') + 'Quero algo assim</a></div>' +
      '<div class="mocks" style="--tone:' + d.tone[0] + ';--tone2:' + d.tone[1] + '" aria-label="Composição ilustrativa">' + d.html() + '</div>';
    panels.appendChild(p);
  });
  /* ---------- Piloto: Restaurante como história em 3 telas ---------- */
  (function () {
    var p = panels.children[0]; if (!p) return;
    var img = function (n, a) { return '<img loading="lazy" src="assets/demo/' + n + '.jpg" alt="' + (a || '') + '">'; };
    var st = [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('');
    var tela = function (n, titulo, frase, cls, html) {
      return '<li class="na-step"><div class="na-cap"><b>' + n + '</b><div><strong>' + titulo + '</strong><span>' + frase + '</span></div></div>' +
        '<div class="na-phone"><div class="na-screen ' + cls + '">' + html + '</div></div></li>';
    };
    var anuncio = '<div class="na-top"><span class="na-av">NA</span><div><b>nonnaaurora</b><small>Patrocinado</small></div></div>' +
      '<div class="na-art">' + img('rest-2', 'Prato de massa') + '<div><i>Quinta-feira é</i><strong>Noite da Massa</strong><em>Peça uma, a segunda é nossa</em></div></div>' +
      '<div class="na-cta">Reservar mesa' + ic('arrow') + '</div><p class="na-leg"><b>nonnaaurora</b> Massa fresca e mesa posta. Vem hoje?</p>';
    var google = '<div class="na-search">' + ic('search') + 'restaurante italiano perto de mim</div>' +
      '<div class="na-photos">' + img('rest-capa', 'Salão') + img('rest-1', 'Prato') + img('rest-3', 'Salada') + '</div>' +
      '<div class="na-info"><b>Nonna Aurora</b><div class="stars">' + st + '</div><small>Cozinha italiana · Anápolis</small><p><i>Aberto agora</i> · fecha às 23h</p>' +
      '<div class="na-actions"><span>' + ic('phone') + 'Ligar</span><span>' + ic('route') + 'Rotas</span><span>' + ic('globe') + 'Cardápio</span></div></div>';
    var zap = '<div class="na-zh"><span class="na-av">NA</span><div><b>Nonna Aurora</b><small>online</small></div></div>' +
      '<div class="na-chat"><p class="me">Oi! Vi o anúncio. Tem mesa para 4 hoje?</p><p>Temos sim! Às 20h fica bom?</p><p class="me">Perfeito.</p><p>Mesa reservada ✅<br>Esperamos vocês!</p></div>';
    p.className = 'demo-panel na';
    p.innerHTML = '<ol class="na-track">' +
      tela(1, 'Viu o anúncio', 'A oferta aparece no Instagram.', 'ig', anuncio) +
      tela(2, 'Conferiu no Google', 'Fotos, nota e horário passam confiança.', 'gg', google) +
      tela(3, 'Reservou a mesa', 'A conversa começa no WhatsApp.', 'wz', zap) +
      '</ol>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent('Olá, Gabriel! Quero esse caminho até o cliente para o meu restaurante.') + '">' + ic('wa') + 'Quero isso no meu negócio</a>';
    if ('IntersectionObserver' in window) {
      var chat = p.querySelector('.na-chat');
      new IntersectionObserver(function (es) { es.forEach(function (e) { chat.classList.toggle('play', e.isIntersecting); }); }, { threshold: .5 }).observe(chat);
    } else p.querySelector('.na-chat').classList.add('play');
  })();

  /* ---------- Histórias em 3 telas: Clínica, Loja e Prestador ---------- */
  (function () {
    var img = function (n, a) { return '<img loading="lazy" src="assets/demo/' + n + '.jpg" alt="' + (a || '') + '">'; };
    var st = '<div class="stars">' + [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('') + '</div>';
    var av = function (s) { return '<span class="na-av">' + s + '</span>'; };
    var busca = function (q) { return '<div class="na-search">' + ic('search') + q + '</div>'; };
    var chat = function (ini, nome, msgs) {
      return '<div class="na-zh">' + av(ini) + '<div><b>' + nome + '</b><small>online</small></div></div><div class="na-chat">' +
        msgs.map(function (x) { return '<p' + (x[0] ? ' class="me"' : '') + '>' + x[1] + '</p>'; }).join('') + '</div>';
    };
    var review = function (nome, texto) { return '<div class="rv-card"><span>' + nome.charAt(0) + '</span><div><b>' + nome + '</b>' + st + '<p>' + texto + '</p></div></div>'; };
    var outros = function (a, b) { return '<div class="sr-other"><b>' + a + '</b><small>Poucas informações</small></div><div class="sr-other"><b>' + b + '</b><small>Sem fotos</small></div>'; };

    var HIST = [
      { i: 1, cls: 'th-clin', logo: 'Lumi', sub: 'odontologia', ini: 'Lu', frase: 'Quem procura um dentista escolhe quem inspira confiança.',
        cta: 'Quero isso no meu negócio', msg: 'Olá, Gabriel! Quero o perfil da minha clínica em destaque no Google.',
        steps: [
          ['Pesquisou no Google', 'Sua clínica aparece em destaque.', 'gg',
            busca('dentista perto de mim') + '<div class="sr-hero">' + img('clin-capa', 'Consultório') + '</div><div class="sr-top"><b>Lumi Odontologia</b><div class="sr-nota"><strong>4,9</strong>' + st + '<small>(238)</small></div><small>Dentista · Anápolis</small><p><i>Aberto agora</i> · fecha às 18h</p></div>' + outros('Outra clínica', 'Outro consultório')],
          ['Leu as avaliações', 'Muitas notas boas decidem a escolha.', 'gg',
            '<div class="rv-head"><b>Lumi Odontologia</b><div class="sr-nota"><strong>4,9</strong>' + st + '</div><small>238 avaliações</small></div>' +
            review('Ana P.', 'Atendimento excelente e explicação clara.') + review('Marcos T.', 'Ambiente limpo e sem demora.') + review('Júlia R.', 'Perdi o medo de dentista!')],
          ['Agendou a consulta', 'O contato chega no WhatsApp.', 'wz', chat('Lu', 'Lumi Odontologia', [[1, 'Vi vocês no Google. Tem horário essa semana?'], [0, 'Temos quinta às 15h. Pode ser?'], [1, 'Pode sim!'], [0, 'Agendado ✅<br>Até quinta!']])]
        ] },
      { i: 2, cls: 'th-loja', logo: 'BRISA', sub: 'moda', ini: 'Br', frase: 'Sua vitrine aberta no celular do cliente, o dia inteiro.',
        cta: 'Quero isso no meu negócio', msg: 'Olá, Gabriel! Quero anúncio e catálogo online para a minha loja.',
        steps: [
          ['Viu o anúncio', 'A oferta chama a atenção.', 'ig',
            '<div class="na-top">' + av('Br') + '<div><b>brisa.moda</b><small>Patrocinado</small></div></div><div class="na-art">' + img('loja-ad', 'Cliente com sacolas') + '<div><i>Semana de ofertas</i><strong>até 40% OFF</strong><em>Só até sábado</em></div></div><div class="na-cta">Ver catálogo' + ic('arrow') + '</div><p class="na-leg"><b>brisa.moda</b> Coleção nova com preço de liquidação.</p>'],
          ['Entrou no site', 'O catálogo abre pronto para escolher.', 'st',
            '<div class="ph-url">brisamoda.com.br</div><div class="st-nav"><b>BRISA</b><span>Catálogo</span></div><div class="st-banner">' + img('loja-capa', 'Loja') + '<strong>Nova coleção</strong></div><div class="st-grid"><figure>' + img('loja-1') + '<figcaption>Camisetas<b>R$ 59</b></figcaption></figure><figure>' + img('loja-3') + '<figcaption>Calças<b>R$ 129</b></figcaption></figure><figure>' + img('loja-2') + '<figcaption>Tricôs<b>R$ 149</b></figcaption></figure><figure>' + img('loja-capa') + '<figcaption>Jaquetas<b>R$ 189</b></figcaption></figure></div>'],
          ['Fez o pedido', 'Direto no WhatsApp da loja.', 'wz', chat('Br', 'Brisa Moda', [[1, 'Oi! Quero o tricô do site, tamanho M.'], [0, 'Temos! Reservo para você?'], [1, 'Sim, busco hoje.'], [0, 'Separado ✅<br>Te esperamos!']])]
        ] },
      { i: 3, cls: 'th-ofi', logo: 'TORQUE', sub: 'centro automotivo', ini: 'TQ', frase: 'Quando o carro dá problema, vence quem aparece primeiro.',
        cta: 'Quero isso no meu negócio', msg: 'Olá, Gabriel! Quero meu site aparecendo nas buscas do Google.',
        steps: [
          ['Pesquisou no Google', 'Seu site aparece em primeiro.', 'gg',
            busca('oficina mecânica em anápolis') + '<div class="seo first"><span class="seo-pos">1º</span><div class="seo-url">' + av('TQ') + '<div><b>Torque</b><small>torqueauto.com.br</small></div></div><h4>Torque Centro Automotivo | Oficina em Anápolis</h4><p>Revisão, motor e troca de óleo. Orçamento rápido pelo WhatsApp.</p><div class="seo-links"><span>Orçamento</span><span>Serviços</span></div></div>' +
            '<div class="seo"><small>outraoficina.com</small><h4>Outra oficina</h4><p>Página desatualizada.</p></div><div class="seo"><small>listadeoficinas.com</small><h4>Lista de oficinas da região</h4><p>Telefones e endereços.</p></div>'],
          ['Abriu o site', 'Serviços claros e botão de orçamento.', 'st',
            '<div class="ph-url">torqueauto.com.br</div><div class="st-nav"><b>TORQUE</b><span>Orçamento</span></div><div class="st-hero">' + img('ofi-capa', 'Mecânico') + '<div><strong>Seu carro pronto para rodar</strong><em>Pedir orçamento</em></div></div><div class="st-list"><figure>' + img('ofi-1') + '<figcaption>Motor</figcaption></figure><figure>' + img('ofi-2') + '<figcaption>Troca de óleo</figcaption></figure><figure>' + img('ofi-3') + '<figcaption>Revisão</figcaption></figure></div>'],
          ['Pediu o orçamento', 'Com foto, pelo WhatsApp.', 'wz', chat('TQ', 'Torque Auto', [[1, '<span class="ft">' + img('ofi-ad', 'Foto do carro') + '</span>Está fazendo um barulho. Podem ver?'], [0, 'Podemos sim. Amanhã às 8h?'], [1, 'Fechado.'], [0, 'Horário marcado ✅']])]
        ] }
    ];

    HIST.forEach(function (h) {
      var p = panels.children[h.i]; if (!p) return;
      p.className = 'demo-panel na ' + h.cls;
      p.innerHTML = '<ol class="na-track">' + h.steps.map(function (s, k) {
          return '<li class="na-step"><div class="na-cap"><b>' + (k + 1) + '</b><div><strong>' + s[0] + '</strong><span>' + s[1] + '</span></div></div><div class="na-phone"><div class="na-screen ' + s[2] + '">' + s[3] + '</div></div></li>';
        }).join('') + '</ol>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(h.msg) + '">' + ic('wa') + h.cta + '</a>';
      var c = p.querySelector('.na-chat');
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { c.classList.toggle('play', e.isIntersecting); }); }, { threshold: .5 }).observe(c);
      else c.classList.add('play');
    });
  })();

  function select(n) {
    $$('.tab', tabs).forEach(function (t, i) { t.setAttribute('aria-selected', i === n); });
    $$('.demo-panel', panels).forEach(function (p, i) { p.hidden = i !== n; });
  }
  tabs.addEventListener('keydown', function (e) {
    var all = $$('.tab', tabs), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight') { all[(i + 1) % all.length].focus(); all[(i + 1) % all.length].click(); }
    if (e.key === 'ArrowLeft') { all[(i + all.length - 1) % all.length].focus(); all[(i + all.length - 1) % all.length].click(); }
  });

  /* ---------- Trilha: visuais de cada passo ---------- */
  (function () {
    var M = window.MOSTRUARIO || [];
    var starsH = [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('');
    var vimg = function (n) { return '<img loading="lazy" src="assets/demo/' + n + '.jpg" alt="">'; };
    var vis = {
      plaquinha: '<img class="pl" loading="lazy" src="assets/plaquinha-azul.webp" alt="Placa de avaliação para o Google">',
      perfil: '<div class="gmb"><div class="gm-head"><b>Sua Empresa</b><i>⋮</i><i>✕</i><small>4,9 <em>★</em> (1,2 mil) · Loja de roupas</small></div><div class="gm-tabs"><span class="on">Geral</span><span>Avaliar</span><span>Fotos</span></div><div class="gm-ph">' + vimg('fachada') + '<div>' + vimg('loja-1') + '<em>▶ 0:13</em></div></div><div class="gm-btns"><span>' + ic('globe') + 'Site</span><span>' + ic('route') + 'Rotas</span><span><svg class="icon" viewBox="0 0 24 24"><path d="M6 3.5h12v17l-6-4.5-6 4.5z"/></svg>Salvar</span><span>' + ic('phone') + 'Ligar</span></div><div class="gm-row"><span class="gm-ic"><svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></span><p><u>Aberto</u> · Fecha 19:00</p></div><div class="gm-row"><span class="gm-ic">' + ic('pin') + '</span><p>Av. Exemplo, 100 - Centro,<br>Anápolis - GO</p><span class="gm-map"><svg viewBox="0 0 80 70" preserveAspectRatio="none"><rect width="80" height="70" fill="#e8eaed"/><path d="M-5 50L85 18M22 -5L40 75M60 -5L55 75M-5 20L85 62" stroke="#fff" stroke-width="5" fill="none"/><path d="M-5 38L85 46" stroke="#aecbfa" stroke-width="4" fill="none"/><path d="M46 12c-6 0-10 4-10 10 0 7 10 17 10 17s10-10 10-17c0-6-4-10-10-10z" fill="#ea4335"/><circle cx="46" cy="22" r="3.5" fill="#fff"/></svg></span></div><div class="gm-row"><span class="gm-ic">' + ic('star') + '</span><p>4,9 <em>★★★★★</em> · 1.248 Avaliar</p><i>›</i></div><div class="gm-row"><span class="gm-ic">' + ic('phone') + '</span><p>(62) 90000-0000</p><i>›</i></div></div>',
      reel: '<div class="reelwrap" data-split="10"><video muted loop playsinline preload="metadata" poster="assets/video/captacao-v4.jpg" aria-label="Captação de fotos e vídeos no local e o resultado final"><source src="assets/video/captacao-v4.mp4" type="video/mp4"></video><span class="phase">Captação</span></div>',
      video: '<div class="bv-video"><div class="ph9">' + ic('play') + '</div><i class="prog"></i><span class="chipx">Reels</span></div>',
      foto: '<div class="bv-foto"><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><i class="flash"></i></div>',
      site: (function () {
        var prod = function (img, nome, preco) { return '<figure>' + vimg(img) + '<figcaption>' + nome + '<b>' + preco + '</b></figcaption><i>+</i></figure>'; };
        var prato = function (img, nome, desc, preco) { return '<li>' + vimg(img) + '<div><b>' + nome + '</b><small>' + desc + '</small></div><em>' + preco + '</em></li>'; };
        var catalogo = '<div class="wb wb-cat"><header><b>BRISA</b><span>☰</span></header><div class="wb-search">Buscar no catálogo</div><div class="wb-chips"><span class="on">Tudo</span><span>Camisetas</span><span>Tricôs</span><span>Calças</span></div>' +
          '<div class="wb-ban">' + vimg('loja-ad') + '<div><strong>Nova coleção</strong><small>Até 40% OFF</small></div></div>' +
          '<div class="wb-grid">' + prod('loja-1', 'Camiseta básica', 'R$ 59') + prod('loja-3', 'Calça alfaiataria', 'R$ 129') + prod('loja-2', 'Tricô macio', 'R$ 149') + prod('loja-capa', 'Jaqueta', 'R$ 189') + prod('loja-ad', 'Casaco vinho', 'R$ 229') + prod('loja-1', 'Kit 3 peças', 'R$ 139') + '</div>' +
          '<div class="wb-foot">Pedido pelo WhatsApp · Entregamos em Anápolis</div></div>';
        var clinica = '<div class="wb wb-cli"><header><b>Lumi<small>odontologia</small></b><em>Agendar</em></header><div class="wb-hero">' + vimg('clin-capa') + '<div><strong>Seu sorriso em boas mãos</strong><small>Atendimento com hora marcada.</small><em>Agendar pelo WhatsApp</em></div></div>' +
          '<h5>Especialidades</h5><div class="wb-cards"><div>' + vimg('clin-1') + '<b>Diagnóstico</b></div><div>' + vimg('clin-2') + '<b>Tratamentos</b></div><div>' + vimg('clin-ad') + '<b>Estética</b></div></div>' +
          '<div class="wb-split">' + vimg('clin-3') + '<div><h5>Estrutura completa</h5><p>Ambiente confortável, equipamentos modernos e equipe atenciosa.</p></div></div>' +
          '<div class="wb-quote"><span>★★★★★</span><p>“Atendimento excelente e sem demora.”</p><small>Paciente exemplo</small></div>' +
          '<div class="wb-call"><strong>Vamos cuidar do seu sorriso?</strong><em>Falar no WhatsApp</em></div><div class="wb-foot">Centro, Anápolis - GO · Seg a sex, 8h às 18h</div></div>';
        var rest = '<div class="wb wb-res"><header><b>Nonna Aurora</b><span>Cardápio · Reservas</span></header><div class="wb-hero">' + vimg('rest-capa') + '<div><i>cucina italiana</i><strong>Mesa posta, massa fresca</strong><em>Reservar mesa</em></div></div>' +
          '<h5>Os favoritos da casa</h5><ul class="wb-menu">' + prato('rest-2', 'Massa da Nonna', 'Molho da casa e frango', 'R$ 42') + prato('rest-1', 'Salmão grelhado', 'Legumes e ervas', 'R$ 68') + prato('rest-3', 'Salada Aurora', 'Folhas e grãos', 'R$ 34') + prato('rest-ad', 'Camarão cremoso', 'Arroz e coentro', 'R$ 72') + '</ul>' +
          '<div class="wb-call">' + '<strong>Quinta é Noite da Massa</strong><em>Garantir minha mesa</em></div><div class="wb-foot">Aberto de terça a domingo · Anápolis - GO</div></div>';
        var list = [['Catálogo digital', 'brisamoda.com.br', catalogo], ['Site de clínica', 'lumiodonto.com.br', clinica], ['Site de restaurante', 'nonnaaurora.com.br', rest]];
        return '<div class="wsh"><div class="wsh-tabs">' + list.map(function (x, i) { return '<button type="button"' + (i ? '' : ' class="on"') + '>' + x[0] + '</button>'; }).join('') + '</div>' +
          '<div class="wsh-win"><div class="vr-url"><i></i><i></i><i></i><span>' + list[0][1] + '</span></div><div class="wsh-view">' +
          list.map(function (x, i) { return '<div class="wsh-page' + (i ? '' : ' on') + '" data-url="' + x[1] + '">' + x[2] + '</div>'; }).join('') + '</div></div></div>';
      })(),
      google: (function () {
        var ads = [
          ['ax-red', 'Financiamento', 'facilitado', 'Sua moto nova com <b>aprovação rápida</b>', 'moto-a', 'Entrada a partir de', 'R$ 99', 'Simulação em', '5', 'minutos', 'Tanque', 'cheio', 'Capacete', 'grátis'],
          ['ax-wine', 'Noite da', 'massa', 'Jantar especial <b>toda quinta-feira</b>', 'rest-2', 'Prato a partir de', 'R$ 29', 'Reserva em', '1', 'minuto', 'Segundo', 'prato', 'Sobremesa', 'grátis'],
          ['ax-dark', 'Liquida', 'coleção', 'Peças novas com <b>preço de outlet</b>', 'loja-ad', 'Descontos de até', '40%', 'Só até', '3', 'dias', 'Parcele', 'em 6x', 'Retire', 'na loja'],
          ['ax-orange', 'Revisão de', 'férias', 'Viaje tranquilo com o <b>carro em dia</b>', 'ofi-ad', 'Pacote a partir de', 'R$ 149', 'Orçamento em', '10', 'minutos', 'Check-up', '20 itens', 'Lavagem', 'grátis']
        ];
        var glyph = function (d) { return '<svg viewBox="0 0 24 24">' + d + '</svg>'; };
        return '<div class="vr-ig ads"><div class="vr-igh"><span>SE</span><div><b>suaempresaanapolis</b><small>Anúncio</small></div><i>···</i></div><div class="ax-stage">' +
          ads.map(function (a, i) {
            return '<div class="adx ' + a[0] + (i ? '' : ' on') + '"><div class="ax-t"><b>' + a[1] + '</b><strong>' + a[2] + '</strong><span>' + a[3] + '</span></div>' +
              '<div class="ax-mid">' + vimg(a[4]) + '<div class="ax-boxes"><div class="ax-price"><small>' + a[5] + '</small><b>' + a[6] + '</b></div><div class="ax-info"><small>' + a[7] + '</small><b>' + a[8] + '</b><small>' + a[9] + '</small></div></div></div>' +
              '<div class="ax-bonus"><i>E mais:</i><span>' + a[10] + '<b>' + a[11] + '</b></span><em>+</em><span>' + a[12] + '<b>' + a[13] + '</b></span></div>' +
              '</div>';
          }).join('') + '</div><div class="ax-wa">Enviar mensagem pelo WhatsApp<span>›</span></div><div class="ax-icons">' +
          glyph('<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 3.7 4.5 6.8 4.5c2 0 3.7 1.1 5.2 3 1.5-1.9 3.2-3 5.2-3 3.1 0 5.2 2.8 4 6.2C19.5 15.4 12 20 12 20z"/>') +
          glyph('<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.5z"/>') +
          glyph('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>') + glyph('<path d="M6 3.5h12v17l-6-4.5-6 4.5z"/>') +
          '</div><p class="ax-cap"><b>suaempresaanapolis</b> <span>Oferta por tempo limitado. Fale com a gente</span>… <em>mais</em></p><div class="ax-dots">' + ads.map(function (a, i) { return '<button type="button" aria-label="Anúncio ' + (i + 1) + '"' + (i ? '' : ' class="on"') + '></button>'; }).join('') + '</div></div>';
      })(),
      tudo: '<div class="plan"><div class="plan-h"><b>Diagnóstico da sua empresa</b><small>análise completa</small></div><ul>' +
        [['star', 'Avaliações'], ['pin', 'Perfil no Google'], ['cam', 'Fotos e vídeos'], ['ads', 'Anúncios'], ['site', 'Site e catálogo']].map(function (x, i) {
          return '<li style="--i:' + i + '"><span class="pl-ic">' + ic(x[0]) + '</span><span class="pl-t">' + x[1] + '</span><i class="pl-tg"></i></li>';
        }).join('') + '</ul><div class="plan-f"><div class="plan-bar"><i></i></div><div class="plan-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Plano sob medida pronto</div></div></div>'
    };
    $$('.step-vis').forEach(function (el) {
      var tipos = el.getAttribute('data-tipo').split(','), real = false, html = '';
      tipos.forEach(function (t) {
        var m = M.filter(function (x) { return x.tipo === t; })[0];
        if (m && m.video) { real = true; html += '<video src="' + m.video + '" muted loop autoplay playsinline preload="metadata"></video>'; }
        else if (m && m.imagem) { real = true; html += '<img loading="lazy" src="' + m.imagem + '" alt="' + m.titulo + '">'; }
        else html += vis[t];
      });
      if (tipos.length > 1) el.classList.add('combo');
      el.innerHTML = html + (real || tipos[0] === 'plaquinha' || tipos[0] === 'tudo' || tipos[0] === 'reel' ? '' : '<span class="model">Modelo ilustrativo</span>');
    });
  })();

  /* ---------- Revelar ao rolar ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
})();

/* ---- fluxo animado de avaliações ---- */
(function(){
  var f=document.getElementById('flow'); if(!f) return;
  var scr=[].slice.call(f.querySelectorAll('.scr')), li=[].slice.call(f.querySelectorAll('.steps li')), i=0, t=null;
  function go(n){ i=n; scr.forEach(function(s,k){ s.classList.toggle('on',k===n); }); li.forEach(function(l,k){ l.classList.toggle('on',k===n); }); }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(){ clearInterval(t); if(still) return; t=setInterval(function(){ go((i+1)%scr.length); }, 3200); }
  go(0);
  f.querySelectorAll('[data-go]').forEach(function(b){ b.addEventListener('click',function(){ go(+b.getAttribute('data-go')); play(); }); });
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ go(0); play(); } else { clearInterval(t); } }); },{threshold:.35}).observe(f);
  } else play();
})();

/* ---- vídeo demonstrativo: toca só quando visível ---- */
(function(){
  var v=document.getElementById('demo-nfc'); if(!v) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){ v.controls=true; return; }
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting){ var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){ v.controls=true; }); } else v.pause();
    }); },{threshold:.4}).observe(v);
  } else { v.controls=true; }
})();

/* ---- simulação de busca no Google (hero): segmentos e nomes fictícios rotativos ---- */
(function(){
  var list=document.getElementById('gs-list'); if(!list) return;
  var qEl=document.getElementById('gs-q'), badge=document.getElementById('gs-badge'), ping=document.getElementById('gs-ping'), box=list.closest('.gs');
  var SEG=[
    {q:'floricultura', n:['Flores & Cia','Jardim das Rosas','Floricultura Primavera','Bela Flor','Casa das Orquídeas','Floricultura Girassol']},
    {q:'sorveteria', n:['Sorveteria Doce Neve','Gelatto Palace','Sorveteria Tropical','Cremosa Sorvetes','Polo Gelado','Sorveteria Sabor Real']},
    {q:'restaurante', n:['Restaurante Sabor da Terra','Cantinho do Sabor','Restaurante Panela Cheia','Casa do Tempero','Restaurante Bom Prato','Sabor de Minas']},
    {q:'pizzaria', n:['Pizzaria São Carlos','Pizzaria Forno a Lenha','Pizza Nonna','Pizzaria Bella Massa','Cantina Napoli','Pizzaria Dois Irmãos']},
    {q:'hamburgueria', n:['Burger do Zé','Hamburgueria Brasa','Smash House','Burger Central','Hamburgueria Pé de Serra','Grill & Burger']},
    {q:'oficina mecânica', n:['Oficina Boa Vista','Auto Center Silva','Mecânica Rápida','Oficina do Marcão','Auto Car Service','Mecânica Três Irmãos']},
    {q:'loja de roupas', n:['Moda Bella','Boutique Estilo','Loja Vitória Modas','Closet Fashion','Ateliê da Moda','Casa do Look']},
    {q:'loja de calçados', n:['Calçados Passo Certo','Sapataria Elegance','Casa dos Calçados','Pé de Moça','Calçados Primavera','Sapato Fino']},
    {q:'farmácia', n:['Farmácia Vida','Drogaria Central','Farmácia Bem Estar','Drogaria Popular','Farmácia Saúde Total','Drogaria São Lucas']},
    {q:'barbearia', n:['Barbearia Old School','Barber Club','Barbearia do Zé','Navalha de Ouro','Barbearia Estilo','Corte & Cia']},
    {q:'pet shop', n:['Pet Shop Amigo Fiel','Mundo Pet','Pet Center Patinhas','Casa do Bichinho','Pet & Cia','Cantinho Animal']},
    {q:'padaria', n:['Padaria Pão Quente','Panificadora Central','Padaria Trigo de Ouro','Padaria Bom Dia','Padaria Dona Maria','Pão & Café']},
    {q:'clínica odontológica', n:['Odonto Vida','Clínica Sorriso','Odonto Prime','Clínica Dente Feliz','Odonto Center','Sorriso & Saúde']}
  ];
  var RH=80, GAP=10, token=0, rows=[], mine=null, queue=[];
  var STAR='<svg class="icon"><use href="#i-star"/></svg>';
  function stars(n){ var h=''; for(var i=0;i<5;i++) h+=STAR.replace('class="icon"','class="icon'+(i<n?'':' off')+'"'); return '<div class="stars">'+h+'</div>'; }
  function top(i){ return i*(RH+GAP); }
  function wait(ms,t){ return new Promise(function(r){ setTimeout(function(){ r(t===token); },ms); }); }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var x=a[i]; a[i]=a[j]; a[j]=x; } return a; }
  function initials(name){ var w=name.replace(/[&]/g,' ').split(/\s+/).filter(function(x){ return x && !/^(de|da|do|das|dos|e|a|o)$/i.test(x); }); return ((w[0]||'')[0]||'')+((w[1]||'')[0]||''); }
  function nextScenario(){
    if(!queue.length) queue=shuffle(SEG);
    var seg=queue.shift();
    return {q:seg.q+' em anápolis', others:shuffle(seg.n).slice(0,3)};
  }
  function build(sc){
    list.innerHTML=''; rows=[];
    for(var i=0;i<4;i++){
      var m=(i===3), el=document.createElement('div'), nm=m?'Sua empresa':sc.others[i];
      el.className='row'+(m?' mine weak':'');
      el.style.top=top(i)+'px';
      el.innerHTML='<div class="logo">'+(m?'VC':initials(nm).toUpperCase())+'</div><div><b>'+nm+'</b>'+stars(m?2:4)+'<small>'+(m?'Perfil incompleto · sem fotos':'Anápolis, GO · Aberto agora')+'</small></div><span class="rank">1º</span>';
      list.appendChild(el); rows.push(el);
    }
    mine=rows[3];
  }
  function setBadge(after){ badge.className=after?'after':'before'; badge.textContent=after?'Com o meu trabalho':'Hoje'; }
  function upgrade(){ mine.classList.remove('weak'); mine.classList.add('strong'); mine.querySelector('small').textContent='Perfil completo · fotos · Aberto agora'; }
  function place(){ mine.style.top=top(0)+'px'; mine.classList.add('top'); for(var i=0;i<3;i++) rows[i].style.top=top(i+1)+'px'; }
  async function loop(){
    var t=++token;
    while(t===token){
      var sc=nextScenario(); build(sc); setBadge(false); ping.classList.remove('show'); qEl.textContent='';
      for(var i=0;i<sc.q.length;i++){ qEl.textContent=sc.q.slice(0,i+1); if(!await wait(50,t)) return; }
      if(!await wait(350,t)) return;
      for(var r=0;r<4;r++){ rows[r].classList.add('in'); if(!await wait(130,t)) return; }
      if(!await wait(1300,t)) return;
      setBadge(true); upgrade();
      var st=mine.querySelectorAll('.stars .icon');
      for(var k=0;k<5;k++){ st[k].classList.remove('off'); if(!await wait(100,t)) return; }
      if(!await wait(450,t)) return;
      place();
      if(!await wait(1100,t)) return;
      ping.classList.add('show');
      if(!await wait(2500,t)) return;
      ping.classList.remove('show'); rows.forEach(function(el){ el.classList.remove('in'); });
      if(!await wait(500,t)) return;
    }
  }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){
    box.classList.add('static'); var sc0=nextScenario(); build(sc0); qEl.textContent=sc0.q; setBadge(true); upgrade();
    [].forEach.call(mine.querySelectorAll('.stars .icon'),function(s){ s.classList.remove('off'); });
    place(); rows.forEach(function(el){ el.classList.add('in'); }); ping.classList.add('show');
    return;
  }
  build(nextScenario());
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ loop(); } else { token++; } }); },{threshold:.25}).observe(document.querySelector('.serp-stage'));
  } else loop();
})();

/* ---- vídeo de captação (passo 3): toca visível, troca o rótulo Captação/Resultado ---- */
(function(){
  var v=document.querySelector('.reelwrap video'); if(!v) return;
  var chip=v.parentNode.querySelector('.phase');
  var SPLIT=parseFloat(v.parentNode.getAttribute('data-split')||'3');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  v.addEventListener('timeupdate',function(){ var r=v.currentTime>=SPLIT; chip.textContent=r?'Resultado':'Captação'; chip.classList.toggle('res',r); });
  if(still){ v.controls=true; return; }
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting){ var p=v.play(); if(p&&p.catch) p.catch(function(){ v.controls=true; }); } else v.pause();
    }); },{threshold:.4}).observe(v);
  } else { v.controls=true; }
})();

/* ---- anúncios rotativos (passo 4) ---- */
(function(){
  var box=document.querySelector('.ads'); if(!box) return;
  var s=box.querySelectorAll('.adx'), d=box.querySelectorAll('.ax-dots button'), i=0, t=null;
  var cap=box.querySelector('.ax-cap span'), CAPS=['Sua moto nova com entrada facilitada','Quinta é noite de massa. Reserve já','Coleção com preço de liquidação','Carro revisado antes de viajar'];
  if(cap) cap.textContent=CAPS[0];
  function go(n){ i=n; if(cap) cap.textContent=CAPS[n]; [].forEach.call(s,function(e,k){ e.classList.toggle('on',k===n); }); [].forEach.call(d,function(e,k){ e.classList.toggle('on',k===n); }); }
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(){ clearInterval(t); if(!still) t=setInterval(function(){ go((i+1)%s.length); },3500); }
  [].forEach.call(d,function(b,k){ b.addEventListener('click',function(){ go(k); play(); }); });
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) play(); else clearInterval(t); }); },{threshold:.3}).observe(box);
  else play();
})();

/* ---- sites de exemplo com rolagem automática (passo 5) ---- */
(function(){
  var box=document.querySelector('.wsh'); if(!box) return;
  var tabs=box.querySelectorAll('.wsh-tabs button'), pages=box.querySelectorAll('.wsh-page'), url=box.querySelector('.vr-url span'), view=box.querySelector('.wsh-view');
  var i=0, anim=null, timer=null, vis=false;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches || !view.animate;
  function stop(){ if(anim){ anim.onfinish=null; anim.cancel(); anim=null; } clearTimeout(timer); }
  function run(){
    stop();
    if(still||!vis) return;
    var page=pages[i].firstElementChild, dist=Math.max(0,page.offsetHeight-view.clientHeight);
    anim=page.animate([{transform:'translateY(0)',offset:0},{transform:'translateY(-'+dist+'px)',offset:.9},{transform:'translateY(-'+dist+'px)',offset:1}],{delay:1000,duration:Math.max(6000,dist*22),easing:'linear',fill:'both'});
    anim.onfinish=function(){ timer=setTimeout(function(){ show((i+1)%pages.length); },500); };
  }
  function show(n){
    stop(); i=n;
    [].forEach.call(tabs,function(t,k){ t.classList.toggle('on',k===n); });
    [].forEach.call(pages,function(p,k){ p.classList.toggle('on',k===n); });
    url.textContent=pages[n].getAttribute('data-url');
    run();
  }
  [].forEach.call(tabs,function(t,k){ t.addEventListener('click',function(){ show(k); }); });
  if(still) view.classList.add('manual');
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){ vis=e.isIntersecting; if(vis) run(); else stop(); }); },{threshold:.3}).observe(box);
  else { vis=true; run(); }
})();

/* ---- exemplos em formato de stories: troca sozinha, barras de progresso e setas ---- */
(function(){
  var wrap=document.getElementById('demo-panels'), tabs=document.querySelectorAll('#demo-tabs .tab');
  if(!wrap||!tabs.length) return;
  var N=wrap.children.length, cur=0, step=0, elapsed=0, last=0, paused=false, vis=false, raf=null, holdT=null;
  var mq=window.matchMedia('(max-width:860px)');
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LABELS=['Restaurante · do anúncio ao WhatsApp','Clínica · do Google ao agendamento','Loja · do anúncio ao catálogo','Oficina · do Google ao orçamento'];
  var STEP=[2700,2900,4400], DESK=8500;
  // monta interface
  var stage=document.createElement('div'); stage.className='st-stage';
  wrap.parentNode.insertBefore(stage,wrap);
  var ui=document.createElement('div'); ui.className='st-ui';
  ui.innerHTML='<div class="st-bars">'+LABELS.map(function(l,i){ return '<button type="button" aria-label="'+l+'"><i></i></button>'; }).join('')+'</div><p class="st-label"></p>';
  stage.appendChild(ui); stage.appendChild(wrap);
  var prev=document.createElement('button'), nxt=document.createElement('button');
  prev.type=nxt.type='button'; prev.className='st-arrow st-prev'; nxt.className='st-arrow st-next';
  prev.setAttribute('aria-label','Anterior'); nxt.setAttribute('aria-label','Próximo'); prev.innerHTML='‹'; nxt.innerHTML='›';
  stage.appendChild(prev); stage.appendChild(nxt);
  var note=document.createElement('p'); note.className='ex-note'; note.textContent='Imagens ilustrativas.'; stage.appendChild(note);
  var bars=ui.querySelectorAll('.st-bars button i'), lab=ui.querySelector('.st-label');

  function track(){ return wrap.children[cur].querySelector('.na-track'); }
  function applyStep(){ var t=track(); if(!t) return; [].forEach.call(t.children,function(li,k){ li.classList.toggle('act',k===step); }); }
  function show(n,s){ cur=(n+N)%N; step=s||0; elapsed=0; tabs[cur].click(); applyStep(); lab.textContent=(cur+1)+'/'+N+' · '+LABELS[cur]; paint(0); }
  function total(){ return mq.matches ? STEP[0]+STEP[1]+STEP[2] : DESK; }
  function done(){ if(!mq.matches) return elapsed; var s=0; for(var k=0;k<step;k++) s+=STEP[k]; return s+elapsed; }
  function paint(){ var f=Math.min(1,done()/total()); [].forEach.call(bars,function(b,i){ b.style.transform='scaleX('+(i<cur?1:i===cur?f:0)+')'; }); }
  function advance(){ // vai para a próxima tela (celular) ou próximo caso (computador)
    if(mq.matches && step<2){ step++; elapsed=0; applyStep(); } else show(cur+1);
  }
  function back(){
    if(mq.matches && step>0){ step--; elapsed=0; applyStep(); } else show(cur-1, mq.matches?2:0);
  }
  function tick(ts){
    seen(); var dt=Math.min(150,ts-last); last=ts;
    if(!vis||paused||still) return;
    elapsed+=dt;
    var lim=mq.matches?STEP[step]:DESK;
    if(elapsed>=lim) advance();
    paint();
  }
  [].forEach.call(ui.querySelectorAll('.st-bars button'),function(b,i){ b.addEventListener('click',function(){ show(i); }); });
  nxt.addEventListener('click',function(){ advance(); paint(); });
  prev.addEventListener('click',function(){ back(); paint(); });
  // segurar = pausar (como nos stories); toque curto não faz nada além de rolar a página
  stage.addEventListener('pointerdown',function(e){ if(e.target.closest('button')) return; holdT=setTimeout(function(){ paused=true; stage.classList.add('is-paused'); },220); });
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ stage.addEventListener(ev,function(){ clearTimeout(holdT); paused=false; stage.classList.remove('is-paused'); }); });
  // deslizar para o lado também navega
  var sx=null;
  stage.addEventListener('touchstart',function(e){ sx=e.touches[0].clientX; },{passive:true});
  stage.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; sx=null; if(Math.abs(dx)>50){ dx<0?advance():back(); paint(); } },{passive:true});
  mq.addEventListener&&mq.addEventListener('change',function(){ show(cur); });
  function seen(){ var r=stage.getBoundingClientRect(), h=window.innerHeight; vis=r.top<h*.7 && r.bottom>h*.3; }
  show(0); last=performance.now(); setInterval(function(){ tick(performance.now()); },50);
})();

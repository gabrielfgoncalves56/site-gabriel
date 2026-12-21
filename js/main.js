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
    var dk = document.getElementById('dock'); if (dk) dk.classList.toggle('show', y > 420);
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

  /* ---------- Mockups realistas: site, perfil no Google e anúncio no Instagram ---------- */
  function photo(n, alt) { return '<img loading="lazy" src="assets/demo/' + n + '.jpg" alt="' + (alt || '') + '">'; }
  var svg = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var HEART = svg('<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 3.7 4.5 6.8 4.5c2 0 3.700 1.100 5.200 3 1.500-1.900 3.200-3 5.200-3 3.100 0 5.200 2.800 4 6.2C19.5 15.400 12 20 12 20z"/>');
  var COMM = svg('<path d="M20.500 11.500a8.500 8.500 0 0 1-12.600 7.400L3.500 20.500l1.600-4.200A8.500 8.500 0 1 1 20.500 11.500z"/>');
  var SEND = svg('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>');
  var SAVE = svg('<path d="M6 3.500h12v17l-6-4.500-6 4.500z"/>');
  function real(c) {
    return '<div class="rm rm-site"><div class="mk-bar"><i></i><i></i><i></i><span>' + c.url + '</span></div>' +
      '<div class="rs-nav"><b>' + c.nome + '</b><span>' + c.menu.join('</span><span>') + '</span></div>' +
      '<div class="rs-hero">' + photo(c.capa, c.titulo) + '<div><strong>' + c.titulo + '</strong><small>' + c.sub + '</small><em>' + c.cta + '</em></div></div>' +
      '<div class="rs-items">' + c.itens.map(function (i) { return '<figure>' + photo(i[0], i[1]) + '<figcaption>' + i[1] + '</figcaption></figure>'; }).join('') + '</div></div>' +

      '<div class="rm rm-g"><div class="rg-photos">' + c.galeria.map(function (g) { return photo(g); }).join('') + '</div>' +
      '<div class="rg-body"><b>' + c.nome + '</b>' + stars + '<small>' + c.cat + ' · Anápolis, GO</small>' +
      '<div class="rg-actions"><span>' + ic('phone') + 'Ligar</span><span>' + ic('route') + 'Rotas</span><span>' + ic('globe') + 'Site</span><span>' + ic('share') + 'Enviar</span></div>' +
      '<div class="rg-tabs"><span class="on">Visão geral</span><span>Avaliações</span><span>Fotos</span></div>' +
      '<p>' + ic('pin') + 'Centro, Anápolis – GO</p><p><i>Aberto</i> · ' + c.horario + '</p><p>' + ic('globe') + c.url + '</p></div></div>' +

      '<div class="rm rm-ig"><div class="ig-head"><span class="av">' + photo(c.galeria[0]) + '</span><div><b>' + c.user + '</b><small>Patrocinado</small></div><i>···</i></div>' +
      '<div class="ig-img ad" style="--ad:' + c.promo.cor + ';--ad2:' + c.promo.cor2 + '">' + photo(c.anuncio, c.promo.titulo) +
      '<div class="ad-art"><span class="ad-tag">' + c.promo.tag + '</span><span class="ad-seal"><b>' + c.promo.selo + '</b><small>' + c.promo.seloSub + '</small></span>' +
      '<div class="ad-txt"><strong>' + c.promo.titulo + '</strong><em>' + c.promo.oferta + '</em><span>' + c.promo.prazo + '</span></div>' +
      '<i class="ad-note">Oferta fictícia</i></div></div>' +
      '<div class="ig-cta">' + c.botao + ic('arrow') + '</div>' +
      '<div class="ig-icons">' + HEART + COMM + SEND + SAVE + '</div>' +
      '<p class="ig-cap"><b>' + c.user + '</b> ' + c.legenda + '</p></div>';
  }
  var BASE = [
    { nome: 'Restaurante Exemplo', p: 'rest', url: 'seurestaurante.com.br', menu: ['Cardápio', 'Reservas', 'Contato'], cat: 'Restaurante', horario: 'fecha às 23h',
      titulo: 'Sabor que faz voltar', sub: 'Pratos feitos na hora para almoço e jantar.', cta: 'Reservar pelo WhatsApp', itens: ['Peixes', 'Massas', 'Saladas'],
      user: 'restaurante.exemplo', chamada: 'Jantar especial hoje', botao: 'Enviar mensagem', legenda: 'Chame quem você gosta e reserve sua mesa.' },
    { nome: 'Clínica Exemplo', p: 'clin', url: 'suaclinica.com.br', menu: ['Especialidades', 'Equipe', 'Contato'], cat: 'Clínica odontológica', horario: 'fecha às 18h',
      titulo: 'Seu sorriso em boas mãos', sub: 'Atendimento com hora marcada e sem complicação.', cta: 'Agendar pelo WhatsApp', itens: ['Diagnóstico', 'Atendimento', 'Estrutura'],
      user: 'clinica.exemplo', chamada: 'Agende sua avaliação', botao: 'Enviar mensagem', legenda: 'Cuide do seu sorriso. Fale com a nossa equipe.' },
    { nome: 'Loja Exemplo', p: 'loja', url: 'sualoja.com.br', menu: ['Catálogo', 'Novidades', 'Contato'], cat: 'Loja de roupas', horario: 'fecha às 19h',
      titulo: 'Coleção nova na loja', sub: 'Veja o catálogo e peça direto no WhatsApp.', cta: 'Ver catálogo', itens: ['Camisetas', 'Básicos', 'Tricôs'],
      user: 'loja.exemplo', chamada: 'Novidades da semana', botao: 'Comprar pelo WhatsApp', legenda: 'Peças novas chegaram. Venha conferir.' },
    { nome: 'Oficina Exemplo', p: 'ofi', url: 'suaoficina.com.br', menu: ['Serviços', 'Orçamento', 'Contato'], cat: 'Oficina mecânica', horario: 'fecha às 18h',
      titulo: 'Seu carro pronto para rodar', sub: 'Orçamento rápido e serviço com transparência.', cta: 'Pedir orçamento', itens: ['Motor', 'Troca de óleo', 'Revisão'],
      user: 'oficina.exemplo', chamada: 'Revisão antes da viagem', botao: 'Pedir orçamento', legenda: 'Agende a revisão e viaje tranquilo.' }
  ];
  var PROMOS = [
    { cor: '#c4161c', cor2: '#ffd23f', tag: 'Toda quarta', titulo: 'Massa em dobro', oferta: 'Peça 1, leve 2', prazo: 'No jantar, das 18h às 22h', selo: '2x1', seloSub: 'massas' },
    { cor: '#0b6e79', cor2: '#c9f4f0', tag: 'Mês do sorriso', titulo: 'Check-up completo', oferta: 'Agenda aberta nesta semana', prazo: 'Horários limitados', selo: '10', seloSub: 'vagas' },
    { cor: '#14151a', cor2: '#ffd400', tag: 'Semana de ofertas', titulo: 'Liquida coleção', oferta: 'Peças selecionadas', prazo: 'Só até sábado', selo: '40%', seloSub: 'OFF' },
    { cor: '#e85d04', cor2: '#fff3d6', tag: 'Vai viajar?', titulo: 'Revisão de férias', oferta: 'Óleo + 20 itens: R$ 149', prazo: 'Agende pelo WhatsApp', selo: '149', seloSub: 'reais' }
  ];
  BASE.forEach(function (c, i) { c.promo = PROMOS[i]; });
  BASE.forEach(function (c, i) {
    var itens = c.itens.map(function (nome, k) { return [c.p + '-' + (k + 1), nome]; });
    c.capa = c.p + '-capa'; c.anuncio = c.p + '-ad'; c.galeria = [c.p + '-ad', c.p + '-1', c.p + '-capa']; c.itens = itens;
    if (c.p === 'rest') c.anuncio = 'rest-2';
    DEMOS[i].real = true;
    DEMOS[i].html = function () { return real(c); };
  });
  DEMOS[3].titulo = 'Prestador de serviços: da busca direto para o orçamento';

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
      '<div class="' + (d.real ? 'real' : 'mocks') + '" style="--tone:' + d.tone[0] + ';--tone2:' + d.tone[1] + '" aria-label="Composição ilustrativa">' + d.html() + '</div>';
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
    p.innerHTML = '<div class="na-head"><span class="badge">Exemplo demonstrativo · marca fictícia</span>' +
      '<div class="na-logo">Nonna Aurora<small>cucina italiana</small></div><p>Da vontade de comer à mesa reservada, em três toques.</p></div>' +
      '<ol class="na-track">' +
      tela(1, 'Viu o anúncio', 'A oferta aparece no Instagram.', 'ig', anuncio) +
      tela(2, 'Conferiu no Google', 'Fotos, nota e horário passam confiança.', 'gg', google) +
      tela(3, 'Reservou a mesa', 'A conversa começa no WhatsApp.', 'wz', zap) +
      '</ol><p class="na-hint">Arraste para o lado →</p>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent('Olá, Gabriel! Quero esse caminho até o cliente para o meu restaurante.') + '">' + ic('wa') + 'Quero isso no meu restaurante</a>';
    if ('IntersectionObserver' in window) {
      var chat = p.querySelector('.na-chat');
      new IntersectionObserver(function (es) { es.forEach(function (e) { chat.classList.toggle('play', e.isIntersecting); }); }, { threshold: .5 }).observe(chat);
    } else p.querySelector('.na-chat').classList.add('play');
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

  /* ---------- Portfólio ---------- */
  var grid = $('#grid'), filters = $('#filters'), cur = 'todos';
  function catName(id) { var c = window.CATEGORIAS.filter(function (x) { return x.id === id; })[0]; return c ? c.nome : id; }
  function mock(t) {
    var m = {
      site: '<div class="pm"><i class="h"></i><i class="l"></i><i class="l s"></i><i class="b"></i></div>',
      marca: '<div class="pm marca"><div class="lg">G</div><div class="sw"><i style="background:#111318"></i><i style="background:#1f45f5"></i><i style="background:#e3e1da"></i></div></div>',
      campanha: '<div class="pm camp"><div class="bars"><i style="height:30%"></i><i style="height:46%"></i><i style="height:40%"></i><i style="height:66%"></i><i style="height:100%"></i></div></div>',
      video: '<div class="pm vid"><i class="v">' + ic('play') + '</i></div>',
      perfil: '<div class="pm"><i class="h"></i><i class="l"></i><div class="stars" style="margin:0">' + [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('') + '</div><i class="l s"></i></div>',
      nfc: '<div class="pm nfc">' + QR + '<div class="sw" style="color:var(--accent)">' + ic('nfc', '') + '</div></div>'
    };
    return m[t] || m.site;
  }
  function render() {
    grid.innerHTML = '';
    window.PROJETOS.filter(function (p) { return cur === 'todos' || p.categoria === cur; }).forEach(function (p) {
      var el = document.createElement('article');
      el.className = 'proj';
      var img = p.imagem ? '<img loading="lazy" src="' + p.imagem + '" alt="' + p.nome + '">' : mock(p.mockup);
      el.innerHTML = '<div class="proj-img">' + img + '</div><div class="proj-body"><span class="proj-cat">' + catName(p.categoria) + '</span><h3>' + p.nome + '</h3><p>' + p.descricao + '</p>' +
        (p.link ? '<a class="view" href="' + p.link + '" target="_blank" rel="noopener">Visualizar ' + ic('arrow') + '</a>' : '') +
        (p.demo ? '<span class="demo-tag">Demonstração conceitual</span>' : '') + '</div>';
      grid.appendChild(el);
    });
    var inv = document.createElement('article');
    inv.className = 'proj invite';
    inv.innerHTML = '<div class="proj-body"><span class="proj-cat">Próximo case</span><h3>O próximo projeto pode ser o seu</h3><p>Me conte o que sua empresa precisa e eu monto uma proposta sob medida.</p>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + window.waLink('portfolio') + '">' + ic('wa') + 'Pedir proposta</a></div>';
    grid.appendChild(inv);
  }
  window.CATEGORIAS.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'filter'; b.type = 'button'; b.textContent = c.nome; b.setAttribute('aria-pressed', c.id === cur);
    b.addEventListener('click', function () {
      cur = c.id; render();
      $$('.filter', filters).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
    filters.appendChild(b);
  });
  render();


  /* ---------- Trilha: visuais de cada passo ---------- */
  (function () {
    var M = window.MOSTRUARIO || [];
    var starsH = [1, 2, 3, 4, 5].map(function () { return ic('star'); }).join('');
    var vis = {
      plaquinha: '<img class="pl" loading="lazy" src="assets/plaquinha-azul.webp" alt="Placa de avaliação para o Google">',
      perfil: '<div class="bv-perfil"><div class="gcard"><div class="lg">VC</div><div><b>Sua Empresa</b><div class="stars">' + starsH + '</div></div></div><div class="pchips"><span class="chip on">' + ic('phone') + 'Ligar</span><span class="chip">' + ic('route') + 'Rotas</span><span class="chip">' + ic('globe') + 'Site</span></div></div>',
      reel: '<div class="reelwrap" data-split="10"><video muted loop playsinline preload="metadata" poster="assets/video/captacao-v4.jpg" aria-label="Captação de fotos e vídeos no local e o resultado final"><source src="assets/video/captacao-v4.mp4" type="video/mp4"></video><span class="phase">Captação</span></div>',
      video: '<div class="bv-video"><div class="ph9">' + ic('play') + '</div><i class="prog"></i><span class="chipx">Reels</span></div>',
      foto: '<div class="bv-foto"><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><div class="ph">' + ic('cam') + '</div><i class="flash"></i></div>',
      site: '<div class="bv-site"><div class="bar"><i></i><i></i><i></i></div><div class="view"><div class="inner"><div class="hero2"><b></b><u></u><span></span></div><div class="row3"><i></i><i></i><i></i></div><div class="row3"><i></i><i></i><i></i></div></div></div></div>',
      google: '<div class="bv-google"><div class="gcard"><div class="lg">VC</div><div><b>Sua Empresa</b><div class="stars">' + starsH + '</div></div></div><div class="bars"><i style="height:30%"></i><i style="height:44%"></i><i style="height:38%"></i><i style="height:64%"></i><i style="height:100%"></i></div></div>',
      tudo: '<div class="bv-tudo"><span>' + ic('star') + 'Avaliações</span><span>' + ic('pin') + 'Perfil</span><span>' + ic('cam') + 'Conteúdo</span><span>' + ic('ads') + 'Anúncios</span><span>' + ic('site') + 'Site</span></div>'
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

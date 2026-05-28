/* =====================================================
   ODS & AGRONEGÓCIO BRASILEIRO — SCRIPT.JS
   ===================================================== */

// ── DADOS DOS 17 ODS ────────────────────────────────
const odsData = [
    {
      num: 1, icon: "🏘️", name: "Erradicação da Pobreza",
      color: "#E5243B",
      desc: "Acabar com a pobreza em todas as suas formas, em todos os lugares. Inclui garantir que todas as pessoas, especialmente os mais pobres, tenham direito a recursos econômicos e acesso a serviços básicos.",
      agro: "O agronegócio brasileiro gera renda para mais de 18 milhões de trabalhadores. Programas como o Pronaf (Programa Nacional de Fortalecimento da Agricultura Familiar) financiam pequenos produtores, tirando famílias da pobreza nas áreas rurais do Brasil."
    },
    {
      num: 2, icon: "🌾", name: "Fome Zero e Agricultura Sustentável",
      color: "#DDA63A",
      desc: "Acabar com a fome, alcançar a segurança alimentar, melhorar a nutrição e promover a agricultura sustentável. O Brasil tem papel central neste objetivo como um dos maiores produtores de alimentos do mundo.",
      agro: "O Brasil é o 3º maior exportador agrícola do mundo, alimentando mais de 1 bilhão de pessoas. A Embrapa desenvolveu tecnologias que transformaram o Cerrado em uma das regiões agrícolas mais produtivas do planeta, contribuindo com a segurança alimentar global."
    },
    {
      num: 3, icon: "💊", name: "Saúde e Bem-Estar",
      color: "#4C9F38",
      desc: "Assegurar uma vida saudável e promover o bem-estar para todos, em todas as idades. Abrange desde a mortalidade materna até doenças não transmissíveis e acesso universal à saúde.",
      agro: "A agroindústria brasileira investe em fitossanidade e qualidade dos alimentos. O etanol e o biodiesel reduzem a poluição do ar nas cidades, diminuindo doenças respiratórias. Programas de saúde rural ampliam o atendimento médico para trabalhadores do campo."
    },
    {
      num: 4, icon: "📚", name: "Educação de Qualidade",
      color: "#C5192D",
      desc: "Assegurar a educação inclusiva e equitativa de qualidade, e promover oportunidades de aprendizagem ao longo da vida para todos.",
      agro: "O Senar (Serviço Nacional de Aprendizagem Rural) capacita mais de 2 milhões de trabalhadores rurais por ano. Universidades Rurais e cursos técnicos formam as novas gerações de profissionais do agro, difundindo conhecimento de ponta pelo interior do Brasil."
    },
    {
      num: 5, icon: "♀️", name: "Igualdade de Gênero",
      color: "#FF3A21",
      desc: "Alcançar a igualdade de gênero e empoderar todas as mulheres e meninas, garantindo seus direitos fundamentais e participação plena em todas as esferas da vida.",
      agro: "As mulheres representam 19% dos empregadores no agronegócio brasileiro. Programas como o Pronaf Mulher oferecem crédito exclusivo para agricultoras. Movimentos como o Mulheres do Agronegócio fortalecem a presença feminina em toda a cadeia produtiva."
    },
    {
      num: 6, icon: "💧", name: "Água Potável e Saneamento",
      color: "#26BDE2",
      desc: "Assegurar a disponibilidade e gestão sustentável da água e saneamento para todos, protegendo recursos hídricos e ecossistemas relacionados.",
      agro: "O Código Florestal exige preservação de matas ciliares e Áreas de Proteção Permanente (APPs) ao redor de nascentes. Tecnologias de irrigação de precisão reduzem o consumo hídrico em até 50%. O Brasil possui 12% da água doce superficial do planeta."
    },
    {
      num: 7, icon: "⚡", name: "Energia Limpa e Acessível",
      color: "#FCC30B",
      desc: "Assegurar o acesso confiável, sustentável, moderno e a preço acessível à energia para todos, expandindo o uso de fontes renováveis.",
      agro: "O Brasil é líder mundial em etanol de cana-de-açúcar. O Programa RenovaBio visa aumentar a produção de biocombustíveis. A cogeração de energia elétrica com bagaço de cana representa 18% da geração distribuída nacional. O agro também adota painéis solares em propriedades rurais."
    },
    {
      num: 8, icon: "💼", name: "Trabalho Decente e Crescimento Econômico",
      color: "#A21942",
      desc: "Promover o crescimento econômico sustentado, inclusivo e sustentável, emprego pleno e produtivo e trabalho decente para todos.",
      agro: "O agronegócio é o maior empregador do Brasil, com 18 milhões de postos diretos e indiretos. As exportações do setor respondem por 25% do PIB nacional. Programas de certificação e compliance garantem condições dignas de trabalho nas propriedades rurais."
    },
    {
      num: 9, icon: "🏭", name: "Indústria, Inovação e Infraestrutura",
      color: "#FD6925",
      desc: "Construir infraestruturas resilientes, promover a industrialização inclusiva e sustentável, e fomentar a inovação, especialmente em tecnologias verdes.",
      agro: "O agritech brasileiro cresce 30% ao ano, com mais de 2.000 startups. A Embrapa, com 43 centros de pesquisa, desenvolve sementes adaptadas ao Cerrado. Drones, IA, sensoriamento remoto e biotecnologia revolucionam a produtividade sem ampliar a fronteira agrícola."
    },
    {
      num: 10, icon: "⚖️", name: "Redução das Desigualdades",
      color: "#DD1367",
      desc: "Reduzir a desigualdade dentro dos países e entre eles, promovendo inclusão social, econômica e política de todos, independentemente de idade, raça, gênero ou condição.",
      agro: "A agricultura familiar representa 77% dos estabelecimentos rurais e 33% da produção nacional. Políticas de crédito rural e assistência técnica redistribuem oportunidades. O agro no interior do Brasil é motor de desenvolvimento regional e redução das disparidades Norte-Sul."
    },
    {
      num: 11, icon: "🏙️", name: "Cidades e Comunidades Sustentáveis",
      color: "#FD9D24",
      desc: "Tornar as cidades e os assentamentos humanos inclusivos, seguros, resilientes e sustentáveis, oferecendo acesso a moradia, transporte e serviços básicos.",
      agro: "O desenvolvimento do agronegócio no interior atrai investimentos e cria polos urbanos sustentáveis. Cidades como Sorriso (MT), Rondonópolis e Sinop crescem de forma planejada apoiadas na cadeia agroindustrial, evitando o inchaço das metrópoles."
    },
    {
      num: 12, icon: "♻️", name: "Consumo e Produção Responsáveis",
      color: "#BF8B2E",
      desc: "Assegurar padrões de produção e de consumo sustentáveis, reduzindo desperdícios, promovendo economia circular e uso eficiente dos recursos naturais.",
      agro: "O plantio direto, praticado em 63% das áreas agrícolas brasileiras, elimina o revolvimento do solo e reduz emissões. O aproveitamento de resíduos agrícolas (biogás, compostagem) fecha ciclos produtivos. Certificações como Rainforest Alliance e USDA Organic orientam o consumo responsável."
    },
    {
      num: 13, icon: "🌡️", name: "Ação Contra a Mudança Global do Clima",
      color: "#3F7E44",
      desc: "Tomar medidas urgentes para combater a mudança climática e seus impactos, reduzindo emissões de gases de efeito estufa e aumentando a resiliência dos sistemas.",
      agro: "O Programa ABC+ financia práticas de baixa emissão de carbono. O Brasil comprometeu-se a desmatar zero até 2030. A integração lavoura-pecuária-floresta (ILPF) sequestra carbono do solo. O etanol brasileiro emite 90% menos CO₂ que a gasolina ao longo de seu ciclo de vida."
    },
    {
      num: 14, icon: "🐟", name: "Vida na Água",
      color: "#0A97D9",
      desc: "Conservar e usar de forma sustentável os oceanos, mares e recursos marinhos para o desenvolvimento sustentável, protegendo ecossistemas aquáticos.",
      agro: "O controle do uso de agroquímicos protege bacias hidrográficas que chegam ao mar. A aquicultura brasileira, especialmente de tilápia e camarão, cresce com práticas sustentáveis. A preservação do Pantanal e da Amazônia garante a saúde das bacias que alimentam o Atlântico."
    },
    {
      num: 15, icon: "🌳", name: "Vida Terrestre",
      color: "#56C02B",
      desc: "Proteger, recuperar e promover o uso sustentável dos ecossistemas terrestres, combater a desertificação, deter e reverter a degradação da terra e a perda de biodiversidade.",
      agro: "O Código Florestal exige que 80% do bioma amazônico seja preservado nas propriedades rurais (Reserva Legal). Programas de restauração já recuperaram milhões de hectares. A Moratória da Soja proíbe a compra de soja de áreas desmatadas na Amazônia desde 2006."
    },
    {
      num: 16, icon: "🕊️", name: "Paz, Justiça e Instituições Eficazes",
      color: "#00689D",
      desc: "Promover sociedades pacíficas e inclusivas para o desenvolvimento sustentável, proporcionar o acesso à justiça para todos e construir instituições eficazes, responsáveis e inclusivas.",
      agro: "O sistema de rastreabilidade bovina (SISBOV) e o Cadastro Ambiental Rural (CAR) são ferramentas de transparência e governança. A cadeia produtiva do agro pressiona por regularização fundiária e segurança jurídica, fortalecendo as instituições no campo."
    },
    {
      num: 17, icon: "🤝", name: "Parcerias e Meios de Implementação",
      color: "#19486A",
      desc: "Fortalecer os meios de implementação e revitalizar a parceria global para o desenvolvimento sustentável, mobilizando recursos financeiros, tecnológicos e promovendo o comércio.",
      agro: "O agronegócio brasileiro lidera iniciativas como o TropicalForest Alliance e o Fórum de Cúpula sobre Sistemas Alimentares. A parceria entre governo, setor privado e ONGs (ex.: parceria com países africanos no programa ProSAVANA) transfere tecnologia tropical sustentável para nações em desenvolvimento."
    }
  ];
  
  // ── DOM READY ────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initNav();
    initMobileMenu();
    initOdsGrid();
    initModal();
    initReveal();
    initCounters();
    initDadoBars();
  });
  
  // ── LOADER ───────────────────────────────────────────
  function initLoader() {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
      }, 800);
    });
    document.body.style.overflow = 'hidden';
  }
  
  // ── CURSOR ───────────────────────────────────────────
  function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower) return;
  
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
  
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });
  
    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
  }
  
  // ── NAV ──────────────────────────────────────────────
  function initNav() {
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }
  
  // ── MOBILE MENU ──────────────────────────────────────
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    const close = document.getElementById('mobileClose');
    const links = document.querySelectorAll('.mobile-link');
  
    toggle.addEventListener('click', () => menu.classList.add('open'));
    close.addEventListener('click', () => menu.classList.remove('open'));
    links.forEach(link => {
      link.addEventListener('click', () => menu.classList.remove('open'));
    });
  }
  
  // ── ODS GRID ─────────────────────────────────────────
  function initOdsGrid() {
    const grid = document.getElementById('odsGrid');
    if (!grid) return;
  
    odsData.forEach((ods, i) => {
      const card = document.createElement('div');
      card.className = 'ods-card reveal';
      card.style.background = ods.color;
      card.style.transitionDelay = `${(i % 4) * 60}ms`;
      card.setAttribute('data-index', i);
      card.innerHTML = `
        <span class="ods-card-icon">${ods.icon}</span>
        <span class="ods-card-num">ODS ${ods.num}</span>
        <span class="ods-card-name">${ods.name}</span>
      `;
      card.addEventListener('click', () => openModal(i));
      grid.appendChild(card);
    });
  }
  
  // ── MODAL ────────────────────────────────────────────
  function initModal() {
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');
  
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    closeBtn.addEventListener('click', closeModal);
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }
  
  function openModal(index) {
    const ods = odsData[index];
    const overlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
  
    document.getElementById('modalIcon').textContent = ods.icon;
    document.getElementById('modalNum').textContent = `OBJETIVO ${ods.num} DE 17`;
    document.getElementById('modalTitle').textContent = ods.name;
    document.getElementById('modalDesc').textContent = ods.desc;
    document.getElementById('modalAgro').textContent = ods.agro;
  
    modal.style.borderTop = `4px solid ${ods.color}`;
  
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  
  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
  
  // ── REVEAL ON SCROLL ─────────────────────────────────
  function initReveal() {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(() => el.classList.add('revealed'), parseInt(delay));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
  
    elements.forEach(el => observer.observe(el));
  }
  
  // ── COUNTER ANIMATION ────────────────────────────────
  function initCounters() {
    const counters = document.querySelectorAll('.counter-num');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
  
    counters.forEach(c => observer.observe(c));
  }
  
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
  
    const update = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current < target) requestAnimationFrame(update);
      else el.textContent = target;
    };
    requestAnimationFrame(update);
  }
  
  // ── DADO BARS ANIMATION ──────────────────────────────
  function initDadoBars() {
    const dadoNums = document.querySelectorAll('.dado-num');
    const fills = document.querySelectorAll('.dado-fill');
  
    // Animação especial para os números dos dados (alguns têm sufixo)
    const dadoAnimations = [
      { display: '24,8%', target: 248 },
      { display: '180M/t', target: 180 },
      { display: '66%', target: 66 },
      { display: '66M ha', target: 66 },
    ];
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const numEl = card.querySelector('.dado-num');
          const fill = card.querySelector('.dado-fill');
          const idx = [...document.querySelectorAll('.dado-card')].indexOf(card);
  
          if (numEl && dadoAnimations[idx]) {
            animateDadoNum(numEl, dadoAnimations[idx].target, dadoAnimations[idx].display);
          }
          if (fill) {
            const width = fill.dataset.width;
            fill.style.width = width;
          }
  
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.3 });
  
    document.querySelectorAll('.dado-card').forEach(card => observer.observe(card));
  }
  
  function animateDadoNum(el, target, finalDisplay) {
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;
  
    const update = () => {
      current = Math.min(current + step, target);
      const display = finalDisplay.replace(String(target), Math.floor(current));
      el.textContent = display;
      if (current < target) requestAnimationFrame(update);
      else el.textContent = finalDisplay;
    };
    requestAnimationFrame(update);
  }
  
  // ── SMOOTH SCROLL ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
  
  // ── PARALLAX BLOBS ───────────────────────────────────
  window.addEventListener('scroll', () => {
    const blobs = document.querySelectorAll('.hero-blob');
    const scrollY = window.scrollY;
    if (blobs.length) {
      blobs[0].style.transform = `translateY(${scrollY * 0.15}px)`;
      blobs[1].style.transform = `translateY(${-scrollY * 0.1}px)`;
      blobs[2].style.transform = `translateY(${scrollY * 0.08}px)`;
    }
  });
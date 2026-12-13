/* ==========================================================================
   Утро без отёков · Ия Цымбал
   60fps GPU scroll story · Живой Конструктор связки · Canvas 1080×1350 PNG
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    botUsername: 'tsymbal_utro_bot',
    targetNewYear: '2026-12-31T23:59:59+03:00'
  };

  /* ------------------------------------------------------------------------
     Motion preference helper (honors ?motion=1 -> html.force-motion)
     ------------------------------------------------------------------------ */
  const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
  function isMotionEnabled() {
    if (document.documentElement.classList.contains('force-motion')) return true;
    return !motionMql.matches;
  }

  /* ------------------------------------------------------------------------
     1. CONTINUOUS SCROLL STORY (GPU-only transform + opacity + SVG dashoffset)
     ------------------------------------------------------------------------ */
  const envPearl = document.querySelector('.env-pearl-layer');
  const topBar = document.getElementById('topBar');
  const contourLine = document.getElementById('contourMeterLine');
  const stageLabel = document.getElementById('contourStageLabel');
  const heroOuterArc = document.querySelector('.hero-arc--outer');
  const heroMidArc = document.querySelector('.hero-arc--mid');
  const heroChipNutri = document.querySelector('.hero-chip--nutri');
  const heroChipCosmo = document.querySelector('.hero-chip--cosmo');
  const kineticBand = document.getElementById('kineticBand');
  const kineticTriggers = document.getElementById('kineticTriggers');
  const kineticClarity = document.getElementById('kineticClarity');
  const pricingSection = document.getElementById('pricing');

  let metrics = {
    maxScroll: 1,
    kineticTop: 800,
    kineticHeight: 600,
    pricingTop: 3200,
    winH: window.innerHeight
  };

  function measureLayout() {
    metrics.winH = window.innerHeight || 900;
    metrics.maxScroll = Math.max(1, document.documentElement.scrollHeight - metrics.winH);
    if (kineticBand) {
      const r = kineticBand.getBoundingClientRect();
      metrics.kineticTop = r.top + window.scrollY;
      metrics.kineticHeight = r.height || 600;
    }
    if (pricingSection) {
      metrics.pricingTop = pricingSection.getBoundingClientRect().top + window.scrollY;
    }
  }

  let rafPending = false;
  function updateOnScroll() {
    rafPending = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const p = Math.min(1, Math.max(0, y / metrics.maxScroll));

    // Optical mist -> pearl clarity
    if (envPearl) {
      const pearlOpacity = Math.min(1, Math.max(0, y / 440));
      envPearl.style.opacity = pearlOpacity.toFixed(3);
    }

    // Header state + contour meter
    if (topBar) {
      topBar.classList.toggle('is-clear', y > 160 && y < metrics.pricingTop - 50);
      topBar.classList.toggle('is-deep', y >= metrics.pricingTop - 50);
    }

    if (contourLine) {
      const dashOffset = 112 * (1 - p);
      contourLine.style.strokeDashoffset = dashOffset.toFixed(1);
    }

    if (stageLabel) {
      if (p < 0.22) stageLabel.textContent = '01 · Застой';
      else if (p < 0.5) stageLabel.textContent = '02 · Двойная связка';
      else if (p < 0.8) stageLabel.textContent = '03 · Свой протокол';
      else stageLabel.textContent = '04 · К 31 декабря';
    }

    if (!isMotionEnabled()) return;

    // Living Node 1: Hero Contour Convergence (first 520px)
    const heroP = Math.min(1, Math.max(0, y / 520));
    if (heroOuterArc) {
      const s = 1 - heroP * 0.14;
      heroOuterArc.style.transform = `scale(${s.toFixed(4)})`;
      heroOuterArc.style.opacity = (1 - heroP * 0.48).toFixed(3);
    }
    if (heroMidArc) {
      const s = 1 - heroP * 0.08;
      heroMidArc.style.transform = `scale(${s.toFixed(4)})`;
    }
    if (heroChipNutri) {
      heroChipNutri.style.transform = `translate3d(0, ${(heroP * -16).toFixed(1)}px, 0)`;
    }
    if (heroChipCosmo) {
      heroChipCosmo.style.transform = `translate3d(0, ${(heroP * 14).toFixed(1)}px, 0)`;
    }

    // Living Node 2: Kinetic Ribbon opposing translate3d
    if (kineticTriggers && kineticClarity) {
      const start = metrics.kineticTop - metrics.winH;
      const span = metrics.winH + metrics.kineticHeight * 0.7;
      const kp = Math.min(1, Math.max(0, (y - start) / Math.max(1, span)));
      const shift = (kp - 0.5) * 90;
      kineticTriggers.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
      kineticTriggers.style.opacity = (0.85 - kp * 0.42).toFixed(3);
      kineticClarity.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      kineticClarity.style.opacity = (0.55 + kp * 0.45).toFixed(3);
    }
  }

  function scheduleScrollUpdate() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', () => {
    measureLayout();
    scheduleScrollUpdate();
  }, { passive: true });

  /* ------------------------------------------------------------------------
     2. LIVING NODE 3: STICKY DUAL-FLOW SCENE
     ------------------------------------------------------------------------ */
  const flowStage = document.getElementById('flowStage');
  const flowStageBadge = document.getElementById('flowStageBadge');
  const flowDiagramCaption = document.getElementById('flowDiagramCaption');
  const flowSteps = Array.from(document.querySelectorAll('.flow-step'));
  const flowTabs = Array.from(document.querySelectorAll('.flow-tab'));

  const FLOW_COPY = {
    1: {
      badge: 'Шаг 01 · Задержка жидкости',
      caption: 'Поздняя соль, недосып и сухой воздух задерживают жидкость в тканях ещё до того, как вы откроете баночку крема.'
    },
    2: {
      badge: 'Шаг 02 · Барьер на поверхности',
      caption: 'Когда вечерний уход перегружен плотным кремом, утренние сыворотки и патчи дают лишь короткий визуальный эффект.'
    },
    3: {
      badge: 'Шаг 03 · Стыковка двух слоёв',
      caption: 'Еда и вода снимают внутреннюю задержку, а 6-минутный дренаж и зимние активы возвращают чёткий овал и ровный тон.'
    }
  };

  function setFlowStep(stepNum) {
    const num = String(stepNum);
    if (flowStage) flowStage.setAttribute('data-active-step', num);
    if (flowStageBadge && FLOW_COPY[num]) flowStageBadge.textContent = FLOW_COPY[num].badge;
    if (flowDiagramCaption && FLOW_COPY[num]) flowDiagramCaption.textContent = FLOW_COPY[num].caption;

    flowSteps.forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-step') === num);
    });
    flowTabs.forEach((btn) => {
      const active = btn.getAttribute('data-flow-step') === num;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  flowSteps.forEach((stepEl) => {
    stepEl.addEventListener('click', () => setFlowStep(stepEl.getAttribute('data-step')));
  });
  flowTabs.forEach((tabEl) => {
    tabEl.addEventListener('click', () => setFlowStep(tabEl.getAttribute('data-flow-step')));
  });

  if ('IntersectionObserver' in window && flowSteps.length) {
    const flowObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1080) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFlowStep(entry.target.getAttribute('data-step'));
          }
        });
      },
      { rootMargin: '-36% 0px -44% 0px', threshold: 0.1 }
    );
    flowSteps.forEach((el) => flowObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. SIGNATURE FEATURE: ЖИВОЙ КОНСТРУКТОР СВЯЗКИ + PNG EXPORT
     ------------------------------------------------------------------------ */
  const ZONES = {
    eyes: {
      label: 'Веки',
      fullName: 'Веки и зона глаз',
      cosmoMove: {
        title: 'Бережный орбитальный отток без растягивания',
        text: 'Лёгкие помпажные касания подушечками безымянных пальцев по костному краю к вискам и вниз к ушам в течение 2 минут.'
      },
      cosmoActives: {
        title: 'Точная граница крема + кофеин и пептиды',
        text: 'Наносите гель с кофеином или эсцином строго по косточке, отступая от линии ресниц, чтобы вечером состав не притягивал воду.'
      },
      botFocus: 'Акцент на орбитальную зону: охлаждённые ложки на 30 секунд без льда и невесомый гель с кофеином.'
    },
    cheeks: {
      label: 'Щёки и скулы',
      fullName: 'Щёки и скулы',
      cosmoMove: {
        title: 'Скульптурный отток от крыльев носа к ушам',
        text: 'Плавные скользящие движения по сыворотке вдоль скуловой дуги к предушной зоне и мягкий спуск по боковой линии шеи.'
      },
      cosmoActives: {
        title: 'Свежий тон: ниацинамид и мягкие энзимы',
        text: 'Утром мягкое умывание без скрипа, затем сыворотка с ниацинамидом или витамином C для ясного цвета лица и ровной базы под макияж.'
      },
      botFocus: 'Акцент на среднюю треть лица: убираем пастозность в зоне щёк и подсвечиваем линию скул перед выходом.'
    },
    oval: {
      label: 'Овал лица',
      fullName: 'Овал и нижняя треть',
      cosmoMove: {
        title: 'Освобождение шеи, жевательных мышц и овала',
        text: 'Расслабьте боковые мышцы шеи, проведите мягкий дренаж от подбородка к мочкам ушей и направьте отток вниз к надключичным ямкам.'
      },
      cosmoActives: {
        title: 'Пептидный флюид и лёгкий зимний крем',
        text: 'Закройте увлажняющую сыворотку лёгкой эмульсией с церамидами, чтобы подтянуть текстуру кожи без тяжёлой плёнки.'
      },
      botFocus: 'Акцент на нижнюю треть: разгружаем шею и возвращаем чёткий угол челюсти за 6 минут.'
    },
    full: {
      label: 'Всё лицо и тело',
      fullName: 'Лицо, шея и лёгкость тела',
      cosmoMove: {
        title: 'Полный 7-минутный лимфодренаж сверху вниз',
        text: 'Начните с мягкого пробуждения ключиц и плеч, затем пройдите лицо по массажным линиям и завершите лёгкой встряской стоп.'
      },
      cosmoActives: {
        title: 'Контрастное умывание и барьерный уход',
        text: 'Тёпло-прохладная вода без ледяного шока, тонер-мист на влажную кожу и крем со скваланом для комфорта в мороз.'
      },
      botFocus: 'Полный цикл «Лицо + Тело»: запускаем общий отток, чтобы кольца сидели свободно и лицо выглядело отдохнувшим.'
    }
  };

  const TRIGGERS = {
    party: {
      label: 'Перед корпоративом',
      codeNum: '#1',
      moduleName: 'Связка «За 3–7 дней до корпоратива и Нового года» + видео дренажа',
      nutriSteps: [
        {
          title: 'Антиотёчная тарелка за 3 дня до фото',
          text: 'Соберите ужин из обычного белка, зелени и овощей, богатых калием (авокадо, шпинат, печёный батат), сократив скрытую соль в соусах.'
        },
        {
          title: 'Водный ритм до 18:00',
          text: 'Выпейте основную часть тёплой чистой воды в первой половине дня, оставив на вечер лишь несколько глотков без сладких напитков.'
        }
      ],
      botMorning: 'Тёплый стакан воды сразу после пробуждения, 6 минут дренажа к ключицам и мягкая энзимная пудра для ровного тона под макияж.',
      botEvening: 'Лёгкий белковый ужин за 3 часа до сна. Ночной крем нанесите за 1,5 часа до подушки, оставив кожу вокруг глаз лёгкой.',
      botSos: 'За 2 часа до выхода: прохладный компресс на 40 секунд, сыворотка с кофеином и невесомая увлажняющая база под тон.'
    },
    jan1: {
      label: 'Утро 1 января',
      codeNum: '#2',
      moduleName: 'Связка «После застолья, шампанского и 1 января» + 12-мин восстановление',
      nutriSteps: [
        {
          title: 'Спокойный выход без кофе натощак',
          text: 'Начните утро с 300 мл тёплой воды с долькой лимона и завтрака с белком и зеленью; крепкий кофе перенесите на 40 минут позже.'
        },
        {
          title: 'Баланс жидкости после соли и игристого',
          text: 'Добавьте в день свежий огурец, петрушку, запечённые овощи и тёплый травяной настой, чтобы мягко вывести избыток натрия.'
        }
      ],
      botMorning: '12-минутное пробуждение лица: тёплая вода, мягкая разминка плеч, прохладные патчи с кофеином и лёгкий отток к ключицам.',
      botEvening: 'Накануне праздника держите правило «бокал воды на каждый бокал игристого» и добавляйте на тарелку свежую зелень.',
      botSos: 'Сценарий «Утро 1 января»: исключаем лёд и жёсткие скрабы, восстанавливаем влагу тонером и за 10 минут возвращаем свежий взгляд.'
    },
    winter: {
      label: 'Зимние батареи',
      codeNum: '#4',
      moduleName: 'Связка «Зимние батареи: стянутость и одутловатость» + ревизия крема',
      nutriSteps: [
        {
          title: 'Полезные жиры и равномерная вода зимой',
          text: 'Поддержите кожу изнутри жирной рыбой, оливковым маслом или орехами в обед и пейте тёплую воду небольшими порциями весь день.'
        },
        {
          title: 'Ужин без переизбытка простых углеводов',
          text: 'Замените поздние сладости к чаю горстью ягод или белковым перекусом, чтобы ткани меньше удерживали влагу ночью.'
        }
      ],
      botMorning: 'Умывание прохладной водой без агрессивного геля, увлажняющая сыворотка и плотное закрытие кремом с церамидами за 30 минут до мороза.',
      botEvening: 'Ревизия вечернего слоя: уберите тяжёлую окклюзию прямо перед сном, наносите уход за 1,5–2 часа до подушки и проветрите спальню.',
      botSos: 'Экспресс-комфорт для стянутой кожи: слоистый тонер + капля сквалана перед макияжем, чтобы тон лёг ровно и без шелушений.'
    },
    stress: {
      label: 'Стресс и недосып',
      codeNum: '#3',
      moduleName: 'Связка «Стресс, дедлайны и 5 часов сна» + снятие спазма лица',
      nutriSteps: [
        {
          title: 'Поддержка едой при высоком кортизоле',
          text: 'Добавьте в ужин продукты с магнием и белком (индейка, гречка, тыквенные семечки, зелень), чтобы снять вечернюю тягу к сладкому.'
        },
        {
          title: 'Кофеиновый стоп после 14:00',
          text: 'Переключитесь во второй половине дня на тёплую воду и мятный или ромашковый чай для более глубокого восстановительного сна.'
        }
      ],
      botMorning: '2-минутное расслабление жевательных мышц и шеи перед зеркалом, затем антиоксидантная сыворотка против тусклого оттенка кожи.',
      botEvening: 'Тёплый душ на воротниковую зону, 4 спокойных длинных выдоха и отказ от яркого экрана за 30 минут до сна.',
      botSos: 'После 5 часов сна: мягкое пробуждение ключиц, кофеиновая сыворотка под глаза и свежий мист поверх крема.'
    }
  };

  const GOALS = {
    contour: {
      label: 'Чёткий контур за 7 дней',
      time: '14 мин дома',
      headlinePrefix: 'Чёткий контур',
      cosmoExtra: 'Повторяйте 6-минутный утренний дренаж 7 дней подряд: мягкая регулярность даёт более заметный рельеф, чем разовые усилия.'
    },
    barrier: {
      label: 'Свежий тон и барьер',
      time: '12 мин дома',
      headlinePrefix: 'Свежий тон и барьер',
      cosmoExtra: 'Закрывайте увлажнение кремом с церамидами или скваланом, чтобы сухой зимний воздух в помещении не вытягивал влагу.'
    },
    sos: {
      label: 'Экспресс SOS за 15 мин',
      time: '15 мин экспресс',
      headlinePrefix: 'Экспресс-свежесть за 15 минут',
      cosmoExtra: 'Используйте прохладный компресс (10–12 °C без льда), быстрый отток к ключицам и невесомый гель с кофеином перед макияжем.'
    }
  };

  const state = {
    zone: 'oval',
    trigger: 'party',
    goal: 'contour',
    botSlot: 'morning',
    modalContext: {
      code: 'combo_oval_party_contour',
      label: 'Овал лица + Перед корпоративом',
      step: 'start'
    }
  };

  const faceZoneEls = Array.from(document.querySelectorAll('.face-zone'));
  const zoneBtns = Array.from(document.querySelectorAll('[data-zone-btn]'));
  const triggerBtns = Array.from(document.querySelectorAll('[data-trigger-btn]'));
  const goalBtns = Array.from(document.querySelectorAll('[data-goal-btn]'));
  const miniTabs = Array.from(document.querySelectorAll('[data-bot-slot]'));

  const zoneActiveLabel = document.getElementById('zoneActiveLabel');
  const comboCard = document.getElementById('comboCard');
  const comboCodeEl = document.getElementById('comboCode');
  const comboTitleEl = document.getElementById('comboTitle');
  const comboTimeEl = document.getElementById('comboTime');
  const comboNutriList = document.getElementById('comboNutriList');
  const comboCosmoList = document.getElementById('comboCosmoList');
  const comboDeepLinkPreview = document.getElementById('comboDeepLinkPreview');
  const comboBotBubble = document.getElementById('comboBotBubble');
  const comboModuleName = document.getElementById('comboModuleName');

  function getCurrentStartParam() {
    return `combo_${state.zone}_${state.trigger}_${state.goal}`;
  }

  function getCurrentDeepLink(startParam) {
    return `https://t.me/${CONFIG.botUsername}?start=${startParam}`;
  }

  function renderConstructor(animate) {
    const z = ZONES[state.zone];
    const t = TRIGGERS[state.trigger];
    const g = GOALS[state.goal];
    const startParam = getCurrentStartParam();

    // Sync SVG & pill buttons
    faceZoneEls.forEach((el) => {
      const selected = el.getAttribute('data-zone') === state.zone;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-pressed', String(selected));
    });
    zoneBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-zone-btn') === state.zone);
    });
    triggerBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-trigger-btn') === state.trigger);
    });
    goalBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-goal-btn') === state.goal);
    });

    if (zoneActiveLabel) zoneActiveLabel.textContent = z.label;

    if (animate && comboCard && isMotionEnabled()) {
      comboCard.classList.add('is-updating');
      window.setTimeout(() => comboCard.classList.remove('is-updating'), 140);
    }

    if (comboCodeEl) {
      comboCodeEl.textContent = `Связка ${t.codeNum} · ${z.label} + ${t.label}`;
    }
    if (comboTitleEl) {
      comboTitleEl.textContent = `${g.headlinePrefix}: ${z.fullName.toLowerCase()}`;
    }
    if (comboTimeEl) {
      comboTimeEl.textContent = g.time;
    }

    // Build nutrition list safely via DOM nodes
    if (comboNutriList) {
      comboNutriList.textContent = '';
      t.nutriSteps.forEach((item) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = item.title;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(item.text));
        comboNutriList.appendChild(li);
      });
    }

    // Build cosmetology list
    if (comboCosmoList) {
      comboCosmoList.textContent = '';
      const cosmoItems = [
        z.cosmoMove,
        {
          title: z.cosmoActives.title,
          text: `${z.cosmoActives.text} ${g.cosmoExtra}`
        }
      ];
      cosmoItems.forEach((item) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = item.title;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(item.text));
        comboCosmoList.appendChild(li);
      });
    }

    if (comboDeepLinkPreview) {
      comboDeepLinkPreview.textContent = `?start=${startParam}`;
    }
    if (comboModuleName) {
      comboModuleName.textContent = t.moduleName;
    }

    renderComboBotBubble();
  }

  function renderComboBotBubble() {
    if (!comboBotBubble) return;
    const z = ZONES[state.zone];
    const t = TRIGGERS[state.trigger];

    miniTabs.forEach((tab) => {
      const active = tab.getAttribute('data-bot-slot') === state.botSlot;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    let mainLine = t.botMorning;
    let slotTitle = 'Утренняя карточка в боте';
    if (state.botSlot === 'evening') {
      mainLine = t.botEvening;
      slotTitle = 'Вечерняя подготовка в боте';
    } else if (state.botSlot === 'sos') {
      mainLine = t.botSos;
      slotTitle = 'SOS-протокол на 1 января и после вечеринки';
    }

    comboBotBubble.textContent = '';
    const titleEl = document.createElement('strong');
    titleEl.textContent = `${slotTitle}: `;
    comboBotBubble.appendChild(titleEl);
    comboBotBubble.appendChild(document.createTextNode(mainLine));

    const quote = document.createElement('div');
    quote.className = 'bot-bubble__quote';
    quote.textContent = z.botFocus;
    comboBotBubble.appendChild(quote);
  }

  // Bind SVG face zones (click + Enter/Space keyboard access)
  faceZoneEls.forEach((el) => {
    const activate = () => {
      state.zone = el.getAttribute('data-zone');
      renderConstructor(true);
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        activate();
      }
    });
  });

  zoneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.zone = btn.getAttribute('data-zone-btn');
      renderConstructor(true);
    });
  });

  triggerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.trigger = btn.getAttribute('data-trigger-btn');
      if (state.trigger === 'jan1') state.botSlot = 'sos';
      renderConstructor(true);
    });
  });

  goalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goal = btn.getAttribute('data-goal-btn');
      if (state.goal === 'sos') state.botSlot = 'sos';
      renderConstructor(true);
    });
  });

  miniTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.botSlot = tab.getAttribute('data-bot-slot');
      renderComboBotBubble();
    });
  });

  /* ------------------------------------------------------------------------
     4. CANVAS 2D -> CRISP 1080×1350 PNG MEMO CARD GENERATOR
     ------------------------------------------------------------------------ */
  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(/\s+/);
    let line = '';
    let drawn = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y + drawn * lineHeight);
        drawn++;
        if (maxLines && drawn >= maxLines) return y + drawn * lineHeight;
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, y + drawn * lineHeight);
      drawn++;
    }
    return y + drawn * lineHeight;
  }

  async function generateAndDownloadMemoPng(triggerBtn) {
    const canvas = document.getElementById('memoCanvas');
    if (!canvas) return;

    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (e) {}
    }

    const W = 1080;
    const H = 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const z = ZONES[state.zone];
    const t = TRIGGERS[state.trigger];
    const g = GOALS[state.goal];
    const startParam = getCurrentStartParam();

    // Background mist -> pearl gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#E8EFEF');
    bgGrad.addColorStop(0.42, '#F7FAF9');
    bgGrad.addColorStop(1, '#F2F8F7');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Delicate sculptural contour arcs (top-right decoration)
    ctx.save();
    ctx.strokeStyle = 'rgba(17, 107, 110, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(920, 170, 220, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(17, 107, 110, 0.09)';
    ctx.beginPath();
    ctx.arc(920, 170, 290, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Top brand header
    ctx.fillStyle = '#116B6E';
    ctx.beginPath();
    ctx.arc(82, 86, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 22px "Nata Sans", sans-serif';
    ctx.fillStyle = '#12282B';
    ctx.fillText('ИЯ ЦЫМБАЛ  ·  УТРО БЕЗ ОТЁКОВ', 106, 94);

    ctx.font = '600 21px "Nata Sans", sans-serif';
    ctx.fillStyle = '#0F5E61';
    ctx.textAlign = 'right';
    ctx.fillText(`СВЯЗКА ${t.codeNum}  ·  ${g.time.toUpperCase()}`, W - 72, 94);
    ctx.textAlign = 'left';

    // Hairline divider
    ctx.strokeStyle = '#CBE0DF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 132);
    ctx.lineTo(W - 72, 132);
    ctx.stroke();

    // Main Editorial Title
    ctx.font = '780 54px "Nata Sans", sans-serif';
    ctx.fillStyle = '#12282B';
    const nextY = wrapCanvasText(ctx, `${g.headlinePrefix}`, 72, 212, W - 144, 64, 2);

    ctx.font = 'italic 400 44px "Arsenal", sans-serif';
    ctx.fillStyle = '#0F5E61';
    ctx.fillText(`${z.fullName} · ${t.label}`, 72, nextY + 12);

    // Selection Chips row
    const chips = [
      { text: `Зона: ${z.label}`, bg: '#FFFFFF', fg: '#12282B' },
      { text: t.label, bg: '#DEF0EF', fg: '#0D5558' },
      { text: g.label, bg: '#E3EEF5', fg: '#25506B' }
    ];
    let chipX = 72;
    const chipY = nextY + 46;
    ctx.font = '600 21px "Nata Sans", sans-serif';
    chips.forEach((chip) => {
      const tw = ctx.measureText(chip.text).width;
      const pw = tw + 40;
      drawRoundedRect(ctx, chipX, chipY, pw, 48, 24);
      ctx.fillStyle = chip.bg;
      ctx.fill();
      ctx.strokeStyle = '#CBE0DF';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = chip.fg;
      ctx.fillText(chip.text, chipX + 20, chipY + 31);
      chipX += pw + 14;
    });

    // CARD 1: ИЗНУТРИ (НУТРИЦИОЛОГИЯ)
    const c1Y = chipY + 82;
    const cardH = 330;
    drawRoundedRect(ctx, 72, c1Y, W - 144, cardH, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#CBE0DF';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawRoundedRect(ctx, 108, c1Y + 32, 340, 40, 20);
    ctx.fillStyle = '#DEF0EF';
    ctx.fill();
    ctx.font = '700 19px "Nata Sans", sans-serif';
    ctx.fillStyle = '#0D5558';
    ctx.fillText('01 · ИЗНУТРИ · НУТРИЦИОЛОГИЯ', 128, c1Y + 59);

    let yCursor = c1Y + 114;
    t.nutriSteps.forEach((step) => {
      ctx.fillStyle = '#116B6E';
      ctx.beginPath();
      ctx.arc(118, yCursor - 8, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '700 24px "Nata Sans", sans-serif';
      ctx.fillStyle = '#12282B';
      ctx.fillText(step.title, 138, yCursor);

      ctx.font = '400 21px "Nata Sans", sans-serif';
      ctx.fillStyle = '#446063';
      yCursor = wrapCanvasText(ctx, step.text, 138, yCursor + 32, W - 260, 29, 3) + 22;
    });

    // CARD 2: СНАРУЖИ (КОСМЕТОЛОГИЯ)
    const c2Y = c1Y + cardH + 28;
    const card2H = 345;
    drawRoundedRect(ctx, 72, c2Y, W - 144, card2H, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#CBE0DF';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    drawRoundedRect(ctx, 108, c2Y + 32, 340, 40, 20);
    ctx.fillStyle = '#E3EEF5';
    ctx.fill();
    ctx.font = '700 19px "Nata Sans", sans-serif';
    ctx.fillStyle = '#25506B';
    ctx.fillText('02 · СНАРУЖИ · КОСМЕТОЛОГИЯ', 128, c2Y + 59);

    let y2Cursor = c2Y + 114;
    const cosmoList = [
      z.cosmoMove,
      { title: z.cosmoActives.title, text: z.cosmoActives.text }
    ];
    cosmoList.forEach((step) => {
      ctx.fillStyle = '#25506B';
      ctx.beginPath();
      ctx.arc(118, y2Cursor - 8, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '700 24px "Nata Sans", sans-serif';
      ctx.fillStyle = '#12282B';
      ctx.fillText(step.title, 138, y2Cursor);

      ctx.font = '400 21px "Nata Sans", sans-serif';
      ctx.fillStyle = '#446063';
      y2Cursor = wrapCanvasText(ctx, step.text, 138, y2Cursor + 32, W - 260, 29, 3) + 24;
    });

    // Bottom Deep-Water Bar
    const footY = H - 178;
    drawRoundedRect(ctx, 72, footY, W - 144, 124, 26);
    ctx.fillStyle = '#0E2629';
    ctx.fill();

    ctx.font = '740 26px "Nata Sans", sans-serif';
    ctx.fillStyle = '#F4FAF9';
    ctx.fillText('Полная связка и 6-мин видео дренажа в Telegram-боте', 110, footY + 52);

    ctx.font = '500 20px "Nata Sans", sans-serif';
    ctx.fillStyle = '#6FD3C7';
    ctx.fillText(`@${CONFIG.botUsername}  ·  ?start=${startParam}`, 110, footY + 88);

    ctx.font = '400 16px "Nata Sans", sans-serif';
    ctx.fillStyle = '#446063';
    ctx.textAlign = 'center';
    ctx.fillText('Памятка носит информационный характер и не заменяет очную консультацию врача', W / 2, H - 24);
    ctx.textAlign = 'left';

    // Convert to PNG blob and download (or Web Share on touch mobile if supported)
    const fileName = `tsymbal-svyazka-${state.zone}-${state.trigger}.png`;
    canvas.toBlob(async (blob) => {
      if (!blob) return;

      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      if (isTouch && navigator.canShare && navigator.share) {
        try {
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'Моя связка · Утро без отёков',
              text: 'Памятка от Ии Цымбал: питание и домашний уход к 31 декабря',
              files: [file]
            });
            return;
          }
        } catch (err) {
          // User cancelled share sheet or unsupported -> fallback to direct download
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);

      if (triggerBtn) {
        const labelSpan = triggerBtn.querySelector('span') || triggerBtn;
        const prev = labelSpan.textContent;
        labelSpan.textContent = 'Памятка сохранена · PNG';
        window.setTimeout(() => {
          labelSpan.textContent = prev;
        }, 2600);
      }
    }, 'image/png');
  }

  const downloadCardBtn = document.getElementById('downloadCardBtn');
  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', () => generateAndDownloadMemoPng(downloadCardBtn));
  }

  /* ------------------------------------------------------------------------
     5. LIVING NODE 4: COUNTDOWN TO DEC 31 + INTERACTIVE TELEGRAM SIMULATOR
     ------------------------------------------------------------------------ */
  function pluralRu(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function updateCountdown() {
    const el = document.getElementById('countdownText');
    if (!el) return;
    const now = new Date();
    const target = new Date(CONFIG.targetNewYear);
    const diffMs = target.getTime() - now.getTime();
    if (diffMs > 0) {
      const days = Math.max(1, Math.floor(diffMs / 86400000));
      el.textContent = `До 31 декабря осталось ${days} ${pluralRu(days, 'день', 'дня', 'дней')} · спокойный ритм без жёстких диет`;
    } else {
      el.textContent = 'Зимние и праздничные связки актуальны весь сезон';
    }
  }

  const SIM_SCENARIOS = {
    morning: {
      badge: 'Утро · 5 мин',
      messages: [
        { role: 'user', text: 'Выбрать связку: Утро перед важным днём', time: '08:05' },
        {
          role: 'bot',
          text: 'Доброе утро. Начинаем спокойно и без спешки, чтобы убрать лишнюю воду с лица за 5–7 минут.',
          quote: '1. Стакан тёплой воды до кофе.\n2. 6-минутный мягкий дренаж от центра лица к ушам и вниз к ключицам.\n3. Сыворотка с кофеином и лёгкий крем с церамидами.',
          time: '08:05'
        }
      ],
      buttons: [
        { label: 'Открыть видео дренажа (6 мин)', reply: 'Видео загружено внутри Telegram: 4 мягких движения руками без растягивания кожи и давления на веки.' },
        { label: 'Что выбрать на завтрак', reply: 'Оптимальная пара на утро: белок (яйца или рыба), свежая зелень и половина авокадо для баланса калия.' }
      ]
    },
    evening: {
      badge: 'Вечер · 7 мин',
      messages: [
        { role: 'user', text: 'Вечерняя проверка перед сном', time: '20:40' },
        {
          role: 'bot',
          text: 'Проверьте три детали сегодня вечером, чтобы проснуться со свежим овалом и открытым взглядом.',
          quote: '1. Плотный крем наносите за 1,5–2 часа до подушки.\n2. Крем для глаз оставляйте строго на костном крае.\n3. Проветрите спальню, чтобы сухой воздух батарей меньше нагружал кожу.',
          time: '20:40'
        }
      ],
      buttons: [
        { label: 'Шпаргалка активов на зиму', reply: 'Зимняя база без перегруза: мягкое очищение, увлажняющий тонер, ниацинамид и крем с церамидами или скваланом.' },
        { label: '2 мин на шею и челюсть', reply: 'Мягко промассируйте жевательные мышцы круговыми движениями 30 секунд и сделайте 4 спокойных длинных выдоха.' }
      ]
    },
    sos: {
      badge: 'SOS · 1 января',
      messages: [
        { role: 'user', text: 'Нужен протокол: Утро 1 января', time: '10:30' },
        {
          role: 'bot',
          text: 'Включаем 12-минутное восстановление лица после шампанского и праздничного стола.',
          quote: '1. 300 мл тёплой воды с лимоном, кофе переносим на 40 минут позже.\n2. Прохладный компресс (без льда) на 40 секунд.\n3. Кофеин + пептиды и быстрый отток к ключицам перед макияжем.',
          time: '10:30'
        }
      ],
      buttons: [
        { label: '3 правила за праздничным столом', reply: 'Стакан чистой воды на каждый бокал игристого, свежая зелень на тарелке и спокойный шаг перед сном.' },
        { label: 'Красные флаги (к врачу)', reply: 'При стойких плотных или асимметричных отёках, беременности или жалобах на давление и почки обратитесь на очный приём к врачу.' }
      ]
    }
  };

  const simSwitches = Array.from(document.querySelectorAll('[data-sim-mode]'));
  const simModeBadge = document.getElementById('simModeBadge');
  const simFeed = document.getElementById('simFeed');
  const simQuickReply = document.getElementById('simQuickReply');

  function appendTgMessage(container, msg) {
    const div = document.createElement('div');
    div.className = `tg-msg ${msg.role === 'user' ? 'tg-msg--user' : 'tg-msg--bot'}`;
    div.appendChild(document.createTextNode(msg.text));

    if (msg.quote) {
      const q = document.createElement('div');
      q.className = 'tg-msg__quote';
      msg.quote.split('\n').forEach((line, idx) => {
        if (idx > 0) q.appendChild(document.createElement('br'));
        q.appendChild(document.createTextNode(line));
      });
      div.appendChild(q);
    }

    if (msg.time) {
      const tEl = document.createElement('span');
      tEl.className = 'tg-msg__time';
      tEl.textContent = msg.time;
      div.appendChild(tEl);
    }
    container.appendChild(div);
  }

  function renderSimulator(modeKey) {
    const sc = SIM_SCENARIOS[modeKey] || SIM_SCENARIOS.morning;
    if (simModeBadge) simModeBadge.textContent = sc.badge;

    simSwitches.forEach((btn) => {
      const active = btn.getAttribute('data-sim-mode') === modeKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (simFeed) {
      simFeed.textContent = '';
      sc.messages.forEach((m) => appendTgMessage(simFeed, m));
    }

    if (simQuickReply) {
      simQuickReply.textContent = '';
      sc.buttons.forEach((btnDef) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tg-inline-btn';
        b.textContent = btnDef.label;
        b.addEventListener('click', () => {
          if (!simFeed) return;
          appendTgMessage(simFeed, { role: 'user', text: btnDef.label, time: 'сейчас' });
          appendTgMessage(simFeed, { role: 'bot', text: btnDef.reply, time: 'сейчас' });
          simFeed.scrollTop = simFeed.scrollHeight;
          b.disabled = true;
          b.style.opacity = '0.55';
        });
        simQuickReply.appendChild(b);
      });
    }
  }

  simSwitches.forEach((btn) => {
    btn.addEventListener('click', () => renderSimulator(btn.getAttribute('data-sim-mode')));
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE TELEGRAM-BOT PREVIEW MODAL (Zero dead links!)
     ------------------------------------------------------------------------ */
  const botModal = document.getElementById('botModal');
  const modalSelectedLabel = document.getElementById('modalSelectedLabel');
  const modalDeepLink = document.getElementById('modalDeepLink');
  const modalUserCmd = document.getElementById('modalUserCmd');
  const modalBotReply = document.getElementById('modalBotReply');
  const copyDeepLinkBtn = document.getElementById('copyDeepLinkBtn');
  const modalDownloadBtn = document.getElementById('modalDownloadBtn');
  const modalStepBtns = Array.from(document.querySelectorAll('[data-modal-step]'));

  function renderModalStep(stepKey) {
    state.modalContext.step = stepKey;
    modalStepBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-modal-step') === stepKey);
    });

    const z = ZONES[state.zone];
    const t = TRIGGERS[state.trigger];

    if (modalUserCmd) {
      if (stepKey === 'start') modalUserCmd.textContent = `/start ${state.modalContext.code}`;
      else if (stepKey === 'protocol') modalUserCmd.textContent = `Открыть связку: ${z.label} · ${t.label}`;
      else modalUserCmd.textContent = 'Перейти к активации доступа';
    }

    if (modalBotReply) {
      modalBotReply.textContent = '';
      if (stepKey === 'start') {
        modalBotReply.textContent = `Привет. Я вижу ваш выбор (${state.modalContext.label}). Бот сразу подгружает нужный сценарий без повторной анкеты и выдаёт короткую карточку на один экран телефона.`;
      } else if (stepKey === 'protocol') {
        modalBotReply.textContent = `Изнутри: ${t.nutriSteps[0].title}. Снаружи: ${z.cosmoMove.title}. Плюс 6-минутное видео мягкого дренажа лица и шеи прямо в переписке.`;
      } else {
        modalBotReply.textContent = 'Оплата СБП или картой внутри Telegram (с официальным чеком), мгновенное открытие меню всех 5 связок и бессрочный доступ без продлений.';
      }
    }
  }

  function openBotModal(code, label) {
    if (!botModal) return;
    state.modalContext.code = code;
    state.modalContext.label = label;

    if (modalSelectedLabel) modalSelectedLabel.textContent = label;
    if (modalDeepLink) modalDeepLink.textContent = getCurrentDeepLink(code);
    renderModalStep('start');

    botModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBotModal() {
    if (!botModal) return;
    botModal.hidden = true;
    document.body.style.overflow = '';
  }

  const openComboBotBtn = document.getElementById('openComboBotBtn');
  if (openComboBotBtn) {
    openComboBotBtn.addEventListener('click', () => {
      const z = ZONES[state.zone];
      const t = TRIGGERS[state.trigger];
      openBotModal(getCurrentStartParam(), `${z.label} + ${t.label}`);
    });
  }

  document.querySelectorAll('[data-open-bot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-open-bot') || getCurrentStartParam();
      const planName = btn.getAttribute('data-plan-name') || 'Предпросмотр Telegram-бота «Утро без отёков»';
      openBotModal(code, planName);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeBotModal);
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && botModal && !botModal.hidden) {
      closeBotModal();
    }
  });

  modalStepBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderModalStep(btn.getAttribute('data-modal-step')));
  });

  if (copyDeepLinkBtn && modalDeepLink) {
    copyDeepLinkBtn.addEventListener('click', async () => {
      const text = modalDeepLink.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        copyDeepLinkBtn.textContent = 'Скопировано';
      } catch (e) {
        copyDeepLinkBtn.textContent = 'Готово';
      }
      window.setTimeout(() => {
        copyDeepLinkBtn.textContent = 'Копировать';
      }, 2000);
    });
  }

  if (modalDownloadBtn) {
    modalDownloadBtn.addEventListener('click', () => generateAndDownloadMemoPng(modalDownloadBtn));
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  updateCountdown();
  renderConstructor(false);
  renderSimulator('morning');
  setFlowStep(1);
  measureLayout();
  updateOnScroll();

  window.addEventListener('load', () => {
    measureLayout();
    updateOnScroll();
  });
})();

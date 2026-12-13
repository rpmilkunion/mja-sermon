// =========================================================================
    // 1. SLIDE DECK METADATA & SPEAKER NOTES
    // =========================================================================
    const slideMeta = [
      {
        title: "Title & Sacred Diya",
        note: "Welcome everyone to our Class X seminar on 'The Sermon at Benares' by Betty Renshaw. Click the brass Diya to light the flame and set a reflective tone before moving to Slide 2."
      },
      {
        title: "Prince Siddhartha & The Four Sights",
        note: "Introduce Prince Siddhartha Gautama's sheltered life until age 25. Click through the Four Sights—a sick man, an aged man, a funeral procession, and a monk—to trace how reality sparked his renunciation."
      },
      {
        title: "Enlightenment & First Sermon at Benares",
        note: "Explain his seven years of wandering, seven days beneath the peepal (Bodhi) tree at Bodh Gaya, and his first sermon preached at Benares along the sacred Ganges. Click the Buddha scene to awaken dawn rays."
      },
      {
        title: "Kisa Gotami — 1. The Tragedy",
        note: "Begin Kisa Gotami's story on Page 4: her only son dies and she carries his lifeless body from neighbor to neighbor seeking medicine to bring him back."
      },
      {
        title: "Kisa Gotami — 2. The Desperate Search",
        note: "Continue Kisa Gotami's journey on Page 5 as she is guided to Sakyamuni, the Buddha, pleading for a cure for her dead son."
      },
      {
        title: "Kisa Gotami — 3. The Mustard Seed Condition",
        note: "Explore the Buddha's condition on Page 6: bring a handful of mustard seeds from a house where no one has lost a child, husband, parent, or friend."
      },
      {
        title: "Kisa Gotami — 4. The Realization",
        note: "Conclude Kisa Gotami's awakening on Page 7 as she watches the village lights flicker and go out at dusk, realizing that the living are few and the dead are many."
      },
      {
        title: "Parables of Mortality",
        note: "Highlight the Buddha's two vivid analogies: ripe fruits in danger of falling and earthen vessels destined to break. Click the apples on the tree or the pot on the table to demonstrate mortality and use Reset to replay."
      },
      {
        title: "Overcoming Grief & Peace of Mind",
        note: "Discuss why weeping and lamentation only deepen suffering. Drag the slider or click 'Awaken Full Peace of Mind' to show how letting go of grief brings peace of mind."
      },
      {
        title: "Key Themes, Symbolism & Class Poll",
        note: "Flip each symbol card to connect everyday images with deeper philosophical meaning, or switch to 'Class Poll / Quiz' to engage classmates in live discussion."
      },
      {
        title: "Conclusion & River Lotus Offering",
        note: "Summarize the three core takeaways—acceptance of mortality, shared human empathy, and inner peace—and click 'River Lotus' to send blossoms drifting across the screen."
      },
      {
        title: "Thank You",
        note: "Conclude the seminar warmly, invite questions or reflections from the class, and use 'Back to Title Slide' if you want to return to the opening screen."
      }
    ];

    let currentSlideIndex = 0;

    function lightSacredDiya() {
      const flameGroup = document.getElementById('diyaFlameGroup');
      const aura = document.getElementById('diyaAura');
      const r1 = document.getElementById('diyaRipple1');
      const r2 = document.getElementById('diyaRipple2');
      const petals = document.getElementById('slide1Petals');
      const actionBtn = document.getElementById('lightDiyaActionBtn');

      if (flameGroup) flameGroup.style.display = 'block';
      if (aura) aura.style.display = 'block';
      if (r1) r1.style.display = 'block';
      if (r2) r2.style.display = 'block';
      if (petals) petals.style.display = 'block';
      if (actionBtn) actionBtn.textContent = '✨ Sacred Diya Illuminated';

      spawnGoldenSparks();
    }

    function splitKisaIntoFourSlides() {
      const kisaSection = document.querySelector('.slide-container[data-slide="3"]');
      if (!kisaSection || kisaSection.dataset.splitDone === 'true') return;
      kisaSection.dataset.splitDone = 'true';

      const stageConfigs = [
        {
          eyebrow: '03A • The Parable of Kisa Gotami (1 of 4)',
          title: '1. The Tragedy — Her Only Son Dies',
          stageId: 'kisaStage0'
        },
        {
          eyebrow: '03B • The Parable of Kisa Gotami (2 of 4)',
          title: '2. The Desperate Search — Seeking the Buddha',
          stageId: 'kisaStage1'
        },
        {
          eyebrow: '03C • The Parable of Kisa Gotami (3 of 4)',
          title: '3. The Condition — A Handful of Mustard Seeds',
          stageId: 'kisaStage2'
        },
        {
          eyebrow: '03D • The Parable of Kisa Gotami (4 of 4)',
          title: '4. The Realization — Flickering Lights at Dusk',
          stageId: 'kisaStage3'
        }
      ];

      const parentCard = kisaSection.querySelector('.heritage-card');
      const stageNodes = stageConfigs.map(cfg => {
        const node = document.getElementById(cfg.stageId);
        if (node) {
          node.classList.add('active');
          node.style.display = 'grid';
        }
        return node;
      });

      const fragment = document.createDocumentFragment();
      stageConfigs.forEach((cfg, idx) => {
        const slideEl = document.createElement('section');
        slideEl.className = idx === 0 ? kisaSection.className : 'slide-container';

        const headerClone = kisaSection.querySelector('.slide-header').cloneNode(true);
        const cardClone = parentCard.cloneNode(false);
        cardClone.style.padding = '26px 32px';
        if (stageNodes[idx]) {
          cardClone.appendChild(stageNodes[idx]);
        }
        slideEl.appendChild(headerClone);
        slideEl.appendChild(cardClone);

        const eyebrowEl = slideEl.querySelector('.slide-header .eyebrow');
        const titleEl = slideEl.querySelector('.slide-header .slide-title');
        if (eyebrowEl) eyebrowEl.textContent = cfg.eyebrow;
        if (titleEl) titleEl.textContent = cfg.title;

        // Show the Mustard Seed Pouch option exclusively on Page 6
        if (idx !== 2) {
          const pouchBtn = slideEl.querySelector('button[onclick="summonMustardHand()"]');
          if (pouchBtn) pouchBtn.remove();
        }

        fragment.appendChild(slideEl);
      });

      const parentEl = kisaSection.parentNode;
      if (parentEl) {
        parentEl.insertBefore(fragment, kisaSection);
        kisaSection.remove();
      }

      const allSlides = document.querySelectorAll('.slide-container');
      allSlides.forEach((slide, idx) => {
        slide.setAttribute('data-slide', String(idx));
      });

      const overviewHeading = document.querySelector('#overviewModal h3');
      if (overviewHeading) {
        overviewHeading.textContent = `All ${allSlides.length} Seminar Slides — The Sermon at Benares`;
      }
    }

    function updateSlideUI() {
      const slides = document.querySelectorAll('.slide-container');
      const total = slides.length || slideMeta.length;
      currentSlideIndex = Math.max(0, Math.min(total - 1, currentSlideIndex));

      slides.forEach((slide, idx) => {
        slide.classList.toggle('slide-active', idx === currentSlideIndex);
      });

      const progressBar = document.getElementById('progressBar');
      if (progressBar) {
        progressBar.style.width = `${((currentSlideIndex + 1) / total) * 100}%`;
      }

      const counterEl = document.getElementById('slideCounter');
      if (counterEl) {
        counterEl.textContent = `${String(currentSlideIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }

      const hintEl = document.getElementById('slideTitleHint');
      const noteEl = document.getElementById('speakerNoteText');
      const meta = slideMeta[currentSlideIndex];
      if (meta) {
        if (hintEl) hintEl.textContent = meta.title;
        if (noteEl) noteEl.textContent = meta.note;
      }

      const dots = document.querySelectorAll('#dotIndicators .nav-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlideIndex);
      });

      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');
      if (prevBtn) prevBtn.disabled = currentSlideIndex === 0;
      if (nextBtn) nextBtn.disabled = currentSlideIndex === total - 1;

      if (currentSlideIndex !== 5) {
        hideEmergingSeedHand();
      }
    }

    function goToSlide(index) {
      currentSlideIndex = index;
      updateSlideUI();
    }

    function nextSlide() {
      const total = document.querySelectorAll('.slide-container').length || slideMeta.length;
      if (currentSlideIndex < total - 1) {
        currentSlideIndex++;
        updateSlideUI();
      }
    }

    function prevSlide() {
      if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateSlideUI();
      }
    }

    function buildDotsAndOverview() {
      const dotsContainer = document.getElementById('dotIndicators');
      const overviewGrid = document.getElementById('overviewGrid');

      if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slideMeta.forEach((item, idx) => {
          const dotBtn = document.createElement('button');
          dotBtn.type = 'button';
          dotBtn.className = 'nav-dot';
          dotBtn.title = `Slide ${idx + 1}: ${item.title}`;
          dotBtn.setAttribute('aria-label', `Go to slide ${idx + 1}: ${item.title}`);
          dotBtn.addEventListener('click', () => goToSlide(idx));
          dotsContainer.appendChild(dotBtn);
        });
      }

      if (overviewGrid) {
        overviewGrid.innerHTML = '';
        slideMeta.forEach((item, idx) => {
          const cardBtn = document.createElement('button');
          cardBtn.type = 'button';
          cardBtn.className = 'overview-card';
          cardBtn.innerHTML = `
            <span class="eyebrow" style="margin-bottom: 4px;">Slide ${String(idx + 1).padStart(2, '0')}</span>
            <div class="font-display" style="font-size: 15px; font-weight: 700; color: var(--maroon);">${item.title}</div>
          `;
          cardBtn.addEventListener('click', () => {
            goToSlide(idx);
            toggleOverview();
          });
          overviewGrid.appendChild(cardBtn);
        });
      }
    }

    function initDeck() {
      try {
        splitKisaIntoFourSlides();
        resizeCanvas();
        buildDotsAndOverview();
        updateSlideUI();
      } catch (err) {
        console.error('Failed to initialize presentation deck:', err);
      }
    }

    // =========================================================================
    // 2. SLIDE 3: BUDDHA BENEATH PEEPAL TREE & DAWN RAYS
    // =========================================================================
    function turnDharmachakra() {
      const sceneSvg = document.getElementById('buddhaPeepalSceneSvg');
      if (sceneSvg) {
        sceneSvg.classList.remove('awakened-glow');
        void sceneSvg.offsetWidth;
        sceneSvg.classList.add('awakened-glow');
      }
      const lightBeam = document.getElementById('enlightenmentLightBeam');
      if (lightBeam) {
        lightBeam.classList.remove('shining');
        void lightBeam.offsetWidth;
        lightBeam.classList.add('shining');
      }
      const outerAura = document.getElementById('buddhaOuterAura');
      if (outerAura) {
        outerAura.setAttribute('r', '44');
        outerAura.setAttribute('opacity', '0.78');
      }
      const glow = document.getElementById('gangesGlow');
      glow.classList.remove('dawn-lit');
      void glow.offsetWidth;
      glow.classList.add('dawn-lit');
      document.getElementById('benaresHighlightCard').classList.add('illuminated');
      spawnGoldenSparks();
    }

    // =========================================================================
    // 3. SLIDE 2: FOUR SIGHTS INTERACTIVE JOURNEY & EMBLEM PROPS
    // =========================================================================
    const sightsData = [
      {
        tag: "Encounter 1 of 4 • Age 25",
        emoji: "🤒",
        title: "The Shock of Physical Suffering",
        desc: "Born in 563 B.C. as Prince Siddhartha Gautama, he was shielded from all human sorrow for 25 years. While out hunting, seeing a sick man shattered his royal illusion—revealing that wealth cannot shield the body from pain and disease.",
        takeaway: "“No palace wall can shut out the universal truth of human vulnerability.”",
        progress: 25,
        label: "25% toward Renunciation"
      },
      {
        tag: "Encounter 2 of 4 • Age 25",
        emoji: "🦯",
        title: "The Reality of Old Age",
        desc: "Next, Siddhartha encountered a frail, bent aged man. He realized that youth, strength, and beauty are fleeting—and every living person must eventually face aging and decline.",
        takeaway: "“Youth is temporary; time spares neither prince nor pauper.”",
        progress: 50,
        label: "50% toward Renunciation"
      },
      {
        tag: "Encounter 3 of 4 • Age 25",
        emoji: "⚱️",
        title: "Confronting Mortality",
        desc: "Witnessing a weeping funeral procession deeply shook the young prince. For the first time, he understood that death is the inevitable destination of every life.",
        takeaway: "“Where there is birth, there is always the certainty of death.”",
        progress: 75,
        label: "75% toward Renunciation"
      },
      {
        tag: "Encounter 4 of 4 • The Turning Point",
        emoji: "🧘",
        title: "A Monk Begging for Alms",
        desc: "Finally, Siddhartha saw a calm, radiant monk begging for alms. Inspired by the monk's spiritual detachment, Siddhartha renounced his royalty at once to seek enlightenment.",
        takeaway: "“He went out into the world to seek truth concerning the sorrows he had witnessed.”",
        progress: 100,
        label: "100% — Departed for the Bodhi Tree!"
      }
    ];

    function triggerSightProp(idx) {
      selectSight(idx);
      const badge = document.getElementById(`sightProp${idx}`);
      if (!badge) return;
      badge.classList.remove('prop-active');
      void badge.offsetWidth;
      badge.classList.add('prop-active');
      setTimeout(() => badge.classList.remove('prop-active'), 750);
    }

    function selectSight(idx) {
      for (let i = 0; i < 4; i++) {
        const btn = document.getElementById(`sightBtn${i}`);
        const badge = document.getElementById(`sightProp${i}`);
        btn.classList.toggle('selected', i === idx);
        if (badge) badge.classList.toggle('prop-active', i === idx);
      }
      const d = sightsData[idx];
      document.getElementById('sightTag').textContent = d.tag;
      document.getElementById('sightEmoji').textContent = d.emoji;
      document.getElementById('sightTitle').textContent = d.title;
      document.getElementById('sightDesc').textContent = d.desc;
      document.getElementById('sightTakeaway').textContent = d.takeaway;
      document.getElementById('bodhiProgressBar').style.width = `${d.progress}%`;
      document.getElementById('bodhiProgressLabel').textContent = d.label;
    }

    // =========================================================================
    // 4. KISA GOTAMI STAGES & EMERGING MUSTARD SEED HAND PROP
    // =========================================================================
    let handHideTimer = null;

    function speakBuddhaName() {
      const cloudEl = document.getElementById('manBuddhaCloud');
      if (cloudEl) {
        cloudEl.classList.remove('active-cloud');
        void cloudEl.offsetWidth;
        cloudEl.classList.add('active-cloud');
      }
      spawnGoldenSparks();
    }

    function summonMustardHand() {
      const handEl = document.getElementById('emergingSeedHand');
      if (handEl) handEl.classList.add('visible');
      const seedHandsBox = document.getElementById('seedHandsBox');
      if (seedHandsBox) seedHandsBox.style.opacity = '1';
      const seedPileBadge = document.getElementById('seedPileBadge');
      if (seedPileBadge) seedPileBadge.style.display = 'inline-block';
      const seedStatusText = document.getElementById('seedStatusText');
      if (seedStatusText) {
        seedStatusText.innerHTML =
          '🌱 A hand holding mustard seeds appears on screen! Now click <strong>“Check Every House”</strong> or any house card.';
      }

      triggerMustardSeedsShower();

      if (handHideTimer) clearTimeout(handHideTimer);
      handHideTimer = setTimeout(() => {
        hideEmergingSeedHand();
      }, 4200);
    }

    function hideEmergingSeedHand() {
      const handEl = document.getElementById('emergingSeedHand');
      if (handEl) handEl.classList.remove('visible');
    }

    function checkEveryHouse() {
      const grid = document.getElementById('villageHousesGrid');
      if (grid) grid.classList.add('visible');
      const box = document.getElementById('seedHandsBox');
      if (box) box.style.opacity = '0.78';
      visitVillageHouse(0);
    }

    const houseResponses = [
      "“We can give you mustard seeds, but your condition is fulfilled here—death took our beloved father.”",
      "“We can give you mustard seeds, but your condition is fulfilled here—we have already lost our child.”",
      "“We can give you mustard seeds, but your condition is fulfilled here—a dear friend of our house has died.”"
    ];
    let visitedHousesCount = 0;

    function visitVillageHouse(idx) {
      const card = document.getElementById(`villageHouse${idx}`);
      const cloud = document.getElementById(`houseCloud${idx}`);
      if (!card || !cloud) return;

      if (!card.classList.contains('visited-house')) {
        card.classList.add('visited-house');
        visitedHousesCount++;
      }

      for (let i = 0; i < 3; i++) {
        const otherCloud = document.getElementById(`houseCloud${i}`);
        if (otherCloud && i !== idx) {
          otherCloud.classList.remove('active-cloud');
        }
      }
      cloud.innerHTML = `
        <div class="house-cloud-header">
          <span>🏡 HOUSE ${idx + 1}</span>
          <span class="house-cloud-tag">LOSS SHARED</span>
        </div>
        <div>${houseResponses[idx]}</div>
      `;
      cloud.classList.add('active-cloud');

      const seedStatusText = document.getElementById('seedStatusText');
      if (seedStatusText) {
        seedStatusText.innerHTML =
          visitedHousesCount >= 3
            ? "<strong style='color: var(--maroon);'>Every house can offer mustard seeds, yet every house fulfills the condition!</strong> Death has visited them all."
            : `House ${idx + 1} says it can give mustard seeds, but her condition is fulfilled there (${visitedHousesCount}/3 houses clicked).`;
      }
    }

    // =========================================================================
    // 5. CANVAS PARTICLE ENGINE (MUSTARD SEEDS & GOLDEN SPARKS)
    // =========================================================================
    const canvas = document.getElementById('fxCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animRunning = false;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);

    function triggerMustardSeedsShower() {
      const handEl = document.getElementById('emergingSeedHand');
      const handRect = handEl ? handEl.getBoundingClientRect() : null;
      const startX = handRect && handRect.left < canvas.width ? handRect.left + handRect.width * 0.38 : canvas.width * 0.65;
      const startY = handRect && handRect.top < canvas.height ? handRect.top + handRect.height * 0.44 : canvas.height * 0.62;
      const colors = ['#D97706', '#F59E0B', '#B45309', '#92400E'];

      for (let i = 0; i < 42; i++) {
        particles.push({
          type: 'seed',
          x: startX + (Math.random() - 0.5) * 34,
          y: startY + (Math.random() - 0.5) * 18,
          vx: -1.8 - Math.random() * 2.8,
          vy: -1.2 - Math.random() * 2.2,
          gravity: 0.085,
          radius: 2.6 + Math.random() * 1.6,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.0065 + Math.random() * 0.003
        });
      }

      if (!animRunning) {
        animRunning = true;
        animateParticles();
      }
    }

    function spawnGoldenSparks() {
      const cx = canvas.width * 0.5;
      const cy = canvas.height * 0.68;
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.4 + Math.random() * 3.2;
        particles.push({
          type: 'spark',
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 0.8,
          gravity: -0.015,
          radius: 2.5 + Math.random() * 1.8,
          color: '#D97706',
          alpha: 1,
          decay: 0.016
        });
      }
      if (!animRunning) {
        animRunning = true;
        animateParticles();
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > canvas.height + 20) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.type === 'seed') {
          ctx.beginPath();
          ctx.arc(p.x - p.radius * 0.3, p.y - p.radius * 0.3, p.radius * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF3C4';
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        requestAnimationFrame(animateParticles);
      } else {
        animRunning = false;
      }
    }

    // =========================================================================
    // 6. PARABLES OF MORTALITY: CLICKABLE TREE APPLES & TABLE POT SHATTER
    // =========================================================================
    const pickedApples = [false, false, false, false];
    const appleColors = ['#D97706', '#DC2626', '#D97706', '#E05A2B'];

    function spawnDepartingSoul(container, leftPx, topPx) {
      if (!container) return;
      const boxRect = container.getBoundingClientRect();
      const soulEl = document.createElement('div');
      soulEl.className = 'departing-soul-wisp';
      soulEl.style.left = `${boxRect.left + leftPx - 38}px`;
      soulEl.style.top = `${boxRect.top + topPx - 54}px`;
      soulEl.innerHTML = `
        <svg width="112" height="168" viewBox="0 0 36 54" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="soulGlowGrad" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="#FFFBEB" stop-opacity="0.98"/>
              <stop offset="55%" stop-color="#FDE68A" stop-opacity="0.78"/>
              <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="18" cy="26" rx="14" ry="20" fill="url(#soulGlowGrad)"/>
          <circle cx="18" cy="18" r="5.5" fill="#FFFDF7" opacity="0.94"/>
          <path d="M18 24 C12 31, 13 41, 18 48 C23 41, 24 31, 18 24 Z" fill="#FEF3C7" opacity="0.82"/>
        </svg>
      `;
      document.body.appendChild(soulEl);
      setTimeout(() => {
        if (soulEl.parentNode) soulEl.parentNode.removeChild(soulEl);
      }, 3250);
    }

    function pickSpecificApple(idx, svgX, svgY) {
      if (pickedApples[idx]) return;
      pickedApples[idx] = true;

      const treeApple = document.getElementById(`treeApple${idx}`);
      if (treeApple) treeApple.classList.add('picked-apple');

      const box = document.getElementById('appleTreeBox');
      const svg = document.getElementById('appleTreeSvg');
      const boxRect = box.getBoundingClientRect();
      const svgRect = svg.getBoundingClientRect();

      const scaleX = svgRect.width / 210;
      const scaleY = svgRect.height / 148;
      const leftPx = (svgRect.left - boxRect.left) + svgX * scaleX - 17;
      const topPx = (svgRect.top - boxRect.top) + svgY * scaleY - 17;

      const dropEl = document.createElement('div');
      dropEl.className = 'falling-apple-sprite';
      dropEl.style.left = `${leftPx}px`;
      dropEl.style.top = `${topPx}px`;
      dropEl.innerHTML = `
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="13" r="8" fill="${appleColors[idx]}" stroke="#5C1616" stroke-width="2"/>
          <circle cx="9.5" cy="10.5" r="2.2" fill="#FFF3C4"/>
        </svg>
      `;
      box.appendChild(dropEl);

      setTimeout(() => {
        spawnDepartingSoul(box, leftPx - 1, topPx + 62);
      }, 620);

      document.getElementById('resetFruitBtn').style.display = 'inline';
    }

    function resetTreeApples() {
      for (let i = 0; i < 4; i++) {
        pickedApples[i] = false;
        const el = document.getElementById(`treeApple${i}`);
        if (el) el.classList.remove('picked-apple');
      }
      document.querySelectorAll('#appleTreeBox .falling-apple-sprite, .departing-soul-wisp').forEach(n => n.remove());
      document.getElementById('resetFruitBtn').style.display = 'none';
    }

    let potShattered = false;
    function tipAndShatterTablePot() {
      if (potShattered) return;
      potShattered = true;

      const potGroup = document.getElementById('tablePotGroup');
      potGroup.classList.add('tipped-pot');

      const overlay = document.getElementById('droppingPotOverlay');
      overlay.style.display = 'block';

      setTimeout(() => {
        overlay.style.display = 'none';
        document.getElementById('brokenPot').style.display = 'block';
        document.getElementById('resetVesselBtn').style.display = 'inline';
        const box = document.getElementById('tablePotBox');
        spawnDepartingSoul(box, box.clientWidth - 150, box.clientHeight - 66);
      }, 690);
    }

    function resetVessel() {
      potShattered = false;
      document.getElementById('tablePotGroup').classList.remove('tipped-pot');
      document.getElementById('droppingPotOverlay').style.display = 'none';
      document.getElementById('brokenPot').style.display = 'none';
      document.querySelectorAll('.departing-soul-wisp').forEach(n => n.remove());
      document.getElementById('resetVesselBtn').style.display = 'none';
    }

    // =========================================================================
    // 7. ARROW OF LAMENTATION & PEACE OF MIND
    // =========================================================================
    function updateArrowExtraction(val) {
      const pct = Number(val);
      const pctEl = document.getElementById('arrowPercent');
      if (pctEl) pctEl.textContent = `${pct}%`;

      const arrow = document.getElementById('lamentationArrow');
      if (arrow) {
        const liftY = -pct * 0.42;
        arrow.style.transform = `translateY(${liftY}px) scale(${Math.max(0.7, 1 - pct / 260)})`;
        arrow.style.opacity = `${Math.max(0, 1 - pct / 85)}`;
      }

      const stage = document.getElementById('peaceStageCard');
      const pill = document.getElementById('atmospherePill');
      const stateTag = document.getElementById('peaceStateTag');
      const badge = document.getElementById('peaceBadge');
      const heading = document.getElementById('peaceHeading');
      const quote = document.getElementById('peaceQuote');
      const body = document.getElementById('peaceBody');

      if (pct >= 75) {
        if (stage) stage.classList.add('serene');
        if (pill) {
          pill.style.background = 'var(--saffron)';
          pill.style.color = '#FFFFFF';
          pill.textContent = 'State: Serene Peace of Mind 🪷';
        }
        if (stateTag) {
          stateTag.style.background = 'rgba(217, 119, 6, 0.16)';
          stateTag.innerHTML = `<span>🪷</span><span>Lamentation Released • ${pct}% Calm</span>`;
        }
        if (badge) badge.style.color = 'var(--saffron)';
        if (heading) heading.style.color = 'var(--maroon)';
        if (quote) {
          quote.style.color = 'var(--maroon)';
          quote.style.borderLeftColor = 'var(--saffron)';
        }
        if (body) body.style.color = 'var(--sepia)';
      } else {
        if (stage) stage.classList.remove('serene');
        if (pill) {
          pill.style.background = '#D6D3D1';
          pill.style.color = '#44403C';
          pill.textContent = 'State: Burdened by Grief';
        }
        if (stateTag) {
          stateTag.style.background = 'rgba(107, 29, 29, 0.08)';
          stateTag.innerHTML = `<span>🕊️</span><span>Grief Stirred • ${pct}% Released</span>`;
        }
        if (badge) badge.style.color = '#57534E';
        if (heading) heading.style.color = '#292524';
        if (quote) {
          quote.style.color = '#292524';
          quote.style.borderLeftColor = '#78716C';
        }
        if (body) body.style.color = '#44403C';
      }
    }

    function toggleFullArrow() {
      const slider = document.getElementById('arrowSlider');
      const nextVal = Number(slider.value) < 100 ? 100 : 0;
      slider.value = nextVal;
      updateArrowExtraction(nextVal);
      document.getElementById('arrowBtn').textContent = nextVal === 100
        ? '↺ Restore Grief State'
        : '🪷 Awaken Full Peace of Mind';
      if (nextVal === 100) spawnGoldenSparks();
    }

    // =========================================================================
    // 8. FLIP SYMBOL CARDS & LIVE CLASS POLL
    // =========================================================================
    const symbolTexts = [
      {
        front: "An everyday kitchen staple present in every home—symbolizing life's common sustenance.",
        back: "LITERARY INSIGHT: By pairing a common seed with an impossible condition, Buddha let Kisa Gotami discover the truth herself."
      },
      {
        front: "Shaped from clay by a potter, every vessel is destined to break—mirroring fragile mortal bodies.",
        back: "LITERARY INSIGHT: Concrete craft imagery ('As all earthen vessels...') makes an abstract philosophical truth undeniable."
      },
      {
        front: "Once ripened on the branch, a fruit is constantly in danger of falling—just as birth leads to mortality.",
        back: "LITERARY INSIGHT: Parallel nature simile reinforcing that death is a natural stage of life, not an accident."
      },
      {
        front: "Self-inflicted prolonged lamentation that wounds the living without helping the departed.",
        back: "LITERARY INSIGHT: True detachment is not coldness—it is freeing the heart from paralyzing sorrow."
      }
    ];
    const flippedState = [false, false, false, false];

    function toggleFlipCard(idx) {
      flippedState[idx] = !flippedState[idx];
      const card = document.getElementById(`flipCard${idx}`);
      const text = document.getElementById(`flipText${idx}`);
      card.classList.toggle('flipped', flippedState[idx]);
      text.style.color = flippedState[idx] ? 'var(--saffron-light)' : 'var(--sepia)';
      text.textContent = flippedState[idx] ? symbolTexts[idx].back : symbolTexts[idx].front;
    }

    function setSlide7Mode(mode) {
      const symView = document.getElementById('slide7SymbolsView');
      const quizView = document.getElementById('slide7QuizView');
      const symBtn = document.getElementById('modeSymbolsBtn');
      const quizBtn = document.getElementById('modeQuizBtn');

      if (mode === 'symbols') {
        symView.style.display = 'grid';
        quizView.style.display = 'none';
        symBtn.classList.add('active');
        quizBtn.classList.remove('active');
      } else {
        symView.style.display = 'none';
        quizView.style.display = 'block';
        quizBtn.classList.add('active');
        symBtn.classList.remove('active');
      }
    }

    const pollVotes = [0, 0, 0];
    function votePoll(opt) {
      pollVotes[opt]++;
      document.getElementById(`pollCount${opt}`).textContent = `${pollVotes[opt]} vote${pollVotes[opt] === 1 ? '' : 's'}`;
      document.getElementById('pollFeedback').textContent = opt === 0
        ? '✅ Spot on! Experiential learning helped Kisa Gotami realize death is universal.'
        : '💡 Good guess—remember, mustard seeds were common, so the real lesson was experiential discovery (Option A).';
    }

    function resetPoll() {
      for (let i = 0; i < 3; i++) {
        pollVotes[i] = 0;
        document.getElementById(`pollCount${i}`).textContent = '0 votes';
      }
      document.getElementById('pollFeedback').textContent = 'Votes reset! Ask your classmates to vote again.';
    }

    // =========================================================================
    // 9. RELEASE A LOTUS OFFERING
    // =========================================================================
    let lotusOfferingsCount = 0;
    function releaseLotusOffering() {
      lotusOfferingsCount++;
      const stream = document.getElementById('gangesLotusStream');
      const lotus = document.createElement('div');
      lotus.className = 'lotus-offer';
      lotus.style.top = `${16 + Math.random() * 58}%`;
      lotus.style.animationDuration = `${8.8 + Math.random() * 2.4}s`;
      lotus.textContent = '🪷';
      stream.appendChild(lotus);

      document.getElementById('lotusCountLabel').textContent =
        `🪷 ${lotusOfferingsCount} large lotus offering${lotusOfferingsCount === 1 ? '' : 's'} flowing across the full page.`;

      setTimeout(() => {
        if (lotus.parentNode) lotus.parentNode.removeChild(lotus);
      }, 11500);
    }

    // =========================================================================
    // 10. PRESENTER SHORTCUTS & CONTROLS
    // =========================================================================
    function toggleNotes() {
      document.getElementById('speakerNotesDrawer').classList.toggle('open');
      document.getElementById('notesBtn').classList.toggle('active');
    }

    function toggleOverview() {
      document.getElementById('overviewModal').classList.toggle('open');
    }

    function toggleFullScreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    async function downloadAllPagesPdf() {
      const btn = document.getElementById('downloadPdfBtn');
      const originalHtml = btn ? btn.innerHTML : '';
      const slides = Array.from(document.querySelectorAll('.slide-container'));
      const savedIndex = currentSlideIndex;

      try {
        hideEmergingSeedHand();
        const notesDrawer = document.getElementById('speakerNotesDrawer');
        const notesWasOpen = notesDrawer && notesDrawer.classList.contains('open');
        if (notesWasOpen) {
          toggleNotes();
        }

        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span>⏳ Generating PDF...</span>';
        }

        const jsPdfLib = window.jspdf && window.jspdf.jsPDF;
        if (!window.html2canvas || !jsPdfLib || slides.length === 0) {
          window.print();
          return;
        }

        const pdf = new jsPdfLib({
          orientation: 'landscape',
          unit: 'pt',
          format: 'a4'
        });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        let addedPages = 0;

        for (let i = 0; i < slides.length; i++) {
          const slide = slides[i];
          const prevDisplay = slide.style.display;
          const prevOpacity = slide.style.opacity;
          const prevTransform = slide.style.transform;
          const prevWidth = slide.style.width;
          const prevHeight = slide.style.height;

          slide.style.display = 'flex';
          slide.style.opacity = '1';
          slide.style.transform = 'none';
          if (!slide.offsetWidth || !slide.offsetHeight) {
            slide.style.width = '100%';
            slide.style.height = '100%';
          }

          if (btn) {
            btn.innerHTML = `<span>⏳ Exporting Page ${i + 1} of ${slides.length}...</span>`;
          }

          let canvas = null;
          try {
            canvas = await window.html2canvas(slide, {
              backgroundColor: '#FAF4E8',
              scale: 1.5,
              useCORS: true,
              logging: false
            });
          } finally {
            slide.style.display = prevDisplay;
            slide.style.opacity = prevOpacity;
            slide.style.transform = prevTransform;
            slide.style.width = prevWidth;
            slide.style.height = prevHeight;
          }

          if (!canvas || canvas.width <= 0 || canvas.height <= 0) {
            continue;
          }

          const imgData = canvas.toDataURL('image/jpeg', 0.92);
          if (!imgData || imgData === 'data:,') {
            continue;
          }

          const imgRatio = canvas.width / canvas.height;
          const pageRatio = pageWidth / pageHeight;

          let drawWidth = pageWidth;
          let drawHeight = pageHeight;
          let offsetX = 0;
          let offsetY = 0;

          if (imgRatio > pageRatio) {
            drawHeight = pageWidth / imgRatio;
            offsetY = (pageHeight - drawHeight) / 2;
          } else {
            drawWidth = pageHeight * imgRatio;
            offsetX = (pageWidth - drawWidth) / 2;
          }

          if (
            !Number.isFinite(drawWidth) ||
            !Number.isFinite(drawHeight) ||
            !Number.isFinite(offsetX) ||
            !Number.isFinite(offsetY) ||
            drawWidth <= 0 ||
            drawHeight <= 0
          ) {
            continue;
          }

          if (addedPages > 0) {
            pdf.addPage();
          }
          pdf.addImage(imgData, 'JPEG', offsetX, offsetY, drawWidth, drawHeight);
          addedPages++;
        }

        if (addedPages === 0) {
          throw new Error('No valid slide images were captured for PDF export.');
        }

        pdf.save('The_Sermon_at_Benares_All_Pages.pdf');
      } catch (err) {
        console.error('Direct PDF generation failed, opening print dialog instead:', err);
        window.print();
      } finally {
        slides.forEach((slide) => {
          slide.style.display = '';
          slide.style.opacity = '';
          slide.style.transform = '';
        });
        goToSlide(savedIndex);
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalHtml || '<span>📄 Download PDF of All Pages</span>';
        }
      }
    }

    document.addEventListener('keydown', (e) => {
      if (document.activeElement && document.activeElement.isContentEditable) {
        if (e.key === 'Enter') {
          e.preventDefault();
          document.activeElement.blur();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (document.getElementById('overviewModal').classList.contains('open')) {
          toggleOverview();
        }
        hideEmergingSeedHand();
        return;
      }
      if (document.getElementById('overviewModal').classList.contains('open')) return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key.toLowerCase() === 'n') {
        toggleNotes();
      } else if (e.key.toLowerCase() === 'g') {
        toggleOverview();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullScreen();
      }
    });

    window.onload = initDeck;

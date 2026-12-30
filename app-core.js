/* ==========================================================================
   Bhuvan Harshaj Ravikumar — Interactive 3D WebGL Portfolio Engine
   ========================================================================== */

(() => {
  'use strict';

  const AVATAR_MODES = {
    cel: {
      src: 'assets/avatar-cel.jpg',
      label: 'Cartoon Avatar • AI/ML',
      alt: 'Cartoon illustrated portrait avatar of Bhuvan Harshaj Ravikumar'
    },
    cartoon: {
      src: 'assets/avatar-cartoon.jpg',
      label: '3D Stylized Avatar • AI/ML',
      alt: 'Stylized 3D portrait avatar of Bhuvan Harshaj Ravikumar'
    },
    original: {
      src: 'assets/avatar-original.png',
      label: 'Original Studio Portrait',
      alt: 'Original portrait photo of Bhuvan Harshaj Ravikumar'
    }
  };

  /* -------------------- 1. Three.js 3D Observatory Scene -------------------- */
  const canvas = document.getElementById('scene-canvas');
  let webglReady = false;

  if (canvas && window.THREE) {
    try {
      initThreeScene(canvas);
      webglReady = true;
    } catch (err) {
      console.warn('WebGL fallback:', err);
    }
  }

  function initThreeScene(targetCanvas) {
    const renderer = new THREE.WebGLRenderer({
      canvas: targetCanvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050a14, 0.0155);

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 220);
    camera.position.set(0, 1.5, 22);

    // Subtle Lighting Rig
    scene.add(new THREE.AmbientLight(0x94bfff, 0.45));
    const keyLight = new THREE.PointLight(0x22d3ee, 2.4, 80);
    keyLight.position.set(14, 10, 18);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xf59e0b, 1.7, 70);
    rimLight.position.set(-16, -6, 10);
    scene.add(rimLight);

    // Main Root Group shifted slightly right in Hero so typography reads cleanly
    const worldGroup = new THREE.Group();
    worldGroup.position.set(4.2, -0.3, -2);
    scene.add(worldGroup);

    // --- Centerpiece 1: Parametric Torus-Knot "Integration Ribbon" ---
    const knotGeo = new THREE.TorusKnotGeometry(3.25, 0.72, 220, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c2d4d,
      emissive: 0x07263f,
      roughness: 0.24,
      metalness: 0.78,
      wireframe: false,
      transparent: true,
      opacity: 0.42
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    worldGroup.add(knotMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const knotWire = new THREE.Mesh(new THREE.TorusKnotGeometry(3.32, 0.74, 110, 14, 2, 3), wireMat);
    worldGroup.add(knotWire);

    // --- Centerpiece 2: Glowing Inner Core Sphere (Golden Record Nucleus) ---
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    worldGroup.add(coreMesh);

    // --- Centerpiece 3: Orbital Meridian Rings (Mauritius ↔ India theme) ---
    const ringsGroup = new THREE.Group();
    const ringConfigs = [
      { r: 5.8, tube: 0.025, color: 0x22d3ee, op: 0.42, rx: Math.PI * 0.42, ry: 0.2 },
      { r: 6.9, tube: 0.02, color: 0xf59e0b, op: 0.34, rx: -Math.PI * 0.32, ry: 0.55 },
      { r: 8.3, tube: 0.018, color: 0x38bdf8, op: 0.22, rx: Math.PI * 0.14, ry: -0.3 }
    ];
    ringConfigs.forEach(cfg => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 160),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.op })
      );
      m.rotation.set(cfg.rx, cfg.ry, 0);
      ringsGroup.add(m);
    });
    worldGroup.add(ringsGroup);

    // --- Centerpiece 4: 3D Neural Network Constellation (AI & ML nodes + synapses) ---
    const neuralGroup = new THREE.Group();
    const nodeCount = 58;
    const nodePositions = [];
    const nodeGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const nodeMatCyan = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const nodeMatGold = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });

    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 5.4 + Math.random() * 5.2;
      const v = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.85,
        radius * Math.sin(phi) * Math.sin(theta)
      );
      nodePositions.push(v);
      const dot = new THREE.Mesh(nodeGeo, i % 6 === 0 ? nodeMatGold : nodeMatCyan);
      dot.position.copy(v);
      neuralGroup.add(dot);
    }

    const lineCoords = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = nodePositions[i].distanceTo(nodePositions[j]);
        if (d < 4.2) {
          lineCoords.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending
    });
    neuralGroup.add(new THREE.LineSegments(lineGeo, lineMat));
    worldGroup.add(neuralGroup);

    // --- Centerpiece 5: Floating Mathematical Integration Wave Field (Floor plane) ---
    const waveCols = 48;
    const waveRows = 26;
    const waveCount = waveCols * waveRows;
    const wavePositions = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);
    let idx = 0;
    for (let i = 0; i < waveCols; i++) {
      for (let j = 0; j < waveRows; j++) {
        const x = (i - waveCols / 2) * 1.15;
        const z = (j - waveRows / 2) * 1.15;
        wavePositions[idx * 3] = x;
        wavePositions[idx * 3 + 1] = -8.2;
        wavePositions[idx * 3 + 2] = z;

        const t = i / waveCols;
        waveColors[idx * 3] = 0.08 + t * 0.14;
        waveColors[idx * 3 + 1] = 0.58 + t * 0.28;
        waveColors[idx * 3 + 2] = 0.92 - t * 0.15;
        idx++;
      }
    }
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));
    const waveMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });
    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // --- Ambient Deep Starfield ---
    const starCount = 950;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 110;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 75;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 90 - 15;
      const isGold = Math.random() > 0.88;
      starCol[i * 3] = isGold ? 0.96 : 0.45;
      starCol[i * 3 + 1] = isGold ? 0.78 : 0.82;
      starCol[i * 3 + 2] = isGold ? 0.32 : 0.98;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.19,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending
      })
    );
    scene.add(stars);

    // --- Interaction State (Scroll Choreography + Interactive Orbit Mode) ---
    let pointerX = 0;
    let pointerY = 0;
    let scrollProg = 0;
    let orbitMode = false;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    // Orbit spherical coordinates
    let orbitTheta = 0.25;
    let orbitPhi = Math.PI / 2 - 0.12;
    let orbitRadius = 18.5;
    let targetTheta = orbitTheta;
    let targetPhi = orbitPhi;
    let targetRadius = orbitRadius;

    function updateScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProg = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const bar = document.getElementById('scroll-progress-bar');
      if (bar) bar.style.width = `${(scrollProg * 100).toFixed(2)}%`;
    }
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    window.addEventListener('mousemove', e => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
      if (orbitMode && isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetTheta -= dx * 0.0075;
        targetPhi = Math.min(Math.PI - 0.22, Math.max(0.22, targetPhi - dy * 0.0065));
        prevX = e.clientX;
        prevY = e.clientY;
      }
    }, { passive: true });

    targetCanvas.addEventListener('mousedown', e => {
      if (!orbitMode) return;
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });
    window.addEventListener('mouseup', () => { isDragging = false; });

    targetCanvas.addEventListener('touchstart', e => {
      if (!orbitMode || !e.touches.length) return;
      isDragging = true;
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', e => {
      if (!orbitMode || !isDragging || !e.touches.length) return;
      const dx = e.touches[0].clientX - prevX;
      const dy = e.touches[0].clientY - prevY;
      targetTheta -= dx * 0.008;
      targetPhi = Math.min(Math.PI - 0.22, Math.max(0.22, targetPhi - dy * 0.007));
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });

    targetCanvas.addEventListener('wheel', e => {
      if (!orbitMode) return;
      e.preventDefault();
      targetRadius = Math.min(34, Math.max(9.5, targetRadius + e.deltaY * 0.015));
    }, { passive: false });

    function resetView() {
      targetTheta = 0.25;
      targetPhi = Math.PI / 2 - 0.12;
      targetRadius = 18.5;
    }

    targetCanvas.addEventListener('dblclick', () => {
      if (orbitMode) resetView();
    });

    function setOrbitMode(next) {
      orbitMode = next;
      document.body.classList.toggle('orbit-active', orbitMode);
      const dockBtn = document.getElementById('dock-orbit');
      if (dockBtn) dockBtn.classList.toggle('active', orbitMode);
      if (orbitMode) resetView();
    }

    document.getElementById('explore-3d-btn')?.addEventListener('click', () => setOrbitMode(true));
    document.getElementById('dock-orbit')?.addEventListener('click', () => setOrbitMode(!orbitMode));
    document.getElementById('exit-orbit-btn')?.addEventListener('click', () => setOrbitMode(false));
    document.getElementById('dock-reset')?.addEventListener('click', () => {
      if (orbitMode) {
        resetView();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && orbitMode) setOrbitMode(false);
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Rotate geometric sculptures gently
      knotMesh.rotation.x = t * 0.18 + scrollProg * Math.PI * 1.1;
      knotMesh.rotation.y = t * 0.24 + scrollProg * Math.PI * 1.6;
      knotWire.rotation.copy(knotMesh.rotation);

      coreMesh.rotation.x = -t * 0.35;
      coreMesh.rotation.y = t * 0.42;
      const pulseScale = 1 + Math.sin(t * 2.1) * 0.055;
      coreMesh.scale.setScalar(pulseScale);

      ringsGroup.rotation.y = t * 0.11 + scrollProg * 1.4;
      ringsGroup.rotation.x = Math.sin(t * 0.25) * 0.12;

      neuralGroup.rotation.y = -t * 0.065 + scrollProg * 0.85;
      neuralGroup.rotation.z = Math.cos(t * 0.18) * 0.06;

      stars.rotation.y = t * 0.012;

      // Animate math floor wave
      const wp = waveGeo.attributes.position.array;
      let k = 0;
      for (let i = 0; i < waveCols; i++) {
        for (let j = 0; j < waveRows; j++) {
          const x = wp[k * 3];
          const z = wp[k * 3 + 2];
          wp[k * 3 + 1] = -8.2 + Math.sin(x * 0.22 + t * 0.9) * Math.cos(z * 0.22 + t * 0.65) * 0.95;
          k++;
        }
      }
      waveGeo.attributes.position.needsUpdate = true;

      // Camera Choreography
      if (orbitMode) {
        if (!isDragging) targetTheta += 0.0014;
        orbitTheta += (targetTheta - orbitTheta) * 0.08;
        orbitPhi += (targetPhi - orbitPhi) * 0.08;
        orbitRadius += (targetRadius - orbitRadius) * 0.08;

        const targetX = 0;
        const targetY = 0;
        worldGroup.position.x += (targetX - worldGroup.position.x) * 0.07;
        worldGroup.position.y += (targetY - worldGroup.position.y) * 0.07;
        worldGroup.position.z += (0 - worldGroup.position.z) * 0.07;

        camera.position.set(
          orbitRadius * Math.sin(orbitPhi) * Math.sin(orbitTheta),
          orbitRadius * Math.cos(orbitPhi),
          orbitRadius * Math.sin(orbitPhi) * Math.cos(orbitTheta)
        );
        camera.lookAt(0, 0, 0);
      } else {
        // Shift world gracefully across viewport as user scrolls sections
        const desktopShift = window.innerWidth > 1024 ? 5.2 * (1 - scrollProg * 1.45) : 0;
        const desiredWX = Math.max(-5.5, desktopShift);
        const desiredWY = -0.2 + Math.sin(scrollProg * Math.PI * 2) * 1.25;
        worldGroup.position.x += (desiredWX - worldGroup.position.x) * 0.04;
        worldGroup.position.y += (desiredWY - worldGroup.position.y) * 0.04;
        worldGroup.position.z += ((-2.5 - scrollProg * 3.5) - worldGroup.position.z) * 0.04;

        const camX = Math.sin(scrollProg * Math.PI * 1.35) * 4.5 + pointerX * 1.35;
        const camY = 1.4 - scrollProg * 2.2 + pointerY * 0.9;
        const camZ = 22.5 - Math.sin(scrollProg * Math.PI) * 5.2;
        camera.position.x += (camX - camera.position.x) * 0.05;
        camera.position.y += (camY - camera.position.y) * 0.05;
        camera.position.z += (camZ - camera.position.z) * 0.05;
        camera.lookAt(worldGroup.position.x * 0.35, worldGroup.position.y * 0.4, -2);
      }

      renderer.render(scene, camera);
    }
    animate();
  }

  /* -------------------- 2. 3D Cartoon Avatar Tilt & Style Switcher -------------------- */
  const avatarStage = document.getElementById('avatar-stage');
  const avatarCard = document.getElementById('avatar-card');
  const cardGlare = document.getElementById('card-glare');
  const avatarImg = document.getElementById('avatar-img');
  const avatarLabel = document.getElementById('avatar-mode-label');
  const floatingChips = document.querySelectorAll('.float-chip');

  // Preload avatar modes and fallback gracefully if an asset isn't found
  if (avatarImg) {
    avatarImg.addEventListener('error', () => {
      const fb = avatarImg.dataset.fallback;
      if (fb && !avatarImg.src.endsWith(fb)) avatarImg.src = fb;
    });
  }

  if (avatarStage && avatarCard) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      window.addEventListener('mousemove', e => {
        const rect = avatarCard.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));

        const rotY = nx * 13;
        const rotX = -ny * 10;
        avatarCard.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

        floatingChips.forEach(chip => {
          const depth = Number(chip.dataset.depth || 20);
          chip.style.transform = `translate3d(${(nx * depth * 0.5).toFixed(1)}px, ${(ny * depth * 0.35).toFixed(1)}px, ${depth}px)`;
        });

        if (cardGlare) {
          const gx = ((e.clientX - rect.left) / rect.width) * 100;
          const gy = ((e.clientY - rect.top) / rect.height) * 100;
          cardGlare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`;
          cardGlare.style.opacity = '1';
        }
      }, { passive: true });
    }
  }

  document.querySelectorAll('.switch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modeKey = btn.dataset.mode;
      const mode = AVATAR_MODES[modeKey];
      if (!mode || !avatarImg) return;

      document.querySelectorAll('.switch-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      avatarImg.classList.add('switching');
      setTimeout(() => {
        avatarImg.src = mode.src;
        avatarImg.alt = mode.alt;
        if (avatarLabel) avatarLabel.textContent = mode.label;
        avatarImg.classList.remove('switching');
      }, 150);
    });
  });

  /* -------------------- 3. Interactive Definite Integral Visualizer -------------------- */
  const intCanvas = document.getElementById('integral-canvas');
  const limitSlider = document.getElementById('limit-slider');
  const limitValEl = document.getElementById('limit-val');
  const intReadout = document.getElementById('integral-readout');

  function f(x) {
    return 1.15 + Math.sin(x) * 0.72 + Math.cos(x * 0.5) * 0.28;
  }

  function integrate(b, steps = 160) {
    const h = b / steps;
    let sum = 0.5 * (f(0) + f(b));
    for (let i = 1; i < steps; i++) sum += f(i * h);
    return sum * h;
  }

  function drawIntegral(b) {
    if (!intCanvas) return;
    const ctx = intCanvas.getContext('2d');
    const w = intCanvas.width;
    const h = intCanvas.height;
    const padL = 34;
    const padR = 18;
    const padT = 20;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxX = 6.283;
    const maxY = 2.4;

    const toX = x => padL + (x / maxX) * plotW;
    const toY = y => padT + plotH - (y / maxY) * plotH;

    ctx.clearRect(0, 0, w, h);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(148,163,184,0.12)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = padT + (plotH / 4) * g;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
    }

    // Riemann shaded area slices under curve from 0 to b
    const sliceCount = Math.max(8, Math.round(b * 6));
    const dx = b / sliceCount;
    for (let i = 0; i < sliceCount; i++) {
      const x0 = i * dx;
      const xm = x0 + dx * 0.5;
      const val = f(xm);
      const rx = toX(x0);
      const rw = Math.max(1, toX(x0 + dx) - rx - 1.5);
      const ry = toY(val);
      const rh = toY(0) - ry;

      const grad = ctx.createLinearGradient(0, ry, 0, toY(0));
      grad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
      grad.addColorStop(1, 'rgba(14, 165, 233, 0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(rx, ry, rw, rh);
    }

    // Curve
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const x = (i / 140) * maxX;
      const px = toX(x);
      const py = toY(f(x));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Limit marker line at x = b
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(toX(b), padT);
    ctx.lineTo(toX(b), toY(0));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(toX(b), toY(f(b)), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();

    // Axes
    ctx.strokeStyle = 'rgba(203,213,225,0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, toY(0));
    ctx.lineTo(w - padR, toY(0));
    ctx.stroke();

    ctx.fillStyle = '#8fa1b8';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText('0', padL - 10, toY(0) + 15);
    ctx.fillText('π', toX(Math.PI) - 3, toY(0) + 15);
    ctx.fillText('2π', toX(Math.PI * 2) - 8, toY(0) + 15);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`b=${b.toFixed(2)}`, Math.min(w - 58, toX(b) - 18), padT + 12);

    const area = integrate(b);
    if (limitValEl) limitValEl.textContent = b.toFixed(2);
    if (intReadout) intReadout.innerHTML = `&int;<sub>0</sub><sup>${b.toFixed(2)}</sup> f(x) dx = <strong>${area.toFixed(2)}</strong>`;
  }

  if (limitSlider) {
    drawIntegral(parseFloat(limitSlider.value));
    limitSlider.addEventListener('input', () => drawIntegral(parseFloat(limitSlider.value)));
  }

  /* -------------------- 4. UI Polish: Spotlight, Reveals, Counters, Filters -------------------- */
  // Card spotlight tracking
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Scroll reveal + number count-up
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach(el => {
    if (!el.classList.contains('visible')) revealObserver.observe(el);
  });

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = Number(el.dataset.count);
    const start = performance.now();
    const duration = 950;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toString();
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Project category filter
  document.querySelectorAll('.project-filter').forEach(pill => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.projectFilter;
      document.querySelectorAll('.project-filter').forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('.project-card').forEach(card => {
        const cats = (card.dataset.projectCat || '').split(/\s+/);
        const show = cat === 'all' || cats.includes(cat);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Subtle 3D tilt on project cards
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.tilt-project').forEach(card => {
      card.addEventListener('mousemove', e => {
        if (window.innerWidth < 900) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-py * 3.8).toFixed(2)}deg) rotateY(${(px * 4.4).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Skills filter
  document.querySelectorAll('.skill-filter').forEach(pill => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filter;
      document.querySelectorAll('.skill-filter').forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('.skill-card').forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Navbar scrolled state & active link highlight
  const navbar = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 36);
    const y = window.scrollY + 180;
    let current = sections[0]?.id || '';
    sections.forEach(s => {
      if (s.offsetTop <= y) current = s.id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  }, { passive: true });

  // Mobile nav drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Copy-to-clipboard contact tiles + toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.contact-tile[data-copy]').forEach(tile => {
    tile.addEventListener('click', async () => {
      const text = tile.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Expose diagnostic hint cleanly
  document.documentElement.dataset.webgl = webglReady ? 'ready' : 'fallback';
})();

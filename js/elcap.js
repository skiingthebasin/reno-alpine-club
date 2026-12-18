const IS_EDIT_MODE = new URLSearchParams(window.location.search).get('edit') === '1';
const IS_MOBILE_EDIT = new URLSearchParams(window.location.search).get('editmobile') === '1';
const IS_MOBILE = window.matchMedia('(max-width: 768px)').matches || (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);
const STORAGE_KEY = 'rac_elcap_routes_v1';

/**
 * Hero camera framing (matching the iconic Nose prow angle)
 * and tight orbit/tilt bounds so the 3D view stays curated.
 */
const HERO_VIEW = {
  azimuth: 1.078,
  polar: 1.012,
  radius: 6.8,
};

const ORBIT_BOUNDS = {
  minAzimuth: HERO_VIEW.azimuth - 0.24,
  maxAzimuth: HERO_VIEW.azimuth + 0.24,
  minPolar: HERO_VIEW.polar - 0.12,
  maxPolar: HERO_VIEW.polar + 0.10,
  minRadius: 6.8,
  maxRadius: 6.8,
};

/**
 * 4 Iconic El Capitan Routes with exact baked 3D surface coordinates.
 */
const ROUTES = [
  {
    id: 'speaker',
    name: 'Salathé Wall',
    grade: 'VI 5.9 C2',
    label: 'Next Speaker',
    color: 0xf59e0b,
    hex: '#f59e0b',
    focusAzimuth: HERO_VIEW.azimuth - 0.14,
    focusPolar: HERO_VIEW.polar - 0.02,
    pinFraction: 0.54,
    worldWaypoints: [
      [1.298, 4.274, 0.81],
      [1.216, 4.459, 0.724],
      [1.16, 4.606, 0.695],
      [1.095, 4.771, 0.659],
      [1.049, 4.884, 0.644],
      [0.985, 4.873, 0.66],
      [0.89, 4.896, 0.683],
      [0.789, 5.074, 0.677],
      [0.733, 5.202, 0.674],
      [0.642, 5.36, 0.681],
      [0.536, 5.488, 0.689],
      [0.496, 5.794, 0.704],
      [0.532, 6.118, 0.682],
      [0.51, 6.288, 0.685],
      [0.498, 6.485, 0.689],
      [0.501, 6.713, 0.701],
      [0.482, 6.858, 0.724],
      [0.464, 6.945, 0.735],
      [0.478, 7.124, 0.718],
    ],
  },
  {
    id: 'venmo',
    name: 'The Nose',
    grade: 'VI 5.9 C2',
    label: 'Donate (Venmo)',
    color: 0x38bdf8,
    hex: '#38bdf8',
    focusAzimuth: HERO_VIEW.azimuth - 0.04,
    focusPolar: HERO_VIEW.polar + 0.02,
    pinFraction: 0.21,
    worldWaypoints: [
      [1.452, 4.184, 0.85],
      [1.403, 4.351, 0.721],
      [1.388, 4.594, 0.605],
      [1.379, 4.814, 0.495],
      [1.324, 5.04, 0.479],
      [1.259, 5.458, 0.423],
      [1.196, 5.741, 0.388],
      [1.082, 5.994, 0.434],
      [1.067, 6.262, 0.479],
      [1.063, 6.45, 0.501],
      [1.079, 6.646, 0.491],
      [1.068, 6.82, 0.498],
      [1.023, 7.001, 0.5],
    ],
  },
  {
    id: 'email',
    name: 'Lurking Fear',
    grade: 'VI 5.7 C2',
    label: 'Email List',
    color: 0x34d399,
    hex: '#34d399',
    focusAzimuth: HERO_VIEW.azimuth - 0.24,
    focusPolar: HERO_VIEW.polar + 0.01,
    pinFraction: 0.50,
    worldWaypoints: [
      [0.036, 4.768, 1.063],
      [-0.07, 5.16, 0.986],
      [-0.091, 5.417, 0.961],
      [-0.098, 5.65, 0.949],
      [-0.087, 5.842, 0.936],
      [-0.101, 6.075, 0.97],
      [-0.096, 6.229, 0.972],
      [-0.077, 6.462, 0.951],
      [-0.129, 6.576, 0.995],
      [-0.146, 6.679, 0.996],
      [-0.156, 6.843, 0.95],
      [-0.119, 6.958, 0.905],
      [-0.075, 7.05, 0.835],
      [-0.008, 7.126, 0.755],
      [0.011, 7.249, 0.659],
    ],
  },
  {
    id: 'submit',
    name: 'Dawn Wall',
    grade: 'VI 5.14d',
    label: 'Submit Report',
    color: 0xfb7185,
    hex: '#fb7185',
    focusAzimuth: HERO_VIEW.azimuth + 0.16,
    focusPolar: HERO_VIEW.polar - 0.02,
    pinFraction: 0.52,
    worldWaypoints: [
      [1.598, 4.402, 0.125],
      [1.514, 4.552, 0.094],
      [1.467, 4.674, 0.06],
      [1.418, 5, 0.072],
      [1.389, 5.122, 0.018],
      [1.368, 5.19, -0.09],
      [1.36, 5.316, -0.158],
      [1.357, 5.423, -0.191],
      [1.356, 5.541, -0.22],
      [1.35, 5.625, -0.152],
      [1.353, 5.662, -0.046],
      [1.361, 5.657, 0.048],
      [1.343, 6.055, 0.105],
      [1.339, 6.093, 0.011],
      [1.329, 6.346, -0.045],
      [1.331, 6.48, -0.122],
      [1.331, 6.524, -0.137],
      [1.33, 6.583, -0.144],
      [1.329, 6.659, -0.141],
      [1.326, 6.707, -0.131],
      [1.328, 6.767, -0.13],
      [1.325, 6.798, -0.168],
      [1.321, 6.851, -0.193],
      [1.324, 6.877, -0.248],
      [1.32, 6.931, -0.246],
      [1.314, 6.974, -0.28],
      [1.31, 7.019, -0.265],
    ],
  },
];

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function loadSavedWaypoints() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveWaypoints(routeObjects) {
  try {
    const data = {};
    routeObjects.forEach((r) => {
      if (r.worldPoints.length > 0) {
        data[r.id] = r.worldPoints.map((p) => [
          Number(p.x.toFixed(3)),
          Number(p.y.toFixed(3)),
          Number(p.z.toFixed(3)),
        ]);
      }
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function initMobile25D(container, hintEl) {
  hintEl?.classList.add('is-hidden');
  const stage = container.querySelector('.mobile-stage');
  if (stage && !IS_MOBILE_EDIT) {
    stage.addEventListener('touchmove', (e) => {
      if (!e.touches[0]) return;
      const tx = ((e.touches[0].clientX / window.innerWidth) - 0.5) * -14;
      const ty = ((e.touches[0].clientY / window.innerHeight) - 0.5) * -10;
      stage.style.transform = `scale(1.06) translate3d(${tx}px, ${ty}px, 0)`;
    }, { passive: true });
  }

  if (IS_MOBILE_EDIT && stage) {
    document.body.classList.add('is-mobile-edit');
    mountMobileRouteEditor(stage);
  }
}

function mountMobileRouteEditor(stage) {
  const routesMeta = [
    { id: 'email', name: 'Lurking Fear', hex: '#34d399' },
    { id: 'speaker', name: 'Salathé Wall', hex: '#f59e0b' },
    { id: 'venmo', name: 'The Nose', hex: '#38bdf8' },
    { id: 'submit', name: 'Dawn Wall', hex: '#fb7185' },
  ];

  const state = {};
  routesMeta.forEach((r) => {
    const poly = stage.querySelector(`[data-mobile-line="${r.id}"]`);
    const pin = document.querySelector(`.mobile-only-pin[data-route="${r.id}"]`);
    const rawPts = (poly?.getAttribute('points') || '').trim();
    const pts = rawPts
      ? rawPts.split(/\s+/).map((pair) => pair.split(',').map(Number))
      : [];
    state[r.id] = {
      ...r,
      poly,
      pin,
      points: pts,
      pinPos: [
        parseFloat(pin?.style.left || '50'),
        parseFloat(pin?.style.top || '50'),
      ],
    };
  });

  let selectedId = 'email';
  let mode = 'line'; // 'line' | 'pin'

  const panel = document.createElement('div');
  panel.className = 'route-editor';
  panel.innerHTML = `
    <div class="editor-title">Mobile Editor (?editmobile=1)</div>
    <div class="editor-routes"></div>
    <div class="editor-actions">
      <button type="button" data-mode="line" class="is-primary">Draw Line</button>
      <button type="button" data-mode="pin">Move Pin</button>
    </div>
    <div class="editor-actions">
      <button type="button" data-action="undo">Undo</button>
      <button type="button" data-action="clear">Clear</button>
      <button type="button" data-action="copy" class="is-primary">Copy JSON</button>
    </div>
    <div class="editor-sliders">
      <label class="slider-row">
        <span>Pin X: <strong data-x-val>50%</strong></span>
        <input type="range" min="5" max="95" step="0.5" data-slider="x" />
      </label>
      <label class="slider-row">
        <span>Pin Y: <strong data-y-val>50%</strong></span>
        <input type="range" min="5" max="95" step="0.5" data-slider="y" />
      </label>
    </div>
    <div class="editor-status">Click on the phone preview to trace the selected route.</div>
  `;
  document.body.appendChild(panel);

  const routesWrap = panel.querySelector('.editor-routes');
  const statusEl = panel.querySelector('.editor-status');
  const sliderX = panel.querySelector('[data-slider="x"]');
  const sliderY = panel.querySelector('[data-slider="y"]');
  const xValEl = panel.querySelector('[data-x-val]');
  const yValEl = panel.querySelector('[data-y-val]');
  const countEls = {};

  function syncSliders() {
    const r = state[selectedId];
    if (!r) return;
    sliderX.value = r.pinPos[0];
    sliderY.value = r.pinPos[1];
    xValEl.textContent = `${r.pinPos[0]}%`;
    yValEl.textContent = `${r.pinPos[1]}%`;
  }

  sliderX.addEventListener('input', () => {
    const r = state[selectedId];
    r.pinPos[0] = Number(sliderX.value);
    syncRoute(r);
    syncSliders();
  });

  sliderY.addEventListener('input', () => {
    const r = state[selectedId];
    r.pinPos[1] = Number(sliderY.value);
    syncRoute(r);
    syncSliders();
  });

  function syncRoute(r) {
    if (r.poly) {
      r.poly.setAttribute(
        'points',
        r.points.map(([x, y]) => `${x},${y}`).join(' ')
      );
      r.poly.setAttribute('stroke', r.id === selectedId ? r.hex : 'rgba(248, 250, 252, 0.72)');
    }
    if (r.pin) {
      r.pin.style.left = `${r.pinPos[0]}%`;
      r.pin.style.top = `${r.pinPos[1]}%`;
    }
    if (countEls[r.id]) {
      countEls[r.id].textContent = r.points.length;
    }
  }

  routesMeta.forEach((meta) => {
    const r = state[meta.id];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'editor-route-btn' + (meta.id === selectedId ? ' is-selected' : '');
    btn.style.setProperty('--btn-color', meta.hex);
    btn.innerHTML = `<span class="editor-dot"></span><span>${meta.name} (<span data-count>${r.points.length}</span>)</span>`;
    countEls[meta.id] = btn.querySelector('[data-count]');
    btn.addEventListener('click', () => {
      selectedId = meta.id;
      routesWrap.querySelectorAll('.editor-route-btn').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      Object.values(state).forEach(syncRoute);
      syncSliders();
    });
    routesWrap.appendChild(btn);
  });

  panel.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      panel.querySelectorAll('[data-mode]').forEach((b) => b.classList.remove('is-primary'));
      btn.classList.add('is-primary');
      statusEl.textContent = mode === 'line'
        ? `Click on the phone preview to add points to ${state[selectedId].name}.`
        : `Click on the phone preview to place the ${state[selectedId].name} button.`;
    });
  });

  panel.querySelector('[data-action="undo"]').addEventListener('click', () => {
    const r = state[selectedId];
    if (r.points.length > 0) {
      r.points.pop();
      syncRoute(r);
    }
  });

  panel.querySelector('[data-action="clear"]').addEventListener('click', () => {
    const r = state[selectedId];
    r.points = [];
    syncRoute(r);
    statusEl.textContent = `Cleared ${r.name}. Click on the phone to trace it.`;
  });

  panel.querySelector('[data-action="copy"]').addEventListener('click', async () => {
    const payload = {};
    Object.values(state).forEach((r) => {
      payload[r.id] = {
        points: r.points.map(([x, y]) => `${x},${y}`).join(' '),
        pin: r.pinPos,
      };
    });
    const json = JSON.stringify(payload, null, 2);
    console.log('RAC Mobile Routes:\n', json);
    try {
      await navigator.clipboard.writeText(json);
      statusEl.textContent = 'Copied mobile JSON! Paste it in chat to bake in.';
    } catch {
      statusEl.textContent = 'Logged mobile JSON to browser console.';
    }
  });

  // In ?editmobile=1, clicking on the phone preview places line points or moves the pin
  stage.style.cursor = 'crosshair';
  stage.addEventListener('click', (e) => {
    const rect = stage.getBoundingClientRect();
    // Account for viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"
    const size = Math.max(rect.width, rect.height);
    const offsetX = (size - rect.width) / 2;
    const offsetY = (size - rect.height) / 2;
    const svgX = Number((((e.clientX - rect.left + offsetX) / size) * 100).toFixed(1));
    const svgY = Number((((e.clientY - rect.top + offsetY) / size) * 100).toFixed(1));

    const r = state[selectedId];
    if (mode === 'line') {
      r.points.push([svgX, svgY]);
      statusEl.textContent = `Added point #${r.points.length} to ${r.name}.`;
    } else {
      const pctX = Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(1));
      const pctY = Number((((e.clientY - rect.top) / rect.height) * 100).toFixed(1));
      r.pinPos = [pctX, pctY];
      syncSliders();
      statusEl.textContent = `Moved ${r.name} button to (${pctX}%, ${pctY}%).`;
    }
    syncRoute(r);
  });

  Object.values(state).forEach(syncRoute);
  syncSliders();
}

async function initElCapScene() {
  const container = document.getElementById('scene-container');
  const pinsContainer = document.getElementById('route-pins');
  const hintEl = document.getElementById('interaction-hint');
  const hintTextEl = document.getElementById('hint-text');
  if (!container || !pinsContainer) return;

  if (IS_MOBILE || IS_MOBILE_EDIT) {
    initMobile25D(container, hintEl);
    return;
  }

  // Remove static mobile fallback stage & pins on desktop so they can never double up
  container.querySelector('.mobile-stage')?.remove();
  pinsContainer.querySelectorAll('.mobile-only-pin').forEach((el) => el.remove());

  const [THREE, { GLTFLoader }] = await Promise.all([
    import('three'),
    import('three/addons/loaders/GLTFLoader.js'),
  ]);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x182538, 0.012);

  const aspect = window.innerWidth / window.innerHeight;
  const camera = new THREE.PerspectiveCamera(aspect < 0.85 ? 52 : 40, aspect, 0.1, 150);

  const renderer = new THREE.WebGLRenderer({
    antialias: !IS_MOBILE,
    alpha: true,
    powerPreference: IS_MOBILE ? 'default' : 'high-performance',
    preserveDrawingBuffer: IS_EDIT_MODE,
  });

  renderer.setPixelRatio(IS_MOBILE ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = IS_MOBILE ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = IS_MOBILE ? 1.0 : 1.28;
  container.appendChild(renderer.domElement);

  // Sunny Yosemite Valley Lighting (complements baked photogrammetry texture)
  const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.55);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x475569, 1.25);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff2dd, 1.85);
  sunLight.position.set(-14, 15, 16);
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.9);
  fillLight.position.set(14, 10, 12);
  scene.add(fillLight);

  // Subtle stars in upper twilight sky (desktop only to keep mobile light)
  if (!IS_MOBILE) {
    const starCount = 360;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42;
      const r = 48 + Math.random() * 14;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) + 5;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.13, transparent: true, opacity: 0.5 });
    scene.add(new THREE.Points(starGeo, starMat));
  }

  const routeObjects = [];
  const clickableMeshes = [];
  const mistSprites = [];
  const targetLookAt = new THREE.Vector3(0, 1.85, 0);

  const targetOrbit = { ...HERO_VIEW };
  const currentOrbit = { ...HERO_VIEW };
  const mouseTilt = { x: 0, y: 0, targetX: 0, targetY: 0 };

  let elCapModel = null;
  let isDragging = false;
  let pointerDownPos = { x: 0, y: 0 };
  let lastPointer = { x: 0, y: 0 };
  let hasInteracted = false;
  let hoveredRouteId = null;
  let activeRouteId = null;
  let editorSelectedId = ROUTES[0].id;
  let editorStatusEl = null;
  let editorCountEls = {};

  function markInteracted() {
    if (!hasInteracted) {
      hasInteracted = true;
      hintEl?.classList.add('is-hidden');
    }
  }

  function setHoveredRoute(id) {
    hoveredRouteId = id;
    if (IS_EDIT_MODE) {
      renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'crosshair';
    } else {
      renderer.domElement.style.cursor = id ? 'pointer' : (isDragging ? 'grabbing' : 'grab');
    }
  }

  function disposeRouteVisuals(routeObj) {
    if (routeObj.visualGroup) {
      scene.remove(routeObj.visualGroup);
      routeObj.visualGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material && child.material !== routeObj.tubeMat) child.material.dispose();
      });
      routeObj.visualGroup = null;
    }
    if (routeObj.hitMesh) {
      scene.remove(routeObj.hitMesh);
      const idx = clickableMeshes.indexOf(routeObj.hitMesh);
      if (idx !== -1) clickableMeshes.splice(idx, 1);
      routeObj.hitMesh.geometry.dispose();
      routeObj.hitMesh = null;
    }
  }

  function rebuildRouteGeometry(routeObj) {
    disposeRouteVisuals(routeObj);

    if (routeObj.worldPoints.length < 2) {
      routeObj.pinEl.style.display = 'none';
      return;
    }

    routeObj.pinEl.style.display = '';
    const curve = new THREE.CatmullRomCurve3(routeObj.worldPoints);
    const visualGroup = new THREE.Group();

    // Ivory Subtle core hairline + soft glow halo (lights up in accent color on hover/active)
    const coreGeo = new THREE.TubeGeometry(curve, 64, 0.018, 8, false);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const haloGeo = new THREE.TubeGeometry(curve, 64, 0.042, 8, false);
    const haloMat = new THREE.MeshBasicMaterial({
      color: routeObj.color,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.renderOrder = 1;
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 2;

    visualGroup.add(haloMesh);
    visualGroup.add(coreMesh);
    routeObj.activeMat = coreMat;
    routeObj.haloMat = haloMat;

    const hitGeo = new THREE.TubeGeometry(curve, 32, 0.22, 6, false);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData.routeId = routeObj.id;

    const pinAnchor = curve.getPointAt(routeObj.pinFraction);
    const toCam = camera.position.clone().sub(pinAnchor).normalize();
    pinAnchor.addScaledVector(toCam, 0.12);

    scene.add(visualGroup);
    scene.add(hitMesh);
    clickableMeshes.push(hitMesh);

    routeObj.visualGroup = visualGroup;
    routeObj.hitMesh = hitMesh;
    routeObj.pinAnchor = pinAnchor;
  }

  /**
   * Soft procedural mist texture for Yosemite Valley floor fog,
   * masking the hard cut-off edges of the 3D photogrammetry tile.
   */
  function createMistTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
    grad.addColorStop(0, 'rgba(205, 220, 240, 0.56)');
    grad.addColorStop(0.45, 'rgba(155, 182, 215, 0.28)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }

  function addValleyMist(finalBox, finalSize) {
    const mistTex = createMistTexture();
    const baseY = finalBox.min.y + finalSize.y * 0.23;
    const ringRadiusX = finalSize.x * 0.48;
    const ringRadiusZ = finalSize.z * 0.48;

    // Denser, lower, flatter valley-floor mist banks (fewer on mobile)
    const count = IS_MOBILE ? 14 : 42;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
      const radialScale = 0.68 + Math.random() * 0.42;
      const mat = new THREE.SpriteMaterial({
        map: mistTex,
        transparent: true,
        opacity: 0.56 + Math.random() * 0.24,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const scale = 3.6 + Math.random() * 3.0;
      sprite.scale.set(scale * 2.0, scale * 0.42, 1);
      sprite.position.set(
        Math.cos(angle) * ringRadiusX * radialScale,
        baseY + (Math.random() - 0.5) * 0.32,
        Math.sin(angle) * ringRadiusZ * radialScale
      );
      sprite.userData = {
        baseX: sprite.position.x,
        baseZ: sprite.position.z,
        phase: Math.random() * Math.PI * 2,
        speed: 0.08 + Math.random() * 0.07,
      };
      scene.add(sprite);
      mistSprites.push(sprite);
    }
  }

  function buildRoutesOnModel(modelRoot) {
    const heroCam = new THREE.PerspectiveCamera(40, 16 / 10, 0.1, 150);
    heroCam.position.x = HERO_VIEW.radius * Math.sin(HERO_VIEW.polar) * Math.sin(HERO_VIEW.azimuth);
    heroCam.position.y = HERO_VIEW.radius * Math.cos(HERO_VIEW.polar) + targetLookAt.y * 0.6;
    heroCam.position.z = HERO_VIEW.radius * Math.sin(HERO_VIEW.polar) * Math.cos(HERO_VIEW.azimuth);
    heroCam.lookAt(targetLookAt);
    heroCam.updateMatrixWorld(true);

    const surfaceRaycaster = new THREE.Raycaster();
    const saved = loadSavedWaypoints();

    const snapPointToSurface = (ndcX, ndcY) => {
      surfaceRaycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), heroCam);
      const hits = surfaceRaycaster.intersectObject(modelRoot, true);
      if (hits.length === 0) return null;
      const pt = hits[0].point.clone();
      const toCam = heroCam.position.clone().sub(pt).normalize();
      pt.addScaledVector(toCam, 0.045);
      return pt;
    };

    ROUTES.forEach((route) => {
      let worldPoints = [];
      const customCoords = IS_EDIT_MODE
        ? (saved[route.id] || route.worldWaypoints)
        : (route.worldWaypoints || saved[route.id]);

      if (customCoords && customCoords.length >= 2) {
        worldPoints = customCoords.map(([x, y, z]) => new THREE.Vector3(x, y, z));
      } else {
        const hitPoints = route.ndcWaypoints
          .map(([nx, ny]) => snapPointToSurface(nx, ny))
          .filter(Boolean);
        if (hitPoints.length >= 2) {
          const roughCurve = new THREE.CatmullRomCurve3(hitPoints);
          worldPoints = roughCurve.getPoints(28).map((p) => {
            const ndc = p.clone().project(heroCam);
            return snapPointToSurface(ndc.x, ndc.y) || p;
          });
        }
      }

      const tubeMat = new THREE.MeshBasicMaterial({
        color: route.color,
        transparent: true,
        opacity: 0.9,
      });

      const pinEl = document.createElement('button');
      pinEl.type = 'button';
      pinEl.className = 'route-pin';
      pinEl.dataset.route = route.id;
      pinEl.style.setProperty('--pin-color', route.hex);
      pinEl.innerHTML = `
        <span class="pin-beacon"></span>
        <span class="pin-meta">
          <span class="pin-title">${route.label}</span>
          <span class="pin-grade">${route.name} · ${route.grade}</span>
        </span>
      `;
      pinEl.addEventListener('click', () => {
        if (!IS_EDIT_MODE) {
          window.dispatchEvent(new CustomEvent('rac:open-route', { detail: { routeId: route.id } }));
        }
      });
      pinEl.addEventListener('mouseenter', () => setHoveredRoute(route.id));
      pinEl.addEventListener('mouseleave', () => setHoveredRoute(null));
      pinsContainer.appendChild(pinEl);

      const routeObj = {
        ...route,
        worldPoints,
        tubeMat,
        tubeMesh: null,
        hitMesh: null,
        pinAnchor: new THREE.Vector3(),
        pinEl,
      };
      routeObjects.push(routeObj);
      rebuildRouteGeometry(routeObj);
    });

    if (IS_EDIT_MODE) {
      mountRouteEditor();
    }
  }

  function mountRouteEditor() {
    const panel = document.createElement('div');
    panel.className = 'route-editor';
    panel.innerHTML = `
      <div class="editor-title">Route Editor (?edit=1)</div>
      <div class="editor-routes"></div>
      <div class="editor-actions">
        <button type="button" data-action="undo">Undo</button>
        <button type="button" data-action="clear">Clear</button>
        <button type="button" data-action="copy" class="is-primary">Copy JSON</button>
      </div>
      <div class="editor-actions">
        <button type="button" data-action="snapshot">Save Mobile JPG</button>
      </div>
      <div class="editor-status">Click along El Cap to place points from bottom to top.</div>
    `;
    document.body.appendChild(panel);

    const routesWrap = panel.querySelector('.editor-routes');
    editorStatusEl = panel.querySelector('.editor-status');

    routeObjects.forEach((route) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'editor-route-btn';
      if (route.id === editorSelectedId) btn.classList.add('is-selected');
      btn.style.setProperty('--btn-color', route.hex);
      btn.innerHTML = `<span class="editor-dot"></span><span>${route.name} (<span data-count>${route.worldPoints.length}</span>)</span>`;
      editorCountEls[route.id] = btn.querySelector('[data-count]');
      btn.addEventListener('click', () => {
        editorSelectedId = route.id;
        routesWrap.querySelectorAll('.editor-route-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      });
      routesWrap.appendChild(btn);
    });

    panel.querySelector('[data-action="undo"]').addEventListener('click', () => {
      const r = routeObjects.find((x) => x.id === editorSelectedId);
      if (r && r.worldPoints.length > 0) {
        r.worldPoints.pop();
        rebuildRouteGeometry(r);
        saveWaypoints(routeObjects);
        editorCountEls[r.id].textContent = r.worldPoints.length;
      }
    });

    panel.querySelector('[data-action="clear"]').addEventListener('click', () => {
      const r = routeObjects.find((x) => x.id === editorSelectedId);
      if (r) {
        r.worldPoints = [];
        rebuildRouteGeometry(r);
        saveWaypoints(routeObjects);
        editorCountEls[r.id].textContent = '0';
        editorStatusEl.textContent = `Cleared ${r.name}. Click on the wall to trace it.`;
      }
    });

    panel.querySelector('[data-action="snapshot"]').addEventListener('click', () => {
      // Hide routes for 1 frame, render clean El Capitan, and download el_cap_mobile.jpg
      routeObjects.forEach((r) => {
        if (r.visualGroup) r.visualGroup.visible = false;
      });
      renderer.render(scene, camera);
      const dataUrl = renderer.domElement.toDataURL('image/jpeg', 0.9);
      routeObjects.forEach((r) => {
        if (r.visualGroup) r.visualGroup.visible = true;
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'el_cap_mobile.jpg';
      a.click();
      editorStatusEl.textContent = 'Downloaded el_cap_mobile.jpg! Drop it into assets/.';
    });

    panel.querySelector('[data-action="copy"]').addEventListener('click', async () => {
      const payload = {
        heroView: {
          azimuth: Number(targetOrbit.azimuth.toFixed(3)),
          polar: Number(targetOrbit.polar.toFixed(3)),
          radius: Number(targetOrbit.radius.toFixed(2)),
        },
        routes: {},
      };
      routeObjects.forEach((r) => {
        payload.routes[r.id] = r.worldPoints.map((p) => [
          Number(p.x.toFixed(3)),
          Number(p.y.toFixed(3)),
          Number(p.z.toFixed(3)),
        ]);
      });
      const json = JSON.stringify(payload, null, 2);
      console.log('RAC View & Route Coordinates:\n', json);
      try {
        await navigator.clipboard.writeText(json);
        editorStatusEl.textContent = 'Copied view & route JSON! Paste it in chat to bake into code.';
      } catch {
        editorStatusEl.textContent = 'Logged view & route JSON to browser console.';
      }
    });
  }

  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    'assets/el_cap.glb',
    (gltf) => {
      const model = gltf.scene;
      elCapModel = model;

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 12.0 / maxDim;
      model.scale.setScalar(scale);

      model.updateMatrixWorld(true);
      const scaledBox = new THREE.Box3().setFromObject(model);
      const center = scaledBox.getCenter(new THREE.Vector3());

      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= scaledBox.min.y;
      model.updateMatrixWorld(true);

      const finalBox = new THREE.Box3().setFromObject(model);
      const finalSize = finalBox.getSize(new THREE.Vector3());
      targetLookAt.set(0, finalSize.y * 0.46, 0);

      const halfX = finalSize.x * 0.5;
      const halfZ = finalSize.z * 0.5;

      model.traverse((child) => {
        if (child.isMesh && child.material) {
          if (IS_MOBILE) {
            // Use lightweight unlit MeshBasicMaterial on mobile to avoid PBR GPU crashes
            const map = child.material.map || null;
            child.material.dispose();
            child.material = new THREE.MeshBasicMaterial({ map });
          } else {
            child.material.roughness = Math.min(1, Math.max(0.75, child.material.roughness ?? 0.88));
            child.material.metalness = 0.02;
            child.material.transparent = true;
            // Softly feather the outer perimeter of the 3D tile into the background
            child.material.onBeforeCompile = (shader) => {
              shader.uniforms.uHalfSpan = { value: new THREE.Vector2(halfX, halfZ) };
              shader.vertexShader = shader.vertexShader
                .replace(
                  '#include <common>',
                  '#include <common>\nvarying vec3 vWorldPosEdge;'
                )
                .replace(
                  '#include <worldpos_vertex>',
                  '#include <worldpos_vertex>\nvWorldPosEdge = (modelMatrix * vec4(transformed, 1.0)).xyz;'
                );
              shader.fragmentShader = shader.fragmentShader
                .replace(
                  '#include <common>',
                  '#include <common>\nuniform vec2 uHalfSpan;\nvarying vec3 vWorldPosEdge;'
                )
                .replace(
                  '#include <dithering_fragment>',
                  `#include <dithering_fragment>
                  float nx = abs(vWorldPosEdge.x) / max(0.001, uHalfSpan.x);
                  float nz = abs(vWorldPosEdge.z) / max(0.001, uHalfSpan.y);
                  float edgeDist = max(nx, nz);
                  float radialDist = length(vec2(nx, nz)) * 0.86;
                  float edgeAlpha = smoothstep(0.98, 0.72, max(edgeDist, radialDist));
                  gl_FragColor.a *= edgeAlpha;`
                );
            };
            child.material.needsUpdate = true;
          }
        }
      });

      scene.add(model);
      if (!IS_MOBILE) addValleyMist(finalBox, finalSize);
      buildRoutesOnModel(model);

      if (IS_EDIT_MODE && hintTextEl) {
        hintTextEl.textContent = 'Edit Mode: Click on El Cap to place route points';
      } else {
        hintEl?.classList.add('is-hidden');
      }
    },
    (xhr) => {
      if (hintTextEl && xhr.total > 0) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        hintTextEl.textContent = `Loading 3D El Capitan… ${pct}%`;
      }
    },
    (err) => {
      console.error('Failed to load assets/el_cap.glb:', err);
      if (hintTextEl) {
        hintTextEl.textContent = 'Could not load assets/el_cap.glb';
      }
    }
  );

  // Raycaster for clicking/hovering 3D route lines & edit-mode placement
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();

  function pickRoute(clientX, clientY) {
    if (clickableMeshes.length === 0) return null;
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    return hits.length > 0 ? hits[0].object.userData.routeId : null;
  }

  function placeWaypointAtClick(clientX, clientY) {
    if (!elCapModel) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObject(elCapModel, true);
    if (hits.length === 0) return;

    const pt = hits[0].point.clone();
    const toCam = camera.position.clone().sub(pt).normalize();
    pt.addScaledVector(toCam, 0.045);

    const routeObj = routeObjects.find((r) => r.id === editorSelectedId);
    if (!routeObj) return;

    routeObj.worldPoints.push(pt);
    rebuildRouteGeometry(routeObj);
    saveWaypoints(routeObjects);
    if (editorCountEls[routeObj.id]) {
      editorCountEls[routeObj.id].textContent = routeObj.worldPoints.length;
    }
    if (editorStatusEl) {
      editorStatusEl.textContent = `Added point #${routeObj.worldPoints.length} to ${routeObj.name}.`;
    }
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    isDragging = true;
    pointerDownPos = { x: e.clientX, y: e.clientY };
    lastPointer = { x: e.clientX, y: e.clientY };
    renderer.domElement.style.cursor = 'grabbing';
  });

  window.addEventListener('pointermove', (e) => {
    mouseTilt.targetX = ((e.clientX / window.innerWidth) - 0.5) * 0.08;
    mouseTilt.targetY = ((e.clientY / window.innerHeight) - 0.5) * 0.04;

    if (isDragging) {
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      lastPointer = { x: e.clientX, y: e.clientY };

      if (IS_EDIT_MODE) {
        // Unrestricted orbit in edit mode so you can frame any angle
        targetOrbit.azimuth -= dx * 0.0045;
        targetOrbit.polar = clamp(targetOrbit.polar - dy * 0.004, 0.35, 1.45);
      } else {
        targetOrbit.azimuth = clamp(
          targetOrbit.azimuth - dx * 0.004,
          ORBIT_BOUNDS.minAzimuth,
          ORBIT_BOUNDS.maxAzimuth
        );
        targetOrbit.polar = clamp(
          targetOrbit.polar - dy * 0.0035,
          ORBIT_BOUNDS.minPolar,
          ORBIT_BOUNDS.maxPolar
        );
      }
      markInteracted();
    } else if (e.target === renderer.domElement) {
      setHoveredRoute(pickRoute(e.clientX, e.clientY));
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moved < 6 && e.target === renderer.domElement) {
      if (IS_EDIT_MODE) {
        placeWaypointAtClick(e.clientX, e.clientY);
      } else {
        const hitId = pickRoute(e.clientX, e.clientY);
        if (hitId) {
          window.dispatchEvent(new CustomEvent('rac:open-route', { detail: { routeId: hitId } }));
        }
      }
    }
    setHoveredRoute(hoveredRouteId);
  });

  renderer.domElement.addEventListener('wheel', (e) => {
    if (!IS_EDIT_MODE) return;
    e.preventDefault();
    targetOrbit.radius = clamp(targetOrbit.radius + e.deltaY * 0.008, 4.5, 16.0);
    markInteracted();
  }, { passive: false });

  window.addEventListener('resize', () => {
    const nextAspect = window.innerWidth / window.innerHeight;
    camera.fov = nextAspect < 0.85 ? 52 : 40;
    camera.aspect = nextAspect;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const sceneApi = {
    focusRoute(routeId) {
      activeRouteId = routeId;
      const target = routeObjects.find((r) => r.id === routeId);
      if (target) {
        targetOrbit.azimuth = clamp(target.focusAzimuth, ORBIT_BOUNDS.minAzimuth, ORBIT_BOUNDS.maxAzimuth);
        targetOrbit.polar = clamp(target.focusPolar, ORBIT_BOUNDS.minPolar, ORBIT_BOUNDS.maxPolar);
        targetOrbit.radius = 6.5;
      }
    },
    clearActive() {
      activeRouteId = null;
    },
    resetView() {
      activeRouteId = null;
      targetOrbit.azimuth = HERO_VIEW.azimuth;
      targetOrbit.polar = HERO_VIEW.polar;
      targetOrbit.radius = HERO_VIEW.radius;
    },
  };
  window.ConnessScene = sceneApi;
  window.ElCapScene = sceneApi;

  const projected = new THREE.Vector3();
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    mistSprites.forEach((s) => {
      s.position.x = s.userData.baseX + Math.sin(elapsed * s.userData.speed + s.userData.phase) * 0.28;
      s.position.z = s.userData.baseZ + Math.cos(elapsed * s.userData.speed + s.userData.phase) * 0.18;
    });

    currentOrbit.azimuth += (targetOrbit.azimuth - currentOrbit.azimuth) * 0.07;
    currentOrbit.polar += (targetOrbit.polar - currentOrbit.polar) * 0.07;
    currentOrbit.radius += (targetOrbit.radius - currentOrbit.radius) * 0.07;

    mouseTilt.x += (mouseTilt.targetX - mouseTilt.x) * 0.06;
    mouseTilt.y += (mouseTilt.targetY - mouseTilt.y) * 0.06;

    const az = currentOrbit.azimuth + (IS_EDIT_MODE ? 0 : mouseTilt.x);
    const pol = IS_EDIT_MODE
      ? currentOrbit.polar
      : clamp(currentOrbit.polar + mouseTilt.y, ORBIT_BOUNDS.minPolar - 0.05, ORBIT_BOUNDS.maxPolar + 0.05);
    const rad = currentOrbit.radius;

    camera.position.x = rad * Math.sin(pol) * Math.sin(az);
    camera.position.y = rad * Math.cos(pol) + targetLookAt.y * 0.6;
    camera.position.z = rad * Math.sin(pol) * Math.cos(az);
    camera.lookAt(targetLookAt);

    routeObjects.forEach((route) => {
      const isHighlighted = route.id === hoveredRouteId || route.id === activeRouteId;
      if (route.activeMat) {
        const targetOpacity = isHighlighted ? 1.0 : 0.6;
        route.activeMat.opacity += (targetOpacity - route.activeMat.opacity) * 0.12;
        route.activeMat.color.setHex(isHighlighted ? route.color : 0xf8fafc);
      }
      if (route.haloMat) {
        const targetHalo = isHighlighted ? 0.25 : 0.0;
        route.haloMat.opacity += (targetHalo - route.haloMat.opacity) * 0.12;
      }

      if (route.worldPoints.length >= 2) {
        projected.copy(route.pinAnchor).project(camera);
        const isBehind = projected.z > 1;
        const screenX = (projected.x * 0.5 + 0.5) * window.innerWidth;
        const screenY = (-projected.y * 0.5 + 0.5) * window.innerHeight;

        route.pinEl.style.left = `${screenX}px`;
        route.pinEl.style.top = `${screenY}px`;
        route.pinEl.style.opacity = isBehind ? '0' : '1';
        route.pinEl.style.pointerEvents = isBehind ? 'none' : 'auto';
        route.pinEl.classList.toggle('is-active', route.id === activeRouteId);
      }
    });

    renderer.render(scene, camera);
  }

  animate();
}

initElCapScene();

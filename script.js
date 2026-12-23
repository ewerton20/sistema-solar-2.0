import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* ================= dados!! ================= */
// ano: dias para uma volta no Sol (real) · L0, peri, exc: posição real na órbita em 1/1/2000.
// giro: dias para uma volta no próprio eixo (real) · sentido -1: gira ao contrário.
// incl: inclinação do eixo (graus) · rumo: para onde o eixo aponta · achata: achatamento dos polos.
// raio e dist são medidas da cena, fora de escala para tudo caber na tela.

const SOL = {
  id: 'sol',
  nome: 'Sol',
  raio: 5,
  giro: 25.4,
  sentido: 1,
  incl: 7.25,
  rumo: 350,
  resumo: 'A estrela do sistema. Concentra 99,8% de toda a massa.',
  dados: [
    ['Diâmetro', '1.392.700 km'],
    ['Um giro', '25 dias no equador'],
    ['Superfície', '5.500 °C'],
  ],
};

const PLANETAS = [
  {
    id: 'mercurio',
    nome: 'Mercúrio',
    cor: '#c9c1b8',
    raio: 0.75,
    dist: 13,
    ano: 87.969,
    L0: 252.251,
    peri: 77.457,
    exc: 0.2056,
    giro: 58.646,
    sentido: 1,
    incl: 0.03,
    rumo: 0,
    achata: 0,
    resumo:
      'Um dia solar lá (de um nascer do Sol ao outro) dura 176 dias terrestres, o dobro do ano.',
    dados: [
      ['Distância do Sol', '57,9 mi km'],
      ['Um ano', '88 dias'],
      ['Um giro', '59 dias'],
      ['Inclinação', '0,03°'],
      ['Diâmetro', '4.879 km'],
    ],
  },
  {
    id: 'venus',
    nome: 'Vênus',
    cor: '#e8b978',
    raio: 1.15,
    dist: 21,
    ano: 224.701,
    L0: 181.98,
    peri: 131.564,
    exc: 0.0068,
    giro: 243.02,
    sentido: -1,
    incl: 2.64,
    rumo: 30,
    achata: 0,
    resumo: 'Gira ao contrário, e um giro demora mais que o ano.',
    dados: [
      ['Distância do Sol', '108,2 mi km'],
      ['Um ano', '225 dias'],
      ['Um giro', '243 dias, ao contrário'],
      ['Inclinação', '177,4°'],
      ['Diâmetro', '12.104 km'],
    ],
  },
  {
    id: 'terra',
    nome: 'Terra',
    cor: '#6fa8ff',
    raio: 1.3,
    dist: 30,
    ano: 365.256,
    L0: 100.466,
    peri: 102.947,
    exc: 0.0167,
    giro: 0.99727,
    sentido: 1,
    incl: 23.44,
    rumo: 90,
    achata: 0.003,
    resumo: 'A inclinação do eixo é o que cria as estações.',
    dados: [
      ['Distância do Sol', '149,6 mi km'],
      ['Um ano', '365,25 dias'],
      ['Um giro', '23 h 56 min'],
      ['Inclinação', '23,4°'],
      ['Diâmetro', '12.756 km'],
    ],
  },
  {
    id: 'marte',
    nome: 'Marte',
    cor: '#ff8a5c',
    raio: 0.95,
    dist: 39,
    ano: 686.98,
    L0: 355.453,
    peri: 336.041,
    exc: 0.0934,
    giro: 1.026,
    sentido: 1,
    incl: 25.19,
    rumo: 353,
    achata: 0.006,
    resumo: 'Tem duas luas pequenas, Fobos e Deimos.',
    dados: [
      ['Distância do Sol', '228 mi km'],
      ['Um ano', '687 dias'],
      ['Um giro', '24 h 37 min'],
      ['Inclinação', '25,2°'],
      ['Diâmetro', '6.792 km'],
    ],
  },
  {
    id: 'jupiter',
    nome: 'Júpiter',
    cor: '#e6c6a0',
    raio: 3,
    dist: 50,
    ano: 4332.589,
    L0: 34.404,
    peri: 14.754,
    exc: 0.0489,
    giro: 0.41354,
    sentido: 1,
    incl: 3.13,
    rumo: 248,
    achata: 0.065,
    resumo: 'O maior. Gira tão rápido que é achatado nos polos.',
    dados: [
      ['Distância do Sol', '778,5 mi km'],
      ['Um ano', '11,9 anos'],
      ['Um giro', '9 h 56 min'],
      ['Inclinação', '3,1°'],
      ['Diâmetro', '142.984 km'],
    ],
  },
  {
    id: 'saturno',
    nome: 'Saturno',
    cor: '#f0d9a4',
    raio: 2.5,
    dist: 64,
    ano: 10759.22,
    L0: 49.944,
    peri: 92.432,
    exc: 0.0565,
    giro: 0.44002,
    sentido: 1,
    incl: 26.73,
    rumo: 79,
    achata: 0.098,
    resumo: 'Os anéis são quase todos de gelo.',
    dados: [
      ['Distância do Sol', '1.432 mi km'],
      ['Um ano', '29,4 anos'],
      ['Um giro', '10 h 33 min'],
      ['Inclinação', '26,7°'],
      ['Diâmetro', '120.536 km'],
    ],
  },
  {
    id: 'urano',
    nome: 'Urano',
    cor: '#9fe3ea',
    raio: 1.8,
    dist: 75,
    ano: 30685.4,
    L0: 313.232,
    peri: 170.964,
    exc: 0.0457,
    giro: 0.71833,
    sentido: -1,
    incl: 82.23,
    rumo: 77,
    achata: 0.023,
    resumo: 'Gira deitado: o eixo está quase no plano da órbita.',
    dados: [
      ['Distância do Sol', '2.867 mi km'],
      ['Um ano', '84 anos'],
      ['Um giro', '17 h 14 min, ao contrário'],
      ['Inclinação', '97,8°'],
      ['Diâmetro', '51.118 km'],
    ],
  },
  {
    id: 'netuno',
    nome: 'Netuno',
    cor: '#6f8dff',
    raio: 1.75,
    dist: 85,
    ano: 60189,
    L0: 304.88,
    peri: 44.971,
    exc: 0.0113,
    giro: 0.67125,
    sentido: 1,
    incl: 28.32,
    rumo: 320,
    achata: 0.017,
    resumo: 'Desde que foi descoberto, em 1846, completou só uma volta.',
    dados: [
      ['Distância do Sol', '4.515 mi km'],
      ['Um ano', '164,8 anos'],
      ['Um giro', '16 h 6 min'],
      ['Inclinação', '28,3°'],
      ['Diâmetro', '49.528 km'],
    ],
  },
];

const LUA = {
  id: 'lua',
  nome: 'Lua',
  raio: 0.27,
  orbita: 3,
  resumo:
    'Mostra sempre a mesma face para a Terra: um giro dura o mesmo que uma volta.',
  dados: [
    ['Distância da Terra', '384.400 km'],
    ['Uma volta', '27,3 dias'],
    ['Diâmetro', '3.475 km'],
  ],
};

/* ================= tempo e posições reais ================= */
const RAD = Math.PI / 180;
const DIA_MS = 86400000;
const J2000 = Date.UTC(2000, 0, 1, 12);
const diasAgora = () => (Date.now() - J2000) / DIA_MS;

// longitude do planeta em volta do Sol (elementos médios + equação do centro)
function longitude(p, dias) {
  const M = (p.L0 - p.peri + (360 * dias) / p.ano) * RAD;
  return (
    p.peri * RAD +
    M +
    2 * p.exc * Math.sin(M) +
    1.25 * p.exc * p.exc * Math.sin(2 * M)
  );
}

const longitudeLua = (dias) =>
  (218.316 +
    13.176396 * dias +
    6.289 * Math.sin((134.963 + 13.064993 * dias) * RAD)) *
  RAD;

// giro na tela: mesma ordem dos reais (Júpiter mais rápido, Vênus mais lento), tempo comprimido
const segundosPorGiro = (dias) => 6 * Math.pow(dias / 0.997, 0.35);

/* ================= cena ================= */
const $ = (id) => document.getElementById(id);
function aviso(texto) {
  $('aviso').textContent = texto;
  $('aviso').hidden = false;
}

const canvas = $('ceu');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });

} catch (erro) {
  aviso(
    'Este navegador não abriu o 3D (WebGL). Tente o Chrome ou o Edge atualizados.',
  );
  throw erro;
}

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 5000);
const controles = new OrbitControls(camera, canvas);
controles.enableDamping = true;
controles.enablePan = false;
controles.minDistance = 2.5;
controles.maxDistance = 700;

const carga = new THREE.LoadingManager();
carga.onLoad = () => document.body.classList.add('pronto');
carga.onError = (url) => aviso('Não carregou: ' + url);
const carregador = new THREE.TextureLoader(carga);
function textura(nome, cor = true) {
  const t = carregador.load(`textures/${nome}.webp`);
  if (cor) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

/* ---------- céu: via láctea e estrelas ---------- */
const AZIMUTE = (100 * Math.PI) / 180; // de onde a visão geral olha (assim os anéis aparecem)
const firmamento = new THREE.Group(); // acompanha a câmera, como um céu de verdade
cena.add(firmamento);
{
  const viaLactea = new THREE.Mesh(
    new THREE.SphereGeometry(2000, 48, 32),
    new THREE.MeshBasicMaterial({
      map: textura('ceu'),
      color: '#8a8580',
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );

  // a faixa atravessa a tela em diagonal, pelo lado direito da visão geral
  const olhar = new THREE.Vector3(0, -0.6, -0.8),
    direita = new THREE.Vector3(1, 0, 0),
    acima = new THREE.Vector3(0, 0.8, -0.6);

  const centro = olhar.clone().addScaledVector(direita, 0.3).normalize();

  const linha = direita
    .clone()
    .multiplyScalar(0.55)
    .addScaledVector(acima, 0.84)
    .normalize();

  const x = centro.clone(),
    y = new THREE.Vector3().crossVectors(centro, linha).normalize(),
    z = new THREE.Vector3().crossVectors(x, y);
  viaLactea.quaternion
    .setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z))
    .premultiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        AZIMUTE,
      ),
    );

  viaLactea.renderOrder = -2;
  firmamento.add(viaLactea);
}

function degrade(paradas, lado = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = lado;
  const g = c.getContext('2d'),
    gr = g.createRadialGradient(
      lado / 2,
      lado / 2,
      0,
      lado / 2,
      lado / 2,
      lado / 2,
    );

  for (const [p, cor] of paradas) gr.addColorStop(p, cor);
  g.fillStyle = gr;
  g.fillRect(0, 0, lado, lado);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const bolinha = degrade(
  [
    [0, '#fff'],
    [0.45, 'rgba(255,255,255,.85)'],
    [1, 'rgba(255,255,255,0)'],
  ],
  64,
);

function estrelas(quantas, tamanho, semente, faixa = 0) {
  const pos = new Float32Array(quantas * 3),
    cores = new Float32Array(quantas * 3);
  const tons = ['#ffffff', '#c4d7ff', '#ffe4c4'].map((c) => new THREE.Color(c));
  let s = semente;
  const sorte = () => (s = (s * 16807) % 2147483647) / 2147483647;

  for (let i = 0; i < quantas; i++) {
    // com faixa > 0, as estrelas se juntam em volta do equador (a via láctea)
    const z = faixa
      ? Math.max(-1, Math.min(1, (sorte() + sorte() + sorte() - 1.5) * faixa))
      : sorte() * 2 - 1;
    const a = sorte() * Math.PI * 2,
      q = Math.sqrt(1 - z * z);
    pos.set([q * Math.cos(a) * 1800, z * 1800, q * Math.sin(a) * 1800], i * 3);
    const tom = tons[Math.floor(sorte() * 3)],
      luz = 0.12 + 0.88 * Math.pow(sorte(), 3);
    cores.set([tom.r * luz, tom.g * luz, tom.b * luz], i * 3);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(cores, 3));
  const pontos = new THREE.Points(
    g,
    new THREE.PointsMaterial({
      size: tamanho,
      sizeAttenuation: false,
      vertexColors: true,
      map: bolinha,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );

  pontos.renderOrder = -1;
  return pontos;
}

firmamento.add(estrelas(8200, 1.7, 7919), estrelas(480, 3.2, 104729));
firmamento.children[0].add(estrelas(13000, 1.3, 15485863, 0.2));

/* ---------- luzes ---------- */
cena.add(new THREE.PointLight('#fff3e2', 3.3, 0, 0)); // o Sol
cena.add(new THREE.AmbientLight('#8c9cc4', 0.42)); // lado da noite ainda visível
const apoio = new THREE.DirectionalLight('#dfe6ff', 0.3); // vem de quem olha
cena.add(apoio);

/* ---------- Sol ---------- */
const esfera = new THREE.SphereGeometry(1, 96, 64);
const vertice = `
  varying vec2 vUv; varying vec3 vN; varying vec3 vP;
  void main() {
    vUv = uv;
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 p = modelMatrix * vec4(position, 1.0);
    vP = p.xyz;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`;

const mapaSol = textura('sol');
mapaSol.wrapS = THREE.RepeatWrapping;
const materialSol = new THREE.ShaderMaterial({
  uniforms: { mapa: { value: mapaSol }, tempo: { value: 0 } },
  vertexShader: vertice,
  fragmentShader: `
    uniform sampler2D mapa; uniform float tempo;
    varying vec2 vUv; varying vec3 vN; varying vec3 vP;
    void main() {
      vec2 ferve = .0035 * vec2(sin(vUv.y * 61.0 + tempo * .9) + sin(vUv.x * 37.0 - tempo * .7), cos(vUv.x * 53.0 + tempo * .8));
      vec3 c = texture2D(mapa, vUv + ferve).rgb;
      float frente = clamp(dot(normalize(vN), normalize(cameraPosition - vP)), 0.0, 1.0);
      c *= .9 + .3 * frente;
      c += vec3(1.0, .36, .03) * pow(1.0 - frente, 2.2) * .85;
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`,
});

/* ---------- efeitos ---------- */
function atmosfera(raio, cor, forca) {
  const m = new THREE.Mesh(
    esfera,
    new THREE.ShaderMaterial({
      uniforms: {
        cor: { value: new THREE.Color(cor) },
        forca: { value: forca },
      },
      vertexShader: vertice,
      fragmentShader: `
      uniform vec3 cor; uniform float forca;
      varying vec3 vN; varying vec3 vP;
      void main() {
        vec3 n = normalize(vN);
        float borda = pow(clamp(-dot(n, normalize(cameraPosition - vP)) / .4, 0.0, 1.0), 2.0);
        float dia = smoothstep(-.3, .6, dot(n, normalize(-vP)));
        gl_FragColor = vec4(cor * borda * dia * forca, 1.0);
        #include <colorspace_fragment>
      }`,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  );
  m.scale.setScalar(raio * 1.09);
  return m;
}

// anel plano com a textura correndo do raio de dentro para o de fora
function geometriaAnel(dentro, fora) {
  const g = new THREE.RingGeometry(dentro, fora, 180, 1),
    pos = g.attributes.position,
    uv = g.attributes.uv,
    v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++)
    uv.setXY(
      i,
      (v.fromBufferAttribute(pos, i).length() - dentro) / (fora - dentro),
      0.5,
    );
  g.rotateX(-Math.PI / 2);
  return g;
}

// anéis de Saturno, com a sombra do planeta caindo sobre eles
function anelSaturno(raio, centro) {
  return new THREE.Mesh(
    geometriaAnel(raio * 1.24, raio * 2.27),
    new THREE.ShaderMaterial({
      uniforms: {
        mapa: { value: textura('anel') },
        centro: { value: centro },
        raio: { value: raio },
        escala: { value: 1 },
      },
      vertexShader: vertice,
      fragmentShader: `
      uniform sampler2D mapa; uniform vec3 centro; uniform float raio; uniform float escala;
      varying vec2 vUv; varying vec3 vP;
      void main() {
        vec4 c = texture2D(mapa, vUv);
        vec3 aoSol = normalize(-vP), ate = centro - vP;
        float t = dot(ate, aoSol), r = raio * escala;
        float luz = t > 0.0 ? smoothstep(r * .9, r * 1.02, length(ate - aoSol * t)) : 1.0;
        gl_FragColor = vec4(c.rgb * (.2 + .85 * luz), c.a * .96);
        #include <colorspace_fragment>
      }`,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
    }),
  );
}

function anelUrano(raio) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 4;
  const g = c.getContext('2d');
  for (const [x, largura, a] of [
    [40, 5, 0.6],
    [120, 3, 0.45],
    [215, 6, 0.5],
    [300, 3, 0.65],
    [352, 5, 0.5],
    [462, 26, 1],
  ]) {
    g.fillStyle = `rgba(214,236,245,${a})`;
    g.fillRect(x, 0, largura, 4);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return new THREE.Mesh(
    geometriaAnel(raio * 1.55, raio * 2.05),
    new THREE.MeshBasicMaterial({
      map: t,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
}

function circulo(raio, opacidade) {
  const pontos = Array.from({ length: 256 }, (_, i) => {
    const a = (i / 256) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * raio, 0, -Math.sin(a) * raio);
  });
  return new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(pontos),
    new THREE.LineBasicMaterial({
      color: '#a9b8e4',
      transparent: true,
      opacity: opacidade,
      depthWrite: false,
    }),
  );
}

// rastro: uma fita atrás do planeta que vai sumindo; é só girar junto com ele
const larguraRastro = { value: 0.001 }; // meia largura por unidade de distância
function rastro(raio, cor) {
  const ARCO = 75 * RAD,
    N = 120,
    pos = [],
    lado = [],
    forca = [],
    indices = [];
  for (let i = 0; i <= N; i++) {
    const f = i / N,
      a = -ARCO * (1 - f);
    for (const l of [-1, 1]) {
      pos.push(Math.cos(a) * raio, 0, -Math.sin(a) * raio);
      lado.push(l);
      forca.push(f);
    }
    if (i < N)
      indices.push(
        i * 2,
        i * 2 + 1,
        i * 2 + 2,
        i * 2 + 1,
        i * 2 + 3,
        i * 2 + 2,
      );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('lado', new THREE.Float32BufferAttribute(lado, 1));
  g.setAttribute('forca', new THREE.Float32BufferAttribute(forca, 1));
  g.setIndex(indices);
  const m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: {
        cor: { value: new THREE.Color(cor) },
        largura: larguraRastro,
      },
      vertexShader: `
      attribute float lado; attribute float forca; uniform float largura; varying float vF;
      void main() {
        vF = forca;
        float longe = distance(cameraPosition, (modelMatrix * vec4(position, 1.0)).xyz);
        vec3 p = position + normalize(position) * lado * largura * longe * (.35 + .65 * forca);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
      fragmentShader: `
      uniform vec3 cor; varying float vF;
      void main() {
        gl_FragColor = vec4(cor * pow(vF, 2.0) * .85, 1.0);
        #include <colorspace_fragment>
      }`,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  );
  m.frustumCulled = false;
  return m;
}

/* ---------- montagem dos astros ---------- */
const CIMA = new THREE.Vector3(0, 1, 0);
function eixoInclinado(incl, rumo) {
  const g = new THREE.Group();
  g.quaternion.setFromUnitVectors(
    CIMA,
    new THREE.Vector3(
      Math.sin(incl * RAD) * Math.cos(rumo * RAD),
      Math.cos(incl * RAD),
      -Math.sin(incl * RAD) * Math.sin(rumo * RAD),
    ),
  );
  return g;
}

const astros = []; // tudo que pode ser tocado
const guias = []; // órbitas e rastros (botão "Órbitas")

function monta(dados, material) {
  const grupo = new THREE.Group(),
    eixo = eixoInclinado(dados.incl, dados.rumo),
    corpo = new THREE.Mesh(esfera, material);
  corpo.scale.set(
    dados.raio,
    dados.raio * (1 - (dados.achata || 0)),
    dados.raio,
  );
  eixo.add(corpo);
  grupo.add(eixo);
  cena.add(grupo);
  const astro = {
    ...dados,
    grupo,
    eixo,
    corpo,
    escala: 1,
    fase: Math.random() * Math.PI * 2,
  };
  astros.push(astro);
  return astro;
}

const sol = monta(SOL, materialSol);
const brilhos = [
  [
    17,
    [
      [0, 'rgba(255,200,90,1)'],
      [0.3, 'rgba(255,150,35,.62)'],
      [0.55, 'rgba(255,110,10,.16)'],
      [1, 'rgba(255,90,0,0)'],
    ],
  ],
  [
    46,
    [
      [0, 'rgba(255,160,50,.34)'],
      [0.35, 'rgba(255,120,20,.09)'],
      [1, 'rgba(255,90,0,0)'],
    ],
  ],
].map(([tam, paradas]) => {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: degrade(paradas),
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  );
  s.scale.setScalar(tam);
  sol.grupo.add(s);
  return s;
});

const planetas = PLANETAS.map((dados) => {
  const id = dados.id;
  const material =
    id === 'terra'
      ? new THREE.MeshPhongMaterial({
          map: textura('terra'),
          specularMap: textura('terra_mar', false),
          specular: '#46597d',
          shininess: 24,
        })
      : new THREE.MeshLambertMaterial({ map: textura(id) });
  const p = monta(dados, material);
  p.orbita = circulo(p.dist, 0.15);
  p.rastro = rastro(p.dist, p.cor);
  cena.add(p.orbita, p.rastro);
  guias.push(p.orbita, p.rastro);
  return p;
});
const porId = Object.fromEntries(planetas.map((p) => [p.id, p]));

const terra = porId.terra;
const nuvens = new THREE.Mesh(
  esfera,
  new THREE.MeshLambertMaterial({
    map: textura('terra_nuvens'),
    transparent: true,
    depthWrite: false,
  }),
);
nuvens.scale.setScalar(terra.raio * 1.014);
terra.eixo.add(nuvens);
terra.grupo.add(atmosfera(terra.raio, '#4f9dff', 1.25));
porId.venus.grupo.add(atmosfera(porId.venus.raio, '#ffd9a0', 0.7));
porId.urano.grupo.add(atmosfera(porId.urano.raio, '#8fe8f5', 0.6));
porId.netuno.grupo.add(atmosfera(porId.netuno.raio, '#4a72ff', 0.9));

const saturno = porId.saturno;
const aneis = anelSaturno(saturno.raio, saturno.grupo.position);
saturno.eixo.add(aneis);
porId.urano.eixo.add(anelUrano(porId.urano.raio));

// a Lua dá a volta de verdade na Terra: o 3D cuida sozinho de quem fica na frente
const planoLua = new THREE.Group();
planoLua.rotation.x = 5.1 * RAD;
const corpoLua = new THREE.Mesh(
  esfera,
  new THREE.MeshLambertMaterial({ map: textura('lua') }),
);
corpoLua.scale.setScalar(LUA.raio);
const voltaLua = circulo(LUA.orbita, 0.2);
planoLua.add(corpoLua, voltaLua);
terra.grupo.add(planoLua);
guias.push(voltaLua);
const lua = { ...LUA, grupo: corpoLua, corpo: corpoLua, escala: 1 };
astros.push(lua);

/* ================= interface ================= */
const nomes = $('nomes');
for (const a of astros)
  nomes.append(
    (a.rotulo = Object.assign(document.createElement('span'), {
      textContent: a.nome,
    })),
  );

const barra = $('astros');
for (const a of [sol, ...planetas]) {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-pressed', 'false');
  b.innerHTML = `<img src="planetas/${a.id}.webp" alt="" width="34" height="34">${a.nome}`;
  b.addEventListener('click', () => focar(foco === a ? null : a));
  barra.append((a.botao = b));
}

/* ---------- tempo ---------- */
let dias = diasAgora();
let diasLua = dias; // a Lua para de acelerar em 20 dias/s, senão vira um borrão
let relogioGiro = 0;
let tocando = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let foco = null;

const velocidadeEscolhida = () =>
  0.5 * Math.pow(1460, $('velocidade').value / 100); // 0,5 a 730 dias/s
const velocidade = () => velocidadeEscolhida() / (foco && foco !== sol ? 8 : 1); // de perto, o ano corre mais devagar
function mostraVelocidade() {
  const v = velocidade();
  $('escala').textContent =
    v >= 365
      ? `1 s = ${(v / 365.25).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ano${v >= 548 ? 's' : ''}`
      : `1 s = ${v.toLocaleString('pt-BR', { maximumFractionDigits: v < 10 ? 1 : 0 })} dia${v >= 1.05 ? 's' : ''}`;
  $('pausa').textContent = tocando ? 'Pausar' : 'Tocar';
}
let dataMostrada = '';
function mostraData() {
  const d = new Date(J2000 + dias * DIA_MS);
  const texto = d.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const rotulo =
    d.toDateString() === new Date().toDateString() ? 'hoje, ' + texto : texto;
  if (rotulo !== dataMostrada) $('data').textContent = dataMostrada = rotulo;
}
$('velocidade').addEventListener('input', mostraVelocidade);
$('pausa').addEventListener('click', () => {
  tocando = !tocando;
  mostraVelocidade();
});
$('hoje').addEventListener('click', () => {
  dias = diasLua = diasAgora();
  atualizaEstacao();
});
$('orbitas').addEventListener('click', (e) => {
  const liga = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', liga);
  mostraGuias();
});
function mostraGuias() {
  const liga = $('orbitas').getAttribute('aria-pressed') === 'true';
  for (const g of guias)
    g.visible =
      liga &&
      g !== foco?.rastro &&
      g !== foco?.orbita &&
      !(foco === lua && g === voltaLua);
}

/* ---------- ficha e câmera ---------- */
const ALVO = new THREE.Vector3(),
  destino = new THREE.Vector3(),
  folga = new THREE.Vector3();
let voo = null; // transição da câmera
const geral = new THREE.Vector3(); // posição da visão geral
const desvioGeral = new THREE.Vector2(),
  desvio = new THREE.Vector2(); // quanto a imagem é deslocada na tela

function estacaoNoBrasil() {
  // + precessão: as estações contam a partir do equinócio da data, não do de 2000
  const solVisto =
    (((longitude(terra, dias) / RAD + 180 + dias * 3.825e-5) % 360) + 360) %
    360;
  return ['outono', 'inverno', 'primavera', 'verão'][Math.floor(solVisto / 90)];
}
function atualizaEstacao() {
  const dd = $('estacao');
  if (dd) dd.textContent = estacaoNoBrasil();
}

function mostraFicha(a) {
  $('ficha').hidden = !a;
  if (!a) return;
  $('ficha-nome').textContent = a.nome;
  $('ficha-resumo').textContent = a.resumo;
  $('ficha-foto').hidden = a === lua;
  if (a !== lua) $('ficha-foto').src = `planetas/${a.id}.webp`;
  $('ficha-dados').innerHTML =
    a.dados.map(([t, v]) => `<dt>${t}</dt><dd>${v}</dd>`).join('') +
    (a === terra ? '<dt>No Brasil, nesta data</dt><dd id="estacao"></dd>' : '');
  atualizaEstacao();
}

let ladoDaCamera = 1;
function focar(a) {
  foco = a;
  ladoDaCamera = 1;
  if (a === saturno) {
    const eixo = CIMA.clone().applyQuaternion(saturno.eixo.quaternion);
    const abertura = (lado) =>
      Math.abs(
        saturno.grupo.position
          .clone()
          .negate()
          .setY(0)
          .normalize()
          .applyAxisAngle(CIMA, 1.05 * lado)
          .setY(0.55)
          .normalize()
          .dot(eixo),
      );
    if (abertura(-1) > abertura(1)) ladoDaCamera = -1;
  }
  voo = {
    t: 0,
    alvo: controles.target.clone(),
    pos: camera.position.clone(),
    lado: null,
  };
  controles.enabled = false;
  for (const x of astros) x.botao?.setAttribute('aria-pressed', x === a);
  if (a?.botao)
    barra.scrollTo({
      left:
        a.botao.offsetLeft -
        barra.offsetLeft -
        (barra.clientWidth - a.botao.offsetWidth) / 2,
      behavior: 'smooth',
    });
  mostraFicha(a);
  document.body.classList.toggle('focado', !!a);
  mostraGuias();
  medeLivre();
  mostraVelocidade();
}
$('fechar').addEventListener('click', () => focar(null));

// pedaço da tela que não está coberto quando a ficha está aberta
const livre = { w: 1, h: 1, x: 0, y: 0 };
function medeLivre() {
  const w = innerWidth,
    h = innerHeight,
    ficha = $('ficha'),
    rodape = $('astros').closest('.rodape').offsetHeight;
  if (w <= 640) {
    const topo = 66,
      base = ficha.hidden ? h - rodape : ficha.offsetTop;
    Object.assign(livre, {
      w,
      h: base - topo,
      x: 0,
      y: (topo + base) / 2 - h / 2,
    });
  } else {
    const lado = ficha.hidden ? 0 : ficha.offsetWidth + 16;
    Object.assign(livre, {
      w: w - lado,
      h: h - rodape,
      x: -lado / 2,
      y: -rodape / 2,
    });
  }
}

// para onde a câmera deve ir agora (o astro se mexe, então é recalculado a cada quadro)
function calculaDestino() {
  if (!foco) {
    ALVO.set(0, 0, 0);
    destino.copy(geral);
    return;
  }
  foco.grupo.getWorldPosition(ALVO);
  if (foco === sol)
    folga
      .copy(voo?.pos ?? camera.position)
      .setY(0)
      .normalize()
      .setY(0.75)
      .normalize(); // um pouco de cima
  else {
    // de lado para o Sol: metade dia, um pouco de noite, sem passar por cima dos vizinhos
    const doSol = foco === lua ? terra.grupo.position : ALVO;
    folga
      .copy(doSol)
      .negate()
      .setY(0)
      .normalize()
      .applyAxisAngle(CIMA, 1.05 * ladoDaCamera);
    folga.y = foco === saturno ? 0.55 : 0.3;
    folga.normalize();
  }
  // tamanho do astro (com os anéis) ocupando pouco mais da metade do espaço livre
  const extensao = foco === saturno ? 1.75 : foco === porId.urano ? 1.4 : 1;
  const ocupa = foco === sol ? 0.62 : 0.56;
  const distancia =
    (foco.raio * foco.escala * extensao * innerHeight) /
    (ocupa * Math.min(livre.w, livre.h) * Math.tan((camera.fov * RAD) / 2));
  destino.copy(folga).multiplyScalar(distancia).add(ALVO);
}

// distância da visão geral: a maior órbita precisa caber no espaço livre da tela
function enquadra() {
  const w = innerWidth,
    h = innerHeight;
  const estreita = THREE.MathUtils.clamp(1.5 - w / h, 0, 1); // 0 = tela larga, 1 = celular em pé
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.clearViewOffset();
  camera.updateProjectionMatrix();
  medeLivre();

  aumento = 1.55 + 0.75 * estreita;
  escalar();

  const rodape = $('astros').closest('.rodape').offsetHeight;
  const topo = 14 + 52 * estreita,
    base = h - rodape - 22;
  const elev = (31 + 37 * estreita) * RAD,
    borda = PLANETAS.at(-1).dist + 2;
  const teste = camera.clone(),
    p = new THREE.Vector3();
  const ponto = (d, v) =>
    v
      .set(
        Math.cos(elev) * Math.sin(AZIMUTE),
        Math.sin(elev),
        Math.cos(elev) * Math.cos(AZIMUTE),
      )
      .multiplyScalar(d);
  let perto = 30,
    longe = 6000,
    yMeio = h / 2;
  for (let k = 0; k < 44; k++) {
    const d = (perto + longe) / 2;
    ponto(d, teste.position);
    teste.lookAt(0, 0, 0);
    teste.updateMatrixWorld();
    let maxX = 0,
      menorY = Infinity,
      maiorY = -Infinity;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      p.set(Math.cos(a) * borda, 0, Math.sin(a) * borda).project(teste);
      const y = ((1 - p.y) / 2) * h;
      maxX = Math.max(maxX, Math.abs(p.x));
      menorY = Math.min(menorY, y);
      maiorY = Math.max(maiorY, y);
    }
    if (maxX < 0.97 && maiorY - menorY < base - topo) {
      longe = d;
      yMeio = (menorY + maiorY) / 2;
    } else perto = d;
  }
  desvioGeral.set(0, yMeio - (topo + base) / 2);
  ponto(longe, geral);
  larguraRastro.value = ((2.1 * Math.tan((camera.fov * RAD) / 2)) / h) * 1.3;
  controles.maxDistance = longe * 1.8;
  if (!foco && !voo) {
    camera.position.copy(geral);
    controles.target.set(0, 0, 0);
    desvio.copy(desvioGeral);
  }
}
addEventListener('resize', enquadra);

/* ---------- toque ---------- */
let aumento = 1.5; // o quanto os astros crescem na visão geral
function escalar(passo = 1) {
  for (const a of astros) {
    let alvo = a.raio >= 2.5 ? 1 + (aumento - 1) * 0.35 : aumento;
    // de perto: o escolhido em tamanho normal e os outros planetas pequenos, para parecerem longe
    if (foco)
      alvo =
        a === foco ||
        a === sol ||
        (a === terra && foco === lua) ||
        (a === lua && foco === terra)
          ? 1
          : 0.35;
    a.escala += (alvo - a.escala) * passo;
    if (a !== lua) a.grupo.scale.setScalar(a.escala);
  }
  aneis.material.uniforms.escala.value = saturno.escala;
}
const tela = new THREE.Vector3();
function naTela(a) {
  a.grupo.getWorldPosition(tela);
  const dist = camera.position.distanceTo(tela);
  tela.project(camera);
  const raio =
    (((a.raio * a.escala) / (dist * Math.tan((camera.fov * RAD) / 2))) *
      innerHeight) /
    2;
  return {
    x: ((tela.x + 1) / 2) * innerWidth,
    y: ((1 - tela.y) / 2) * innerHeight,
    raio,
    dist,
    visivel: tela.z < 1,
  };
}
let apertou = null;
canvas.addEventListener('pointerdown', (e) => {
  apertou = e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
});
canvas.addEventListener('pointerup', (e) => {
  if (!apertou || Math.hypot(e.clientX - apertou.x, e.clientY - apertou.y) > 7)
    return;
  let melhor = null,
    nota = Infinity;
  for (const a of astros) {
    const t = naTela(a),
      d = Math.hypot(e.clientX - t.x, e.clientY - t.y),
      alcance = Math.max(t.raio * 1.15, 22);
    if (t.visivel && d < alcance && d / alcance < nota) {
      melhor = a;
      nota = d / alcance;
    }
  }
  if (melhor) focar(melhor);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && foco) focar(null);
  if (e.code === 'Space' && !e.target.closest('button, input, a')) {
    e.preventDefault();
    $('pausa').click();
  }
});

function escreveNomes() {
  const posicoes = astros.map((a) => ({ a, ...naTela(a) }));
  const pertoDaTerra = camera.position.distanceTo(terra.grupo.position) < 45;
  for (const t of posicoes) {
    const a = t.a;
    const folga = t.raio * (a === saturno ? 1.5 : 1) + 7,
      meia = a.nome.length * 3.4;
    const encosta = (y) =>
      posicoes.some(
        (o) =>
          o.a !== a &&
          Math.hypot(
            Math.max(Math.abs(o.x - t.x) - meia, 0),
            Math.max(Math.abs(o.y - y - 5) - 6, 0),
          ) < o.raio,
      );
    const y =
      encosta(t.y + folga) && !encosta(t.y - folga - 10)
        ? t.y - folga - 10
        : t.y + folga; // onde o nome fica
    // some se outro astro, mais perto de quem olha, cobre o planeta ou o nome
    const coberto = posicoes.some(
      (o) =>
        o.a !== a &&
        o.dist < t.dist &&
        (Math.hypot(t.x - o.x, t.y - o.y) < o.raio ||
          Math.hypot(t.x - o.x, y + 5 - o.y) < o.raio + 8),
    );
    const fora = t.x < 0 || t.x > innerWidth || t.y < 0 || t.y > innerHeight;
    const some =
      !t.visivel ||
      fora ||
      coberto ||
      a === foco ||
      a === sol ||
      (a === lua && !pertoDaTerra);
    a.rotulo.hidden = some;
    if (!some)
      a.rotulo.style.transform = `translate(${Math.min(innerWidth - 28, Math.max(28, t.x)).toFixed(1)}px, ${y.toFixed(1)}px) translateX(-50%)`;
  }
}

/* ================= animação ================= */
let antes = performance.now();
function quadro(agora) {
  const dt = Math.min(0.05, Math.max(0, (agora - antes) / 1000));
  antes = agora;
  if (tocando) {
    const v = velocidade();
    dias += v * dt;
    diasLua += Math.min(v, 20) * dt;
    relogioGiro += dt;
  }

  // voltas em torno do Sol
  for (const p of planetas) {
    const L = longitude(p, dias);
    p.grupo.position.set(Math.cos(L) * p.dist, 0, -Math.sin(L) * p.dist);
    p.rastro.rotation.y = L;
  }
  // giro no próprio eixo
  for (const a of [sol, ...planetas])
    a.corpo.rotation.y =
      a.fase +
      (a.sentido * relogioGiro * Math.PI * 2) / segundosPorGiro(a.giro);
  nuvens.rotation.y = terra.corpo.rotation.y * 1.06;
  // Lua: mesma face sempre virada para a Terra
  const lm = longitudeLua(diasLua);
  corpoLua.position.set(
    Math.cos(lm) * LUA.orbita,
    0,
    -Math.sin(lm) * LUA.orbita,
  );
  corpoLua.rotation.y = lm + Math.PI;
  materialSol.uniforms.tempo.value = relogioGiro;
  cena.updateMatrixWorld();

  // tamanho dos astros e deslocamento da imagem acompanham a câmera
  escalar(1 - Math.exp(-dt * 3.5));
  const alvoX = foco ? -livre.x : desvioGeral.x,
    alvoY = foco ? -livre.y : desvioGeral.y;
  const passo = 1 - Math.exp(-dt * 4);
  desvio.x += (alvoX - desvio.x) * passo;
  desvio.y += (alvoY - desvio.y) * passo;
  camera.setViewOffset(
    innerWidth,
    innerHeight,
    desvio.x,
    desvio.y,
    innerWidth,
    innerHeight,
  );

  // câmera
  calculaDestino();
  if (voo) {
    voo.t = Math.min(1, voo.t + dt / 1.3);
    const k = voo.t < 0.5 ? 4 * voo.t ** 3 : 1 - (-2 * voo.t + 2) ** 3 / 2;
    controles.target.lerpVectors(voo.alvo, ALVO, k);
    camera.position.lerpVectors(voo.pos, destino, k);
    camera.lookAt(controles.target);
    if (voo.t === 1) {
      voo = null;
      controles.enabled = true;
    }
  } else {
    if (foco) {
      folga.copy(ALVO).sub(controles.target);
      camera.position.add(folga);
      controles.target.copy(ALVO);
    }
    controles.update();
  }
  apoio.position.copy(camera.position).sub(controles.target);
  firmamento.position.copy(camera.position);
  // o brilho do Sol diminui quando se olha um planeta de perto
  const longe = camera.position.length();
  brilhos[1].material.opacity = THREE.MathUtils.clamp(
    (longe - 20) / 80,
    0.25,
    1,
  );

  mostraData();
  if (foco === terra) atualizaEstacao();
  renderer.render(cena, camera);
  escreveNomes();
  requestAnimationFrame(quadro);
}

mostraVelocidade();
enquadra();
requestAnimationFrame(quadro);


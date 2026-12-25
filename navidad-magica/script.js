// ==========================================
// NAVIDAD 3D - ÁRBOL Y REGALOS INTERACTIVOS
// ==========================================

const contenedor = document.getElementById("escena");

/* =====================================================
   PERSONALIZA AQUÍ TUS 5 REGALOS ANTES DE SUBIR A GITHUB
   1) Pon tus fotos dentro de la carpeta "fotos".
   2) Cambia los nombres de archivo si los tuyos son distintos.
   3) Escribe tus dedicatorias entre comillas.
   IMPORTANTE: estos datos serán visibles para quien tenga
   el enlace. No escribas información privada.
===================================================== */
const REGALOS_COMPARTIDOS = {
  1: { foto: "regalo1.jpg", nota: "  🎅🏻❤️ Esta Navidad mi mejor regalo eres tú. Gracias por llenar mis días de amor y felicidad. Te amo muchísimo, mi niña. 🎁😘" },
  2: { foto: "regalo2.jpg", nota: "❄️💕 No necesito muchos regalos esta Navidad, porque tenerte en mi vida es el regalo más bonito que Dios me pudo dar. Te amo, mi amor. 🥰🎄" },
  3: { foto: "regalo3.jpg", nota: "🎄✨ Que esta Navidad esté llena de sonrisas, abrazos y mucho amor. Espero seguir compartiendo muchísimas navidades a tu lado. ❤️😘" },
  4: { foto: "regalo4.jpg", nota: "🥺💗 Si pudiera pedir un deseo esta Navidad, sería seguir viéndote feliz, cuidarte y hacerte sentir lo especial que eres para mí. Te adoro, princesa. 🎁🌹" },
  5: { foto: "regalo5.jpg", nota: "🌟❤️ Mi Navidad es más bonita desde que tú formas parte de mi vida. Eres mi alegría, mi persona favorita y una de las razones por las que sonrío cada día. ¡Feliz Navidad, mi amor! 🎄💋" }
};

const escena = new THREE.Scene();
escena.background = new THREE.Color("#f1eee6");

const camara = new THREE.PerspectiveCamera(
  45,
  contenedor.clientWidth / contenedor.clientHeight,
  0.1,
  100
);

camara.position.set(0, 5.2, 19);

const renderizador = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false
});

renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderizador.setSize(contenedor.clientWidth, contenedor.clientHeight);
renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
renderizador.outputEncoding = THREE.sRGBEncoding;
contenedor.appendChild(renderizador.domElement);

// Colores elegantes
const colores = {
  verde: 0x315b45,
  verdeClaro: 0x416d54,
  verdeOscuro: 0x244634,
  dorado: 0xb99a60,
  vino: 0x8d4650,
  crema: 0xf1e5cc,
  blanco: 0xfaf8f1
};

// ==========================================
// ILUMINACIÓN
// ==========================================

escena.add(new THREE.AmbientLight(0xffffff, 0.75));

const luzPrincipal = new THREE.DirectionalLight(0xffffff, 1.1);
luzPrincipal.position.set(5, 10, 8);
luzPrincipal.castShadow = true;
escena.add(luzPrincipal);

const luzSuave = new THREE.PointLight(0xe8d9b8, 0.7, 30);
luzSuave.position.set(-5, 5, -5);
escena.add(luzSuave);

// ==========================================
// GRUPO PRINCIPAL: TODO GIRA JUNTO
// ==========================================

const escenario = new THREE.Group();
escena.add(escenario);

// Materiales
function material(color, metalness = 0, roughness = 0.8) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness
  });
}

// ==========================================
// PISO CIRCULAR
// ==========================================

const piso = new THREE.Mesh(
  new THREE.CylinderGeometry(4.1, 4.1, 0.28, 96),
  material(colores.blanco)
);

piso.position.y = 0;
piso.receiveShadow = true;
piso.castShadow = true;
escenario.add(piso);

// Borde dorado del piso
const borde = new THREE.Mesh(
  new THREE.TorusGeometry(4.02, 0.045, 12, 100),
  material(colores.dorado, 0.25, 0.5)
);

borde.rotation.x = Math.PI / 2;
borde.position.y = 0.15;
escenario.add(borde);

// ==========================================
// TRONCO
// ==========================================

const tronco = new THREE.Mesh(
  new THREE.CylinderGeometry(0.28, 0.38, 1.4, 24),
  material(0x76513a)
);

tronco.position.y = 0.9;
tronco.castShadow = true;
escenario.add(tronco);

// ==========================================
// ÁRBOL VERDE POR NIVELES
// ==========================================

const niveles = [
  { radio: 2.35, alto: 1.75, y: 1.45, color: colores.verdeOscuro },
  { radio: 1.95, alto: 1.65, y: 2.55, color: colores.verde },
  { radio: 1.52, alto: 1.55, y: 3.55, color: colores.verdeClaro },
  { radio: 1.08, alto: 1.4, y: 4.5, color: colores.verde }
];

niveles.forEach(nivel => {
  const geometria = new THREE.CylinderGeometry(
    nivel.radio * 0.12,
    nivel.radio,
    nivel.alto,
    64,
    1
  );

  const arbol = new THREE.Mesh(
    geometria,
    material(nivel.color)
  );

  arbol.position.y = nivel.y;
  arbol.castShadow = true;
  arbol.receiveShadow = true;
  escenario.add(arbol);
});

// ==========================================
// ESTRELLA DE LA PUNTA
// ==========================================

const formaEstrella = new THREE.Shape();

const puntas = 5;
const radioExterior = 0.48;
const radioInterior = 0.22;

for (let i = 0; i < puntas * 2; i++) {
  const radio = i % 2 === 0 ? radioExterior : radioInterior;
  const angulo = (i / (puntas * 2)) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(angulo) * radio;
  const y = Math.sin(angulo) * radio;

  if (i === 0) {
    formaEstrella.moveTo(x, y);
  } else {
    formaEstrella.lineTo(x, y);
  }
}

formaEstrella.closePath();

const estrella = new THREE.Mesh(
  new THREE.ExtrudeGeometry(formaEstrella, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.035,
    bevelThickness: 0.035
  }),
  material(colores.dorado, 0.25, 0.45)
);

estrella.position.set(0, 5.55, 0);
estrella.castShadow = true;
escenario.add(estrella);

// ==========================================
// ESFERAS DECORATIVAS
// ==========================================

const coloresEsferas = [
  colores.dorado,
  colores.vino,
  colores.crema
];

function crearEsfera(x, y, z, color, radio = 0.105) {
  const esfera = new THREE.Mesh(
    new THREE.SphereGeometry(radio, 20, 20),
    material(color, 0.12, 0.4)
  );

  esfera.position.set(x, y, z);
  esfera.castShadow = true;
  escenario.add(esfera);
}

for (let i = 0; i < 42; i++) {
  const nivel = i % 4;
  const altura = 1.5 + Math.random() * 3.8;
  const angulo = Math.random() * Math.PI * 2;

  let radio;

  if (altura < 2.4) {
    radio = 2.1;
  } else if (altura < 3.4) {
    radio = 1.75;
  } else if (altura < 4.4) {
    radio = 1.35;
  } else {
    radio = 0.9;
  }

  const distancia = radio * (0.8 + Math.random() * 0.18);

  crearEsfera(
    Math.cos(angulo) * distancia,
    altura,
    Math.sin(angulo) * distancia,
    coloresEsferas[i % coloresEsferas.length],
    nivel === 0 ? 0.12 : 0.09
  );
}

// ==========================================
// REGALOS
// ==========================================

const regalos = [];
const objetosSeleccionables = [];

const coloresRegalos = [
  { caja: 0x8d4650, cinta: 0xd8bd83 },
  { caja: 0xe9dfca, cinta: 0x315b45 },
  { caja: 0x496b57, cinta: 0xe0c58c },
  { caja: 0xb99a60, cinta: 0xf8f1df },
  { caja: 0x9b6260, cinta: 0xf1dfc2 }
];

function crearRegalo(numero, x, z, tamano, paleta) {
  const grupo = new THREE.Group();
  grupo.position.set(x, 0.3 + tamano / 2, z);
  escenario.add(grupo);

  const cajaMaterial = material(paleta.caja);
  const cintaMaterial = material(paleta.cinta, 0.1, 0.5);

  const caja = new THREE.Mesh(
    new THREE.BoxGeometry(tamano, tamano, tamano),
    cajaMaterial
  );

  caja.castShadow = true;
  caja.receiveShadow = true;
  grupo.add(caja);

  // Cinta vertical
  const cintaVertical = new THREE.Mesh(
    new THREE.BoxGeometry(tamano * 0.16, tamano * 1.02, tamano * 1.02),
    cintaMaterial
  );

  grupo.add(cintaVertical);

  // Cinta horizontal
  const cintaHorizontal = new THREE.Mesh(
    new THREE.BoxGeometry(tamano * 1.02, tamano * 0.16, tamano * 1.02),
    cintaMaterial
  );

  grupo.add(cintaHorizontal);

  // Tapa con bisagra animada
  const bisagra = new THREE.Group();
  bisagra.position.set(0, tamano / 2, -tamano / 2);
  grupo.add(bisagra);

  const tapa = new THREE.Mesh(
    new THREE.BoxGeometry(tamano * 1.08, tamano * 0.16, tamano * 1.08),
    cajaMaterial
  );

  tapa.position.set(0, tamano * 0.08, tamano / 2);
  tapa.castShadow = true;
  bisagra.add(tapa);

  const cintaTapa = new THREE.Mesh(
    new THREE.BoxGeometry(tamano * 0.17, tamano * 0.18, tamano * 1.08),
    cintaMaterial
  );

  cintaTapa.position.set(0, tamano * 0.08, tamano / 2);
  bisagra.add(cintaTapa);

  // Moño sencillo
  const moño1 = new THREE.Mesh(
    new THREE.TorusGeometry(tamano * 0.13, tamano * 0.035, 8, 16),
    cintaMaterial
  );

  moño1.position.set(-tamano * 0.12, tamano * 0.2, 0);
  moño1.rotation.y = Math.PI / 2;
  bisagra.add(moño1);

  const moño2 = moño1.clone();
  moño2.position.x = tamano * 0.12;
  bisagra.add(moño2);

  caja.userData.regalo = numero;
  objetosSeleccionables.push(caja);

  regalos.push({
    numero,
    grupo,
    bisagra,
    abierto: false,
    angulo: 0
  });
}

// Colocamos los regalos alrededor del árbol
crearRegalo(1, -2.7, 1.8, 0.85, coloresRegalos[0]);
crearRegalo(2,  2.7, 1.7, 0.90, coloresRegalos[1]);
crearRegalo(3, -1.7, 2.9, 0.70, coloresRegalos[2]);
crearRegalo(4,  1.6, 3.0, 0.75, coloresRegalos[3]);
crearRegalo(5,  0.0, 3.35, 0.65, coloresRegalos[4]);

// ==========================================
// INTERACCIÓN: GIRAR CON MOUSE O DEDO
// ==========================================

let presionado = false;
let inicioX = 0;
let inicioY = 0;
let ultimaX = 0;
let seMovio = false;
let velocidadGiro = 0;
let punteroActivo = null;

const raycaster = new THREE.Raycaster();
const posicionPuntero = new THREE.Vector2();

contenedor.addEventListener("pointerdown", (evento) => {
  presionado = true;
  seMovio = false;
  punteroActivo = evento.pointerId;

  inicioX = evento.clientX;
  inicioY = evento.clientY;
  ultimaX = evento.clientX;

  contenedor.setPointerCapture(evento.pointerId);
});

contenedor.addEventListener("pointermove", (evento) => {
  if (!presionado || evento.pointerId !== punteroActivo) return;

  const diferencia = evento.clientX - ultimaX;

  if (Math.abs(evento.clientX - inicioX) > 6 ||
      Math.abs(evento.clientY - inicioY) > 6) {
    seMovio = true;
  }

  if (seMovio) {
    escenario.rotation.y += diferencia * 0.008;
    velocidadGiro = diferencia * 0.003;
  }

  ultimaX = evento.clientX;
});

contenedor.addEventListener("pointerup", (evento) => {
  if (!presionado || evento.pointerId !== punteroActivo) return;

  presionado = false;
  punteroActivo = null;

  if (!seMovio) {
    seleccionarRegalo(evento);
  }
});

contenedor.addEventListener("pointercancel", () => {
  presionado = false;
  punteroActivo = null;
});

// Zoom con rueda del mouse
contenedor.addEventListener("wheel", (evento) => {
  evento.preventDefault();

  camara.position.z += evento.deltaY * 0.008;
  camara.position.z = THREE.MathUtils.clamp(
    camara.position.z,
    8,
    17
  );
}, { passive: false });

// ==========================================
// SELECCIONAR REGALO
// ==========================================

function seleccionarRegalo(evento) {
  const rect = renderizador.domElement.getBoundingClientRect();

  posicionPuntero.x =
    ((evento.clientX - rect.left) / rect.width) * 2 - 1;

  posicionPuntero.y =
    -((evento.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(posicionPuntero, camara);

  const impactos = raycaster.intersectObjects(
    objetosSeleccionables,
    false
  );

  if (impactos.length > 0) {
    const numero = impactos[0].object.userData.regalo;
    abrirRegalo(numero);
  }
}

// ==========================================
// MODAL: MOSTRAR FOTOS Y DEDICATORIAS COMPARTIDAS
// ==========================================

const modal = document.getElementById("modal");
const titulo = document.getElementById("titulo");
const nota = document.getElementById("nota");
const vistaFoto = document.getElementById("vistaFoto");
const textoFoto = document.getElementById("textoFoto");

function abrirRegalo(numero) {
  titulo.textContent = "Mi regalo número " + numero;
  const contenido = REGALOS_COMPARTIDOS[numero] || {};

  // Mostrar la dedicatoria configurada arriba en REGALOS_COMPARTIDOS.
  nota.textContent = contenido.nota || "Una sorpresa hecha con mucho cariño ❤️";

  // Las fotos se cargan desde la carpeta fotos del repositorio de GitHub.
  if (contenido.foto) {
    vistaFoto.onload = () => {
      vistaFoto.classList.add("activa");
      textoFoto.classList.add("oculto");
    };
    vistaFoto.onerror = () => {
      limpiarFoto();
      textoFoto.textContent = "No se encontró la foto. Revisa el nombre y la carpeta en script.js.";
    };
    vistaFoto.src = contenido.foto;
  } else {
    limpiarFoto();
  }

  modal.classList.add("visible");

  // Abrir la tapa del regalo
  const regalo = regalos.find(r => r.numero === numero);
  if (regalo) regalo.abierto = true;
}

function limpiarFoto() {
  vistaFoto.removeAttribute("src");
  vistaFoto.classList.remove("activa");
  textoFoto.classList.remove("oculto");
  textoFoto.textContent = "Aquí aparecerá tu fotografía";
}

// Cerrar ventana
function cerrarModal() {
  modal.classList.remove("visible");
}

document.getElementById("cerrar").addEventListener("click", cerrarModal);

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) cerrarModal();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarModal();
});

// ==========================================
// VISTA INICIAL
// ==========================================

document.getElementById("reiniciarVista").addEventListener("click", () => {
  escenario.rotation.y = 0;
  camara.position.set(0, 5.2,19);
});

// ==========================================
// ANIMACIÓN
// ==========================================

function animar() {
  requestAnimationFrame(animar);

  // Inercia suave al girar
  if (!presionado && Math.abs(velocidadGiro) > 0.0001) {
    escenario.rotation.y += velocidadGiro;
    velocidadGiro *= 0.94;
  }

  // Animar tapas de regalos abiertos
  regalos.forEach(regalo => {
    const objetivo = regalo.abierto ? -1.1 : 0;

    regalo.angulo += (objetivo - regalo.angulo) * 0.12;
    regalo.bisagra.rotation.x = regalo.angulo;
  });

  renderizador.render(escena, camara);
}

animar();

// ==========================================
// ADAPTAR A CELULARES Y COMPUTADORAS
// ==========================================

window.addEventListener("resize", () => {
  const ancho = contenedor.clientWidth;
  const alto = contenedor.clientHeight;

  camara.aspect = ancho / alto;
  camara.updateProjectionMatrix();

  renderizador.setSize(ancho, alto);
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
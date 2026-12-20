const $ = (s) => document.querySelector(s),
  paths = {
    play: "M3 4h18v14H3z M8 22h8M12 18v4M10 8l5 3-5 3z",
    book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
    chart: "M4 20V12M11 20V4M18 20V8",
    shuffle:
      "M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3l3-3M15 8l3-2h3m-3-3 3 3-3 3",
    cap: "M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7",
    file: "M5 2h10l4 4v16H5zM9 11h6M9 16h6",
    users:
      "M3 20v-2a6 5 0 0112 0v2M9 10a4 4 0 100-8 4 4 0 000 8M16 3q6 4 0 7M18 14q4 1 3 6",
    cal: "M3 5h18v16H3zM7 3v5M17 3v5M3 10h18",
    clock: "M12 3a9 9 0 100 18 9 9 0 000-18M12 7v6l4 2",
    percent:
      "M4 20 20 4M7 4a3 3 0 100 6 3 3 0 000-6M17 14a3 3 0 100 6 3 3 0 000-6",
    coin: "M12 2a10 10 0 100 20 10 10 0 000-20M15 8h-5q-4 3 2 4t2 4H9M12 6v12",
    layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    trash: "M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7M14 10v7",
    hint: "M9 21h6M9 17c0-4-4-4-4-9a7 7 0 0114 0c0 5-4 5-4 9z",
    next: "M3 12h17m-6-6 6 6-6 6",
    plus: "M5 12h14M12 5v14",
  };
const icon = (k) =>
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
function art() {
  let windows = (x, y, n, m) =>
    Array.from(
      { length: n * m },
      (_, i) =>
        '<rect x="' +
        (x + (i % n) * 14) +
        '" y="' +
        (y + Math.floor(i / n) * 19) +
        '" width="9" height="13" rx="1" fill="url(#w)" stroke="#fff"/>',
    ).join("");
  return `<svg viewBox="0 0 230 160"><defs><linearGradient id="w" x2="1" y2="1"><stop stop-color="#7360ce"/><stop offset="1" stop-color="#b4caff"/></linearGradient><g id="tree"><path d="M0 0v-26" stroke="#5449a3" stroke-width="3"/><ellipse cy="-28" rx="10" ry="21" fill="url(#w)"/><path d="M0 -4v-24l-5-6m5 15 5-6" fill="none" stroke="#6952bf"/></g></defs>
<circle cx="128" cy="102" r="86" fill="#cec5ff"/><path fill="#fff" opacity=".8" d="M6 52q2-9 13-8 9-20 24 0 11 0 12 8M170 34q2-7 9-6 9-18 22 0 9 0 12 6"/>
<path fill="#b9aff4" d="M0 150v-45h17V81h25v40h135V64h24v28h19v29h10v39H0"/>
<path fill="#fff" d="M34 145V77h146v68"/><path fill="#a399ea" d="M180 77l17 8v60h-17M144 36l15 9v99h-15"/>${windows(40, 84, 3, 3)}${windows(149, 84, 2, 3)}
<path fill="#fdfcff" d="M84 144V36h60v108"/><path fill="#8771db" d="M81 36h64l15 8v5l-15-8H81z"/>${windows(89, 77, 4, 2)}
<text x="114" y="69" text-anchor="middle" font-size="28" font-weight="bold" fill="#7150e7">${["✚", "★", "◆", "✦", "●", "▤"][s.id]}</text><path fill="#6654b3" d="M96 145v-26h36v26"/><path fill="#afc4ff" d="M100 145v-22h13v22m2 0v-22h13v22"/><path fill="#7154ce" d="M88 114h52v7H88z"/><path fill="#ada0ef" d="M0 145h230v15H0"/><path fill="#edeaff" d="M95 145h38l15 15H80"/><use href="#tree" x="23" y="148"/><use href="#tree" x="54" y="151"/><use href="#tree" x="199" y="149"/><use href="#tree" x="177" y="153"/></svg>`;
}
const data = [
  [
    "Clínica SaludPlus",
    "pacientes",
    "consultar la disponibilidad de médicos|reservar citas|cancelar citas|consultar su historial clínico|descargar recetas",
    "Médicos|medic,doctor,dispon,especial;Citas|cit,reserv,turn,agend;Historial clínico|hist,recet,clinic,exped",
  ],
  [
    "Academia Horizonte",
    "estudiantes",
    "explorar cursos|matricularse en cursos|anular su matrícula|consultar sus notas|descargar certificados",
    "Cursos|curs,catalog,ofert;Matrículas|matric,inscri;Rendimiento|nota,certif,rendim,calif",
  ],
  [
    "Hotel Brisa",
    "huéspedes",
    "buscar habitaciones disponibles|reservar habitaciones|modificar sus reservas|solicitar desayuno|contratar traslados",
    "Habitaciones|habit,dispon,aloj;Reservas|reserv,estanc;Servicios|servic,desay,traslad,extra",
  ],
  [
    "Cine Aurora",
    "espectadores",
    "consultar la cartelera|seleccionar asientos|comprar entradas|pedir bebidas|elegir combos",
    "Cartelera|cartel,pelic,funcion;Entradas|entrad,asient,boleto,ticket;Dulcería|dulc,combo,bebid,conf,comid",
  ],
  [
    "Gimnasio Vital",
    "socios",
    "consultar horarios|reservar clases|cancelar sus clases|registrar su peso|consultar su progreso",
    "Horarios|horar,calend;Clases|clas,reserv,sesion;Seguimiento|pes,progres,seguim",
  ],
  [
    "Librería Prisma",
    "lectores",
    "buscar libros por autor|agregar libros al carrito|quitar productos del carrito|consultar el estado de envíos|cambiar la dirección de entrega",
    "Catálogo|catalog,libr,busc,autor;Carrito|carri,cesta;Envíos|envi,entreg,direc,pedid",
  ],
];
const extras = [
  [
    "Cuentas|cuent,autent,acces,usuari,registr,sesion,perfil",
    "registrarse e iniciar sesión",
  ],
  [
    "Pagos|pag,cobr,fact,comprob,transac",
    "realizar pagos y descargar comprobantes",
  ],
  [
    "Administración|admin,report,inform,estad",
    "Los administradores necesitan generar reportes mensuales.",
  ],
  [
    "Soporte|soport,ayud,reclam,incid,atenc",
    "enviar reclamos y consultar su estado",
  ],
];
const pick = (a) => a[Math.floor(Math.random() * a.length)],
  empty = () => ({ name: "", desc: "", hu: [] });
function fresh(id, num, mode = 0) {
  let [name, role, req, groups] = data[id],
    a = req.split("|"),
    x = num === 1 ? [0, 1, 2] : [pick([0, 3]), pick([1, 2])];
  let order = [
    ...x.filter((i) => i === 0).map((i) => extras[i][1]),
    ...a.slice(0, 3),
    ...(num === 1 ? [] : a.slice(3)),
    ...x.filter((i) => i !== 0 && i !== 2).map((i) => extras[i][1]),
  ];
  return {
    id,
    num,
    mode,
    name,
    role,
    start: Date.now(),
    step: 0,
    eps: [empty()],
    params:
      num === 1
        ? [7, 2, 5, 80, 2, 800]
        : [
            pick([4, 5, 6, 7, 8]),
            pick([1, 2, 3]),
            5,
            pick([70, 75, 80, 90]),
            pick([1, 2]),
            pick([600, 750, 800, 900]),
          ],
    groups: [
      ...groups.split(";").slice(0, num === 1 ? 2 : 3),
      ...x.map((i) => extras[i][0]),
    ],
    story:
      name +
      " necesita una plataforma web para que los " +
      role +
      " puedan " +
      order.slice(0, -1).join(", ") +
      ", además de " +
      order.at(-1) +
      ". " +
      (x.includes(2) ? extras[2][1] : ""),
    answers: [],
  };
}
let s = JSON.parse(localStorage.agilCase || "null") || fresh(0, 1),
  historyList = JSON.parse(localStorage.agilHistory || "[]"),
  page = 0,
  feedback = false;
const save = () => (localStorage.agilCase = JSON.stringify(s)),
  esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;"),
  btn = (label, action, cls = "") =>
    `<button class="${cls}" onclick="${action}">${label}</button>`;
const steps = ["Épicas", "Historias", "Cálculos", "Resultados"],
  labels = [
    "Equipo",
    "Duración del sprint",
    "Días laborables",
    "Disponibilidad",
    "Equivalencia de 1 pt",
    "Costo por persona",
  ];
function scenario() {
  let [n, w, d, f, r, c] = s.params;
  return `<aside class="card"><div class="hero">${art()}<div class="tag">CASO #${String(s.num).padStart(2, "0")}</div><h2>${s.name}</h2></div><div class="pad"><h3 class="row">${icon("file")} Enunciado</h3><p>${s.story}</p><div class="line"></div><h3 class="row">${icon("chart")} Datos del proyecto</h3><br><div class="grid">${[n + " personas", w + (w === 1 ? " semana" : " semanas"), d + " días/semana", f + " %", r + (r === 1 ? " día-persona" : " días-persona"), "S/ " + c + " / semana"].map((v, i) => `<div class="row stat"><div class="tile">${icon(["users", "cal", "clock", "percent", "layers", "coin"][i])}</div><div><small>${labels[i]}</small><b>${v}</b></div></div>`).join("")}</div></div></aside>`;
}
const all = () => s.eps.flatMap((e) => e.hu),
  two = (i) => String(i + 1).padStart(2, "0");
function field(o, k, title, ph, rows = 0, opts) {
  let id = fields.push([o, k]) - 1,
    a = 'data-id="' + id + '"',
    v = esc(o[k]);
  return (
    "<label>" +
    title +
    (opts
      ? "<select " +
        a +
        ">" +
        opts
          .map(
            (x) =>
              "<option " + (v == x ? "selected" : "") + ">" + x + "</option>",
          )
          .join("") +
        "</select>"
      : rows
        ? "<textarea " +
          a +
          ' rows="' +
          rows +
          '" placeholder="' +
          ph +
          '">' +
          v +
          "</textarea>"
        : "<input " + a + ' placeholder="' + ph + '" value="' + v + '">') +
    "</label>"
  );
}
let fields = [];
document.oninput = (e) => {
  let pair = fields[e.target.dataset.id];
  if (pair) {
    let [obj, k] = pair;
    obj[k] = e.target.value;
    save();
    if (feedback) {
      feedback = false;
      $("#check").innerHTML = "";
    }
  }
};
function update() {
  feedback = false;
  draw();
}
function removeItem(i, j) {
  let list = j == null ? s.eps : s.eps[i].hu;
  if (confirm("¿Eliminar este elemento y su contenido?")) {
    list.splice(j ?? i, 1);
    update();
  }
}
const del = (i, j) =>
  btn(
    icon("trash") + "<span hidden>Eliminar</span>",
    "removeItem(" + i + "," + j + ")",
    "bare end",
  );
function epics() {
  return (
    s.eps
      .map(
        (e, i) =>
          `<div class="box"><div class="row"><h4>EP-${two(i)}</h4>${s.eps.length > 1 ? del(i) : ""}</div>${field(e, "name", "Nombre de la épica", "Ej. Gestión de usuarios")}${field(e, "desc", "Descripción", "Describe el objetivo principal de esta épica…", 3)}</div>`,
      )
      .join("") +
    btn(
      icon("plus") + "Añadir épica",
      's.eps.push(empty());update();document.querySelectorAll("input")[s.eps.length-1].focus()',
      "dash",
    )
  );
}
function stories() {
  return s.eps
    .map(
      (e, i) =>
        `<div class="line"></div><h3>EP-${two(i)} · ${esc(e.name)}</h3>${e.hu.map((h, j) => `<div class="box"><div class="row"><h4>HISTORIA ${j + 1}</h4>${del(i, j)}</div><div class="grid">${field(h, "code", "Código", "HU-01")}${field(h, "title", "Título", "Acción del usuario")}</div>${field(h, "desc", "Descripción", "Como … quiero … para …", 3)}<div class="grid">${field(h, "priority", "Prioridad", "", 0, ["Alta", "Media", "Baja"])}${field(h, "level", "Complejidad", "", 0, ["Baja", "Media", "Alta"])}</div>${field(h, "pts", "Puntos de historia", "", 0, [1, 2, 3, 5, 8, 13, 21])}${field(h, "criteria", "Criterios de aceptación", "Dado que … cuando … entonces …", 3)}</div>`).join("")}<br>${btn(icon("plus") + "Añadir HU a EP-" + two(i), "addHU(" + i + ")", "dash")}`,
    )
    .join("");
}
function addHU(i) {
  let n = 0;
  while (all().some((h) => h.code === "HU-" + two(n))) n++;
  s.eps[i].hu.push({
    code: "HU-" + two(n),
    priority: "Media",
    level: "Baja",
    pts: 1,
  });
  update();
  document
    .querySelectorAll(".box input")
    [all().indexOf(s.eps[i].hu.at(-1)) * 2 + 1].focus();
}
const names = [
  "Total de puntos",
  "Capacidad (días-persona)",
  "Velocidad teórica (pt/sprint)",
  "Velocidad ajustada (pt/sprint)",
  "Número de sprints",
  "Duración (semanas)",
  "Costo total (S/)",
];
function calc() {
  let [n, w, d, f, r, c] = s.params,
    p = all().reduce((a, h) => a + Number(h.pts), 0),
    cap = n * w * d,
    v = cap / r,
    z = (v * f) / 100,
    t = Math.ceil(p / z),
    l = t * w;
  return [
    [p, cap, v, z, t, l, l * n * c],
    [
      all()
        .map((h) => h.pts)
        .join(" + "),
      [w, d, n].join(" × "),
      cap + " ÷ " + r,
      v + " × " + f + " %",
      p + " ÷ " + z + " (redondea hacia arriba)",
      t + " × " + w,
      l + " × " + n + " × " + c,
    ],
  ];
}
function math() {
  return (
    '<div class="note">' +
    all()
      .map((h) => esc(h.code) + " · " + h.pts + " pt")
      .join(" &nbsp; | &nbsp; ") +
    "</div>" +
    names
      .map((x, i) => field(s.answers, i, i + 1 + ". " + x, "Escribe un número"))
      .join("")
  );
}
const norm = (x) =>
  (x || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
function grade() {
  let tests = [[], [], [], []],
    add = (i, b, t) => tests[i].push([!!b, t]);
  for (let g of s.groups) {
    let [name, keys] = g.split("|"),
      match = (x) => keys.split(",").some((k) => norm(x).includes(k));
    add(
      0,
      s.eps.some(
        (e) =>
          match([e.name, e.desc].join(" ")) && e.name?.trim() && e.desc?.trim(),
      ),
      "Épica con nombre y objetivo sobre " + name,
    );
  }
  coverage(add);
  s.eps.forEach((e, i) => {
    add(1, e.hu.length, "EP-" + two(i) + " con historias");
    e.hu.forEach((h) => {
      let a = esc(h.code) + " · ",
        d = norm(h.desc),
        c = norm(h.criteria);
      add(
        1,
        h.code.trim() &&
          all().filter((x) => x.code === h.code).length === 1 &&
          h.title?.trim(),
        a + "Código único y título",
      );
      add(
        1,
        /como .+?quiero .+?para .+/s.test(d),
        a + "Rol, necesidad y beneficio (Como… quiero… para…)",
      );
      add(
        2,
        /dad[oa].+cuando.+entonces .+/s.test(c),
        a + "Condición, acción y resultado (Dado… cuando… entonces…)",
      );
    });
  });
  let [values, form] = calc();
  values.forEach((v, i) => {
    let raw = (s.answers[i] || "").trim().replace(",", ".");
    add(
      3,
      raw && Math.abs(Number(raw) - v) < 0.00001,
      names[i] +
        " · " +
        form[i] +
        " = <b>" +
        v +
        "</b> · Tu respuesta " +
        esc(raw || "—"),
    );
  });
  let points = tests.map(
    (t, i) =>
      (t.filter((x) => x[0]).length * [4, 6, 3, 7][i]) / (t.length || 1),
  );
  return {
    mathPoints: points[3],
    score: +points.reduce((a, b) => a + b).toFixed(1),
    html: tests.map(
      (t, i) =>
        '<div class="note"><b>' +
        ["Épicas", "Historias", "Criterios", "Cálculos"][i] +
        " · " +
        Number(points[i].toFixed(1)) +
        " / " +
        [4, 6, 3, 7][i] +
        "</b>" +
        t
          .map(
            ([ok, msg]) =>
              '<p class="' +
              (ok ? "good" : "bad") +
              '">' +
              (ok ? "✓ " : "✗ ") +
              msg +
              "</p>",
          )
          .join("") +
        "</div>",
    ),
  };
}
const disclaimer =
  '<p class="muted">La revisión del texto es orientativa. Busca palabras clave y formatos, y puede omitir sinónimos o aceptar respuestas incompletas. Prioridad, complejidad y puntos son decisiones tuyas.</p>';
function result() {
  let ai = aiGrade(),
    g = ai || grade();
  return (
    '<div class="score">' +
    g.score +
    " / 20</div>" +
    (ai
      ? "<p>Evaluación con IA y cálculos verificados localmente.</p>"
      : "<p>Nota local provisional. Pulsa Revisar con IA para actualizarla.</p>" +
        disclaimer +
        aiButton()) +
    g.html.join("") +
    btn("Generar otro caso", "ask()", "primary")
  );
}
function go(i) {
  if (i >= 1 && s.eps.some((e) => !e.name?.trim()))
    return alert("Pon nombre a cada épica o elimina las filas vacías.");
  if (i >= 2 && !all().length)
    return alert("Añade al menos una historia para calcular los puntos.");
  if (i === 3 && s.step !== 3) {
    if (s.mode === 2 && !confirm("¿Entregar el examen y ver las soluciones?"))
      return;
    historyList = historyList.filter((x) => x.start !== s.start);
    historyList.unshift({
      start: s.start,
      name: s.name,
      score: (aiGrade() || grade()).score,
    });
    localStorage.agilHistory = JSON.stringify(historyList);
    s.done = Date.now();
  }
  s.step = i;
  update();
  $(".steps").scrollIntoView({ block: "nearest" });
}
function ask() {
  let d = $("dialog");
  d.innerHTML =
    '<h2>Nuevo caso</h2><p>Se reemplazará el ejercicio actual. Las notas guardadas se conservarán.</p><div class="row footer">' +
    btn("Cancelar", 'this.closest("dialog").close()') +
    btn("Generar caso", "generate()", "primary") +
    "</div>";
  d.showModal();
}
function generate() {
  s = fresh((s.id + pick([1, 2, 3, 4, 5])) % 6, s.num + 1, s.mode);
  $("dialog").close();
  update();
  scrollTo(0, 0);
}
const hints = [
  "Agrupa acciones relacionadas bajo un objetivo común. Por ejemplo, iniciar sesión y registrarse pertenecen a la misma épica.",
  "Divide cada épica en acciones concretas. Escribe una HU por acción y un resultado que puedas comprobar.",
  "Suma los puntos. Multiplica semanas × días × personas. Divide por días-persona por punto y aplica la disponibilidad. Divide el total por esa velocidad y redondea hacia arriba. Multiplica los sprints por su duración y las semanas por el equipo y el costo semanal.",
];
function draw() {
  fields = [];
  save();
  $("nav").innerHTML = ["Simulador", "Guía de estudio", "Mi progreso"]
    .map((x, i) =>
      btn(
        icon(["play", "book", "chart"][i]) + x,
        "page=" + i + ";draw()",
        page === i ? "active" : "",
      ),
    )
    .join("");
  if (page) {
    $("main").innerHTML =
      '<div class="heading"><h1>' +
      ["", "Guía de estudio", "Mi progreso"][page] +
      '</h1></div><div class="card pad">' +
      (page === 2
        ? historyList
            .map(
              (x) =>
                "<p>" +
                new Date(x.start).toLocaleDateString("es-PE") +
                " · " +
                x.name +
                " <b>" +
                x.score +
                "/20</b></p>",
            )
            .join("") || "Termina un caso para ver tu primera nota."
        : guide()) +
      "</div>";
    return;
  }
  let i = s.step;
  $("main").innerHTML =
    `<div class="row heading"><div><h1>Simulador de casos</h1><p>Practica Agile Development con casos de negocio simulados.</p></div><div class="mode row end">${icon("cap")}<select aria-label="Modo" onchange="s.mode=this.selectedIndex;update()">${["Aprendizaje", "Práctica", "Examen"].map((x, j) => "<option " + (s.mode === j ? "selected" : "") + ">Modo " + x + "</option>").join("")}</select></div>${btn(icon("shuffle") + "Nuevo caso", "ask()", "primary")}</div><div class="layout">${scenario()}<section class="card"><div class="steps">${steps.map((x, j) => btn("<span>" + (j < i ? "✓" : j + 1) + "</span>" + x, "go(" + j + ")", i === j ? "active" : "")).join("<i></i>")}</div><div class="pad"><div class="row"><h2>${["Identifica las épicas", "Escribe las historias de usuario", "Planifica el proyecto", "Resultados"][i]}</h2>${s.mode === 2 ? '<b class="end" id="timer"></b>' : ""}</div><p>${["Lee el caso y agrupa las funcionalidades en grandes objetivos.", "Añade historias a cada épica y estima su esfuerzo.", "Usa tus estimaciones y los datos del proyecto. Escribe los números sin separador de miles.", "Nota orientativa del caso"][i]}</p>${[epics, stories, math, result][i]()}<div id="check"></div><div class="row footer">${i ? btn("Atrás", "go(" + (i - 1) + ")") : ""}${i < 3 && !s.mode ? btn(icon("hint") + " Pista", "hint()", "bare purple") + btn(i === 2 ? "Revisar" : "Revisión local", "review()", "bare purple") + (i < 2 ? aiButton() : "") : ""}${i < 3 ? btn((i === 2 ? "Calificar" : "Continuar") + icon("next"), "go(" + (i + 1) + ")", "primary end") : ""}</div></div></section></div>`;
  tick();
}
function hint() {
  feedback = true;
  $("#check").innerHTML = '<div class="note">' + hints[s.step] + "</div>";
}
function review() {
  feedback = true;
  let a = grade().html;
  $("#check").innerHTML = [a[0] + disclaimer, a[1] + a[2] + disclaimer, a[3]][
    s.step
  ];
}
function tick() {
  if ($("#timer")) {
    let t = Math.floor(((s.step === 3 ? s.done : Date.now()) - s.start) / 1000);
    $("#timer").textContent =
      Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  }
}
function guide() {
  return (
    [
      "Épicas",
      "Historias de usuario",
      "Estimación y planificación",
      "Backlog",
      "INVEST",
    ]
      .map(
        (x, i) =>
          "<details><summary>" +
          x +
          "</summary><p>" +
          [
            hints[0],
            hints[1] +
              " Como lector quiero guardar libros para leerlos más tarde. Dado que abrí un libro, cuando pulso Guardar, entonces aparece en mi lista.",
            hints[2] +
              " En tu ejercicio, 53 puntos, 7 personas, 2 semanas, 5 días, 2 días-persona por punto y 80 % dan 28 puntos por sprint, 2 sprints y S/ 22 400 a S/ 800 por persona y semana. La conversión a días es un supuesto didáctico. Los puntos suelen expresar esfuerzo relativo.",
            "El Product Backlog ordena el trabajo del producto. El Sprint Backlog reúne el objetivo del sprint, los elementos seleccionados y el plan para entregarlos.",
            "Comprueba que cada historia sea independiente, negociable, valiosa, estimable, pequeña y comprobable.",
          ][i] +
          "</p></details>",
      )
      .join("") + disclaimer
  );
}

const actionKeys = [
  [
    "dispon,horar,busc,consult",
    "reserv,agend,program,solicit",
    "cancel,anul",
    "hist,exped",
    "recet",
  ],
  [
    "explor,busc,consult,ver",
    "matric,inscri",
    "anul,cancel,retir",
    "nota,calif",
    "certif",
  ],
  [
    "busc,consult,dispon",
    "reserv,apart",
    "modific,cambi,edit",
    "desay",
    "traslad,transport",
  ],
  ["cartel,consult,ver", "asient,butac", "compr,adquir", "bebid", "combo"],
  ["horar,consult", "reserv,agend", "cancel,anul", "peso", "progres,evoluc"],
  [
    "autor,busc",
    "agreg,anad,inclu",
    "quit,elimin,retir",
    "estado,rastre,seguim",
    "direccion,domicil",
  ],
];
function coverage(add) {
  const tasks = data[s.id][2]
    .split("|")
    .slice(0, s.num === 1 ? 3 : 5)
    .map((t, i) => [
      t,
      actionKeys[s.id][i],
      s.groups[i === 0 ? 0 : i < 3 ? 1 : 2].split("|")[1],
    ]);
  const more = [
    [
      ["registrarse", "regist,crear cuenta,alta"],
      ["iniciar sesión", "sesion,ingres,autent,login,acced"],
    ],
    [
      ["realizar pagos", "pag,abon"],
      ["descargar comprobantes", "comprob,recib,factur"],
    ],
    [["generar reportes mensuales", "report,inform"]],
    [
      ["enviar reclamos", "enviar,registrar reclamo,presentar"],
      ["consultar el estado de reclamos", "estado,seguim"],
    ],
  ];
  extras.forEach(([g], i) => {
    if (s.groups.includes(g)) tasks.push(...more[i]);
  });
  for (let [title, verbs, objects] of tasks) {
    let found = all().some((h) => {
      let txt = norm([h.title, h.desc].join(" ")),
        has = (k) => k.split(",").some((w) => txt.includes(w));
      return has(verbs) && (!objects || has(objects));
    });
    add(1, found, "HU sobre " + title);
  }
}

function payload(onlyEpics) {
  return JSON.stringify({
    story: s.story,
    onlyEpics,
    eps: onlyEpics ? s.eps.map((e) => ({ name: e.name, desc: e.desc })) : s.eps,
  });
}
function reportHTML(report) {
  return ["Épicas", "Historias", "Criterios"].map((label, i) => {
    const block = report[["epicas", "historias", "criterios"][i]];
    if (!block) return "";
    return (
      '<div class="note" style="overflow-wrap:anywhere"><b>' +
      label +
      " · " +
      block.points +
      " / " +
      [4, 6, 3][i] +
      "</b><p>" +
      esc(block.summary) +
      "</p>" +
      block.items
        .map(
          (x) =>
            "<p><b>" +
            esc(x.id) +
            "</b> · " +
            esc(x.feedback) +
            "</p>" +
            (x.example
              ? '<p class="good"><b>Propuesta</b> ' + esc(x.example) + "</p>"
              : ""),
        )
        .join("") +
      "</div>"
    );
  });
}
function aiGrade() {
  if (s.ai?.key !== payload(false)) return null;
  const r = s.ai.report,
    local = grade();
  return {
    score: +(
      r.epicas.points +
      r.historias.points +
      r.criterios.points +
      local.mathPoints
    ).toFixed(1),
    html: [...reportHTML(r), local.html[3]],
  };
}
let password = "",
  busy = false;
function aiButton() {
  return (
    btn("✦ Revisar con IA", "askAI()", "purple") +
    "<small>Envía el caso y tus respuestas de texto a Groq.</small>"
  );
}
function askAI() {
  if (busy) return;
  if (location.protocol === "file:")
    return alert(
      "La IA funciona en la versión desplegada en Netlify. Aquí puedes usar la revisión local.",
    );
  if (password) return runAI();
  const d = $("dialog");
  d.innerHTML =
    '<form><h2>Revisión con IA</h2><p>Se enviarán el enunciado y tus textos a Groq. Utiliza el plan Free de Groq para evitar cargos.</p><label>Contraseña de práctica<input required type="password" placeholder="AGILELAB_PASSWORD"></label><p class="muted">Usa tu contraseña de práctica. Nunca introduzcas la clave de Groq aquí.</p><div class="footer row"><button type="button" onclick="this.closest(&quot;dialog&quot;).close()">Cancelar</button><button class="primary">Revisar</button></div></form>';
  d.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    password = d.querySelector("input").value;
    d.close();
    d.innerHTML = "";
    runAI();
  };
  d.showModal();
}
async function runAI() {
  const step = s.step,
    id = s.start,
    key = payload(step === 0),
    target = $("#check");
  const current = () =>
    target.isConnected &&
    s.start === id &&
    s.step === step &&
    payload(step === 0) === key;
  busy = true;
  feedback = true;
  target.innerHTML =
    '<p role="status">Revisando el significado y la cobertura del caso…</p>';
  try {
    const response = await fetch("/.netlify/functions/revisar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + password,
      },
      body: key,
      signal: AbortSignal.timeout(60000),
    });
    const report = await response.json();
    if (response.status === 401) password = "";
    if (!current()) return;
    if (!response.ok) {
      target.innerHTML = '<p class="bad">' + esc(report.error) + "</p>";
      return;
    }
    const html = reportHTML(report).join("");
    if (step !== 0) {
      s.ai = { key, report };
      save();
    }
    if (step === 3) {
      const entry = historyList.find((x) => x.start === id);
      if (entry) {
        entry.score = aiGrade().score;
        localStorage.agilHistory = JSON.stringify(historyList);
      }
      draw();
    } else target.innerHTML = '<p class="purple">Evaluación de IA</p>' + html;
  } catch {
    if (current())
      target.innerHTML =
        '<p class="bad">No se pudo contactar con la IA. Comprueba el despliegue de Netlify o usa la revisión local.</p>';
  } finally {
    busy = false;
  }
}

draw();
setInterval(tick, 1000);

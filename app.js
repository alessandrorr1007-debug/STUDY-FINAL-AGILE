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
<text x="114" y="69" text-anchor="middle" font-size="28" font-weight="bold" fill="#7150e7">${["✚", "★", "◆", "✦", "●", "▤", "→", "⚙", "♨", "♥", "▣", "◎", "♫"][s.id]}</text><path fill="#6654b3" d="M96 145v-26h36v26"/><path fill="#afc4ff" d="M100 145v-22h13v22m2 0v-22h13v22"/><path fill="#7154ce" d="M88 114h52v7H88z"/><path fill="#ada0ef" d="M0 145h230v15H0"/><path fill="#edeaff" d="M95 145h38l15 15H80"/><use href="#tree" x="23" y="148"/><use href="#tree" x="54" y="151"/><use href="#tree" x="199" y="149"/><use href="#tree" x="177" y="153"/></svg>`;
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
  [
    "Buses Sierra",
    "pasajeros",
    "buscar rutas|comprar pasajes|cambiar la fecha del pasaje|registrar equipaje|descargar etiquetas",
    "Rutas|rut,viaj,destin,salid;Pasajes|pasaj,bolet,billet,ticket;Equipaje|equip,malet,etiquet",
  ],
  [
    "Taller MotorSur",
    "conductores",
    "registrar vehículos|consultar presupuestos|aprobar reparaciones|seguir el estado del trabajo|descargar la orden de entrega",
    "Vehículos|vehic,auto,plac,coch;Presupuestos|presup,cotiz,repar,aprob;Seguimiento|seguim,estado,trabaj,entreg,orden",
  ],
  [
    "Sabores de Casa",
    "comensales",
    "consultar el menú|personalizar platos|confirmar pedidos|elegir una franja de recojo|mostrar el código de retiro",
    "Menú|menu,cart,ofert;Pedidos|pedid,plat,personaliz;Recojo|recoj,recog,retir,entreg,codig",
  ],
  [
    "Huellas Vet",
    "dueños de mascotas",
    "crear fichas de mascotas|consultar vacunas|activar recordatorios|solicitar visitas a domicilio|reprogramar visitas",
    "Mascotas|mascot,fich,animal;Vacunación|vacun,inmun,record;Visitas|visit,domic,cit",
  ],
  [
    "Andes Express",
    "remitentes",
    "cotizar envíos|crear guías|anular guías|rastrear paquetes|descargar constancias de entrega",
    "Cotización|cotiz,tarif,preci;Guías|guia,despach,remis;Rastreo|rast,seguim,paquet,entreg,constan",
  ],
  [
    "Pedal Urbano",
    "ciclistas",
    "localizar estaciones|desbloquear bicicletas|finalizar alquileres|consultar recorridos|descargar resúmenes de uso",
    "Estaciones|estacion,map,ubic;Alquileres|alquil,bici,prestam,devol;Recorridos|recorr,resum,hist,uso",
  ],
  [
    "Centro Cultural Faro",
    "participantes",
    "explorar talleres|inscribirse en talleres|entrar en lista de espera|consultar materiales|descargar plantillas",
    "Talleres|taller,program,ofert;Inscripciones|inscri,esper,cupo,matric;Materiales|materia,plantill,recurs",
  ],
];
const extras = [
  "Cuentas|cuent,autent,acces,usuari,registr,sesion,perfil",
  "Pagos|pag,cobr,fact,comprob,transac",
  "Administración|admin,report,inform,estad",
  "Soporte|soport,ayud,reclam,incid,atenc",
];
const pick = (a) => a[Math.floor(Math.random() * a.length)],
  empty = () => ({ name: "", desc: "", hu: [] });
function fresh(id, num, mode = 0) {
  const [name, role, , groups] = data[id],
    x = num === 1 ? [0, 1, 2] : [pick([0, 3]), pick([1, 2])];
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
            2,
            5,
            pick([70, 75, 80, 90]),
            2,
            pick([600, 750, 800, 900]),
          ],
    groups: [
      ...groups.split(";").slice(0, num === 1 ? 2 : 3),
      ...x.map((i) => extras[i]),
    ],
    answers: [],
  };
}
let s = JSON.parse(localStorage.agilCase || "null") || fresh(0, 1),
  historyList = JSON.parse(localStorage.agilHistory || "[]"),
  page = 0,
  feedback = false;
if (s.step === 3 && !(speed() > 0)) s.step = 2;
const save = () => (localStorage.agilCase = JSON.stringify(s)),
  esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;"),
  btn = (label, action, cls = "") =>
    `<button class="${cls}" onclick="${action}">${label}</button>`;
const steps = ["Épicas", "Historias", "Cálculos", "Sprints", "Resultados"],
  labels = [
    "Equipo",
    "Duración del sprint",
    "Días laborables",
    "Disponibilidad",
    "Equivalencia de 1 pt",
    "Costo por persona",
  ];
const narratives = [
  [
    "En la Clínica SaludPlus, recepción recibe tantas llamadas los lunes que algunos pacientes pierden el turno mientras esperan. La directora quiere que puedan organizar su atención desde el celular.",
    "Rosa sale de trabajar a las cinco. «Antes de pedir permiso en el trabajo, necesito saber qué médicos atienden por la tarde», explica. Al elegir una especialidad y una fecha, espera ver solo los médicos con horarios disponibles. Si nadie atiende ese día, quiere saberlo de inmediato.",
    "Cuando Rosa elige un horario libre, necesita reservar la cita y recibir una confirmación con la fecha y el nombre del médico. Si dos pacientes eligen la misma hora, solo el primero en confirmar debe obtenerla. Si Rosa ya no puede asistir, necesita cancelar la cita para que otro paciente pueda tomar ese turno.",
    "Después de la consulta, Rosa suele olvidar las indicaciones. Quiere revisar su historial clínico ordenado desde la visita más reciente y descargar la receta de una consulta en PDF para llevarla a la farmacia. Cada paciente solo debe ver sus propios documentos.",
    "citas confirmadas y canceladas por especialidad",
  ],
  [
    "En la Academia Horizonte, las inscripciones se hacen por mensajes. El último ciclo, varios estudiantes llegaron al primer día de clases sin saber que su grupo ya estaba lleno. La coordinación académica quiere trasladar el proceso a la web.",
    "Mateo trabaja por las mañanas. Para decidir qué estudiar, necesita explorar los cursos del próximo ciclo por turno y comparar la duración, el horario y las vacantes de cada opción. Los cursos sin plazas deben aparecer como completos.",
    "Al encontrar un curso compatible con su trabajo, Mateo quiere matricularse y obtener una constancia en pantalla. La coordinación pide que nadie ocupe dos plazas en el mismo curso. Si cambia su horario laboral, Mateo debe poder anular la matrícula antes de la primera clase y liberar su vacante.",
    "Al terminar el ciclo, Mateo necesita consultar sus notas por curso para saber qué aprobó. Su empleador le pide una acreditación, por lo que quiere descargar un certificado con su nombre y el curso. Solo debe estar disponible si obtuvo al menos 11 sobre 20.",
    "matrículas y anulaciones por curso",
  ],
  [
    "El Hotel Brisa gestiona las solicitudes de alojamiento en una libreta. Durante los feriados ha ofrecido la misma habitación a dos familias. La encargada de recepción quiere que los huéspedes organicen su estancia en línea.",
    "Lucía viaja con dos niños. Antes de decidir, quiere buscar habitaciones para tres personas entre dos fechas y comparar el precio total. Solo le sirven las que estén disponibles durante toda la estancia.",
    "Lucía necesita reservar la habitación elegida y obtener un código que pueda presentar al llegar. Desde ese momento la habitación debe dejar de ofrecerse para esas fechas. Si cambia su vuelo, quiere modificar las fechas de la reserva. Si no hay disponibilidad, debe conservar su reserva original.",
    "Como llegará de madrugada, Lucía quiere solicitar desayuno indicando para cuántos huéspedes y qué días. También necesita contratar un traslado desde el aeropuerto para evitar buscar transporte con los niños. La solicitud debe incluir el vuelo y la hora de llegada.",
    "reservas por tipo de habitación y noches ocupadas",
  ],
  [
    "En el Cine Aurora, muchos espectadores llegan a la boletería cuando la función ya está por comenzar. La gerente quiere que puedan organizar su visita desde casa y pasar menos tiempo haciendo cola.",
    "Diego va al cine con su hermana. Quiere consultar la cartelera del sábado y comparar los horarios y el idioma de cada función. Le preocupa confundirse de sesión, así que solo deben aparecer funciones que aún no hayan empezado.",
    "Una vez elegida la función, Diego quiere seleccionar dos asientos juntos en un plano que distinga los disponibles de los ocupados. Al comprar las entradas, espera recibir un código por cada asiento. La boletería no puede vender dos veces la misma butaca para esa función.",
    "Para evitar otra cola, Diego quiere pedir bebidas indicando tamaño y cantidad. Su hermana prefiere elegir un combo después de comparar sus productos y precios. Si un combo se agota, debe quedar marcado como no disponible antes de confirmar el pedido.",
    "entradas vendidas por película y función",
  ],
  [
    "El Gimnasio Vital anuncia sus clases en un grupo de mensajes. A menudo llegan más socios de los que caben en la sala, mientras que otros se quedan fuera aunque haya ausencias. La administradora propone una plataforma para organizar los entrenamientos.",
    "Valeria alterna turnos de trabajo. Cada domingo necesita consultar los horarios de la semana por disciplina y ver el instructor y los cupos libres de cada clase para decidir cuándo asistir.",
    "Valeria quiere reservar una clase desde su celular y ver la confirmación al instante. Si se agota el cupo, la plataforma debe impedir nuevas reservas. Si le cambian el turno, necesita cancelar su reserva antes del inicio de la clase para liberar la plaza.",
    "Su entrenadora le sugirió llevar un registro personal. Valeria quiere registrar su peso en kilos con la fecha de cada medición. No se deben aceptar valores negativos ni cero. Para evaluar su progreso, necesita comparar sus mediciones en un gráfico por mes.",
    "reservas y cancelaciones por disciplina",
  ],
  [
    "La Librería Prisma recibe pedidos por teléfono. En época escolar, los lectores esperan demasiado para averiguar qué libros hay y a veces reciben ejemplares que habían descartado. La dueña quiere que puedan preparar sus pedidos en la web.",
    "Andrés recuerda el apellido de una autora, pero no el título de su novela. Le gustaría buscar libros escribiendo parte del nombre del autor y ver el título, el precio y las existencias. Si no hay coincidencias, espera un aviso claro.",
    "Mientras compara ediciones, Andrés quiere agregar libros disponibles al carrito y ver cómo cambia el total. Si decide quedarse con una sola edición, necesita quitar la otra sin perder el resto de los productos. El importe debe actualizarse al momento.",
    "Una vez hecho el pedido, Andrés quiere consultar el estado del envío para saber si sigue en preparación, está en camino o ya se entregó. Si descubre un error en la dirección de entrega, necesita cambiarla antes del despacho. Una vez en camino, la dirección debe quedar bloqueada.",
    "ejemplares pedidos por título y autor",
  ],
  [
    "En Buses Sierra, la ventanilla del terminal se llena antes de cada feriado. Los pasajeros hacen una cola para averiguar los horarios y otra para comprar el boleto. La empresa quiere que puedan preparar el viaje desde casa.",
    "Andrea viaja de Lima a Huaraz con su hermano. Necesita buscar rutas por origen, destino y fecha para comparar la hora de salida y la tarifa. Si no quedan plazas, la salida debe figurar como agotada.",
    "Andrea quiere comprar dos pasajes en la misma operación. Si queda un solo asiento, prefiere que se rechace toda la solicitud. Su hermano podría viajar un día después, así que necesita cambiar la fecha de un solo pasaje sin afectar al otro. La empresa permite el cambio hasta seis horas antes de partir.",
    "Para ahorrar tiempo en el terminal, cada viajero debe poder registrar hasta dos maletas por pasaje. Andrea quiere descargar una etiqueta por cada pieza de equipaje. Las etiquetas deben tener códigos distintos aunque las maletas pertenezcan a la misma persona.",
    "pasajes vendidos y cambios por ruta",
  ],
  [
    "En el taller MotorSur, las reparaciones se autorizan por teléfono. La semana pasada dos clientes recibieron presupuestos intercambiados porque sus autos eran del mismo modelo. El encargado quiere que cada trabajo quede asociado al vehículo correcto.",
    "Julia lleva al taller su auto y el de su padre. Quiere registrar ambos vehículos indicando placa, marca y modelo. El taller pide que una placa ya registrada no se duplique aunque alguien la escriba en minúsculas.",
    "Antes de decidir, Julia quiere consultar el presupuesto de cada reparación con el costo de repuestos y mano de obra por separado. Necesita aprobar solo los trabajos que acepta. Si el mecánico modifica el importe después de la aprobación, deberá solicitar una nueva autorización.",
    "Durante la semana, Julia quiere consultar el estado del trabajo para saber si el vehículo espera piezas, está en reparación o ya está listo. Solo en este último caso podrá descargar la orden de entrega con la placa y el número de servicio para recoger el auto.",
    "reparaciones aprobadas y terminadas por tipo de servicio",
  ],
  [
    "El restaurante Sabores de Casa recibe pedidos por mensajes de voz. A mediodía se confunden las indicaciones y muchos comensales llegan a recoger su almuerzo a la vez. La dueña quiere organizar la atención desde la web.",
    "Luis tiene solo media hora de descanso. Antes de salir de la oficina quiere consultar el menú del día con precios y porciones disponibles. Los platos agotados deben seguir visibles, pero no se pueden pedir.",
    "Luis quiere personalizar dos platos iguales y quitar la cebolla de uno solo. La cocina necesita ver la indicación junto a la porción correspondiente. Antes de confirmar el pedido, Luis debe ver las cantidades y el total. Dos pulsaciones rápidas deben generar un único pedido.",
    "Para evitar la cola, Luis quiere elegir una franja de recojo de quince minutos. Cada franja admite diez pedidos. Al llegar al local necesita mostrar un código de retiro desde el teléfono. El personal no debe aceptar un código que ya se utilizó.",
    "pedidos y porciones por plato",
  ],
  [
    "En Huellas Vet, cada mascota tiene una cartilla de papel. Cuando una familia pierde la cartilla, el veterinario debe revisar cuadernos de varios años. La clínica quiere que las familias puedan organizar el cuidado de sus animales.",
    "Elena tiene dos gatos de la misma edad. Quiere crear una ficha para cada mascota con nombre, especie y fecha de nacimiento. La clínica pide rechazar fechas futuras y mantener separados los datos aunque dos mascotas tengan el mismo nombre.",
    "Antes de viajar, Elena necesita consultar las vacunas aplicadas a cada gato con la fecha y el nombre de la dosis. También quiere activar recordatorios para recibir un aviso tres días antes de la siguiente vacuna. Si no hay fecha prevista, el sistema debe indicarlo.",
    "Uno de sus gatos se altera durante los traslados. Elena quiere solicitar una visita a domicilio indicando mascota, dirección y horario. Solo se atienden direcciones dentro de la zona de cobertura. Si cambia su turno laboral, necesita reprogramar la visita sin perder la hora original hasta confirmar la nueva.",
    "visitas a domicilio y vacunas por especie",
  ],
  [
    "Andes Express recoge paquetes de pequeños negocios. Los remitentes suelen llegar a la agencia sin conocer la tarifa y deben llamar varias veces para averiguar si el destinatario recibió la compra. La empresa quiere reducir esas llamadas.",
    "Milagros vende artesanías. Necesita cotizar el envío antes de ofrecer un precio a sus clientes. Al ingresar origen, destino y peso, espera ver la tarifa y el plazo estimado. No se deben aceptar paquetes con peso igual a cero.",
    "Cuando el cliente acepta, Milagros quiere crear una guía con los datos del destinatario y obtener un número único. Si descubre que escribió mal la dirección, necesita anular la guía. El operador aclara que ya no se puede anular una vez recogido el paquete.",
    "Con el número de guía, Milagros quiere rastrear el paquete y ver dónde se registró el último movimiento. Cuando el envío figure como entregado, necesita descargar una constancia de entrega con fecha y hora para responder a cualquier consulta del comprador.",
    "guías emitidas y anuladas por destino",
  ],
  [
    "Pedal Urbano alquila bicicletas junto a estaciones del tren. Los ciclistas pierden tiempo caminando hasta puntos vacíos y algunos siguen acumulando minutos después de devolver la bicicleta. La cooperativa quiere mejorar el servicio.",
    "Bruno combina tren y bicicleta para ir a clases. Al salir del tren quiere localizar en el mapa las estaciones cercanas y saber cuántas bicicletas y espacios libres hay en cada una. Una estación cerrada debe aparecer identificada.",
    "Para salir rápido, Bruno quiere desbloquear una bicicleta escaneando su código. No puede iniciar un segundo alquiler si tiene otro abierto. Al llegar al campus quiere finalizar el alquiler al encajar la bicicleta en una base. El contador solo debe detenerse cuando la base confirme la devolución.",
    "Bruno quiere consultar sus recorridos de la semana con la duración y las estaciones de origen y destino. Su universidad ofrece un incentivo por movilidad sostenible, así que necesita descargar un resumen de uso mensual que incluya únicamente viajes terminados.",
    "alquileres finalizados por estación",
  ],
  [
    "El Centro Cultural Faro organiza talleres de fin de semana. Las inscripciones llegan por redes sociales y los docentes suelen enviar los materiales a grupos equivocados. La coordinadora quiere reunir toda la información en una plataforma.",
    "Marina busca una actividad para hacer los sábados. Quiere explorar los talleres por disciplina y nivel, y comparar horarios y duración. Un taller que ya terminó no debe aparecer en la programación disponible.",
    "Marina quiere inscribirse en acuarela y recibir una confirmación si quedan cupos. Si el taller está lleno, prefiere entrar en la lista de espera y conocer su posición. La coordinadora pide respetar el orden de llegada e impedir que alguien se apunte dos veces al mismo taller.",
    "Antes de cada sesión, Marina quiere consultar los materiales que debe llevar para evitar compras innecesarias. También necesita descargar las plantillas de dibujo para imprimirlas en casa. Los docentes piden que solo los participantes con inscripción confirmada tengan acceso a esos archivos.",
    "inscripciones y personas en espera por taller",
  ],
];
function narrative({ id, groups, num, role }) {
  const [intro, search, main, extra, metric] = narratives[id];
  const has = (i) => groups.includes(extras[i]);
  return [
    intro,
    has(0) &&
      "En las entrevistas, los " +
        role +
        " pidieron una cuenta personal para conservar sus datos. La primera vez deben poder registrarse con su correo y una contraseña. Si el correo ya existe, se les debe avisar sin crear otra cuenta. En visitas posteriores quieren iniciar sesión para retomar sus gestiones. Una contraseña incorrecta debe impedir el acceso.",
    search,
    main,
    num !== 1 && extra,
    has(1) &&
      "En caja se pierde tiempo comprobando transferencias. Los " +
        role +
        " quieren pagar en línea con tarjeta y ver el importe antes de confirmar. Si el banco rechaza la operación, el saldo debe quedar pendiente. Cuando el pago sea aprobado, necesitan descargar un comprobante en PDF con la fecha, el monto y el número de operación.",
    has(3) &&
      "Hasta ahora, cuando algo sale mal, los " +
        role +
        " tienen que explicar el problema en cada llamada. Quieren enviar un reclamo con una descripción y recibir un número de seguimiento. Con ese número necesitan consultar si su reclamo está pendiente, en revisión o resuelto.",
    has(2) &&
      "Al cierre de cada mes, el equipo de administración dedica una mañana a contar registros a mano. Para planificar el mes siguiente, necesita generar un reporte de " +
        metric +
        ". El informe debe incluir únicamente el mes seleccionado e indicar si no hubo actividad.",
  ]
    .filter(Boolean)
    .map((text) => "<p>" + esc(text) + "</p>")
    .join("");
}

function scenario() {
  let [n, w, d, f, r, c] = s.params;
  return `<aside class="card"><div class="hero">${art()}<div class="tag">CASO #${String(s.num).padStart(2, "0")}</div><h2>${s.name}</h2></div><div class="pad"><h3 class="row">${icon("file")} Enunciado</h3>${narrative(s)}<div class="line"></div><h3 class="row">${icon("chart")} Datos del proyecto</h3><br><div class="grid">${[n + " personas", w + (w === 1 ? " semana" : " semanas"), d + " días/semana", f + " %", r + (r === 1 ? " día-persona" : " días-persona"), "S/ " + c + " / semana"].map((v, i) => `<div class="row stat"><div class="tile">${icon(["users", "cal", "clock", "percent", "layers", "coin"][i])}</div><div><small>${labels[i]}</small><b>${v}</b></div></div>`).join("")}</div></div></aside>`;
}
const byPriority = (a, b) => b.priority - a.priority;
const fibonacci = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
for (const e of s.eps) {
  for (const h of e.hu) {
    h.priority =
      { Alta: 4, Media: 3, Baja: 1 }[h.priority] ?? Number(h.priority);
    delete h.level;
  }
  e.hu.sort(byPriority);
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
    if (k === "priority") {
      s.eps.find((ep) => ep.hu.includes(obj)).hu.sort(byPriority);
      update();
      const index = fields.findIndex(
        ([h, key]) => h === obj && key === "priority",
      );
      document.querySelector('[data-id="' + index + '"]').focus();
      return;
    }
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
  return (
    '<div class="note"><b>Prioridad</b> · 4 es la más alta y 1 la más baja. Las HU se ordenan dentro de cada épica al cambiarla.<p><b>Puntos de historia (PT)</b> · Estima la dificultad con Fibonacci. Una historia puede ser urgente y sencilla.</p></div>' +
    s.eps
      .map(
        (e, i) =>
          `<div class="line"></div><h3>EP-${two(i)} · ${esc(e.name)}</h3>${e.hu.map((h, j) => `<div class="box"><div class="row"><h4>HISTORIA ${j + 1}</h4>${del(i, j)}</div><div class="grid">${field(h, "code", "Código", "HU-01")}${field(h, "title", "Título", "Acción del usuario")}</div>${field(h, "desc", "Descripción", "Como … quiero … para …", 3)}<div class="grid">${field(h, "priority", "Prioridad (4 = máxima)", "", 0, [4, 3, 2, 1])}${field(h, "pts", "Complejidad (PT)", "", 0, fibonacci)}</div>${field(h, "criteria", "Criterios de aceptación", "Dado que … cuando … entonces …", 3)}</div>`).join("")}<br>${btn(icon("plus") + "Añadir HU a EP-" + two(i), "addHU(" + i + ")", "dash")}`,
      )
      .join("")
  );
}
function addHU(i) {
  let n = 0;
  while (all().some((h) => h.code === "HU-" + two(n))) n++;
  s.eps[i].hu.push({
    code: "HU-" + two(n),
    priority: 1,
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
function calc(rows = all()) {
  let [n, w, d, f, r, c] = s.params,
    p = rows.reduce((a, h) => a + Number(h.pts), 0),
    cap = n * w * d,
    v = cap / r,
    z = (v * f) / 100,
    t = Math.ceil(p / z),
    l = t * w;
  return [
    [p, cap, v, z, t, l, l * n * c],
    [
      rows
        .slice()
        .sort(byPriority)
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
function speed() {
  return Number(
    String(s.answers[3] ?? "")
      .trim()
      .replace(",", "."),
  );
}
function sprintData() {
  const rows = all().sort(byPriority);
  const count = Math.max(1, ...rows.map((h) => h.sprint || 0));
  const groups = Array.from({ length: count }, () => ({ items: [], total: 0 }));
  for (const h of rows)
    if (h.sprint) {
      const group = groups[h.sprint - 1];
      group.items.push(h);
      group.total += Number(h.pts);
    }
  return { rows, groups, v: speed() };
}
function assignSprint(index, value) {
  const h = all().sort(byPriority)[index];
  h.sprint = Number(value);
  const y = window.scrollY;
  update();
  document.getElementById("assign" + index).focus({ preventScroll: true });
  window.scrollTo(0, y);
}
const sprintRubric =
  "Ganas hasta 1 punto según la proporción de HU asignadas. Cuando todas tengan sprint, puedes ganar 1 punto por respetar la prioridad, 1 por usar la velocidad correcta sin excederla y 1 por usar sprints consecutivos desde el primero.";
function sprintBoard() {
  const { rows, groups, v } = sprintData();
  const target = Number(s.answers[4]);
  return (
    '<div class="note"><b>Tu velocidad ajustada · ' +
    v +
    " PT por sprint</b><p>Asignadas " +
    rows.filter((h) => h.sprint).length +
    " de " +
    rows.length +
    (Number.isInteger(target) && target > 0
      ? " · Previsión de " + target + " sprints"
      : "") +
    "</p></div>" +
    "<details><summary>Cómo ganar los 4 puntos de Sprints</summary><p>" +
    sprintRubric +
    "</p></details>" +
    rows
      .map(
        (h, i) =>
          '<div class="assignment"><div><b>' +
          esc(h.code) +
          " · " +
          esc(h.title) +
          "</b><br><small>Prioridad " +
          h.priority +
          " · " +
          h.pts +
          ' PT</small></div><select id="assign' +
          i +
          '" aria-label="Sprint para ' +
          esc(h.code) +
          '" onchange="assignSprint(' +
          i +
          ',this.value)"><option value="0">Pendiente</option>' +
          Array.from(
            { length: Math.max(rows.length, groups.length) },
            (_, j) =>
              '<option value="' +
              (j + 1) +
              '" ' +
              (h.sprint === j + 1 ? "selected" : "") +
              ">Sprint " +
              (j + 1) +
              "</option>",
          ).join("") +
          "</select></div>",
      )
      .join("") +
    '<div aria-live="polite">' +
    groups
      .map(
        ({ items, total }, i) =>
          '<div class="note"><b>Sprint ' +
          (i + 1) +
          " · " +
          total +
          " / " +
          v +
          ' PT</b><progress max="' +
          v +
          '" value="' +
          total +
          '"></progress><span class="' +
          (total > v ? "bad" : "good") +
          '">' +
          (total > v ? "Exceso de " : "Libres ") +
          Number(Math.abs(v - total).toFixed(5)) +
          " PT</span><p>" +
          (items.map((h) => esc(h.code)).join(" · ") || "Sin historias") +
          "</p></div>",
      )
      .join("") +
    "</div>"
  );
}
function sprintAssessment() {
  const { rows, groups, v } = sprintData();
  const errors = [];
  const correct = calc()[0][3];
  const assigned = rows.filter((h) => h.sprint).length;
  const complete = assigned > 0 && assigned === rows.length;
  const ordered = !rows.some((h) =>
    rows.some((x) => x.priority > h.priority && x.sprint > h.sprint),
  );
  const capacity =
    Math.abs(v - correct) < 0.00001 && groups.every((g) => g.total <= v);
  const noGaps = groups.every((g) => g.items.length);
  const parts = [
    assigned / (rows.length || 1),
    Number(complete && ordered),
    Number(complete && capacity),
    Number(complete && noGaps),
  ];
  const points = parts.reduce((sum, n) => sum + n, 0);
  const summary = parts
    .map(
      (n, i) =>
        ["Asignación", "Prioridad", "Velocidad", "Continuidad"][i] +
        " " +
        Number(n.toFixed(2)) +
        "/1",
    )
    .join(" · ");
  if (Math.abs(v - correct) >= 0.00001)
    errors.push(
      "Revisa Cálculos. Usaste " +
        v +
        " PT por sprint y los datos del equipo dan " +
        correct +
        " PT. Las barras usan tu valor.",
    );
  for (const h of rows) {
    const code = esc(h.code || h.title || "HU sin código");
    if (!h.sprint) errors.push(code + " sigue pendiente.");
    if (Number(h.pts) > v)
      errors.push(
        code +
          " supera la capacidad de un sprint. Verifica la velocidad o divide la HU en historias más pequeñas.",
      );
    const earlier = rows.find(
      (x) => x.priority > h.priority && x.sprint > h.sprint,
    );
    if (h.sprint && earlier)
      errors.push(
        code +
          " (prioridad " +
          h.priority +
          ", sprint " +
          h.sprint +
          ") va antes que " +
          esc(earlier.code) +
          " (prioridad " +
          earlier.priority +
          ", sprint " +
          earlier.sprint +
          "). Coloca la de mayor prioridad en el mismo sprint o en uno anterior.",
      );
  }
  groups.forEach(({ items, total }, i) => {
    if (!items.length)
      errors.push(
        "Sprint " +
          (i + 1) +
          " vacío. Usa sprints consecutivos desde el primero.",
      );
    if (total > v)
      errors.push(
        "Sprint " +
          (i + 1) +
          " suma " +
          total +
          " PT. Mueve al menos " +
          Number((total - v).toFixed(5)) +
          " PT a otro sprint sin invertir prioridades.",
      );
  });
  const expected = Number(s.answers[4]);
  const warning =
    Number.isInteger(expected) && expected > 0 && expected !== groups.length
      ? "<p>Tu previsión era de " +
        expected +
        " sprints y este plan usa " +
        groups.length +
        ". La división por velocidad da un mínimo teórico. Revisa si puedes reagrupar las HU completas y ajusta el plazo y el costo del plan si necesitas más sprints.</p>"
      : "";
  return {
    points,
    html:
      '<div class="note"><b>Sprints · ' +
      Number(points.toFixed(2)) +
      " / 4</b><p>" +
      summary +
      '</p><b class="' +
      (errors.length ? "bad" : "good") +
      '">' +
      (errors.length ? "Revisa tu distribución" : "✓ Distribución correcta") +
      "</b>" +
      (errors.length
        ? errors.map((x) => '<p class="bad">' + x + "</p>").join("")
        : "<p>Todas las HU están asignadas en orden de prioridad y cada sprint respeta la velocidad.</p>") +
      warning +
      (complete
        ? ""
        : "<p>Asigna todas las HU para evaluar las tres reglas del plan.</p>") +
      "</div>",
  };
}

function backlog(rows) {
  return (
    '<div class="note backlog"><b>Backlog por prioridad</b>' +
    rows
      .sort(byPriority)
      .map(
        (h) =>
          "<p><b>Prioridad " +
          h.priority +
          "</b> · " +
          esc(h.code) +
          " · " +
          esc(h.title) +
          " · <b>" +
          Number(h.pts) +
          " PT</b></p>",
      )
      .join("") +
    "</div>"
  );
}
function math() {
  return (
    backlog(all()) +
    "<p>Suma únicamente los PT. Acuerdos del equipo para este caso (días-persona por PT y semanas por sprint) disponibles en Datos del proyecto.</p>" +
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
const weights = [3, 5, 3, 5];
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
  const plan = sprintAssessment();
  let points = tests.map(
    (t, i) =>
      +((t.filter((x) => x[0]).length * weights[i]) / (t.length || 1)).toFixed(
        2,
      ),
  );
  return {
    score: +(
      points.reduce((a, b) => a + b) + Number(plan.points.toFixed(2))
    ).toFixed(2),
    plan: plan.html,
    html: tests.map(
      (t, i) =>
        '<div class="note"><b>' +
        ["Épicas", "Historias", "Criterios", "Cálculos"][i] +
        " · " +
        Number(points[i].toFixed(2)) +
        " / " +
        weights[i] +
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
  '<p class="muted">La revisión del texto es orientativa. Busca palabras clave y formatos, y puede omitir sinónimos o aceptar respuestas incompletas. Tú asignas la prioridad y los puntos de historia.</p>';
let activeCase = null;
let drafts = JSON.parse(localStorage.agilDrafts || "[]");
function navigate(next) {
  if (activeCase) {
    s = activeCase;
    activeCase = null;
  }
  page = next;
  update();
  scrollTo(0, 0);
}
function archive() {
  const existing = historyList.find((x) => x.start === s.start);
  if (existing?.snapshot) {
    if (
      JSON.stringify([s.eps, s.answers]) ===
      JSON.stringify([existing.snapshot.eps, existing.snapshot.answers])
    )
      return;
    s.origin = s.origin ?? s.start;
    s.start = Date.now();
  }
  const snapshot = structuredClone({ ...s, step: 4 });
  const entry = {
    start: s.start,
    name: s.name,
    score: grade().score,
    snapshot,
  };
  const next = [entry, ...historyList.filter((x) => x.start !== s.start)];
  try {
    localStorage.agilHistory = JSON.stringify(next);
    historyList = next;
  } catch {
    alert(
      "El navegador no pudo guardar este intento. El historial anterior sigue intacto.",
    );
  }
}
function progress() {
  const best = new Map(),
    counts = new Map();
  for (const x of historyList.slice().reverse()) {
    const id = x.snapshot?.origin ?? x.start;
    best.set(id, Math.max(best.get(id) ?? 0, x.score));
    counts.set(id, (counts.get(id) || 0) + 1);
  }
  const paused = drafts
    .map(
      (d, i) =>
        '<div class="assignment"><b>' +
        esc(d.name) +
        " · En pausa</b>" +
        btn("Continuar", "resumeDraft(" + i + ")") +
        "</div>",
    )
    .join("");
  return (
    paused +
    (historyList.length
      ? "<p>Intentos guardados en este navegador. Al repetir un caso, conservas tus notas anteriores.</p>"
      : "Termina un caso para ver tu primera nota.") +
    historyList
      .map((x, i) => {
        const a = x.snapshot,
          id = a?.origin ?? x.start,
          attempt = counts.get(id);
        counts.set(id, attempt - 1);
        return `<div class="box"><div class="row wrap"><h3>${esc(x.name)}</h3><b class="end purple">${x.score} / 20</b></div><p>${new Date(a?.done || x.start).toLocaleString("es-PE")}${a ? " · Caso #" + a.num + " · Intento " + attempt + " · Mejor nota " + best.get(id) + "/20" : ""}</p>${a ? '<div class="row wrap footer">' + btn("Ver intento", "openAttempt(" + i + ")", "primary") + btn("Volver a intentar", "retry(" + i + ")") + "</div>" : "<small>Registro antiguo. Solo se guardó la nota.</small>"}</div>`;
      })
      .join("")
  );
}
function openAttempt(i) {
  activeCase = s;
  const entry = historyList[i];
  s = structuredClone(entry.snapshot);
  fields = [];
  try {
    $("main").innerHTML =
      `<div class="heading row">${btn("← Mi progreso", "navigate(2)")}<h2>Intento guardado · ${entry.score}/20</h2>${btn("Volver a intentar", "retry(" + i + ")", "primary end")}</div>
 <div class="layout">${scenario()}<section class="card pad">
 <h2>Mis respuestas</h2><p>Solo lectura · ${new Date(s.done || s.start).toLocaleString("es-PE")}</p>
 <div class="row wrap">${btn("Ir a la solución", 'document.querySelector(".solution").scrollIntoView()', "bare purple")}</div>
 ${s.eps.map((e, j) => `<details class="box" ${j === 0 ? "open" : ""}><summary>EP-${two(j)} · ${esc(e.name)}</summary><p>${esc(e.desc)}</p>${e.hu.map((h) => '<div class="note">' + compareHU(all().indexOf(h)) + "</div>").join("") || "<p>Sin historias</p>"}</details>`).join("")}
 <details open><summary>Mis cálculos</summary>${names.map((name, j) => "<p>" + name + " · <b>" + esc(s.answers[j] || "—") + "</b></p>").join("")}</details>
 <details open><summary>Mis sprints</summary>${sprintData()
   .groups.map(
     ({ items, total }, j) =>
       "<p>Sprint " +
       (j + 1) +
       " · " +
       total +
       " PT · " +
       (items.map((h) => esc(h.code)).join(", ") || "Vacío") +
       "</p>",
   )
   .join("")}</details>
 ${sprintAssessment().html}<details><summary>Ver corrección por apartado</summary>${grade().html.join("")}</details>
 ${caseSolution()}<div class="row wrap footer">${btn("← Mi progreso", "navigate(2)")}${btn("Volver a intentar", "retry(" + i + ")", "primary")}</div></section></div>`;
    scrollTo(0, 0);
  } catch (error) {
    navigate(2);
    throw error;
  }
}
function switchCase(next, remove = -1) {
  const current = activeCase || s;
  const pending = drafts.filter((_, i) => i !== remove);
  if (
    current.step !== 4 &&
    (current.step ||
      current.eps.length > 1 ||
      current.eps.some((e) => e.name || e.desc || e.hu.length))
  )
    pending.unshift(current);
  try {
    localStorage.agilDrafts = JSON.stringify(pending);
  } catch {
    return alert(
      "No hay espacio para guardar la práctica actual. Se conserva abierta.",
    );
  }
  drafts = pending;
  activeCase = null;
  s = next;
  navigate(0);
}
function resumeDraft(i) {
  switchCase(drafts[i], i);
}
function retry(i) {
  const a = historyList[i].snapshot;
  const { id, num, name, role, groups, params } = structuredClone(a);
  switchCase({
    id,
    num,
    name,
    role,
    groups,
    params,
    mode: a.mode,
    start: Date.now(),
    origin: a.origin ?? a.start,
    step: 0,
    eps: [empty()],
    answers: [],
    seen: (activeCase || s).seen || [(activeCase || s).id],
  });
}

function result() {
  const g = grade();
  return (
    '<div class="score">' +
    g.score +
    " / 20</div>" +
    disclaimer +
    g.plan +
    "<details><summary>Ver corrección y puntaje por apartado</summary>" +
    g.html.join("") +
    "</details>" +
    caseSolution() +
    btn("Generar otro caso", "ask()", "primary")
  );
}
function go(i) {
  if (i >= 1 && s.eps.some((e) => !e.name?.trim()))
    return alert("Pon nombre a cada épica o elimina las filas vacías.");
  if (i >= 2 && !all().length)
    return alert("Añade al menos una historia para calcular los puntos.");
  if (i >= 3 && (!Number.isFinite(speed()) || speed() <= 0)) {
    if (s.step !== 2) go(2);
    return alert(
      "Escribe tu velocidad ajustada en Cálculos. Debe ser mayor que cero.",
    );
  }
  if (i === 4 && s.step !== 4) {
    if (s.mode === 2 && !confirm("¿Entregar el examen y ver las soluciones?"))
      return;
    s.done = Date.now();
    archive();
  }
  s.step = i;
  update();
  $(".steps").scrollIntoView({ block: "nearest" });
}
function currentRound() {
  return (
    JSON.parse(localStorage.agilRound || "null") || {
      seen: s.seen || [s.id],
      num: s.num,
    }
  );
}
function ask() {
  let d = $("dialog");
  d.innerHTML =
    "<h2>Nuevo caso</h2><p>Escenario " +
    currentRound().seen.length +
    " de " +
    data.length +
    ' en esta ronda.</p><p>Se reemplazará el ejercicio actual. Las notas guardadas se conservarán.</p><div class="row footer">' +
    btn("Cancelar", 'this.closest("dialog").close()') +
    btn("Generar caso", "generate()", "primary") +
    "</div>";
  d.showModal();
}
function generate() {
  const { seen, num } = currentRound();
  const round = seen.length === data.length ? [] : seen;
  const choices = data.map((_, i) => i).filter((i) => !round.includes(i));
  const next = pick(
    choices.length === 1
      ? choices
      : choices.filter((i) => i !== s.id && i !== seen.at(-1)),
  );
  s = fresh(next, num + 1, s.mode);
  s.seen = [...round, next];
  localStorage.agilRound = JSON.stringify({ seen: s.seen, num: s.num });
  $("dialog").close();
  update();
  scrollTo(0, 0);
}
const hints = [
  "Agrupa acciones relacionadas bajo un objetivo común. Por ejemplo, iniciar sesión y registrarse pertenecen a la misma épica.",
  "Divide cada épica en acciones concretas. Escribe una HU por acción y un resultado que puedas comprobar.",
  "Suma los puntos. Multiplica semanas × días × personas. Divide por días-persona por punto y aplica la disponibilidad. Divide el total por esa velocidad y redondea hacia arriba. Multiplica los sprints por su duración y las semanas por el equipo y el costo semanal.",
  "Si una HU no cabe, prueba otra de la misma prioridad o pasa al siguiente sprint. No adelantes trabajo de prioridad menor.",
];
function draw() {
  fields = [];
  save();
  $("nav").innerHTML = ["Simulador", "Guía de estudio", "Mi progreso"]
    .map((x, i) =>
      btn(
        icon(["play", "book", "chart"][i]) + x,
        "navigate(" + i + ")",
        page === i ? "active" : "",
      ),
    )
    .join("");
  if (page) {
    $("main").innerHTML =
      '<div class="heading"><h1>' +
      ["", "Guía de estudio", "Mi progreso"][page] +
      '</h1></div><div class="card pad">' +
      (page === 2 ? progress() : guide()) +
      "</div>";
    return;
  }
  let i = s.step;
  $("main").innerHTML =
    `<div class="row heading"><div><h1>Simulador de casos</h1><p>Practica Agile Development con casos de negocio simulados.</p></div><div class="mode row end">${icon("cap")}<select aria-label="Modo" onchange="s.mode=this.selectedIndex;update()">${["Aprendizaje", "Práctica", "Examen"].map((x, j) => "<option " + (s.mode === j ? "selected" : "") + ">Modo " + x + "</option>").join("")}</select></div>${btn(icon("shuffle") + "Nuevo caso", "ask()", "primary")}</div><div class="layout">${scenario()}<section class="card"><div class="steps">${steps.map((x, j) => btn("<span>" + (j < i ? "✓" : j + 1) + "</span>" + x, "go(" + j + ")", i === j ? "active" : "")).join("<i></i>")}</div><div class="pad"><div class="row"><h2>${["Identifica las épicas", "Escribe las historias de usuario", "Planifica el proyecto", "Distribuye las historias", "Resultados"][i]}</h2>${s.mode === 2 ? '<b class="end" id="timer"></b>' : ""}</div><p>${["Lee el caso y agrupa las funcionalidades en grandes objetivos.", "Añade historias a cada épica y estima su esfuerzo.", "Usa tus estimaciones y los datos del proyecto. Escribe los números sin separador de miles.", "Elige un sprint por HU. Empieza por prioridad 4 y termina en 1. Puedes intercambiar historias de igual prioridad. Cada HU debe caber completa.", "Nota orientativa del caso"][i]}</p>${[epics, stories, math, sprintBoard, result][i]()}<div id="check"></div><div class="row footer">${i ? btn("Atrás", "go(" + (i - 1) + ")") : ""}${i < 4 && !s.mode ? btn(icon("hint") + " Pista", "hint()", "bare purple") + btn("Revisar", "review()", "bare purple") : ""}${i < 4 ? btn((i === 3 ? "Calificar" : "Continuar") + icon("next"), "go(" + (i + 1) + ")", "primary end") : ""}</div></div></section></div>`;
  tick();
}
function hint() {
  feedback = true;
  $("#check").innerHTML = '<div class="note">' + hints[s.step] + "</div>";
}
function review() {
  feedback = true;
  if (s.step === 3) {
    $("#check").innerHTML = sprintAssessment().html;
    return;
  }
  let a = grade().html;
  $("#check").innerHTML = [a[0] + disclaimer, a[1] + a[2] + disclaimer, a[3]][
    s.step
  ];
}
function tick() {
  if ($("#timer")) {
    let t = Math.floor(((s.step === 4 ? s.done : Date.now()) - s.start) / 1000);
    $("#timer").textContent =
      Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  }
}
function sprintLesson(rows) {
  const ordered = rows.slice().sort(byPriority);
  const limit = 28;
  let free = limit,
    sprint = 1;
  const moves = ordered
    .map((h) => {
      let change = "";
      if (h.pts > free) {
        change =
          '<div class="note"><b>¿Por qué abrir otro sprint?</b><p>Quedan ' +
          free +
          " PT y " +
          h.code +
          " necesita " +
          h.pts +
          " PT. Ninguna otra HU de esa prioridad cabe. Deja esos " +
          free +
          " PT libres y abre el sprint siguiente con los 28 PT disponibles de nuevo.</p></div>";
        sprint++;
        free = limit;
      }
      const before = free;
      free -= h.pts;
      return (
        change +
        '<div class="assignment"><div><b>Sprint ' +
        sprint +
        " · " +
        h.code +
        "</b><br>" +
        h.title +
        " · Prioridad " +
        h.priority +
        '</div><b class="purple">' +
        before +
        " − " +
        h.pts +
        " = " +
        free +
        " PT libres</b></div>"
      );
    })
    .join("");
  return (
    "<h2>5. Distribuye las HU entre sprints</h2><h3>Ordena y fija el límite</h3><p>Empieza con las historias de prioridad 4 y sigue con 3, 2 y 1. Dentro de una misma prioridad puedes cambiar el orden. La velocidad ajustada te da 28 PT por sprint. Para decidir si cabe una HU, usa sus PT.</p><h3>Resta los puntos de cada historia</h3><p>En la pestaña Sprints, elige Sprint 1 junto a HU-01. Ocupa 8 PT, así que quedan 20. Repite la operación con cada fila y comprueba el saldo.</p>" +
    moves +
    "<h3>Comprueba el resultado</h3><p>El sprint 1 usa 26 de 28 PT y el sprint 2 usa 27 de 28 PT. Las nueve HU suman 53 PT y aparecen una sola vez. Los 3 PT libres se reparten entre los dos sprints. No se acumulan para aumentar la velocidad del siguiente.</p>" +
    '<details class="note"><summary>¿Qué pasaría si adelantas la HU-05 y retrasas la HU-04?</summary><p>El sprint 1 pasaría de 26 a 29 PT porque quitarías 5 y añadirías 8. Superarías el límite por 1 PT y adelantarías una HU de prioridad 2 a una de prioridad 3. Devuelve la HU-04 al primer sprint y la HU-05 al segundo.</p></details>' +
    "<h3>Cómo se calcula tu nota</h3><p>Épicas 3 · Historias 5 · Criterios 3 · Cálculos 5 · Sprints 4. En total puedes obtener 20 puntos.</p><p>" +
    sprintRubric +
    "</p>"
  );
}

function workedExample() {
  const groups = [
    [
      "Encontrar una sala",
      "Lucía busca una sala para seis personas el viernes de 10 a 12. Quiere ver solo las salas libres durante esas dos horas y consultar qué equipos tiene cada una antes de elegir.",
      "Buscar y consultar detalles ayudan a decidir qué sala sirve. Aún no se ha reservado nada.",
      [
        [
          "Buscar salas disponibles",
          8,
          "filtrar salas por fecha, horario y capacidad para reunir a todo mi equipo",
          "una sala de seis plazas ocupada de 11 a 12",
          "busco para seis personas de 10 a 12",
          "esa sala queda fuera de los resultados",
        ],
        [
          "Consultar equipamiento",
          5,
          "consultar el equipamiento de una sala para saber si puedo proyectar mi presentación",
          "una sala con proyector y sin pizarra",
          "abro su ficha",
          "veo el proyector y la pizarra figura como no disponible",
        ],
      ],
    ],
    [
      "Gestionar reservas",
      "Una vez elegida la sala, Lucía necesita reservarla. Si otra persona se adelanta, el sistema debe impedir una doble reserva. Si cambia la reunión, Lucía quiere moverla sin perder el horario original si el nuevo está ocupado. También puede cancelar hasta dos horas antes del inicio para liberar la sala.",
      "Reservar, cambiar y cancelar son acciones distintas sobre una misma reserva. Las condiciones de tiempo y disponibilidad se convierten en criterios.",
      [
        [
          "Reservar una sala",
          8,
          "reservar la sala elegida para asegurar el espacio de la reunión",
          "dos solicitudes para la misma sala y horario",
          "la primera se confirma",
          "la segunda se rechaza y solo existe una reserva",
        ],
        [
          "Cancelar una reserva",
          5,
          "cancelar mi reserva para liberar una sala que ya no usaré",
          "una reunión a las 10 y una antelación mínima de dos horas",
          "cancelo a las 8 en punto",
          "la reserva se cancela y la sala vuelve a estar disponible",
        ],
        [
          "Cambiar el horario",
          8,
          "cambiar la hora de mi reserva para adaptarme a la agenda del equipo",
          "una reserva confirmada y un nuevo horario ocupado",
          "intento mover la reunión a ese horario",
          "el cambio se rechaza y conservo mi reserva original",
        ],
      ],
    ],
    [
      "Controlar el acceso",
      "Para entrar sin rellenar formularios, Lucía necesita mostrar un código QR de su reserva. La persona de recepción debe poder validarlo solo durante el horario reservado y registrar la salida para saber quién sigue en el local. Al cierre, necesita consultar la lista de personas que aún no han salido.",
      "Aquí cambia el objetivo y también el actor. Lucía necesita entrar y recepción necesita controlar la ocupación.",
      [
        [
          "Mostrar el pase",
          5,
          "mostrar el QR de mi reserva para identificarme al entrar",
          "una reserva confirmada",
          "abro mi pase",
          "veo el código QR asociado a esa reserva",
        ],
        [
          "Validar el acceso",
          8,
          "validar el QR para permitir el ingreso en el horario autorizado",
          "un pase de 10 a 12",
          "lo escaneo a las 9:59",
          "el sistema rechaza el ingreso",
        ],
        [
          "Registrar la salida",
          3,
          "registrar la salida de un visitante para mantener la ocupación al día",
          "un visitante que ha ingresado",
          "confirmo su salida",
          "deja de figurar como presente",
        ],
        [
          "Consultar personas presentes",
          3,
          "consultar quién sigue dentro para revisar el local antes de cerrar",
          "dos personas que ingresaron y una de ellas ya salió",
          "consulto la lista",
          "solo aparece quien continúa dentro",
        ],
      ],
    ],
  ];
  let n = 0;
  const priorities = [4, 3, 4, 3, 2, 2, 2, 1, 1];
  const rows = groups
    .flatMap((g) => g[3])
    .map(([title, pts], i) => ({
      title,
      pts,
      code: "HU-" + two(i),
      priority: priorities[i],
    }));
  const points = rows
    .slice()
    .sort(byPriority)
    .map((h) => h.pts);
  const total = points.reduce((a, b) => a + b, 0);
  const steps = [
    [
      "Puntos del proyecto",
      points.join(" + ") + " = " + total + " pt",
      "Suma las HU una sola vez. Las épicas agrupan ese trabajo.",
    ],
    [
      "Capacidad del equipo",
      "2 × 5 × 7 = 70 días-persona",
      "Cada integrante aporta diez días laborables por sprint antes de aplicar la disponibilidad.",
    ],
    [
      "Velocidad teórica",
      "70 ÷ 2 = 35 pt por sprint",
      "En este ejercicio, cada punto requiere dos días-persona.",
    ],
    [
      "Velocidad ajustada",
      "35 × 0,80 = 28 pt por sprint",
      "El factor de disponibilidad es 80 ÷ 100 = 0,80. Aplícalo una sola vez a la velocidad teórica.",
    ],
    [
      "Sprints necesarios",
      total + " ÷ 28 ≈ 1,89 → 2 sprints",
      "Redondea hacia arriba. Al terminar el primer sprint todavía queda trabajo.",
    ],
    [
      "Duración",
      "2 × 2 = 4 semanas",
      "Multiplica el número de sprints completos por las semanas de cada uno.",
    ],
    [
      "Costo del equipo",
      "4 × 7 × S/ 800 = S/ 22 400",
      "El costo se cobra por persona y semana. Se cuentan las cuatro semanas completas.",
    ],
  ];
  return `<section class="lesson"><h4>CASO RESUELTO · PASO A PASO</h4>
  <h2>Espacio Norte · Alquiler de salas</h2>
  <p>Lee el caso e intenta reconocer qué necesita cada persona. Luego abre cada historia para comparar tu respuesta.</p>
  <div class="box"><h3>Enunciado</h3><p>Espacio Norte alquila salas de reuniones. Hasta ahora recibe solicitudes por teléfono y anota las reservas en una hoja compartida. Tras asignar la misma sala a dos equipos, la encargada decide ofrecer una web.</p>
  ${groups.map((g) => "<p>" + g[1] + "</p>").join("")}
  <p><b>Datos del proyecto.</b> El equipo tiene 7 personas y trabaja 5 días por semana en sprints de 2 semanas, con un 80 % de disponibilidad. Cada persona cuesta S/ 800 por semana. Para este ejercicio se considera que 1 punto equivale a 2 días-persona.</p></div>
  <h2>1. Identifica las épicas</h2><p>Busca el objetivo que comparten varias acciones. Esta es una forma de agruparlas.</p>
  ${groups.map(([name, , why], i) => `<div class="note"><b>EP-${two(i)} · ${name}</b><p>${why}</p></div>`).join("")}
  <h2>2. Redacta las historias de usuario</h2>
  <p>Fíjate en «solo las salas libres durante esas dos horas». La acción es buscar. La palabra «solo» te da una regla que puedes comprobar con una sala ocupada durante parte de la reunión.</p>
  <p>La prioridad indica qué hacer primero. Ordena las HU de 4 a 1. Los puntos de historia (PT) estiman la complejidad con Fibonacci (0, 1, 1, 2, 3, 5, 8, 13, 21…). Cada número se obtiene sumando los dos anteriores. El selector muestra el 1 una sola vez. Estas estimaciones son un ejemplo.</p>
  ${groups
    .map(
      ([name, , , stories], i) =>
        `<div class="box"><h3>EP-${two(i)} · ${name}</h3>${stories
          .map(([title, pts, want, given, when, then]) => {
            let j = n++;
            return `<details ${j === 0 ? "open" : ""}><summary>HU-${two(j)} · ${title} · Prioridad ${priorities[j]} · ${pts} PT</summary>
    <p class="muted">Prioridad ${priorities[j]} · Complejidad estimada de ${pts} PT</p>
    <p><b>Como</b> ${j < 6 ? "clienta" : "recepcionista"}, <b>quiero</b> ${want.replace(" para ", " <b>para</b> ")}.</p>
    <p><b>Criterio de aceptación</b></p><p>Dado que hay ${given}, cuando ${when}, entonces ${then}.</p>
    ${j === 3 ? "<p>Si intento cancelar a las 8:01, la solicitud se rechaza y la reserva sigue activa.</p>" : ""}</details>`;
          })
          .join("")}</div>`,
    )
    .join("")}
  <h2>3. Ordena el backlog</h2><p>Primero van las HU de prioridad 4, después las de 3, 2 y 1. Cancelar una reserva (prioridad 3, 5 PT) va antes que cambiar el horario (prioridad 2, 8 PT), aunque requiera menos esfuerzo. En los empates conservamos el orden previo.</p>${backlog(rows)}<h2>4. Calcula el plazo y el costo</h2><p>El equipo acordó que cada sprint dura 2 semanas y 1 PT equivale a 2 días-persona. Son datos de partida. Los 53 PT salen de sumar las nueve historias y pueden cambiar en otros casos.</p>
  ${steps.map(([name, formula, why], i) => `<details class="note" open><summary>${i + 1}. ${name}</summary><p><b>${formula}</b></p><p>${why}</p></details>`).join("")}
  ${sprintLesson(rows)}
  <div class="line"></div><h2>Conceptos para repasar</h2></section>`;
}

function guide() {
  return (
    workedExample() +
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
      .join("") +
    disclaimer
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
  [
    "busc,consult,compar",
    "compr,adquir",
    "cambi,reprogram,modific",
    "registr,agreg,declar",
    "descarg,imprim,etiquet",
  ],
  [
    "registr,agreg,inscri",
    "consult,ver,revis",
    "aprob,autoriz,acept",
    "segu,consult,ver",
    "descarg,imprim,obten",
  ],
  [
    "consult,ver,explor",
    "personaliz,quit,modific",
    "confirm,realiz,enviar",
    "eleg,seleccion,program",
    "mostr,ver,present",
  ],
  [
    "crea,registr,agreg",
    "consult,ver,revis",
    "activ,record,avis",
    "solicit,ped,reserv",
    "reprogram,cambi,modific",
  ],
  [
    "cotiz,calcul,consult",
    "crea,gener,emit",
    "anul,cancel",
    "rastr,segu,consult",
    "descarg,obten,imprim",
  ],
  [
    "localiz,busc,ubic,consult",
    "desbloq,liber,inici",
    "finaliz,termin,devol,cerr",
    "consult,ver,revis",
    "descarg,export,obten",
  ],
  [
    "explor,busc,consult",
    "inscri,matric,anot",
    "esper,apunt",
    "consult,ver,revis",
    "descarg,obten,imprim",
  ],
];
function caseTasks() {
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
  extras.forEach((g, i) => {
    if (s.groups.includes(g)) tasks.push(...more[i]);
  });
  return tasks;
}
function matchesTask(h, verbs, objects) {
  const text = norm([h.title, h.desc].join(" "));
  const has = (k) => k.split(",").some((w) => text.includes(w));
  return has(verbs) && (!objects || has(objects));
}
function coverage(add) {
  for (const [title, verbs, objects] of caseTasks()) {
    const found = all().some((h) => matchesTask(h, verbs, objects));
    add(1, found, "HU sobre " + title);
  }
}

// Beneficio, condición, acción y resultado para cada requisito del enunciado.
const examples = [
  [
    "elegir un horario compatible|no hay turnos libres|elijo la fecha y especialidad|veo un aviso de falta de disponibilidad",
    "asegurar mi turno|dos personas eligen la misma hora|ambas confirman|solo la primera recibe la reserva con fecha y médico",
    "liberar un turno que ya no usaré|tengo una cita vigente|la cancelo|el horario queda disponible para otra persona",
    "recordar las indicaciones|tengo varias consultas|abro mi historial|veo primero mi visita más reciente",
    "llevar la receta a la farmacia|hay una receta en mi consulta|la descargo|recibo el PDF correspondiente a esa visita",
  ],
  [
    "elegir un horario compatible|un curso no tiene vacantes|consulto su turno|aparece como completo",
    "asegurar mi vacante|ya estoy inscrito|repito la matrícula|no se consume otra plaza",
    "liberar mi vacante|aún no empezó el curso|anulo la matrícula|se libera una plaza",
    "saber qué cursos aprobé|tengo notas de varios cursos|selecciono uno|veo las notas de ese curso",
    "acreditar mis estudios|mi nota es 11 sobre 20|descargo el certificado|aparecen mi nombre y el curso",
  ],
  [
    "alojar a toda mi familia|una habitación solo está libre una noche|busco dos noches|esa habitación queda fuera",
    "garantizar mi estancia|la habitación está libre|confirmo la reserva|recibo un código y esas fechas se bloquean",
    "adaptarme al cambio de vuelo|las nuevas fechas están ocupadas|intento cambiar mi reserva|se conservan las fechas iniciales",
    "comer sin salir del hotel|tengo una estancia de tres días|pido desayuno para dos el primer día|solo se registran dos desayunos en esa fecha",
    "llegar al hotel desde el aeropuerto|falta la hora de llegada|solicito el traslado|se me pide completar la hora",
  ],
  [
    "elegir la función|una sesión ya comenzó|consulto la cartelera del día|no aparece esa sesión",
    "sentarme con mi acompañante|una butaca está ocupada|abro el plano|se distingue de las libres y no puedo elegirla",
    "ingresar a la función|elegí dos asientos libres|confirmo la compra|recibo dos códigos y nadie más puede comprar esas plazas",
    "evitar la cola|hay bebidas disponibles|pido dos grandes|el pedido indica tamaño grande y cantidad dos",
    "comparar alternativas|un combo está agotado|consulto las opciones|se indica su falta de disponibilidad antes de confirmar",
  ],
  [
    "planear mi semana|hay clases de varias disciplinas|filtro por una disciplina|veo sus horarios, instructores y cupos",
    "asegurar mi plaza|la clase está llena|intento reservar|se rechaza la reserva",
    "liberar mi plaza|la clase aún no empieza|cancelo mi reserva|queda un cupo adicional",
    "llevar un registro personal|estoy registrando una medición|introduzco cero kilos|el registro se rechaza",
    "comparar mis mediciones|hay registros de varios meses|selecciono un mes|el gráfico presenta las mediciones de ese mes",
  ],
  [
    "encontrar una novela sin recordar el título|hay coincidencias|escribo parte del apellido|veo títulos, precios y existencias",
    "preparar mi pedido|hay existencias|agrego un ejemplar|el total aumenta en su precio",
    "descartar una edición|hay dos libros|quito uno|el otro permanece y se actualiza el importe",
    "organizar la recepción|el pedido salió del almacén|consulto el envío|aparece en camino",
    "recibir el pedido en el lugar correcto|el envío ya salió|intento editar la dirección|se bloquea el cambio",
  ],
  [
    "comparar precios y horarios|no quedan plazas|busco por origen, destino y fecha|la salida aparece agotada",
    "viajar con mi acompañante|solo queda un asiento|pido dos pasajes|se rechaza toda la compra",
    "ajustar un viaje individual|faltan más de seis horas y hay plazas|cambio uno de dos pasajes|el otro conserva su fecha",
    "agilizar el embarque|ya registré dos maletas|intento añadir una tercera|se rechaza la nueva pieza",
    "identificar mis maletas|registré dos piezas|descargo las etiquetas|cada una tiene un código distinto",
  ],
  [
    "distinguir mis autos|la placa ya existe|la registro en minúsculas|no se crea un duplicado",
    "comparar los costos|hay un presupuesto|lo consulto|veo repuestos y mano de obra por separado",
    "controlar mis gastos|aprobé un importe|el taller cambia el precio|se exige otra autorización",
    "organizar el recojo|faltan piezas|consulto el trabajo|se indica que espera piezas",
    "recoger mi auto|el trabajo está terminado|descargo la orden|veo la placa y el número de servicio",
  ],
  [
    "elegir el almuerzo|un plato se agotó|consulto el menú|lo veo sin opción de pedirlo",
    "adaptar cada porción|pedí dos platos iguales|quito la cebolla de uno|la indicación solo aparece en esa porción",
    "enviar mi orden a cocina|revisé cantidades y total|pulso confirmar dos veces seguidas|se crea un único pedido",
    "evitar esperas|la franja ya tiene diez pedidos|intento elegirla|no admite otro pedido",
    "retirar mi almuerzo|el código ya se utilizó|lo presento otra vez|el personal recibe un rechazo",
  ],
  [
    "separar los datos de mis animales|introduzco una fecha de nacimiento futura|guardo la ficha|el sistema rechaza la fecha",
    "verificar las dosis antes de viajar|tengo dos gatos|consulto uno|solo veo sus vacunas con nombres y fechas",
    "no olvidar la próxima dosis|activé los avisos|faltan tres días para la vacuna|recibo el recordatorio",
    "evitar el traslado de mi mascota|mi dirección queda fuera de cobertura|solicito atención|se rechaza la visita",
    "adaptar la visita a mi horario|tengo una visita confirmada|elijo otra hora sin confirmarla|mantengo la hora inicial",
  ],
  [
    "informar el costo al comprador|he indicado origen y destino|cotizo con peso cero|se rechaza la solicitud",
    "identificar cada envío|completé los datos del destinatario|emito la guía|obtengo un número único",
    "corregir un envío erróneo|el paquete ya fue recogido|intento anular la guía|se impide la anulación",
    "informar al comprador|tengo una guía válida|consulto su número|veo el lugar del último movimiento",
    "acreditar la recepción|el paquete figura entregado|descargo la constancia|incluye fecha y hora de entrega",
  ],
  [
    "encontrar una bicicleta cercana|hay una estación cerrada|consulto el mapa|esa estación figura cerrada",
    "iniciar mi recorrido|ya tengo un alquiler activo|escaneo otro código|no se abre un segundo alquiler",
    "detener el cobro al devolver la bicicleta|el alquiler está activo|la base confirma la devolución|se detiene el contador",
    "conocer mis tiempos|tengo viajes registrados|consulto la semana|veo duración, origen y destino de cada recorrido",
    "solicitar el incentivo universitario|hay un viaje abierto|descargo el resumen mensual|solo incluye viajes terminados",
  ],
  [
    "encontrar una actividad adecuada|un taller ya terminó|filtro por disciplina y nivel|no aparece el taller finalizado",
    "asegurar mi cupo|hay vacantes|confirmo mi inscripción|recibo la confirmación",
    "conocer mi turno|ya estoy en espera|intento apuntarme otra vez|conservo mi posición sin duplicados",
    "evitar compras innecesarias|tengo sesiones distintas|selecciono una|veo la lista de esa sesión",
    "preparar los dibujos en casa|mi inscripción está en espera|intento descargar una plantilla|se deniega el acceso",
  ],
];
const extraExamples = [
  [
    "conservar mis datos|el correo ya existe|intento registrarme|recibo un aviso y no se duplica la cuenta",
    "retomar mis gestiones|mi cuenta existe|ingreso una contraseña incorrecta|se impide el acceso",
  ],
  [
    "evitar trámites en caja|he revisado el importe|el banco rechaza el pago|el saldo queda pendiente",
    "acreditar el pago|el banco aprobó la operación|descargo el comprobante|el PDF indica fecha, importe y número de operación",
  ],
  [
    "planificar el próximo mes|hay registros en varios meses|selecciono un mes|el informe incluye únicamente ese periodo",
  ],
  [
    "dejar constancia del problema|describí el incidente|envío el reclamo|recibo un número de seguimiento",
    "saber si debo esperar|mi reclamo está en revisión|consulto su número|veo el estado en revisión",
  ],
];
function solutionRows() {
  const roles = [
    "paciente",
    "estudiante",
    "huésped",
    "espectador",
    "socio",
    "lector",
    "pasajero",
    "conductor",
    "comensal",
    "dueño de mascota",
    "remitente",
    "ciclista",
    "participante",
  ];
  return caseTasks().map(([action, verbs, objects], i) => {
    const base = s.num === 1 ? 3 : 5;
    let group = i === 0 ? 0 : i < 3 ? 1 : 2,
      slot = i,
      extra = -1;
    if (i >= base) {
      slot = i - base;
      for (const [j, g] of s.groups.entries()) {
        extra = extras.indexOf(g);
        if (extra < 0) continue;
        if (slot < extraExamples[extra].length) {
          group = j;
          break;
        }
        slot -= extraExamples[extra].length;
      }
    }
    const [benefit, given, when, then] = (
      extra < 0 ? examples[s.id][slot] : extraExamples[extra][slot]
    ).split("|");
    const actor = extra === 2 ? "administrador" : roles[s.id];
    const title =
      action
        .replace("registrarse", "registrarme")
        .replace("matricularse", "matricularme")
        .replace("inscribirse", "inscribirme")
        .replace(/\bsu(s?)\b/g, "mi$1") +
      (extra === 2 ? " de " + narratives[s.id][4] : "");
    const [priority, pts] =
      extra < 0
        ? [
            [4, 5],
            [4, 8],
            [3, 5],
            [2, 3],
            [2, 3],
          ][slot]
        : [
            [
              [4, 3],
              [4, 3],
            ],
            [
              [3, 8],
              [2, 3],
            ],
            [[1, 5]],
            [
              [2, 3],
              [1, 2],
            ],
          ][extra][slot];
    return {
      code: "HU-" + two(i),
      group,
      title: title[0].toUpperCase() + title.slice(1),
      desc: "Como " + actor + ", quiero " + title + " para " + benefit + ".",
      criteria:
        "Dado que " + given + ", cuando " + when + ", entonces " + then + ".",
      priority,
      pts,
      match: all().findIndex((h) => matchesTask(h, verbs, objects)),
    };
  });
}
function compareHU(index) {
  const h = all()[index];
  if (!h)
    return "<p>No se detectó una coincidencia. Si usaste otras palabras, selecciona tu historia.</p>";
  return (
    "<p><b>" +
    esc(h.code) +
    " · " +
    esc(h.title) +
    "</b></p><p>" +
    esc(h.desc || "Sin descripción") +
    "</p><p>" +
    esc(h.criteria || "Sin criterio") +
    "</p><p>Prioridad " +
    Number(h.priority) +
    " · " +
    Number(h.pts) +
    " PT · " +
    (h.sprint ? "Sprint " + Number(h.sprint) : "Pendiente") +
    "</p>"
  );
}
function planWalk(rows, speed) {
  const pending = rows.slice().sort(byPriority);
  let left = speed,
    step = 1,
    out = "";
  while (pending.length) {
    const index = pending.findIndex(
      (h) => h.priority === pending[0].priority && Number(h.pts) <= left,
    );
    if (index < 0) {
      if (left === speed)
        return (
          out +
          '<p class="bad">' +
          esc(pending[0].code) +
          " requiere más de " +
          speed +
          " PT. Divide la historia antes de continuar.</p>"
        );
      out +=
        "<p>Quedan " +
        Number(left.toFixed(4)) +
        " PT. Ninguna HU pendiente de prioridad " +
        Number(pending[0].priority) +
        " cabe. Abre el sprint " +
        ++step +
        " con " +
        speed +
        " PT.</p>";
      left = speed;
      continue;
    }
    const [h] = pending.splice(index, 1);
    const before = left;
    left = Number((left - Number(h.pts)).toFixed(4));
    out +=
      '<div class="assignment"><b>Sprint ' +
      step +
      " · " +
      esc(h.code) +
      " · P" +
      Number(h.priority) +
      "</b><span>" +
      before +
      " − " +
      Number(h.pts) +
      " = " +
      left +
      " PT libres</span></div>";
  }
  const [people, weeks, , , , cost] = s.params;
  return (
    out +
    "<p><b>Plan con historias completas</b> · " +
    step +
    " sprint(s) · " +
    step * weeks +
    " semanas · S/ " +
    step * weeks * people * cost +
    ".</p>"
  );
}
function caseSolution() {
  const isRight = (i) => {
    const val = String(s.answers[i] ?? "")
      .trim()
      .replace(",", ".");
    return val !== "" && Math.abs(Number(val) - mine[i]) < 0.00001;
  };
  const rows = solutionRows(),
    [values, form] = calc(rows),
    [mine, studentSteps] = calc();
  const clues = [narratives[s.id][1], narratives[s.id][2], narratives[s.id][3]];
  const extraClues = [
    "Conservar datos y retomar gestiones requiere identificar al usuario.",
    "Pagar y acreditar una operación forman parte del mismo cobro.",
    "El equipo necesita resumir la actividad de cada mes para planificar el siguiente.",
    "Enviar un reclamo y consultar su estado permite seguir el problema hasta su resolución.",
  ];
  const notes = [
    "Suma los PT de las HU, sin sumar prioridades.",
    "Multiplica semanas, días laborables y personas.",
    "Divide por los días-persona acordados por PT.",
    "Aplica la disponibilidad una sola vez.",
    "Redondea hacia arriba para obtener el mínimo teórico.",
    "Multiplica los sprints por las semanas de cada uno.",
    "Multiplica semanas, personas y tarifa semanal.",
  ];
  return `<section class="lesson solution"><div class="line"></div><h2>Solución paso a paso · ${s.name}</h2>
 <p>Esta es una propuesta. Puedes agrupar las acciones de otra manera y elegir otros puntos o prioridades. La nota de cálculos usa tus HU.</p>
 <h3>1. Del relato a las épicas</h3>
 ${s.groups
   .map(
     (g, i) =>
       `<details class="note" ${i === 0 ? "open" : ""}><summary>EP-${two(i)} · ${g.split("|")[0]}</summary><p>${extraClues[extras.indexOf(g)] || clues[i]}</p><p><b>Acciones relacionadas</b> · ${rows
         .filter((h) => h.group === i)
         .map((h) => h.title)
         .join(" · ")}</p></details>`,
   )
   .join("")}
 <details><summary>Ver mis épicas</summary>${s.eps.map((e, i) => "<p><b>EP-" + two(i) + " · " + esc(e.name) + "</b> " + esc(e.desc) + "</p>").join("")}</details>
 <h3>2. Compara cada historia</h3><p>Busca el rol, la acción y el beneficio. Después comprueba si tu criterio describe una condición, una acción y un resultado observable. Las coincidencias sugeridas usan palabras clave.</p>
 ${rows
   .map(
     (
       h,
       i,
     ) => `<details class="box" ${i === 0 ? "open" : ""}><summary>${h.code} · ${h.title}</summary><p><b>EP-${two(h.group)} · Prioridad ${h.priority} · ${h.pts} PT</b></p><p>${h.desc}</p><p>${h.criteria}</p>
 <label>Comparar con mi HU<select onchange="this.parentElement.nextElementSibling.innerHTML=compareHU(Number(this.value))"><option value="-1">Elige una historia</option>${all()
   .map(
     (m, j) =>
       '<option value="' +
       j +
       '" ' +
       (h.match === j ? "selected" : "") +
       ">" +
       esc(m.code) +
       " · " +
       esc(m.title) +
       "</option>",
   )
   .join(
     "",
   )}</select></label><div class="note">${compareHU(h.match)}</div></details>`,
   )
   .join("")}
 <h3>3. Ordena el backlog</h3><p>Empieza por prioridad 4. A igual prioridad puedes cambiar el orden. Los PT indican dificultad.</p>${backlog(rows.slice())}
 <h3>4. Calcula con los datos del caso</h3>
 ${names.map((name, i) => `<div class="note"><b>${name}</b><p>${notes[i]}</p><p>Ejemplo · ${form[i]} = <b>${values[i]}</b></p><p>Con tus HU · ${esc(studentSteps[i])} = <b>${mine[i]}</b></p><p class="${isRight(i) ? "good" : "bad"}">${isRight(i) ? "✓ Correcto" : "✗ Revisa este paso"} · Escribiste ${esc(s.answers[i] || "—")}</p></div>`).join("")}
 <h3>5. Distribuye las historias</h3><p>Usa ${values[3]} PT por sprint. Resta cada HU completa. Si ninguna de la prioridad actual cabe, abre otro sprint. Por eso el plan puede superar el mínimo teórico.</p>
 <details open><summary>Reparto del ejemplo</summary>${planWalk(rows, values[3])}</details>
 <details><summary>Posible reparto con mis propias HU</summary>${planWalk(all(), mine[3])}</details>
 <p>Tu distribución se evalúa por las reglas del ejercicio. Puede haber varios repartos correctos.</p></section>`;
}

const previous = historyList.find((x) => x.start === s.start);
if (s.step === 4 && previous && !previous.snapshot) {
  previous.snapshot = structuredClone(s);
  try {
    localStorage.agilHistory = JSON.stringify(historyList);
  } catch {}
}
draw();
setInterval(tick, 1000);

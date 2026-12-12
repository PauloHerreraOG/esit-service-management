const stages = [
  "Inicio",
  "Solicitud",
  "Confirmación",
  "En ejecución",
  "Cierre",
];
const profiles = ["Cliente", "Ventas", "Gerencia", "Trabajador"];
const data = [
  [
    [
      "¿Qué necesitas?",
      "Puedes elegir varios servicios sin registrarte o pedir que una asesora te llame.",
      "Servicios|Sin elegir",
      "Solicitud|Sin enviar",
    ],
    [
      "Bandeja de entrada",
      "Registra el primer pedido que llegue por correo o teléfono.",
      "Clientes|0",
      "Solicitudes|0",
    ],
    [
      "Panel inicial",
      "Aún no hay actividad. Antes de confirmar ventas se revisarán las reservas previas.",
      "Órdenes|0",
      "Eventos activos|0",
    ],
    [
      "Mi agenda",
      "Aquí aparecerán las órdenes que te asigne gerencia.",
      "Asignaciones|0",
      "Retiros|0",
    ],
  ],
  [
    [
      "Tu pedido llegó a ESIT",
      "Grupo Mirador solicita interpretación y streaming para el 16 de diciembre.",
      "Solicitud|SOL-014",
      "Estado|Por revisar",
    ],
    [
      "Primer pedido recibido",
      "Contacta a Grupo Mirador para confirmar el horario de montaje.",
      "Contacto|foro@example.com",
      "Asistentes en sala|80",
    ],
    [
      "Primera solicitud",
      "Ventas atiende la consulta. La reserva se revisará antes de confirmar.",
      "Clientes|1",
      "Órdenes confirmadas|0",
    ],
    [
      "Sin asignaciones",
      "Ventas todavía está coordinando el pedido.",
      "Servicios asignados|0",
      "Retiros|0",
    ],
  ],
  [
    [
      "Horario confirmado",
      "La asesora actualizó el montaje. Puedes consultar el resumen y pedir ayuda.",
      "Montaje|15 dic · 17:00",
      "Foro|16 dic · 10:00",
    ],
    [
      "Acuerdo registrado",
      "La solicitud SOL-014 se convirtió en una orden después de validar el cambio de horario.",
      "Orden|OS-0241",
      "Asistentes|80",
    ],
    [
      "Revisión de inventario",
      "Pablo propone diez receptores adicionales. Hay veinte libres antes de aprobar el respaldo.",
      "Reserva inicial|80",
      "Pendientes de aprobación|10",
    ],
    [
      "Validación técnica",
      "La plantilla del foro sugiere llevar repuestos. Tu propuesta está en revisión.",
      "Orden|OS-0241 · v1",
      "Respaldo solicitado|10 receptores",
    ],
  ],
  [
    [
      "Tu foro está en curso",
      "La interpretación y la transmisión comenzaron después de las pruebas.",
      "Inicio|10:00",
      "Fin previsto|12:30",
    ],
    [
      "Seguimiento del foro",
      "El cliente puede comunicarse por teléfono, WhatsApp o correo.",
      "Cliente|Grupo Mirador",
      "Estado|En ejecución",
    ],
    [
      "Recursos en uso",
      "Se aprobaron los diez receptores extra. Otros eventos ocupan 300 de las 400 unidades.",
      "Foro · v2|90 receptores",
      "Libres|10 receptores",
    ],
    [
      "Operación en sala",
      "Montaje y pruebas completados. La evidencia está vinculada a la orden.",
      "Maletas A y B|50 + 40",
      "Próxima tarea|Desmontaje",
    ],
  ],
  [
    [
      "Servicio finalizado",
      "Puedes evaluar la atención o consultar la respuesta de gerencia a tu queja.",
      "Orden|OS-0241 · Cerrada",
      "Queja Q-007|Resuelta",
    ],
    [
      "Historial del cliente",
      "El servicio queda disponible como referencia para el siguiente pedido.",
      "Cliente|Grupo Mirador",
      "Servicios realizados|1",
    ],
    [
      "Informe de cierre",
      "La devolución quedó conforme. Gerencia atendió por separado la queja sobre el aviso de horario.",
      "Devolución|90 de 90",
      "Queja Q-007|Resuelta",
    ],
    [
      "Retorno confirmado",
      "El almacén recibió los equipos. La recomendación sobre el audio queda en la ficha de la sala.",
      "Cabinas devueltas|1 de 1",
      "Faltantes|0",
    ],
  ],
];
let stage = 0,
  profile = 0;
const el = (id) => document.getElementById(id);
function options(id, labels, select) {
  labels.forEach((label, index) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => {
      select(index);
      render();
    };
    el(id).append(button);
  });
}
const pictures = [...document.querySelectorAll(".shots img")];
function showDetail(html) {
  el("detail").innerHTML =
    '<button class="dismiss" onclick="this.parentNode.close()">Cerrar ×</button>' +
    html;
  el("detail").showModal();
}
function zoom(i) {
  const pic = pictures[i];
  showDetail(
    '<img class="fullpic" alt="' +
      pic.alt +
      '" src="' +
      pic.src +
      '"><p>' +
      pic.alt +
      " · Imagen generada con IA</p>",
  );
}
const messages = [
  [
    "¿Puedo pedir ayuda sin crear una cuenta?",
    "Sí. Podemos registrar tu solicitud por teléfono o correo.",
  ],
  [
    "¿El público en línea necesita interpretación?",
    "Sí, en español e inglés, igual que en la sala.",
  ],
  [
    "¿Podrían instalar a las 17:00?",
    "Sí, actualizamos el horario del 15 de diciembre.",
  ],
  ["¿Ya empezó la transmisión?", "Sí, comenzó a las 10:00 con interpretación."],
  [
    "¿Dónde consulto mi queja?",
    "En el seguimiento Q-007 encontrarás la respuesta de gerencia.",
  ],
];
function chat() {
  const internal = profile > 1;
  let [a, b] = internal
    ? [
        [
          "¿Cómo se registrará un montaje?",
          "Desde cada orden, con una foto y el nombre del responsable.",
        ],
        [
          "¿Tenemos ya una orden?",
          "Ventas está revisando la solicitud. Aún no se asignó el montaje.",
        ],
        [
          "Sugiero 10 receptores de respaldo. ¿Podemos sumarlos?",
          "Estoy verificando las reservas. Mantén la lista original hasta la aprobación.",
        ],
        [
          "Cabina lista. Adjunto la foto del montaje.",
          "Recibido. Queda registrada en la orden OS-0241.",
        ],
        [
          "Se devolvieron los 90 receptores.",
          "Inventario conforme. Gracias por la recomendación sobre el audio.",
        ],
      ][stage]
    : messages[stage];
  showDetail(
    "<small>Conversación ilustrativa</small><h3>" +
      (internal ? "Canal interno" : "Atención comercial") +
      '</h3><div class="bubble"><b>' +
      (internal ? "Coordinación técnica" : "Cliente") +
      "</b><br>" +
      a +
      '</div><div class="bubble reply"><b>' +
      (internal ? "Gerencia" : "Asesora") +
      "</b><br>" +
      b +
      "</div><p>Ejemplo sin envío de mensajes.</p>",
  );
}
const roleNotes = [
  "El cliente puede pedir ayuda y consultar los acuerdos sin ver las notas internas.",
  "La asesora reúne los pedidos y deja constancia de lo que confirma el cliente.",
  "La gerente comprueba las reservas y decide si autoriza cambios en la orden.",
  "El técnico registra avances desde el celular. Si un compañero le envía la foto por WhatsApp, puede indicar quién instaló y quién adjuntó la evidencia.",
];
function render() {
  for (const [id, v] of [
    ["etapas", stage],
    ["perfiles", profile],
  ])
    Array.from(el(id).children).forEach((b, i) =>
      b.setAttribute("aria-pressed", i === v),
    );
  const [title, desc, ...fields] = data[stage][profile];
  const pic =
    profile === 3
      ? [1, 0, 0, 3, 2][stage]
      : profile === 2
        ? [0, 1, 0, 2, 1][stage]
        : 3;
  const photo =
    '<button class="cover" onclick="zoom(' +
    pic +
    ')" aria-label="Ampliar imagen de ejemplo"><img alt="" src="' +
    pictures[pic].src +
    '"><span>' +
    (stage === 3 && profile === 3
      ? "Montaje · Foto de ejemplo"
      : "Imagen ilustrativa") +
    " ＋</span></button>";
  const facts = fields
    .map((f) => {
      const [k, v] = f.split("|");
      return (
        '<div class="stat"><span>' +
        k +
        "</span><strong>" +
        v +
        "</strong></div>"
      );
    })
    .join("");
  let widget = "";
  if (profile === 0)
    widget = [
      "Interpretación · Streaming",
      "Revisión de ventas",
      "Horario confirmado",
      "Transmisión en vivo",
      "Evaluación y atención",
    ][stage];
  if (profile === 1)
    widget = [
      "Sin pedidos pendientes",
      "Responder a Grupo Mirador",
      "17:00 · Horario corregido",
      "Cliente atendido",
      "Ficha de cliente actualizada",
    ][stage];
  if (profile === 2)
    widget = [
      "Inventario por registrar",
      "Verificación de existencias",
      "380 de 400 reservados",
      "390 de 400 reservados",
      "90 de 90 devueltos",
    ][stage];
  if (profile === 3)
    widget = [
      "Agenda sin tareas",
      "A la espera de asignación",
      "Revisar maletas A y B",
      "Pruebas completadas",
      "Retorno registrado",
    ][stage];
  const view = el("vista");
  view.innerHTML =
    '<div class="mock"><div class="topline"><b>esit.</b><span>' +
    ["Mi portal", "Bandeja comercial", "Panel de gerencia", "Mi jornada"][
      profile
    ] +
    "</span><strong>" +
    ["GM", "AC", "GG", "PH"][profile] +
    '</strong></div><div class="cols"><div class="snap">' +
    photo +
    (profile > 1 && stage >= 3
      ? '<div class="thumbs">' +
        pictures
          .map(
            (p, i) =>
              '<button aria-label="Ampliar ' +
              p.alt +
              '" onclick="zoom(' +
              i +
              ')"><img src="' +
              p.src +
              '" alt=""></button>',
          )
          .join("") +
        "</div>"
      : "") +
    '</div><div class="content"><small>' +
    stages[stage] +
    " · " +
    (stage > 1 ? "OS-0241" : stage ? "SOL-014" : "Vista previa") +
    "</small><h3>" +
    title +
    '</h3><div class="stats">' +
    facts +
    '</div><div class="track"><i style="width:' +
    (profile === 2 && stage === 2
      ? 95
      : profile === 2 && stage === 3
        ? 97.5
        : stage * 25) +
    '%"></i></div><b>' +
    widget +
    '</b><div class="actions"><button onclick="chat()">' +
    (profile > 1 ? "Ver chat interno" : "Chat con asesora") +
    '</button><button id="more">' +
    (stage === 4
      ? "Ver cierre"
      : profile === 3
        ? "Ver tareas"
        : profile === 2
          ? "Ver inventario"
          : profile === 1
            ? "Ver bandeja"
            : "Ver servicios") +
    '</button></div></div></div></div><div class="guide"><b>' +
    profiles[profile] +
    "</b><div>" +
    desc +
    " " +
    roleNotes[profile] +
    "</div></div>";
  el("more").onclick = () =>
    showDetail(
      "<small>" +
        profiles[profile] +
        " · " +
        stages[stage] +
        "</small><h3>" +
        el("more").textContent +
        "</h3><p>" +
        (stage === 4
          ? [
              "Puedes evaluar el servicio y revisar el caso Q-007 desde tu portal.",
              "El servicio se conserva como referencia para un próximo pedido.",
              "Retorno completo de 90 receptores y una cabina. La queja Q-007 se atendió por separado.",
              "Cierre conforme. Guardar la recomendación de probar ambos idiomas antes de emitir.",
            ][profile]
          : [
              "Elige traducción, interpretación, doblaje y subtítulos, edición, equipamiento o streaming. Para el foro se combinan interpretación y streaming.",
              stage === 0
                ? "Cuando llegue el primer pedido, podrás registrarlo por teléfono, correo o web."
                : "Grupo Mirador · 16 dic · 80 asistentes. Revisar disponibilidad, confirmar el horario y conservar los cambios.",
              stage < 2
                ? "Las existencias se verifican antes de confirmar el servicio."
                : stage === 2
                  ? "400 en total − 300 de otros eventos − 80 del foro = 20 disponibles. Solicitud pendiente de 10 adicionales."
                  : "Maleta A · 50 receptores. Maleta B · 40 receptores. Otros eventos · 300. Disponibles · 10.",
              stage < 2
                ? "Las tareas aparecen al asignar una orden."
                : stage === 2
                  ? "Validar plantilla, revisar la sala y solicitar repuestos antes del retiro."
                  : "Montaje y pruebas registrados. Al finalizar, desmontar, cargar y verificar la devolución.",
            ][profile]) +
        "</p>",
    );
  el("counter").textContent = stage + 1 + " de 5";
  el("prev").disabled = !stage;
  el("next").textContent = stage === 4 ? "Reiniciar" : "Siguiente →";
}
options("etapas", stages, (i) => (stage = i));
options("perfiles", profiles, (i) => (profile = i));
el("prev").onclick = () => {
  stage = Math.max(0, stage - 1);
  render();
};
el("next").onclick = () => {
  stage = (stage + 1) % 5;
  render();
};
render();

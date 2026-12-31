export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "¿Con qué tipo de empresas trabajan?",
    answer:
      "Con pymes y empresas de servicios, comercio e industria. También con startups en etapa temprana.",
  },
  {
    question: "¿Cómo usan la inteligencia artificial en sus proyectos?",
    answer:
      "En el desarrollo, para escribir código, documentar y revisar. En lo que entregamos al cliente, solo cuando el proceso lo justifica. Cada entrega pasa por revisión de una persona antes de llegar a producción.",
  },
  {
    question: "¿Trabajan con clientes fuera de Chile?",
    answer:
      "Sí. Trabajamos de forma remota, con reuniones en español y documentación en inglés. La ubicación del cliente no cambia el precio.",
  },
  {
    question: "¿Cuánto demora un proyecto típico?",
    answer:
      "Un sitio corporativo, entre 4 y 6 semanas. Una aplicación a medida, entre 8 y 16. El plazo queda fijado en la propuesta.",
  },
  {
    question: "¿Cómo empezamos?",
    answer:
      "Por el formulario o por WhatsApp. Agendamos una llamada de veinte minutos. Si hay acuerdo, enviamos la propuesta por escrito en menos de 24 horas.",
  },
  {
    question: "¿Qué incluye el diagnóstico de sistema?",
    answer:
      "Cinco días hábiles, $500.000 + IVA. Revisamos código, dependencias, accesos, infraestructura y costos; entregamos un informe técnico con evidencia, un resumen ejecutivo de dos páginas, un plan de 90 días y una reunión de 45 minutos. Si después contratas el proyecto, el diagnóstico se descuenta.",
  },
  {
    question: "¿Ofrecen monitoreo mensual?",
    answer:
      "Sí. Monitoreo de seguridad y privacidad desde $99.000 + IVA/mes, y monitoreo de precios y stock desde $150.000 + IVA/mes. Incluye línea base, alertas de cambios e informe mensual.",
  },
  {
    question: "¿Trabajan con IA local?",
    answer:
      "Sí. Corremos modelos en la máquina del cliente cuando el dato no puede salir: clínicas, abogados, contadores o información sensible. Medimos el costo por token y dejamos la operación documentada.",
  },
  {
    question: "¿Cómo cobran?",
    answer:
      "Precios en pesos chilenos, + IVA. 50% al inicio y 50% contra entrega. El alcance y el precio quedan por escrito antes de empezar; lo que no está en el alcance se cotiza aparte.",
  },
];

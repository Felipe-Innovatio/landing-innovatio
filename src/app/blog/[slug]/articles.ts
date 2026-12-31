import { blogArticles } from "@/content/blog-meta";

function meta(slug: string) {
  const a = blogArticles.find((x) => x.slug === slug);
  if (!a) throw new Error(`Artículo sin metadatos: ${slug}`);
  return {
    title: a.title,
    description: a.description,
    date: a.date,
    readTime: a.readTime,
    category: a.category,
  };
}

export const articles: Record<string, { title: string; description: string; date: string; readTime: string; category: string; content: string }> = {
  "pagar-menos-correr-local-guia-2026": {
    ...meta("pagar-menos-correr-local-guia-2026"),
    content: `<h2 id="ventajas-hoy">Las ventajas de correr IA local hoy</h2>

<blockquote>
<p><strong>Las cifras clave</strong> (precios de diciembre de 2026; pesos chilenos salvo que diga US$).</p>
<ul>
  <li><strong>Luz:</strong> $77 a $516 por millón de tokens de salida en la 3090, según el modelo, solo GPU y a $238/kWh. El detalle está en <a href="/blog/rtx-3090-ia-local-mediciones-reales#consumo">consumo y costo</a>.</li>
  <li><strong>Tarjeta:</strong> unos $1,72 millones usada; amortizada a tres años y 8 horas diarias suma $611 por millón con el MoE de 35B.</li>
  <li><strong>API abierta:</strong> Qwen4-35B-A3B en Qwen Cloud, US$0,06 de entrada y US$0,36 de salida por millón, unos $365.</li>
  <li><strong>API frontera:</strong> US$1,50 a US$2 de entrada y US$7,50 a US$10 de salida, entre $7.603 y $10.138.</li>
  <li><strong>Veredicto:</strong> tarjeta propia si los datos no pueden salir o la máquina trabaja muchas horas; API para poco uso o tareas muy difíciles. Las alternativas están en <a href="#precios-diciembre-2026">la tabla de hardware</a> y los casos en <a href="#ejemplos">cuatro ejemplos</a>.</li>
</ul>
</blockquote>

<p>Correr un modelo en hardware propio cumplió una promesa que hace dos años sonaba exagerada. Nuestra máquina de pruebas (una RTX 3090 de 24 GB) mueve un MoE de 35 mil millones de parámetros a 115 tokens por segundo y un denso de 30 mil millones a 48. Con esas cifras ya se puede reemplazar una parte de la factura de API por hardware propio en varios procesos de una empresa chica, aunque no en todos. Vale la pena mirar las ventajas con números y también lo que cuestan.</p>

<p>La Ley 21.719 de Protección de Datos Personales regirá desde el 15 de octubre de 2027: la Ley 21.855, publicada el 23 de noviembre de 2026, postergó la fecha original del 1 de diciembre de 2026. Hasta entonces se aplica la Ley 19.628. Si una empresa maneja fichas clínicas, contratos, liquidaciones o datos de clientes y pega ese texto en una API extranjera, tiene que responder por una transferencia internacional; si el modelo corre en su propio servidor, el dato no sale de la red y el problema baja a discos, accesos y respaldos, cosas que ya sabe administrar.</p>

<p>La cuenta de la luz es la que más gente mira primero. En nuestra RTX 3090 medimos cuánto cuesta generar un millón de tokens de salida: entre $77 y $516 según el modelo, contando solo la GPU y con la tarifa de $238 por kWh de Enel Distribución (noviembre de 2026). Contra los modelos frontera por API, que en diciembre se listaban entre US$1,50 y US$2 por millón de entrada y entre US$7,50 y US$10 por millón de salida (aitokenprice, 23 de diciembre de 2026), la diferencia es enorme. Contra un modelo abierto servido por API, menos: Qwen Cloud cobraba US$0,06 de entrada y US$0,36 de salida por millón por Qwen4-35B-A3B (4 de diciembre de 2026). La tarjeta no está en esa cuenta y por eso va aparte más abajo. Con dos horas de uso al día, el ahorro no alcanza a pagarla.</p>

<p>Los precios de la nube se movieron en contra este año. Arrendar una B200 pasó de una mediana cercana a US$5,20 por hora en enero a US$8,75 en diciembre (VRAMfarm, 15 de diciembre de 2026), y las APIs también suben tarifas o retiran versiones. Un modelo bajado al disco sigue respondiendo igual en marzo, y sigue andando si se corta internet o si el proveedor cambia de criterio.</p>

<p>El control es más difícil de medir, pero pesa. Los pesos abiertos se pueden cuantizar a 4 bits, ajustar con datos propios y guardar en el mismo repositorio que el resto del proyecto; las conversaciones y los documentos que se pegan en el prompt quedan en la máquina, no en el panel de un tercero.</p>

<p>La calidad de los modelos abiertos fue lo que volvió práctico todo esto. En una prueba nuestra con 20 problemas difíciles de AtCoder del set LiveCodeBench, Muse Glimmer 1.5 30B resolvió 13 y Qwen4, 5 (24 de diciembre de 2026). En lo más difícil, los modelos frontera de la nube siguen arriba. Para clasificar correos, sacar datos de facturas, resumir actas o dejar un agente trabajando de noche, un modelo de 30 a 35 mil millones a 4 bits alcanza sin problemas.</p>

<p>Tampoco es una historia gratis. La tarjeta se compra, calienta, consume y hay que actualizar el motor cada tanto; si nadie la usa, igual ocupa un lugar y gasta en reposo. Volvemos a ese costo más abajo, porque es el que decide si conviene o no.</p>

<p>Esta guía es la primera de la serie «Pagar menos para correr local». La medición completa de la RTX 3090, con tokens por segundo, VRAM y consumo, está en <a href="/blog/rtx-3090-ia-local-mediciones-reales">RTX 3090 para IA local: mediciones reales en una máquina de 24 GB</a>.</p>

<h2 id="modelos-y-api">Qué modelos son estos y cómo se comparan con una API</h2>

<p>Un modelo de lenguaje es, en el fondo, un archivo de pesos: decenas de miles de millones de números que, dado un texto de entrada, calculan cuál es el token más probable que sigue. Cuando esos pesos se publican con licencia abierta (Qwen4-35B-A3B, de Alibaba, salió el 4 de diciembre de 2026 bajo Apache 2.0; Muse Glimmer 1.5, de Meta Superintelligence Labs, el 18 de diciembre), cualquiera los descarga y los corre en su equipo. Los modelos de API son los que viven solo en los servidores de un proveedor: se les llama por internet y se paga por token. Los modelos frontera de OpenAI, Anthropic y Google son cerrados y se ofrecen solo por API; algunos modelos abiertos también se ofrecen por API, y sirven de comparación directa.</p>

<p>Los modelos que aparecen en esta guía son los que caben y rinden en una tarjeta de 24 GB a fines de 2026. A 4 bits, uno de 30 a 35 mil millones de parámetros ocupa entre 16 y 21 GB; uno de 70 mil millones pediría cerca de 40 GB y ya cambia de categoría de máquina. Por eso están Qwen3.8-27B (la generación anterior de Qwen, densa), Qwen4-35B-A3B (el primer Qwen4 abierto: 35 mil millones totales, 3 mil millones activos por token, con visión y 1M de contexto) y Muse Glimmer 1.5 30B (densa, entrenada para agentes y código). El Qwen3.8-4B entra como la opción chica y rápida.</p>

<p>Tres ideas alcanzan para leer las tablas. Un modelo <strong>denso</strong> usa todos sus parámetros en cada token; uno de <strong>mezcla de expertos</strong> (MoE) tiene muchos más, pero activa solo una fracción por token: por eso Qwen4-35B-A3B, con 35 mil millones, corre más rápido que un denso de 30 mil millones. La <strong>cuantización</strong> guarda los pesos con menos bits (4 en vez de 16): Q4_K_M, UD-Q4_K_XL y UD-IQ4_XS son recetas distintas de 4 bits, con una pérdida de calidad chica que es lo que permite que entren en 24 GB. El <strong>contexto</strong> son los tokens que el modelo puede leer a la vez: 131.072 son unas 200 páginas y 1.048.576 unas 1.500; más contexto es más VRAM y más tiempo de lectura. Y leer el prompt (prefill) es paralelo y rápido; escribir la respuesta (generación) va token a token y es lo que se mide en tok/s.</p>

<p>Puesto en plata, en diciembre de 2026 había tres referencias distintas por cada millón de tokens de salida:</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Camino</th>
      <th>Precio de salida por millón (dic-2026)</th>
      <th>Qué gana</th>
      <th>Qué cuesta</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>3090 propia con MoE de 35B</td>
      <td>$135 solo GPU; $193 estimando +100 W del equipo; $611 sumando la tarjeta amortizada a tres años</td>
      <td>Los datos no salen; sin cuotas ni cambios de precio; el modelo se puede tocar</td>
      <td>Comprar la tarjeta, administrarla y quedarse en el techo de 30 a 35 mil millones</td>
    </tr>
    <tr>
      <td>API de modelo abierto: Qwen4-35B-A3B en Qwen Cloud</td>
      <td>US$0,06 de entrada y US$0,36 de salida, unos $365 (4-dic-2026)</td>
      <td>El mismo modelo sin comprar hardware y más rápido en la nube</td>
      <td>Los datos salen de la red; precio, cuota y disponibilidad dependen del proveedor</td>
    </tr>
    <tr>
      <td>API de modelos frontera (listas de diciembre)</td>
      <td>US$1,50 a US$2 de entrada y US$7,50 a US$10 de salida, entre $7.603 y $10.138 (23-dic-2026)</td>
      <td>Más capacidad en las tareas difíciles</td>
      <td>Los datos salen y el costo por token es varias veces el local</td>
    </tr>
  </tbody>
</table>
</div>

<p>De ahí sale una conclusión incómoda para el título de la serie: si lo único que importa es el precio por token y los datos pueden salir, el modelo abierto por API le gana a comprar una tarjeta solo para eso (US$0,36, unos $365, contra $611 amortizado). Comprar se justifica cuando los datos no pueden salir, cuando la máquina ya está y se usa muchas horas, cuando se necesita una latencia propia o cuando no se quiere depender de las cuotas y los precios de un tercero. Y los modelos frontera valen su precio cuando la tarea es lo bastante difícil; para el resto, un modelo de 30 a 35 mil millones alcanza.</p>

<h2 id="precios-diciembre-2026">El mercado usado subió justo cuando la IA local se volvió útil</h2>

<p>Una RTX 3090 costaba del orden de US$600 a US$800 en marzo (XDA Developers, 15 de marzo de 2026, citado por PromptQuorum). En noviembre, la mediana de 225 ventas cerradas en eBay Estados Unidos fue US$1.650 (InsiderLLM, vía PromptQuorum, 23 de diciembre de 2026), y GPUDojo la lista desde US$1.699 el 27 de diciembre. La escasez de memoria que acompaña al despliegue de IA empujó también a las tarjetas de datacenter: la MI50 de 32 GB se ofrece entre US$780 y US$930 (OpenClaw DC, 24 de diciembre de 2026), cuando en septiembre pedía entre US$600 y US$830.</p>

<p>Los precios en dólares son de referencia en el mercado estadounidense de segunda mano, sin despacho ni internación. Para convertir a pesos se usó el dólar observado de $1.013,83 del 27 de diciembre de 2026.</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Equipo</th>
      <th>Memoria y ancho de banda</th>
      <th>Precio de referencia (fuente, fecha)</th>
      <th>Qué esperar</th>
      <th>Cuándo conviene</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>RTX 3090 usada</strong></td>
      <td>24 GB GDDR6X, 936 GB/s, 350 W de TDP</td>
      <td>US$1.699 usada (GPUDojo, 27-dic-2026); mediana US$1.650 en 225 ventas de eBay US (InsiderLLM, 23-nov-2026)</td>
      <td>En nuestra máquina: 115 tok/s con MoE de 35B, 48 tok/s con denso de 30B a 65k de contexto y 41 tok/s con denso de 27B a 262k. En trabajo continuo la limitamos a 300 W.</td>
      <td>La opción más directa si necesitas CUDA y el modelo entra en 24 GB. Detalle en <a href="/blog/rtx-3090-ia-local-mediciones-reales">el artículo de la 3090</a>.</td>
    </tr>
    <tr>
      <td><strong>Tesla V100 32 GB</strong></td>
      <td>32 GB HBM2, 900 GB/s, 250 W</td>
      <td>US$950 usada (GPUDojo, 27-dic-2026; eBay US$959,97 con envío)</td>
      <td>GPUDojo estima ~68 tok/s de generación y ~250 tok/s de prefill; es una estimación del tracker, no una medición nuestra. Volta de 2017: CUDA funciona, pero el software nuevo rinde menos en ella.</td>
      <td>32 GB baratos, a cambio de más paciencia de configuración. La unidad propia está pendiente de conectar, así que todavía no tiene cifras locales.</td>
    </tr>
    <tr>
      <td><strong>AMD Instinct MI50 32 GB</strong></td>
      <td>32 GB HBM2, 1.024 GB/s, 300 W</td>
      <td>US$780–930 en pedidos de eBay US (OpenClaw DC, 24-dic-2026); en septiembre pedía US$600–830</td>
      <td>Llama 2 7B Q4_0 en Vulkan: ~1.127 tok/s de prompt y ~118 tok/s de generación (llama.cpp #10879 y #15021, vía OpenClaw DC). ROCm 10.2.0 (18-nov-2026) no la soporta; corre por Vulkan o un fork comunitario gfx906. Es pasiva y no tiene salida de video.</td>
      <td>Para quien quiere 32 GB por poco dinero y está dispuesto a pelear con el entorno. No es una tarjeta para instalar y olvidar.</td>
    </tr>
    <tr>
      <td><strong>Mac (mini M6 / M5 Pro, Studio M5 Max / M5 Ultra)</strong></td>
      <td>Memoria unificada: hasta 32 GB en el mini M6 (170 GB/s), 64 GB en el mini M5 Pro (307 GB/s), 128 GB en el Studio M5 Max (614 GB/s) y 512 GB en el Studio M5 Ultra (1,2 TB/s)</td>
      <td>Apple Chile, 22-sep-2026: mini M6 desde $1.049.990; mini M5 Pro desde $1.999.990; Studio M5 Max desde $2.999.990; Studio M5 Ultra desde $6.799.990. El Studio M5 Max de 128 GB costaba 5.889 € en España (Hardwai, 19-dic-2026).</td>
      <td>Cabe un modelo de 70 a 120 mil millones en 4 bits. Genera bien, procesa prompts más lento que una GPU dedicada, no hace ruido y consume poco. Sin CUDA.</td>
      <td>Memoria grande y silencio en la oficina, cuando la velocidad máxima no es lo que decide.</td>
    </tr>
    <tr>
      <td><strong>NVIDIA DGX Spark</strong></td>
      <td>128 GB LPDDR5X unificada, 273 GB/s, 1 PFLOP FP4</td>
      <td>US$6.950 la versión de 128 GB y 4 TB desde el 2-oct-2026; la de 64 GB, US$4.999 (Betterclaw, oct-2026). En Chile la vende PNY vía Centrale.cl, sin precio público.</td>
      <td>GB10 con DGX OS y CUDA: corre hasta 200B de parámetros según NVIDIA, aunque el ancho de banda de 273 GB/s limita la velocidad de tokens (en inferencia no supera a una RTX 5090, según Betterclaw).</td>
      <td>Agentes encendidos todo el día con CUDA y modelos que no caben en 24 o 32 GB.</td>
    </tr>
    <tr>
      <td><strong>Nube: B200</strong></td>
      <td>192 GB HBM3e, 8 TB/s, 4.500 TFLOPS FP8</td>
      <td>US$5,50/h el más barato bajo demanda (Nebius), mediana US$8,74/h y AWS US$14,24/h (CloudGPUIndex, 27-dic-2026); spot desde US$1,74/h. Mediana de mercado ~US$7,55/h (VRAMfarm, 15-dic-2026).</td>
      <td>Modelos frontera y entrenamiento sin inversión inicial. Un nodo de 8 tarjetas parte en US$32.120 al mes en Nebius (730 horas).</td>
      <td>Picos de trabajo o modelos que no entran en ninguna máquina propia.</td>
    </tr>
  </tbody>
</table>
</div>

<h2 id="ejemplos">Cuatro ejemplos con números</h2>

<p>Para bajar esto a tierra, cuatro casos típicos con los números medidos en la 3090. Son cuentas con supuestos explícitos, no mediciones de punta a punta: el tamaño real de los documentos y el tiempo de revisión humana cambian cada caso.</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Caso</th>
      <th>Volumen diario supuesto</th>
      <th>Modelo</th>
      <th>Tiempo de GPU</th>
      <th>Luz al día</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Clasificar y derivar correos o tickets</td>
      <td>1.500 correos × 600 tokens de entrada y 60 de salida</td>
      <td>MoE de 35B</td>
      <td>~21 min (8 de lectura, 13 de respuesta)</td>
      <td>~$19</td>
    </tr>
    <tr>
      <td>Sacar datos de facturas</td>
      <td>200 facturas × 1.500 tokens de entrada y 250 de salida</td>
      <td>MoE de 35B</td>
      <td>~10 min</td>
      <td>~$9</td>
    </tr>
    <tr>
      <td>Chat interno sobre manuales (RAG)</td>
      <td>80 preguntas × 6.000 tokens de contexto y 400 de salida</td>
      <td>MoE de 35B</td>
      <td>~9 min</td>
      <td>~$8</td>
    </tr>
    <tr>
      <td>Agente de código de noche</td>
      <td>6 horas de agente, la mitad del tiempo generando</td>
      <td>Denso de 30B</td>
      <td>3 h de generación (~520 mil tokens)</td>
      <td>~$268 (1,1 kWh)</td>
    </tr>
  </tbody>
</table>
</div>

<p>La conclusión práctica: un proceso chico no paga la tarjeta con luz. El triage de 1.500 correos consume unos 20 minutos de GPU y menos de $20 al día; lo caro es la tarjeta ($1,72 millones) y el tiempo de armarlo. La máquina se paga cuando suma varios procesos todos los días o cuando el agente de noche trabaja cuatro a ocho horas seguidas. Para clasificación simple, un 4B a 190 tok/s puede bastar y deja la tarjeta libre para el MoE; conviene probar cuál es el modelo más chico que pasa la tarea antes de reservar el grande.</p>

<h2 id="como-elegir">Cómo se elige, en la práctica</h2>

<p>Si los datos no pueden salir de la empresa, la discusión termina rápido: necesitas una máquina propia. En 24 GB cabe un MoE de 35B a 4 bits o un denso de 27 a 30B, que es lo que pide la mayoría de los casos internos; la 3090 es la ruta con menos fricción porque CUDA y llama.cpp funcionan sin ajustes raros. Si el modelo no cabe ahí, el salto siguiente es memoria unificada de 128 GB (Mac Studio o DGX Spark), no una tarjeta más grande.</p>

<p>Si el uso es esporádico, la cuenta cambia. Alquilar una 3090 cuesta desde US$0,16 la hora, con una mediana de US$0,21 (PromptQuorum, 23-dic-2026). A ese precio, comprar una usada a US$1.650 recién se paga después de unas 11.500 horas, cerca de cuatro años a 8 horas diarias y ya descontada la electricidad. Con dos horas al día, el arriendo gana con claridad.</p>

<p>Si el volumen es alto y constante, la cuenta cierra contra los modelos frontera, pero no contra el mismo modelo abierto por API: la tarjeta amortizada en tres años a 8 horas diarias suma unos $476 por millón de tokens de hardware y $135 de electricidad ($611 en total), cómodo frente a los $7.603–$10.138 de un frontera y más caro que los $365 de Qwen Cloud si los datos pueden salir. Lo que inclina la balanza es todo lo demás: datos adentro, sin cuotas y con el modelo en las manos. Y si necesitas modelos de 70B o más, Mac de 128 GB o DGX Spark; si necesitas lo mejor de cada mes o entrenar, B200 por hora, entre US$5,50 y US$14,24 según el proveedor (CloudGPUIndex, 27-dic-2026).</p>

<h2 id="el-costo-que-no-es-la-tarjeta">La luz y la tarjeta que no se usa</h2>

<p>Con la tarifa de $238 el kWh y solo la GPU, una tarjeta a 300 W trabajando las 24 horas consume 219 kWh al mes y cuesta $52.122; encendida sin hacer nada, a los 49 W que medimos en reposo, cuesta $8.513. Un modelo denso de 30B en pleno uso lleva la tarjeta a unos 375 W de promedio y 419 W de pico, como se ve en la medición de la 3090.</p>

<p>Por eso, en la máquina de pruebas la tenemos a 300 W para trabajo continuo: el costo es perder entre 5% y 8% de velocidad y bajar 5 a 8 °C, según la medición que tenemos registrada. La luz, eso sí, pesa menos que la tarjeta comprada y ociosa: si el uso es de dos horas al día, la API o el arriendo por hora salen más baratos aunque los datos puedan quedarse adentro.</p>

<h2 id="que-hacemos-nosotros">Por qué escribimos esto</h2>

<p>En <a href="/servicios/ia">Innovatio-IT</a> hacemos pilotos de IA local y los dimensionamos midiendo antes de recomendar: cuántos tokens y cuántas horas pide un proceso, qué datos toca y qué máquina lo aguanta. Esta guía sale de esas pruebas; no reemplaza el cálculo con tus números, pero sirve para descartar rápido. Tenemos una V100 de 32 GB esperando conectarla; cuando esté, su fila en la tabla tendrá cifras propias. Si quieres hacer esa cuenta con tu proceso, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li><a href="https://www.bcn.cl/leychile/navegar?idNorma=1209272" target="_blank" rel="noopener noreferrer">BCN — Ley 21.719 de Protección de Datos Personales</a> · <a href="https://www.bcn.cl/leychile/navegar?idNorma=1230520" target="_blank" rel="noopener noreferrer">BCN — Ley 21.855, que posterga la Ley 21.719 al 15 de octubre de 2027</a></li>
  <li><a href="https://openrouter.ai/qwen/qwen3.8-27b" target="_blank" rel="noopener noreferrer">OpenRouter — Qwen3.8 27B, precios por proveedor (leído el 27-dic-2026)</a></li>
  <li><a href="https://www.promptquorum.com/es/power-local-llm/rtx-3090-local-llm-buy-or-rent" target="_blank" rel="noopener noreferrer">PromptQuorum — RTX 3090 para LLM local: comprar usada o alquilar (23-dic-2026), con datos de InsiderLLM (23-nov-2026) y XDA Developers (15-mar-2026)</a></li>
  <li><a href="https://gpudojo.com/" target="_blank" rel="noopener noreferrer">GPUDojo — precios usados de RTX 3090 y ranking (27-dic-2026)</a> · <a href="https://gpudojo.com/tesla-v100" target="_blank" rel="noopener noreferrer">GPUDojo — Tesla V100 32GB (27-dic-2026)</a></li>
  <li><a href="https://openclawdc.com/blog/amd-mi50-32gb-local-llm/" target="_blank" rel="noopener noreferrer">OpenClaw DC — AMD Instinct MI50 32GB para LLM locales (24-dic-2026; ROCm 10.2.0 del 18-nov-2026)</a></li>
  <li><a href="https://www.apple.com/cl/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/" target="_blank" rel="noopener noreferrer">Apple Chile — nuevas Mac mini y Mac Studio: precios y disponibilidad (22-sep-2026)</a> · <a href="https://www.apple.com/cl/mac-studio/" target="_blank" rel="noopener noreferrer">Apple — Mac Studio, especificaciones</a> · <a href="https://hardwai.com/equipos/apple-mac-studio-m5-max/" target="_blank" rel="noopener noreferrer">Hardwai — Mac Studio M5 Max 128 GB (19-dic-2026)</a></li>
  <li><a href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/" target="_blank" rel="noopener noreferrer">NVIDIA — DGX Spark</a> · <a href="https://www.betterclaw.io/blog/alternativas-dgx-spark" target="_blank" rel="noopener noreferrer">Betterclaw — alternativas a DGX Spark: precios 2026</a> · <a href="https://centrale.cl/producto/supercomputador-para-ia-pny-nvidia-dgx-spark-gb10-blackwell-128gb-4tb-1000-tops/" target="_blank" rel="noopener noreferrer">Centrale.cl — PNY DGX Spark 128GB (ficha)</a></li>
  <li><a href="https://cloudgpuindex.com/gpu/b200/" target="_blank" rel="noopener noreferrer">CloudGPUIndex — NVIDIA B200 por hora (27-dic-2026)</a> · <a href="https://vramfarm.com/en/blog/b200-rental-price/" target="_blank" rel="noopener noreferrer">VRAMfarm — B200 price per hour, diciembre 2026 (15-dic-2026)</a></li>
  <li><a href="https://calculadoraenlinea.cl/calculadora-consumo-electrico" target="_blank" rel="noopener noreferrer">Calculadora en línea — tarifa BT1 Enel Distribución, noviembre de 2026 ($238/kWh con IVA)</a> · <a href="https://www.solarprochile.com/valor-kwh/cge" target="_blank" rel="noopener noreferrer">SolarPro Chile — tarifa BT1 CGE vigente desde el 1-dic-2026 ($225–288/kWh)</a></li>
  <li><a href="https://dolaramerica.com/es/chile/historico/2026-12/" target="_blank" rel="noopener noreferrer">Dólar en Chile, diciembre de 2026: $1.013,83 el 27-dic-2026</a></li>
  <li><a href="https://research.meta.ai/blog/muse-glimmer-1-5" target="_blank" rel="noopener noreferrer">Meta Superintelligence Labs — Muse Glimmer 1.5 (18-dic-2026)</a> · <a href="https://routerplus.com/news/qwen4-35b-a3b-open-weights-apache-2" target="_blank" rel="noopener noreferrer">RouterPlus — Qwen4-35B-A3B: Apache 2.0 y precio de Qwen Cloud (4-dic-2026)</a></li>
  <li><a href="https://aitokenprice.com/" target="_blank" rel="noopener noreferrer">AITokenPrice — precios de API por millón de tokens, modelos vigentes a diciembre de 2026 (revisado 23-dic-2026)</a></li>
  <li>Mediciones propias en server-felipe (RTX 3090 24 GB), 27-dic-2026: ver <a href="/blog/rtx-3090-ia-local-mediciones-reales">RTX 3090 para IA local: mediciones reales</a>.</li>
</ul>`,
  },
  "rtx-3090-ia-local-mediciones-reales": {
    ...meta("rtx-3090-ia-local-mediciones-reales"),
    content: `<h2 id="ventajas-hoy">Las ventajas de correr IA local hoy</h2>

<p>La razón para tener un modelo en la propia máquina se sostiene hoy en cuatro cosas que se pueden comprobar: los datos no salen de la red (la Ley 21.719 regirá desde el 15 de octubre de 2027; hoy se aplica la Ley 19.628), la electricidad cuesta una fracción de lo que cobra una API por token, no hay cuotas ni versiones que desaparecen a mitad de proyecto, y los modelos abiertos de 30 a 35 mil millones ya resuelven tareas acotadas con calidad suficiente. La comparación completa entre 3090, V100, MI50, Mac, DGX Spark y nube está en <a href="/blog/pagar-menos-correr-local-guia-2026">la guía de la serie</a>. Acá nos quedamos con una pregunta más chica y medible: cuánto rinde una RTX 3090, qué entra en 24 GB y cuánta electricidad pide.</p>

<h2 id="la-maquina">Cómo la medimos</h2>

<p>La máquina de pruebas es una RTX 3090 de 24 GB con driver 595.112.07, Ryzen 7 5700X, 92 GB de RAM, Ubuntu 26.04 y fuente de 850 W. Las pruebas son del 27 de diciembre de 2026, con llama.cpp build 7a7142b compilado para CUDA 13.0 y <code>llama-server</code> levantado fuera de llama-swap, para que ningún otro proceso se metiera en la GPU.</p>

<p>Para cada modelo pedimos 192 tokens de salida con temperatura 0,3 después de un calentamiento de 8 tokens, y un prefill de unos 2.250 tokens de prosa en español con una respuesta de 16. Los tokens por segundo son los del campo <code>timings</code> del servidor. La VRAM y el consumo (<code>power.draw</code>) salen de <code>nvidia-smi</code>, este último muestreado cada 0,2 segundos. No hay medidor de pared: lo que aparece es la potencia de la tarjeta, no la del enchufe. Las pruebas se hicieron en ráfagas cortas y con el límite de fábrica de 420 W. En trabajo continuo la limitamos a 300 W; el motivo está más abajo.</p>

<h2 id="los-modelos">Qué son estos tres modelos y por qué estos</h2>

<p>La tarjeta tiene 24 GB de VRAM y ahí está la primera decisión. Un modelo de 30 a 35 mil millones de parámetros a 4 bits ocupa entre 16 y 21 GB; uno de 70 mil millones pediría cerca de 40 GB, así que queda para tarjetas de 48 GB o para máquinas de memoria unificada de 128 GB. Los tres modelos de esta prueba son los que se usan a diario en esta máquina y cubren los tres formatos que entran en 24 GB a fines de 2026.</p>

<p><strong>Qwen3.8-4B</strong> es la opción chica: un denso de la generación anterior de Qwen, de 4 mil millones de parámetros, para clasificar, resumir o enrutar sin ocupar la tarjeta. <strong>Muse Glimmer 1.5 30B</strong> es un denso multimodal de Meta Superintelligence Labs, publicado el 18 de diciembre de 2026 y pensado para agentes y código; la variante UD-Q4_K_XL es una cuantización dinámica de 4 bits de unos 15,7 GB. <strong>Qwen4-35B-A3B</strong> es el primer Qwen4 abierto, de Alibaba, publicado el 4 de diciembre de 2026 bajo Apache 2.0: 35 mil millones de parámetros totales con 3 mil millones activos por token, visión y 1M de contexto. En disco pesa unos 32 GB porque además lleva una tabla de embeddings de 20 mil millones de parámetros (PLE) y un módulo de predicción anticipada de 2 mil millones; en VRAM entran unos 21 GB con la tabla en disco y el KV cuantizado.</p>

<p>Para leer las tablas sin ser especialista, estos son los términos que importan:</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Término</th>
      <th>En simple</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Token</td>
      <td>Un pedazo de palabra: en español, más o menos tres cuartos de palabra. Un millón de tokens son unas 750 mil palabras, cerca de 1.500 páginas de libro.</td>
    </tr>
    <tr>
      <td>Denso u MoE</td>
      <td>Un denso usa todos sus parámetros en cada token. Un MoE tiene muchos más, pero activa solo una fracción: 3B de 35B en Qwen4.</td>
    </tr>
    <tr>
      <td>Cuantización (Q4_K_M, UD-Q4_K_XL, UD-IQ4_XS)</td>
      <td>Guardar cada peso con 4 bits en vez de 16. Las siglas son recetas de cómo se reparten los bits; “UD” es la mezcla dinámica de Unsloth. Es lo que hace que estos modelos entren en 24 GB.</td>
    </tr>
    <tr>
      <td>Contexto y KV</td>
      <td>Los tokens que el modelo puede leer a la vez: 32.768 son unas 50 páginas; 131.072, unas 200; 1.048.576, unas 1.500. La memoria del contexto se guarda en la caché KV, que también ocupa VRAM (por eso se cuantiza a q4_0).</td>
    </tr>
    <tr>
      <td>Prefill y generación</td>
      <td>Prefill es leer el prompt, en paralelo y rápido; generación es escribir la respuesta, token a token. Los tok/s de las tablas son de generación salvo que diga prefill.</td>
    </tr>
    <tr>
      <td>PLE</td>
      <td>La tabla de embeddings de 20 mil millones de parámetros de Qwen4: se puede dejar en disco o en RAM en vez de la VRAM; con <code>--lazy-mode off</code> va a RAM y gana velocidad a cambio de memoria del sistema.</td>
    </tr>
  </tbody>
</table>
</div>

<p>¿Y contra un modelo de API? La luz de esta tarjeta ($135 el millón con el MoE) es una ganga frente a un modelo frontera, pero si se suma la tarjeta amortizada ($611) queda más cara que el mismo modelo abierto servido por API; la comparación con precios y matices está en <a href="/blog/pagar-menos-correr-local-guia-2026#modelos-y-api">la guía de la serie</a>.</p>

<h2 id="resultados">Qué dieron tres modelos distintos</h2>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Modelo (cuantización)</th>
      <th>Parámetros</th>
      <th>Contexto</th>
      <th>VRAM tras carga</th>
      <th>Generación</th>
      <th>Prefill</th>
      <th>Potencia GPU promedio / pico</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Qwen3.8-4B Q4_K_M</strong></td>
      <td>4B densos</td>
      <td>32.768</td>
      <td>4.840&nbsp;MiB (4,7&nbsp;GiB)</td>
      <td>190,4 tok/s</td>
      <td>6.593 tok/s</td>
      <td>222&nbsp;W / 336&nbsp;W</td>
    </tr>
    <tr>
      <td><strong>Muse Glimmer 1.5 30B UD-Q4_K_XL</strong></td>
      <td>30B densos</td>
      <td>65.536</td>
      <td>16.580&nbsp;MiB (16,2&nbsp;GiB)</td>
      <td>48,1 tok/s</td>
      <td>1.538 tok/s</td>
      <td>375&nbsp;W / 419&nbsp;W</td>
    </tr>
    <tr>
      <td><strong>Qwen4-35B-A3B UD-IQ4_XS</strong></td>
      <td>35B totales, ~3B activos (MoE)</td>
      <td>131.072</td>
      <td>21.432&nbsp;MiB (20,9&nbsp;GiB)</td>
      <td>114,7 tok/s</td>
      <td>1.961 tok/s</td>
      <td>234&nbsp;W / 339&nbsp;W</td>
    </tr>
  </tbody>
</table>
</div>

<p>Los tiempos de carga fueron de 1,0 s para el 4B, 5,0 s para el denso de 30B y 7,1 s para el MoE. La temperatura máxima quedó en 75 °C, 76 °C y 68 °C; en reposo, antes de cargar nada, la tarjeta marca entre 47 y 49 W y entre 52 y 60 °C.</p>

<p>La diferencia que más sorprende es entre el denso de 30B y el MoE de 35B. El MoE tiene más parámetros totales, ocupa más VRAM y aun así genera 2,4 veces más rápido (114,7 contra 48,1 tokens por segundo) con menos consumo: 234 W de promedio contra 375 W. Por cada token solo se ejecutan unos 3B de parámetros activos, no los 35B. El 4B es otro animal: 190 tokens por segundo con 4,7 GiB y 222 W de promedio. El prefill corto va en la misma dirección: 6.593 tokens por segundo para el 4B, 1.961 para el MoE y 1.538 para el denso de 30B.</p>

<p>Con contextos largos, el mismo Qwen4 medido antes en esta máquina dio entre 3.130 y 3.833 tokens por segundo de prefill y alrededor de 115 de generación. Esos números dependen tanto del motor como del contexto, y ahí entra la tabla siguiente.</p>

<h2 id="mismo-modelo-otros-motores">El mismo Qwen4 con otros motores y contextos</h2>

<p>La tabla anterior es un corte parejo, a contexto corto y con llama.cpp. La misma tarjeta cambia bastante según el motor, el largo del contexto y dónde viva la tabla de embeddings (PLE). Estas mediciones son del mismo Qwen4-35B-A3B, con generación de 400 tokens y un prefill de unos 35.000:</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Configuración</th>
      <th>Contexto</th>
      <th>VRAM pico</th>
      <th>Generación</th>
      <th>Prefill</th>
      <th>Fecha</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>llama.cpp Q4_K_M, PLE en disco (<code>--lazy-mode auto</code>), con visión</td>
      <td>131.072</td>
      <td>23.258 MiB</td>
      <td>111,4 tok/s</td>
      <td>3.130 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>llama.cpp Q4_K_M, PLE en RAM (<code>--lazy-mode off</code>), con visión</td>
      <td>131.072</td>
      <td>23.237 MiB</td>
      <td>116,1 tok/s</td>
      <td>3.463 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>llama.cpp Q4_K_M con sidecar MTP (decodificación especulativa), con visión</td>
      <td>65.536</td>
      <td>23.934 MiB</td>
      <td>149,7 tok/s</td>
      <td>3.293 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>seppia 0.8.2 con DFlash2 híbrido (especulativa), texto</td>
      <td>131.072</td>
      <td>22.912 MiB</td>
      <td>341,9 tok/s</td>
      <td>10.213 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>seppia 0.8.2, sin visión</td>
      <td>262.144</td>
      <td>22.641 MiB</td>
      <td>303,0 tok/s</td>
      <td>9.903 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>seppia 0.8.2, sin visión (prefill de 888k tokens a 5.433 tok/s)</td>
      <td>1.048.576</td>
      <td>22.691 MiB</td>
      <td>287,4 tok/s</td>
      <td>9.136 tok/s</td>
      <td>22-dic-2026</td>
    </tr>
    <tr>
      <td>llama.cpp con <code>--cpu-moe</code> (expertos en RAM), con visión</td>
      <td>1.048.576</td>
      <td>16,4 GB</td>
      <td>38,6 tok/s</td>
      <td>422 tok/s</td>
      <td>4-dic-2026</td>
    </tr>
    <tr>
      <td>Qwen3.8-27B denso UD-Q4_K_XL (referencia)</td>
      <td>262.144</td>
      <td>23.189 MiB</td>
      <td>41,3 tok/s</td>
      <td>—</td>
      <td>19-oct-2026</td>
    </tr>
  </tbody>
</table>
</div>

<p>El salto más grande viene del software: seppia usa decodificación especulativa (un modelo borrador propone tokens y el grande los acepta o rechaza) y pasa de ~115 a ~342 tokens por segundo con el mismo modelo y la misma tarjeta. A 1M de contexto sigue en 287 tok/s porque mantiene la tabla de embeddings en RAM, fuera de la VRAM. En el otro extremo, llama.cpp con <code>--cpu-moe</code> manda los expertos a RAM para que quepa 1M completo, pero la generación cae a 38,6 tokens por segundo y el prefill a 422. Los 24 GB son un límite duro: lo único que se puede elegir es qué parte del modelo queda fuera y cuánto se paga por eso.</p>

<h2 id="consumo">Lo que gasta y lo que cuesta cada millón de tokens</h2>

<p>El denso de 30B se acerca al techo de la tarjeta: 375 W de promedio y 419 W de pico. El MoE de 35B se queda en 234 W de promedio y 339 W de pico, y el 4B en 222 W.</p>

<p>Con la tarifa de $238 por kWh (BT1 de Enel Distribución, noviembre de 2026, con IVA), un millón de tokens de salida se paga así. La columna “solo GPU” usa el consumo medido; la última suma 100 W estimados para el resto del equipo (CPU, placa, fuente), una estimación que no pudimos verificar porque no hay medidor de pared.</p>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Modelo</th>
      <th>Tiempo de 1M de tokens</th>
      <th>kWh (solo GPU)</th>
      <th>Costo solo GPU</th>
      <th>Estimado con +100 W del equipo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Qwen3.8-4B (190,4 tok/s)</td>
      <td>1,46 h</td>
      <td>0,32 kWh</td>
      <td>$77</td>
      <td>$112</td>
    </tr>
    <tr>
      <td>Muse Glimmer 30B denso (48,1 tok/s)</td>
      <td>5,78 h</td>
      <td>2,17 kWh</td>
      <td>$516</td>
      <td>$653</td>
    </tr>
    <tr>
      <td>Qwen4-35B-A3B MoE (114,7 tok/s)</td>
      <td>2,42 h</td>
      <td>0,57 kWh</td>
      <td>$135</td>
      <td>$193</td>
    </tr>
  </tbody>
</table>
</div>

<p>Frente a una API, la diferencia es amplia. Un modelo abierto de esa clase (Qwen3.8 27B) se cobra en OpenRouter entre US$1,25 y US$3,20 por millón de tokens de salida según el proveedor, mediana cerca de US$1,95 (27 de diciembre de 2026); al dólar observado de $1.013,83 son $1.267 a $3.244. La luz del MoE cuesta $135; la del denso de 30B, $516. Lo que falta en esa comparación es la tarjeta: una RTX 3090 usada se lista desde US$1.699 (GPUDojo, 27-dic-2026), unos $1,72 millones. Amortizada en tres años a 8 horas diarias y a 114,7 tokens por segundo, el hardware suma unos $476 por millón de tokens, y con la electricidad del MoE llega a unos $611: todavía por debajo de la API para ese modelo.</p>

<p>La comparación cambia cuando se usa poco. Arrendar una 3090 cuesta una mediana de US$0,21 la hora (PromptQuorum, 23-dic-2026); a esa tarifa, comprar la tarjeta recién conviene después de unas 11.500 horas de uso, cerca de cuatro años a 8 horas diarias, ya descontada la electricidad. Y si el equipo queda encendido sin trabajar, el gasto sigue: a 300 W las 24 horas la GPU cuesta $52.122 al mes (solo GPU, a $238/kWh), y ociosa a los 49 W, $8.513.</p>

<h2 id="lo-que-aprendimos">Lo que aprendimos sobre esta tarjeta</h2>

<h3>El límite de potencia</h3>

<p>Con los 420 W de fábrica, el denso de 30B llegó a 419 W de pico y 76 °C en esta prueba. Esta misma máquina se apagó en duro una vez bajo carga sostenida cuando la GPU marcó 417 W. Por eso, en trabajo continuo, la dejamos a 300 W: cuesta entre 5% y 8% de tokens por segundo y baja entre 5 y 8 °C, según la medición registrada en la máquina. Las cifras de este artículo son de ráfagas cortas a 420 W; en continuo serían un poco más lentas.</p>

<h3>En 24 GB entra lo que entra</h3>

<p>Un modelo que cabe funciona a toda velocidad; uno que se pasa aunque sea por poco deja capas en la RAM y se cae a una fracción. En esta tarjeta entran un 4B a 4 bits (menos de 5 GB), un denso de 30B a 4 bits (16,2 GB) y un MoE de 35B a 4 bits con unos 21 GB si el KV está cuantizado. Un denso de 27B a 262k de contexto queda al borde: 23.189 MiB de pico.</p>

<h3>La fuente y el calor</h3>

<p>NVIDIA pide una fuente de 750 W para la 3090 (HardwareLand, 27-dic-2026). Para una tarjeta que puede pedir 420 W, la fuente y la ventilación de la caja cuentan igual que la GPU. Si la compras usada, revisa ventiladores, temperaturas y que el modelo y la memoria coincidan con la ficha.</p>

<h2 id="ejemplos">Para qué se usa, en concreto</h2>

<p>Con los números de arriba se pueden armar las cuentas de cualquier proceso. Tres casos típicos: clasificar y derivar 1.500 correos o tickets al día (600 tokens de entrada y 60 de salida cada uno) ocupa unos 21 minutos de GPU y $19 de luz con el MoE; responder 80 consultas diarias sobre manuales internos con 6.000 tokens de contexto cada una toma unos 9 minutos; y un agente de código con el denso de 30B trabajando tres horas de generación pura entrega cerca de 520 mil tokens en una noche. Los supuestos y las cuatro cuentas completas están en <a href="/blog/pagar-menos-correr-local-guia-2026">la guía de la serie</a>.</p>

<p>Las tareas donde la 3090 se queda corta son las que piden modelos de 70 mil millones o más, contexto muy largo en un modelo denso, o el techo de razonamiento de un frontera. Para eso están las 48 GB, los 128 GB de memoria unificada o la API.</p>

<h2 id="cuando-conviene">Cuándo conviene comprarla</h2>

<p>Si la usas buena parte del día, si los datos no pueden salir o si vas a correr un agente que trabaja de noche, la 3090 sigue siendo la manera más barata de tener 24 GB con CUDA funcionando sin parches. Con 115 tokens por segundo en un MoE de 35B o 48 en un denso de 30B sobra para un chat interno, un RAG o un agente. La cuenta no da para comprarla solo por ahorrar frente a Qwen Cloud; da frente a un modelo frontera o cuando los datos no pueden salir.</p>

<p>Si son dos horas al día, o si el modelo que necesitas no cabe en 24 GB a 4 bits, el arriendo por hora o una máquina de 128 GB de memoria unificada tienen más sentido; los números están en <a href="/blog/pagar-menos-correr-local-guia-2026">la guía de la serie</a>. En <a href="/servicios/ia">Innovatio-IT</a> hacemos esa cuenta antes de recomendar hardware: cuántos tokens, cuántas horas y qué datos. Si quieres hacerla con tu proceso, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li>Mediciones propias en server-felipe (RTX 3090 24 GB, Ryzen 7 5700X, 92 GB RAM, llama.cpp 7a7142b), 27-dic-2026 para la tabla principal; 4-dic-2026, 19-oct-2026 y 22-dic-2026 para la tabla de configuraciones. Las pruebas de 27-dic están en BENCH-20261227.md; las de 4-dic y 22-dic, en BENCH.md y VS-20261222.md del mismo directorio de modelos.</li>
  <li><a href="https://openrouter.ai/qwen/qwen3.8-27b" target="_blank" rel="noopener noreferrer">OpenRouter — Qwen3.8 27B, precios por proveedor (leído el 27-dic-2026)</a></li>
  <li><a href="https://www.promptquorum.com/es/power-local-llm/rtx-3090-local-llm-buy-or-rent" target="_blank" rel="noopener noreferrer">PromptQuorum — RTX 3090 para LLM local: comprar usada o alquilar (23-dic-2026)</a></li>
  <li><a href="https://gpudojo.com/" target="_blank" rel="noopener noreferrer">GPUDojo — precios usados de RTX 3090 (27-dic-2026)</a></li>
  <li><a href="https://hwland.cl/blog/rtx-3090-usada-conviene-2026-o-rtx-5070-nueva-chile" target="_blank" rel="noopener noreferrer">HardwareLand — RTX 3090 usada en 2026: consumo y fuente recomendada por NVIDIA (27-dic-2026)</a></li>
  <li><a href="https://calculadoraenlinea.cl/calculadora-consumo-electrico" target="_blank" rel="noopener noreferrer">Calculadora en línea — tarifa BT1 Enel Distribución, noviembre de 2026 ($238/kWh con IVA)</a></li>
  <li><a href="https://dolaramerica.com/es/chile/historico/2026-12/" target="_blank" rel="noopener noreferrer">Dólar en Chile, diciembre de 2026: $1.013,83 el 27-dic-2026</a></li>
  <li>Prueba de LiveCodeBench citada: 20 problemas AtCoder difíciles del set test6, pass@1 con temperatura 0 y razonamiento xhigh, 24-dic-2026 (Muse Glimmer 1.5 30B 13/20; Qwen4-35B-A3B 5/20); ver <a href="/blog/pagar-menos-correr-local-guia-2026">la guía de la serie</a>.</li>
  <li><a href="https://research.meta.ai/blog/muse-glimmer-1-5" target="_blank" rel="noopener noreferrer">Meta Superintelligence Labs — Muse Glimmer 1.5 (18-dic-2026)</a> · <a href="https://routerplus.com/news/qwen4-35b-a3b-open-weights-apache-2" target="_blank" rel="noopener noreferrer">RouterPlus — Qwen4-35B-A3B: Apache 2.0 y precio de Qwen Cloud (4-dic-2026)</a></li>
</ul>`,
  },
  "cuanto-cuesta-pagina-web-chile-2026": {
    ...meta("cuanto-cuesta-pagina-web-chile-2026"),
    content: `<p>En Chile una página web se puede cotizar desde $100.000 hasta varios millones de pesos, y ambos precios pueden ser honestos. La diferencia está en qué se compra: una plantilla configurada en dos días no es lo mismo que un sitio desarrollado para un proceso específico.</p>

<p>Acá está lo que suele incluir cada tramo, los gastos que aparecen después de la entrega y las preguntas que conviene hacer antes de firmar.</p>

<h2 id="tramos-de-precio">Los tramos de precio</h2>

<p><strong>Hasta $500.000: plantilla o constructor en línea.</strong> Sitios hechos con WordPress, Wix u otro servicio similar, sobre un tema comprado y con configuración básica. Sirven para tener presencia y recibir consultas cuando todavía no hay un proceso detrás. Por lo general no incluyen diseño propio, textos, integraciones con otros sistemas ni soporte después de la entrega.</p>

<p><strong>Entre $1.000.000 y $3.000.000: sitio a medida pequeño.</strong> Landing pages, sitios corporativos de cinco a diez páginas o tiendas sencillas con pasarela de pago. Incluyen diseño, desarrollo, formularios, dominio, hosting y un período de soporte. Nuestros precios de referencia están en este tramo: $690.000 una landing page y $1.800.000 un sitio corporativo de hasta ocho páginas.</p>

<p><strong>Desde $3.000.000: aplicaciones y plataformas.</strong> Portales de clientes, reservas, paneles de administración o integraciones con ERP y CRM. El alcance se define por etapas, porque cotizar todo el proyecto antes de conocer los datos y los sistemas rara vez resulta bien.</p>

<p>Más del 40% de los sitios que mide W3Techs usa WordPress. No es un problema en sí: explica por qué la mayoría de las ofertas económicas se construye sobre esa plataforma.</p>

<h2 id="que-compras-en-cada-tramo">Qué compras en cada tramo</h2>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Aspecto</th>
      <th>Plantilla</th>
      <th>Sitio a medida</th>
      <th>Aplicación</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Tiempo de entrega</td>
      <td>2 a 7 días</td>
      <td>2 a 6 semanas</td>
      <td>6 semanas o más</td>
    </tr>
    <tr>
      <td>Diseño</td>
      <td>Tema existente</td>
      <td>A medida</td>
      <td>A medida</td>
    </tr>
    <tr>
      <td>Contenido</td>
      <td>Lo cargas tú o se paga aparte</td>
      <td>Acordado en la propuesta</td>
      <td>Acordado por etapas</td>
    </tr>
    <tr>
      <td>Integraciones</td>
      <td>Plugins, si existen</td>
      <td>Pagos, formularios, analítica</td>
      <td>APIs, ERP/CRM, autenticación</td>
    </tr>
    <tr>
      <td>Propiedad del código</td>
      <td>De la plataforma</td>
      <td>Del cliente</td>
      <td>Del cliente</td>
    </tr>
    <tr>
      <td>Soporte posterior</td>
      <td>No suele incluir</td>
      <td>Acordado</td>
      <td>Acordado</td>
    </tr>
  </tbody>
</table>
</div>

<h2 id="costos-que-aparecen-despues">Costos que aparecen después de la entrega</h2>

<p>El desarrollo es solo una parte del gasto. Antes de firmar conviene que la propuesta diga quién paga y cuánto cuesta cada uno de estos:</p>

<ul>
  <li><strong>Dominio y hosting:</strong> el dominio .cl cuesta del orden de $12.000 al año; el hosting o servidor va de $50.000 a $200.000 mensuales según tráfico y arquitectura.</li>
  <li><strong>Mantenimiento:</strong> actualizaciones, respaldos y correcciones. Suele cobrarse como plan mensual.</li>
  <li><strong>Cambios y mejoras:</strong> si no hay plan de soporte, cada cambio se cobra por hora.</li>
  <li><strong>Licencias y servicios:</strong> plugins premium, correo transaccional, herramientas de analítica o de pruebas de usuario.</li>
  <li><strong>Rehacer antes de tiempo:</strong> migrar de una plantilla a un sitio a medida en dos años suele costar más que haber partido con lo necesario.</li>
</ul>

<p>No siempre conviene pagar más al principio. Si el sitio solo tiene que contar qué haces y recibir consultas, una landing bien hecha alcanza. Si vas a vender, reservar o integrar sistemas, conviene dimensionar para eso desde el primer desarrollo.</p>

<h2 id="que-preguntar-antes-de-contratar">Qué preguntar antes de contratar</h2>

<ol>
  <li>¿El código y el repositorio quedan a mi nombre?</li>
  <li>¿Qué pasa si necesito agregar una sección o una integración en seis meses?</li>
  <li>¿El SEO técnico está incluido o es un trabajo aparte?</li>
  <li>¿Quién configura y paga el hosting? ¿Los respaldos están incluidos?</li>
  <li>¿Qué incluye el soporte después de la entrega y por cuánto tiempo?</li>
  <li>¿Puedo ver sitios que hayan hecho y hablar con alguno de sus clientes?</li>
</ol>

<h2 id="como-decidir">Cómo decidir</h2>

<p>Arma el presupuesto pensando en 24 meses, no en la boleta inicial. Un sitio de $300.000 puede terminar costando más que uno de $900.000 cuando hay que sumar cambios por hora, plugins y una migración al año siguiente. En otros casos, la plantilla es exactamente lo que corresponde.</p>

<p>En <a href="/servicios/desarrollo">Innovatio-IT</a> una landing page parte en $690.000 y un sitio corporativo en $1.800.000, con IVA aparte y el alcance por escrito. Si estás pidiendo cotizaciones y quieres una segunda lectura de lo que te ofrecen, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li><a href="https://w3techs.com/technologies/overview/content_management" target="_blank" rel="noopener noreferrer">W3Techs — Content Management Systems</a></li>
  <li><a href="https://www.portent.com/blog/analytics/research-site-speed.htm" target="_blank" rel="noopener noreferrer">Portent — Site Speed &amp; Conversion Rate</a></li>
  <li><a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer">Google Search Central — Core Web Vitals</a></li>
  <li>Rangos de precio propios y de referencia del mercado chileno, revisados en diciembre de 2026.</li>
</ul>`,
  },
  "wordpress-vs-codigo-a-medida": {
    ...meta("wordpress-vs-codigo-a-medida"),
    content: `<p>WordPress y el código a medida no resuelven el mismo problema. WordPress es una buena forma de publicar contenido sin depender de un programador para cada cambio. El código a medida tiene sentido cuando el sitio tiene que hacer algo que ninguna plantilla hace bien.</p>

<p>No hay una opción mejor en abstracto: depende de cuánto vaya a cambiar el sitio y de quién lo mantenga después.</p>

<h2 id="que-es-cada-uno">Qué es cada uno</h2>

<p><strong>WordPress</strong> es un gestor de contenido con temas y plugins. Se instala rápido, tiene una comunidad enorme y permite que una persona sin formación técnica publique y edite páginas. W3Techs lo mide en más del 40% de los sitios web: eso trae ventajas (documentación, soporte, gente disponible) y también desventajas (es un blanco frecuente de escaneos automáticos y hay que mantener plugins al día).</p>

<p><strong>El código a medida</strong> es una aplicación escrita para tu caso, con las dependencias necesarias y nada más. No hay plugins de terceros salvo los que se elijan. El repositorio queda en tu cuenta y puedes cambiar de proveedor sin rehacer el proyecto.</p>

<h2 id="comparacion-punto-por-punto">Comparación punto por punto</h2>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Aspecto</th>
      <th>WordPress</th>
      <th>Código a medida</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Puesta en marcha</td>
      <td>Días o pocas semanas</td>
      <td>2 a 6 semanas, según alcance</td>
    </tr>
    <tr>
      <td>Costo inicial</td>
      <td>Menor</td>
      <td>Mayor</td>
    </tr>
    <tr>
      <td>Edición de contenido</td>
      <td>Muy simple, con editores visuales</td>
      <td>Va por panel o CMS si lo incluye el proyecto</td>
    </tr>
    <tr>
      <td>Rendimiento</td>
      <td>Variable: depende del tema, los plugins y el hosting</td>
      <td>Se optimiza desde la base; sin plugins innecesarios</td>
    </tr>
    <tr>
      <td>Seguridad</td>
      <td>Depende de mantener plugins y tema actualizados</td>
      <td>Menos piezas de terceros que revisar</td>
    </tr>
    <tr>
      <td>Reglas de negocio propias</td>
      <td>Requiere plugins a medida</td>
      <td>Se construyen directamente</td>
    </tr>
    <tr>
      <td>Propiedad del código</td>
      <td>El tema y los plugins no son tuyos</td>
      <td>El repositorio queda a nombre del cliente</td>
    </tr>
  </tbody>
</table>
</div>

<h2 id="cuando-conviene-wordpress">Cuándo conviene WordPress</h2>

<p>Si tu sitio es principalmente contenido (páginas de servicios, blog, noticias, portfolio), tu equipo va a publicar seguido sin apoyo técnico y necesitas estar en línea pronto. Con un tema cuidado y un hosting decente rinde bien.</p>

<h2 id="cuando-conviene-codigo-a-medida">Cuándo conviene código a medida</h2>

<p>Cuando el sitio incluye un proceso: reservas, pagos, un cotizador, un portal de clientes o integración con CRM y ERP. Cuando la velocidad de carga o el SEO técnico son parte del negocio. O cuando quieres el código en tu repositorio para poder cambiar de proveedor sin volver a empezar.</p>

<h2 id="rendimiento">Rendimiento: por qué importa el peso de los plugins</h2>

<p>Un sitio con veinte plugins de dudosa calidad puede tardar varios segundos en mostrar la primera pantalla. Un estudio de Portent encontró que cada segundo extra de carga reduce las conversiones alrededor de un 7%. Google también incluye Core Web Vitals en su forma de ordenar resultados desde 2021.</p>

<p>Un sitio hecho a medida no es rápido por ser a medida: es rápido si quien lo construye mide y optimiza. WordPress puede ser rápido con buen hosting, caché y pocos plugins.</p>

<h2 id="seguridad">Seguridad</h2>

<p>La seguridad de WordPress depende casi por completo del mantenimiento: plugins actualizados, tema confiable, usuarios con contraseñas fuertes y 2FA. Si nadie se hace cargo de eso, el riesgo crece. Con código propio hay menos componentes de terceros, pero no hay inmunidad: los errores de la aplicación y de la infraestructura existen igual.</p>

<h2 id="costos-a-dos-anos">Costos a dos años</h2>

<p>Un WordPress económico casi nunca cuesta solo lo que salió la instalación: se suman hosting, plugins premium, mantenimiento y trabajo por cambios. Un desarrollo a medida parte más caro y suele tener un manteniendo mensual acordado, sin licencias por cada extensión.</p>

<p>La comparación válida es esa, a dos años: cuánto cuesta operar, cambiar y recuperar el sitio. Ahí la diferencia suele achicarse, y en proyectos con procesos de negocio el costo de una plantilla que no da abasto se vuelve evidente antes de ese plazo.</p>

<h2 id="errores-comunes">Tres errores comunes</h2>

<ul>
  <li><strong>No preguntar quién queda con el dominio, el código y los accesos.</strong> Si dependes de un CMS privado del proveedor, cambiar de proveedor significa rehacer.</li>
  <li><strong>Elegir "para probar" y no planificar la migración.</strong> Si sabes que en 12 meses vas a necesitar integraciones, define desde ya cómo se van a hacer.</li>
  <li><strong>Descuidar el mantenimiento.</strong> Un sitio desactualizado, sin respaldos probados, es un problema esperando fecha.</li>
</ul>

<h2 id="nuestro-caso">Nuestro caso</h2>

<p>En <a href="/servicios/desarrollo">Innovatio-IT</a> desarrollamos con React, Next.js y Node.js, y también trabajamos con WordPress cuando el proyecto lo justifica. Si quieres una lectura rápida de tu caso, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li><a href="https://w3techs.com/technologies/overview/content_management" target="_blank" rel="noopener noreferrer">W3Techs — Content Management Systems</a></li>
  <li><a href="https://www.portent.com/blog/analytics/research-site-speed.htm" target="_blank" rel="noopener noreferrer">Portent — Site Speed &amp; Conversion Rate</a></li>
  <li><a href="https://developers.google.com/search/blog/2020/11/timing-for-page-experience" target="_blank" rel="noopener noreferrer">Google Search Central — Timing for Page Experience (nov 2020)</a></li>
</ul>`,
  },
  "ciberseguridad-pymes-chile": {
    ...meta("ciberseguridad-pymes-chile"),
    content: `<p>Para reducir buena parte del riesgo, una pyme no tiene que armar un departamento de seguridad: alcanza con cinco medidas básicas al día y saber qué hacer cuando algo falla. La mayoría de los incidentes en empresas chicas parte por un correo de phishing, una contraseña reutilizada o un sistema sin actualizar.</p>

<h2 id="por-que-pasa">Por qué le pasa a las pymes</h2>

<p>Gran parte de los ataques es automática: programas que recorren internet buscando accesos abiertos, contraseñas filtradas o versiones antiguas de software. No eligen a la empresa por su tamaño; eligen la puerta que está abierta. La National Cyber Security Alliance estimó que cerca del 60% de las pymes que sufren un ataque grave cierra en los seis meses siguientes (dato de 2016, EE. UU., pero da una idea del impacto).</p>

<h2 id="cinco-medidas-para-partir">Cinco medidas para partir esta semana</h2>

<ol>
  <li><strong>Activar verificación en dos pasos (2FA).</strong> En correo, servidores, pasarelas de pago y redes sociales. Microsoft reportó en 2019 que el 2FA bloquea el 99,9% de los ataques automatizados a cuentas. Es lo que más reduce el riesgo con menos trabajo.</li>
  <li><strong>Usar un gestor de contraseñas.</strong> Una contraseña larga por persona para el gestor y contraseñas distintas para cada servicio. Dejar de tener cuentas compartidas "de la oficina" con la misma clave.</li>
  <li><strong>Respaldos con prueba de restauración.</strong> Tres copias: una en el servidor, una en la nube y una fuera de línea. Una vez al mes, restaurar una y confirmar que sirve.</li>
  <li><strong>Actualizar el software.</strong> Sistema operativo, CMS, plugins y librerías. Un parche pendiente por meses es una puerta abierta.</li>
  <li><strong>Separar la red de invitados.</strong> Cualquier equipo conectado a la misma red puede ver a los demás. La red del negocio y la de visitas van aparte.</li>
</ol>

<h2 id="correo-y-personas">Correo y personas</h2>

<p>El correo sigue siendo la entrada habitual. Ayuda activar los filtros de phishing del proveedor, enseñar al equipo a revisar el remitente antes de pagar una factura o abrir un adjunto, y tener una regla simple: si dudas, reenvía el correo a otra persona del equipo antes de responder. Un ejercicio de phishing una o dos veces al año suele ser más útil que una charla.</p>

<h2 id="si-ya-tuviste-un-incidente">Si ya tuviste un incidente</h2>

<ul>
  <li>Desconecta el equipo afectado de la red sin apagarlo, para no perder evidencia.</li>
  <li>Cambia las contraseñas desde otro equipo y revisa qué accesos quedaron abiertos.</li>
  <li>Revisa los movimientos de los últimos días en correo, banco y sistemas internos.</li>
  <li>Anota lo que pasó antes de borrar o reinstalar.</li>
</ul>

<h2 id="cuando-conviene-una-revision-externa">Cuándo conviene una revisión externa</h2>

<p>Si tienes más de 10 personas y nadie tiene la seguridad como tarea principal; si manejas datos personales de clientes, pagos o información médica; si trabajas con clientes que exigen cumplir normas (ISO 27001, Ley 21.719); o si ya tuviste un incidente y no quedó claro qué pasó. Una auditoría revisa dependencias, accesos y configuraciones, y entrega un informe con prioridades.</p>

<p>En <a href="/servicios/ciberseguridad">Innovatio-IT</a> hacemos ese tipo de revisión desde $450.000, con informe técnico, informe ejecutivo y plan de corrección. Si quieres saber en qué estado están tus sistemas, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li><a href="https://www.zdnet.com/article/microsoft-using-multi-factor-authentication-blocks-99-9-of-account-hacks/" target="_blank" rel="noopener noreferrer">Microsoft / ZDNet — MFA blocks 99.9% of automated attacks (2019)</a></li>
  <li><a href="https://www.proofpoint.com/us/resources/threat-reports/state-of-phish" target="_blank" rel="noopener noreferrer">Proofpoint — State of the Phish</a></li>
  <li><a href="https://www.denverpost.com/2016/10/23/small-companies-cyber-attack-out-of-business/" target="_blank" rel="noopener noreferrer">Denver Post / National Cyber Security Alliance — Small business closure after cyberattack (2016)</a></li>
  <li><a href="https://www.lastpass.com/-/media/9FE0BF5DC473413B8AB4DF3BD8688295.pdf" target="_blank" rel="noopener noreferrer">LastPass — Psychology of Passwords</a></li>
</ul>`,
  },
  "ia-empresas-chile-como-empezar": {
    ...meta("ia-empresas-chile-como-empezar"),
    content: `<p>La forma más común de perder plata con inteligencia artificial es partir comprando herramientas. La segunda es contratar un proyecto grande sin haber probado nada. Un piloto pequeño y medible evita las dos.</p>

<h2 id="parte-por-el-proceso">Parte por el proceso, no por la herramienta</h2>

<p>Elige una tarea repetitiva que hoy consuma tiempo del equipo: responder las mismas preguntas por correo, clasificar solicitudes, extraer datos de facturas, resumir reuniones. Que sea frecuente, que tenga un resultado claro y que hoy ocupe a alguien varias horas a la semana. Si el proceso es raro o cambia cada semana, no es buen primer candidato.</p>

<h2 id="cuatro-formas-de-partir">Cuatro formas de partir, según lo que necesitas</h2>

<div class="tabla-scroll">
<table>
  <thead>
    <tr>
      <th>Opción</th>
      <th>Qué es</th>
      <th>Cuándo sirve</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Asistente de uso general</td>
      <td>Licencia mensual por persona (ChatGPT, Claude u otro)</td>
      <td>Redactar, resumir, revisar textos</td>
    </tr>
    <tr>
      <td>Automatización sin código</td>
      <td>Flujos entre servicios con Make o Zapier más un modelo</td>
      <td>Procesos que ya viven en planillas o correo</td>
    </tr>
    <tr>
      <td>Búsqueda asistida sobre documentos</td>
      <td>Chat que responde usando manuales y archivos propios, con cita a la fuente</td>
      <td>Soporte interno, procedimientos, normativa</td>
    </tr>
    <tr>
      <td>Desarrollo a medida</td>
      <td>Flujo y modelo integrados a tus sistemas</td>
      <td>Cuando el volumen o los datos justifican la inversión</td>
    </tr>
  </tbody>
</table>
</div>

<p>En nuestra lista de precios, una estrategia de IA parte en $300.000 y una implementación en $1.500.000. Un piloto acotado debería costar menos que eso y ocupar semanas, no meses.</p>

<h2 id="como-armar-un-piloto">Cómo armar un piloto de dos semanas</h2>

<ol>
  <li><strong>Define una tarea y un resultado concreto.</strong> Por ejemplo: responder el 80% de las consultas repetitivas por WhatsApp con un borrador que una persona revisa y envía.</li>
  <li><strong>Usa los datos y herramientas que ya tienes.</strong> Si el conocimiento está en tres manuales y un correo, parte con eso.</li>
  <li><strong>Fija la métrica antes de empezar.</strong> Tiempo por caso, cantidad de casos resueltos sin retrabajo, tasa de error comparada con el proceso actual.</li>
  <li><strong>Que lo use el equipo desde el primer día.</strong> Un piloto que solo prueba el proveedor no dice nada.</li>
  <li><strong>Decide al final: escalar, ajustar o cerrar.</strong> Si no ahorra tiempo o nadie lo usa, se cierra sin culpa.</li>
</ol>

<h2 id="que-medir">Qué medir</h2>

<p>Tiempo ahorrado a la semana, tasa de error, cantidad de revisiones humanas que siguen siendo necesarias, costo por consulta o por tarea, y si el equipo lo sigue usando en la semana tres. Con esos cinco números se puede decidir si vale la pena ampliar el alcance.</p>

<h2 id="errores-que-conviene-evitar">Errores que conviene evitar</h2>

<ul>
  <li>Poner "usar IA" como objetivo. Mejor: "resolver este proceso en la mitad del tiempo".</li>
  <li>Subir datos de clientes a servicios externos sin revisar qué hace el proveedor con ellos.</li>
  <li>Dejar decisiones importantes en manos del modelo sin revisión humana: créditos, despidos, diagnósticos.</li>
  <li>Comprar varias herramientas para el mismo uso. Es mejor dominar una.</li>
</ul>

<h2 id="nuestro-enfoque">Nuestro enfoque</h2>

<p>En <a href="/servicios/ia">Innovatio-IT</a> trabajamos con procesos concretos y medimos el resultado antes de ampliar el alcance. Si tienes una tarea repetitiva que quieres evaluar, <a href="/contacto">cuéntanos</a> y te decimos si conviene un piloto o no.</p>`,
  },
};

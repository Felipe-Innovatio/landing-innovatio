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

<p>Correr un modelo en una máquina propia salió de la fase de prueba. Hoy una tarjeta de 24 GB usada mueve modelos abiertos de 30 a 35 mil millones de parámetros a velocidad de chat, y eso cambia la conversación: ya no se trata de si se puede, sino de cuándo conviene pagar el hardware en vez de pagar por token. Estas son las ventajas concretas de tenerlo en casa o en la oficina.</p>

<ul>
  <li><strong>Los datos no salen de tu red.</strong> En Chile la Ley 21.719 de Protección de Datos Personales entra en plena vigencia el 1 de diciembre de 2026 y crea una agencia con facultades para multar. Mandar fichas de clientes, correos o historiales a una API en el exterior implica transferir datos a un tercero; con el modelo en tu máquina, el texto se procesa donde mismo está guardado. Para salud, estudios jurídicos, datos financieros o contratos con cláusulas de confidencialidad, eso suele pesar más que la velocidad.</li>
  <li><strong>El costo por token es bajo y predecible.</strong> Medido en nuestra RTX 3090 (los detalles están en <a href="/blog/rtx-3090-ia-local-mediciones-reales">el artículo de la tarjeta</a>), un millón de tokens de salida cuesta entre $77 y $516 de electricidad, solo contando la GPU y a $238 el kWh (tarifa BT1 de Enel Distribución, noviembre de 2026). La misma clase de modelo abierto (Qwen3.8 27B) se cobra en OpenRouter entre US$1,25 y US$3,20 por millón de tokens de salida según el proveedor, con una mediana cercana a US$1,95, al 27 de diciembre de 2026: unos $1.267 a $3.244. El ahorro aparece con volumen; con poco uso, no.</li>
  <li><strong>No hay cuotas, cambios de precio ni modelos que desaparecen.</strong> Una API puede subir tarifas, retirar la versión que usabas o cambiar límites. En 2026 el arriendo de una B200 subió de una mediana cercana a US$5,20 por hora en enero a US$8,75 en diciembre (VRAMfarm, 15 de diciembre de 2026). Un modelo descargado sigue respondiendo igual en marzo, y también sin internet.</li>
  <li><strong>El modelo y los registros quedan bajo tu control.</strong> Los pesos abiertos se pueden cuantizar, ajustar con datos propios y versionar como cualquier otro artefacto. Las conversaciones y los documentos que se pegan en el prompt no pasan por el registro de un proveedor externo.</li>
  <li><strong>Para tareas acotadas, la calidad ya alcanza.</strong> En esta máquina un modelo MoE de 35B con 3B activos genera a 115 tokens por segundo en una 3090, y un denso de 30B a 48. En una prueba propia con 20 problemas difíciles de AtCoder del set LiveCodeBench, Muse Glimmer 1.5 30B resolvió 13 y Qwen4 5 (24 de diciembre de 2026). Para lo más difícil los modelos frontera de la nube siguen arriba; para clasificar, resumir, extraer datos, atender un chat interno o correr un agente toda la noche, lo local compite.</li>
</ul>

<p>Lo que estas ventajas no borran: la tarjeta se compra, se enfría, gasta luz y hay que administrarla. La sección de costos más abajo pone números a esa parte.</p>

<p><strong>Serie «Pagar menos para correr local»:</strong> esta guía es el mapa. La medición a fondo de la RTX 3090 está en <a href="/blog/rtx-3090-ia-local-mediciones-reales">RTX 3090 para IA local: mediciones reales en una máquina de 24 GB</a>.</p>

<h2 id="precios-diciembre-2026">Cuánto cuesta cada camino en diciembre de 2026</h2>

<p>El precio del hardware usado se movió en contra durante 2026. Una RTX 3090 costaba del orden de US$600 a US$800 en marzo (XDA Developers, 15 de marzo de 2026, citado por PromptQuorum) y hoy se vende por US$1.500 a US$1.725: la mediana de 225 ventas cerradas en eBay Estados Unidos entre el 13 y el 23 de noviembre fue US$1.650 (InsiderLLM, vía PromptQuorum, 23 de diciembre de 2026). GPUDojo la lista desde US$1.699 el 27 de diciembre de 2026. La escasez de memoria arrastró también a las tarjetas de datacentro: la MI50 de 32 GB se ofrece entre US$780 y US$930 (OpenClaw DC, 24 de diciembre de 2026), cuando en septiembre pedía entre US$600 y US$830.</p>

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
      <td>US$1.699 usada (GPUDojo, 27-dic-2026); rango US$1.500–1.725 (InsiderLLM, 23-nov-2026)</td>
      <td>Medido en esta máquina: 115 tok/s con MoE de 35B, 48 tok/s con denso de 30B, 41 tok/s con denso de 27B. Límite a 300 W.</td>
      <td>Es la ruta con menos fricción si necesitas CUDA y hasta 24 GB. Detalle en <a href="/blog/rtx-3090-ia-local-mediciones-reales">el artículo de la 3090</a>.</td>
    </tr>
    <tr>
      <td><strong>Tesla V100 32 GB</strong></td>
      <td>32 GB HBM2, 900 GB/s, 250 W</td>
      <td>US$950 usada (GPUDojo, 27-dic-2026; eBay US$959,97 entregada)</td>
      <td>Estimación del tracker: ~68 tok/s de generación y ~250 tok/s de prefill (no es medición propia). Arquitectura Volta de 2017; CUDA sí, kernels nuevos con menos soporte.</td>
      <td>32 GB a buen precio, con más paciencia de configuración. La unidad propia está pendiente de conectar; no hay cifras medidas locales todavía.</td>
    </tr>
    <tr>
      <td><strong>AMD Instinct MI50 32 GB</strong></td>
      <td>32 GB HBM2, 1.024 GB/s, 300 W</td>
      <td>US$780–930 en pedidos de eBay US (OpenClaw DC, 24-dic-2026)</td>
      <td>Llama 2 7B Q4_0 en Vulkan: ~1.127 tok/s de prompt y ~118 tok/s de generación (llama.cpp #10879 y #15021, vía OpenClaw DC, 24-dic-2026). ROCm 10.2.0 (18-nov-2026) no la soporta; va por Vulkan o un fork comunitario gfx906. Es pasiva y sin salida de video.</td>
      <td>Solo para quien disfruta el setup y quiere 32 GB de VRAM por poco dinero. No es una tarjeta para instalar y olvidar.</td>
    </tr>
    <tr>
      <td><strong>Mac (Mac mini M6 / M5 Pro, Mac Studio M5 Max / M5 Ultra)</strong></td>
      <td>Memoria unificada: hasta 32 GB en el mini M6 (170 GB/s), 64 GB en el mini M5 Pro (307 GB/s), 128 GB en el Studio M5 Max (614 GB/s) y 512 GB en el Studio M5 Ultra (1,2 TB/s)</td>
      <td>Apple Chile, 22-sep-2026: Mac mini M6 desde $1.049.990; mini M5 Pro desde $1.999.990; Studio M5 Max desde $2.999.990; Studio M5 Ultra desde $6.799.990. La configuración de 128 GB del Studio M5 Max costaba 5.889 € en España (Hardwai, 19-dic-2026).</td>
      <td>Cabe un modelo de 70 a 120 mil millones en 4 bits; generación decente, procesamiento de prompts más lento que en una GPU dedicada, muy silenciosa y de bajo consumo. Sin CUDA.</td>
      <td>Cuando necesitas memoria grande y silencio en la oficina, y la velocidad máxima no es el factor decisivo.</td>
    </tr>
    <tr>
      <td><strong>NVIDIA DGX Spark</strong></td>
      <td>128 GB LPDDR5X unificada, 273 GB/s, 1 PFLOP FP4</td>
      <td>US$6.950 la versión de 128 GB y 4 TB desde el 2-oct-2026; la de 64 GB, US$4.999 (Betterclaw, oct-2026). En Chile la vende PNY vía Centrale.cl, sin precio público.</td>
      <td>GB10 con DGX OS y CUDA; corre hasta 200B de parámetros según NVIDIA, pero la velocidad de tokens la limita el ancho de banda: en inferencia no supera a una RTX 5090 (Betterclaw).</td>
      <td>Agentes encendidos todo el día con CUDA y modelos que no caben en 24 o 32 GB. No es una máquina de máxima velocidad.</td>
    </tr>
    <tr>
      <td><strong>Nube: B200</strong></td>
      <td>192 GB HBM3e, 8 TB/s, 4.500 TFLOPS FP8</td>
      <td>US$5,50/h el más barato bajo demanda (Nebius), mediana US$8,74/h, AWS US$14,24/h (CloudGPUIndex, 27-dic-2026); spot desde US$1,74/h. Mediana de mercado ~US$7,55/h (VRAMfarm, 15-dic-2026).</td>
      <td>Modelos frontera, entrenamiento y trabajos grandes sin inversión inicial. Un nodo de 8 tarjetas parte en US$32.120 al mes en Nebius (730 horas).</td>
      <td>Picos de trabajo, modelos de frontera o entrenamiento. Caro para uso constante y para modelos que caben en una tarjeta.</td>
    </tr>
  </tbody>
</table>
</div>

<h2 id="como-elegir">Cómo elegir según tu caso</h2>

<ul>
  <li><strong>Si los datos no pueden salir de la empresa:</strong> la decisión es local. Con 24 GB alcanza para un MoE de 35B a 4 bits o un denso de 27 a 30B, que cubre la mayoría de los casos internos; la 3090 es la ruta con menos fricción de software porque CUDA y llama.cpp funcionan sin parches. Si el modelo no cabe en 24 GB, el siguiente salto real es 128 GB de memoria unificada: Mac Studio o DGX Spark.</li>
  <li><strong>Si el uso es esporádico:</strong> alquilar. Una 3090 se arrienda desde US$0,16 la hora, con una mediana de US$0,21 (PromptQuorum, 23-dic-2026). Contra ese precio, comprar una usada a US$1.650 recién se paga después de unas 11.500 horas de uso, cerca de cuatro años a 8 horas diarias, y eso ya descontando la electricidad.</li>
  <li><strong>Si el volumen es alto y constante:</strong> local y con la potencia limitada. A 115 tokens por segundo, la tarjeta amortizada en tres años a 8 horas diarias suma unos $476 por millón de tokens de hardware, más unos $135 de electricidad; arrendar la misma tarjeta a la mediana cuesta cerca de $213 la hora.</li>
  <li><strong>Si necesitas modelos de 70B o más y no te complica pagar por memoria:</strong> un Mac con 128 GB o una DGX Spark. Ambos cambian ancho de banda por memoria: 614 GB/s la Mac Studio M5 Max y 273 GB/s la DGX Spark, contra 936 GB/s de la 3090. Sirven para cargar modelos grandes, no para generarlos más rápido.</li>
  <li><strong>Si necesitas lo mejor de cada mes o entrenar:</strong> nube. Una B200 por hora cuesta entre US$5,50 y US$14,24 según el proveedor (CloudGPUIndex, 27-dic-2026), sin inversión inicial y sin mantener nada.</li>
</ul>

<h2 id="el-costo-que-no-es-la-tarjeta">El costo que no es la tarjeta</h2>

<p>Dos cifras de la cuenta eléctrica con la tarifa de $238 el kWh, solo la GPU: una tarjeta a 300 W las 24 horas consume 219 kWh al mes y cuesta $52.122; encendida pero ociosa, a 49 W medidos, cuesta $8.513 al mes. Si el equipo tiene un modelo denso de 30B trabajando de verdad, la tarjeta llega a unos 375 W de promedio y 419 W de pico, como se ve en el artículo de la RTX 3090.</p>

<p>Por eso limitar la potencia importa. En esta máquina la 3090 trabaja a 300 W: pierde entre 5% y 8% de velocidad y baja entre 5 y 8 °C respecto de los 420 W de fábrica, según la medición previa del script que se usa en el host. Ahora, el costo grande de tener un modelo local no es la luz: es la tarjeta comprada y ociosa. Si se va a usar dos horas al día, la API o el arriendo por hora suelen salir más baratos, aunque los datos puedan quedarse adentro.</p>

<h2 id="que-hacemos-nosotros">Qué hacemos nosotros</h2>

<p>En <a href="/servicios/ia">Innovatio-IT</a> armamos pilotos de IA local cuando el caso lo justifica: partimos midiendo cuántos tokens y cuántas horas necesita el proceso, y con eso se decide si conviene una tarjeta, una máquina de memoria grande o una API. Si quieres revisar tu caso, <a href="/contacto">escríbenos</a>.</p>

<h2 id="fuentes">Fuentes</h2>
<ul>
  <li><a href="https://www.bcn.cl/leychile/navegar?idNorma=1209272" target="_blank" rel="noopener noreferrer">BCN — Ley 21.719 de Protección de Datos Personales</a> · <a href="https://www.apexpymes.cl/blog/ley-proteccion-datos-personales-pymes-chile" target="_blank" rel="noopener noreferrer">Apexpymes — entrada en vigencia el 1 de diciembre de 2026</a></li>
  <li><a href="https://openrouter.ai/qwen/qwen3.8-27b" target="_blank" rel="noopener noreferrer">OpenRouter — Qwen3.8 27B, precios por proveedor (leído el 27-dic-2026)</a></li>
  <li><a href="https://www.promptquorum.com/es/power-local-llm/rtx-3090-local-llm-buy-or-rent" target="_blank" rel="noopener noreferrer">PromptQuorum — RTX 3090 para LLM local: comprar usada o alquilar (23-dic-2026), con datos de InsiderLLM (23-nov-2026) y XDA Developers (15-mar-2026)</a></li>
  <li><a href="https://gpudojo.com/" target="_blank" rel="noopener noreferrer">GPUDojo — precios usados de RTX 3090 y ranking (27-dic-2026)</a> · <a href="https://gpudojo.com/tesla-v100" target="_blank" rel="noopener noreferrer">GPUDojo — Tesla V100 32GB (27-dic-2026)</a></li>
  <li><a href="https://openclawdc.com/blog/amd-mi50-32gb-local-llm/" target="_blank" rel="noopener noreferrer">OpenClaw DC — AMD Instinct MI50 32GB para LLM locales (24-dic-2026; ROCm 10.2.0 del 18-nov-2026)</a></li>
  <li><a href="https://www.apple.com/cl/newsroom/2026/09/the-new-mac-mini-and-mac-studio-are-available-today/" target="_blank" rel="noopener noreferrer">Apple Chile — nuevas Mac mini y Mac Studio: precios y disponibilidad (22-sep-2026)</a> · <a href="https://www.apple.com/cl/mac-studio/" target="_blank" rel="noopener noreferrer">Apple — Mac Studio, especificaciones</a> · <a href="https://hardwai.com/equipos/apple-mac-studio-m5-max/" target="_blank" rel="noopener noreferrer">Hardwai — Mac Studio M5 Max 128 GB (19-dic-2026)</a></li>
  <li><a href="https://www.nvidia.com/en-us/products/workstations/dgx-spark/" target="_blank" rel="noopener noreferrer">NVIDIA — DGX Spark</a> · <a href="https://www.betterclaw.io/blog/alternativas-dgx-spark" target="_blank" rel="noopener noreferrer">Betterclaw — alternativas a DGX Spark: precios 2026</a> · <a href="https://centrale.cl/producto/supercomputador-para-ia-pny-nvidia-dgx-spark-gb10-blackwell-128gb-4tb-1000-tops/" target="_blank" rel="noopener noreferrer">Centrale.cl — PNY DGX Spark 128GB (ficha)</a></li>
  <li><a href="https://cloudgpuindex.com/gpu/b200/" target="_blank" rel="noopener noreferrer">CloudGPUIndex — NVIDIA B200 por hora (27-dic-2026)</a> · <a href="https://vramfarm.com/en/blog/b200-rental-price/" target="_blank" rel="noopener noreferrer">VRAMfarm — B200 price per hour, diciembre 2026 (15-dic-2026)</a></li>
  <li><a href="https://calculadoraenlinea.cl/calculadora-consumo-electrico" target="_blank" rel="noopener noreferrer">Calculadora en línea — tarifa BT1 Enel Distribución, noviembre de 2026 ($238/kWh con IVA)</a> · <a href="https://www.solarprochile.com/valor-kwh/cge" target="_blank" rel="noopener noreferrer">SolarPro Chile — tarifa BT1 CGE vigente desde el 1-dic-2026 ($225–288/kWh)</a></li>
  <li><a href="https://dolaramerica.com/es/chile/historico/2026-12/" target="_blank" rel="noopener noreferrer">Dólar en Chile, diciembre de 2026: $1.013,83 el 27-dic-2026</a></li>
  <li>Mediciones propias en server-felipe (RTX 3090 24 GB), 27-dic-2026: ver <a href="/blog/rtx-3090-ia-local-mediciones-reales">RTX 3090 para IA local: mediciones reales</a>.</li>
</ul>`,
  },
  "rtx-3090-ia-local-mediciones-reales": {
    ...meta("rtx-3090-ia-local-mediciones-reales"),
    content: `<h2 id="ventajas-hoy">Las ventajas de correr IA local hoy</h2>

<p>Antes de los números, el motivo. Tener un modelo propio tiene sentido hoy por cinco razones concretas: los datos no salen de la red (relevante con la Ley 21.719 vigente desde el 1 de diciembre de 2026), el costo por millón de tokens se paga en electricidad y no en una lista de precios ajena, no hay cuotas ni modelos que se retiran a mitad de proyecto, los pesos se pueden ajustar y versionar, y para tareas acotadas la calidad de los modelos abiertos ya compite. La comparación completa de alternativas está en <a href="/blog/pagar-menos-correr-local-guia-2026">Pagar menos para correr IA local: guía de hardware en 2026</a>; acá se mide qué da una RTX 3090 en esta máquina.</p>

<p>Lo que sigue son mediciones propias, hechas el 27 de diciembre de 2026 en server-felipe: una RTX 3090 de 24 GB con driver 595.112.07, Ryzen 7 5700X, 92 GB de RAM, Ubuntu 26.04 y fuente de 850 W. Sirve para saber qué cabe en 24 GB, a qué velocidad y cuánta luz gasta.</p>

<h2 id="la-maquina">La máquina y cómo se midió</h2>

<ul>
  <li><strong>Motor:</strong> llama.cpp build 7a7142b, compilado para CUDA 13.0, servido con <code>llama-server</code> en un puerto local. Los tokens por segundo son los que reporta el propio servidor en la respuesta (campo <code>timings</code>).</li>
  <li><strong>Generación:</strong> un pedido de 192 tokens nuevos con temperatura 0,3, después de un calentamiento de 8 tokens.</li>
  <li><strong>Prefill:</strong> un texto de unos 2.250 tokens (8.000 caracteres de prosa en español) y una respuesta de 16 tokens.</li>
  <li><strong>VRAM:</strong> lectura de <code>nvidia-smi</code> tras la carga y máximo durante la corrida.</li>
  <li><strong>Consumo:</strong> <code>power.draw</code> de la GPU, leído por <code>nvidia-smi</code> cada 0,2 segundos. La máquina no tiene medidor de pared: lo que se informa es la potencia de la tarjeta, no la del enchufe.</li>
  <li><strong>Límite de potencia:</strong> las pruebas se hicieron con el límite de fábrica de 420 W y en ráfagas cortas (192 tokens por pedido). En operación normal esta máquina corre a 300 W; el porqué está en la sección de consumo.</li>
</ul>

<h2 id="resultados">Resultados: tres modelos en la misma tarjeta</h2>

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

<p>Tiempos de carga: 1,0 s el 4B, 5,0 s el denso de 30B y 7,1 s el MoE de 35B. Temperatura máxima de la GPU durante las pruebas: 75 °C, 76 °C y 68 °C, respectivamente. En reposo, antes de cargar nada, la tarjeta marca entre 47 y 49 W y entre 52 y 60 °C.</p>

<p>Lo primero que salta es la diferencia entre el denso de 30B y el MoE de 35B. El MoE tiene más parámetros totales, ocupa más VRAM y aun así genera 2,4 veces más rápido (114,7 contra 48,1 tokens por segundo) y consume menos: 234 W de promedio contra 375 W. El motivo es que por cada token solo se ejecutan unos 3B de parámetros activos, no los 35B. El 4B, en cambio, corre a 190 tokens por segundo con un cuarto de la memoria y menos de 5 GB de VRAM.</p>

<p>El prefill corto (2.250 tokens) no es el punto fuerte de este formato de prueba, pero ordena: el 4B procesa el contexto a 6.593 tokens por segundo, el MoE a 1.961 y el denso de 30B a 1.538. Con contextos largos el mismo Qwen4 medido antes en esta máquina llegó a 3.130–3.833 tokens por segundo de prefill y a ~115 tokens por segundo de generación, como muestra la tabla siguiente.</p>

<h2 id="mismo-modelo-otros-motores">El mismo Qwen4 con otros motores y contextos</h2>

<p>Estas son mediciones previas de la misma tarjeta, con Qwen4-35B-A3B y el mismo protocolo de 400 tokens de generación más un prefill de ~35.000 tokens. Sirven para ver cuánto cambia el resultado según el motor, el contexto y dónde se guarda la tabla de embeddings (PLE):</p>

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

<p>Dos cosas explican casi todo el salto de la tabla. La primera es el motor: seppia usa decodificación especulativa (un modelo borrador pequeño propone varios tokens y el grande los acepta o rechaza), y con eso pasa de ~115 a ~342 tokens por segundo con el mismo modelo y la misma tarjeta. La segunda es la memoria: a 1M de contexto completo el MoE no entra con todo en 24 GB si se quieren mantener velocidades altas; con <code>--cpu-moe</code> los expertos viven en RAM y entra, pero cae a 38,6 tokens por segundo y 422 de prefill. Con seppia la tabla de embeddings queda fijada en RAM fuera de la VRAM y el contexto largo se paga con menos tok/s (287 a 1M), no con una caída.

<h2 id="consumo">Consumo y costo por millón de tokens</h2>

<p>El consumo de la tarjeta cambia bastante según el modelo. Un denso de 30B trabajando de verdad se acerca al límite de fábrica: 375 W de promedio y 419 W de pico en esta medición. El MoE de 35B se queda en 234 W de promedio y 339 W de pico, y el 4B en 222 W de promedio. La temperatura máxima quedó entre 68 °C y 76 °C en ráfagas cortas.</p>

<p>Con esos números se puede estimar cuánto cuesta generar un millón de tokens de salida. La tarifa usada es $238 por kWh (BT1 de Enel Distribución, noviembre de 2026, con IVA). La columna “solo GPU” es el consumo medido de la tarjeta; la última agrega 100 W estimados para el resto del equipo (CPU, placa, fuente), que en esta máquina no se midió porque no hay medidor de pared.</p>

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

<p>Para comparar: un modelo abierto de esa clase (Qwen3.8 27B) se cobra en OpenRouter entre US$1,25 y US$3,20 por millón de tokens de salida según el proveedor, con una mediana cercana a US$1,95, al 27 de diciembre de 2026; al dólar observado de $1.013,83 son unos $1.267 a $3.244. La luz es una fracción de eso. Lo que falta en la comparación es la tarjeta: una RTX 3090 usada se lista desde US$1.699 (GPUDojo, 27-dic-2026), unos $1,72 millones. Amortizada en tres años a 8 horas diarias, a 114,7 tokens por segundo, el hardware suma unos $476 por millón de tokens y la electricidad del MoE unos $135 más: alrededor de $611 por millón, todavía por debajo de la API para ese modelo.</p>

<p>El detalle importa cuando se usa poco. Una 3090 de arriendo cuesta una mediana de US$0,21 la hora (PromptQuorum, 23-dic-2026); a esa tarifa, comprar la tarjeta recién conviene después de unas 11.500 horas de uso, cerca de cuatro años a 8 horas diarias, ya descontada la electricidad. Y si el equipo se queda encendido sin trabajar, el gasto sigue: a 300 W las 24 horas la GPU cuesta $52.122 al mes (solo GPU, a $238/kWh), y ociosa a 49 W cuesta $8.513 al mes.</p>

<h2 id="tres-avisos">Tres avisos sobre esta tarjeta</h2>

<ul>
  <li><strong>El límite de potencia no es un detalle.</strong> Con los 420 W de fábrica, el denso de 30B llegó a 419 W de pico en esta prueba y la temperatura a 76 °C. Esta misma máquina se apagó en duro una vez bajo carga sostenida cuando la GPU marcó 417 W. Por eso en operación normal la 3090 corre a 300 W: según la medición previa del script que se usa en el host, eso cuesta entre 5% y 8% de tokens por segundo y baja entre 5 y 8 °C. Las cifras de este artículo se tomaron en ráfagas cortas con el límite de fábrica; en operación continua conviene el límite de 300 W.</li>
  <li><strong>La VRAM es un acantilado.</strong> Un modelo que cabe funciona a toda velocidad; uno que se pasa, aunque sea por poco, derrama capas a la RAM y se cae a una fracción de la velocidad. En 24 GB entran: un 4B a 4 bits con menos de 5 GB, un denso de 30B a 4 bits con 16,2 GB, y un MoE de 35B a 4 bits con unos 21 GB usando KV cuantizado. Un denso de 27B a 262k de contexto queda al borde: 23.189 MiB de pico.</li>
  <li><strong>La fuente y el calor pesan.</strong> NVIDIA pide una fuente de 750 W para la 3090 (ficha de la tarjeta recogida por <a href="https://hwland.cl/blog/rtx-3090-usada-conviene-2026-o-rtx-5070-nueva-chile" target="_blank" rel="noopener noreferrer">HardwareLand, 27-dic-2026</a>). Con 420 W de límite y carga sostenida, esta máquina lo pagó caro una vez. Si la tarjeta es usada, conviene revisar ventiladores, temperaturas y que el modelo coincida con lo que dice la ficha.</li>
</ul>

<h2 id="cuando-conviene">Cuándo conviene comprarla</h2>

<p>Si el uso es constante, los datos no pueden salir de la empresa o vas a correr agentes buena parte del día, la 3090 sigue siendo la forma más económica de tener 24 GB con CUDA funcionando sin parches. A 115 tokens por segundo con un MoE de 35B o 48 con un denso de 30B hay velocidad de sobra para un chat interno, un RAG o un agente que trabaja de noche. Si el uso es de dos horas al día, o si el modelo que necesitas no entra en 24 GB a 4 bits, el arriendo por hora o una máquina de 128 GB de memoria unificada tienen más sentido; la comparación está en <a href="/blog/pagar-menos-correr-local-guia-2026">la guía de la serie</a>.</p>

<p>En <a href="/servicios/ia">Innovatio-IT</a> medimos el caso antes de recomendar hardware: cuántos tokens, cuántas horas y qué datos. Si quieres hacer esa cuenta con tu proceso, <a href="/contacto">escríbenos</a>.</p>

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

<p>Como contexto: más del 40% de los sitios que mide W3Techs usan WordPress. No es un problema en sí; explica por qué la mayoría de las ofertas económicas se construye sobre esa plataforma.</p>

<h2 id="que-compras-en-cada-tramo">Qué compras en cada tramo</h2>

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

<p>No hay una opción mejor en abstracto. Lo que sigue es una comparación honesta para que elijas según tu caso.</p>

<h2 id="que-es-cada-uno">Qué es cada uno</h2>

<p><strong>WordPress</strong> es un gestor de contenido con temas y plugins. Se instala rápido, tiene una comunidad enorme y permite que una persona sin formación técnica publique y edite páginas. W3Techs lo mide en más del 40% de los sitios web: eso trae ventajas (documentación, soporte, gente disponible) y también desventajas (es un blanco frecuente de escaneos automáticos y hay que mantener plugins al día).</p>

<p><strong>El código a medida</strong> es una aplicación escrita para tu caso, con las dependencias necesarias y nada más. No hay plugins de terceros salvo los que se elijan. El repositorio queda en tu cuenta y puedes cambiar de proveedor sin rehacer el proyecto.</p>

<h2 id="comparacion-punto-por-punto">Comparación punto por punto</h2>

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
    content: `<p>Una pyme no necesita un departamento de seguridad para reducir buena parte del riesgo. Necesita tener cinco cosas básicas al día y saber qué hacer cuando algo falla. La mayoría de los incidentes en empresas chicas parte por un correo de phishing, una contraseña reutilizada o un sistema sin actualizar.</p>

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

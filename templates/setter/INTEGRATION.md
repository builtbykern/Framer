# Setter — qué hace falta y cómo se integra en Framer

Escrito el 4 de diciembre de 2026, después de la segunda pasada del prototipo. Este documento cierra la fase de diseño: dice qué ha enseñado el prototipo, lista todo lo que la construcción necesita y propone el orden para llevarlo a Framer. **En Framer no se ha tocado nada todavía.**

- Qué se ve: [`prototype/setter-prototype.html`](prototype/setter-prototype.html) (un solo archivo, se abre en el navegador).
- Qué manda en lo visual: [`BRAND.md`](BRAND.md). Qué manda en contenido y páginas: [`SPEC.md`](SPEC.md).

## 1. Dónde estamos

| | |
|---|---|
| Páginas prototipadas | 32 rutas: 18 tipos de página, con 4 estancias, 8 servicios y 5 artículos de detalle |
| Anchos revisados | 1440, 1024 y 390, las 32 rutas en cada uno |
| Desbordamiento horizontal | Ninguno en ningún ancho |
| Errores de consola | Ninguno |
| Enlaces internos | 256, todos llevan a una página que existe |
| Interacciones probadas | 25 comprobaciones automáticas, todas pasan: pelota (hero, cabeceras, pie, FAQ, 404), interruptor Día/Noche, pila de notas, línea que se dibuja, "A day here" pasando a noche, formulario con estado de envío, FAQ, menú de móvil, arrastre táctil y movimiento reducido |
| Lo que no se ha probado | Safari y un teléfono real (aquí solo hay Chromium). Nada en Framer |

El prototipo es HTML y CSS con un poco de JavaScript. Sirve para decidir el diseño y para saber qué pedirle a Framer; no es código que se vaya a reutilizar.

## 2. Qué cambió en la segunda pasada

Pediste más nivel, más juego y fuera las zonas genéricas. La regla que usé: **si un bloque podría estar en la plantilla de un dentista, se sustituye por un objeto de la casa.**

| Antes (genérico) | Ahora |
|---|---|
| Fila de tres cifras | Chapas de perro colgando de un alambre, cada una a su altura |
| Lista numerada "cómo funciona" | Tres pasos ensartados en una correa dibujada, con un lazo |
| Tres tarjetas de horario | Una mano de cinco tarjetas de hora, como naipes |
| Tabla de precios y su avance en Home | Un tique de caja: "Added at the desk … $0", "surprises … none", sello y código de barras. La página de tarifas entera es el tique largo |
| Testimonio con comillas | Pegatina redonda con el nombre, raza y edad del perro, y la frase del dueño |
| Círculos con la cara del equipo | Fotos en papel con un pie escrito: "Decides who plays with whom" |
| "Enviamos un informe diario" | Una pila de cuatro notas y una foto que se pueden barajar. La última dice "Slept." |
| La misma cabecera en todas las páginas | Cada página tiene su tarjeta con su dibujo: el perro dormido y la pelota como luna (Stays), día sobre noche (A day here), un "?" cuyo punto es la pelota (FAQ)… |
| Bloque final "contacta" | Tarjeta amarilla con el perro dormido encima del borde |
| Un solo tamaño de título | Los títulos de sección también son tipografía de cartel (estilo nuevo, Display M) |
| 404 con un botón | Un 4●4 gigante cuyo cero es la pelota |

Además: la pelota está en todas las páginas y siempre se puede lanzar; hay una fila con los nombres de los perros de hoy; las fotos de habitación llevan una etiqueta de llavero con número y precio.

## 3. Inventario

### 3.1 Estilos

- **9 estilos de color** (antes 8). El nuevo es `Surface Raised` (`#FBF7EE`), el papel de los objetos. Tabla y contrastes en `BRAND.md` §3.
- **11 estilos de texto** con valores para escritorio, tablet y móvil. El nuevo es Display M (76 / 56 / 40). Heading baja a 40 / 34 / 28. Tabla en `BRAND.md` §4.
- **Breakpoints:** los de Framer por defecto. Escritorio desde 1200 (dibujado a 1440), tablet de 810 a 1199 (dibujado a 1024), móvil hasta 809 (dibujado a 390). El canon decía 768, que en Framer ya es móvil.
- **Tres fuentes** de Google Fonts: Bricolage Grotesque (con eje de anchura a 75), Instrument Sans, Newsreader Italic. Por comprobar en Framer: que el eje de anchura de Bricolage se puede fijar a 75 en un estilo de texto.

### 3.2 Componentes

27 componentes. "Variantes" incluye los estados hover y pulsado donde aplica.

| # | Componente | Variantes / propiedades | Se usa en |
|---|---|---|---|
| 1 | Nav | Escritorio, móvil; enlace con pelota debajo en hover y en la página actual | Todas |
| 2 | Menú de móvil | Abierto / cerrado | Todas |
| 3 | Botón píldora | Primario, secundario, oscuro (sobre amarillo), sobre verde; hover: el punto salta | Todas |
| 4 | Pelota | Tamaños; con sombra | Una por página, más la del pie |
| 5 | Hero card | Día / Noche | Home |
| 6 | Interruptor | Día / Noche | Home |
| 7 | Cabecera de página | Tono: lino, verde, mitad y mitad. Hueco para el dibujo | 22 páginas |
| 8 | Fila de nombres (roll call) | — | Home |
| 9 | Chapa | Amarilla, lino, verde; cifra o palabra | Home, Daycare |
| 10 | Alambre con chapas | 3 chapas a distinta altura | Home, Daycare |
| 11 | Tres pasos en una correa | 3 pasos | Home, Visit |
| 12 | Tarjeta de hora | Día / Noche; con o sin dibujo | Home, Daycare, A day here |
| 13 | Mano de tarjetas | 5 tarjetas; en móvil, cascada vertical | Home, Daycare |
| 14 | Foto de habitación con llavero | — | Home, Stays, detalle |
| 15 | Etiqueta de llavero | Número, nombre, precio | 24 apariciones |
| 16 | Tique | Corto, de detalle, largo; pie en zigzag; sello | Home, 12 páginas de detalle, Rates |
| 17 | Línea de tique | Normal, de grupo, total | Dentro del tique |
| 18 | Fila de servicio | Hover amarillo | Home, Services, Daycare |
| 19 | Nota | Normal, corta ("Slept.") | Home, A day here, Journal |
| 20 | Pila de notas | 4 notas y una foto | Home, A day here |
| 21 | Foto en papel | Con pie | Equipo, pila, cabeceras |
| 22 | Pegatina | Amarilla, verde, sello | 34 apariciones |
| 23 | Cita | Pegatina + frase + nombre | Home, Stays, Team |
| 24 | Hoja con pinza | Título, dibujo, lista con vistos | Before you book |
| 25 | Acordeón de pregunta | Abierto / cerrado | FAQ, Before you book |
| 26 | Aviso de reserva | Tarjeta amarilla con el perro dormido | Todas |
| 27 | Pie | Con la pelota como punto del logotipo | Todas |

Más el formulario de reserva (nativo) y los dibujos (ver 3.4).

### 3.3 CMS

Nueve colecciones. Los CSV de [`cms/`](cms/) ya están al día.

| Colección | Filas | Campos | Cambio respecto al brief |
|---|---|---|---|
| Stays | 4 | Title, Slug, Summary, Best for, Size, Night rate, Includes, Image, Gallery, Order | — |
| Services | 8 | Title, Slug, Category, Summary, Best for, Duration, From price, Price unit, Drawing, Order | + Best for, + Drawing |
| Rates | 15 | Service, Group, Dog size, Price, Unit, Note, Order | + Group |
| Team | 4 | Name, Slug, Role, Known for, Bio, Qualification, Portrait, Order | + Known for |
| Journal | 5 | Title, Slug, Date, Category, Excerpt, Body, Drawing | + Drawing; Body escrito |
| FAQ | 8 | Question, Answer, Group, Order | — |
| Day | 9 | Time, Title, Line, Mode, Drawing, Order | + Drawing |
| **Notes** | 4 | Day, Note, Carer, Order | Nueva |
| **Quotes** | 3 | Quote, Name, Dog, Order | Nueva |

Ajustes que Framer va a pedir (el prototipo los resuelve con código y Framer no puede):

| Qué hace el prototipo | Por qué no vale en Framer | Qué propongo |
|---|---|---|
| Parte `Includes` por comas para hacer la lista con vistos | Framer no divide un texto | Campos `Include 1` a `Include 5`; los vacíos se ocultan |
| Calcula "from $78" buscando la tarifa más baja | Framer no calcula mínimos | Usar `Night rate` de Stays y `From price` de Services, que ya existen |
| Escribe "$" delante del número y "Free" si es 0 | Depende del formato de número de Framer | Guardar el precio como texto ("$34", "Free"). La skill `/update-rates` mantiene la coherencia |
| Elige a mano las 4 líneas del tique corto de Home | — | Campo `Featured` (sí/no) en Rates y en Services |
| Agrupa las tarifas con un título por grupo | Una lista de Framer no pone encabezados de grupo | Cinco listas, una por `Group`, dentro del mismo tique |
| Une tamaño, unidad y nota con un punto medio | Framer no concatena campos | Tres textos en fila; el separador se oculta si el campo está vacío |
| Elige el dibujo por su nombre (`Drawing: bowl`) | Un texto no se convierte en vector | Por probar: campo de opción ligado a la variante de un componente "Dibujo". Si no se puede, campo de imagen con el SVG |
| Da a cada elemento de una lista su inclinación y su altura | En una lista de colección todos los elementos son iguales | Ver 4.2 |
| Una cita distinta en cada página | — | Lista con límite 1 y desplazamiento 0, 1, 2 |
| Nombres de la fila de perros | — | Texto fijo dentro del componente (10 nombres). No merece una colección |

Variables de sitio (nombre, teléfono, correo, dirección, horario, URL del portal de reservas): Framer no tiene variables de texto globales; se resuelve con una colección `Site` de una sola fila o con componentes. Se decide al montar el sistema.

### 3.4 Imágenes y dibujos

Todo lo que hay en el prototipo son **pruebas a tamaño de vista previa**. Ninguna es arte final.

| Pieza | Hay | Tamaño actual | Hace falta |
|---|---|---|---|
| Perro de día, recortado | 1 | 635 × 939 | Rehacer: está cortado por el borde derecho y solo funciona pegado a un borde. Entero y a ~2000 px de alto |
| Perro dormido, recortado | 1 | 840 × 479 | Versión a ~2000 px de ancho |
| Retrato del perro (foto de la pila) | 1 | 796 × 1024 | Vale el tamaño; revisar al 100 % |
| Poses nuevas | 0 | — | Opcional, 3: asomado a un borde, cabeza ladeada (FAQ), mirando atrás (404). Hoy esas páginas se resuelven sin perro |
| Habitaciones, portada | 4 | 500 × 500 | 4 a ~2400 px |
| Habitaciones, galería | 0 | — | 2 por habitación = 8. En el prototipo hay un hueco rotulado "photo to make" |
| Finca | 1 | 1024 × 666 | 2 a ~2400 px |
| Equipo | 4 | 248 × 248 | 4 a ~1600 px, cuidador con perro, cara girada |
| Dibujos pequeños | 8 | ~160 px, mapa de bits | 8 en vector. La cartilla y el pestillo hay que redibujarlos: no se entienden |
| Trazos de bolígrafo | En código | — | En vector: correa del hero, línea con lazo de los tres pasos, flechas, vistos, subrayado, rotulador, chispas, alambre de las chapas |
| Formas | En código | — | En vector: pie en zigzag del tique, aro del sello, arco del pie, costura de la pelota, código de barras |
| Marca | En código | — | Logotipo con la pelota, favicon, imagen social |

Total de fotografía final: **20 fotos** (2 de perro, 12 de habitaciones, 2 de finca, 4 de equipo), o **23** con las tres poses nuevas.

### 3.5 Textos

Todos los textos del prototipo son finales en inglés y siguen la voz de `BRAND.md` §7. Faltan solo: Privacy y Terms (hoy son texto de relleno legal), metadatos y descripción de cada página, textos alternativos de las fotos finales.

## 4. Del prototipo a Framer

### 4.1 Interacciones

"Nativo" significa que Framer lo trae y lo he confirmado en su documentación en esta sesión o es una función básica. "Por probar" significa que creo que se puede pero no lo doy por hecho hasta verlo funcionar en una página de pruebas.

| Pieza | En el prototipo | En Framer | Estado | Si no llega |
|---|---|---|---|---|
| Pelota | Se arrastra, se lanza con inercia y rebota en los bordes de su tarjeta | Efecto Drag con límites e inercia | Nativo. Por probar: que el rebote se parezca | Componente de código propio (se podría vender suelto) |
| Día / Noche | Cambia tarjeta, perro, texto y botón | Componente con dos variantes | Nativo. Dentro de un componente no caben listas del CMS: las tarifas van fuera | — |
| A day here | Tarjetas que se apilan; la ventana del perro pasa a noche | Posición fija (sticky) + variante por scroll | Sticky nativo. Por probar: el cambio a noche | Tarjetas de noche en verde y ventana quieta |
| Pila de notas | Cada nota se arrastra dentro de la tarjeta; en táctil solo de lado, para no bloquear el scroll | Efecto Drag en cada nota | Por probar: bloquear la dirección en móvil. El arrastre nativo no trae la nota al frente | En móvil, pila quieta |
| Chapas | Se balancean al pasar el ratón | Variante hover con muelle, girando desde el alambre | Por probar: el punto de giro | Sin balanceo |
| Fila de nombres | Se desplaza sola, despacio | Componente Ticker | Nativo | — |
| Correa del hero y línea de los pasos | Se dibujan una vez | Animación de trazo / efecto de aparición | Por probar la línea de los pasos | Línea quieta |
| Mano de tarjetas | Cada tarjeta sube en hover | Variante hover | Nativo | — |
| Botones, nav, filas | Punto que salta, pelota bajo el enlace, fila amarilla | Variantes hover y pulsado | Nativo | — |
| Formulario | Valida y muestra "Got it…" | Form nativo con estado de éxito | Nativo | — |
| Menú de móvil | Capa a pantalla completa | Overlay | Nativo | — |
| Movimiento reducido | Pelota quieta, fila parada, cambios instantáneos | Framer lo aplica a sus efectos | Por probar pieza a pieza | — |

Los dos botones de la barra negra del prototipo ("Drawings", "Motion") son solo del prototipo. "Drawings" se convierte en la skill `/drawings`; "Motion" no existe en la template.

### 4.2 Cosas que Framer no hace como el prototipo

1. **Inclinación y altura distintas por elemento.** En una lista de colección todos los elementos comparten diseño. Donde el desorden es parte del dibujo (4 habitaciones en Home, 4 fotos del equipo, 5 tarjetas de hora, 4 notas) propongo huecos fijos, cada uno con su inclinación, y dentro de cada hueco una lista con límite 1 y su desplazamiento. Sigue saliendo del CMS, pero el número de huecos es fijo: quien añada una quinta habitación la verá en la página Stays (lista normal) y no en Home. Es una decisión tuya (§6.4).
2. **El dibujo no puede cambiar de color si es una imagen.** Para que los dibujos sigan la paleta del comprador tienen que ser vectores dentro de un componente, no imágenes del CMS. De ahí la prueba del campo de opción (3.3).
3. **El recorte del perro.** Un comprador sustituye el perro subiendo su foto sin fondo. Las tarjetas deben aguantar también una foto rectangular; el prototipo no lo comprueba. Se comprueba en el corte vertical.
4. **Tique.** El pie en zigzag y los puntos suspensivos son trucos de CSS; en Framer son un SVG y un borde punteado.
5. **Pelota en su sitio.** En FAQ, 404 y el pie la pelota se coloca sola sobre un hueco. En Framer es una posición fija por breakpoint.

## 5. Plan de integración

Cada fase termina en algo que puedes ver. Las tres marcadas con ✋ necesitan tu visto bueno antes de seguir.

| Fase | Qué se hace | Qué sale |
|---|---|---|
| 0 ✋ | Cierras las decisiones del §6 y das los permisos del §7 | — |
| 1 ✋ | **Arte final, fuera de Framer.** Perro entero y poses, las 20 a 23 fotos, 8 dibujos y todos los trazos en vector, marca | Carpeta `assets/` y una hoja de contactos para revisar al 100 % |
| 2 | **Proyecto y sistema.** Duplicar BBK Base como "Setter" en tu workspace. 9 estilos de color, 11 de texto, plantilla de layout (nav, aviso de reserva, pie), página de design system | Proyecto con el sistema montado, sin páginas |
| 3 ✋ | **Página de pruebas.** Las piezas "por probar" del 4.1, una por una, en escritorio, táctil, Safari y con movimiento reducido. Cada una se queda, pasa a su alternativa o se corta | Lista corta: qué se queda y cómo |
| 4 | **Componentes**, en este orden: botón, pelota, pegatina, foto en papel, nota, línea de tique, tique, etiqueta, tarjeta de hora, chapa, fila de servicio, acordeón, y después los compuestos (cabecera, hero, mano, alambre, pasos, pila, aviso, pie) | Los 27 en la página de design system |
| 5 | **CMS.** Las 9 colecciones desde los CSV, con los ajustes del 3.3 | Colecciones llenas |
| 6 ✋ | **Corte vertical.** Home, detalle de estancia, A day here y Rates en los tres breakpoints, enlazadas al CMS | Cuatro páginas reales para comparar con el prototipo |
| 7 | **Resto de páginas**, 404, formulario, metadatos e imagen social | Los 18 tipos de página |
| 8 | **Skills, revisión y listado.** `/design-system`, `/update-rates`, `/new-service`, `/connect-booking`, `/set-requirements`, `/drawings`; lista de aceptación de `SPEC.md` §10; vídeo corto; `LISTING.md` | Template lista para que la publiques tú |

Las fases 1 y 2 no dependen una de otra y pueden ir en paralelo. La fase 3 es la de riesgo: por eso va antes de construir componentes.

**Cómo se comprueba:** cada página de Framer se compara con su captura del prototipo a 1440, 1024 y 390; las colecciones se editan y se mira que cambian las páginas; el formulario se envía; las interacciones se prueban en la vista publicada, en táctil, en Safari y con movimiento reducido; las skills se ejecutan en un remix nuevo.

## 6. Decisiones que necesito de ti

1. **Moneda y ortografía de la demo.** Hoy mezcla dólares con inglés británico ("ring us", "lead", "behaviour"). Recomiendo libras e inglés británico: la voz seca y la palabra *lead* (la correa dibujada) son parte del carácter. La alternativa es dólares e inglés americano, que obliga a reescribir parte de la voz.
2. **De dónde sale la fotografía.** (a) Lummi para habitaciones, finca y equipo, y generar solo el perro; o (b) generarlo todo. Recomiendo (a) si Lummi tiene interiores con la misma luz; si no, (b).
3. **Poses nuevas del perro:** ninguna, o las tres. Recomiendo las tres: FAQ y 404 ganan mucho.
4. **Huecos fijos en Home** para que las habitaciones, el equipo y las notas conserven su desorden (ver 4.2.1), o listas normales y todo alineado. Recomiendo huecos fijos.
5. **Si la pelota nativa no rebota bien:** componente de código, o aceptar la nativa. Recomiendo decidirlo al verla en la página de pruebas.
6. **Notas en móvil:** que se muevan de lado o que estén quietas. Recomiendo que se muevan si Framer deja bloquear la dirección.

## 7. Permisos que te pediré, uno a uno

- **Red:** permitir `img.recraft.ai` para descargar las imágenes a tamaño completo. Sin eso solo llegan vistas previas.
- **Gasto en generación:** llevo 16 de los 30 créditos de Recraft que fijamos. El arte final no cabe en los 14 que quedan: solo el perro (2 rehechos y 3 poses, con recorte) son unos 15. Te diré la cifra de cada tanda antes de lanzarla.
- **Framer:** acceso para duplicar BBK Base y leer el proyecto "Templates". Tus proyectos actuales no se tocan.

## 8. Riesgos

- **Que en Framer pierda juego.** Es el riesgo principal: la gracia está en piezas que dependen de arrastre e inclinación. La página de pruebas existe para saberlo pronto, y cada pieza tiene alternativa.
- **Arte final.** Si el perro entero no sale convincente y coherente con el actual, se mantiene el encuadre pegado al borde, que ya funciona.
- **Peso.** Muchas piezas con sombra e inclinación. Se mira el panel de rendimiento de Framer en el corte vertical.
- **Edición por el comprador.** Más objetos significa más cosas que alguien puede descolocar. Las skills y la página de design system tienen que explicar los huecos fijos.
- **Precio.** A $29 el alcance es alto. No lo recorto; lo señalo.

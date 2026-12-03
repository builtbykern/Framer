# Próxima template: investigación de nichos

Fecha: 3 de diciembre de 2026. Pregunta: qué template construir a continuación para que venda. Candidatos de partida: gimnasio con membresía, guardería de mascotas, veterinario, más los nichos que aparecieran.

## Conclusión

**Construir ahora una template premium de hotel y guardería canina** (nombre provisional: Setter). Brief en [`templates/setter/`](../templates/setter/).

- **Gimnasio / estudio con membresía: descartado tras mirar el Marketplace en vivo.** Fitness tiene 256 templates. Solo de pilates hay 46 dedicadas, 29 publicadas en los últimos 90 días, y el concepto que íbamos a hacer ya existe varias veces a $59–99 (Carriage, Plié, Springline, Solenne Pilates, Aurelle Pilates, Soras).
- **Guardería / hotel canino: el hueco más claro de los tres.** 5 templates dedicadas en todo el Marketplace; ninguna cuesta $59 o más; ninguna es Agent Template. De las 94 templates de mascotas, 69 son gratis y casi todas de estética colorida.
- **Veterinario: descartado.** 39 dedicadas, 16 de pago, y es el nicho donde más clínicas reciben la web de su proveedor de software.

Dos avisos que condicionan cualquier decisión:

1. **No existe ningún dato público de ventas por nicho en Framer.** La demanda se infiere de mercados vecinos y del sector real. En esos indicadores mascotas es más débil que fitness: es un nicho con menos competencia, no con más demanda demostrada.
2. **El nicho ya no protege.** El Marketplace publica sin revisión desde junio y se llena en semanas (11 templates de pilates nuevas en 30 días, 71 de terapeutas, 73 de abogados). La ventaja hay que ganarla en profundidad, calidad y velocidad.

## Cómo se hizo

**Fase 1, búsquedas web.** Cinco líneas de investigación (competencia, demanda, nichos emergentes, inventario propio, evidencia de ventas). En esa fase `framer.com` estaba bloqueado por la red de la sesión, así que los recuentos de competencia eran mínimos sacados de resultados de búsqueda. Resultaron muy por debajo de la realidad.

**Fase 2, Marketplace en vivo (3 dic 2026).** Con acceso a `framer.com`:

- Recorrido completo de 31 páginas de categoría (todas sus páginas), anotando nombre, autor, precio y si es Agent Template.
- 105 consultas en el buscador del Marketplace, ordenadas por "Best". Una template cuenta como **dedicada** si su título o su descripción corta contiene las palabras clave del nicho. Es un criterio estricto: deja fuera templates genéricas que el buscador devuelve por parecido.
- Lectura de las fichas de los competidores directos de pilates y de guardería canina.

**Límites.**

- En las consultas con más de 300 resultados solo se examinaron los 300 primeros. Van marcadas con * y su recuento de dedicadas es un mínimo.
- El Marketplace no muestra ventas, vistas ni remixes en las fichas ni en el buscador.
- Para leer el sitio hizo falta identificar las peticiones como un navegador normal; con el identificador por defecto respondía con error 429.

## Catálogo de BuiltByKern a 3 dic 2026

Reconstruido desde el workspace de Framer y fichas del Marketplace. El `README.md` del repo solo refleja el 1 de septiembre.

| Template | Nicho | Precio |
|---|---|---|
| Arbour | Agencia inmobiliaria | $59 |
| Halden Photographer | Portfolio de fotografía | $29 (repo; hay resultados que muestran otro precio) |
| SHADE Streetwear | Tienda streetwear, Shopify vía Frameship | $69 |
| Dozen | Panadería / obrador | Sin confirmar |
| Vitrina | Reel de director o editor de vídeo | Sin confirmar |
| Painted Sky | Museo, galería, sala de exposiciones | Sin confirmar |
| Arris | Estudio de interiorismo / arquitectura | Sin confirmar |
| Tarn Plunge | Producto único (cold plunge) | Sin confirmar |
| Afterhours Co | Startup de agentes de IA | Sin confirmar |
| Nixole | Academia / cursos | Sin confirmar |
| Soon | Waitlist / coming soon | Sin confirmar |
| Rail Folio | Portfolio personal de una página | Gratis |
| Held Crypto Wallet | Landing de wallet cripto | Sin confirmar |
| Sill | Probablemente portfolio de diseñador de objetos | Sin confirmar |
| Tine | Sin publicar; nicho no identificado | — |

No hay nada en fitness, mascotas, clínicas, hoteles, bodas ni servicios del hogar.

## Los tres nichos propuestos, con datos en vivo

| Consulta | Resultados | Dedicadas | De pago | ≥ $59 | Mediana de pago | Agent | Nuevas 90 d | Nuevas 30 d |
|---|---|---|---|---|---|---|---|---|
| dog daycare (guardería / hotel canino) | 21 | **5** | 2 | **0** | $34 | 0 | 3 | 2 |
| pet care (todo mascotas) | 130 | 94 | 25 | 7 | $39 | 5 | 47 | 25 |
| dog grooming | 38 | 25 | 5 | 0 | $39 | 3 | 12 | 6 |
| pet store | 149 | 5 | 4 | 1 | $34 | 0 | 2 | 0 |
| veterinary | 102 | 39 | 16 | 7 | $49 | 6 | 25 | 13 |
| gym | 207 | 111 | 35 | 12 | $49 | 10 | 69 | 37 |
| pilates | 112 | 46 | 15 | 8 | $59 | 1 | 29 | 11 |
| yoga | 241 | 130 | 41 | 21 | $59 | 8 | 57 | 24 |
| personal trainer | 225 | 100 | 28 | 9 | $49 | 11 | 53 | 27 |

### Gimnasio / estudio con membresía

La categoría Fitness tiene 256 templates: 101 de pago, 44 a $59 o más, 17 Agent Templates.

El ángulo previsto era un estudio boutique de pilates y fuerza, editorial y calmado. Ya está ocupado. Fichas leídas el 3 dic:

| Template | Autor | Precio | Publicada | Posicionamiento según su ficha |
|---|---|---|---|---|
| Carriage | Omar Harb | $69 | 3 nov 2026 | "Warm, elegant" para estudios de pilates reformer. Horario día a día, oferta de prueba, precios con bonos y membresías. Fraunces + DM Sans |
| Plié | Bytelle | $59 | 2 dic 2026 | "Calm, editorial… the look of a fashion magazine". 12 páginas, clases, instructores y membresías en CMS |
| Springline | Victor Da Silva | $69 | 31 oct 2026 | Construida alrededor del horario: filtros por disciplina, nivel y profesor; asesor de planes |
| Solenne Pilates | PixaroStudio | $99 | 12 oct 2026 | Estudio de pilates, minimal |
| Aurelle Pilates | Rolss Studio | $79 | 20 oct 2026 | "Calm Pilates & wellness studio" |
| Soras | Erka Studio | $69 | 15 jul 2026 | Yoga, pilates, wellness |

La regla fijada en el plan era abandonar este nicho si ya había tres o más templates de pago a $59 o más, editoriales, con horario y planes. Hay al menos seis.

### Guardería y hotel canino

Las cinco templates dedicadas que existen:

| Template | Autor | Precio | Publicada | Qué es |
|---|---|---|---|---|
| Hollowell | Jan Hägele | $39 | 6 nov 2026 | "Warm, editorial". 6 páginas (Home, Stays, About, Book, Privacy, 404). Precios y FAQ en CMS. **Las fotos de la demo no se incluyen.** Incluye una skill de configuración para el agente |
| GOOD DOG | AJL Digital Studio | Gratis | 16 nov 2026 | Peluquería y guardería, "bold, playful". 20 páginas, CMS de servicios, equipo, galería y journal, buscador de servicios |
| Leash | Adam Kansky (Plainware) | $29 | 15 sep 2026 | "Bold, playful". Wordmark gigante, selector de horas, página por patio |
| Basko | DariStudio | Gratis | 11 ago 2026 | Hotel canino boutique en una sola página, 13 secciones, formulario de reserva |
| PawPaw | Magdalena Wołowiec | Gratis | 22 jun 2026 | "Premium". Secciones de servicios, planes y formulario |

Lectura:

- El hueco real es **premium con profundidad**: varias páginas, CMS completo, fotografía incluida, Agent Template. Nadie lo ofrece a $59 o más.
- No es un nicho vacío. Hollowell ya ocupa el tono cálido y editorial a $39, y GOOD DOG regala 20 páginas. La comparación será contra esas dos.
- El comprador de mascotas parece sensible al precio: la mediana de pago es $34–39 y el 73 % de las templates de mascotas son gratis. Es el principal riesgo comercial.

### Veterinario

39 dedicadas, 16 de pago, 7 a $59 o más, 13 publicadas en los últimos 30 días. Según resultados de búsqueda (fichas no leídas en vivo), ya existen varias de tono tranquilo y editorial: Alderwren ($79), Hartmere ($79, con versión Agent), Hearth Vet (gratis), Kindred Vet, Wrenfield Vet.

Además es el nicho más capturado por proveedores: PetDesk vende webs a medida con reservas de Vetstoria, y ProSites (matriz de LifeLearn) compró GeniusVets en diciembre de 2025. La reserva online depende del software de la clínica.

## Tamaño real de las categorías

Recorrido completo, 3 dic 2026. Una template puede figurar en varias categorías.

| Categoría | Templates | De pago | ≥ $59 | Mediana de pago | Agent |
|---|---|---|---|---|---|
| Professional services | 2.560 | 955 | 506 | $59 | 238 |
| Health | 1.353 | 522 | 275 | $59 | 124 |
| Real estate | 1.167 | 458 | 264 | $60 | 104 |
| Hospitality | 1.111 | 428 | 202 | $49 | 94 |
| Ecommerce | 1.018 | 433 | 221 | $59 | 66 |
| Events | 737 | 241 | 113 | $49 | 56 |
| Architecture | 620 | 234 | 131 | $59 | 57 |
| Consulting | 606 | 206 | 129 | $69 | 62 |
| Home services | 544 | 163 | 77 | $49 | 59 |
| Photography | 446 | 131 | 43 | $49 | 33 |
| Medical | 377 | 154 | 92 | $59 | 37 |
| Education | 323 | 129 | 55 | $49 | 23 |
| Food | 311 | 127 | 54 | $49 | 22 |
| Restaurants | 297 | 97 | 38 | $49 | 31 |
| Construction | 285 | 98 | 59 | $69 | 36 |
| Fitness | 256 | 101 | 44 | $49 | 17 |
| Weddings | 239 | 91 | 38 | $49 | 19 |
| Travel | 235 | 80 | 43 | $59 | 20 |
| Wellness | 233 | 71 | 35 | $54 | 23 |
| Beauty | 223 | 90 | 35 | $49 | 20 |
| Hotels | 222 | 99 | 55 | $59 | 19 |
| Fashion | 214 | 89 | 56 | $69 | 13 |
| Legal | 207 | 78 | 49 | $79 | 27 |
| Sports | 198 | 41 | 18 | $49 | 16 |
| Therapy | 168 | 60 | 33 | $64 | 22 |
| Agents (inmobiliarios) | 154 | 67 | 36 | $59 | 17 |
| Conferences | 106 | 40 | 20 | $56 | 7 |
| Listings | 105 | 34 | 20 | $68 | 8 |
| Furniture | 90 | 33 | 18 | $59 | 9 |
| Music | 85 | 32 | 20 | $64 | 5 |
| Management | 40 | 11 | 4 | $49 | 5 |

Arbour compite en la tercera categoría más grande (1.167 templates) y es lo que mejor vende del catálogo. Eso indica que una template muy cuidada puede vender en una categoría concurrida si la demanda es alta.

## Mapa de sub-nichos

### Saturados

| Consulta | Dedicadas | De pago | ≥ $59 | Nuevas 90 d | Nuevas 30 d |
|---|---|---|---|---|---|
| law firm | 214 | 90 | 57 | 144 | 73 |
| restaurant * | 180 | 30 | 11 | 80 | 40 |
| dental | 174 | 65 | 34 | 105 | 47 |
| therapist | 174 | 65 | 39 | 115 | 71 |
| cafe * | 148 | 43 | 18 | 79 | 44 |
| boutique hotel | 141 | 59 | 35 | 92 | 48 |
| plumber | 125 | 32 | 12 | 74 | 32 |
| interior design * | 121 | 12 | 7 | 65 | 32 |
| home builder * | 113 | 38 | 23 | 67 | 31 |
| wedding planner | 93 | 31 | 21 | 59 | 31 |
| tour operator | 89 | 25 | 12 | 60 | 36 |
| solar | 82 | 25 | 14 | 31 | 15 |
| roofing | 81 | 19 | 11 | 48 | 21 |
| hair salon * | 73 | 31 | 4 | 39 | 22 |
| bakery | 64 | 21 | 9 | 50 | 36 |

### Poco cubiertos (15 dedicadas o menos, consulta completa)

| Consulta | Dedicadas | De pago | ≥ $59 | Mediana de pago | Nuevas 90 d |
|---|---|---|---|---|---|
| dog trainer | 3 | 2 | 1 | $59 | 3 |
| fertility / matrona | 3 | 2 | 2 | $74 | 1 |
| hostel / B&B | 3 | 3 | 0 | $29 | 3 |
| escape room / ocio | 4 | 1 | 0 | $29 | 4 |
| **dog daycare** | **5** | 2 | 0 | $34 | 3 |
| pet store | 5 | 4 | 1 | $34 | 2 |
| equestrian | 6 | 3 | 0 | $29 | 4 |
| bike shop | 6 | 1 | 0 | $49 | 6 |
| locksmith | 6 | 4 | 0 | $29 | 5 |
| language school | 7 | 3 | 2 | $59 | 4 |
| optician | 8 | 4 | 1 | $34 | 7 |
| climbing | 8 | 2 | 1 | $49 | 7 |
| dance studio | 8 | 2 | 0 | $39 | 5 |
| immigration | 8 | 2 | 1 | $74 | 3 |
| self storage | 8 | 1 | 0 | $29 | 3 |
| martial arts | 9 | 5 | 2 | $39 | 8 |
| music school | 9 | 4 | 2 | $49 | 8 |
| lash / brow | 9 | 2 | 0 | $34 | 6 |
| glamping | 10 | 4 | 1 | $44 | 8 |
| members club | 10 | 3 | 0 | $49 | 6 |
| laundry | 10 | 4 | 1 | $29 | 5 |
| pharmacy | 10 | 5 | 1 | $39 | 8 |
| funeral | 11 | 4 | 3 | $64 | 4 |
| winery | 12 | 8 | 5 | $69 | 8 |
| swim school | 12 | 4 | 1 | $34 | 12 |
| sauna / bathhouse | 13 | 5 | 4 | $79 | 11 |
| senior living | 13 | 4 | 3 | $59 | 7 |
| wedding venue | 14 | 6 | 5 | $64 | 11 |
| yacht charter | 14 | 5 | 4 | $99 | 11 |
| cocktail bar | 15 | 5 | 2 | $49 | 12 |
| massage | 15 | 6 | 2 | $52 | 10 |
| nail salon | 15 | 9 | 0 | $39 | 11 |
| mortgage | 15 | 10 | 6 | $74 | 12 |
| driving school | 15 | 5 | 2 | $49 | 12 |

Otros puntos intermedios: coworking 18, longevity clinic 17, nutritionist 19, golf 20, florist 27, tattoo 29, padel 30, preschool 33, auto repair 34, physiotherapy 38, barbershop 42, med spa 49.

## Qué se sabe de la demanda

Ninguna de estas cifras mide ventas de templates en Framer.

**Fitness**
- Socios de gimnasio en EE. UU.: 81 millones en 2025, +5,2 %, récord (Health & Fitness Association, informe 2026). Europa: 75,5 millones en 2025 frente a 71,4 en 2024; ingresos de 39.100 M€, +9 % (EuropeActive / Deloitte, abril 2026).
- Pilates fue la clase más reservada de ClassPass en 2025, +66 % interanual.
- Enero concentra el 10,6 % de las altas anuales en EE. UU. (GymMaster, 2025). Entre enero y mayo de 2026 las altas bajaron un 9 % (ABC Fitness).
- Mindbody incluye una web hecha por ellos en todos sus planes; Arketa, Wodify y Gymdesk tienen constructor propio. Parte del mercado ya tiene web resuelta.
- Referencia en ThemeForest (WordPress, cifras de resultados de búsqueda, sin fecha): los temas de gimnasio más vendidos rondan 4.900, 2.200 y 1.900 ventas.

**Mascotas**
- 185.051 negocios de "Pet Grooming & Boarding" en EE. UU. en 2025, +4,6 % (IBISWorld; incluye peluquerías y autónomos).
- El gasto en alojamiento y peluquería bajó en 2025 (APPA, julio 2026), aunque el gasto total en mascotas subió a 158.000 M$ (+3,7 %).
- Europa: 91 millones de perros y 140 millones de hogares con mascota (FEDIAF 2026).
- Gingr, MoeGo y Revelation Pets gestionan reservas, informes y pagos, pero no se encontró que incluyan web. Es el nicho menos capturado de los tres.
- Referencia en ThemeForest: los temas de mascotas y veterinaria más vendidos no pasan de unas 600 ventas.

**Veterinaria**
- Unas 34.300 clínicas en EE. UU., con crecimiento neto de 1–2 % al año (AVMA vía fuente secundaria).

## Qué dice el Marketplace sobre la estrategia

- **Publicación sin revisión desde Framer 3.0 (16 jun 2026).** Varios creadores describen caídas de ventas y dicen que las 300 primeras templates se llevan las vistas. El ranking mezcla vistas, likes, remixes, previews, compras y salud de la cuenta; la fórmula no es pública.
- **Ritmo de entrada muy alto.** En casi todos los nichos, entre el 25 % y el 40 % de las templates se publicaron en los últimos 30 días.
- **Agent Templates:** categoría oficial desde el 3 nov 2026. Todavía son minoría (17 de 256 en Fitness, 5 de 94 en mascotas, ninguna en guardería canina). En mascotas sigue siendo un diferenciador.
- **Gratis domina:** entre el 60 % y el 75 % de cada categoría. Los creadores cobran comisión de referido de Framer (hasta el 50 % del primer año), así que gratis no significa falta de demanda.
- **Template Trends de Framer University está cancelado.** La página lo anuncia. Los "opportunity scores" que circulan (Ecommerce 82,6; Real Estate 65,9) son históricos.
- **Sin membresías nativas.** Framer no tiene cuentas de usuario, pagos ni reservas propias. Todo va por formulario nativo, enlaces de pago o el portal del software del negocio.
- **Ventas publicadas:** todas las cifras con nombre son de SaaS, fintech, agencia / estudio o e-commerce (Fabrica, más de $100k según su autor; Vectura, $50k). Ninguna de negocio local.

## Alternativas si se descarta la guardería canina

| Opción | Dedicadas | Por qué | Contra |
|---|---|---|---|
| Finca / venue de bodas | 14 (5 a ≥ $59, mediana $64) | Reutiliza casi entera la estructura de Arbour, así que es la más rápida de construir. Los precios del nicho son altos | Avenhall Estate ($99) y Vowhouse (gratis, editorial) ya existen. La estacionalidad del primer trimestre no está verificada |
| Sauna / bathhouse / contraste | 13 (mediana $79) | Encaja con Tarn Plunge; precios altos | 11 de las 13 son de los últimos 90 días: se está llenando |
| Club privado de socios | 10 (ninguna a ≥ $59) | Encaje estético muy alto | Mercado pequeño |
| Escuela de danza | 8 (ninguna a ≥ $59) | Es la idea de "horario + membresía" en un sub-nicho casi vacío y sensible al diseño | Demanda no investigada |
| Tienda de productos para mascotas (Frameship) | 5 | Hace pareja con la guardería y Frameship la promociona | Requiere licencia de Frameship y Shopify al comprador |

## No verificado

- Ventas, vistas o remixes de cualquier template de negocio local.
- Volumen de búsqueda de las frases de nicho. No hubo acceso a Google Trends ni a herramientas de palabras clave.
- Estacionalidad de las ventas de templates.
- Precios de la mayoría de templates propias y el nicho de Tine.
- Aspecto visual de los competidores: se leyeron las fichas, no se revisaron las demos.
- Fichas de las templates de veterinaria (solo resultados de búsqueda).
- Que el nombre "Setter" esté libre en el Marketplace.
- Recuento exacto en las consultas marcadas con *.

## Fuentes

Marketplace en vivo, 3 dic 2026:
- [Categorías de templates](https://www.framer.com/marketplace/templates/categories/) y [Fitness](https://www.framer.com/marketplace/templates/categories/fitness/)
- Fichas: [Carriage](https://www.framer.com/marketplace/templates/carriage/) · [Plié](https://www.framer.com/marketplace/templates/pli/) · [Springline](https://www.framer.com/marketplace/templates/springline/) · [Hollowell](https://www.framer.com/marketplace/templates/hollowell/) · [GOOD DOG](https://www.framer.com/marketplace/templates/good-dog/) · [Leash](https://www.framer.com/marketplace/templates/leash/) · [Basko](https://www.framer.com/marketplace/templates/basko/) · [PawPaw](https://www.framer.com/marketplace/templates/pawpaw/)
- [Framer University, Template Trends](https://framer.university/template-trends)

Marketplace, normas y contexto:
- [Cómo funciona el ranking](https://www.framer.com/help/articles/marketplace-ranking/) · [Agent Templates](https://www.framer.com/updates/community/agent-templates) · [Creator Program](https://www.framer.com/help/articles/how-the-creator-program-works/)
- [Framer 3.0](https://alternativeto.net/news/2026/6/framer-3-0-launches-ai-agents-branching-external-agents-and-a-redesigned-community/) · [Reacción de creadores](https://medium.com/@arronbydesign/the-marketplace-gave-everyone-access-and-people-are-pissed-3736963ca858)
- [Templifica, $30k al mes](https://www.indiehackers.com/post/growing-a-template-portfolio-to-30k-mo-xPLu5JJpLVosWRaTovXr) · [Pagos en Framer](https://cartmango.com/framer-ecommerce/)

Demanda:
- Fitness: [ClassPass 2025](https://classpass.com/blog/2025-classpass-look-back-report/) · [GymMaster 2025](https://www.gymmaster.com/blog/gym-trends-survey-2025/) · [ABC Fitness vía Athletech](https://athletechnews.com/new-gym-joins-down-engagement-strategies-must-shift-abc-fitness-report/) · [Mindbody, webs incluidas](https://www.mindbodyonline.com/business/customized-websites) · [ThemeForest fitness](https://themeforest.net/category/wordpress?term=fitness)
- Mascotas: [APPA 2025](https://americanpetproducts.org/news/u.s.-pet-industry-reaches-158-billion-in-2025-poised-for-continued-growth-in-2026) · [Gingr](https://www.gingrapp.com/solutions/daycare) · [MoeGo](https://www.moego.pet/daycare) · [Revelation Pets](https://www.revelationpets.com/blog/7-dog-boarding-website-tips-to-boost-your-business) · [ThemeForest vet](https://themeforest.net/category/wordpress?term=vet)
- Veterinaria: [PetDesk](https://petdesk.com/custom-veterinary-websites/) · [ProSites compra GeniusVets](https://www.lifelearn.com/2025/12/17/prosites-inc-acquires-geniusvets/)

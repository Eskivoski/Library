# Catálogo de unidades de Midway

Referencia de las fichas: [Midway AI 015, commit 280ebcc](https://github.com/Eskivoski/Midway/blob/280ebcc1a548d8f31bf80442b464652f500baea0/Single%20Player/Midway-AI-015.html). Los valores son los del juego. Las fichas describen la versión para un jugador.

Los modelos que carga Midway IC 004 se mantienen en [las fichas de datos de la familia aeronaval](families/aeronaval/units/).

- [Portaaviones](#portaaviones)
- [Cruceros](#cruceros)
- [Base aérea](#base-aérea)
- [Cazas](#cazas)
- [Exploración](#exploración)
- [Bombarderos](#bombarderos)
- [Torpederos](#torpederos)

## Portaaviones

**Órdenes del buque.** Trazar o cancelar la ruta, individualmente o en formación. Las órdenes de despegue, misión, traslado y regreso se dan al grupo aéreo. Los buques navegan a 25 nudos individualmente. El casco y la cubierta se evalúan por separado. La cubierta cerrada impide despegar y aterrizar. Véase [ocupación y recuperación](README.md#portaaviones).

### Akagi

![Silueta de Akagi](assets/midway/akagi.svg)

**Japón.** 6/8 grupos a bordo al inicio. Ala aérea inicial: 2 Zero, 2 Val, 1 Kate y 1 Kate de exploración.

### Kaga

![Silueta de Kaga](assets/midway/kaga.svg)

**Japón.** 7/9 grupos a bordo al inicio. Ala aérea inicial: 2 Zero, 2 Val, 2 Kate y 1 Kate de exploración.

### Sōryū

![Silueta de Sōryū](assets/midway/soryu.svg)

**Japón.** 6/8 grupos a bordo al inicio. Ala aérea inicial: 2 Zero, 2 Val, 1 Kate y 1 D4Y1-C.

### Hiryū

![Silueta de Hiryū](assets/midway/hiryu.svg)

**Japón.** 5/7 grupos a bordo al inicio. Ala aérea inicial: 2 Zero, 2 Val y 1 Kate.

### Enterprise

![Silueta de Enterprise](assets/midway/enterprise.svg)

**EE. UU..** 6/8 grupos a bordo al inicio. Ala aérea inicial: 2 Wildcat, 2 Dauntless, 1 Dauntless de exploración y 1 Devastator.

### Hornet

![Silueta de Hornet](assets/midway/hornet.svg)

**EE. UU..** 6/8 grupos a bordo al inicio. Ala aérea inicial: 2 Wildcat, 2 Dauntless, 1 Dauntless de exploración y 1 Devastator.

### Yorktown

![Silueta de Yorktown](assets/midway/yorktown.svg)

**EE. UU..** 6/8 grupos a bordo al inicio. Ala aérea inicial: 2 Wildcat, 2 Dauntless, 1 Dauntless de exploración y 1 Devastator.

## Cruceros

**Órdenes.** Trazar o cancelar ruta y seguir un contacto naval visible que esté dentro de su radio visual. Pueden navegar en formación. Si pierden al contacto seguido, mantienen el último rumbo hasta el borde del mapa. Navegan individualmente a 27 nudos. El radio visual es de 10 millas náuticas y la defensa antiaérea de proximidad se aplica automáticamente dentro de 4 millas náuticas. Lanzan y recuperan hidroaviones Jake.

### Tone

![Silueta de Tone](assets/midway/tone.svg)

**Japón.** Dos grupos Jake de un avión cada uno. El segundo grupo está disponible para su primer despegue a los 30 minutos de juego.

### Chikuma

![Silueta de Chikuma](assets/midway/chikuma.svg)

**Japón.** Un grupo Jake de dos aviones.

## Base aérea

### Midway

![Silueta de la base aérea de Midway](assets/midway/island.svg)

**EE. UU.** Instalación fija con tres pistas. Cada pista es operativa con al menos 45 puntos de condición. El daño de las instalaciones ralentiza el rearme. La base permite operaciones aéreas mientras conserve instalaciones y al menos una pista operativa. Su capacidad de alojamiento carece de límite de grupos. El adversario puede dañar la base con los modelos habilitados. El jugador da las órdenes a los grupos aéreos de la base.

## Órdenes aéreas

- **Ruta y regreso.** Los grupos pueden recibir una ruta y, cuando están en vuelo, la orden de regresar. Los grupos de ataque embarcados tienen restricciones de contacto para salir por una ruta.
- **Traslado.** Disponible para tipos y destinos compatibles, con autonomía suficiente y destino operativo al dar la orden. El traslado de Jake entre buques se ordena en vuelo. La [ficha de recuperación](README.md#traslado-y-recuperación-de-aeronaves) describe el desvío si la cubierta de destino se llena.
- **Cazas.** Patrulla, interceptación de contactos aéreos y escolta de grupos propios o de una oleada cuando esté disponible.
- **Exploradores.** Barrido por puntos y seguimiento en vuelo de un contacto naval visible. Algunos modelos conservan capacidad de ataque.
- **Ataque.** El ataque naval exige un contacto y las condiciones de identificación del bando. Un grupo en vuelo debe estar armado y conservar su carga. El ataque a la base de Midway exige un grupo japonés habilitado.

Los radios de observación del catálogo se expresan en millas náuticas. La autonomía y el rearme nominal se expresan en minutos de juego.

## Cazas

### A6M2 Zero

![Silueta de A6M2 Zero](assets/midway/zero.svg)

**Japón · Caza.** Los cuatro portaaviones japoneses.

- **Prestaciones.** 150 nudos, 210 min de autonomía, 25 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, patrulla, interceptación, escolta, traslado compatible y regreso.

### F4F Wildcat

![Silueta de F4F Wildcat](assets/midway/wildcat.svg)

**EE. UU. · Caza.** Los tres portaaviones estadounidenses y la base de Midway.

- **Prestaciones.** 135 nudos, 160 min de autonomía, 25 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, patrulla, interceptación, escolta, traslado compatible y regreso.

### F2A Buffalo

![Silueta de F2A Buffalo](assets/midway/buffalo.svg)

**EE. UU. · Caza.** Base de Midway.

- **Prestaciones.** 127 nudos, 130 min de autonomía, 27 min de rearme nominal.
- **Observación.** 7 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, patrulla, interceptación, escolta, traslado compatible y regreso.

## Exploración

### B5N Kate de exploración

![Silueta de B5N Kate de exploración](assets/midway/kate-scout.svg)

**Japón · Explorador.** Akagi y Kaga.

- **Prestaciones.** 125 nudos, 240 min de autonomía, 25 min de rearme nominal.
- **Observación.** 10 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, barrido, seguimiento naval y regreso. Traslado compatible cuando proceda. Puede atacar contactos navales. Puede atacar la base de Midway.

### SBD Dauntless de exploración

![Silueta de SBD Dauntless de exploración](assets/midway/sbd-scout.svg)

**EE. UU. · Explorador.** Los tres portaaviones estadounidenses.

- **Prestaciones.** 125 nudos, 210 min de autonomía, 25 min de rearme nominal.
- **Observación.** 10 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, barrido, seguimiento naval y regreso. Traslado compatible cuando proceda. Puede atacar contactos navales.

### D4Y1-C

![Silueta de D4Y1-C](assets/midway/d4y.svg)

**Japón · Explorador.** Sōryū.

- **Prestaciones.** 155 nudos, 225 min de autonomía, 28 min de rearme nominal.
- **Observación.** 12 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, barrido, seguimiento naval y regreso. Traslado compatible cuando proceda.

### E13A Jake

![Silueta de E13A Jake](assets/midway/e13a.svg)

**Japón · Hidroavión explorador.** Tone y Chikuma. Es un hidroavión y puede recuperarse en cruceros o portaaviones amigos.

- **Prestaciones.** 115 nudos, 300 min de autonomía, 35 min de rearme nominal.
- **Observación.** 13 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, barrido, seguimiento naval y regreso. Traslado compatible cuando proceda.

### PBY Catalina

![Silueta de PBY Catalina](assets/midway/pby.svg)

**EE. UU. · Explorador.** Base de Midway. Dos grupos empiezan ya en vuelo.

- **Prestaciones.** 105 nudos, 360 min de autonomía, 35 min de rearme nominal.
- **Observación.** 15 MN sobre el mar y 6 MN para contactos aéreos.
- **Órdenes.** Ruta, barrido, seguimiento naval y regreso.

## Bombarderos

### D3A Val

![Silueta de D3A Val](assets/midway/val.svg)

**Japón · Picado.** Los cuatro portaaviones japoneses.

- **Prestaciones.** 120 nudos, 180 min de autonomía, 40 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda. Puede atacar la base de Midway.

### SBD Dauntless

![Silueta de SBD Dauntless](assets/midway/sbd.svg)

**EE. UU. · Picado.** Los tres portaaviones estadounidenses y la base de Midway.

- **Prestaciones.** 120 nudos, 180 min de autonomía, 40 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda. Puede atacar la base de Midway.

### SB2U Vindicator

![Silueta de SB2U Vindicator](assets/midway/vindicator.svg)

**EE. UU. · Picado.** Base de Midway.

- **Prestaciones.** 108 nudos, 165 min de autonomía, 42 min de rearme nominal.
- **Observación.** 7 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda.

### B-17 Flying Fortress

![Silueta de B-17 Flying Fortress](assets/midway/fortress.svg)

**EE. UU. · Bombardeo horizontal.** Base de Midway. Recuperación en tierra.

- **Prestaciones.** 145 nudos, 330 min de autonomía, 55 min de rearme nominal.
- **Observación.** 9 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso.

## Torpederos

### B5N Kate

![Silueta de B5N Kate](assets/midway/kate.svg)

**Japón · Torpedero.** Los cuatro portaaviones japoneses.

- **Prestaciones.** 115 nudos, 210 min de autonomía, 45 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda. Puede atacar la base de Midway.

### TBD Devastator

![Silueta de TBD Devastator](assets/midway/tbd.svg)

**EE. UU. · Torpedero.** Los tres portaaviones estadounidenses.

- **Prestaciones.** 105 nudos, 180 min de autonomía, 45 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda.

### TBF Avenger

![Silueta de TBF Avenger](assets/midway/avenger.svg)

**EE. UU. · Torpedero.** Base de Midway.

- **Prestaciones.** 120 nudos, 215 min de autonomía, 45 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 4 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso. Traslado compatible cuando proceda.

### B-26 Marauder

![Silueta de B-26 Marauder](assets/midway/marauder.svg)

**EE. UU. · Torpedero.** Base de Midway. Recuperación en tierra.

- **Prestaciones.** 145 nudos, 225 min de autonomía, 50 min de rearme nominal.
- **Observación.** 8 MN sobre el mar y 5 MN para contactos aéreos.
- **Órdenes.** Ruta, ataque naval y regreso.


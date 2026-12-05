# Biblioteca común de Eskivoski Games

## Índice

- [Unidades](#unidades)
- [Capacidades](#capacidades)
- [Reglas comunes](#reglas-comunes)
- [Escenario Midway](#escenario-midway)

## Unidades

### Portaaviones

![Silueta genérica de portaaviones de Midway](assets/midway/carrier.svg)

Unidad naval y base aérea móvil. Puede navegar por su cuenta o en formación. Su posición y su rumbo cambian el punto de encuentro con los grupos aéreos que regresan. El jugador puede acercar el buque a una zona de operaciones o alejarlo de un contacto, teniendo en cuenta el combustible de los grupos que aún están en vuelo.

- **Operaciones aéreas.** Permite lanzar, recuperar y rearmar grupos aéreos. Véase [Traslado y recuperación de aeronaves](#traslado-y-recuperación-de-aeronaves).
- **Capacidad.** Cada grupo aéreo a bordo ocupa una plaza, incluso durante el rearme. Si una parte de un mismo grupo ya aterrizó en ese buque, las partes restantes pueden usar la plaza del grupo.
- **Daños.** El casco y la cubierta tienen estados separados. Un buque puede navegar con la cubierta cerrada. Si se hunde, se pierden los aviones a bordo. Los grupos que siguen en vuelo pueden recuperarse en otra base compatible si la alcanzan.
- **Información.** El propietario puede consultar cuántos grupos hay a bordo y el límite del buque. El adversario puede obtener una estimación observada del daño y del estado operativo de la cubierta.
- **Silueta.** El SVG de la ficha reproduce el símbolo genérico de la clase. Midway usa perfiles individuales para los siete buques identificados.

## Capacidades

### Traslado y recuperación de aeronaves

El traslado ordena a un grupo cambiar de base. Para aterrizar necesita una base amiga compatible, operativa, con espacio y al alcance del combustible disponible. El cálculo tiene en cuenta el movimiento de los buques.

En **Midway AI 015**, el grupo intenta alcanzar el destino asignado. Si la cubierta está operativa pero llena, puede acercarse al buque antes de buscar una alternativa. Al decidir el desvío, el motor selecciona una alternativa operativa y alcanzable por orden de menor tiempo estimado de llegada. La ficha y el panel **Unidades** muestran el nuevo destino desde ese momento, mientras el grupo sigue en vuelo. Tras aterrizar, el grupo inicia el rearme en la base que lo recibió.

**Prueba de partida.** Dos grupos de cazas del Enterprise ocuparon las dos plazas libres del Hornet. Un Dauntless enviado después llegó al Hornet lleno, se desvió al Yorktown, que estaba más cerca que el Enterprise, y aterrizó para rearmarse. En esa prueba se detectó que el texto en vuelo conservaba el destino anterior. En el código de AI 015 se comprobó que la interfaz toma el destino efectivo del grupo en vuelo. Queda pendiente reproducir en partida ese cambio de texto con AI 015.

## Reglas comunes

La **capacidad** indica cuántos grupos puede alojar una base. La **compatibilidad** indica qué tipos de aeronaves puede recibir. El **estado operativo** determina si puede aceptar un aterrizaje en ese momento. La ficha del escenario fija los valores y las restricciones de sus bases.

## Escenario Midway

Referencia de este bloque: [Midway AI 015, escenario completo para un jugador, commit 280ebcc](https://github.com/Eskivoski/Midway/blob/280ebcc1a548d8f31bf80442b464652f500baea0/Single%20Player/Midway-AI-015.html). La comprobación del texto del desvío corresponde a esa edición.

Todos los portaaviones navegan a **25 nudos** individualmente y empiezan con **100 puntos de casco y 100 de cubierta**.

| Bando | Portaaviones | Grupos iniciales | Capacidad | Plazas libres al inicio |
| --- | --- | ---: | ---: | ---: |
| Japón | Akagi | 6 | 8 | 2 |
| Japón | Kaga | 7 | 9 | 2 |
| Japón | Sōryū | 6 | 8 | 2 |
| Japón | Hiryū | 5 | 7 | 2 |
| EE. UU. | Enterprise | 6 | 8 | 2 |
| EE. UU. | Hornet | 6 | 8 | 2 |
| EE. UU. | Yorktown | 6 | 8 | 2 |

### Unidades identificadas para próximas fichas

| Familia | Unidades del escenario |
| --- | --- |
| Cruceros | Tone y Chikuma |
| Instalaciones | Base aérea de Midway |
| Grupos aéreos de Japón | Zero, Val, Kate, Kate de exploración, D4Y1-C y Jake |
| Grupos aéreos de EE. UU. | Wildcat, Buffalo, Dauntless, Dauntless de exploración, Devastator, Catalina, Vindicator, Avenger, Marauder y B-17 |

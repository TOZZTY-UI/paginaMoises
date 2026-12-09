# Plantilla de precios y enlaces pendientes

## Propósito

Actualmente el sitio toma los datos de servicios desde
`src/data/services/json/*.json`. Este documento es únicamente una plantilla
de trabajo para reunir decisiones comerciales antes de copiarlas manualmente
en esos archivos. **No es una fuente automática y no modifica el parser del
sitio.**

## Ejemplo de llenado

### Caso con venta online

```md
precio oferta: 149.990
precio original: 199.990
link de botón de pago: https://www.flow.cl/btn.php?token=REEMPLAZAR_CON_EL_LINK_REAL
decisión comercial: Publicar precio y habilitar pago online
```

Estos importes son solo ilustrativos: no deben copiarse sin confirmación
comercial. El enlace debe reemplazarse por el botón Flow real correspondiente
al servicio.

### Caso sin precio publicado

```md
precio oferta: Consultar
precio original: No aplica
link de botón de pago: /contacto
decisión comercial: Mantener consulta y no habilitar pago online
```

En este caso no se debe colocar un enlace Flow.

### Cómo completar los campos

- `precio oferta`: precio vigente en pesos chilenos (CLP), sin inventar
  importes.
- `precio original`: precio habitual en CLP. Completarlo solo si se mostrará
  un precio tachado y la comparación es real.
- `link de botón de pago`: idealmente la URL completa del botón de Flow.
  Verificar que corresponda exactamente al servicio y a su precio.
- Si no existe un precio publicado, usar `Consultar` y `/contacto`. Nunca
  dejar un enlace Flow de pago para un servicio sin precio numérico.
- No inventar importes, descuentos, porcentajes ni fechas de vigencia.
- En categorías con subservicios, el precio de la categoría puede quedar
  vacío: el precio puede vivir exclusivamente en cada subservicio.

En cada registro, reemplazar `PENDIENTE` por datos reales y la decisión final;
los precios deben corresponder exactamente al servicio. Conservar
`PENDIENTE` únicamente hasta contar con confirmación comercial.

## Registros que necesitan decisión o datos

### Categorías sin oferta directa

Estas categorías no tienen `price`/`originalPrice` directo en el JSON
revisado. En las que tienen subservicios, confirmar si se deja el precio de
categoría vacío y se mantienen los precios en sus subservicios.

#### Bautizos y presentaciones

- **Slug:** `bautizos-y-presentaciones`
- **Nombre:** Bautizos y presentaciones

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Eventos empresariales

- **Slug:** `eventos-empresariales`
- **Nombre:** Eventos empresariales

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Hoteles

- **Slug:** `hoteles`
- **Nombre:** Hoteles

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Supermercados

- **Slug:** `supermercados`
- **Nombre:** Supermercados

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Bodas

- **Slug:** `bodas`
- **Nombre:** Bodas

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

> La categoría `bodas` puede permanecer sin precio directo porque sus
> subservicios sí tienen precios y enlaces de pago.

#### Servicios musicales

- **Slug:** `servicios-musicales`
- **Nombre:** Experiencias Musicales en Vivo

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

> La categoría puede permanecer sin precio directo porque sus subservicios
> vendibles ya tienen sus propios precios. `amenizacion-retail` se detalla
> más abajo.

#### Espectáculos visuales

- **Slug:** `espectaculos-visuales`
- **Nombre:** Espectáculos visuales

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

> La categoría puede permanecer sin precio directo porque sus subservicios
> tienen precios y enlaces de pago.

#### Funerario

- **Slug:** `funerario`
- **Nombre:** Servicios funerarios

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

> La categoría puede permanecer sin precio directo porque sus subservicios
> concentran los precios. Los subservicios pendientes se detallan abajo.

### Registros concretos

#### Celebraciones privadas

- **Slug:** `celebraciones-privadas`
- **Nombre:** Celebraciones privadas
- **Estado observado:** `price` es `Consultar`.

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

Decidir entre publicar precio y precio original, o confirmar que continúa
como consulta. Si continúa como consulta, usar `Consultar` y `/contacto`;
**no usar un botón Flow**. Durante la revisión, `detail.ctaHref` del JSON
contenía actualmente una URL Flow, por lo que debe verificarse y corregirse
si la decisión es mantener la consulta.

#### Amenización retail

- **Slug:** `servicios-musicales/amenizacion-retail`
- **Nombre:** Amenización retail
- **Estado observado:** `priceLabel` es `A convenir` y el enlace actual es
  `/contacto`.

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

Faltan precio vigente y, si se quiere vender online, precio original y un
enlace Flow. Si no se publica un precio numérico, conservar `Consultar`/
`/contacto` y no añadir un Flow de pago.

#### Servicio funerario para mascotas

- **Slug:** `funerario/mascota`
- **Nombre:** Servicio Funerario para Mascotas
- **Estado observado:** no tiene precios y usa `/contacto`.

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Servicio funerario para seres queridos

- **Slug:** `funerario/seres-queridos`
- **Nombre:** Servicio Funerario para Seres Queridos
- **Estado observado:** no tiene precios y usa `/contacto`.

```md
precio oferta: PENDIENTE
precio original: PENDIENTE
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

#### Maestro de ceremonia: despedida de mascotas

- **Slug:** `funerario/maestro-de-ceremonia-despedida-mascotas`
- **Nombre:** Maestro de ceremonia: despedida de mascotas
- **Estado observado:** tiene precio vigente `44.990` y original `59.990`,
  pero usa `/contacto`.

```md
precio oferta: 44.990
precio original: 59.990
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

Completar el botón Flow si se desea vender online. Si no se habilita venta
online, confirmar que permanezca `/contacto`.

#### Maestro de ceremonia

- **Slug:** `funerario/maestro-de-ceremonias`
- **Nombre:** Maestro de ceremonia
- **Estado observado:** tiene precio vigente `65.000` y original `86.670`,
  pero usa `/contacto`.

```md
precio oferta: 65.000
precio original: 86.670
link de botón de pago: PENDIENTE
decisión comercial: PENDIENTE
```

Completar el botón Flow si se desea vender online. Si no se habilita venta
online, confirmar que permanezca `/contacto`.

## Datos ya completos o no pendientes

Para evitar duplicar trabajo, la revisión del catálogo encontró completos
los precios y enlaces de los siguientes subservicios:

- `bodas/entrada-salida-novios`
- `bodas/pack-completo-servicios-matrimoniales`
- `bodas/bodas-cristianas`
- `bodas/bodas-de-oro`
- `bodas/bodas-de-plata`
- `servicios-musicales/amenizacion-coctel`
- `servicios-musicales/amenizacion-coctel-y-cena`
- `espectaculos-visuales/saxofon-led`
- `espectaculos-visuales/saxofon-chispa-fria`
- `espectaculos-visuales/saxofon-led-chispa-fria`
- `espectaculos-visuales/bailarina-zancolet-led`
- `funerario/musicalizacion-en-vivo`
- `funerario/ceremonia-y-musicalizacion`
- `cumpleanos`
- `conmemoraciones`

No se reproducen aquí los tokens completos de Flow; basta con conservar los
enlaces ya existentes en el JSON y verificar que cada uno corresponda al
precio correcto.

## Checklist antes de copiar al JSON

- [ ] Confirmé el slug y el nombre exactos del registro.
- [ ] El precio oferta está confirmado en CLP y es numérico cuando se publica.
- [ ] Solo completé precio original si se mostrará tachado y está confirmado.
- [ ] Si existe un Flow de pago, el precio numérico está publicado y coincide.
- [ ] Verifiqué que la URL Flow sea completa y corresponda al servicio.
- [ ] Para servicios sin precio, dejé `Consultar` y `/contacto`, sin Flow.
- [ ] No inventé importes, descuentos ni fechas.
- [ ] En categorías con subservicios, no dupliqué precios innecesariamente.
- [ ] Revisé el cambio en el JSON correcto y confirmé que el parser no se
  modifica.

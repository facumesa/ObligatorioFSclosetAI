# ClosetAI

**Descripción corta:**  
**Gestor de armario y outfits con IA.**

---

## 1. Idea general

ClosetAI es una aplicación web donde el usuario puede:

- registrar las prendas que tiene;
- organizar su armario digital;
- crear outfits manualmente;
- recibir sugerencias de outfits mediante inteligencia artificial;
- clasificar y filtrar sus outfits;
- subir imágenes;
- consultar estadísticas;
- utilizar integraciones externas como Google Login, Google Vision y una API de clima;
- utilizar un plan Plus o Premium.

La idea principal no es solamente guardar ropa, sino ayudar al usuario a decidir **qué ponerse según las prendas disponibles, el estilo, la ocasión y eventualmente el clima**.

---

# 2. Documento principal

El **documento principal de la aplicación sería el outfit**.

Ejemplo:

## Casual Beige

- **Estilo:** Casual
- **Ocasión:** Universidad
- **Temporada:** Otoño
- **Imagen:** foto del outfit
- **Prendas:**
  - Remera blanca
  - Jean azul
  - Campera beige
  - Zapatillas blancas
- **Favorito:** Sí / No

Sobre los outfits se realizaría:

- alta;
- consulta;
- modificación;
- eliminación;
- consulta con filtros;
- paginación.

---

# 3. Mi armario

Además de los outfits, el usuario tendría una sección llamada **Mi armario**.

Allí registraría las prendas que posee.

Cada prenda podría tener:

- nombre;
- tipo;
- color;
- temporada;
- imagen;
- marca opcional;
- descripción opcional.

### Ejemplos de tipos de prendas

- Remera
- Camisa
- Pantalón
- Jean
- Campera
- Buzo
- Vestido
- Calzado
- Accesorio

Después, al crear un outfit, el usuario podría seleccionar prendas existentes de su propio armario.

---

# 4. Categorías

Las categorías podrían representar los **estilos de los outfits**.

Ejemplos:

- Casual
- Formal
- Streetwear
- Deportivo
- Minimalista
- Elegante
- Vintage

Un usuario administrador podría:

- crear categorías;
- consultar categorías;
- modificar categorías;
- eliminar categorías.

### Restricción

No se debería poder eliminar una categoría si existen outfits asociados a ella.

Ejemplo:

> No se puede eliminar la categoría "Casual" porque existen outfits asociados.

---

# 5. Creación de outfits

ClosetAI tendría dos formas de crear un outfit.

## 5.1. Creación manual

El usuario:

1. selecciona prendas de su armario;
2. selecciona un estilo;
3. indica una ocasión;
4. puede indicar una temporada;
5. agrega una imagen;
6. guarda el outfit.

---

## 5.2. Creación asistida por IA

El usuario podría seleccionar:

- ocasión;
- estilo;
- prendas disponibles;
- eventualmente información del clima.

Luego presionaría un botón como:

**Generar outfit con IA**

La aplicación enviaría esos datos a un endpoint propio del backend.

La IA podría devolver algo como:

### Casual University

- Remera blanca
- Jean azul
- Campera negra
- Zapatillas blancas

> Una combinación casual apropiada para una temperatura fresca y para ir a la universidad.

Después el usuario podría:

- **Guardar outfit**
- **Descartar sugerencia**
- **Generar otra sugerencia**

---

# 6. Integración de inteligencia artificial generativa

La IA generativa estaría integrada dentro de un flujo específico de la aplicación.

No sería un chatbot.

El flujo sería:

```text
Frontend
   ↓
Endpoint propio del backend
   ↓
Servicio de IA generativa
   ↓
Sugerencia de outfit
   ↓
Frontend
```

Por ejemplo:

```http
POST /api/v1/outfits/suggest
```

El endpoint podría recibir:

```json
{
  "occasion": "universidad",
  "style": "casual",
  "weather": "14 grados, nublado",
  "availableClothes": [
    "remera blanca",
    "jean azul",
    "campera negra",
    "zapatillas blancas"
  ]
}
```

Y devolver:

```json
{
  "name": "Casual University",
  "items": [
    "remera blanca",
    "jean azul",
    "campera negra",
    "zapatillas blancas"
  ],
  "reason": "Es una combinación casual apropiada para una temperatura fresca."
}
```

---

## 6.1. Qué pasa si la IA no está disponible

La aplicación debe seguir funcionando aunque falle el servicio de IA.

El usuario todavía podría:

- iniciar sesión;
- registrarse;
- cargar prendas;
- editar prendas;
- eliminar prendas;
- crear outfits manualmente;
- editar outfits;
- eliminar outfits;
- consultar outfits;
- utilizar filtros;
- ver estadísticas;
- cambiar de plan.

Solo fallaría temporalmente la funcionalidad:

**Generar outfit con IA**

Se podría mostrar un mensaje como:

> No fue posible generar una sugerencia en este momento. Podés crear el outfit manualmente.

---

# 7. Integraciones externas

La idea es utilizar hasta cuatro integraciones distintas.

---

## 7.1. Google Login

Se podría permitir:

**Continuar con Google**

como alternativa al registro e inicio de sesión tradicional.

El login normal seguiría existiendo.

Google Login serviría para:

- facilitar la autenticación;
- agregar una integración externa interesante;
- mejorar la experiencia de usuario.

---

## 7.2. Google Vision

Google Vision se utilizaría para asistir al usuario cuando carga una prenda.

### Ejemplo de flujo

```text
Usuario sube una foto
        ↓
Google Vision analiza la imagen
        ↓
Sugiere información
        ↓
Usuario confirma o corrige
        ↓
Se guarda la prenda
```

Por ejemplo:

> **Tipo sugerido:** Campera  
> **Color sugerido:** Negro

La idea no sería confiar completamente en el reconocimiento automático.

El usuario siempre debería poder:

- confirmar;
- corregir;
- completar los datos manualmente.

### Diferencia entre Vision e IA generativa

**Google Vision:** intenta entender o clasificar una imagen.

**IA generativa:** utiliza información disponible para generar una nueva recomendación o combinación.

En resumen:

> **Vision entiende la prenda.**  
> **La IA genera el outfit.**

---

## 7.3. API de clima

También se podría integrar una API de clima.

El usuario podría tener una ciudad configurada, por ejemplo:

> Montevideo

La aplicación consulta:

- temperatura;
- condición climática;
- lluvia;
- eventualmente sensación térmica.

Ejemplo:

> **Montevideo**  
> 13 °C  
> Lluvia

La información del clima no sería solamente decorativa.

Podría enviarse a la IA para ayudar a generar el outfit.

Ejemplo:

```text
Armario
   +
Ocasión
   +
Estilo
   +
Clima
   ↓
IA
   ↓
Outfit recomendado
```

Si hay 13 °C y lluvia, la IA podría priorizar:

- campera;
- ropa más abrigada;
- calzado cerrado.

---

## 7.4. Servicio de IA generativa

La cuarta integración sería el servicio utilizado para generar las recomendaciones de outfits.

Recibiría información como:

- prendas disponibles;
- ocasión;
- estilo;
- clima;
- temporada.

Y devolvería una combinación utilizando prendas del usuario.

---

# 8. Flujo completo de ClosetAI

Una posible experiencia completa sería:

## Paso 1 — Login

El usuario entra mediante:

- usuario y contraseña;
- o Google Login.

---

## Paso 2 — Carga una prenda

El usuario sube una foto.

Google Vision analiza la imagen.

Ejemplo:

> **Tipo sugerido:** Campera  
> **Color:** Negro

El usuario confirma o corrige los datos.

La prenda se guarda en **Mi armario**.

---

## Paso 3 — Construye su armario

Por ejemplo, el usuario termina teniendo:

- Remera blanca
- Jean azul
- Campera negra
- Zapatillas blancas
- Buzo gris
- Pantalón beige

---

## Paso 4 — Quiere generar un outfit

Selecciona:

- **Ocasión:** Universidad
- **Estilo:** Casual

---

## Paso 5 — Se consulta el clima

Ejemplo:

> Montevideo  
> 14 °C  
> Nublado

---

## Paso 6 — Se llama a la IA

La IA recibe:

- prendas disponibles;
- ocasión;
- estilo;
- clima.

---

## Paso 7 — Se genera el resultado

Ejemplo:

### Outfit recomendado

- Remera blanca
- Jean azul
- Campera negra
- Zapatillas blancas

---

## Paso 8 — El usuario decide

Puede:

- guardar el outfit;
- descartarlo;
- generar otro.

---

# 9. Plan Plus y Premium

Al registrarse, el usuario tendría inicialmente un **plan Plus**.

## Plan Plus

Máximo:

**4 outfits**

Ejemplo:

> **Plan Plus**  
> 3 de 4 outfits utilizados  
> 75 %

Se podría mostrar una barra de progreso.

---

## Plan Premium

Outfits ilimitados.

Ejemplo:

> **Plan Premium**  
> 17 outfits guardados

El usuario Plus podría tener un botón:

**Pasar a Premium**

---

# 10. Filtros

En la sección **Mis outfits** se podrían utilizar filtros por:

- estilo;
- ocasión;
- temporada;
- favoritos;
- nombre.

Ejemplo:

```text
Estilo: Casual
Ocasión: Universidad
Temporada: Invierno
Favoritos: Sí
```

---

# 11. Favoritos

Cada outfit podría marcarse como favorito.

Ejemplo:

```text
♡ No favorito
♥ Favorito
```

Esto permitiría tener un filtro:

**Mostrar solo favoritos**

Además, eventualmente la IA podría tomar los outfits favoritos como una señal de los gustos del usuario.

---

# 12. Estadísticas

ClosetAI podría contar con una sección de estadísticas.

Algunas opciones:

## Outfits por estilo

- Casual: 45 %
- Streetwear: 25 %
- Formal: 20 %
- Deportivo: 10 %

---

## Outfits por ocasión

- Universidad
- Trabajo
- Salidas
- Fiesta

---

## Colores más utilizados

- Negro
- Blanco
- Azul
- Beige
- Otros

---

## Estadísticas generales

Por ejemplo:

- 18 prendas registradas;
- 8 outfits;
- 4 outfits favoritos.

---

# 13. Secciones principales del frontend

Una estructura posible sería:

```text
Inicio
Mi armario
Mis outfits
Crear outfit
Estadísticas
Perfil
Administración
```

---

## 13.1. Inicio

Dashboard general.

Podría mostrar:

- clima actual;
- recomendación de outfit;
- outfits favoritos;
- cantidad de prendas;
- cantidad de outfits;
- uso del plan.

---

## 13.2. Mi armario

Muestra todas las prendas del usuario.

Permitiría:

- agregar;
- consultar;
- editar;
- eliminar.

Las prendas podrían mostrarse mediante cards con imágenes.

---

## 13.3. Mis outfits

Muestra todos los outfits del usuario.

Permitiría:

- consultar;
- filtrar;
- editar;
- eliminar;
- marcar como favorito.

---

## 13.4. Crear outfit

Tendría dos opciones:

### Crear manualmente

El usuario selecciona las prendas.

### Generar con IA

La aplicación propone una combinación automáticamente.

---

## 13.5. Estadísticas

Contendría:

- gráficos;
- porcentajes;
- información sobre el armario;
- información sobre los outfits.

---

## 13.6. Perfil

Mostraría:

- información del usuario;
- plan actual;
- cantidad utilizada;
- posibilidad de pasar a Premium.

---

## 13.7. Administración

Solo para administradores.

Permitiría gestionar las categorías o estilos.

---

# 14. Diseño visual

ClosetAI permite realizar un frontend visualmente atractivo.

La estética podría inspirarse en aplicaciones de:

- moda;
- armarios digitales;
- ecommerce;
- Pinterest.

Los outfits podrían mostrarse mediante cards.

Ejemplo:

```text
┌─────────────────────┐
│                     │
│    FOTO OUTFIT      │
│                     │
├─────────────────────┤
│ Casual Beige      ♡ │
│ Casual              │
│ Universidad         │
└─────────────────────┘
```

Las prendas también podrían mostrarse mediante pequeñas tarjetas dentro de **Mi armario**.

---

# 15. Funcionalidad adicional: "¿Qué me pongo hoy?"

Una funcionalidad interesante para agregar una vez terminado lo obligatorio sería:

## ¿Qué me pongo hoy?

El usuario selecciona una ocasión.

Por ejemplo:

> Universidad

ClosetAI utiliza:

- armario;
- clima;
- ocasión;
- estilo;
- eventualmente favoritos.

Y genera una recomendación.

Ejemplo:

### Hoy usaría...

**Casual Black**

- Remera blanca
- Jean azul
- Campera negra
- Zapatillas blancas

> 15 °C — apropiado para el clima actual.

---

# 16. Funcionalidades que no son prioridad

Para evitar que el proyecto crezca demasiado, inicialmente no sería necesario implementar:

- generación de imágenes con IA;
- reconocimiento perfecto de todas las prendas;
- marketplace;
- compra de ropa;
- recomendaciones de productos;
- red social;
- perfiles públicos;
- seguimiento de otros usuarios.

El núcleo debería ser:

```text
Prendas
   ↓
Armario
   ↓
Outfits
   ↓
IA
```

---

# 17. Prioridad de desarrollo

Una posible prioridad sería:

## Primera etapa

- usuarios;
- registro;
- login;
- JWT;
- planes;
- CRUD de outfits;
- categorías;
- imágenes.

## Segunda etapa

- prendas;
- relación prendas-outfits;
- filtros;
- paginación.

## Tercera etapa

- IA generativa.

## Cuarta etapa

- API de clima.

## Quinta etapa

- Google Vision.

## Sexta etapa

- Google Login.

De esta manera, aunque alguna integración externa demore o falle, el núcleo de ClosetAI ya funciona.

---

# 18. Relación con el Obligatorio 1 — Backend

ClosetAI permite implementar:

- registro de usuarios;
- login;
- rutas protegidas;
- JWT;
- cambio de plan;
- plan Plus;
- plan Premium;
- límite de 4 outfits para usuarios Plus;
- outfits ilimitados para usuarios Premium;
- alta de outfits;
- baja de outfits;
- modificación de outfits;
- consulta de outfits;
- consulta con filtros;
- paginación;
- CRUD de categorías;
- restricciones entre categorías y outfits;
- subida de imágenes;
- integración de IA generativa;
- integración de recursos externos;
- Google Login;
- Google Vision;
- API de clima;
- documentación y tests en Postman.

---

# 19. Relación con el Obligatorio 2 — Frontend

El frontend permitiría implementar:

- registro;
- repetir contraseña;
- validaciones;
- login;
- logout;
- alta de outfits;
- listado de outfits;
- eliminación;
- modificación;
- filtros;
- informe de uso del plan;
- cambio a Premium;
- gráficos;
- manejo de imágenes;
- React;
- Redux;
- React Router;
- biblioteca de formularios;
- deploy en Vercel.

---

# 20. Concepto final

## ClosetAI

**Gestor de armario y outfits con IA.**

El usuario registra las prendas de su armario, pudiendo utilizar análisis de imágenes para facilitar la carga. Después puede crear outfits manualmente o solicitar a una inteligencia artificial que genere combinaciones utilizando las prendas que realmente posee.

Las sugerencias pueden considerar:

- estilo;
- ocasión;
- clima;
- temporada;
- prendas disponibles.

La aplicación también puede incorporar:

- Google Login;
- Google Vision;
- API de clima;
- IA generativa;
- categorías;
- filtros;
- favoritos;
- estadísticas;
- planes Plus y Premium.

El flujo principal sería:

```text
📷 Cargo mis prendas
        ↓
👚 Construyo mi armario
        ↓
🌤️ ClosetAI obtiene el contexto
        ↓
✨ La IA propone un outfit
        ↓
❤️ Lo guardo en mi colección
```

---

# 21. Resumen técnico de integraciones

| Integración | Función |
|---|---|
| Google Login | Iniciar sesión mediante una cuenta de Google |
| Google Vision | Analizar imágenes de prendas y sugerir datos |
| API de clima | Obtener condiciones climáticas |
| IA generativa | Crear recomendaciones de outfits |

La separación conceptual más importante es:

> **Google Vision entiende la prenda.**  
> **La API de clima aporta el contexto.**  
> **La IA generativa decide cómo combinar las prendas.**

---

# 22. Frase para presentar el proyecto

> **ClosetAI es un gestor de armario y outfits con IA que permite registrar prendas, organizar combinaciones y recibir sugerencias personalizadas según el estilo, la ocasión y el contexto.**

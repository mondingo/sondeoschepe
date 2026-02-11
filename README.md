# Sondeos Chepe - Perforaciones y Pozos

Sitio web profesional para Sondeos Chepe, empresa especializada en perforación de pozos y sondeos en España.

## 🚀 Despliegue en GitHub Pages

### Paso 1: Subir el proyecto a GitHub

1. Crea un nuevo repositorio en GitHub (ejemplo: `sondeos-chepe`)
2. En tu terminal, navega a la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

### Paso 2: Configurar el package.json

Edita `package.json` y actualiza la línea `homepage`:

```json
"homepage": "https://TU-USUARIO.github.io/TU-REPOSITORIO"
```

Por ejemplo, si tu usuario es `juanperez` y el repo es `sondeos-chepe`:

```json
"homepage": "https://juanperez.github.io/sondeos-chepe"
```

### Paso 3: Instalar dependencias y desplegar

```bash
npm install
npm run deploy
```

Esto construirá el proyecto y lo desplegará automáticamente a GitHub Pages.

### Paso 4: Activar GitHub Pages (si es necesario)

1. Ve a tu repositorio en GitHub
2. Click en "Settings" (Configuración)
3. Scroll down hasta "Pages"
4. En "Source", selecciona la rama `gh-pages`
5. Click en "Save"

¡Tu sitio estará disponible en `https://TU-USUARIO.github.io/TU-REPOSITORIO`!

## 🛠️ Desarrollo local

Para trabajar en el proyecto localmente:

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

## 📦 Construir para producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## 🔄 Actualizar el sitio

Cada vez que hagas cambios y quieras actualizar GitHub Pages:

```bash
git add .
git commit -m "Descripción de tus cambios"
git push
npm run deploy
```

## 📝 Características

- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Optimizado para SEO
- ✅ Formulario de contacto integrado
- ✅ Mapa de ubicación
- ✅ Botón de WhatsApp flotante
- ✅ Políticas de privacidad y cookies
- ✅ Rendimiento optimizado

## 🎨 Personalización

### Información de contacto
Edita el archivo `constants.tsx` para actualizar:
- Número de teléfono
- Email
- Dirección
- URL de WhatsApp
- Coordenadas del mapa

### Colores y estilos
El proyecto usa Tailwind CSS. Los colores principales son:
- Azul primario: `blue-600` (#2563eb)
- Gris: `slate-900` y `slate-600`

## 📄 Licencia

© 2026 Sondeos Chepe. Todos los derechos reservados.

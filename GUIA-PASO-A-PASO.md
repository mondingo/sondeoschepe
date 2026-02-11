# 📘 GUÍA COMPLETA PASO A PASO

## ¿Qué es GitHub Pages?

GitHub Pages es un servicio GRATUITO de GitHub que permite publicar sitios web estáticos directamente desde un repositorio. Es perfecto para este proyecto.

---

## 🎯 OPCIÓN 1: Despliegue Automático (Recomendado)

Esta opción usa GitHub Actions para desplegar automáticamente cada vez que hagas cambios.

### Paso 1: Crear repositorio en GitHub

1. Ve a https://github.com
2. Inicia sesión (o crea una cuenta si no tienes)
3. Click en el botón **"+"** arriba a la derecha → **"New repository"**
4. Nombre del repositorio: `sondeos-chepe` (o el que prefieras)
5. Descripción: "Sitio web Sondeos Chepe - Perforaciones y Pozos"
6. Selecciona **"Public"** (necesario para GitHub Pages gratis)
7. **NO** marques "Add a README file"
8. Click **"Create repository"**

### Paso 2: Subir tu proyecto

Abre la terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar git
git init

# Añadir todos los archivos
git add .

# Primer commit
git commit -m "Initial commit: Sondeos Chepe website"

# Renombrar rama a main
git branch -M main

# Conectar con GitHub (REEMPLAZA con tu usuario y repositorio)
git remote add origin https://github.com/TU-USUARIO/sondeos-chepe.git

# Subir a GitHub
git push -u origin main
```

### Paso 3: Configurar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Click en **"Settings"** (Configuración)
3. En el menú izquierdo, click en **"Pages"**
4. En **"Source"**, selecciona **"GitHub Actions"**
5. ¡Ya está! El sitio se desplegará automáticamente

### Paso 4: Espera unos minutos

- Ve a la pestaña **"Actions"** en tu repositorio
- Verás un workflow ejecutándose
- Cuando termine (marca verde ✓), tu sitio estará listo
- La URL será: `https://TU-USUARIO.github.io/sondeos-chepe`

---

## 🎯 OPCIÓN 2: Despliegue Manual

Si prefieres controlar cuándo se despliega:

### Paso 1: Sigue los pasos 1 y 2 de la Opción 1

### Paso 2: Editar package.json

Abre `package.json` y cambia la línea 5:

```json
"homepage": "https://TU-USUARIO.github.io/sondeos-chepe",
```

Ejemplo: Si tu usuario es "juanperez":
```json
"homepage": "https://juanperez.github.io/sondeos-chepe",
```

### Paso 3: Instalar dependencias

```bash
npm install
```

### Paso 4: Desplegar

```bash
npm run deploy
```

### Paso 5: Configurar GitHub Pages

1. Ve a Settings → Pages en tu repositorio
2. En "Source", selecciona la rama **"gh-pages"**
3. Click **"Save"**

---

## 🔄 Actualizar el sitio

### Con GitHub Actions (Opción 1):
Simplemente haz push de tus cambios:
```bash
git add .
git commit -m "Descripción de cambios"
git push
```

### Con despliegue manual (Opción 2):
```bash
git add .
git commit -m "Descripción de cambios"
git push
npm run deploy
```

---

## 🛠️ Desarrollo Local

Para trabajar en tu computadora antes de subir cambios:

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre http://localhost:5173 en tu navegador.

---

## ✅ Checklist Final

Antes de desplegar, verifica:

- [ ] Has creado el repositorio en GitHub
- [ ] El repositorio es **público** (necesario para GitHub Pages gratis)
- [ ] Has actualizado `package.json` con tu usuario (solo si usas Opción 2)
- [ ] Has ejecutado `git push` correctamente
- [ ] Has configurado GitHub Pages en Settings

---

## 🆘 Solución de Problemas

### El sitio no se ve bien / las rutas no funcionan

**Solución:** 
- Para GitHub Actions: Asegúrate de que `vite.config.ts` tiene `base: './'`
- Para despliegue manual: Verifica que el `homepage` en `package.json` es correcto

### Error al hacer push

**Solución:**
```bash
# Verifica que el remote esté configurado
git remote -v

# Si no aparece, añádelo:
git remote add origin https://github.com/TU-USUARIO/sondeos-chepe.git
```

### La página muestra 404

**Solución:**
1. Espera 2-3 minutos después del despliegue
2. Verifica en Settings → Pages que esté activado
3. Limpia la caché del navegador (Ctrl + Shift + R)

### No aparece en la URL esperada

**Solución:**
La URL final será:
- `https://TU-USUARIO.github.io/NOMBRE-REPOSITORIO`
- Ejemplo: `https://juanperez.github.io/sondeos-chepe`

---

## 📞 ¿Necesitas más ayuda?

- Revisa README.md para información general
- Revisa SEGURIDAD.md para información sobre las API keys
- Usa el script `deploy.sh` para despliegue asistido (solo Linux/Mac)

---

**¡Mucha suerte con tu sitio web! 🚀**

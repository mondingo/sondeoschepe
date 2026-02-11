# 🚀 GUÍA RÁPIDA DE DESPLIEGUE

## Pasos para publicar tu sitio en GitHub Pages:

### 1️⃣ Edita package.json
Abre `package.json` y cambia esta línea (línea 5):

```json
"homepage": "https://TU-USUARIO.github.io/TU-REPOSITORIO",
```

Ejemplo: Si tu usuario de GitHub es `pepito` y el repositorio se llama `sondeos-chepe`:
```json
"homepage": "https://pepito.github.io/sondeos-chepe",
```

### 2️⃣ Sube el proyecto a GitHub

```bash
# Inicializar git
git init

# Añadir todos los archivos
git add .

# Hacer el primer commit
git commit -m "Primer commit - Sitio Sondeos Chepe"

# Renombrar la rama a main
git branch -M main

# Conectar con GitHub (reemplaza TU-USUARIO y TU-REPOSITORIO)
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git

# Subir a GitHub
git push -u origin main
```

### 3️⃣ Instala las dependencias

```bash
npm install
```

### 4️⃣ Despliega a GitHub Pages

```bash
npm run deploy
```

### 5️⃣ ¡Listo! 

Tu sitio estará disponible en:
`https://TU-USUARIO.github.io/TU-REPOSITORIO`

---

## ⚠️ Importante:

- NO incluyas la API key de Google en el repositorio público
- GitHub Pages es GRATIS para repositorios públicos
- Los cambios pueden tardar 1-2 minutos en aparecer

## 🔄 Para actualizar el sitio después:

```bash
git add .
git commit -m "Actualización del sitio"
git push
npm run deploy
```

---

**¿Necesitas ayuda?** Revisa el archivo README.md completo para más detalles.

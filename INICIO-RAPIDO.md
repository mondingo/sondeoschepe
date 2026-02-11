# 🚀 INICIO RÁPIDO - 5 MINUTOS

## Despliegue más rápido (GitHub Actions)

### 1️⃣ Crea un repositorio en GitHub
- Ve a https://github.com/new
- Nombre: `sondeos-chepe`
- Tipo: **Público** ✓
- Click "Create repository"

### 2️⃣ Abre tu terminal y ejecuta:

```bash
cd ruta/a/sondeos-chepe-github

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/sondeos-chepe.git
git push -u origin main
```

**⚠️ Reemplaza `TU-USUARIO` con tu usuario de GitHub**

### 3️⃣ Activa GitHub Pages
- Ve a tu repo → Settings → Pages
- Source: **GitHub Actions**
- ¡Listo! ✅

### 4️⃣ Espera ~2 minutos
- Ve a Actions para ver el progreso
- Tu sitio estará en: `https://TU-USUARIO.github.io/sondeos-chepe`

---

## Para actualizar el sitio después:

```bash
git add .
git commit -m "Actualización"
git push
```

Se desplegará automáticamente en 1-2 minutos.

---

## 📚 Más información:

- **Guía completa:** Abre `GUIA-PASO-A-PASO.md`
- **Comandos útiles:** Abre `COMANDOS.md`
- **Todos los docs:** Abre `INDICE.md`

---

## ⚡ Desarrollo local (opcional):

```bash
npm install
npm run dev
```

Abre: http://localhost:5173

---

**¿Problemas?** Lee `GUIA-PASO-A-PASO.md` → Sección "Solución de Problemas"

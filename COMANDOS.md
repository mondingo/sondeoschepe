# ⚡ COMANDOS RÁPIDOS

## Primera vez - Configuración inicial

```bash
# 1. Inicializar repositorio
git init
git add .
git commit -m "Initial commit"
git branch -M main

# 2. Conectar con GitHub (reemplaza TU-USUARIO y TU-REPO)
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main

# 3. Instalar dependencias
npm install

# 4. (Opcional) Desplegar manualmente
npm run deploy
```

---

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
# Abre: http://localhost:5173

# Construir para producción
npm run build
```

---

## Actualizar el sitio

### Con GitHub Actions (despliegue automático):
```bash
git add .
git commit -m "Actualización del sitio"
git push
```

### Con despliegue manual:
```bash
git add .
git commit -m "Actualización del sitio"
git push
npm run deploy
```

---

## Comandos útiles de Git

```bash
# Ver estado
git status

# Ver historial
git log --oneline

# Ver remotes configurados
git remote -v

# Deshacer cambios locales
git checkout .

# Ver diferencias
git diff

# Crear nueva rama
git checkout -b nombre-rama

# Cambiar de rama
git checkout main

# Actualizar desde GitHub
git pull
```

---

## Solución rápida de problemas

```bash
# Si olvidaste añadir el remote:
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git

# Si el push falla:
git pull --rebase
git push

# Limpiar caché de npm:
rm -rf node_modules package-lock.json
npm install

# Limpiar build:
rm -rf dist
npm run build
```

---

## URLs importantes

- **Tu repositorio:** `https://github.com/TU-USUARIO/TU-REPO`
- **Tu sitio:** `https://TU-USUARIO.github.io/TU-REPO`
- **Settings:** `https://github.com/TU-USUARIO/TU-REPO/settings`
- **Pages:** `https://github.com/TU-USUARIO/TU-REPO/settings/pages`
- **Actions:** `https://github.com/TU-USUARIO/TU-REPO/actions`

---

## Recordatorios

✅ El repositorio debe ser **público** para GitHub Pages gratis  
✅ Espera 1-2 minutos después de deploy para ver cambios  
✅ Limpia caché del navegador si no ves cambios (Ctrl + Shift + R)  
✅ NO incluyas API keys en el repositorio público  

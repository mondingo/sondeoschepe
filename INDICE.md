# 📚 DOCUMENTACIÓN - ÍNDICE

Bienvenido al proyecto **Sondeos Chepe**. Aquí encontrarás toda la documentación necesaria para trabajar con el proyecto y desplegarlo en GitHub Pages.

---

## 📖 Guías Principales

### 🚀 [GUIA-PASO-A-PASO.md](GUIA-PASO-A-PASO.md)
**→ EMPIEZA AQUÍ si es tu primera vez**
- Instrucciones completas desde cero
- Dos opciones de despliegue (automático y manual)
- Solución de problemas comunes
- Checklist final

### ⚡ [DESPLIEGUE.md](DESPLIEGUE.md)
**→ Guía rápida para desplegar**
- Resumen ejecutivo
- 5 pasos simples
- Para usuarios con experiencia

### 💻 [COMANDOS.md](COMANDOS.md)
**→ Referencia rápida de comandos**
- Comandos Git más usados
- Comandos npm necesarios
- Soluciones rápidas
- URLs importantes

---

## 📝 Información Adicional

### 🔐 [SEGURIDAD.md](SEGURIDAD.md)
**→ Información sobre API keys y seguridad**
- Por qué NO incluir API keys en GitHub
- Estado de tu API key
- Cómo funciona el formulario de contacto

### 📄 [README.md](README.md)
**→ Información general del proyecto**
- Características del sitio
- Comandos de desarrollo
- Personalización
- Estructura del proyecto

---

## 🛠️ Archivos Técnicos

- **package.json** - Configuración npm y dependencias
- **vite.config.ts** - Configuración de Vite para GitHub Pages
- **tsconfig.json** - Configuración de TypeScript
- **.gitignore** - Archivos ignorados por Git
- **.github/workflows/deploy.yml** - GitHub Actions para despliegue automático

---

## 📁 Estructura del Proyecto

```
sondeos-chepe-github/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow de despliegue automático
├── components/                 # Componentes React
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Services.tsx
│   ├── WhatsAppButton.tsx
│   ├── WhyChooseUs.tsx
│   ├── CookieBanner.tsx
│   ├── CookiesPolicy.tsx
│   ├── LegalNotice.tsx
│   └── PrivacyPolicy.tsx
├── App.tsx                     # Componente principal
├── constants.tsx               # Información de contacto y contenido
├── index.html                  # HTML principal
├── index.tsx                   # Punto de entrada
├── types.ts                    # Tipos TypeScript
├── package.json                # Dependencias y scripts
├── vite.config.ts              # Configuración Vite
├── tsconfig.json               # Configuración TypeScript
├── .gitignore                  # Archivos ignorados
├── deploy.sh                   # Script de despliegue (Linux/Mac)
└── DOCUMENTACIÓN/              # Esta carpeta
    ├── INDICE.md               # Este archivo
    ├── GUIA-PASO-A-PASO.md
    ├── DESPLIEGUE.md
    ├── COMANDOS.md
    ├── SEGURIDAD.md
    └── README.md
```

---

## 🎯 ¿Por dónde empiezo?

### Si nunca has usado Git/GitHub:
1. Lee [GUIA-PASO-A-PASO.md](GUIA-PASO-A-PASO.md) completa
2. Sigue la **Opción 1: Despliegue Automático**
3. Usa [COMANDOS.md](COMANDOS.md) como referencia

### Si ya conoces Git/GitHub:
1. Lee [DESPLIEGUE.md](DESPLIEGUE.md)
2. Sigue los 5 pasos rápidos
3. Revisa [SEGURIDAD.md](SEGURIDAD.md) sobre las API keys

### Para desarrollo local:
1. `npm install`
2. `npm run dev`
3. Abre http://localhost:5173

---

## ✅ Checklist de Pre-Despliegue

Antes de desplegar, asegúrate de:

- [ ] Haber leído al menos una de las guías de despliegue
- [ ] Tener una cuenta de GitHub
- [ ] Tener Node.js instalado (v18 o superior)
- [ ] Haber personalizado la información de contacto en `constants.tsx`
- [ ] (Opcional) Haber probado el sitio localmente con `npm run dev`

---

## 🆘 ¿Necesitas ayuda?

1. **Primero:** Revisa la sección "Solución de Problemas" en [GUIA-PASO-A-PASO.md](GUIA-PASO-A-PASO.md)
2. **Luego:** Consulta [COMANDOS.md](COMANDOS.md) para comandos específicos
3. **Errores de Git:** La mayoría se resuelven con `git status` y `git remote -v`
4. **Errores de npm:** Intenta `rm -rf node_modules && npm install`

---

## 📊 Resumen Ejecutivo

**¿Qué es este proyecto?**  
Sitio web profesional para Sondeos Chepe, empresa de perforación de pozos.

**¿Tecnologías?**  
React + TypeScript + Vite + Tailwind CSS

**¿Dónde se despliega?**  
GitHub Pages (gratis)

**¿Necesito pagar algo?**  
No, GitHub Pages es 100% gratuito para repositorios públicos.

**¿Cuánto tarda el despliegue?**  
Primera vez: ~5 minutos  
Actualizaciones: ~2 minutos

**¿Necesito conocimientos técnicos?**  
Mínimos. Las guías están hechas para principiantes.

---

**¡Mucho éxito con tu proyecto! 🚀**

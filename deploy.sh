#!/bin/bash

echo "================================================"
echo "   SONDEOS CHEPE - Script de Despliegue"
echo "================================================"
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar si package.json tiene la homepage correcta
if grep -q "TU-USUARIO" package.json; then
    echo -e "${YELLOW}⚠️  ATENCIÓN: Necesitas actualizar el package.json${NC}"
    echo ""
    echo "Abre 'package.json' y cambia:"
    echo '  "homepage": "https://TU-USUARIO.github.io/TU-REPOSITORIO"'
    echo ""
    echo "Por tu usuario y repositorio real, por ejemplo:"
    echo '  "homepage": "https://pepito.github.io/sondeos-chepe"'
    echo ""
    exit 1
fi

# Preguntar si quiere continuar
echo -e "${BLUE}¿Estás listo para desplegar a GitHub Pages?${NC}"
echo "Esto hará lo siguiente:"
echo "  1. Instalará las dependencias"
echo "  2. Construirá el proyecto"
echo "  3. Desplegará a GitHub Pages"
echo ""
read -p "¿Continuar? (s/n): " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Ss]$ ]]
then
    echo "Despliegue cancelado."
    exit 1
fi

echo ""
echo -e "${GREEN}📦 Instalando dependencias...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}⚠️  Error instalando dependencias${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🔨 Construyendo proyecto...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}⚠️  Error construyendo el proyecto${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🚀 Desplegando a GitHub Pages...${NC}"
npm run deploy

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}⚠️  Error desplegando${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ ¡Despliegue completado!${NC}"
echo ""
echo "Tu sitio estará disponible en unos minutos en:"
grep "homepage" package.json | cut -d'"' -f4
echo ""

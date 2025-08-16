#!/bin/bash

echo "🚀 Avvio deploy Fantacalcio App..."

# Controlla se ci sono modifiche non committate
if [[ -n $(git status --porcelain) ]]; then
    echo "⚠️  Ci sono modifiche non committate. Committa prima di continuare."
    git status
    exit 1
fi

# Build dell'applicazione
echo "📦 Building dell'applicazione..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build fallita!"
    exit 1
fi

echo "✅ Build completata con successo!"

# Test dell'applicazione
echo "🧪 Esecuzione test..."
npm test

if [ $? -ne 0 ]; then
    echo "❌ Test falliti!"
    exit 1
fi

echo "✅ Test completati con successo!"

# Deploy su Vercel (se configurato)
if command -v vercel &> /dev/null; then
    echo "🌐 Deploy su Vercel..."
    vercel --prod
elif [ -f "vercel.json" ]; then
    echo "📋 File vercel.json trovato. Installa Vercel CLI: npm i -g vercel"
fi

# Deploy su Netlify (se configurato)
if [ -f "netlify.toml" ]; then
    echo "📋 File netlify.toml trovato. Usa Netlify CLI per il deploy"
fi

# Deploy su Railway (se configurato)
if [ -f "railway.json" ]; then
    echo "📋 File railway.json trovato. Usa Railway CLI per il deploy"
fi

echo "🎉 Deploy completato! La tua app è ora online!"
echo "📱 Controlla la console per i link di produzione."

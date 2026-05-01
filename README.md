# Angler App

Vercel / Vite 用に修正済みのReact + Leafletアプリです。

## 修正内容

- `src/main.jsx` と `src/App.jsx` を正しい場所に配置
- `index.html` の読み込み先を `/src/main.jsx` に統一
- Leafletのマーカー画像を明示importしてVercelの404を防止
- React StrictModeでも地図が二重初期化されないように修正
- Vercel用 `vercel.json` を追加

## Vercel設定

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

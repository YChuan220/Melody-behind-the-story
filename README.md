# 照片之歌 Melody behind the story

上傳一張照片，AI 會讀它，並為它寫一首曲子。

照片先變成像素，再轉到側面，每個像素依色相長成柱子；AI 讀出照片的類型、元素、冷暖色系與情緒，
選出曲風與節奏、伴奏、主旋律三種樂器，曲子由左到右演奏出來。所有聲音都由程式即時合成。

**體驗：** https://ychuan220.github.io/Melody-behind-the-story/

## 這個 repo 裡有什麼

- `index.html`、`Build/`：Unity 6 WebGL 版本（由 Unity 專案的「PhotoSong ▸ Build 網頁版」產生）
- `ai_proxy.txt`：AI 中介伺服器的網址；沒有填時，網頁版改由瀏覽器自己推算曲子
- `proxy/worker.js`：放在 Cloudflare Workers 上的中介伺服器，替網頁加上 Gemini API key（key 不會出現在網頁裡）

## 字型

介面字型為宙黑體（Zev Hei TC），依 SIL Open Font License 1.1 授權，網頁版只保留常用字。

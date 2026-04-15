# Blockchain Simulator

Ushbu loyiha Node.js-da yozilgan oddiy blockchain (zanjir) simulyatsiyasidir.

## Xususiyatlari
- SHA-256 xeshlash algoritmi orqali bloklarni bog'lash.
- **Proof-of-Work** (Mining) mexanizmi.
- Ma'lumotlar yaxlitligini tekshirish (isChainValid).
- Xakerlik hujumi simulyatsiyasi (ma'lumot o'zgartirilganda zanjir buzilishi).

## O'rnatish va ishga tushirish

1. Loyihani yuklab oling:
   ```bash
   git clone https://github.com/abdusalomova666-cyber/4.topshiriq.git
   ```
2. Loyiha papkasiga kiring:
   ```bash
   cd 4.topshiriq
   ```
3. Kerakli paketlarni o'rnating (agar kerak bo'lsa):
   ```bash
   npm install
   ```
4. Dasturni ishga tushiring:
   ```bash
   npm start
   ```

## Foydalanish
Dasturdagi `myBlockchain.addBlock` metodlari orqali yangi bloklar qo'shishingiz va `isChainValid` orqali zanjir holatini tekshirishingiz mumkin.

# 2-son Namangan Tibbiyot Texnikumi — Web Sayt

Zamonaviy, to'liq responsiv (desktop + mobile) korporativ sayt va vizual tahrir
rejimi (admin panel) bilan jihozlangan boshqaruv tizimi.

## Texnologiyalar

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** dizayn tizimi
- **@dnd-kit** drag-and-drop uchun
- **lucide-react** icon kutubxonasi

## Asosiy imkoniyatlar

### Sayt
- Bosh sahifa (Hero, statistika, yo'nalishlar, yangiliklar, nima uchun bizni tanlash, sharhlar, CTA)
- Texnikum haqida (tarix, missiya, rahbariyat)
- Yo'nalishlar (Hamshiralik, Akusherlik, Stomatologiya, Farmatsiya, Laborant, Profilaktika)
- Yangiliklar bo'limi (ro'yxat va batafsil sahifalar)
- Abituriyentlar va talabalar uchun ma'lumotlar
- Galereya
- Aloqa (xarita, manzil, telefon, email, ijtimoiy tarmoqlar)

### Admin panel (`/admin`)
- Login orqali himoyalangan
- Dashboard: kontent statistikasi
- Yangiliklarni boshqarish (CRUD)
- Yo'nalishlar boshqaruvi (CRUD)
- Menu va navigatsiya editor
- Media kutubxonasi (rasm URL boshqaruv)
- Saytdagi har qanday matn / rasm / komponentni tahrirlash

### Vizual tahrir rejimi (Edit mode)
- Admin login qilgandan keyin "Tahrirlash" tugmasi orqali yoqiladi
- Saytning istalgan **matni** ustiga bosib joyida tahrirlash (inline contentEditable)
- **Rasmlar** ustiga bosib URL almashtirish yoki yuklash
- **Bo'limlar** drag-and-drop orqali joyini almashtirish
- O'ng tomondagi **Inspector** panel orqali batafsil sozlash
- O'zgarishlar localStorage'da saqlanadi → "Nashr qilish" tugmasi orqali serverga yoziladi

## Loyihani ishga tushirish

```bash
npm install
npm run dev
```

Sayt: <http://localhost:3000>

Admin panel: <http://localhost:3000/admin/login>

Standart admin login:
- Foydalanuvchi: `admin`
- Parol: `admin123`

## Loyihani tuzilmasi

```
src/
├── app/                    # Next.js App Router sahifalari
│   ├── (site)/             # Asosiy sayt sahifalari
│   ├── admin/              # Admin panel sahifalari
│   └── api/                # API endpointlar (auth, content)
├── components/
│   ├── layout/             # Header, Footer, MobileNav
│   ├── sections/           # Bosh sahifa va boshqa bo'limlar
│   ├── editor/             # Edit mode infratuzilmasi
│   └── ui/                 # Asos UI komponentlari
├── lib/                    # Yordamchi util'lar va default content
├── types/                  # TypeScript turlari
└── data/                   # JSON kontent fayllari
```

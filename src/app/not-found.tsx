import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hero-grad min-h-[70vh]">
      <div className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
        <div className="font-display text-8xl font-bold leading-none text-brand-700/20">
          404
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-brand-900 sm:text-4xl">
          Sahifa topilmadi
        </h1>
        <p className="mt-3 max-w-md text-base text-brand-700/70">
          Siz qidirayotgan sahifa mavjud emas, boshqa joyga ko'chirilgan yoki
          o'chirib tashlangan.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Bosh sahifaga qaytish
          </Link>
          <Link href="/contact" className="btn-secondary">
            Bog'lanish
          </Link>
        </div>
      </div>
    </div>
  );
}

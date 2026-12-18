import Image from 'next/image'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[78vh] items-center overflow-hidden bg-ink py-24">
      <Image
        src="/images/tulips.webp"
        alt="Rows of pink, red and lilac tulips in raised wooden beds beneath tall spring trees at Lost Acres"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_72%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#ffecee]">
            North Granby, Connecticut
          </span>
          <h1 className="text-balance font-serif text-[40px] leading-[1.05] tracking-tight text-limestone md:text-[72px] md:leading-[76px]">
            Lost Acres Vineyard <em className="italic">+ Mercato</em>
          </h1>
          <p className="text-pretty font-serif text-[26px] leading-8 text-[#ffecee] md:text-[32px] md:leading-[38px]">
            Rooted in New England. Inspired by the Mediterranean.
          </p>
          <a
            href="#welcome"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-limestone px-8 py-4 text-[14px] font-bold uppercase tracking-wider text-ink transition-colors hover:bg-[#ffecee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-limestone"
          >
            Explore Lost Acres
          </a>
        </div>
      </div>
    </section>
  )
}

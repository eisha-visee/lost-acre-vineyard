export function Welcome() {
  return (
    <section id="welcome" className="border-y border-line-soft bg-sage py-16 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-olive">
          Welcome to Lost Acres
        </span>
        <h2 className="text-balance font-serif text-[30px] leading-[34px] tracking-tight text-ink md:text-[56px] md:leading-[60px]">
          A place to <em>wander.</em> To <em>gather.</em> To <em>savor.</em> To <em>linger.</em>
        </h2>
        <div className="flex max-w-prose flex-col gap-4 text-[18px] leading-7 text-[#233521]">
          <p className="text-pretty">
            Discover a little taste of the Mediterranean in the rolling hills of North Granby, Connecticut. Enjoy a glass
            of wine, explore our curated market of specialty foods and provisions, or spend an afternoon picking your own
            seasonal blooms.
          </p>
          <p className="text-pretty">
            Rooted in family, heritage and a love for life&apos;s simple pleasures, Lost Acres Vineyard + Mercato is a
            destination to experience in every season.
          </p>
        </div>
      </div>
    </section>
  )
}


import Hero from '../components/Hero'

function Home() {
  return (
    <>
      <Hero />

      <section
        id="discover"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-24 text-center"
      >

        <p className="text-caramel uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          Discover your kind of place
        </p>

        <h2 className="font-heading text-4xl md:text-5xl mb-5">
          Every mood deserves a café.
        </h2>

        <p className="text-espresso/60 max-w-xl mx-auto leading-relaxed">
          Whether you're looking for a quiet corner to work,
          a cozy coffee date, or somewhere new to explore,
          we'll help you find a place that feels like you.
        </p>

      </section>
    </>
  )
}

export default Home

import { Button, Heading } from "@medusajs/ui"
import Link from "next/link"

const Hero = () => {
  return (
    <div className="relative w-full h-[80vh] bg-gradient-to-br from-cheese-cream via-cheese-brie to-cheese-butter overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cheese-gouda rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cheese-honey rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 small:px-32">
        <div className="max-w-4xl space-y-6">
          <Heading
            level="h1"
            className="text-5xl small:text-6xl leading-tight text-cheese-charcoal font-semibold"
          >
            Artisanal Cheeses
          </Heading>
          <Heading
            level="h2"
            className="text-3xl small:text-4xl leading-snug text-cheese-rind font-normal"
          >
            Crafted with tradition, aged to perfection
          </Heading>
          <p className="text-lg small:text-xl text-cheese-honey max-w-2xl mx-auto leading-relaxed">
            Discover our carefully curated selection of European artisanal cheeses.
            Each one has a story, a maker, and a place it calls home.
          </p>

          <div className="flex flex-col small:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/store">
              <Button
                size="large"
                className="bg-cheese-cheddar hover:bg-cheese-honey text-white px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Explore Our Collection
              </Button>
            </Link>
            <Link href="/store?category=gift-boxes">
              <Button
                variant="secondary"
                size="large"
                className="border-2 border-cheese-rind text-cheese-rind hover:bg-cheese-rind hover:text-cheese-cream px-8 py-4 rounded-lg transition-all duration-300"
              >
                Gift Boxes & Bundles
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cheese-honey rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cheese-honey rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero

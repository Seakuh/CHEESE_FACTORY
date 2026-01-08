import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import StorySection from "@modules/home/components/story-section"
import DeliveryInfo from "@modules/home/components/delivery-info"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Artisanal Cheese Shop - European Specialty Cheeses",
  description:
    "Discover our curated selection of artisanal European cheeses. Each cheese tells a story of tradition, craftsmanship, and passion. Premium quality, delivered with care.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <StorySection />
      <div className="py-12 bg-cheese-cream">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
      <DeliveryInfo />
    </>
  )
}

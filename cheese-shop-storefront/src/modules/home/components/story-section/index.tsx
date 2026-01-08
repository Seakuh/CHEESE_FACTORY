import { Heading } from "@medusajs/ui"

const StorySection = () => {
  return (
    <div className="w-full bg-cheese-brie py-16 small:py-24">
      <div className="content-container">
        <div className="grid grid-cols-1 small:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-cheese-butter rounded-full">
              <span className="text-cheese-rind text-sm font-semibold">
                Our Story
              </span>
            </div>
            <Heading
              level="h2"
              className="text-3xl small:text-4xl text-cheese-charcoal font-semibold leading-tight"
            >
              A Passion for Authentic Flavors
            </Heading>
            <div className="space-y-4 text-cheese-rind text-lg leading-relaxed">
              <p>
                Every cheese in our collection is selected with care, celebrating
                the artisans who pour their heart into their craft. From small
                family dairies in the French Alps to traditional cheesemakers
                in the Swiss valleys, we bring you flavors shaped by time,
                place, and tradition.
              </p>
              <p>
                We believe great cheese is more than just food. It's a
                connection to the land, the seasons, and the hands that made
                it. Each wheel, each wedge has traveled a journey to reach you,
                and we're honored to share these stories.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6">
            <FeatureCard
              title="Handpicked Selection"
              description="Every cheese is chosen for its exceptional quality, authentic production methods, and unique character."
              icon="✨"
            />
            <FeatureCard
              title="Direct from Artisans"
              description="We work directly with small-scale producers who honor centuries-old cheesemaking traditions."
              icon="🧀"
            />
            <FeatureCard
              title="Delivered with Care"
              description="Temperature-controlled packaging ensures your cheese arrives in perfect condition, ready to enjoy."
              icon="📦"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: string
}) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-cheese-butter">
      <div className="flex items-start gap-4">
        <div className="text-3xl">{icon}</div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-cheese-charcoal">{title}</h3>
          <p className="text-cheese-honey leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}

export default StorySection

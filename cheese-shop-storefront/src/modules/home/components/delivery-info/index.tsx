import { Heading } from "@medusajs/ui"

const DeliveryInfo = () => {
  return (
    <div className="w-full bg-gradient-to-br from-cheese-blue to-cheese-mold py-16 small:py-20">
      <div className="content-container">
        <div className="text-center mb-12">
          <Heading
            level="h2"
            className="text-3xl small:text-4xl text-white font-semibold mb-4"
          >
            Delivered with Care
          </Heading>
          <p className="text-cheese-cream text-lg max-w-2xl mx-auto">
            Your cheeses arrive in perfect condition, ready to enjoy at their peak of flavor
          </p>
        </div>

        <div className="grid grid-cols-1 small:grid-cols-3 gap-8">
          <InfoCard
            icon="❄️"
            title="Temperature Controlled"
            description="Every shipment is packed with insulated materials and ice packs to maintain optimal temperature during transit."
          />
          <InfoCard
            icon="📦"
            title="Fast Shipping"
            description="Orders placed before 2 PM ship same day. Arrive within 2-3 business days in pristine condition."
          />
          <InfoCard
            icon="💝"
            title="Gift-Ready Packaging"
            description="Our cheeses arrive beautifully presented, with tasting notes and pairing suggestions included."
          />
        </div>

        <div className="mt-12 bg-white/10 rounded-lg p-8 backdrop-blur-sm">
          <Heading
            level="h3"
            className="text-2xl text-cheese-cream font-semibold mb-6 text-center"
          >
            Caring for Your Cheese
          </Heading>
          <div className="grid grid-cols-1 small:grid-cols-2 gap-6 text-cheese-brie">
            <div>
              <h4 className="font-semibold text-cheese-butter mb-2">Storage</h4>
              <p className="text-sm leading-relaxed">
                Keep cheeses wrapped in their original packaging or wax paper. Store in the warmest part of your refrigerator (usually the vegetable drawer) at 4-8°C.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cheese-butter mb-2">Serving</h4>
              <p className="text-sm leading-relaxed">
                Remove cheese from refrigerator 30-60 minutes before serving. Cheese tastes best at room temperature when its flavors and aromas fully develop.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cheese-butter mb-2">Freshness</h4>
              <p className="text-sm leading-relaxed">
                Soft cheeses are best enjoyed within 1-2 weeks. Aged and hard cheeses can be stored for several weeks when properly wrapped.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cheese-butter mb-2">Pairing</h4>
              <p className="text-sm leading-relaxed">
                Each cheese comes with pairing suggestions for wine, fruits, and accompaniments to enhance your tasting experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const InfoCard = ({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description: string
}) => {
  return (
    <div className="bg-white/90 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-cheese-charcoal mb-3">{title}</h3>
      <p className="text-cheese-rind leading-relaxed">{description}</p>
    </div>
  )
}

export default DeliveryInfo

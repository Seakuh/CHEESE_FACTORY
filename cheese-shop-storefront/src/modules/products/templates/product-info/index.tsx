import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info" className="bg-cheese-brie rounded-lg p-6 shadow-sm border border-cheese-butter">
      <div className="flex flex-col gap-y-4">
        {product.collection && (
          <div className="inline-flex items-center gap-2">
            <span className="text-xs text-cheese-honey">Collection:</span>
            <LocalizedClientLink
              href={`/collections/${product.collection.handle}`}
              className="inline-block px-3 py-1 bg-cheese-butter rounded-full text-sm font-medium text-cheese-rind hover:bg-cheese-gouda transition-colors duration-200"
            >
              {product.collection.title}
            </LocalizedClientLink>
          </div>
        )}

        <Heading
          level="h2"
          className="text-3xl leading-tight text-cheese-charcoal font-semibold"
          data-testid="product-title"
        >
          {product.title}
        </Heading>

        <div className="flex items-center gap-2 text-sm text-cheese-honey">
          <span className="inline-block w-2 h-2 bg-cheese-gouda rounded-full"></span>
          <span>Artisan Crafted</span>
        </div>

        <Text
          className="text-base text-cheese-rind leading-relaxed whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </Text>

        {/* Decorative element */}
        <div className="mt-4 pt-4 border-t border-cheese-butter">
          <div className="flex items-center gap-3 text-sm text-cheese-honey">
            <div className="flex items-center gap-2">
              <span>🧀</span>
              <span>Premium Quality</span>
            </div>
            <span className="text-cheese-butter">•</span>
            <div className="flex items-center gap-2">
              <span>📦</span>
              <span>Shipped Fresh</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductInfo

// Artisanal Cheese Products Data
export const cheeseProducts = [
  {
    title: "Camembert de Normandie",
    category: "Soft Cheeses",
    description: `From the lush pastures of Normandy, this authentic Camembert is crafted by the Durand family, who have perfected their recipe over four generations.

The cheese is made from raw cow's milk and aged for 21 days in traditional cellars, developing a bloomy white rind and a creamy, buttery interior. As it ripens, the paste becomes silkier, with earthy, mushroom notes that deepen into a rich, almost meaty flavor.

Perfect on crusty bread with a crisp Normandy cider, or baked whole until molten and served with honey and walnuts.`,
    handle: "camembert-normandie",
    weight: 250,
    images: [
      "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=800",
    ],
    options: [
      {
        title: "Size",
        values: ["250g", "500g"],
      },
    ],
    variants: [
      {
        title: "250g",
        sku: "CAM-250",
        options: { Size: "250g" },
        prices: [
          { amount: 12.50, currency_code: "eur" },
          { amount: 14.00, currency_code: "usd" },
        ],
      },
      {
        title: "500g",
        sku: "CAM-500",
        options: { Size: "500g" },
        prices: [
          { amount: 23.00, currency_code: "eur" },
          { amount: 26.00, currency_code: "usd" },
        ],
      },
    ],
  },
  {
    title: "Comté AOP 24 Months",
    category: "Aged Cheeses",
    description: `This extraordinary Comté comes from the Jura mountains, where master affineur Marcel Petite ages each wheel for a minimum of 24 months in centuries-old stone caves.

Made from unpasteurized milk of Montbéliarde cows grazing on alpine flowers, this cheese develops complex flavors of toasted hazelnuts, caramel, and subtle hints of dark chocolate and dried fruit. The texture is firm yet creamy, with delightful crunchy protein crystals that burst on the tongue.

Producer: Fort Saint-Antoine, Jura, France
Aging: 24+ months
Milk: Raw cow's milk

Pairs beautifully with aged red wines, fig jam, or simply enjoyed on its own to appreciate its remarkable depth.`,
    handle: "comte-24-months",
    weight: 300,
    images: [
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800",
    ],
    options: [
      {
        title: "Size",
        values: ["300g", "600g"],
      },
    ],
    variants: [
      {
        title: "300g",
        sku: "COMTE-300",
        options: { Size: "300g" },
        prices: [
          { amount: 18.50, currency_code: "eur" },
          { amount: 21.00, currency_code: "usd" },
        ],
      },
      {
        title: "600g",
        sku: "COMTE-600",
        options: { Size: "600g" },
        prices: [
          { amount: 35.00, currency_code: "eur" },
          { amount: 40.00, currency_code: "usd" },
        ],
      },
    ],
  },
  {
    title: "Parmigiano Reggiano DOP 36 Months",
    category: "Hard Cheeses",
    description: `The undisputed king of Italian cheeses, this Parmigiano Reggiano is aged for 36 months in the climate-controlled rooms of Caseificio Gennari in Reggio Emilia.

Following strict DOP regulations, it's made only from the milk of cows fed on local grasses and hay, with no additives whatsoever. The result is a granular, crumbly texture with an intense umami richness, notes of beef broth, dried fruit, and a long, savory finish that lingers on the palate.

Perfect grated over pasta, shaved onto salads, or broken into chunks and drizzled with aged balsamic vinegar.

Origin: Reggio Emilia, Italy
Aging: 36 months
Milk: Raw cow's milk`,
    handle: "parmigiano-reggiano-36",
    weight: 400,
    images: [
      "https://images.unsplash.com/photo-1589881133595-c7b8d3877013?w=800",
    ],
    options: [
      {
        title: "Size",
        values: ["400g", "800g"],
      },
    ],
    variants: [
      {
        title: "400g",
        sku: "PARM-400",
        options: { Size: "400g" },
        prices: [
          { amount: 22.00, currency_code: "eur" },
          { amount: 25.00, currency_code: "usd" },
        ],
      },
      {
        title: "800g",
        sku: "PARM-800",
        options: { Size: "800g" },
        prices: [
          { amount: 42.00, currency_code: "eur" },
          { amount: 48.00, currency_code: "usd" },
        ],
      },
    ],
  },
  {
    title: "Roquefort Papillon",
    category: "Specialties",
    description: `From the limestone caves of Roquefort-sur-Soulzon, this legendary blue cheese has been crafted since 1906 by Maison Papillon, using traditional methods and Penicillium roqueforti naturally present in the caves.

Made from raw sheep's milk, the cheese is pierced to allow blue-green veins to develop throughout the creamy white paste. The flavor is bold and complex: tangy, salty, and pleasantly sharp, with a moist, crumbly texture that melts on the tongue.

One of the world's oldest protected cheeses (AOC since 1925), Roquefort is sublime crumbled over salads, spread on fresh bread with honey, or paired with sweet Sauternes wine.

Origin: Aveyron, France
Milk: Raw sheep's milk
Cave-aged for 3+ months`,
    handle: "roquefort-papillon",
    weight: 200,
    images: [
      "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=800",
    ],
    options: [
      {
        title: "Size",
        values: ["200g", "400g"],
      },
    ],
    variants: [
      {
        title: "200g",
        sku: "ROQ-200",
        options: { Size: "200g" },
        prices: [
          { amount: 16.00, currency_code: "eur" },
          { amount: 18.50, currency_code: "usd" },
        ],
      },
      {
        title: "400g",
        sku: "ROQ-400",
        options: { Size: "400g" },
        prices: [
          { amount: 30.00, currency_code: "eur" },
          { amount: 34.00, currency_code: "usd" },
        ],
      },
    ],
  },
  {
    title: "Artisan Cheese Selection Box",
    category: "Gift Boxes",
    description: `A carefully curated selection of five artisanal cheeses representing the diversity and excellence of European cheesemaking tradition.

This gift box includes:
• Camembert de Normandie (soft, bloomy rind)
• Comté 18 months (nutty, aged)
• Manchego DOP (firm, sheep's milk)
• Gorgonzola Dolce (creamy blue)
• Aged Gouda (caramel notes, crystalline texture)

Each cheese is hand-selected at peak ripeness and arrives with detailed tasting notes, pairing suggestions, and the stories of the artisans who craft them.

Beautifully packaged in our signature wooden box with wood wool cushioning and temperature-controlled shipping to ensure perfect condition upon arrival.

Perfect as a gift or for your own exploration of artisanal European cheeses.`,
    handle: "artisan-selection-box",
    weight: 1000,
    images: [
      "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=800",
    ],
    options: [
      {
        title: "Selection",
        values: ["Classic", "Premium"],
      },
    ],
    variants: [
      {
        title: "Classic",
        sku: "GIFT-CLASSIC",
        options: { Selection: "Classic" },
        prices: [
          { amount: 65.00, currency_code: "eur" },
          { amount: 75.00, currency_code: "usd" },
        ],
      },
      {
        title: "Premium",
        sku: "GIFT-PREMIUM",
        options: { Selection: "Premium" },
        prices: [
          { amount: 95.00, currency_code: "eur" },
          { amount: 110.00, currency_code: "usd" },
        ],
      },
    ],
  },
];

function buildLandedCostPayload({
  query,
  parties,
  items,
  shippingRate,
  landedCostConfig
}) {
  return {
    query,
    variables: {
      parties, // dynamic
      items: Array.isArray(items) ? items : [items], // always array
      shippingRate, // dynamic
      landedCostConfig // dynamic
    }
  };
}

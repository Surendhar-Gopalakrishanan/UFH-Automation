/**
 * Generate Landed Cost Calculation JSON dynamically
 * @param {Object} params - Configuration parameters
 * @param {string} params.originCountryCode - Country code of origin (e.g., 'GB')
 * @param {string} params.destinationCountryCode - Country code of destination (e.g., 'US')
 * @param {Array} params.items - Array of items with properties:
 *   - hsCode: HS code of the item
 *   - countryOfOrigin: Country of origin for the item
 *   - amount: Item amount/price
 *   - currencyCode: Currency code (e.g., 'USD')
 *   - quantity: Item quantity
 *   - productId: Product identifier
 *   - measurements: Array of measurement objects with type, value, unitOfMeasure
 *   - productComposition: Array of composition objects with material and percentage
 * @param {Object} params.shippingRate - Shipping rate details
 *   - amount: Shipping rate amount
 *   - currencyCode: Currency code
 *   - serviceLevelCode: Service level (e.g., 'UPS-AIR-FREIGHT-CONSOLIDATED')
 * @returns {Object} Complete Landed Cost Calculation JSON
 */
function generateLandedCostJSON({
  originCountryCode = 'GB',
  destinationCountryCode = 'US',
  items = [],
  shippingRate = {}
}) {
  
  // Validate required inputs
  if (!originCountryCode || !destinationCountryCode) {
    throw new Error('Origin and destination country codes are required');
  }
  
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Items array is required and must not be empty');
  }
  
  if (!shippingRate.amount || !shippingRate.currencyCode || !shippingRate.serviceLevelCode) {
    throw new Error('Shipping rate must include amount, currencyCode, and serviceLevelCode');
  }

  // Build parties array
  const parties = [
    {
      type: 'ORIGIN',
      location: {
        countryCode: originCountryCode
      }
    },
    {
      type: 'DESTINATION',
      location: {
        countryCode: destinationCountryCode
      }
    }
  ];

  // Build items array with validation
  const processedItems = items.map(item => {
    return {
      hsCode: item.hsCode || '',
      countryOfOrigin: item.countryOfOrigin || originCountryCode,
      amount: item.amount,
      currencyCode: item.currencyCode || shippingRate.currencyCode,
      quantity: item.quantity,
      productId: item.productId || `product_${Math.random().toString(36).substr(2, 9)}`,
      measurements: Array.isArray(item.measurements) ? item.measurements : [
        {
          type: 'WEIGHT',
          value: item.measurements?.value || 0,
          unitOfMeasure: item.measurements?.unitOfMeasure || 'KILOGRAM'
        }
      ],
      productComposition: Array.isArray(item.productComposition) ? item.productComposition : [
        {
          material: 'unknown',
          percentage: 0
        }
      ]
    };
  });

  // Build the complete query mutation
  const query = `mutation CalculateLandedCost(
    $parties: [PartyCreateWorkflowInput!]!
    $items: [ItemCreateWorkflowInput!]!
    $shippingRate: ShipmentRatingCreateWorkflowInput!
    $landedCostConfig: LandedCostWorkFlowInput!
  ) {
    partyCreateWorkflow(input: $parties) {
      type
      id
      organization
    }
    itemCreateWorkflow(input: $items) {
      id
      amount
      productId
    }
    cartonizeWorkflow {
      id
      type
      items {
        item {
          id
        }
      }
    }
    shipmentRatingCreateWorkflow(input: $shippingRate) {
      id
      amount
    }
    landedCostCalculateWorkflow(input: $landedCostConfig) {
      id
      amountSubtotals {
        items
        duties
        taxes
        fees
        shipping
      }
      duties {
        type
        item {
          productId
          name
          sku
        }
        amount
        currency
        note
        formula
        description
      }
      taxes {
        type
        item {
          productId
          name
          sku
        }
        amount
        currency
        note
        formula
        description
      }
      fees {
        type
        item {
          productId
          name
          sku
        }
        amount
        currency
        note
        formula
        description
      }
    }
  }`;

  // Construct the final JSON object
  const landedCostJSON = {
    query: query.replace(/\s+/g, ' ').trim(),
    variables: {
      parties: parties,
      items: processedItems,
      shippingRate: {
        amount: shippingRate.amount,
        currencyCode: shippingRate.currencyCode,
        serviceLevelCode: shippingRate.serviceLevelCode
      },
      landedCostConfig: shippingRate.landedCostConfig || {}
    }
  };

  return landedCostJSON;
}

/**
 * Helper function to generate multiple items quickly
 * @param {number} count - Number of items to generate
 * @param {Object} baseItem - Base item template
 * @returns {Array} Array of items
 */
function generateItemsArray(count, baseItem = {}) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push({
      hsCode: baseItem.hsCode || '9503.00.0073',
      countryOfOrigin: baseItem.countryOfOrigin || 'US',
      amount: baseItem.amount || 3181,
      currencyCode: baseItem.currencyCode || 'USD',
      quantity: baseItem.quantity || 22,
      productId: baseItem.productId || `product_${i + 1}`,
      measurements: baseItem.measurements || [
        {
          type: 'WEIGHT',
          value: 22,
          unitOfMeasure: 'KILOGRAM'
        }
      ],
      productComposition: baseItem.productComposition || [
        {
          material: 'plastic',
          percentage: 0
        }
      ]
    });
  }
  return items;
}

module.exports = {
  generateLandedCostJSON,
  generateItemsArray
};

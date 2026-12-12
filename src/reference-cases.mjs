export const referenceCases = [
  {
    "slug": "linear-feet-calculator",
    "id": "room-perimeter",
    "title": "Room perimeter deduction",
    "input": "16 × 12 ft; doorway 3 ft; allowance 10%",
    "patch": {
      "mode": "room",
      "length": "16'",
      "width": "12'",
      "opening": "3'",
      "waste": 10
    },
    "expected": {
      "Net length": 53,
      "With allowance": 58.3
    },
    "kind": "room"
  },
  {
    "slug": "home-addition-cost-calculator",
    "id": "budget-range",
    "title": "Addition budget scenarios",
    "input": "120 ft²; $100 / $150 / $200 per ft²; contingency 10%",
    "patch": {
      "l": 12,
      "w": 10,
      "floors": 1,
      "low": 100,
      "mid": 150,
      "high": 200,
      "extra": 0,
      "tax": 0,
      "cont": 10
    },
    "expected": {
      "Low estimate": 13200,
      "Mid estimate": 19800,
      "High estimate": 26400
    },
    "kind": "bars"
  },
  {
    "slug": "soffit-fascia-calculator",
    "id": "mixed-product-cuts",
    "title": "Separate soffit products",
    "input": "20 ft × 2 ft and 12 ft × 3 ft; separate 12 ft stock SKUs",
    "patch": {
      "edgeMode": "multi",
      "edgeSpecs": "A|20|2|12|12|1|12;B|12|3|12|12|1|15",
      "kerf": 0.125
    },
    "expected": {
      "Panel cut pieces": 32,
      "Stock panels": 8,
      "Panel cost": 108
    },
    "kind": "cuts"
  },
  {
    "slug": "siding-calculator",
    "id": "wall-coverage",
    "title": "Siding with gable and openings",
    "input": "10 × 8 ft wall; 10 ft² gable; 20 ft² openings; 20 ft²/package",
    "patch": {
      "l": 10,
      "w": 8,
      "gable": 10,
      "open": 20,
      "cover": 20,
      "waste": 0,
      "price": 10
    },
    "expected": {
      "Net area": 70,
      "Purchase units": 4,
      "Material cost": 40
    },
    "kind": "wall"
  },
  {
    "slug": "lap-siding-calculator",
    "id": "door-courses",
    "title": "Siding courses around door",
    "input": "10 × 8 ft wall; 4 × 6 ft door; 12 in exposure",
    "patch": {
      "l": 10,
      "w": 8,
      "exposure": 12,
      "stock": 12,
      "kerf": 0,
      "openings": "3|0|4|6"
    },
    "expected": {
      "Net wall area": 56,
      "Reserved board length": 56,
      "Cut pieces": 14
    },
    "kind": "siding"
  },
  {
    "slug": "blown-in-insulation-calculator",
    "id": "dual-constraint",
    "title": "Two bag-count constraints",
    "input": "900 ft²; 45 ft²/bag; minimum 23 bags/1,000 ft²",
    "patch": {
      "area": 900,
      "cover": 45,
      "minimum": 23,
      "waste": 0
    },
    "expected": {
      "Coverage constraint": 20,
      "Minimum-bag constraint": 21,
      "Required bags": 21
    },
    "kind": "bars"
  },
  {
    "slug": "insulation-calculator",
    "id": "package-rounding",
    "title": "Insulation package rounding",
    "input": "200 ft²; 40 ft²/package; allowance 10%",
    "patch": {
      "l": 20,
      "w": 10,
      "open": 0,
      "cover": 40,
      "waste": 10,
      "price": 25
    },
    "expected": {
      "Net area": 200,
      "Required coverage": 220,
      "Purchase units": 6
    },
    "kind": "coverage"
  },
  {
    "slug": "carpet-installation-cost-calculator",
    "id": "roll-direction",
    "title": "Carpet roll direction",
    "input": "14 × 10 ft; 12 ft roll; no allowance; automatic direction",
    "patch": {
      "l": 14,
      "w": 10,
      "roll": 12,
      "waste": 0,
      "direction": "auto",
      "repeat": 0
    },
    "expected": {
      "Floor area": 140,
      "Purchase carpet": 168,
      "Straight strips": 1
    },
    "kind": "grid"
  },
  {
    "slug": "exterior-paint-calculator",
    "id": "container-rounding",
    "title": "Finish and primer container rounding",
    "input": "200 ft²; 2 finish coats; 100 ft²/gal; 5 gal container",
    "patch": {
      "l": 20,
      "w": 10,
      "open": 0,
      "coats": 2,
      "coverage": 100,
      "finishPack": 5,
      "finishPrice": 100,
      "primer": 1,
      "pc": 150,
      "primerPack": 1,
      "primerPrice": 20,
      "waste": 0
    },
    "expected": {
      "Finish theoretical volume": 4,
      "Finish paint": 5,
      "Primer": 2,
      "Material cost": 140
    },
    "kind": "values"
  },
  {
    "slug": "interior-painting-cost-calculator",
    "id": "ceiling-area",
    "title": "Walls and ceiling",
    "input": "10 × 10 ft; height 8 ft; openings 20 ft²; ceiling included",
    "patch": {
      "l": 10,
      "w": 10,
      "height": 8,
      "open": 20,
      "ceiling": "yes",
      "coats": 1,
      "coverage": 100,
      "price": 20,
      "labor": 2,
      "primer": 0,
      "waste": 0
    },
    "expected": {
      "Wall area": 300,
      "Ceiling area": 100,
      "Paint purchase": 4,
      "Total": 880
    },
    "kind": "values"
  },
  {
    "slug": "laminate-flooring-calculator",
    "id": "half-plank",
    "title": "Half-plank starts",
    "input": "8 × 1 ft; 48 × 6 in planks; 2/pack; zero gap and allowance",
    "patch": {
      "floorMode": "plank",
      "l": 8,
      "w": 1,
      "open": 0,
      "plankL": 48,
      "plankW": 6,
      "packCount": 2,
      "gap": 0,
      "waste": 0,
      "pattern": "half",
      "price": 20
    },
    "expected": {
      "Full planks": 3,
      "Cut positions": 2,
      "Purchase units": 3
    },
    "kind": "grid"
  },
  {
    "slug": "drop-ceiling-calculator",
    "id": "balanced-borders",
    "title": "Equal ceiling borders",
    "input": "9 × 5 ft; 4 × 2 ft tiles; balanced; no allowance",
    "patch": {
      "l": 9,
      "w": 5,
      "tl": 4,
      "tw": 2,
      "borderMode": "centered",
      "waste": 0
    },
    "expected": {
      "Grid cells": 9,
      "Length-side border width": 2.5,
      "Width-side border width": 1.5
    },
    "kind": "grid"
  },
  {
    "slug": "recessed-lighting-calculator",
    "id": "fixture-centers",
    "title": "Even fixture centers",
    "input": "16 × 12 ft; 4 × 3 fixture arrangement",
    "patch": {
      "l": 16,
      "w": 12,
      "x": 4,
      "y": 3
    },
    "expected": {
      "Fixture count": 12,
      "Length spacing": 4,
      "Width wall offset": 2
    },
    "kind": "lights"
  },
  {
    "slug": "paver-calculator",
    "id": "rotated-pavers",
    "title": "Rotated paving layout",
    "input": "30 × 12 in patio; 12 × 6 in pavers; rotation; no joints or allowance",
    "patch": {
      "l": 2.5,
      "w": 1,
      "pl": 12,
      "pw": 6,
      "direction": "rotated",
      "joint": 0,
      "pattern": "straight",
      "waste": 0
    },
    "expected": {
      "Purchase pavers": 5,
      "Full cells": 5,
      "Edge-cut cells": 0
    },
    "kind": "grid"
  },
  {
    "slug": "sod-calculator",
    "id": "lawn-packages",
    "title": "Sod coverage and allowance",
    "input": "100 ft²; 20 ft²/package; allowance 10%",
    "patch": {
      "l": 10,
      "w": 10,
      "open": 0,
      "cover": 20,
      "waste": 10
    },
    "expected": {
      "Net area": 100,
      "Required coverage": 110,
      "Purchase units": 6
    },
    "kind": "coverage"
  },
  {
    "slug": "grout-calculator",
    "id": "joint-volume",
    "title": "Grout joint volume",
    "input": "1 ft²; 3 × 3 in tiles; 1 in joint; depth 1 in",
    "patch": {
      "area": 1,
      "l": 3,
      "w": 3,
      "joint": 1,
      "depth": 1,
      "waste": 0,
      "yield": 21
    },
    "expected": {
      "Joint volume": 63,
      "Purchase packages": 3
    },
    "kind": "joint"
  },
  {
    "slug": "metal-roofing-calculator",
    "id": "panel-length",
    "title": "Full-length metal roof panels",
    "input": "24 ft eave; 14 ft slope; 36 in effective panel width",
    "patch": {
      "l": 24,
      "w": 14,
      "coverage": 36,
      "price": 80
    },
    "expected": {
      "Slope area": 336,
      "Panels": 8,
      "Panel cost": 640
    },
    "kind": "metal"
  },
  {
    "slug": "roofing-calculator",
    "id": "projected-planes",
    "title": "Projected roof plane conversion",
    "input": "100 ft² flat + 100 ft² at 9:12; 25 ft²/package",
    "patch": {
      "regionMode": "multi",
      "mode": "plan",
      "regions": "100|0;100|9",
      "waste": 0,
      "cover": 25
    },
    "expected": {
      "Net area": 225,
      "Purchase units": 9
    },
    "kind": "roof"
  },
  {
    "slug": "fence-cost-calculator",
    "id": "independent-runs",
    "title": "Independent fence runs",
    "input": "9 ft + 7 ft runs; 8 ft max span; no gates",
    "patch": {
      "regionMode": "multi",
      "regions": "9;7",
      "span": 8,
      "gates": 0,
      "gatePosts": 0
    },
    "expected": {
      "Sections": 3,
      "Posts": 5,
      "Fence length": 16
    },
    "kind": "fence"
  },
  {
    "slug": "gutter-installation-cost-calculator",
    "id": "installed-cost",
    "title": "Gutter and downspout charges",
    "input": "100 ft gutter; 30 ft downspout; $10/ft and $8/ft; removal $2/ft",
    "patch": {
      "l": 100,
      "d": 30,
      "rate": 10,
      "dr": 8,
      "remove": 2,
      "extra": 0,
      "outlets": 0
    },
    "expected": {
      "Gutters": 1000,
      "Downspouts": 240,
      "Removal": 200,
      "Total": 1440
    },
    "kind": "bars"
  },
  {
    "slug": "square-footage-calculator",
    "id": "deducted-area",
    "title": "Gross and net floor area",
    "input": "16 × 12 ft; 12 ft² excluded",
    "patch": {
      "l": 16,
      "w": 12,
      "open": 12
    },
    "expected": {
      "Gross area": 192,
      "Net area": 180,
      "Square yards": 20
    },
    "kind": "area"
  },
  {
    "slug": "trim-calculator",
    "id": "lower-bound",
    "title": "Trim measurement lower bound",
    "input": "16 × 12 ft; doorway 3 ft; allowance 10%; 8 ft stock",
    "patch": {
      "trimMode": "measure",
      "l": 16,
      "w": 12,
      "open": 3,
      "waste": 10,
      "stock": 8
    },
    "expected": {
      "Net trim": 53,
      "Allowance included": 58.3,
      "Stock quantity lower bound": 8
    },
    "kind": "room"
  },
  {
    "slug": "gravel-calculator",
    "id": "loose-volume",
    "title": "Gravel compaction and weight",
    "input": "9 × 12 ft at 6 in; loose ratio 1.25; density 1.4 short ton/yd³",
    "patch": {
      "l": 9,
      "w": 12,
      "open": 0,
      "depth": 6,
      "factor": 1.25,
      "density": 1.4,
      "orderMode": "weight",
      "orderStep": 0
    },
    "expected": {
      "Compacted volume": 2,
      "Loose volume": 2.5,
      "Estimated weight": 3.5
    },
    "kind": "volume"
  },
  {
    "slug": "mulch-calculator",
    "id": "bagged-volume",
    "title": "Mulch bag volume",
    "input": "9 × 12 ft at 6 in; 2 ft³/bag; no allowance",
    "patch": {
      "l": 9,
      "w": 12,
      "open": 0,
      "depth": 6,
      "bag": 2,
      "waste": 0,
      "orderMode": "bags",
      "bagPrice": 5
    },
    "expected": {
      "Mulch volume": 54,
      "Bags": 27,
      "Selected material cost": 135
    },
    "kind": "volume"
  },
  {
    "slug": "cubic-yards-calculator",
    "id": "unit-conversion",
    "title": "Cubic feet to cubic yards",
    "input": "12 × 9 ft; 3 in depth",
    "patch": {
      "l": 12,
      "w": 9,
      "depth": 3
    },
    "expected": {
      "Cubic feet": 27,
      "Cubic yards": 1
    },
    "kind": "volume"
  },
  {
    "slug": "concrete-slab-calculator",
    "id": "two-depths",
    "title": "Two measured slab depths",
    "input": "10 × 6 ft at 4 in + 5 × 4 ft at 6 in; 0.6 ft³/bag",
    "patch": {
      "regionMode": "multi",
      "regions": "10|6|0|4;5|4|0|6",
      "waste": 0,
      "yield": 0.6,
      "orderMode": "bags",
      "bagPrice": 6
    },
    "expected": {
      "Adjusted volume": 30,
      "Bags": 50,
      "Selected material cost": 300
    },
    "kind": "values"
  },
  {
    "slug": "polymeric-sand-calculator",
    "id": "label-coverage",
    "title": "Joint sand label coverage",
    "input": "110 ft²; 50 ft²/package; no allowance",
    "patch": {
      "l": 11,
      "w": 10,
      "open": 0,
      "cover": 50,
      "waste": 0
    },
    "expected": {
      "Net area": 110,
      "Purchase units": 3
    },
    "kind": "coverage"
  },
  {
    "slug": "gable-area-calculator",
    "id": "triangle-deduction",
    "title": "Gable triangle deduction",
    "input": "20 ft base; 6 ft rise; 10 ft² opening",
    "patch": {
      "l": 20,
      "height": 6,
      "open": 10
    },
    "expected": {
      "Gross triangle": 60,
      "Net area": 50
    },
    "kind": "gable"
  },
  {
    "slug": "garage-conversion-cost-calculator",
    "id": "scenario-budget",
    "title": "Garage conversion scenarios",
    "input": "200 ft²; $80 / $100 / $120 per ft²; no extras or contingency",
    "patch": {
      "l": 20,
      "w": 10,
      "open": 0,
      "low": 80,
      "mid": 100,
      "high": 120,
      "extra": 0,
      "tax": 0,
      "cont": 0
    },
    "expected": {
      "Low estimate": 16000,
      "Mid estimate": 20000,
      "High estimate": 24000
    },
    "kind": "bars"
  },
  {
    "slug": "deck-cost-calculator",
    "id": "contingency-budget",
    "title": "Deck allowance and budget",
    "input": "110 ft²; $10 / $20 / $30 per ft²; $100 extras; contingency 10%",
    "patch": {
      "regionMode": "multi",
      "regions": "10|10|10;5|4|0",
      "low": 10,
      "mid": 20,
      "high": 30,
      "extra": 100,
      "tax": 0,
      "cont": 10
    },
    "expected": {
      "Low estimate": 1320,
      "Mid estimate": 2530,
      "High estimate": 3740
    },
    "kind": "bars"
  },
  {
    "slug": "stucco-calculator",
    "id": "coat-yield",
    "title": "Two stucco thicknesses",
    "input": "144 ft² at 0.5 in + 72 ft² at 1 in; 1 ft³/bag",
    "patch": {
      "regionMode": "multi",
      "regions": "12|12|0|0.5;12|6|0|1",
      "waste": 0,
      "yield": 1,
      "price": 10
    },
    "expected": {
      "Net area": 216,
      "Mixed material volume": 12,
      "Bags": 12
    },
    "kind": "values"
  },
  {
    "slug": "hardwood-flooring-calculator",
    "id": "straight-planks",
    "title": "Fixed-length hardwood layout",
    "input": "8 × 1 ft; 48 × 6 in planks; straight; 2/pack",
    "patch": {
      "floorMode": "plank",
      "l": 8,
      "w": 1,
      "open": 0,
      "plankL": 48,
      "plankW": 6,
      "packCount": 2,
      "gap": 0,
      "waste": 0,
      "pattern": "straight",
      "price": 20
    },
    "expected": {
      "Full planks": 4,
      "Purchase units": 2
    },
    "kind": "grid"
  },
  {
    "slug": "countertop-calculator",
    "id": "gross-billing",
    "title": "Gross countertop billing",
    "input": "30 ft² gross; 3 ft² cutouts; $50/ft²; gross billing",
    "patch": {
      "regionMode": "multi",
      "regions": "10|2|2;5|2|1",
      "bill": "gross",
      "material": 50,
      "labor": 10,
      "edgeLength": 10,
      "edgeRate": 5,
      "extra": 20
    },
    "expected": {
      "Gross area": 30,
      "Net area": 27,
      "Estimated total": 1840
    },
    "kind": "values"
  },
  {
    "slug": "linear-feet-calculator",
    "id": "existing-stock",
    "title": "Existing and purchased stock",
    "input": "60, 60, 34, 34 in cuts; 96 in existing and purchase stock; kerf 0.125 in",
    "patch": {
      "mode": "cut",
      "runs": "60 in,60 in,34 in,34 in",
      "stockOptions": "96 in|0|1|existing;96 in|10|*|buy;120 in|13|*|buy",
      "kerf": 0.125,
      "objective": "cost"
    },
    "expected": {
      "Stock pieces used": 2,
      "New stock pieces": 1,
      "New purchase cost": 10
    },
    "kind": "cuts"
  },
  {
    "slug": "trim-calculator",
    "id": "explicit-cuts",
    "title": "Feasible trim stock order",
    "input": "Four 60 in cuts; 96 in stock; kerf 0.125 in",
    "patch": {
      "trimMode": "cuts",
      "trimCuts": "60 in,60 in,60 in,60 in",
      "stock": 8,
      "kerf": 0.125,
      "price": 10
    },
    "expected": {
      "New stock pieces": 4,
      "New purchase cost": 40
    },
    "kind": "cuts"
  },
  {
    "slug": "paver-calculator",
    "id": "running-bond",
    "title": "Staggered paver boundary cuts",
    "input": "24 × 12 in; 12 × 6 in pavers; half-pitch; no allowance",
    "patch": {
      "l": 2,
      "w": 1,
      "pl": 12,
      "pw": 6,
      "joint": 0,
      "pattern": "running",
      "waste": 0,
      "price": 2.5
    },
    "expected": {
      "Full cells": 3,
      "Edge-cut cells": 2,
      "Purchase pavers": 5
    },
    "kind": "grid"
  },
  {
    "slug": "drop-ceiling-calculator",
    "id": "edge-start",
    "title": "Edge-start ceiling cuts",
    "input": "9 × 5 ft; 4 × 2 ft tiles; edge start; no allowance",
    "patch": {
      "l": 9,
      "w": 5,
      "tl": 4,
      "tw": 2,
      "borderMode": "edge",
      "waste": 0
    },
    "expected": {
      "Grid cells": 9,
      "Full tiles": 4,
      "Edge-cut tiles": 5
    },
    "kind": "grid"
  },
  {
    "slug": "carpet-installation-cost-calculator",
    "id": "straight-repeat",
    "title": "Straight carpet pattern repeat",
    "input": "10 × 9 ft; 12 ft roll; 36 in repeat; zero allowance",
    "patch": {
      "l": 10,
      "w": 9,
      "roll": 12,
      "waste": 0,
      "repeat": 36,
      "direction": "normal",
      "material": 3,
      "pad": 1,
      "labor": 2,
      "remove": 0.5
    },
    "expected": {
      "Cut length per strip": 12,
      "Purchase carpet": 144,
      "Estimated cost": 747
    },
    "kind": "grid"
  },
  {
    "slug": "roofing-calculator",
    "id": "measured-slope",
    "title": "Measured roof area without pitch factor",
    "input": "Two measured slopes of 100 ft²; 25 ft²/package",
    "patch": {
      "mode": "slope",
      "regionMode": "multi",
      "regions": "100|0;100|9",
      "waste": 0,
      "cover": 25
    },
    "expected": {
      "Net area": 200,
      "Purchase units": 8
    },
    "kind": "values"
  },
  {
    "slug": "blown-in-insulation-calculator",
    "id": "coverage-binds",
    "title": "Coverage constraint controls purchase",
    "input": "900 ft²; 30 ft²/bag; minimum 20 bags/1,000 ft²",
    "patch": {
      "area": 900,
      "cover": 30,
      "minimum": 20,
      "waste": 0
    },
    "expected": {
      "Coverage constraint": 30,
      "Minimum-bag constraint": 18,
      "Required bags": 30
    },
    "kind": "bars"
  },
  {
    "slug": "concrete-slab-calculator",
    "id": "ready-mix",
    "title": "Ready-mix minimum order",
    "input": "30 ft³ net; 2 yd³ minimum; $150/yd³",
    "patch": {
      "regionMode": "multi",
      "regions": "10|6|0|4;5|4|0|6",
      "waste": 0,
      "step": 0.5,
      "minimumOrder": 2,
      "orderMode": "ready",
      "readyPrice": 150
    },
    "expected": {
      "Adjusted volume": 30,
      "Ready-mix order": 2,
      "Selected material cost": 300
    },
    "kind": "values"
  },
  {
    "slug": "mulch-calculator",
    "id": "bulk-order",
    "title": "Bulk mulch order",
    "input": "54 ft³; 0.5 yd³ increment; $40/yd³",
    "patch": {
      "l": 9,
      "w": 12,
      "open": 0,
      "depth": 6,
      "waste": 0,
      "orderMode": "bulk",
      "bulkStep": 0.5,
      "bulkPrice": 40
    },
    "expected": {
      "Mulch volume": 54,
      "Bulk order": 2,
      "Selected material cost": 80
    },
    "kind": "volume"
  },
  {
    "slug": "lap-siding-calculator",
    "id": "partial-opening",
    "title": "Partial opening retains course stock",
    "input": "10 × 2 ft; window 4 × 1 ft at 0.5 ft above base; 12 in exposure",
    "patch": {
      "l": 10,
      "w": 2,
      "exposure": 12,
      "stock": 12,
      "kerf": 0,
      "openings": "2|0.5|4|1"
    },
    "expected": {
      "Opening union area": 4,
      "Reserved board length": 20,
      "Courses requiring opening notches": 2
    },
    "kind": "siding"
  },
  {
    "slug": "fence-cost-calculator",
    "id": "gate-extras",
    "title": "Separate gate and gate posts",
    "input": "9 ft + 7 ft runs; 1 gate; 2 extra posts; materials and labor",
    "patch": {
      "regionMode": "multi",
      "regions": "9;7",
      "span": 8,
      "gates": 1,
      "gatePosts": 2,
      "panel": 80,
      "post": 25,
      "gatePrice": 100,
      "labor": 10,
      "remove": 0
    },
    "expected": {
      "Sections": 3,
      "Posts": 7,
      "Material cost": 515,
      "Estimated cost": 675
    },
    "kind": "fence"
  },
  {
    "slug": "countertop-calculator",
    "id": "net-billing",
    "title": "Net countertop billing",
    "input": "30 ft² gross; 3 ft² cutouts; $50/ft²; net billing",
    "patch": {
      "regionMode": "multi",
      "regions": "10|2|2;5|2|1",
      "bill": "net",
      "material": 50,
      "labor": 10,
      "edgeLength": 10,
      "edgeRate": 5,
      "extra": 20
    },
    "expected": {
      "Material billable area": 27,
      "Material charge": 1350,
      "Estimated total": 1690
    },
    "kind": "values"
  },
  {
    "slug": "exterior-paint-calculator",
    "id": "skip-primer",
    "title": "Finish-only paint order",
    "input": "200 ft²; 2 coats; 100 ft²/gal; 1 gal containers; no primer",
    "patch": {
      "l": 20,
      "w": 10,
      "open": 0,
      "coats": 2,
      "coverage": 100,
      "finishPack": 1,
      "finishPrice": 35,
      "primer": 0,
      "waste": 0
    },
    "expected": {
      "Finish paint": 4,
      "Primer": 0,
      "Material cost": 140
    },
    "kind": "values"
  },
  {
    "slug": "metal-roofing-calculator",
    "id": "different-lengths",
    "title": "Different panel length orders",
    "input": "Two 4 × 10 ft planes and one 4 × 12 ft; 36 in cover",
    "patch": {
      "regionMode": "multi",
      "regions": "4|10|60;4|10|60;4|12|80",
      "coverage": 36
    },
    "expected": {
      "Panels": 6,
      "Distinct length/price groups": 2,
      "Panel cost": 400
    },
    "kind": "values"
  }
];

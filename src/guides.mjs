export const guides = {
  "linear-feet-calculator": [
    "Length is not area",
    "Measure each run along its length. For a rectangular room, use the perimeter mode and subtract the total doorway width. In area conversion, use the actual effective coverage width, not the nominal board width.",
    "For 16 × 12 ft with a 3 ft doorway, the net perimeter is 53 linear feet. At 10% allowance it is 58.3 ft.",
    "Does dividing by stock length give a reliable order?",
    "No. Individual cuts must fit stock lengths with kerf. Use cut mode for a feasible allocation; the area and perimeter modes do not allocate stock.",
    "room"
  ],
  "home-addition-cost-calculator": [
    "Choose a consistent cost scope",
    "Enter the length, width and floor count of new floor area. Compare editable low, middle and high rates, or switch to itemized costs. Addition type is a planning label; it does not load local rates.",
    "A 12 × 10 ft room at $175/ft² gives $21,000 before the default 12% contingency, or $23,520 with that allowance.",
    "Are these contractor quotes?",
    "No. Rates are examples. Do not add design, permits, tax or other expenses twice if an installed rate already includes them. Itemized mode and rate mode are alternatives.",
    "addition"
  ],
  "soffit-fascia-calculator": [
    "Measure the eave and the panel cut depth",
    "Measure each non-overlapping edge and its actual cut depth from wall to fascia. Enter effective panel width and stock length, not nominal coverage. Use distinct SKUs for incompatible materials.",
    "A 20 ft edge with 2 ft cut depth and a 12 ft edge with 3 ft depth cover 76 ft². At 12 in effective width they require 32 panel cuts.",
    "Does the channel length include corners and ventilation?",
    "No. The channel result multiplies each measured edge by the entered run count. Corners, specific accessories, ventilation and fastening requirements need separate verification.",
    "eave"
  ],
  "siding-calculator": [
    "Use net wall coverage",
    "Measure wall width and height, add any separate gable area and subtract opening area without overlap. Use multi-wall mode for independent surfaces with the same product.",
    "A 20 × 8 ft wall with a 20 ft² opening has 140 ft² net. With 10% allowance and 20 ft² per package, reserve 8 packages.",
    "Why is coverage different from a board layout?",
    "Effective package coverage estimates quantity, not course seams or individual cuts. Use the lap siding calculator for course-based allocation.",
    "wall"
  ],
  "lap-siding-calculator": [
    "Plan courses around openings",
    "Enter exposed course height, stock length and measured rectangular openings from the lower-left wall corner. Overlapping openings are merged. Only a fully covered course band is removed from material demand.",
    "A 10 × 8 ft wall with a 4 × 6 ft door has 56 ft² net area. With 12 in exposure, the door affects six courses.",
    "Can a partially covered course be removed entirely?",
    "No. The tool reserves board length for partially covered rows that may require notching. Fastening and staggered seam requirements are not certified.",
    "courses"
  ],
  "blown-in-insulation-calculator": [
    "Read both quantities on the same label row",
    "Enter maximum coverage per bag, minimum bags per 1,000 ft², thickness and the R value from one manufacturer label row. Combine only regions using that same product and label row.",
    "For 900 ft², 45 ft²/bag and 23 bags/1,000 ft², the constraints require 20 and 21 bags respectively. The result is 21 bags.",
    "Does the calculator choose the required R value?",
    "No. It reports the entered target and checks both quantity constraints; it does not assess climate zone, existing insulation or building-code compliance.",
    "bags"
  ],
  "insulation-calculator": [
    "Measure actual package coverage",
    "Use measured area minus non-overlapping deductions. Enter the labeled coverage of the selected batt, roll or board product and apply allowance once before rounding.",
    "For 200 ft² and 40 ft²/package, a 10% allowance gives 220 ft² and 6 packages.",
    "Can I use the same formula for loose fill?",
    "Use the blown-in tool instead when the manufacturer specifies maximum coverage and minimum bag counts. This tool does not calculate thermal performance.",
    "packs"
  ],
  "carpet-installation-cost-calculator": [
    "Measure roll width and compare directions",
    "Enter room dimensions and usable roll width. Compare the two parallel strip directions only if the product permits them. A straight repeat rounds each cut length upward.",
    "A 14 × 10 ft room with a 12 ft roll requires 168 ft² in one direction and 240 ft² in the other, before allowances.",
    "Does auto mode optimize all seams and patterns?",
    "No. Rectangular auto mode compares two parallel strip directions, not all seam and pattern options. Separate stair modes estimate identical straight closed-riser steps or multiple straight flights and independently measured rectangular landings. Winders, drop-match patterns and installer-specific seams remain outside the model.",
    "carpet"
  ],
  "exterior-paint-calculator": [
    "Keep primer and finish separate",
    "Measure the actual surfaces, subtract openings, and enter coverage per gallon and coats separately for primer and finish. Use the container sizes and prices of the selected products.",
    "200 ft² at two coats and 100 ft²/gal needs 4 theoretical gallons of finish. A 5-gallon container rounds the purchase to 5 gallons.",
    "Why can purchase volume exceed theoretical volume?",
    "Containers are bought whole. Surface texture, porosity and application method affect actual coverage; use the product label and a suitable allowance.",
    "paint"
  ],
  "interior-painting-cost-calculator": [
    "Estimate painted wall area and labor",
    "Measure room perimeter and wall height, subtract non-overlapping openings and optionally add the ceiling if it uses the same products. Enter labor per net painted square foot.",
    "A 10 × 10 ft room, 8 ft high with 20 ft² of openings, has 300 ft² of walls. Including its ceiling gives 400 ft².",
    "Does doubling coats double labor automatically?",
    "No. Enter a labor rate that matches your intended scope. Material coats affect volume; the labor formula uses net painted area.",
    "interior"
  ],
  "laminate-flooring-calculator": [
    "Choose coverage or fixed-size plank planning",
    "Use labeled coverage for a fast box estimate. For rectangular plank layout, enter length, width, perimeter gap and actual planks per package. Compare direction and half-plank starts.",
    "An 8 × 1 ft rectangle with 48 × 6 in planks has five positions in alternating half-plank mode without a gap: three full and two cut positions.",
    "Can I reuse the two half cuts?",
    "The default reserves one whole plank per position. Optional end pairing combines compatible opposite factory ends of full-width rows when both pieces and two saw kerfs fit one stock board. It does not reuse interior or ripped pieces or certify manufacturer joint staggering.",
    "plank"
  ],
  "drop-ceiling-calculator": [
    "Compare edge-start and balanced borders",
    "Measure the room and actual tile dimensions. Balanced borders place matching cuts on opposite sides when the dimensions are not exact multiples.",
    "A 9 × 5 ft room with 4 × 2 ft tiles has nine positions; balanced borders are 2.5 ft and 1.5 ft along the two axes.",
    "Does this calculate the complete suspension system?",
    "Not for every ceiling. Tile mode estimates panel positions and perimeter trim; optional system mode estimates selected main beams, cross tees, wall molding and hanger hardware for supported exact-bay layouts or 4×2 ft rectangular layouts with cut borders. Suspension design and load requirements remain outside the model.",
    "ceiling"
  ],
  "recessed-lighting-calculator": [
    "Plan equally spaced fixture centers",
    "Enter the room dimensions and the number of fixtures along each axis. The layout divides each axis into equal cells and centers each fixture in its cell.",
    "A 16 × 12 ft room with a 4 × 3 arrangement contains 12 fixtures, spaced 4 ft apart with 2 ft wall offsets.",
    "Does even spacing guarantee adequate lighting?",
    "No. Illuminance, beam angle, mounting conditions, electrical circuits and clearances require product data and professional verification.",
    "lights"
  ],
  "paver-calculator": [
    "Count material positions, not just area",
    "Enter the patio rectangle, paver face dimensions and internal joint width. Compare straight, half-pitch running bond and compatible basket weave, with optional rotation.",
    "A 30 × 12 in rectangle with 12 × 6 in pavers, zero joints and no allowance, uses six conservative positions in one direction and five when rotated.",
    "Are offcuts reused?",
    "The default reserves one paver per clipped position. Optional pairing combines two compatible straight edge cuts if both pieces plus two saw kerfs fit the same stock. Corner pieces and irregular shapes remain separate. Base volume uses measured area and entered depth, not a drainage design.",
    "paver"
  ],
  "sod-calculator": [
    "Order from labeled grass coverage",
    "Measure independent lawn regions and subtract areas that will not receive sod. Use actual coverage per roll or pallet and add an allowance before rounding.",
    "A 100 ft² net lawn with 10% allowance and 20 ft² per package needs 6 packages.",
    "Does this estimate installation suitability?",
    "No. Soil preparation, slope, irrigation, grass species and usable roll dimensions need separate decisions.",
    "sod"
  ],
  "grout-calculator": [
    "Measure tile and joint geometry",
    "Enter tile face dimensions, joint width and depth in inches, and tiled area in square feet. Different tile profiles may be entered as separate regions using the same grout.",
    "For 1 ft² of 3 × 3 in tiles with 1 in joints and 1 in depth, the repeating-cell model estimates 63 in³ of joint volume.",
    "Is this exact for every tile profile?",
    "No. Chamfers, irregular edges and actual joint depth may change consumption. Use labeled mixed yield and confirm manufacturer coverage.",
    "grout"
  ],
  "metal-roofing-calculator": [
    "Measure the slope and effective panel width",
    "Use the actual sloped length, not horizontal run, and the effective cover width after laps. Round panel count per rectangular plane. For measured triangular and trapezoidal planes, select shaped mode to calculate maximum strip lengths and group orders by length. Distinct lengths and prices stay separate.",
    "A 24 ft eave at 36 in effective panel width needs eight full-length panels for that slope.",
    "Can panels be joined end to end?",
    "The panel model assumes full-length panels. Optional accessory mode estimates separately measured ridge and flashing quantities from entered coverage; end laps, opening cuts and structural suitability are not designed.",
    "metal"
  ],
  "roofing-calculator": [
    "Distinguish projected and measured slope area",
    "Choose measured slope area if your measurements already follow the roof surface. Otherwise enter horizontal projected area and rise per 12 in run for each plane.",
    "Two 100 ft² projected planes, one flat and one at 9:12, give 225 ft² of slope area. At 25 ft² per package, that is nine packages before allowance.",
    "Should measured slope area be multiplied again?",
    "No. The pitch factor is used only on projected areas. Shingle packaging, waste and roof accessories must reflect the actual product.",
    "roof"
  ],
  "fence-cost-calculator": [
    "Count independent runs and gate extras",
    "Enter straight runs excluding gate openings. Divide each run by the maximum planned section length and round separately. Add gate units and any extra posts explicitly.",
    "Independent runs of 9 and 7 ft at an 8 ft section length require three sections and five ordinary posts before extra gate posts.",
    "Are shared corner posts deducted automatically?",
    "No. The model treats runs as independent and does not deduplicate shared posts or verify structural spacing and installation requirements.",
    "fence"
  ],
  "gutter-installation-cost-calculator": [
    "Separate installed rates and extras",
    "Measure gutter runs and downspout lengths. Apply installed rates and any removal charge; add outlets only if they are excluded from the installed rate.",
    "100 ft of gutters at $10/ft plus 30 ft of downspouts at $8/ft gives $1,240 before removal and extras.",
    "Does this size drainage capacity?",
    "No. It calculates budget from measured lengths and rates, not roof runoff, outlet sizing or hydraulic performance.",
    "gutter"
  ],
  "square-footage-calculator": [
    "Measure net area by shape",
    "Multiply length by width in feet and subtract any measured, non-overlapping excluded area. Square yards are net square feet divided by nine.",
    "A 16 × 12 ft rectangle gives 192 ft², or about 21.33 yd², before deductions.",
    "Can I enter a whole irregular floor?",
    "Use the available shape or multi-region mode for supported rectangles, triangles, circles and other listed shapes. Enter independent non-overlapping regions and deductions; arbitrary outlines require separate measurement.",
    "area"
  ],
  "trim-calculator": [
    "Separate a length estimate from a cut plan",
    "Use room measurement mode to calculate perimeter minus door openings and add allowance. Use explicit cuts mode to allocate the actual lengths to stock boards with kerf.",
    "Four 60 in cuts do not fit into three 96 in boards even though their total length is 240 in. They require four boards.",
    "Is the lower bound an order quantity?",
    "No. The measurement mode provides only a theoretical length lower bound. Explicit cut mode produces a feasible order for the entered pieces.",
    "trim"
  ],
  "gravel-calculator": [
    "Use compacted depth and loose bulk density",
    "Measure each region and its compacted depth. Multiply compacted volume by the loose-to-compacted ratio and then by loose bulk density for weight. Select only one purchase basis.",
    "2 yd³ compacted volume at a 1.25 ratio becomes 2.5 yd³ loose; at 1.4 short tons/yd³, that is 3.5 short tons.",
    "Can weight be estimated without a material density?",
    "No reliable universal density applies to all gravel. Enter the supplier's bulk density and order increments; moisture and gradation affect weight.",
    "gravel"
  ],
  "mulch-calculator": [
    "Compare bagged and bulk volume",
    "Measure each bed and planned depth. Sum volume before applying allowance. Choose bag size or the supplier's bulk order increment, not both in the same order.",
    "54 ft³ equals 2 yd³. With 2 ft³ bags and no allowance, the bag estimate is 27 bags.",
    "Are delivery and settlement included?",
    "No. The quantity reflects the entered depth and allowance. Compare delivery separately and account for product-specific settlement if needed.",
    "mulch"
  ],
  "cubic-yards-calculator": [
    "Convert depth before calculating volume",
    "Enter length and width in feet and depth in inches. Divide depth by 12 to get feet, then divide cubic feet by 27 for cubic yards.",
    "A 12 × 9 ft area at 3 in depth is 27 ft³, exactly 1 yd³.",
    "Is volume the same as purchase quantity?",
    "No. Packaging, loose volume, density and delivery increments require material-specific inputs in the relevant calculator.",
    "volume"
  ],
  "concrete-slab-calculator": [
    "Sum volumes at each measured depth",
    "Enter separate non-overlapping rectangular slabs and their thicknesses. Use labeled yield per bag or the supplier's ready-mix minimum and increment. Select one purchase method.",
    "10 × 6 ft at 4 in plus 5 × 4 ft at 6 in is 30 ft³ before allowance. At 0.6 ft³ per bag, this needs 50 bags.",
    "Does this recommend slab thickness?",
    "No. Thickness, reinforcement, strength, subgrade and structural suitability are outside the quantity model. Ready-mix delivery and pumping are not included.",
    "slab"
  ],
  "polymeric-sand-calculator": [
    "Use the matching paver joint coverage label",
    "Measure net paving area and enter coverage for the actual joint width, depth, paver shape and selected product. Combine only compatible regions.",
    "110 ft² with 50 ft² of labeled coverage per package needs three packages before extra allowance.",
    "Can generic coverage replace the product label?",
    "No. Joint geometry and sand type strongly affect coverage. This is a label-based estimate, not a joint profile simulation.",
    "sand"
  ],
  "gable-area-calculator": [
    "Measure the vertical triangular face",
    "Use horizontal base width and vertical rise, not sloping rafter length. Multiply base by height and divide by two; subtract non-overlapping openings.",
    "A 20 ft base and 6 ft rise give 60 ft² before deductions.",
    "Is gable face area equal to roof slope area?",
    "No. The gable is a vertical triangle. Use the roofing tools for inclined roof surface quantities.",
    "gable"
  ],
  "garage-conversion-cost-calculator": [
    "Budget existing space conversion",
    "Measure net existing space and enter three comparable rate scenarios, with separately scoped extras, tax and contingency. Do not use new-build rates unless they match the conversion work.",
    "At 200 ft² and $100/ft², the base scenario is $20,000 before separately entered expenses.",
    "Does this assess whether a garage can legally be converted?",
    "No. Zoning, permits, egress, insulation and utility requirements depend on the property and jurisdiction.",
    "garage"
  ],
  "deck-cost-calculator": [
    "Budget a previously defined deck area",
    "Measure planned deck surfaces and deduct excluded regions. Enter comparable installed rates and include only extras outside that scope.",
    "110 ft² at $20/ft² with $100 extra and 10% contingency gives $2,530.",
    "Does the estimate size joists, footings or railings?",
    "No. It is a budget calculator, not a structural deck design tool. Confirm framing and safety requirements separately.",
    "deck"
  ],
  "stucco-calculator": [
    "Use actual layer thickness and mixed yield",
    "Measure non-overlapping surface regions and enter the thickness of the same coating product. Divide adjusted volume by labeled mixed yield per bag.",
    "144 ft² at 0.5 in plus 72 ft² at 1 in gives 12 ft³ of mixed volume before allowance.",
    "Can different coats share the same yield?",
    "Only if they are the same product with matching yield. Separate different base and finish products into independent calculations.",
    "stucco"
  ],
  "hardwood-flooring-calculator": [
    "Distinguish fixed-size planks from random lengths",
    "Use labeled package coverage or a fixed-size rectangular layout. Set actual board dimensions, gap, direction, minimum edge width and package count.",
    "An 8 × 1 ft rectangle with four 48 × 6 in positions uses two packages if each contains two boards, before allowance.",
    "Does this handle random-length hardwood bundles?",
    "No. Fixed-size mode supports optional opposite factory-end pairing, not random-length nesting. Use actual labeled coverage for mixed-length packages.",
    "hardwood"
  ],
  "countertop-calculator": [
    "Measure gross and net billing areas separately",
    "Measure each independent countertop section and deduct cutouts from net area. Select whether material is billed on gross or net area, and enter any additional edge finishing length.",
    "30 ft² gross with 3 ft² of cutouts gives 27 ft² net. At $50/ft², gross material billing is $1,500 and net billing is $1,350.",
    "Does this optimize slab nesting and seams?",
    "No. The estimate uses measured and billable area, not a fabrication layout. Confirm actual slab yield and quote terms.",
    "counter"
  ]
};

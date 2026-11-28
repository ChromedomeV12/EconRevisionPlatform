globalThis.EconDemoDraftGraphs = true;
/* TB-02 demo pack. Drafts awaiting human review. */
(() => {
  const data = {
  "pack": {
    "schemaVersion": 1,
    "id": "tb02-demo-micro",
    "title": "TB-02 demo: Microeconomics",
    "cards": [
      {
        "id": "tb-02-p030-law-of-demand",
        "revision": 2,
        "unit": "micro",
        "topic": "Demand and quantity demanded",
        "title": "Price up, quantity demanded down",
        "headline": "When price rises, quantity demanded falls, ceteris paribus, so the demand curve slopes down.",
        "summary": "The law of demand says that quantity demanded falls when price rises and rises when price falls, ceteris paribus. The demand curve shows this inverse relationship. Price sits on the vertical axis and quantity demanded on the horizontal. The curve shows how much buyers want at every price, not at a single price.",
        "notes": "The ceteris paribus clause is what makes the statement a law rather than a description of a single market event: the price change is isolated from changes in income, tastes and the prices of other goods. Figure 3.1 moves from P1 with Q1 to a higher price P2 with the smaller quantity Q2 on the same line, which is why the two arrows point up the price axis and back along the quantity axis. A price change on its own therefore changes quantity demanded, not the position of the curve.",
        "takeaway": "On one demand curve, a higher price means a smaller quantity demanded, and a lower price means a larger one.",
        "caution": "The law describes the direction of the relationship, not its strength: it does not state how much quantity changes for a given price change.",
        "related": [
          "tb-02-p030-demand-definition",
          "tb-02-p030-income-substitution-effects"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 30
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p30-679f98a73ba6"
      },
      {
        "id": "tb-02-p032-movement-not-shift",
        "revision": 2,
        "unit": "micro",
        "topic": "Movements along and shifts of demand",
        "title": "Sliding along or moving the curve",
        "headline": "Own-price changes move you along the demand curve. Non-price changes shift the whole curve.",
        "summary": "When the product's own price changes, buyers move along the same demand curve. A higher price reduces the quantity demanded, and a lower price increases it. Only a non-price factor changes demand itself. That shifts the whole curve to a new position.",
        "notes": "Figure 3.3 keeps one Demand curve in place and pins price at three levels, P3 above P1 and P2 below it. Each price guide drops to its own quantity: Q3 sits left of Q1, and Q2 sits right of Q1. Moving from P1 up to P3 contracts quantity demanded from Q1 to Q3; moving from P1 down to P2 expands it from Q1 to Q2. The labels Contraction and Expansion sit beside the curve, and the arrows outside the axes simply mark the two directions of the price and quantity changes. The drawing is schematic with no numeric values, so it shows direction, not size.",
        "takeaway": "Own-price changes move you along the curve. Only non-price causes shift it.",
        "caution": "A larger quantity after a price cut is an expansion of quantity demanded, not an increase in demand.",
        "related": [
          "tb-02-p032-shift-at-fixed-price",
          "tb-02-p030-demand-definition",
          "tb-02-p030-law-of-demand"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 32,
            "figure": "3.3"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p32-9ed26d1b9c0e"
      },
      {
        "id": "tb-02-p038-movement-along-supply",
        "revision": 2,
        "unit": "micro",
        "topic": "Movements along the supply curve",
        "title": "Price slides you along the curve",
        "headline": "Own-price changes move along the supply curve and change the quantity supplied.",
        "summary": "Only the product's own price moves firms along a supply curve. In Figure 4.4, a fall from P1 to P2 reduces quantity supplied from Q1 to Q2. A rise from P1 to P3 increases it from Q1 to Q3. Both moves happen on the same supply line. The curve stays put. Only the amount firms offer at the new price changes.",
        "notes": "Follow the dashed guides in order. Starting at P1 and Q1, the lower guide at P2 meets the curve at a smaller quantity Q2, so the fall in price contracts quantity supplied. The upper guide at P3 meets the curve at a larger quantity Q3, so the rise in price expands it. In both cases one point slides along one fixed supply curve, which is why the diagram shows a change in quantity supplied rather than a change in supply.",
        "takeaway": "Price moves quantity supplied along a fixed curve. Supply itself does not change.",
        "caution": "Calling an expansion along the curve an increase in supply confuses a movement with a shift.",
        "related": [
          "tb-02-p032-movement-not-shift",
          "tb-02-p035-law-of-supply"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 38,
            "figure": "4.4"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p38-dbf9ceefccf0"
      },
      {
        "id": "tb-02-p038-shift-supply",
        "revision": 2,
        "unit": "micro",
        "topic": "Shifts in supply",
        "title": "What moves the whole curve",
        "headline": "A non-price factor shifts supply. The direction of the shift shows whether supply has increased or decreased.",
        "summary": "When a non-price factor changes, the whole supply curve moves. In Figure 4.5, the move right from S1 to S2 is an increase in supply. The move left from S1 to S3 is a decrease. At any given price, the shifted curve offers a different quantity from the original.",
        "notes": "Compare the curves at one unchanged price instead of at one quantity. S2 sits to the right of S1, so more is offered at that price; S3 sits to its left, so less is offered. The figure marks the two directions with arrows pointing away from the original curve, leftwards for the decrease and rightwards for the increase. No price has changed to cause this movement between curves, so a shift cannot be read as a movement along a curve.",
        "takeaway": "A rightward shift means an increase in supply. A leftward shift means a decrease.",
        "caution": "A shift is not a price change: if the product's own price had moved, the curve would have stayed where it was.",
        "related": [
          "tb-02-p036-nonprice-determinants-supply",
          "tb-02-p037-cost-shift"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 38,
            "figure": "4.5"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p38-d56f590a6670"
      },
      {
        "id": "tb-02-p040-excess-demand",
        "revision": 2,
        "unit": "micro",
        "topic": "Excess demand",
        "title": "A price held below the crossing",
        "headline": "Below equilibrium, quantity demanded exceeds quantity supplied: a shortage.",
        "summary": "In Figure 5.3, price P1 sits below the equilibrium price Pe. At P1, demand gives Qd and supply gives Qs, and Qd lies to the right of Qs. The horizontal gap between them is the shortage. It closes as the price rises back to Pe.",
        "notes": "At P1 the dashed line meets supply at the smaller quantity Qs and demand at the larger quantity Qd, so more is wanted at that price than firms are willing to offer. The shaded gap sits between the two curves, below Pe and above the P1 line, and its width is measured on the quantity axis rather than by the height of the shading. In the competitive model the shortage puts upward pressure on the price, which contracts quantity demanded and expands quantity supplied along the given curves until the quantities agree at Pe. Neither curve has shifted in this adjustment; only the price and the two quantities read from it change.",
        "takeaway": "Excess demand is Qd minus Qs at a price below equilibrium.",
        "caution": "A shortage here names a price that is too low in the model, not the general scarcity of a resource relative to wants.",
        "related": [
          "tb-02-p040-market-equilibrium",
          "tb-02-p040-excess-supply"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 40,
            "figure": "5.3"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p40-cc0157785d79"
      },
      {
        "id": "tb-02-p040-excess-supply",
        "revision": 2,
        "unit": "micro",
        "topic": "Excess supply",
        "title": "A price held above the crossing",
        "headline": "Above equilibrium, quantity supplied exceeds quantity demanded: a surplus.",
        "summary": "In Figure 5.2, price P1 sits above the equilibrium price Pe. At P1, supply gives Qs and demand gives Qd, and Qs lies to the right of Qd. The horizontal gap between them is the surplus. It narrows to zero as the price falls back to Pe.",
        "notes": "Follow the dashed line at P1 to each curve in turn: it reaches supply at the larger quantity Qs and demand at the smaller quantity Qd. The higher price draws out more supply and deters buyers, so the two plans no longer match and unsold output is implied at that price. In the diagram the gap is shaded between the curves, above Pe and up to the P1 line. The model's competitive adjustment works through price: a lower price would expand quantity demanded and contract quantity supplied along the unchanged curves until the quantities meet again at Pe. This assumes no shift of either curve while the adjustment happens.",
        "takeaway": "Excess supply is Qs minus Qd at a price above equilibrium.",
        "caution": "A surplus at P1 is a disagreement between the two plans at that price, not evidence that the market produces too much overall.",
        "related": [
          "tb-02-p040-market-equilibrium",
          "tb-02-p040-excess-demand"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 40,
            "figure": "5.2"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p40-29398a667ab2"
      },
      {
        "id": "tb-02-p047-behavioural-critique",
        "revision": 2,
        "unit": "micro",
        "topic": "Behavioural economics",
        "title": "When the assumptions slip",
        "headline": "Behavioural economics questions whether people always act rationally and firms always maximise profit.",
        "summary": "Behavioural economics challenges the assumption of pure, consistent rationality. In practice, people may eat too much junk food, exercise too little, smoke too much or save too little for retirement. Too many options, such as rival mobile phone plans, can overwhelm them. Peer pressure and the wish to conform can sway their choices. Behavioural economists also study how policymakers can steer decisions toward better well-being.",
        "notes": "Keep the two halves apart. The first half attacks the consumer side: ability and willingness to be rational, information limits, and the cost of choosing. The second half adds a question about firms, asking whether they really maximise profit. The chapter then turns to cognitive biases as one source of these departures; that discussion continues on PDF viewer page 48.",
        "takeaway": "People are not irrational in every way. The three rational-choice assumptions do not always hold.",
        "caution": "A badly chosen purchase is not automatically a behavioural finding; the critique is about the conditions of the model, not about judging any single decision.",
        "related": [
          "tb-02-p047-rational-choice-assumptions"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 47
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p047-rational-choice-assumptions",
        "revision": 2,
        "unit": "micro",
        "topic": "Rational consumer choice",
        "title": "The rational consumer's starting points",
        "headline": "Rational choice assumes consumers are rational, maximise utility and have perfect information.",
        "summary": "Rational consumer choice means people pick the option that gives them the most benefit, or utility. The theory assumes that habits, tastes and preferences stay constant, that consumers know the product and market perfectly, and that they aim to maximise utility. Traditional theory, the basis of Adam Smith's invisible hand, rests on those same ideas: rational consumers, utility maximisation and perfect information.",
        "notes": "The two lists are close rather than identical: the first names stable habits and tastes, the second names consumer rationality, and both require perfect information and utility maximisation. Read them as one set of conditions for the model to work. Rational choice theory then adds that decision makers use logic and reasoning to identify their own best interest, and the chapter presents this as the basis of most introductory and mainstream economics.",
        "takeaway": "Three conditions drive the theory: rational consumers, utility maximisation and perfect information.",
        "caution": "The assumptions are conditions of the model, not descriptions of observed behaviour. The chapter's next section exists precisely because they do not always hold.",
        "related": [
          "tb-02-p047-behavioural-critique"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 47
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p055-unit-elastic-revenue",
        "revision": 2,
        "unit": "micro",
        "topic": "Price elasticity of demand",
        "title": "Why unit elastic demand leaves revenue unchanged",
        "headline": "When PED equals 1, a price change leaves the firm's total sales revenue unchanged.",
        "summary": "With unit elastic demand, price and quantity change by the same proportion in opposite directions, so the two effects cancel. A higher price earns more per unit but sells proportionally fewer units. A lower price earns less per unit but sells proportionally more. Because the quantity change is proportional to the price change, total revenue does not change.",
        "notes": "Reading the diagram: a price rise from P1 to P2 moves the firm up the convex demand curve to the smaller quantity Q2, while the guides show Q2 sitting proportionally left of Q1 by the same percentage that P2 sits above P1. Total sales revenue is price multiplied by quantity, so equal and opposite percentage movements leave the product unchanged. The claim assumes no other determinant in the market shifts and that the firm sells at the stated prices; it does not address costs, profit or the revenue of other firms. The page does not quote a numerical price or quantity, so no elastic value is calculated.",
        "takeaway": "At unit elasticity, price and quantity change by the same proportion, so revenue stays the same.",
        "caution": "Concluding that revenue is unaffected whenever demand is elastic or inelastic. Only at PED = 1 do the proportional movements cancel.",
        "related": [
          "tb-02-p054-unit-elastic",
          "tb-02-p053-ped-elastic-inelastic",
          "tb-02-p053-ped-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 55
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p55-7251144e7569"
      },
      {
        "id": "tb-02-p056-ped-varies-linear-demand",
        "revision": 2,
        "unit": "micro",
        "topic": "Price elasticity of demand",
        "title": "PED along a straight-line demand curve",
        "headline": "On a straight-line demand curve, PED is higher at higher prices, 1 at the mid-point and lower at lower prices.",
        "summary": "A straight-line demand curve has the same gradient everywhere, but its PED changes with price. Higher up the curve, a price change takes a larger share of buyers' spending, so quantity responds proportionally more. PED is above 1 there. At the mid-point, PED equals 1. Below it, PED is less than 1, because buyers are much less sensitive to price at low prices.",
        "notes": "The page marks this section HL only and links the result to Figure 7.6. The figure reads the same line from top to bottom: at the price intercept PED is infinite, above the mid-point it is greater than 1 (elastic), at the mid-point it equals 1 with dashed guides to Pe and Qe, below the mid-point it is less than 1 (inelastic), and at the quantity intercept it is zero. Two arrowed callouts run parallel to the line to show the elastic upper stretch and the inelastic lower stretch. The economic reason given is that a change in price matters more when price already absorbs a larger proportion of disposable income. The practical implication is that one PED value cannot characterise an entire straight-line demand curve; the position on the curve matters as much as the slope.",
        "takeaway": "Same slope, changing PED: elastic above the mid-point, unit elastic at it and inelastic below.",
        "caution": "Do not read PED from the steepness of the line alone; along one straight line the value falls as price falls.",
        "related": [
          "tb-02-p053-ped-elastic-inelastic",
          "tb-02-p054-unit-elastic",
          "tb-02-p055-unit-elastic-revenue"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 56,
            "figure": "7.6"
          }
        ],
        "level": "hl-provisional",
        "graphId": "ocr-tb-02-p56-11a46fce16f6"
      },
      {
        "id": "tb-02-p062-engel-response-size",
        "revision": 2,
        "unit": "micro",
        "topic": "Income elasticity of demand",
        "title": "Luxury or necessity: the size of the quantity response",
        "headline": "Both Engel curves slope up, but a luxury responds much more to rising income than a necessity does.",
        "summary": "An Engel curve plots quantity demanded against income. The horizontal gap between the Q1 and Q2 guides shows how far purchases move when income rises from Y1 to Y2. On the luxury panel the gap is wide. Quantity rises by a greater proportion than income, which means income elastic demand with YED above 1. On the necessity panel the same income rise opens only a narrow gap. Quantity rises by a smaller proportion than income, so YED lies between 0 and 1.",
        "notes": "Read the three panels together as one argument. All three respond to the same kind of income change, so the difference is not direction but size: the luxury line is comparatively flat and the necessity line steep, and a given vertical income step therefore produces a long or short horizontal quantity step. That proportional comparison is what separates income elastic from income inelastic demand within normal goods. Because the axes carry no numbers, the diagram establishes only the qualitative ordering and the direction of the response, never a specific YED value; absolute steepness would also change with the units chosen for each axis. The comparison also assumes the good's own price and the other determinants of demand are held constant, so a move along the curve is an income effect, not a price effect.",
        "takeaway": "For normal goods, compare the Q1 to Q2 gap with the income rise. A wide gap means a luxury. A narrow gap means a necessity.",
        "caution": "A steep-looking line is not automatically income inelastic; judge the proportional change at the marked income levels, not the screen angle.",
        "related": [
          "tb-02-p059-yed-sign",
          "tb-02-p059-engel-curve-slope"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 62,
            "figure": "8.1"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p62-ec5577eeff3d"
      },
      {
        "id": "tb-02-p059-engel-curve-slope",
        "revision": 2,
        "unit": "micro",
        "topic": "Income elasticity of demand",
        "title": "Reading an Engel curve",
        "headline": "On an Engel curve, normal goods slope upward and inferior goods slope downward.",
        "summary": "An Engel curve plots quantity demanded of a good against real income. For a normal good, more income brings more purchases, so the curve slopes upward. For an inferior good, buyers switch to better alternatives as income rises. Quantity demanded falls, so the curve slopes downward. The slope shows the sign of YED directly, with no separate calculation.",
        "notes": "Hold the good's own price and other demand determinants constant while real income changes along the curve; this is an income relationship, not a price relationship. Upward slope means positive YED (normal), downward slope means negative YED (inferior). The sign is what the diagram shows most reliably. The source does not specify how steeply the curve moves, and steepness would in any case depend on the units chosen for the axes, so do not read a precise YED value from the drawing alone.",
        "takeaway": "On an Engel curve, the slope shows the sign of YED: up for normal goods, down for inferior goods.",
        "caution": "An Engel curve is not a demand curve. Moving along it changes real income, not the good's price.",
        "related": [
          "tb-02-p059-yed-definition",
          "tb-02-p059-yed-sign"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 61
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p066-extreme-supply-lines",
        "revision": 2,
        "unit": "micro",
        "topic": "Price elasticity of supply",
        "title": "The vertical and horizontal supply lines",
        "headline": "A vertical supply line caps quantity at Qe whatever the price. A horizontal line fixes the price and lets quantity change freely.",
        "summary": "The two limiting cases have distinct shapes. In the vertical case, supply is perfectly price inelastic at Qe. Firms can supply at most Qe. At prices P1 and P2 they offer the same quantity, so price changes have no effect on quantity supplied. PES is 0. In the horizontal case, supply is perfectly price elastic at price Pe. Quantity supplied can rise from Q1 to Q2 without a higher price. PES is infinity.",
        "notes": "The shapes matter because they show which variable is pinned. A vertical line fixes quantity: price can move a long way with no output response, which is the signature of an absolute capacity ceiling such as fixed seating. A horizontal line fixes price: buyers can take any quantity offered at Pe, because spare capacity or stock exists at that price, and the firm expands output rather than raising its price. Between the two, the sloped cases from the previous diagrams allow both price and quantity to move. Note what the guides do in each: the vertical case runs price guides across to a single quantity, while the horizontal case drops quantity guides from two points on one price line.",
        "takeaway": "Vertical: quantity cannot change, so PES is 0. Horizontal: price stays fixed while quantity adjusts, so PES is infinity.",
        "caution": "The vertical case does not mean the firm refuses to sell more; it means it physically cannot supply beyond Qe at any price.",
        "related": [
          "tb-02-p065-pes-scale"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 66,
            "figure": "9.3"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p66-558dcbfad06d"
      },
      {
        "id": "tb-02-p066-spare-capacity-response",
        "revision": 2,
        "unit": "micro",
        "topic": "Price elasticity of supply",
        "title": "Spare capacity decides how far quantity follows price",
        "headline": "Flat supply shows a large quantity response to a price rise. Steep supply shows a small one, because of spare capacity.",
        "summary": "Both diagrams use the same axes and the same price rise, from P1 to P2. The only difference is the quantity response. With enough spare capacity, the supply line is flatter. Quantity supplied rises by a greater proportion, from Q1 to Q2, so supply is price elastic. With minimal spare capacity, the line is steeper. Quantity rises by a smaller proportion over the same price rise, so supply is price inelastic.",
        "notes": "The diagrams make the mechanism visible instead of merely asserting it. A price rise is a signal to expand, but expansion is limited by what the firm can actually do at short notice: extra shifts, unused machines, readily available inputs. Plenty of slack turns a modest price rise into a large output increase; near-full capacity turns the same price rise into a small one. Read the steepness only as a qualitative comparison of proportional changes, since absolute steepness would change with the units on the axes and no numbers are printed. The two cases share the axis labels, the supply label and the P1, P2, Q1, Q2 guides, so any comparison must hold those fixed.",
        "takeaway": "For the same P1 to P2 rise, compare the Q1 to Q2 gap. Wide means elastic supply, and narrow means inelastic.",
        "caution": "Steepness alone does not give a PES value; the diagrams show direction and relative size only.",
        "related": [
          "tb-02-p065-pes-scale",
          "tb-02-p065-elastic-capacity"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 66,
            "figure": "9.1"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p66-a8a1ba5f9617"
      },
      {
        "id": "tb-02-p071-ceiling-creates-excess-demand",
        "revision": 2,
        "unit": "micro",
        "topic": "Price ceilings",
        "title": "Excess demand under a rent ceiling",
        "headline": "A rent ceiling below equilibrium raises quantity demanded to D1, cuts quantity supplied to S1 and creates a shortage.",
        "summary": "At a ceiling Pc below the equilibrium Pe, the lower rent attracts more tenants and fewer landlords. Quantity demanded D1 exceeds quantity supplied S1. The gap between D1 and S1 is excess demand, the shortage. The price cannot rise to clear the market. Government can make up the shortfall by supplying social housing at Pc. Rent controls also shield tenants from rent rises the market would otherwise produce.",
        "notes": "Read the diagram in a fixed order: the ceiling line fixes the price; drop from that price to the demand curve for D1 and to the supply curve for S1; the horizontal distance between the two is the shortage. The same gap becomes the welfare loss on the following diagram, so it pays to see it as the quantity that is no longer traded. Two limits belong in any evaluation. The shortage is a quantity gap at a controlled price, not proof that no housing exists; and policy is doing two things at once, capping rent and adding social housing, so what is observed is not the ceiling acting alone.",
        "takeaway": "A binding ceiling fixes price, and quantity adjusts. D1 exceeds S1, and the gap is excess demand.",
        "caution": "Excess demand is not excess supply, and a ceiling does not raise quantity supplied; it lowers it.",
        "related": [
          "tb-02-p071-ceiling-must-bite-below-equilibrium",
          "tb-02-p071-ceiling-welfare-loss"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 71,
            "figure": "10.2"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p71-dd2e04b485d6"
      },
      {
        "id": "tb-02-p071-ceiling-welfare-loss",
        "revision": 2,
        "unit": "micro",
        "topic": "Welfare loss of price ceilings",
        "title": "Reading the lost surplus from A to E",
        "headline": "A ceiling moves some surplus to consumers and destroys the rest: consumer surplus is A+C, producer surplus E, and B+D is lost.",
        "summary": "Before the ceiling, consumer surplus is A+B and producer surplus is C+D+E. At the maximum price P2, quantity supplied falls to S1, and only that quantity trades. Consumer surplus becomes A+C and producer surplus becomes E. Areas B and D go to nobody. The welfare loss is B+D: the surplus from trades between S1 and the equilibrium quantity that no longer happen.",
        "notes": "The letters are a map rather than a list to memorise. A is the consumer surplus kept above the ceiling; B is the slice consumers lose when quantity falls to S1; C is what they gain by paying a lower price on the units still traded; D is the producers' lost slice, and E the producer surplus that survives. Sort every area by who held it before and who holds it after. C moves from producers to consumers, which is why it joins the new consumer surplus but not the welfare loss; only B and D leave the economy. The accounting assumes no externalities, no change in quality and no black market, so it is the standard ceteris paribus case, not a forecast.",
        "takeaway": "The welfare loss is B+D. C moves from producers to consumers, so it is a transfer, not a loss.",
        "caution": "Do not count the whole fall in producer surplus as welfare loss: C goes to consumers, and only D disappears.",
        "related": [
          "tb-02-p071-ceiling-must-bite-below-equilibrium",
          "tb-02-p071-ceiling-creates-excess-demand"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 71,
            "figure": "10.3"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p71-134ec1c4f6d6"
      },
      {
        "id": "tb-02-p081-positive-consumption-externality",
        "revision": 3,
        "unit": "micro",
        "topic": "Positive externalities of consumption",
        "title": "Positive consumption externalities",
        "headline": "With positive consumption externalities, the market trades at Qe, below the socially optimum Qopt, and leaves a welfare loss.",
        "summary": "When consuming a good creates external benefits, marginal social benefit (MSB) exceeds marginal private benefit (MPB). Demand, D = MPB, counts only what buyers gain. MSB adds the spillover. The free market settles at Qe, short of the socially optimum Qopt. The merit good is under-consumed. The welfare loss is the triangle between MSB and MPB from Qe to Qopt. Supply is drawn as S = MPC = MSC, so this figure shows the consumption side only.",
        "notes": "Reading the figure: Pe and Qe sit where D = MPB crosses supply, while Popt and Qopt sit where MSB crosses the same supply line. The vertical double-headed arrow at Qopt labelled 'Positive externality' measures the size of the gap between MSB and MPB. The shaded triangle does not start at the origin: its left edge is the dashed line at Qe, its top edge is MSB and its bottom edge is D = MPB, meeting at Qopt. Between Qe and Qopt each extra unit carries a social benefit above its cost, yet private buyers stop at Qe because they ignore the external benefit, so those units are not traded and their net social value is lost.",
        "takeaway": "The externality gap is vertical, between MSB and MPB. The welfare loss is the triangle it creates left of Qopt.",
        "caution": "Do not read the welfare loss as the whole area under MSB; only the triangle between Qe and Qopt is lost.",
        "related": [
          "tb-02-p080-positive-externalities",
          "tb-02-p079-msb-msc-optimum",
          "tb-02-p081-positive-production-externality"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 81,
            "figure": "11.2"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p81-09f78597b03b"
      },
      {
        "id": "tb-02-p081-positive-production-externality",
        "revision": 3,
        "unit": "micro",
        "topic": "Positive externalities of production",
        "title": "Positive production externalities",
        "headline": "With positive production externalities, social cost sits below private cost, so output falls short of the social optimum.",
        "summary": "When producing a good creates external benefits, marginal social cost (MSC) is below marginal private cost (MPC). For output up to Qopt, MPC is greater than MSC, so the MSC line lies below S = MPC. The market settles at Qe with price Pe, short of Qopt at Popt. The output shortfall leaves a welfare loss. Demand is drawn as D = MPB = MSB, so this figure shows the production side only.",
        "notes": "The two crossings do the work: D = MPB = MSB crosses S = MPC at Qe, Pe, and the same demand line crosses the lower MSC curve at Qopt, Popt. Because the social cost of each unit is below the private cost, firms and their customers stop before the point where social benefit and social cost balance. The vertical double-headed arrow at Qopt labelled 'Positive externality' measures the gap between the two cost curves, and the shaded triangle between demand and MSC from Qe to Qopt is the welfare loss. The source paragraph calls the market outcome under-consumption and then attributes the welfare loss to under-production; the diagram itself shows output below Qopt, so the card describes the shortfall in output rather than choosing between the two labels.",
        "takeaway": "A positive production externality pushes MSC below MPC. The free market then stops short of the socially optimum quantity.",
        "caution": "MSC below MPC is the production-side case; do not reuse this geometry for a consumption externality, which shifts the benefit curve instead.",
        "related": [
          "tb-02-p081-positive-consumption-externality",
          "tb-02-p080-externalities-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 81,
            "figure": "11.3"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p81-ab30ed1681b5"
      },
      {
        "id": "tb-02-p091-free-rider",
        "revision": 2,
        "unit": "micro",
        "topic": "Free rider problem",
        "title": "Free riding",
        "headline": "Non-payers cannot be excluded, so public goods face a free rider problem and create no market demand.",
        "summary": "Non-excludability means no one can be stopped from using a public good, even if they do not pay. Profit-maximising firms therefore have no incentive to provide it. Non-rivalry means that once the good exists, it can be consumed at zero marginal cost. Together these create the free rider problem. People benefit without paying, so the market creates no demand, and the good is under-produced.",
        "notes": "The page describes free riders as taking advantage of public goods without contributing to their provision, and lists two economic consequences: under-production and/or over-consumption of public goods, which is inefficient, and over-consumption or over-exploitation that can lead to the tragedy of the commons, with public beaches ruined by visitors given as the example. Read the two consequences carefully. Under-production follows from the missing market demand, because no firm can charge enough to cover the cost when non-payers cannot be excluded. Over-consumption is a separate step: it needs use of the good to impose a cost on others, which is why the page's beach example is really a subtractable resource rather than a purely non-rival one.",
        "takeaway": "The free rider problem is a demand-side failure. Without exclusion there is no price, and without a price, firms do not supply the good.",
        "caution": "Free riding means benefiting without paying; depletion also requires rivalry in use, so the tragedy-of-the-commons step does not follow for a purely non-rival good.",
        "related": [
          "tb-02-p091-public-goods",
          "tb-02-p082-common-pool-resources",
          "tb-02-p083-tragedy-of-the-commons"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 91
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p091-public-goods",
        "revision": 2,
        "unit": "micro",
        "topic": "Public goods",
        "title": "Public goods",
        "headline": "Public goods are non-rivalrous and non-excludable. A pure public good has both characteristics.",
        "summary": "Public goods are collective consumption goods with two characteristics. They are non-rivalrous: one person's use does not reduce the benefits left for others. They are non-excludable: people cannot be kept out of the benefits, even if they do not pay. US economist Paul A. Samuelson coined the term in 1954. A good with both characteristics is a pure public good. A good that meets the conditions only partly, or only some of the time, is a quasi-public good.",
        "notes": "The page's examples are lighthouses, national defence, open-source software, street lighting and waste disposal systems. Public roads show the quasi case: there is a degree of rivalry when roads are heavily congested, and a degree of excludability because motorists need a licence and a vehicle, so the good carries only part of the public-good profile. A private good is the opposite on both counts: it is excludable, so those unwilling or unable to pay are kept out, and rivalrous, so once it is consumed it is not available to others. The page's top tip warns that it is inaccurate to call public goods those provided by the public sector; the defining features are the two characteristics, and government provision is a response to the lack of private incentive rather than part of the definition.",
        "takeaway": "Classify goods by these two characteristics, whoever supplies them.",
        "caution": "A service supplied by government is not automatically a public good; if it is excludable or rivalrous, it is a quasi-public or private good.",
        "related": [
          "tb-02-p091-free-rider",
          "tb-02-p082-common-pool-resources"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 91
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p094-adverse-selection",
        "revision": 2,
        "unit": "micro",
        "topic": "Adverse selection",
        "title": "Adverse selection",
        "headline": "Adverse selection is the poor choice that results when one side of a transaction knows more than the other.",
        "summary": "Asymmetric information often leads to opportunistic behaviour. The party with the advantage acts in its own interest, at the expense of the party that lacks information. Economists distinguish two forms. Adverse selection is the first. It produces undesired decisions or outcomes when buyers and sellers have imperfect, asymmetric information, because the better-informed party makes a suboptimal selection.",
        "notes": "The page explains the mechanism through ignorance about quality. When buyers cannot judge an aspect of what they are buying, such as the quality of the good, they are compelled to make assumptions, and those assumptions produce adverse choices. The used-car market in Figure 13.1 is the chapter's illustration of the setting: the seller knows the vehicle's history while the buyer does not, so the buyer's decision rests on an estimate rather than on the fact. The card does not take the further step of predicting that good-quality sellers exit the market, because this page does not make that argument.",
        "takeaway": "Adverse selection is a selection problem. The uninformed party chooses on an assumption about quality.",
        "caution": "Adverse selection is not simply a bad purchase; it is a suboptimal choice produced by the information gap between the two sides.",
        "related": [
          "tb-02-p094-asymmetric-information",
          "tb-02-p094-moral-hazard"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 94
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p094-asymmetric-information",
        "revision": 2,
        "unit": "micro",
        "topic": "Asymmetric information",
        "title": "Asymmetric information",
        "headline": "Asymmetric information arises when one party to a transaction knows more than the other.",
        "summary": "Asymmetric information is a source of market failure. It exists when a buyer or seller has more information than the other party in a transaction. Information may be incomplete or hard to access. The better-informed party can exploit the other. Inaccurate or biased knowledge leads to irrational decision-making, so imperfect information causes market inefficiency and market failure.",
        "notes": "The page calls asymmetric, missing, unbalanced or incomplete information a significant cause of market failure because the party with better access holds an unfair competitive advantage. That links the informational problem to the balance of power in the transaction: the inequality is not just about facts but about who is able to act on them. The chapter's illustration is the used-car market (Figure 13.1), where the seller knows far more about the vehicle than the buyer; the figure itself is a photograph of cars for sale rather than a diagram, so no graphical reading is needed.",
        "takeaway": "Asymmetric information is about who knows what, and it causes market failure.",
        "caution": "Asymmetric information is not the same as ignorance: both parties may act on information, but one side's information is better than the other's.",
        "related": [
          "tb-02-p094-adverse-selection",
          "tb-02-p094-moral-hazard"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 94
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p102-long-run-normal-profit",
        "revision": 2,
        "unit": "micro",
        "topic": "Perfect competition and allocative efficiency",
        "title": "Long-run equilibrium and allocative efficiency",
        "headline": "Free entry and exit drive price to minimum long-run average cost, so firms earn only normal profit.",
        "summary": "In the long run, perfectly competitive firms earn only normal profit, where AR = AC. Abnormal profit attracts entrants. They add supply and lower the price until AR = AC. Losses push firms out, which raises the price until costs are covered again. The long-run condition is MR = MC = AR = AC. With price also equal to marginal cost, the industry is allocatively efficient: P = MC maximises community surplus.",
        "notes": "The result depends on the free-entry and free-exit assumption. In the long-run diagram the price line is tangent to the minimum of the long-run average cost curve at Q*, and MC passes through the same point, which is why normal profit, productive efficiency at minimum LRAC and allocative efficiency coincide in this model. Allocative efficiency is defined as the best use of scarce resources with waste minimised, and the P = MC condition means the price consumers are willing to pay matches the marginal cost of producing the last unit, so no reallocation can make one party better off without harming another. In an externality context the social version of the criterion compares marginal social benefit with marginal social cost, not private price with private marginal cost.",
        "takeaway": "Free entry and exit produce P = MC = AR = AC in the long run: normal profit and allocative efficiency.",
        "caution": "Long-run normal profit is an equilibrium result of the free-entry model, not a description of every real competitive market.",
        "related": [
          "tb-02-p101-price-taker-demand",
          "tb-02-p100-profit-types"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 102,
            "figure": "14.6"
          }
        ],
        "level": "hl-provisional",
        "graphId": "ocr-tb-02-p102-c14e643d5832"
      },
      {
        "id": "tb-02-p103-limit-pricing",
        "revision": 2,
        "unit": "micro",
        "topic": "Monopoly",
        "title": "A monopolist earning only normal profit",
        "headline": "A monopolist can set a price low enough to earn only normal profit (P = AR = AC) to deter entry.",
        "summary": "Monopoly power does not always bring abnormal profit. In the short run, a firm may earn only normal profit, which is zero economic profit, when P = AR = AC. The explanation is strategic. A monopolist may set its price low enough to discourage potential entrants. Normal profit covers all costs, including the opportunity cost of the owner's resources, so the firm has no reason to leave.",
        "notes": "In the normal-profit diagram the demand curve meets the average cost curve at the chosen price, and the same output is set where MC = MR, so the price is read off demand and coincides with average cost. This is a deliberate pricing choice rather than a failure of the profit-maximising rule: the firm still equates MC and MR, but the demand curve's position means the resulting price covers costs only. The page also shows a loss-minimising monopolist, where average cost exceeds price; the shape of the diagram is the same, with the shaded gap representing a loss rather than profit.",
        "takeaway": "P = AR = AC gives normal profit, even for a monopolist. Barriers explain abnormal profit, but they do not guarantee it.",
        "caution": "Zero economic profit is not zero accounting profit; normal profit is still a return.",
        "related": [
          "tb-02-p100-profit-types",
          "tb-02-p103-price-above-marginal-revenue"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 103,
            "figure": "14.8"
          },
          {
            "id": "TB-02",
            "page": 103,
            "figure": "14.9"
          }
        ],
        "level": "hl-provisional",
        "graphId": "ocr-tb-02-p103-65ef66423289"
      },
      {
        "id": "tb-02-p115-circular-flow",
        "revision": 2,
        "unit": "macro",
        "topic": "Circular flow of income",
        "title": "Withdrawals and injections",
        "headline": "In an open economy, savings, taxes and imports leak out. Investment, government spending and exports flow in.",
        "summary": "The circular flow model shows households supplying factors of production to firms and receiving factor incomes in return. Households spend that income on goods and services. In an open economy, not all income goes on domestic output. Withdrawals, or leakages, are savings, taxation and import spending. Injections are investment, government spending and export earnings. The model shows how national income, output and expenditure are generated.",
        "notes": "Each leakage has a matching injection: savings and investment, taxation and government spending, imports and exports. When injections equal withdrawals the flow is in equilibrium, which is why the model is used to explain changes in national income rather than only its level. The page presents the model as a way to show how a free market can produce an unequal distribution of income and wealth, not only as a tool for measuring output. The page text refers to Figure 15.1, which is not printed on this page.",
        "takeaway": "Leakages S + T + M and injections I + G + X. The balance between them drives the flow.",
        "caution": "Saving is a withdrawal from the flow, not a loss to the economy: it can fund investment.",
        "related": [
          "tb-02-p115-income-wealth"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 115
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p115-income-wealth",
        "revision": 2,
        "unit": "macro",
        "topic": "Income and wealth inequality",
        "title": "Income is a flow, wealth is a stock",
        "headline": "Income is money received regularly. Wealth is the value of accumulated assets. The two are measured differently.",
        "summary": "Income is a flow: money received regularly from economic activity, such as wages and salaries. It is the sum of wages, rent, interest and profit, the rewards for labour, land, capital and enterprise. Wealth is a stock: the value of accumulated assets such as property, land, vehicles, shares and savings. Income inequality means income is unevenly spread. Wealth inequality means assets are.",
        "notes": "The flow-versus-stock distinction explains why the two distributions need separate treatment: a high income raises the ability to accumulate assets, but the existing stock of assets also generates further income, so wealth can be far more concentrated than income. The page argues that unequal ownership of factor resources makes some inequality inevitable in a free market, with the rich getting richer and the poor relatively poorer. That is the textbook's reasoning rather than a forecast, and it abstracts from taxes, transfers and other interventions.",
        "takeaway": "Income is a regular flow from factor rewards. Wealth is an accumulated stock of assets.",
        "caution": "Do not compare an income figure with a wealth figure as if they measured the same thing.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 115
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      }
    ]
  },
  "graphs": {
    "ocr-tb-02-p30-679f98a73ba6": {
      "version": 1,
      "id": "ocr-tb-02-p30-679f98a73ba6",
      "title": "Reconstruction fig-3-1-v2",
      "description": "Single downward-sloping demand line from upper left to lower right in price-quantity space, labelled Demand. Dashed guides mark price P2 with quantity Q2 (higher price, smaller quantity) above price P1 with quantity Q1 (lower price, larger quantity). A detached arrow above the line points up and left along the line from the P1/Q1 position to the P2/Q2 position, a detached vertical arrow left of the price axis points up, and a detached horizontal arrow below the quantity axis points left.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity demanded",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.72
      },
      "curves": [
        {
          "id": "demand",
          "label": "Demand",
          "role": "demand",
          "shape": "linear",
          "labelPosition": [
            86.5,
            20.5
          ],
          "points": [
            [
              11,
              87.4
            ],
            [
              78.6,
              12
            ]
          ]
        }
      ],
      "points": [
        {
          "id": "p2q2",
          "label": "",
          "curve": "demand",
          "x": 34.245,
          "y": 61.472885,
          "xLabel": "Q2",
          "yLabel": "P2",
          "marker": false
        },
        {
          "id": "p1q1",
          "label": "",
          "curve": "demand",
          "x": 49.904,
          "y": 44.007077,
          "xLabel": "Q1",
          "yLabel": "P1",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "p2q2",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "p1q1",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -9.166,
            44.14
          ],
          "end": [
            -9.166,
            61.665
          ]
        },
        {
          "start": [
            49.586,
            -16.21
          ],
          "end": [
            34.564,
            -16.21
          ]
        },
        {
          "start": [
            50.732,
            48.303
          ],
          "end": [
            35.837,
            64.599
          ]
        }
      ],
      "areas": [],
      "labels": [],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p32-9ed26d1b9c0e": {
      "version": 1,
      "id": "ocr-tb-02-p32-9ed26d1b9c0e",
      "title": "Reconstruction fig-3-3-v4",
      "description": "Single straight downward-sloping demand curve in price-quantity space, labelled Demand at its lower-right end. Dashed horizontal guides mark prices P3 (highest), P1 (middle) and P2 (lowest); dashed vertical guides drop from the curve to quantities Q3 (leftmost), Q1 (middle) and Q2 (rightmost). Outside the axes, two detached vertical arrows are printed left of the price axis, one pointing up and one pointing down. Below the quantity axis two detached horizontal arrows are printed, one pointing left and one pointing right. A detached diagonal arrow labelled Expansion points down-right above the curve, and the word Contraction is printed above the curve near the Q3 guide. No printed point markers and no shading.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity demanded",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.82
      },
      "curves": [
        {
          "id": "demand",
          "label": "Demand",
          "role": "demand",
          "shape": "linear",
          "labelPosition": [
            87.03448,
            14.96855
          ],
          "points": [
            [
              12,
              84.90566
            ],
            [
              75.72414,
              14.46541
            ]
          ]
        }
      ],
      "points": [
        {
          "id": "q3",
          "label": "",
          "curve": "demand",
          "x": 32.14138,
          "y": 62.64151,
          "xLabel": "Q3",
          "yLabel": "P3",
          "marker": false
        },
        {
          "id": "q1",
          "label": "",
          "curve": "demand",
          "x": 47.16207,
          "y": 46.03774,
          "xLabel": "Q1",
          "yLabel": "P1",
          "marker": false
        },
        {
          "id": "q2",
          "label": "",
          "curve": "demand",
          "x": 64.68621,
          "y": 26.66667,
          "xLabel": "Q2",
          "yLabel": "P2",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "q3",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "q1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "q2",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -12.75862,
            44.90566
          ],
          "end": [
            -12.75862,
            64.5283
          ]
        },
        {
          "start": [
            -11.03448,
            42.38994
          ],
          "end": [
            -11.03448,
            23.27044
          ]
        },
        {
          "start": [
            52.55172,
            46.16352
          ],
          "end": [
            65.37931,
            31.8239
          ]
        },
        {
          "start": [
            47.44828,
            -16.98113
          ],
          "end": [
            31.58621,
            -16.98113
          ]
        },
        {
          "start": [
            50.34483,
            -16.98113
          ],
          "end": [
            65.93103,
            -16.98113
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "Contraction",
          "x": 54.48276,
          "y": 63.27044
        },
        {
          "text": "Expansion",
          "x": 68.13793,
          "y": 46.41509
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p38-dbf9ceefccf0": {
      "version": 1,
      "id": "ocr-tb-02-p38-dbf9ceefccf0",
      "title": "Figure 4.4 Movements along the supply curve",
      "description": "Single upward-sloping supply curve with dashed guides at prices P2, P1 and P3 linking to quantities Q2, Q1 and Q3. Two printed arrows run alongside the curve: Expansion upward toward P3 and Contraction downward toward P2.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.303
      },
      "curves": [
        {
          "id": "supply",
          "label": "Supply",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              19.1,
              8
            ],
            [
              76.6,
              80.6
            ]
          ],
          "labelPosition": [
            77.3,
            87.5
          ]
        }
      ],
      "points": [
        {
          "id": "at-p2",
          "label": "",
          "curve": "supply",
          "x": 31.772176308539947,
          "y": 24,
          "xLabel": "Q2",
          "yLabel": "P2",
          "marker": false
        },
        {
          "id": "at-p1",
          "label": "",
          "curve": "supply",
          "x": 45.23636363636364,
          "y": 41,
          "xLabel": "Q1",
          "yLabel": "P1",
          "marker": false
        },
        {
          "id": "at-p3",
          "label": "",
          "curve": "supply",
          "x": 57.43333333333333,
          "y": 56.4,
          "xLabel": "Q3",
          "yLabel": "P3",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "at-p2",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "at-p1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "at-p3",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            44.32,
            46.98
          ],
          "end": [
            63.81,
            71.3
          ]
        },
        {
          "start": [
            47.83,
            35.65
          ],
          "end": [
            28.19,
            11.33
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "Expansion",
          "x": 41.2,
          "y": 63.1
        },
        {
          "text": "Contraction",
          "x": 53.6,
          "y": 18.1
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p38-d56f590a6670": {
      "version": 1,
      "id": "ocr-tb-02-p38-d56f590a6670",
      "title": "Reconstruction fig-4-5",
      "description": "Three parallel upward-sloping supply curves S3, S1 and S2 with two horizontal shift arrows pointing away from S1.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.55
      },
      "curves": [
        {
          "id": "s3",
          "label": "S3",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              7.5,
              6.3
            ],
            [
              40,
              77.5
            ]
          ]
        },
        {
          "id": "s1",
          "label": "S1",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              30.4,
              6.3
            ],
            [
              62.9,
              77.5
            ]
          ]
        },
        {
          "id": "s2",
          "label": "S2",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              51.9,
              6.3
            ],
            [
              84.4,
              77.5
            ]
          ]
        }
      ],
      "points": [],
      "guides": [],
      "arrows": [
        {
          "start": [
            40.9,
            39.4
          ],
          "end": [
            26.1,
            39.4
          ]
        },
        {
          "start": [
            50.3,
            39.4
          ],
          "end": [
            64.1,
            39.4
          ]
        }
      ],
      "areas": [],
      "labels": [],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p40-cc0157785d79": {
      "version": 1,
      "id": "ocr-tb-02-p40-cc0157785d79",
      "title": "Figure 5.3 Excess demand (shortage)",
      "description": "Falling demand D and rising supply S cross at equilibrium Pe. A dashed guide at the lower price P1 marks quantity supplied Qs and quantity demanded Qd; the gap between them is shaded green below the equilibrium and labelled Excess demand with a leftward arrow pointing into the shaded triangle.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.76
      },
      "curves": [
        {
          "id": "demand",
          "label": "D",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              22.475,
              83.2
            ],
            [
              62.205,
              6.4
            ]
          ],
          "labelPosition": [
            64.6,
            6.4
          ]
        },
        {
          "id": "supply",
          "label": "S",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              26.296,
              9.07
            ],
            [
              63.766,
              83.2
            ]
          ],
          "labelPosition": [
            66.6,
            85.6
          ]
        }
      ],
      "points": [
        {
          "id": "qs-p1",
          "label": "",
          "curve": "supply",
          "x": 32.91757021448806,
          "y": 22.17,
          "xLabel": "Qs",
          "marker": false
        },
        {
          "id": "qd-p1",
          "label": "",
          "curve": "demand",
          "x": 54.04689973958334,
          "y": 22.17,
          "xLabel": "Qd",
          "yLabel": "P1",
          "marker": false
        },
        {
          "id": "pe-eq",
          "label": "",
          "curve": "supply",
          "x": 43.35978740925304,
          "y": 42.82870191214113,
          "yLabel": "Pe",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "qs-p1",
          "axes": [
            "x"
          ]
        },
        {
          "point": "qd-p1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "pe-eq",
          "axes": [
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            61.22,
            30.24
          ],
          "end": [
            44.13,
            30.24
          ]
        }
      ],
      "areas": [
        {
          "id": "excess-demand",
          "role": "welfare",
          "points": [
            [
              32.91757021448806,
              22.17
            ],
            [
              54.04689973958334,
              22.17
            ],
            [
              43.35978740925304,
              42.82870191214113
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "Excess demand",
          "x": 76.9,
          "y": 31.2
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p40-29398a667ab2": {
      "version": 1,
      "id": "ocr-tb-02-p40-29398a667ab2",
      "title": "Figure 5.2 Excess supply (surplus)",
      "description": "Falling demand D and rising supply S cross at equilibrium Pe/Qe. A dashed guide at the higher price P1 marks quantity demanded Qd and quantity supplied Qs; the gap between them is shaded green and labelled Excess supply with a leftward arrow pointing into the shaded triangle.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.75
      },
      "curves": [
        {
          "id": "demand",
          "label": "D",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              20.1,
              89.3
            ],
            [
              64.1,
              4.5
            ]
          ],
          "labelPosition": [
            67.8,
            3.5
          ]
        },
        {
          "id": "supply",
          "label": "S",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              22.2,
              4.5
            ],
            [
              67.4,
              90.6
            ]
          ],
          "labelPosition": [
            70.3,
            92.1
          ]
        }
      ],
      "points": [
        {
          "id": "qd-p1",
          "label": "",
          "curve": "demand",
          "x": 32.38160377358491,
          "y": 65.63,
          "xLabel": "Qd",
          "marker": false
        },
        {
          "id": "qs-p1",
          "label": "",
          "curve": "supply",
          "x": 54.29147502903601,
          "y": 65.63,
          "xLabel": "Qs",
          "yLabel": "P1",
          "marker": false
        },
        {
          "id": "qe",
          "label": "",
          "curve": "demand",
          "x": 43.27248889961896,
          "y": 44.64029412073435,
          "xLabel": "Qe",
          "marker": false
        },
        {
          "id": "pe",
          "label": "",
          "curve": "supply",
          "x": 43.27248889961896,
          "y": 44.64029412073435,
          "yLabel": "Pe",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "qd-p1",
          "axes": [
            "x"
          ]
        },
        {
          "point": "qs-p1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "qe",
          "axes": [
            "x"
          ]
        },
        {
          "point": "pe",
          "axes": [
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            60.38,
            57.92
          ],
          "end": [
            43.31,
            57.92
          ]
        }
      ],
      "areas": [
        {
          "id": "excess-supply",
          "role": "welfare",
          "points": [
            [
              32.38160377358491,
              65.63
            ],
            [
              54.29147502903601,
              65.63
            ],
            [
              43.27248889961896,
              44.64029412073435
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "Excess supply",
          "x": 74.5,
          "y": 58.2
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p55-7251144e7569": {
      "version": 1,
      "id": "ocr-tb-02-p55-7251144e7569",
      "title": "Figure 7.5 The unit price elastic demand curve",
      "description": "Single curved demand line that is steep near the price axis and flattens as quantity rises, labelled Demand at its right-hand end. Dashed guides drop from the curve to the quantity axis and run across to the price axis at the two printed price levels, with the higher price labelled P2 above P1 and its quantity Q2 to the left of Q1. An upward arrow left of the price axis shows the rise from P1 to P2, and a long leftward arrow below the quantity axis shows the fall from Q1 to Q2. The origin is marked 0.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity demanded",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.46
      },
      "curves": [
        {
          "id": "demand",
          "label": "Demand",
          "role": "demand",
          "shape": "piecewise",
          "points": [
            [
              14.04,
              90.7
            ],
            [
              16.45,
              76.03
            ],
            [
              18.65,
              65.19
            ],
            [
              20.71,
              56.71
            ],
            [
              23.55,
              48.66
            ],
            [
              27.8,
              40.39
            ],
            [
              32.06,
              34.92
            ],
            [
              36.31,
              31.1
            ],
            [
              41.99,
              27.58
            ],
            [
              47.66,
              25.1
            ],
            [
              54.4,
              23.14
            ],
            [
              60.43,
              21.9
            ],
            [
              66.1,
              21.07
            ],
            [
              72.77,
              20.35
            ]
          ],
          "labelPosition": [
            83,
            21
          ]
        }
      ],
      "points": [
        {
          "id": "at-p1",
          "label": "",
          "curve": "demand",
          "x": 54.4,
          "y": 23.14,
          "xLabel": "Q₁",
          "yLabel": "P₁",
          "marker": false
        },
        {
          "id": "at-p2",
          "label": "",
          "curve": "demand",
          "x": 18.65,
          "y": 65.19,
          "xLabel": "Q₂",
          "yLabel": "P₂",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "at-p1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "at-p2",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -10.71,
            23.1
          ],
          "end": [
            -10.71,
            64.9
          ]
        },
        {
          "start": [
            54.33,
            -12.8
          ],
          "end": [
            18.72,
            -12.8
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "0",
          "x": 2.5,
          "y": 3.5
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p56-11a46fce16f6": {
      "version": 1,
      "id": "ocr-tb-02-p56-11a46fce16f6",
      "title": "Figure 7.6 PED along a linear demand curve (HL only)",
      "description": "Single straight downward-sloping demand line running from a filled dot on the price axis (PED = infinity) to a filled dot on the quantity axis (PED = 0). A third filled dot near the middle of the line marks PED = 1, with a dashed horizontal guide running back to the price axis label P-e and a dashed vertical guide dropping to the quantity axis label Q-e. Two short straight arrows lie just above the line, parallel to it: the upper one points up and left in the elastic segment beside the text PED greater than 1 (elastic); the lower one points down and right in the inelastic segment beside the text PED less than 1 (inelastic). The line is labelled Demand below its middle. Price axis is titled Price ($) and the horizontal axis Quantity demanded.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity demanded",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.55
      },
      "curves": [
        {
          "id": "demand",
          "label": "Demand",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              0,
              75.5
            ],
            [
              76.8,
              0
            ]
          ],
          "labelPosition": [
            53.3,
            5
          ]
        }
      ],
      "points": [
        {
          "id": "price-intercept",
          "label": "PED = ∞",
          "curve": "demand",
          "x": 0,
          "y": 75.5,
          "labelPosition": [
            13.1,
            77.5
          ],
          "marker": true
        },
        {
          "id": "unit-elastic",
          "label": "PED = 1",
          "curve": "demand",
          "x": 37,
          "y": 39.1263,
          "xLabel": "Qₑ",
          "yLabel": "Pₑ",
          "labelPosition": [
            47.1,
            40
          ],
          "marker": true
        },
        {
          "id": "quantity-intercept",
          "label": "PED = 0",
          "curve": "demand",
          "x": 76.8,
          "y": 0,
          "labelPosition": [
            86.2,
            4.8
          ],
          "marker": true
        }
      ],
      "guides": [
        {
          "point": "unit-elastic",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            28.58,
            52.99
          ],
          "end": [
            12.81,
            68.66
          ]
        },
        {
          "start": [
            47.63,
            33.99
          ],
          "end": [
            66.69,
            15.38
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "PED = > 1 (elastic)",
          "x": 41.1,
          "y": 61.4
        },
        {
          "text": "PED = < 1 (inelastic)",
          "x": 77.8,
          "y": 24.6
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p62-ec5577eeff3d": {
      "version": 1,
      "id": "ocr-tb-02-p62-ec5577eeff3d",
      "title": "Figure 8.1 The Engel curve for normal goods: luxuries",
      "description": "Schematic reconstruction of Figure 8.1: income on the vertical axis, quantity on the horizontal axis and a single gently upward-sloping straight line labelled Demand. Dashed guides mark Y1 with Q1 and Y2 with Q2, which lies well to the right of Q1, showing that an increase in income from Y1 to Y2 raises quantity demanded proportionately more for luxuries. Positions are illustrative, not measured values.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Income",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.28
      },
      "curves": [
        {
          "id": "engel-luxury",
          "label": "Demand",
          "role": "reference",
          "shape": "linear",
          "points": [
            [
              7,
              33
            ],
            [
              88,
              73
            ]
          ],
          "labelPosition": [
            94,
            76
          ]
        }
      ],
      "points": [
        {
          "id": "y1-q1",
          "label": "",
          "curve": "engel-luxury",
          "x": 31.3,
          "y": 45,
          "xLabel": "Q₁",
          "yLabel": "Y₁",
          "marker": false
        },
        {
          "id": "y2-q2",
          "label": "",
          "curve": "engel-luxury",
          "x": 53.575,
          "y": 56,
          "xLabel": "Q₂",
          "yLabel": "Y₂",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "y1-q1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "y2-q2",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -12,
            44
          ],
          "end": [
            -12,
            56
          ]
        },
        {
          "start": [
            30,
            -12
          ],
          "end": [
            52,
            -12
          ]
        }
      ],
      "areas": [],
      "labels": [],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p66-558dcbfad06d": {
      "version": 1,
      "id": "ocr-tb-02-p66-558dcbfad06d",
      "title": "Figure 9.3 Perfectly price inelastic supply",
      "description": "Perfectly price inelastic supply: one vertical supply line at quantity Qₑ, dashed horizontal guides at prices P₁ and P₂ running from the price axis to that line, and a separate upward arrow left of the price axis spanning the P₁ to P₂ range. Schematic layout taken from the source crop, not measured data.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity supplied",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.375
      },
      "curves": [
        {
          "id": "supply-qe",
          "label": "Supply",
          "role": "reference",
          "shape": "linear",
          "points": [
            [
              48.6,
              0
            ],
            [
              48.6,
              90.5
            ]
          ],
          "labelPosition": [
            57.5,
            87.3
          ]
        }
      ],
      "points": [
        {
          "id": "p2",
          "label": "",
          "curve": "supply-qe",
          "x": 48.6,
          "y": 65.2,
          "yLabel": "P₂",
          "marker": false
        },
        {
          "id": "p1",
          "label": "",
          "curve": "supply-qe",
          "x": 48.6,
          "y": 41,
          "yLabel": "P₁",
          "marker": false
        },
        {
          "id": "qe",
          "label": "",
          "curve": "supply-qe",
          "x": 48.6,
          "y": 0,
          "xLabel": "Qₑ",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "p2",
          "axes": [
            "y"
          ]
        },
        {
          "point": "p1",
          "axes": [
            "y"
          ]
        },
        {
          "point": "qe",
          "axes": [
            "x"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -10.2,
            43
          ],
          "end": [
            -10.2,
            64.1
          ]
        }
      ],
      "areas": [],
      "labels": [],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p66-a8a1ba5f9617": {
      "version": 1,
      "id": "ocr-tb-02-p66-a8a1ba5f9617",
      "title": "Figure 9.1 Price elastic supply",
      "description": "Price elastic supply: a straight upward-sloping supply line between the quantity and price axes, with dashed horizontal guides at P₁ and P₂ meeting the line and dashed vertical guides dropping to Q₁ and Q₂, plus one upward price arrow left of the price axis and one rightward quantity arrow below the quantity axis. Schematic layout taken from the source crop, not measured data.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity supplied",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.47
      },
      "curves": [
        {
          "id": "supply-elastic",
          "label": "Supply",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              7.1,
              41.9
            ],
            [
              73.8,
              72.4
            ]
          ],
          "labelPosition": [
            76.3,
            75.8
          ]
        }
      ],
      "points": [
        {
          "id": "q1-p1",
          "label": "",
          "curve": "supply-elastic",
          "x": 22.9,
          "y": 49.124887556221886,
          "xLabel": "Q₁",
          "yLabel": "P₁",
          "marker": false
        },
        {
          "id": "q2-p2",
          "label": "",
          "curve": "supply-elastic",
          "x": 56.3,
          "y": 64.39775112443778,
          "xLabel": "Q₂",
          "yLabel": "P₂",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "q1-p1",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "q2-p2",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            -10.6,
            49.5
          ],
          "end": [
            -10.6,
            63.8
          ]
        },
        {
          "start": [
            23.05,
            -14
          ],
          "end": [
            56.1,
            -14
          ]
        }
      ],
      "areas": [],
      "labels": [],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p71-dd2e04b485d6": {
      "version": 1,
      "id": "ocr-tb-02-p71-dd2e04b485d6",
      "title": "Impacts of a price ceiling on the residential rental property market",
      "description": "Rental market with demand D and supply S crossing at equilibrium P_e. A price ceiling at P_c holds rent below equilibrium: quantity supplied is S_1 and quantity demanded is D_1, leaving excess demand between them. The shaded triangle between the two curves above the ceiling, from S_1 and D_1 up to the equilibrium, is the welfare loss, and the detached arrow left of the rent axis marks the fall from P_e to P_c.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Rent ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.6
      },
      "curves": [
        {
          "id": "demand",
          "label": "D",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              9.1,
              87.7
            ],
            [
              65.4,
              9.3
            ]
          ],
          "labelPosition": [
            68,
            8
          ]
        },
        {
          "id": "supply",
          "label": "S",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              9.1,
              6.55
            ],
            [
              65.4,
              88.02
            ]
          ],
          "labelPosition": [
            68,
            90
          ]
        },
        {
          "id": "ceiling",
          "label": "Price  ceiling",
          "role": "reference",
          "shape": "linear",
          "points": [
            [
              0,
              26.08
            ],
            [
              65.2,
              26.08
            ]
          ],
          "labelPosition": [
            80,
            30
          ]
        }
      ],
      "points": [
        {
          "id": "equilibrium",
          "label": "",
          "curve": "demand",
          "x": 37.677876,
          "y": 47.904166,
          "yLabel": "P_e",
          "marker": false
        },
        {
          "id": "ceiling-supply",
          "label": "",
          "curve": "supply",
          "x": 22.596244,
          "y": 26.08,
          "xLabel": "S₁",
          "marker": false
        },
        {
          "id": "ceiling-demand",
          "label": "",
          "curve": "demand",
          "x": 53.350077,
          "y": 26.08,
          "xLabel": "D₁",
          "marker": false
        },
        {
          "id": "ceiling-price",
          "label": "",
          "curve": "ceiling",
          "x": 0,
          "y": 26.08,
          "yLabel": "P_c",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "equilibrium",
          "axes": [
            "y"
          ]
        },
        {
          "point": "ceiling-supply",
          "axes": [
            "x"
          ]
        },
        {
          "point": "ceiling-demand",
          "axes": [
            "x"
          ]
        },
        {
          "point": "ceiling-price",
          "axes": [
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            53.350077,
            18.73
          ],
          "end": [
            22.596244,
            18.73
          ]
        },
        {
          "start": [
            22.596244,
            18.73
          ],
          "end": [
            53.350077,
            18.73
          ]
        },
        {
          "start": [
            -14,
            47.84
          ],
          "end": [
            -14,
            26.47
          ]
        }
      ],
      "areas": [
        {
          "id": "welfare-loss",
          "role": "welfare",
          "points": [
            [
              22.596244,
              26.08
            ],
            [
              53.350077,
              26.08
            ],
            [
              37.677876,
              47.904166
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "Excess demand",
          "x": 39.9,
          "y": 11
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p71-134ec1c4f6d6": {
      "version": 1,
      "id": "ocr-tb-02-p71-134ec1c4f6d6",
      "title": "The welfare loss of a price ceiling",
      "description": "Demand D and supply S cross at equilibrium P_e. A price ceiling at P_2 holds the price below equilibrium, so quantity supplied is S_1 and quantity demanded is D_1, leaving excess demand between them. The shaded triangle between D and S from S_1 to the equilibrium quantity is the welfare loss, split by the P_e guide into B above and D below.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Quantity (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Price ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.6
      },
      "curves": [
        {
          "id": "demand",
          "label": "D",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              0,
              92
            ],
            [
              66,
              9
            ]
          ],
          "labelPosition": [
            68,
            8
          ]
        },
        {
          "id": "supply",
          "label": "S",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              0,
              7
            ],
            [
              66,
              94
            ]
          ],
          "labelPosition": [
            68,
            95
          ]
        },
        {
          "id": "ceiling",
          "label": "Price  ceiling",
          "role": "reference",
          "shape": "linear",
          "points": [
            [
              0,
              29.5
            ],
            [
              67,
              29.5
            ]
          ],
          "labelPosition": [
            82,
            33
          ]
        }
      ],
      "points": [
        {
          "id": "equilibrium",
          "label": "",
          "curve": "demand",
          "x": 33,
          "y": 50.5,
          "yLabel": "Pₑ",
          "marker": false
        },
        {
          "id": "ceiling-supply",
          "label": "",
          "curve": "demand",
          "x": 17.068966,
          "y": 70.534483,
          "xLabel": "S₁",
          "marker": false
        },
        {
          "id": "ceiling-demand",
          "label": "",
          "curve": "demand",
          "x": 49.698795,
          "y": 29.5,
          "xLabel": "D₁",
          "marker": false
        },
        {
          "id": "ceiling-price",
          "label": "",
          "curve": "ceiling",
          "x": 0,
          "y": 29.5,
          "yLabel": "P₂",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "equilibrium",
          "axes": [
            "y"
          ]
        },
        {
          "point": "ceiling-supply",
          "axes": [
            "x"
          ]
        },
        {
          "point": "ceiling-demand",
          "axes": [
            "x"
          ]
        },
        {
          "point": "ceiling-price",
          "axes": [
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            33.4,
            21.7
          ],
          "end": [
            17.07,
            21.7
          ]
        },
        {
          "start": [
            33.4,
            21.7
          ],
          "end": [
            49.7,
            21.7
          ]
        },
        {
          "start": [
            30.9,
            71.8
          ],
          "end": [
            26.6,
            51.8
          ]
        }
      ],
      "areas": [
        {
          "id": "welfare-loss",
          "role": "welfare",
          "points": [
            [
              17.068966,
              70.534483
            ],
            [
              33,
              50.5
            ],
            [
              17.068966,
              29.5
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "A",
          "x": 6.3,
          "y": 64
        },
        {
          "text": "B",
          "x": 22.2,
          "y": 58.6
        },
        {
          "text": "C",
          "x": 6.3,
          "y": 41.6
        },
        {
          "text": "D",
          "x": 20.3,
          "y": 42.7
        },
        {
          "text": "E",
          "x": 6.3,
          "y": 24.6
        },
        {
          "text": "Welfare loss",
          "x": 30.6,
          "y": 76.5
        },
        {
          "text": "Excess demand",
          "x": 33.5,
          "y": 14.5
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p81-09f78597b03b": {
      "version": 1,
      "id": "ocr-tb-02-p81-09f78597b03b",
      "title": "Figure 11.2 Positive externalities of consumption (of merit goods)",
      "description": "Single-panel costs-and-benefits/output diagram from TB-02 PDF viewer page 81. The vertical axis is 'Costs and benefits ($)' and the horizontal axis is 'Output (units)'. A rising line labelled 'S = MPC = MSC' crosses the downward line 'D = MPB' at Qe/Pe, the free-market equilibrium, and the higher downward line 'MSB' at Qopt/Popt, the social optimum. A green triangle between those quantities, bounded above by MSB, below by S and on the left by the dashed Qe guide, is the welfare loss, indicated by a pointer arrow from the 'Welfare loss' text. A double-headed vertical arrow between MSB and D = MPB right of Qopt is labelled 'Positive externality'. Dashed Popt/Pe and Qe/Qopt guides meet the axes, and the Qe guide continues up to the triangle's MSB vertex. No numeric scale or values are printed, so coordinates are uncalibrated layout units and no welfare magnitude is implied.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Output (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Costs and benefits ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.326
      },
      "curves": [
        {
          "id": "supply",
          "label": "S = MPC = MSC",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              14.0212,
              12.9825
            ],
            [
              78.836,
              81.2281
            ]
          ],
          "labelPosition": [
            79.5,
            85.96
          ]
        },
        {
          "id": "msb",
          "label": "MSB",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              16.4021,
              87.0175
            ],
            [
              78.0423,
              34.7368
            ]
          ],
          "labelPosition": [
            84.13,
            35.09
          ]
        },
        {
          "id": "mpb",
          "label": "D = MPB",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              10.1852,
              78.4211
            ],
            [
              61.9048,
              7.193
            ]
          ],
          "labelPosition": [
            75.53,
            5.26
          ]
        }
      ],
      "points": [
        {
          "id": "qe",
          "label": "",
          "curve": "mpb",
          "x": 38.7753,
          "y": 39.0469,
          "xLabel": "Qe",
          "yLabel": "Pe",
          "marker": false
        },
        {
          "id": "qopt",
          "label": "",
          "curve": "msb",
          "x": 54.0269,
          "y": 55.1058,
          "xLabel": "Qopt",
          "yLabel": "Popt",
          "marker": false
        },
        {
          "id": "qe-msb",
          "label": "",
          "curve": "msb",
          "x": 38.7753,
          "y": 68.0415,
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "qe",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "qopt",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "qe-msb",
          "axes": [
            "x"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            51.7196,
            69.2982
          ],
          "end": [
            43.5185,
            50.3509
          ]
        },
        {
          "start": [
            59.3915,
            10.6542
          ],
          "end": [
            59.3915,
            50.5557
          ]
        },
        {
          "start": [
            59.3915,
            50.5557
          ],
          "end": [
            59.3915,
            10.6542
          ]
        }
      ],
      "areas": [
        {
          "id": "welfare-loss",
          "role": "welfare",
          "points": [
            [
              38.7753,
              39.0469
            ],
            [
              54.0269,
              55.1058
            ],
            [
              38.7753,
              68.0415
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "Welfare loss",
          "x": 53.7,
          "y": 76.32
        },
        {
          "text": "Positive externality",
          "x": 70.9,
          "y": 31.58
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p81-ab30ed1681b5": {
      "version": 1,
      "id": "ocr-tb-02-p81-ab30ed1681b5",
      "title": "Figure 11.3 Positive externalities of production (of merit goods)",
      "description": "Single-panel costs-and-benefits/output diagram from TB-02 PDF viewer page 81. The vertical axis is 'Costs and benefits ($)' and the horizontal axis is 'Output (units)'. A downward-sloping line labelled 'D = MPB = MSB' crosses the upward line 'S = MPC' at Qe/Pe, the free-market equilibrium, and crosses the shallower upward line 'MSC' at Qopt/Popt, the social optimum. A green triangle between those quantities, bounded above by D = MPB = MSB, below by MSC and on the left by the dashed Qe guide, is the welfare loss, indicated by a pointer arrow from the 'Welfare loss' text below it. A double-headed vertical arrow between S = MPC and MSC right of Qe is labelled 'Positive externality'. Dashed Pe/Popt and Qe/Qopt guides meet the axes, and the Qe guide continues down through the triangle to the quantity axis. No numeric scale or values are printed, so coordinates are uncalibrated layout units and no welfare magnitude is implied.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Output (units)",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Costs and benefits ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.4308
      },
      "curves": [
        {
          "id": "demand",
          "label": "D = MPB = MSB",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              10.1225,
              82.6464
            ],
            [
              67.118,
              11.1354
            ]
          ],
          "labelPosition": [
            81.9471,
            20.2952
          ]
        },
        {
          "id": "supply",
          "label": "S = MPC",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              10.1225,
              19.725
            ],
            [
              51.2573,
              82.6598
            ]
          ],
          "labelPosition": [
            49.1941,
            88.9299
          ]
        },
        {
          "id": "msc",
          "label": "MSC",
          "role": "supply",
          "shape": "linear",
          "points": [
            [
              14.1199,
              11.0152
            ],
            [
              68.4075,
              59.3603
            ]
          ],
          "labelPosition": [
            80,
            60.15
          ]
        }
      ],
      "points": [
        {
          "id": "qe",
          "label": "",
          "curve": "demand",
          "x": 32.7183,
          "y": 54.2959,
          "xLabel": "Qe",
          "yLabel": "Pe",
          "marker": false
        },
        {
          "id": "qopt",
          "label": "",
          "curve": "demand",
          "x": 45.1731,
          "y": 38.6692,
          "xLabel": "Qopt",
          "yLabel": "Popt",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "qe",
          "axes": [
            "x",
            "y"
          ]
        },
        {
          "point": "qopt",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            27.7885,
            19.0037
          ],
          "end": [
            36.2992,
            35.7934
          ]
        },
        {
          "start": [
            47.1954,
            76.4452
          ],
          "end": [
            47.1954,
            40.4701
          ]
        },
        {
          "start": [
            47.1954,
            40.4701
          ],
          "end": [
            47.1954,
            76.4452
          ]
        }
      ],
      "areas": [
        {
          "id": "welfare-loss",
          "role": "welfare",
          "points": [
            [
              32.7183,
              54.2959
            ],
            [
              45.1731,
              38.6692
            ],
            [
              32.7183,
              27.5778
            ]
          ]
        }
      ],
      "labels": [
        {
          "text": "Welfare loss",
          "x": 19,
          "y": 5
        },
        {
          "text": "Positive externality",
          "x": 60.6,
          "y": 68.2657
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p102-c14e643d5832": {
      "version": 1,
      "id": "ocr-tb-02-p102-c14e643d5832",
      "title": "Long run profit maximization in perfect competition",
      "description": "Single-firm long-run diagram. A horizontal price line labelled D = AR = MR sits at price a. The U-shaped long-run average cost curve LRAC reaches its minimum at the intersection with the rising marginal cost curve MC, and the dashed guide from that point marks output Q*. A pointer labelled P = MC points to the intersection, where MC = MR and AR = AC, so the firm earns normal profit.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Output",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Costs and revenues ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.33
      },
      "curves": [
        {
          "id": "lr-ac",
          "label": "LRAC",
          "role": "cost",
          "shape": "piecewise",
          "labelPosition": [
            92.9,
            75.3
          ],
          "points": [
            [
              18.14,
              71.74
            ],
            [
              21.41,
              68.06
            ],
            [
              27.71,
              60.87
            ],
            [
              34.01,
              54.52
            ],
            [
              40.3,
              49.5
            ],
            [
              46.6,
              46.15
            ],
            [
              51.39,
              44.98
            ],
            [
              56.68,
              46.32
            ],
            [
              61.71,
              48.66
            ],
            [
              71.79,
              55.35
            ],
            [
              78.09,
              60.54
            ],
            [
              84.38,
              66.22
            ],
            [
              90.3,
              71.91
            ]
          ]
        },
        {
          "id": "mc",
          "label": "MC",
          "role": "cost",
          "shape": "piecewise",
          "labelPosition": [
            68,
            82.8
          ],
          "points": [
            [
              18.14,
              26.25
            ],
            [
              21.41,
              13.88
            ],
            [
              25.57,
              8.19
            ],
            [
              27.71,
              8.53
            ],
            [
              34.01,
              14.55
            ],
            [
              40.3,
              23.91
            ],
            [
              46.6,
              35.28
            ],
            [
              49.12,
              39.97
            ],
            [
              51.39,
              44.98
            ],
            [
              56.68,
              55.69
            ],
            [
              61.71,
              66.22
            ],
            [
              66.88,
              77.93
            ]
          ]
        },
        {
          "id": "price-line",
          "label": "D = AR = MR",
          "role": "reference",
          "shape": "linear",
          "labelPosition": [
            76.6,
            36.4
          ],
          "points": [
            [
              0,
              45
            ],
            [
              91.06,
              45
            ]
          ]
        }
      ],
      "points": [
        {
          "id": "q-star",
          "label": "",
          "curve": "lr-ac",
          "x": 51.39,
          "y": 44.98,
          "xLabel": "Q*",
          "yLabel": "a",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "q-star",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            44.2,
            58.2
          ],
          "end": [
            51.3,
            46.3
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "P = MC",
          "x": 43.3,
          "y": 64.4
        },
        {
          "text": "0",
          "x": 0,
          "y": 0
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    },
    "ocr-tb-02-p103-65ef66423289": {
      "version": 1,
      "id": "ocr-tb-02-p103-65ef66423289",
      "title": "Figure 14.8 Short run normal profit position for a monopolist",
      "description": "Single-firm cost and revenue diagram, reconstructed schematically from the TB-02 crop. A downward-sloping demand line is also the average revenue curve, with a steeper marginal revenue line below it. Marginal cost is U-shaped and cuts marginal revenue at output Q. Average cost is U-shaped and touches the demand line exactly at the price P above Q, so the firm earns only normal profit at that output. The source prints no numeric scale, so positions are illustrative layout units only.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Output",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Costs and revenues ($)",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.37
      },
      "curves": [
        {
          "id": "ar",
          "label": "D = AR",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              11.41,
              73
            ],
            [
              83.92,
              6.39
            ]
          ],
          "labelPosition": [
            92.61,
            6.04
          ]
        },
        {
          "id": "mr",
          "label": "MR",
          "role": "demand",
          "shape": "linear",
          "points": [
            [
              6.74,
              67.32
            ],
            [
              43.15,
              0
            ]
          ],
          "labelPosition": [
            52,
            3.2
          ]
        },
        {
          "id": "mc",
          "label": "MC",
          "role": "cost",
          "shape": "piecewise",
          "points": [
            [
              13.88,
              24.07
            ],
            [
              15.69,
              16.7
            ],
            [
              17.64,
              10.92
            ],
            [
              19.58,
              7.28
            ],
            [
              21.53,
              5.42
            ],
            [
              23.48,
              5.15
            ],
            [
              25.42,
              6.13
            ],
            [
              28.02,
              8.7
            ],
            [
              30.61,
              12.08
            ],
            [
              33.2,
              15.9
            ],
            [
              33.93,
              17.05
            ],
            [
              35.15,
              19.01
            ],
            [
              37.09,
              22.29
            ],
            [
              39.69,
              26.73
            ],
            [
              42.28,
              31.53
            ],
            [
              44.88,
              36.41
            ],
            [
              47.47,
              41.47
            ],
            [
              50.06,
              46.63
            ],
            [
              52.66,
              51.87
            ],
            [
              55.25,
              57.28
            ],
            [
              57.85,
              62.7
            ],
            [
              60.44,
              68.38
            ],
            [
              63.04,
              74.07
            ],
            [
              65.63,
              79.75
            ]
          ],
          "labelPosition": [
            66.41,
            84.19
          ]
        },
        {
          "id": "ac",
          "label": "AC",
          "role": "cost",
          "shape": "piecewise",
          "points": [
            [
              18.16,
              72.47
            ],
            [
              20.23,
              69.45
            ],
            [
              22.83,
              65.54
            ],
            [
              25.42,
              61.99
            ],
            [
              28.02,
              58.79
            ],
            [
              30.61,
              55.95
            ],
            [
              32.94,
              53.55
            ],
            [
              33.92,
              52.32
            ],
            [
              35.15,
              51.6
            ],
            [
              37.09,
              50.09
            ],
            [
              39.69,
              48.4
            ],
            [
              42.28,
              46.98
            ],
            [
              44.88,
              46
            ],
            [
              47.47,
              45.38
            ],
            [
              50.06,
              45.38
            ],
            [
              52.66,
              45.74
            ],
            [
              55.25,
              46.71
            ],
            [
              57.85,
              47.87
            ],
            [
              60.44,
              49.47
            ],
            [
              63.04,
              51.07
            ],
            [
              65.63,
              53.02
            ],
            [
              68.22,
              54.97
            ],
            [
              70.82,
              57.19
            ],
            [
              73.41,
              59.5
            ],
            [
              76.01,
              61.9
            ],
            [
              78.6,
              64.39
            ],
            [
              81.19,
              66.96
            ],
            [
              83.79,
              69.72
            ],
            [
              86.77,
              72.82
            ]
          ],
          "labelPosition": [
            87.61,
            77.09
          ]
        }
      ],
      "points": [
        {
          "id": "normal",
          "label": "",
          "curve": "ac",
          "x": 33.92,
          "y": 52.32,
          "xLabel": "Q",
          "yLabel": "P",
          "marker": false
        },
        {
          "id": "mrmc",
          "label": "",
          "curve": "mc",
          "x": 33.93,
          "y": 17.05,
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "normal",
          "axes": [
            "x",
            "y"
          ]
        }
      ],
      "arrows": [
        {
          "start": [
            40.08,
            61.99
          ],
          "end": [
            35.02,
            53.46
          ]
        },
        {
          "start": [
            44.36,
            14.56
          ],
          "end": [
            35.54,
            16.16
          ]
        }
      ],
      "areas": [],
      "labels": [
        {
          "text": "P = AR = AC",
          "x": 41.57,
          "y": 65.9
        },
        {
          "text": "MC = MR",
          "x": 55.38,
          "y": 14.74
        },
        {
          "text": "0",
          "x": 2,
          "y": 3.6
        }
      ],
      "review": {
        "status": "draft",
        "reviewer": null
      }
    }
  }
};
  globalThis.EconPublished ||= { packs: [], graphs: {} };
  EconPublished.packs.push(data.pack);
  Object.assign(EconPublished.graphs, data.graphs);
})();

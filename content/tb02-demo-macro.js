globalThis.EconDemoDraftGraphs = true;
/* TB-02 demo pack. Drafts awaiting human review. */
(() => {
  const data = {
  "pack": {
    "schemaVersion": 1,
    "id": "tb02-demo-macro",
    "title": "TB-02 demo: Macroeconomics",
    "cards": [
      {
        "id": "tb-02-p118-three-approaches",
        "revision": 4,
        "unit": "macro",
        "topic": "National income accounting",
        "title": "Income, output and expenditure approaches",
        "headline": "Output = income = expenditure.",
        "summary": "GDP measures domestic production, including foreign-owned firms. Add final output, factor incomes, or spending: C + I + G + (X − M). One firm's output becomes someone else's expenditure and generates incomes for the factors used in production.",
        "notes": "The three approaches are three views of the same circular flow: one person's spending is another's income and corresponds to output produced. GDP is defined by territory, so output of foreign multinationals inside the country is included, which distinguishes it from a measure based on residents' earnings abroad. Real-world discrepancies arise from inaccuracies and differences in data collection, not from a failure of the identity. Consumption is the single largest component of national expenditure, and investment here means firms' spending to increase capital stock, sometimes called gross fixed capital formation.",
        "takeaway": "Three methods measure the same annual production.",
        "caution": "GDP counts output produced within the country, including foreign firms' local output; it is not a measure of residents' incomes from anywhere.",
        "related": [
          "tb-02-p115-circular-flow"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 118
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p119-gdp-exclusions",
        "revision": 4,
        "unit": "macro",
        "topic": "National income accounting",
        "title": "Transfer payments and double counting",
        "headline": "GDP counts new final output.",
        "summary": "Exclude transfer payments: benefits and pensions pay for no current production. Count final goods and services once to avoid double counting. Counting both an intermediate input and the finished product would include the input's value twice and overstate production.",
        "notes": "A transfer payment moves purchasing power between people without adding to production, so counting it as government spending would overstate GDP; the spending it finances may still count when the recipient buys output. The final-output rule means intermediate sales within the production chain are excluded, and the retailer's sale contributes only its own value added. Both conventions belong to the expenditure approach, which otherwise sums consumption, investment, government spending and net exports. The circular flow on this page also states that equilibrium national income occurs when withdrawals equal injections and that Y = O = E.",
        "takeaway": "Government transfers are not government purchases.",
        "caution": "Government spending in GDP is not the same as all government payments to households.",
        "related": [
          "tb-02-p118-three-approaches"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 119
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p129-ad-shifts",
        "revision": 4,
        "unit": "macro",
        "topic": "Aggregate demand",
        "title": "What shifts the AD curve",
        "headline": "Spending changes shift aggregate demand.",
        "summary": "AD = C + I + G + X − M. More spending shifts AD1 right to AD2; less shifts it left. Higher confidence boosts C; higher interest rates can reduce C and I. A rightward shift means greater planned spending at each price level, holding other conditions constant.",
        "notes": "The shift is a change in planned spending at a given price level, not a movement along the curve. Consumption has six listed influences: consumer confidence, interest rates, wealth, income taxes, household indebtedness and expectations of the future price level. Confidence is low in a recession and high in a boom, so it moves with the cycle rather than independently of it. The page warns that GDP and AD are easily confused: GDP is the value of actual expenditure over the year, while AD is planned or expected expenditure for a given year. Neither figure prints a numeric scale or tick marks, so the diagrams show direction only, not the size of the shift.",
        "takeaway": "Price-level changes cause movement along AD.",
        "caution": "Do not treat a higher average price level as a reason for the AD curve to shift; that relationship is already drawn as the curve's slope.",
        "related": [
          "tb-02-p128-ad-curve",
          "tb-02-p128-investment-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 129
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p129-448707b91331"
      },
      {
        "id": "tb-02-p133-keynesian-as-sections",
        "revision": 4,
        "unit": "macro",
        "topic": "Aggregate supply",
        "title": "The three sections of the Keynesian AS curve",
        "headline": "Keynesian AS steepens as spare capacity runs out.",
        "summary": "Section 1: extra AD raises output only. Section 2, Y1 to Yf: output and prices rise. Section 3, at Yf: only prices rise. With unemployed resources, firms can expand production; near capacity, scarce inputs raise costs and prices.",
        "notes": "The figure shows one continuous AS curve with the flat section labelled 1, the rising section labelled 2 and the vertical section labelled 3. Dashed vertical guides drop from the two bends in the curve to Y1 and Yf on the real GDP axis; the vertical axis is the general price level. Keynesians argue the economy does not necessarily reach Yf even in the long run, and the page cites Spain's 2008-2014 recession and Japan's 1995-2007 slump, when nominal GDP fell by more than 18 per cent. Read the price effects section by section rather than applying one result to the whole curve. The page's terminology tip asks for 'Keynesian aggregate supply' rather than 'LRAS' for this curve, because it is not a long-run vertical supply curve.",
        "takeaway": "At full capacity, extra demand cannot raise real output.",
        "caution": "The output and price effect of an AD shift depends on which section the economy is in, so it is wrong to apply the section 1 result to the whole curve.",
        "related": [
          "tb-02-p131-spare-capacity",
          "tb-02-p132-as-views",
          "tb-02-p133-lras-vertical"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 133,
            "figure": "Figure 17.7"
          }
        ],
        "level": "common-core-provisional",
        "graphId": "ocr-tb-02-p133-bc27cc72022c"
      },
      {
        "id": "tb-02-p141-growth-definition",
        "revision": 4,
        "unit": "macro",
        "topic": "Economic growth",
        "title": "What economic growth measures",
        "headline": "Economic growth means rising real GDP.",
        "summary": "Measure the percentage increase in inflation-adjusted output over time. Higher output can improve material living standards; falling real GDP means negative growth. Growth compares output between periods, not how income is distributed. More production can coexist with unequal gains across households.",
        "notes": "Real GDP is the inflation-adjusted value of the goods and services produced within a country in a period, usually a year, so a rise in money GDP caused only by higher prices is not growth. Over the longer run, growth also depends on more or better factors of production, such as improved labour productivity or advances in technology, which push out the economy's production possibilities. The page lists growth first among the macroeconomic objectives; the standard-of-living claim is a general argument, while distributional and environmental limits of using GDP are treated separately in the course.",
        "takeaway": "Higher prices alone are not economic growth.",
        "caution": "A higher nominal GDP does not by itself establish economic growth; the effect of price changes must be removed first.",
        "related": [
          "tb-02-p120-nominal-real",
          "tb-02-p018-growth-two-routes"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 141
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p142-real-growth-rate",
        "revision": 4,
        "unit": "macro",
        "topic": "Economic growth",
        "title": "Adjusting a growth rate for inflation",
        "headline": "Real growth ≈ nominal growth − inflation.",
        "summary": "Nominal GDP growth includes price rises. With 5% nominal growth and 3% inflation, real growth is about 2%. The inflation adjustment separates changes in the amount produced from changes in the prices charged for that output.",
        "notes": "The subtraction is an approximation for small rates; a precise calculation deflates the GDP levels instead, dividing nominal GDP by a price index before comparing periods. Keep the units clear: the two percentages describe rates of change over the same period, not price levels. A country can post healthy nominal growth while real output barely moves if inflation is high, which is why comparisons of living standards over time use real growth.",
        "takeaway": "Subtracting rates gives an approximation.",
        "caution": "Nominal growth overstates real growth whenever prices are rising; treating 5 per cent money growth as 5 per cent more output is wrong.",
        "related": [
          "tb-02-p141-growth-definition",
          "tb-02-p120-nominal-real"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 142
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p146-low-unemployment-objective",
        "revision": 4,
        "unit": "macro",
        "topic": "Macroeconomic objectives",
        "title": "Why governments target low unemployment",
        "headline": "Low unemployment supports output and living standards.",
        "summary": "More jobs mean more income, spending and tax revenue, fewer benefit payments and less pressure for skilled workers to emigrate. Higher tax receipts and lower benefit spending give government more room to fund services such as education and healthcare.",
        "notes": "The arguments overlap rather than stack independently: higher employment raises income, which raises spending, tax revenue and output, so the growth and fiscal arguments share a mechanism. Treat the list as a set of channels to explain, not five separate proofs. The brain-drain point is the least general: it depends on how mobile skilled labour is and on whether good jobs exist domestically. Where you apply the objective to a real economy, name the channel you are using instead of asserting that all five follow automatically.",
        "takeaway": "Brain drain means losing skilled workers abroad.",
        "caution": "Do not claim low unemployment alone guarantees higher living standards. Growth can widen inequality and damage the environment, so the distribution and composition of the extra output still matter.",
        "related": [
          "tb-02-p146-unemployment-definition",
          "tb-02-p143-growth-living-standards"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 146
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p146-minimum-wage-real-wage-unemployment",
        "revision": 4,
        "unit": "macro",
        "topic": "Unemployment",
        "title": "Minimum wage and real wage unemployment",
        "headline": "A wage above equilibrium can create unemployment.",
        "summary": "Figure 19.1: DL = SL at We, with 15 million employed. At Wm, firms hire 10 million but 20 million offer labour. The wage floor prevents wages falling to clear the market, leaving more people seeking work than firms hire.",
        "notes": "Read the diagram in three steps. First find the free-market outcome: where DL and SL cross, at We and 15 million. Second, draw the binding minimum wage above it, at Wm. Third, follow Wm across to each curve: the demand curve gives 10 million jobs, the supply curve gives 20 million people seeking work, and the difference of 10 million is the unemployment the page shades between the dashed guides. Because the wage cannot fall to We, the labour market does not clear. The textbook prints lettered labels A to F around the wage bands but does not define them on the page, so read the outcome from the labelled curves and quantities rather than from the letters.",
        "takeaway": "Unemployment = labour supplied − labour demanded: 10 million.",
        "caution": "The diagram assumes a single competitive labour market and a minimum wage that actually binds. It is not evidence that every minimum wage raises unemployment in every labour market, and it does not model enforcement, coverage or employer responses.",
        "related": [
          "tb-02-p146-unemployment-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 146,
            "figure": "19.1"
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p152-cpi-base-year",
        "revision": 4,
        "unit": "macro",
        "topic": "Inflation",
        "title": "Reading a price index from its base year",
        "headline": "CPI compares consumer prices with a base of 100.",
        "summary": "115.2 means prices exceed the base year by 15.2%. A further 5% rise gives 120.96, or 20.96% above the base. Always compare two index values to measure inflation over a particular period; the base year fixes the reference point.",
        "notes": "Two arithmetic habits prevent most errors here. First, the index is always read relative to 100, so 115.2 is 15.2% above the base, not 115.2%. Second, successive percentage increases compound: multiplying 115.2 by 1.05 gives 120.96, which is not the same as adding five points. The page's example therefore produces 20.96% over the whole period, not 20%. When you are given an index and asked for the inflation rate between two years, use the percentage change between those two index values, and state the base-year convention when quoting a level.",
        "takeaway": "Inflation = percentage change in CPI, not its level.",
        "caution": "Do not report an index number as though it were a percentage change, and do not add percentage changes across periods. Compounding applies.",
        "related": [
          "tb-02-p152-inflation-definition",
          "tb-02-p152-cpi-weights"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 152
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p152-cpi-weights",
        "revision": 4,
        "unit": "macro",
        "topic": "Inflation",
        "title": "Why the CPI is weighted",
        "headline": "CPI weights reflect household spending patterns.",
        "summary": "Items bought in greater quantities or taking larger budget shares receive greater weight. Revise weights as household purchases change. A price rise in an item taking a large budget share matters more than the same rise in a minor purchase.",
        "notes": "A weighted index answers a different question from a simple average of prices: it tracks the cost of the basket households actually buy, so a big rise in a small item matters less than a modest rise in rent. Revision of the weights is what keeps the index representative, since a basket fixed for decades would overstate the importance of goods households have stopped buying. The page also reminds students that services belong in the basket: describing the CPI as a basket of goods alone leaves out part of the calculation. This page does not give the full index formula; the calculation practice concerns using quantities purchased as weights.",
        "takeaway": "Weights determine how much each price change affects CPI.",
        "caution": "Do not treat the CPI as an unweighted average of prices, or as a goods-only basket. Weights and services are both part of how it is built.",
        "related": [
          "tb-02-p152-cpi-base-year",
          "tb-02-p152-inflation-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 152
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p163-budget-deficit-versus-debt",
        "revision": 4,
        "unit": "macro",
        "topic": "Fiscal policy",
        "title": "Deficit is a flow, debt is a stock",
        "headline": "A deficit is a flow. Government debt is a stock.",
        "summary": "A budget deficit occurs when spending exceeds revenue: G > T. Borrowing to cover it adds to debt owed to domestic or foreign creditors. The deficit covers one period; the debt records outstanding borrowing accumulated over time.",
        "notes": "Keep the units straight. The deficit is measured per time period, so it is a flow: in a given year the government spent more than it collected. The debt is a stock measured at a point in time: what is still owed after earlier borrowing. The sentences are linked but not interchangeable, because a government can balance its budget today and still carry a large debt from earlier years, and it can repay part of the debt in a year when it avoids a deficit. The textbook gives pandemic support spending as an example of a deficit that increases national debt.",
        "takeaway": "A smaller deficit can still mean rising debt.",
        "caution": "Saying the debt 'fell because the deficit fell' confuses the flow with the stock. The debt falls only when borrowing is repaid or retired.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 163
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p163-debt-to-gdp-ratio",
        "revision": 4,
        "unit": "macro",
        "topic": "Fiscal policy",
        "title": "Debt measured against GDP",
        "headline": "Debt-to-GDP measures debt relative to the economy.",
        "summary": "Government debt ÷ annual GDP × 100. A higher ratio indicates a larger debt burden relative to national output. The same amount of debt represents a heavier burden in a smaller economy than in a larger one.",
        "notes": "The ratio is a comparison of a stock with an annual flow, so it answers a different question from the absolute debt figure. A debt of a given size is a lighter burden in an economy that produces more income each year, and the same debt becomes harder to service if national income falls. That is why the textbook uses the ratio as the test of affordability and sustainability rather than the debt figure alone.",
        "takeaway": "The ratio can fall through lower debt or higher GDP.",
        "caution": "A rising debt-to-GDP ratio is not automatically a crisis: it can reflect either faster borrowing or a shrinking economy, and the two call for different responses.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 163
          }
        ],
        "level": "hl-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p166-conflicting-macro-objectives",
        "revision": 4,
        "unit": "macro",
        "topic": "Macroeconomic objectives",
        "title": "Objectives that pull against each other",
        "headline": "Macroeconomic objectives can conflict.",
        "summary": "Growth and low unemployment can increase inflation. Growth can also damage the environment or widen income inequality. For example, stimulating spending may create jobs but push up prices near full employment. Governments must prioritise objectives according to economic conditions.",
        "notes": "Read the list as a set of trade-offs rather than a claim that growth is bad. Each pair uses the same instrument, growth or demand, to pursue one aim while making another harder: faster growth supports employment but strains prices, resources and the distribution of the gains. Prioritising is therefore a policy decision about which cost the government is willing to accept now, not a technical solution that removes the conflict. The page states the choice without ranking the objectives for the government.",
        "takeaway": "Governments must weigh trade-offs between objectives.",
        "caution": "A trade-off between objectives is a potential conflict, not a law: the next page shows demand and supply can both rise, so growth and low inflation are not always incompatible.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 166
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p166-unemployment-inflation-two-channels",
        "revision": 4,
        "unit": "macro",
        "topic": "Macroeconomic objectives",
        "title": "Why low unemployment strains prices",
        "headline": "Near full employment, inflation pressure rises.",
        "summary": "Demand-pull: AD outpaces output capacity. Cost-push: firms compete for scarce skilled workers, raising wages and production costs. The first channel comes from spending pressure; the second comes from rising production costs as labour becomes harder to recruit.",
        "notes": "The two channels start from the same labour-market improvement but work differently. In the demand-pull case the pressure comes from spending: output is already near capacity, so extra demand is competed for through prices rather than met by extra output. In the cost-push case the pressure comes from costs: with unemployment low, firms must bid for scarce skilled workers, and higher wages are passed on as higher prices. That is why the low-unemployment objective can pull against the low-inflation objective even when demand growth is not the only cause.",
        "takeaway": "Watch both spending pressure and wage costs.",
        "caution": "Wage inflation here is a cost-push mechanism, not proof that workers caused inflation; the trigger is firms competing for scarce skilled labour.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 166
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p171-inequality-dimensions",
        "revision": 4,
        "unit": "macro",
        "topic": "Inequality",
        "title": "Where income gaps appear",
        "headline": "Inequality concerns the distribution of income and wealth.",
        "summary": "Compare shares across regions, sexes, ages, ethnicities, occupations and countries. A minority may receive a disproportionate share of income. Two countries with similar average incomes can have very different distributions, so averages alone cannot show who receives the gains.",
        "notes": "The comparison is the content of the measure: inequality is not only a single national number but a set of gaps between identified groups, and the same country can look more or less unequal depending on which comparison is made. Unequal distribution of wealth is the second part, covering imbalances in the spread of a country's assets, which are defined as land, buildings, capital resources, savings and financial holdings. Keeping the two parts separate matters because income can be earned while wealth is held, so a group can be close on one measure and far apart on the other.",
        "takeaway": "Measure income and asset ownership separately.",
        "caution": "A national income distribution can hide wide gaps between regions or groups, so one average figure is not evidence of equal treatment.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 171
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p171-inequality-impacts",
        "revision": 4,
        "unit": "macro",
        "topic": "Inequality",
        "title": "Why inequality is a policy problem",
        "headline": "High inequality can deepen poverty and slow growth.",
        "summary": "Unequal incomes can increase household debt and political unrest, with social and economic costs. Households on low incomes may struggle to maintain consumption, while wide gaps can weaken social cohesion and increase pressure for redistribution.",
        "notes": "The three named impacts show why inequality is treated as more than a distributional detail. Households borrowing more to keep up can carry rising debt; political unrest signals strain in the social settlement; slower GDP growth means the economy loses output as well as fairness. The page then draws the poverty link: these consequences push more people below the poverty line, which reinforces the case for policy. That is a stated tendency, not a claim that every unequal country will follow the same path.",
        "takeaway": "Inequality affects stability as well as living standards.",
        "caution": "The page states a tendency and lists examples; it does not claim that inequality mechanically produces unrest or that growth alone always reduces poverty.",
        "related": [],
        "sources": [
          {
            "id": "TB-02",
            "page": 171
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p184-goals-and-transmission",
        "revision": 4,
        "unit": "macro",
        "topic": "Monetary policy",
        "title": "Five goals and how a rate cut reaches them",
        "headline": "Monetary policy influences spending through interest rates.",
        "summary": "Central banks seek stable prices, low unemployment, smoother growth and external balance. Higher rates restrain borrowing and spending; lower rates stimulate them. Central banks may raise rates during a boom and lower them when growth weakens, depending on inflation pressure.",
        "notes": "The transmission route on the page runs through borrowing costs. Lower interest rates cut borrowing costs for households and firms, which raises consumption and investment, lifts aggregate demand and should reduce unemployment as real GDP rises. The same lever is used in reverse: higher rates during a boom reduce inflationary pressure, especially near or at full employment. The remaining goals follow from stability, since consumers and firms favour a climate of certainty when investing in physical and human capital. External balance is the odd one out, because it works through the exchange rate rather than through domestic demand alone.",
        "takeaway": "Borrowing costs transmit rate changes to aggregate demand.",
        "caution": "The goals can pull against each other, and the page describes intended channels rather than guaranteed outcomes.",
        "related": [
          "tb-02-p184-interest-rates-and-money-supply"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 184
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p184-interest-rates-and-money-supply",
        "revision": 4,
        "unit": "macro",
        "topic": "Monetary policy",
        "title": "Two prices and a quantity",
        "headline": "Interest is the cost of borrowing and return on saving.",
        "summary": "The money supply measures money circulating in the economy, including cash and bank deposits. Banks expand deposits through lending. A higher interest rate makes borrowing more expensive and saving more attractive, influencing spending decisions.",
        "notes": "The interest rate is described as a price, and it has two faces: a cost to a borrower and a reward to a saver. A change in the rate therefore moves households and firms in two directions at once, which is the channel through which monetary policy reaches spending. The money supply is broader than cash in circulation, because loans and savings deposits at commercial banks are counted too. That breadth connects the definition to credit creation, where lending by commercial banks adds to the quantity of money.",
        "takeaway": "Interest is a rate; money supply is a quantity.",
        "caution": "The money supply is not just banknotes and coins; deposits and loans at commercial banks are included.",
        "related": [
          "tb-02-p184-monetary-policy-definition"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 184
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p192-direct-versus-indirect-tax",
        "revision": 4,
        "unit": "macro",
        "topic": "Fiscal policy",
        "title": "Taxes on income and taxes on spending",
        "headline": "Direct taxes target income and wealth; indirect taxes target spending.",
        "summary": "Direct: income tax, inheritance tax and corporation tax. Indirect: taxes on sales such as petrol, alcohol and cigarettes. Direct taxes apply to the person or firm's income or assets; indirect taxes apply when people buy goods and services.",
        "notes": "The distinction is about the base the tax is levied on, not about who finally bears the cost. The chapter's examples place wages, inheritance and company profits on the direct side and purchases of goods and services on the indirect side. Indirect taxes on imports are also the fiscal tool the chapter links to the external balance.",
        "takeaway": "Identify what the government taxes.",
        "caution": "Both are taxes, but only the indirect kind is levied on expenditure.",
        "related": [
          "tb-02-p192-government-revenue-sources",
          "tb-02-p194-external-balance"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 192
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p192-fiscal-policy-definition",
        "revision": 4,
        "unit": "macro",
        "topic": "Fiscal policy",
        "title": "Taxing and spending to steer demand",
        "headline": "Fiscal policy uses taxation and government spending.",
        "summary": "Expansionary policy raises AD; contractionary policy reduces it. Governments use these tools to influence growth, employment and inflation. Raising spending or cutting taxes can stimulate demand; reducing spending or raising taxes can restrain it, ceteris paribus.",
        "notes": "The chapter's two aims for the instrument are growth and stability, and it adds a redistributive use: taxation can shift income and wealth to improve overall standards of living. The demand-side label is the key distinction from supply-side policy, which works on productive capacity instead. The same page defines the expansionary and contractionary directions in terms of the direction of aggregate demand, not in terms of the size of the budget balance.",
        "takeaway": "Fiscal policy works through the government budget.",
        "caution": "It is taxation and government expenditure together, not taxation alone.",
        "related": [
          "tb-02-p192-government-revenue-sources",
          "tb-02-p193-fiscal-goals"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 192
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p201-capacity-shifts",
        "revision": 4,
        "unit": "macro",
        "topic": "Supply-side policies",
        "title": "Two diagrams for one capacity gain",
        "headline": "More productive capacity shifts LRAS right and PPC outward.",
        "summary": "LRAS1 to LRAS2 raises Yf1 to Yf2; unchanged AD lowers PL1 to PL2. PPC1 to PPC2 expands feasible output from A to B. The economy can produce more with its available resources and technology, rather than just using existing capacity more fully.",
        "notes": "The two diagrams show the same idea at different levels of aggregation. The LRAS panel keeps aggregate demand fixed, so a rightward shift of the vertical supply line lowers the price level. The goods-and-services panel shows the trade-off between goods and services, with axes Goods and Services; A is on the inner curve and B on the outer curve, with dashed guides to x1/y1 and x2/y2. Neither diagram shows the policy instrument itself, only the capacity change it produces.",
        "takeaway": "Both diagrams show higher potential output.",
        "caution": "A move from A to B is a capacity gain, not a movement along one PPC.",
        "related": [
          "tb-02-p201-supply-side-policy-definition",
          "tb-02-p195-monetarist-critique"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 201,
            "figure": "26.1"
          },
          {
            "id": "TB-02",
            "page": 201,
            "figure": "26.2"
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      },
      {
        "id": "tb-02-p201-supply-side-goals",
        "revision": 4,
        "unit": "macro",
        "topic": "Goals of supply-side policy",
        "title": "Five aims of supply-side policy",
        "headline": "Supply-side policy improves productive capacity.",
        "summary": "Goals: long-term growth, competition and efficiency, labour-market flexibility, lower inflation and stronger incentives to innovate. Policies target the economy's ability to produce, rather than simply boosting current spending. Greater efficiency can help firms compete in international markets.",
        "notes": "The goals are connected rather than independent. More competition and lower labour costs can reduce inflation and improve competitiveness; innovation incentives can raise capacity and growth. The first goal is the one the chapter illustrates with the two capacity figures, because capacity growth is the common thread. The list is the chapter's framing, not a claim that a single policy serves the five goals equally.",
        "takeaway": "Better capacity and lower costs support competitiveness.",
        "caution": "Reducing inflation through supply-side measures is not the same mechanism as reducing demand.",
        "related": [
          "tb-02-p201-supply-side-policy-definition",
          "tb-02-p193-fiscal-policy-goals"
        ],
        "sources": [
          {
            "id": "TB-02",
            "page": 201
          }
        ],
        "level": "common-core-provisional",
        "graphId": null
      }
    ]
  },
  "graphs": {
    "ocr-tb-02-p129-448707b91331": {
      "version": 1,
      "id": "ocr-tb-02-p129-448707b91331",
      "title": "Figure 17.3 Leftwards shift of the aggregate demand curve",
      "description": "Single-panel aggregate-demand diagram from TB-02 PDF viewer page 129: an upward-pointing vertical axis labelled 'Average price level' and a rightward-pointing horizontal axis labelled 'Real GDP'. Two parallel downward-sloping blue straight lines, AD1 on the right and AD2 on the left, represent a leftward (inward) shift of aggregate demand. A short detached horizontal black arrow between the two lines at mid-height points left from AD1 towards AD2. The source prints no ticks, numeric values, dashed guides, dot markers or shading, so positions are illustrative schematic layout only.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Real GDP",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "Average price level",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.58
      },
      "curves": [
        {
          "id": "ad1",
          "label": "AD₁",
          "role": "demand",
          "points": [
            [
              28,
              89.2
            ],
            [
              83.5,
              15.8
            ]
          ],
          "shape": "linear",
          "labelPosition": [
            90.5,
            18.3
          ]
        },
        {
          "id": "ad2",
          "label": "AD₂",
          "role": "demand",
          "points": [
            [
              3.9,
              85
            ],
            [
              59,
              11.8
            ]
          ],
          "shape": "linear",
          "labelPosition": [
            66.5,
            12.4
          ]
        }
      ],
      "points": [],
      "guides": [],
      "arrows": [
        {
          "start": [
            53.5,
            50.3
          ],
          "end": [
            33.5,
            50.3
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
    "ocr-tb-02-p133-bc27cc72022c": {
      "version": 1,
      "id": "ocr-tb-02-p133-bc27cc72022c",
      "title": "Figure 17.7 The Keynesian AS curve (Keynesian view)",
      "description": "Single-panel Keynesian aggregate supply diagram from TB-02 PDF viewer page 133. One AS curve has three printed parts: a flat horizontal stretch at low output labelled 1, a rising curved stretch labelled 2, and a vertical stretch at potential output labelled 3. Dashed vertical guides from the curve down to the horizontal axis are labelled Y1 at the end of the flat stretch and Yf at the foot of the vertical stretch. Vertical axis: General price level. Horizontal axis: Real GDP. Schematic layout only; the source prints no numbers, ticks or gridlines.",
      "coordinateMode": "schematic",
      "axes": {
        "x": {
          "label": "Real GDP",
          "min": 0,
          "max": 100
        },
        "y": {
          "label": "General price level",
          "min": 0,
          "max": 100
        },
        "aspectRatio": 1.48
      },
      "curves": [
        {
          "id": "as",
          "label": "AS",
          "role": "reference",
          "shape": "piecewise",
          "points": [
            [
              3.8,
              17.9
            ],
            [
              15,
              17.9
            ],
            [
              31.6,
              17.9
            ],
            [
              35,
              18.2
            ],
            [
              40.5,
              20.5
            ],
            [
              46,
              24
            ],
            [
              52,
              29.5
            ],
            [
              57,
              35
            ],
            [
              61,
              40.5
            ],
            [
              64,
              44.5
            ],
            [
              66.6,
              48.6
            ],
            [
              66.6,
              55
            ],
            [
              66.6,
              65
            ],
            [
              66.6,
              77.8
            ]
          ],
          "labelPosition": [
            65,
            84
          ]
        }
      ],
      "points": [
        {
          "id": "y1",
          "label": "",
          "curve": "as",
          "x": 31.6,
          "y": 17.9,
          "xLabel": "Y1",
          "marker": false
        },
        {
          "id": "yf",
          "label": "",
          "curve": "as",
          "x": 66.6,
          "y": 48.6,
          "xLabel": "Yf",
          "marker": false
        }
      ],
      "guides": [
        {
          "point": "y1",
          "axes": [
            "x"
          ]
        },
        {
          "point": "yf",
          "axes": [
            "x"
          ]
        }
      ],
      "arrows": [],
      "areas": [],
      "labels": [
        {
          "text": "1",
          "x": 17.3,
          "y": 21.8
        },
        {
          "text": "2",
          "x": 44.6,
          "y": 34.5
        },
        {
          "text": "3",
          "x": 62.5,
          "y": 62.3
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

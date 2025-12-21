// src/lessons.js


export const screens = [
  // MONEY FOUNDATIONS (Lessons 1-20)
  { title: "Money isn't a score.", body: ["It doesn't measure intelligence.", "It doesn't measure worth.", "Your value as a person is separate from your bank account."], type: "lesson", time: 2 },
  { title: "Money is a tool.", body: ["Like a map or a phone.", "Helpful if you know how it works.", "It enables choices and opportunities."], type: "lesson", time: 2 },
  { title: "Track your spending", body: ["Know where your money goes.", "Use simple apps or a notebook.", "Small awareness makes a big difference."], type: "lesson", time: 3 },
  { title: "Budgeting basics", body: ["Plan your income and expenses.", "Prioritize needs over wants.", "A budget is permission to spend, not restriction."], type: "lesson", time: 3 },
  { title: "Emergency fund", body: ["Save a little each month.", "Start with $100, then grow to $1,000.", "Aim for 3-6 months of expenses eventually."], type: "lesson", time: 2 },
  { title: "The power of no", body: ["Saying no to small purchases adds up.", "Every 'no' is a 'yes' to your future.", "Practice declining peer pressure spending."], type: "lesson", time: 3 },
  { title: "Your money mindset", body: ["How you think about money shapes your reality.", "Scarcity vs abundance thinking.", "Money skills are learnable, not innate talent."], type: "lesson", time: 3 },
  { title: "Needs vs wants", body: ["Ask: Do I really need this?", "Wait 24-48 hours before buying wants.", "Needs: food, shelter, healthcare. Everything else is negotiable."], type: "lesson", time: 3 },
  { title: "The latte factor myth", body: ["Small purchases matter, but don't obsess.", "Focus on big wins: housing, cars, subscriptions.", "$5 lattes won't make or break you—car payments will."], type: "lesson", time: 3 },
  { title: "Pay yourself first", body: ["Save before spending.", "Treat savings like a mandatory bill.", "Automate it so you never see the money."], type: "lesson", time: 2 },
  { title: "The 50/30/20 rule", body: ["50% needs, 30% wants, 20% savings.", "Adjust based on your situation.", "It's a guideline, not a strict law."], type: "lesson", time: 3 },
  { title: "Zero-based budgeting", body: ["Give every dollar a job.", "Income minus expenses equals zero.", "Popular method: envelope system."], type: "lesson", time: 3 },
  { title: "Track net worth", body: ["Assets minus liabilities.", "Shows your financial progress.", "Update quarterly, not daily."], type: "lesson", time: 2 },
  { title: "Money automation", body: ["Set up automatic transfers.", "Bills, savings, investments.", "Reduces decision fatigue."], type: "lesson", time: 3 },
  { title: "Financial goals matter", body: ["Short-term: 1–6 months.", "Long-term: years ahead.", "Write them down. Review monthly."], type: "lesson", time: 3 },
  { title: "The comparison trap", body: ["Stop comparing to others.", "You don't know their debt, stress, or reality.", "Run your own race."], type: "lesson", time: 2 },
  { title: "Financial literacy isn't taught", body: ["Schools don't teach this.", "It's not your fault you don't know.", "But it's your responsibility to learn."], type: "lesson", time: 2 },
  { title: "Start now, not later", body: ["Waiting costs you compound growth.", "Small actions today = big results later.", "Perfect is the enemy of good."], type: "lesson", time: 2 },
  { title: "Money and relationships", body: ["Talk about money with your partner.", "Financial infidelity destroys relationships.", "Align on values, not just numbers."], type: "lesson", time: 3 },
  { title: "Your financial why", body: ["Why do you want financial stability?", "Freedom? Security? Family? Travel?", "Your 'why' fuels discipline."], type: "lesson", time: 3 },
  
  // QUIZ: Foundations
  { 
    title: "Quick Check: Money Foundations", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "What is money primarily?", options: ["A score of your worth", "A tool for exchange", "A status symbol"], correct: 1, explanation: "Money is a tool that helps you exchange value and achieve your goals, not a measure of your worth as a person." },
      { q: "What should you track regularly?", options: ["Only your income", "Your spending patterns", "Your friends' spending"], correct: 1, explanation: "Tracking your spending helps you understand where your money goes and make better financial decisions." },
      { q: "Pay yourself first means?", options: ["Buy treats first", "Save before spending", "Pay bills late"], correct: 1, explanation: "Paying yourself first means prioritizing savings by setting money aside before spending on other things." }
    ]
  },

  // DEBT MANAGEMENT (Lessons 22-35)
  { title: "Good debt vs bad debt", body: ["Good debt: builds wealth (education, home, business).", "Bad debt: loses value (credit cards, car loans).", "Minimize bad debt, use good debt strategically."], type: "lesson", time: 3 },
  { title: "Credit card basics", body: ["Only spend what you can pay in full.", "Carrying a balance costs you 15-25% interest.", "Pay on time. Every time."], type: "lesson", time: 3 },
  { title: "Understanding APR", body: ["Annual Percentage Rate = cost of borrowing.", "18% APR on $1,000 = $180/year in interest.", "Lower is always better."], type: "lesson", time: 3 },
  { title: "Minimum payments trap", body: ["Paying minimums keeps you in debt forever.", "$5,000 at 18% APR takes 15+ years to pay off.", "Always pay more than the minimum."], type: "lesson", time: 3 },
  { title: "Debt avalanche method", body: ["Pay off highest interest rate first.", "Mathematically optimal approach.", "Saves the most money long-term."], type: "lesson", time: 3 },
  { title: "Debt snowball method", body: ["Pay off smallest balance first.", "Psychological wins keep you motivated.", "Behavior often trumps math."], type: "lesson", time: 3 },
  { title: "Avoid payday loans", body: ["Interest rates of 300-400% APR.", "Designed to trap you in debt cycles.", "Explore alternatives: local banks, credit unions, family."], type: "lesson", time: 3 },
  { title: "Student loan strategy", body: ["Understand your interest rates.", "Federal loans have more protections than private.", "Consider income-driven repayment plans."], type: "lesson", time: 4 },
  { title: "Credit scores explained", body: ["Range: 300-850.", "Payment history (35%) is biggest factor.", "Check your score free annually at annualcreditreport.com."], type: "lesson", time: 3 },
  { title: "Building credit from zero", body: ["Start with a secured credit card.", "Become authorized user on family member's card.", "Pay everything on time, every time."], type: "lesson", time: 3 },
  { title: "Credit utilization ratio", body: ["Use less than 30% of available credit.", "Lower is better for your score.", "$300 balance on $1,000 limit = 30%."], type: "lesson", time: 3 },
  { title: "Debt consolidation", body: ["Combine multiple debts into one payment.", "Can lower interest rate.", "Doesn't eliminate debt, just restructures it."], type: "lesson", time: 3 },
  { title: "Balance transfer cards", body: ["0% APR for 12-18 months.", "Pay off balance before promo ends.", "Watch for transfer fees (typically 3-5%)."], type: "lesson", time: 3 },
  { title: "When to negotiate debt", body: ["Call creditors when struggling.", "Many will work with you on hardship programs.", "Be honest about your situation."], type: "lesson", time: 3 },
  
  // QUIZ: Debt Management
  { 
    title: "Quick Check: Debt Management", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "What's the debt avalanche method?", options: ["Pay smallest debt first", "Pay highest interest first", "Pay newest debt first"], correct: 1, explanation: "The debt avalanche method targets the highest interest rate debt first, saving you the most money over time." },
      { q: "Good credit utilization is:", options: ["Under 30%", "50-60%", "90-100%"], correct: 0, explanation: "Keeping credit utilization below 30% of your available credit helps maintain a healthy credit score." },
      { q: "Minimum credit card payments:", options: ["Pay off debt quickly", "Keep you in debt longer", "Are the best strategy"], correct: 1, explanation: "Minimum payments are designed to keep you in debt as long as possible, maximizing interest charges." }
    ]
  },

  // SAVING & INVESTING (Lessons 37-60)
  { title: "Emergency fund first", body: ["Before investing heavily, build emergency savings.", "This foundation prevents debt when life happens.", "Start with $500, then $1,000, then 3-6 months expenses."], type: "lesson", time: 3 },
  { title: "High-yield savings accounts", body: ["Earn 4-5% vs 0.01% at big banks.", "FDIC insured up to $250,000.", "Online banks typically offer best rates."], type: "lesson", time: 3 },
  { title: "Understand inflation", body: ["Money loses purchasing power over time.", "Average: 2-3% annually.", "Investing helps your money beat inflation."], type: "lesson", time: 3 },
  { title: "Compound interest explained", body: ["Interest earned on your interest.", "Money grows exponentially, not linearly.", "$1,000 at 7% = $2,000 in 10 years, $4,000 in 20 years."], type: "lesson", time: 3 },
  { title: "Start investing early", body: ["Time is your biggest advantage.", "Age 25-65 investing $100/month at 7% = $240,000.", "Age 35-65 same amount = $120,000.", "Start now."], type: "lesson", time: 3 },
  { title: "Stock market basics", body: ["Stocks = ownership shares in companies.", "Historically returns ~10% annually long-term.", "Short-term: volatile. Long-term: relatively reliable."], type: "lesson", time: 3 },
  { title: "Bonds explained", body: ["Loans to governments or companies.", "Lower risk, lower returns than stocks.", "Good diversification tool."], type: "lesson", time: 3 },
  { title: "Index funds", body: ["Own hundreds of companies at once.", "Low fees (0.03-0.20% annually).", "Warren Buffett recommends them for most people."], type: "lesson", time: 3 },
  { title: "ETFs vs Mutual Funds", body: ["ETFs: trade like stocks, typically lower fees.", "Mutual funds: actively managed, higher fees.", "Most people should choose low-cost ETFs."], type: "lesson", time: 3 },
  { title: "Dollar-cost averaging", body: ["Invest same amount regularly (like $100/month).", "Buy more shares when prices low, fewer when high.", "Reduces market timing risk."], type: "lesson", time: 3 },
  { title: "401(k) basics", body: ["Employer-sponsored retirement account.", "Contributions lower your taxable income now.", "Many employers match contributions—free money!"], type: "lesson", time: 3 },
  { title: "Employer match is free money", body: ["If employer matches 5%, contribute at least 5%.", "That's a 100% instant return on investment.", "Never leave employer match on the table."], type: "lesson", time: 2 },
  { title: "Roth vs Traditional IRA", body: ["Roth: pay taxes now, withdraw tax-free in retirement.", "Traditional: tax deduction now, pay taxes later.", "Roth typically better for young people."], type: "lesson", time: 4 },
  { title: "Tax-advantaged accounts", body: ["401(k), IRA, HSA all reduce your taxes.", "Maximize these before regular taxable accounts.", "Huge advantage compounds over decades."], type: "lesson", time: 3 },
  { title: "HSA triple tax advantage", body: ["Contribute pre-tax (lowers taxable income).", "Grows tax-free (no capital gains).", "Withdraw tax-free for medical expenses.", "Best retirement account most people ignore."], type: "lesson", time: 3 },
  { title: "Asset allocation", body: ["Mix of stocks, bonds, and cash.", "Younger = more stocks (growth potential).", "Older = more bonds (stability).", "Common rule: 110 minus your age = % in stocks."], type: "lesson", time: 4 },
  { title: "Rebalancing your portfolio", body: ["Sell winners, buy losers annually.", "Maintains your target allocation.", "Forces you to buy low, sell high."], type: "lesson", time: 3 },
  { title: "Investment fees matter", body: ["1% fee vs 0.1% fee on $100k over 30 years:", "1% fee = $75,000 paid in fees.", "0.1% fee = $13,000 in fees.", "That's a $62,000 difference!"], type: "lesson", time: 3 },
  { title: "Robo-advisors", body: ["Automated investing platforms (Betterment, Wealthfront).", "Low fees, easy to use, good for beginners.", "Handle rebalancing and tax optimization."], type: "lesson", time: 3 },
  { title: "Don't time the market", body: ["Nobody can consistently predict short-term moves.", "Time IN the market beats timing the market.", "Stay invested through ups and downs."], type: "lesson", time: 3 },
  { title: "Market crashes are normal", body: ["Major corrections happen every 5-10 years.", "Stocks always recover long-term (historically).", "Don't panic sell—that locks in losses."], type: "lesson", time: 3 },
  { title: "Diversification reduces risk", body: ["Don't put all eggs in one basket.", "Own many companies, industries, countries.", "If one company fails, you're still protected."], type: "lesson", time: 3 },
  { title: "Passive vs active investing", body: ["Passive: buy index funds, hold forever.", "Active: try to beat the market by picking stocks.", "Passive wins 80-90% of the time long-term."], type: "lesson", time: 3 },
  { title: "REITs for real estate exposure", body: ["Real Estate Investment Trusts.", "Own real estate without buying physical property.", "Trade on stock market like regular stocks."], type: "lesson", time: 3 },
  
  // QUIZ: Investing
  { 
    title: "Quick Check: Investing Basics", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "What's compound interest?", options: ["Interest on principal only", "Interest on interest", "A type of bank fee"], correct: 1, explanation: "Compound interest means you earn interest on both your principal AND on previous interest earned, causing exponential growth over time." },
      { q: "What's dollar-cost averaging?", options: ["Investing lump sums", "Investing regularly over time", "Timing the market"], correct: 1, explanation: "Dollar-cost averaging means investing the same amount regularly (like $100/month), which reduces the risk of bad timing." },
      { q: "Employer 401(k) match is:", options: ["Optional to accept", "Free money you should always take", "A scam"], correct: 1, explanation: "Employer match is literally free money with instant 100% return—always contribute enough to get the full match." }
    ]
  },

  // SMART SPENDING (Lessons 62-75)
  { title: "Track subscriptions monthly", body: ["Average person has 12+ subscriptions.", "Many are forgotten and unused.", "Cancel what you don't actively use."], type: "lesson", time: 2 },
  { title: "The 30-day rule", body: ["Want something expensive? Wait 30 days.", "If you still want it after 30 days, consider buying.", "Most impulse desires fade with time."], type: "lesson", time: 2 },
  { title: "Avoid lifestyle inflation", body: ["Got a raise? Save more, don't just spend more.", "Keep living expenses relatively stable.", "Wealth is what you don't see, not what you show."], type: "lesson", time: 3 },
  { title: "Buy used when possible", body: ["Cars, furniture, electronics depreciate fast.", "Let someone else take the depreciation hit.", "Exceptions: mattresses, shoes, safety equipment."], type: "lesson", time: 3 },
  { title: "Negotiate everything", body: ["Bills, rent, car prices, medical bills—all negotiable.", "Worst they can say is no.", "Average person saves $300+/year by negotiating."], type: "lesson", time: 3 },
  { title: "Cash vs credit psychology", body: ["Cash makes spending feel more real and painful.", "Credit feels abstract and painless.", "Use cash for categories where you overspend."], type: "lesson", time: 3 },
  { title: "Meal planning saves money", body: ["Eating out costs 3-5x more than home cooking.", "$15/meal eating out vs $3/meal at home.", "Saving $12/day = $4,380/year."], type: "lesson", time: 3 },
  { title: "Buy quality, not quantity", body: ["$100 boots lasting 5 years beats $30 boots yearly.", "Applies to: tools, clothing, furniture, appliances.", "Cheap isn't always cheaper long-term."], type: "lesson", time: 3 },
  { title: "Opportunity cost", body: ["Every purchase costs you something else.", "$100 on shoes = missed investment returns.", "Always ask: What am I giving up for this?"], type: "lesson", time: 3 },
  { title: "Avoid sales traps", body: ["50% off something you don't need is 100% waste.", "You didn't save money, you spent it.", "Only buy sale items you already needed."], type: "lesson", time: 2 },
  { title: "The hedonic treadmill", body: ["New purchases make you happy briefly.", "Then you adapt and want more (hedonic adaptation).", "Experiences often bring more lasting happiness than things."], type: "lesson", time: 3 },
  { title: "Housing costs rule", body: ["Housing should be 25-30% of gross income.", "Include: mortgage/rent, insurance, taxes, maintenance.", "Bigger house isn't always better life."], type: "lesson", time: 3 },
  { title: "Car buying wisdom", body: ["Buy 2-3 years used, not brand new.", "New cars lose 20-30% value in first year.", "Keep car for 10+ years to maximize value."], type: "lesson", time: 3 },
  { title: "Insurance isn't optional", body: ["Health, auto, renters/homeowners insurance required.", "Protects against catastrophic financial loss.", "Cheap insurance can cost you everything."], type: "lesson", time: 3 },

  // QUIZ: Smart Spending
  { 
    title: "Quick Check: Smart Spending", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "What's lifestyle inflation?", options: ["Rising prices economy-wide", "Spending more as you earn more", "Saving more over time"], correct: 1, explanation: "Lifestyle inflation is when your spending increases proportionally with your income, preventing wealth building despite earning more." },
      { q: "The 30-day rule helps you:", options: ["Reduce impulse buying", "Increase spending", "Track your expenses"], correct: 0, explanation: "Waiting 30 days before buying wants helps eliminate impulse purchases and reveals what you truly value." },
      { q: "Housing should be what % of income?", options: ["10-15%", "25-30%", "50-60%"], correct: 1, explanation: "Keeping housing at 25-30% of gross income leaves room for savings, investing, and other life goals." }
    ]
  },

  // INCOME & CAREER (Lessons 77-90)
  { title: "Your income matters most", body: ["You can only cut expenses so far.", "Income has unlimited upside potential.", "Focus energy on earning more, not just saving."], type: "lesson", time: 2 },
  { title: "Negotiate your salary", body: ["Most people never ask, leaving money on table.", "Average raise from negotiating: 10-20%.", "This compounds over your entire career."], type: "lesson", time: 3 },
  { title: "Side hustles for extra income", body: ["Freelancing, consulting, tutoring, creative work.", "Online options: writing, design, coding, teaching.", "Start with skills you already have."], type: "lesson", time: 3 },
  { title: "Invest in yourself", body: ["Skills, education, health, relationships.", "Highest ROI of any investment.", "You are your greatest financial asset."], type: "lesson", time: 3 },
  { title: "Network builds wealth", body: ["Your network literally equals your net worth.", "Most opportunities come through people, not job boards.", "Give value before asking for favors."], type: "lesson", time: 3 },
  { title: "Multiple income streams", body: ["Job + side hustle + investments = stability.", "Reduces risk of financial disaster.", "Accelerates wealth building significantly."], type: "lesson", time: 3 },
  { title: "Ask for raises annually", body: ["Don't wait to be offered a raise.", "Document your wins and market research.", "Market rate typically increases 3-5% yearly."], type: "lesson", time: 3 },
  { title: "Job hopping strategy", body: ["Staying 10+ years at one company = lower lifetime pay.", "Strategic moves every 2-4 years = 10-20% raises.", "Company loyalty doesn't pay like it used to."], type: "lesson", time: 3 },
  { title: "Know your market worth", body: ["Research salary ranges (Glassdoor, Payscale, Levels.fyi).", "Know what others in your role make.", "Don't undervalue yourself out of imposter syndrome."], type: "lesson", time: 3 },
  { title: "Passive income basics", body: ["Money earned without active daily work.", "Examples: dividends, rental income, royalties, online courses.", "Takes significant time and effort to build initially."], type: "lesson", time: 3 },
  { title: "Freelancing 101", body: ["Platforms: Upwork, Fiverr, or direct client outreach.", "Start small, build portfolio and testimonials.", "Can eventually replace full-time income."], type: "lesson", time: 3 },
  { title: "Remote work advantages", body: ["Save on commute costs, food, professional clothing.", "Access to global job market, not just local.", "Lifestyle flexibility and location independence."], type: "lesson", time: 3 },
  { title: "Unemployment protection", body: ["6-12 months of expenses saved as safety net.", "Side income as backup plan.", "Develop transferable skills for other industries."], type: "lesson", time: 3 },
  { title: "Total compensation matters", body: ["Salary + benefits = total compensation.", "Health insurance, 401(k) match, PTO, stock options.", "$60k + great benefits often beats $70k with none."], type: "lesson", time: 3 },

  // QUIZ: Income & Career
  { 
    title: "Quick Check: Income Growth", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "Best way to increase income long-term?", options: ["Work more hours at same job", "Develop skills & negotiate", "Win the lottery"], correct: 1, explanation: "Developing valuable skills and negotiating compensation provides sustainable, compounding income growth over your career." },
      { q: "Should you negotiate salary offers?", options: ["Never, it's rude", "Always try", "Only if desperate"], correct: 1, explanation: "You should always negotiate—employers expect it, and it compounds over your entire career, often resulting in $100k+ difference." },
      { q: "What's total compensation?", options: ["Just your salary", "Salary + all benefits", "Only cash bonuses"], correct: 1, explanation: "Total compensation includes salary, health insurance, 401(k) match, stock options, PTO, and all other benefits combined." }
    ]
  },

  // ADVANCED TOPICS (Lessons 92-105)
  { title: "Taxes 101", body: ["You're taxed on income earned, not accumulated wealth.", "Marginal vs effective tax rate—big difference.", "Understanding this saves thousands annually."], type: "lesson", time: 4 },
  { title: "Tax brackets explained", body: ["Higher income = higher rate only on that portion.", "$50k salary doesn't all get taxed at 22%.", "Only income above each bracket gets that rate."], type: "lesson", time: 4 },
  { title: "Tax deductions vs credits", body: ["Deduction: reduces taxable income.", "Credit: reduces tax owed dollar-for-dollar.", "Credits are more valuable than deductions."], type: "lesson", time: 3 },
  { title: "Self-employment taxes", body: ["Pay both employee and employer portions.", "Total: 15.3% for Social Security/Medicare.", "Quarterly estimated tax payments required."], type: "lesson", time: 4 },
  { title: "Estate planning basics", body: ["Will, power of attorney, healthcare directive.", "Important at any age, especially with dependents.", "Protects your family and assets."], type: "lesson", time: 3 },
  { title: "Life insurance when needed", body: ["Essential if people depend on your income.", "Term life insurance is cheapest and simplest.", "Don't buy whole life as investment vehicle."], type: "lesson", time: 3 },
  { title: "Disability insurance matters", body: ["More likely to be disabled than die young.", "Protects your income-earning ability.", "Check if employer provides it first."], type: "lesson", time: 3 },
  { title: "Identity theft protection", body: ["Freeze credit reports at all three bureaus.", "Monitor accounts and statements regularly.", "Use strong unique passwords and 2-factor authentication."], type: "lesson", time: 3 },
  { title: "Cryptocurrency basics", body: ["Digital currency with extreme volatility.", "Only invest what you can afford to lose completely.", "Don't FOMO into hype cycles."], type: "lesson", time: 3 },
  { title: "Real estate investing", body: ["Options: rental property, REITs, house hacking.", "Not as passive as many gurus claim.", "Run the numbers carefully before buying."], type: "lesson", time: 4 },
  { title: "Starting a business", body: ["Highest potential risk and reward.", "Start as side hustle before quitting job.", "80% of businesses fail—have backup plan."], type: "lesson", time: 4 },
  { title: "Retirement number calculation", body: ["Rule of thumb: 25x annual expenses (4% withdrawal rule).", "Need $40k/year in retirement? Save $1 million.", "Adjust for your personal situation and risk tolerance."], type: "lesson", time: 4 },
  { title: "Social Security basics", body: ["Government retirement benefit—supplement, not replacement.", "Average monthly benefit: ~$1,900.", "Claiming age (62-70) significantly affects amount."], type: "lesson", time: 3 },
  { title: "Medicare explained", body: ["Government health insurance starting at age 65.", "Parts A (hospital), B (medical), C (advantage), D (drugs).", "Enroll on time to avoid lifetime penalties."], type: "lesson", time: 3 },

  // QUIZ: Advanced Topics
  { 
    title: "Quick Check: Advanced Finance", 
    type: "quiz",
    time: 5,
    questions: [
      { q: "What's a marginal tax rate?", options: ["Your total tax percentage", "Tax rate on your last dollar earned", "A flat tax on all income"], correct: 1, explanation: "Marginal tax rate is the percentage you pay on your last dollar earned, not your entire income—this is why tax brackets work." },
      { q: "The 4% retirement rule means:", options: ["Save 4% of income", "Withdraw 4% annually in retirement", "Invest 4% in stocks"], correct: 1, explanation: "The 4% rule suggests withdrawing 4% of your retirement savings annually, which historically makes money last 30+ years." },
      { q: "Tax credit vs deduction:", options: ["Credit reduces tax owed", "Deduction reduces tax owed", "They're the same"], correct: 0, explanation: "A tax credit reduces your tax bill dollar-for-dollar, while a deduction only reduces taxable income, making credits more valuable." }
    ]
  },

  // MINDSET & BEHAVIOR (Lessons 107-121)
  { title: "Money is emotional", body: ["Financial decisions are rarely purely logical.", "Understand your emotional triggers around money.", "Self-awareness is half the battle won."], type: "lesson", time: 3 },
  { title: "Delayed gratification", body: ["The marshmallow test for adults.", "Choose larger future reward over small instant pleasure.", "Core foundation of wealth building."], type: "lesson", time: 3 },
  { title: "Scarcity vs abundance mindset", body: ["Scarcity: not enough to go around, zero-sum.", "Abundance: opportunities are endless, growth mindset.", "Your mindset directly shapes your financial results."], type: "lesson", time: 3 },
  { title: "Financial trauma is real", body: ["Childhood money experiences shape adult behavior.", "Poverty, wealth, instability all leave psychological marks.", "Healing helps make better financial decisions."], type: "lesson", time: 3 },
  { title: "Money doesn't buy happiness", body: ["Research shows diminishing returns above $75-100k/year.", "Below that threshold, money significantly reduces stress.", "After that? Focus on experiences, relationships, purpose."], type: "lesson", time: 3 },
  { title: "Gratitude practice", body: ["Appreciating what you have reduces wanting more.", "Contentment is an underrated superpower.", "Try journaling 3 things you're grateful for daily."], type: "lesson", time: 2 },
  { title: "Avoiding money shame", body: ["Everyone starts somewhere different.", "Having debt doesn't make you a bad person.", "Progress matters more than perfection."], type: "lesson", time: 2 },
  { title: "Financial independence definition", body: ["Enough passive income to cover living expenses.", "Work becomes optional, not mandatory.", "Freedom to choose how you spend time."], type: "lesson", time: 3 },
  { title: "FIRE movement basics", body: ["Financial Independence, Retire Early.", "Typically requires saving 50-70% of income.", "Aggressive strategy but achievable for dedicated people."], type: "lesson", time: 3 },
  { title: "Your money, your rules", body: ["Personal finance is deeply personal.", "What works for others might not work for you.", "Design your own path based on your values."], type: "lesson", time: 2 },
  { title: "When to splurge guilt-free", body: ["Spend generously on things you truly value.", "Cut ruthlessly on things you don't care about.", "Planned splurges are different from impulse buying."], type: "lesson", time: 3 },
  { title: "Money and mental health", body: ["Financial stress significantly affects wellbeing.", "Seeking professional help isn't weakness.", "Therapy can actually improve financial decisions."], type: "lesson", time: 3 },
  { title: "Teaching kids about money", body: ["Start early with age-appropriate allowance.", "Let them make small mistakes while young.", "Model good financial behavior yourself."], type: "lesson", time: 3 },
  { title: "Charitable giving", body: ["Give what you can, when you can afford it.", "Doesn't have to be money—time and skills count.", "Generosity often builds abundance mindset."], type: "lesson", time: 3 },
{ title: "Your financial journey", body: ["This is a marathon, not a sprint race.", "Setbacks and mistakes are completely normal.", "Every small step forward counts. You've got this."], type: "lesson", time: 2 },
];
export const modules = [
{ name: "Money Foundations", start: 0, end: 20 },
{ name: "Debt Management", start: 22, end: 35 },
{ name: "Saving & Investing", start: 37, end: 60 },
{ name: "Smart Spending", start: 62, end: 75 },
{ name: "Income & Career", start: 77, end: 90 },
{ name: "Advanced Topics", start: 92, end: 105 },
{ name: "Mindset & Behavior", start: 107, end: 121 }
];


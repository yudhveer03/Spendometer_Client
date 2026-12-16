import type { FaqItem } from "@/lib/seo/jsonld";
import { publicEnv } from "@/lib/config/env";

export type CalculatorCategory = "Loans & EMI" | "Savings & Investments" | "Automobile & Fuel";

export type CalculatorSlug =
  | "car-loan-emi"
  | "bike-loan-emi"
  | "loan-emi"
  | "fd"
  | "rd"
  | "sip"
  | "simple-compound-interest"
  | "ev-vs-petrol"
  | "running-cost"
  | "fuel-cost";

export interface CalculatorFormula {
  expression: string;
  variables: Array<{ symbol: string; meaning: string }>;
  explanation: string;
}

export interface CalculatorWorkedExample {
  title: string;
  scenario: string;
  steps: string[];
  conclusion: string;
}

export interface CalculatorAffiliate {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  partnerName: string;
  badge: string;
}

export interface CalculatorDefinition {
  slug: CalculatorSlug;
  title: string;
  shortTitle: string;
  category: CalculatorCategory;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  formula: CalculatorFormula;
  workedExample: CalculatorWorkedExample;
  faqs: FaqItem[];
  relatedCalculatorSlugs: CalculatorSlug[];
  relatedBlogSlugs: string[];
  affiliate: CalculatorAffiliate;
}

export const CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "car-loan-emi",
    title: "Car Loan EMI Calculator (India)",
    shortTitle: "Car Loan EMI",
    category: "Loans & EMI",
    summary:
      "Calculate your monthly car loan EMI, total interest payable, and year-by-year amortization schedule in Indian Rupees (₹).",
    metaTitle: "Car Loan EMI Calculator India — Monthly EMI & Amortization Schedule",
    metaDescription:
      "Calculate Indian car loan EMI using on-road price, down payment, interest rate, and tenure. View principal vs interest breakdown and full amortization schedule.",
    keywords: [
      "car loan emi calculator india",
      "auto loan emi calculator",
      "car finance emi schedule",
      "sbi hdfc car loan emi",
    ],
    formula: {
      expression: "EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]",
      variables: [
        { symbol: "P", meaning: "Loan Principal (Car On-Road Price − Down Payment)" },
        { symbol: "r", meaning: "Monthly interest rate = Annual Interest Rate ÷ (12 × 100)" },
        { symbol: "n", meaning: "Loan tenure in months (Tenure in Years × 12)" },
      ],
      explanation:
        "Indian banks calculate car loan EMIs using the reducing-balance method. Early EMIs carry a larger share of interest, while later EMIs pay down more principal until the closing balance reaches ₹0.",
    },
    workedExample: {
      title: "₹12 Lakh On-Road Car with ₹2 Lakh Down Payment",
      scenario:
        "Suppose you buy a compact SUV priced at ₹12,00,000 on-road, pay ₹2,00,000 upfront as a down payment, and finance the remaining ₹10,00,000 at 9.0% p.a. for 5 years (60 months).",
      steps: [
        "Loan Principal (P) = ₹12,00,000 − ₹2,00,000 = ₹10,00,000",
        "Monthly Rate (r) = 9 ÷ (12 × 100) = 0.0075",
        "Months (n) = 5 × 12 = 60; (1 + 0.0075)^60 ≈ 1.56568",
        "EMI = (10,00,000 × 0.0075 × 1.56568) ÷ (1.56568 − 1) ≈ ₹20,758 / month",
      ],
      conclusion:
        "Over 5 years, you pay ₹12,45,501 to the bank (₹10,00,000 principal + ₹2,45,501 interest), making your total car outflow ₹14,45,501 including down payment.",
    },
    faqs: [
      {
        question: "How much down payment should I make for a car loan in India?",
        answer:
          "Most Indian banks finance 80% to 90% of a car's ex-showroom or on-road price. Making at least a 20% down payment reduces your monthly EMI, lowers total interest outflow, and protects you from negative equity in the first two years.",
      },
      {
        question: "What is a typical car loan interest rate in India?",
        answer:
          "Depending on your CIBIL score (750+ gets the lowest slabs), loan tenure, and bank relationship, new car loan interest rates in India generally range between 8.5% and 11.5% p.a., while used car loans tend to be higher.",
      },
      {
        question: "Is a 5-year or 7-year car loan tenure better?",
        answer:
          "A 7-year tenure lowers the monthly EMI, but increases total interest paid significantly and keeps you paying for the car as maintenance costs rise. A 3-to-5-year tenure usually balances affordability with lower interest.",
      },
      {
        question: "Are car loan EMIs eligible for income tax deductions in India?",
        answer:
          "Salaried individuals cannot claim tax deductions on personal car loan interest. However, self-employed professionals and business owners using the car for business purposes may claim interest expense and depreciation under applicable Income Tax rules.",
      },
      {
        question: "Does this calculator include processing fees or insurance?",
        answer:
          "This calculator computes pure loan principal and interest EMI based on your entered on-road price and down payment. Check with your lender for one-time processing fees, documentation charges, or optional loan protection insurance.",
      },
    ],
    relatedCalculatorSlugs: ["ev-vs-petrol", "bike-loan-emi", "loan-emi", "running-cost"],
    relatedBlogSlugs: ["car-loan-emi-smart-guide-india", "ev-vs-petrol-car-india-cost-guide"],
    affiliate: {
      title: "Compare Car Loan Rates from Leading Indian Banks",
      description:
        "Check pre-approved auto loan interest slabs, zero-foreclosure policies, and processing fee offers before signing at the dealership.",
      ctaLabel: "Check Auto Loan Offers",
      href: publicEnv.affiliateAutoLoanUrl,
      partnerName: "Auto Finance Partners",
      badge: "Loan Comparison",
    },
  },
  {
    slug: "bike-loan-emi",
    title: "Bike & Two-Wheeler Loan EMI Calculator (India)",
    shortTitle: "Bike Loan EMI",
    category: "Loans & EMI",
    summary:
      "Calculate monthly EMI, total interest, and repayment schedule for motorcycles and scooters in India.",
    metaTitle: "Bike Loan EMI Calculator India — Two-Wheeler & Scooter Finance",
    metaDescription:
      "Estimate two-wheeler, motorcycle, and electric scooter loan EMIs in India. Enter bike on-road price, down payment, interest rate, and tenure.",
    keywords: [
      "bike loan emi calculator india",
      "two wheeler loan emi",
      "scooter loan calculator",
      "motorcycle finance emi",
    ],
    formula: {
      expression: "EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]",
      variables: [
        { symbol: "P", meaning: "Loan Principal (Bike On-Road Price − Down Payment)" },
        { symbol: "r", meaning: "Monthly interest rate = Annual Interest Rate ÷ (12 × 100)" },
        { symbol: "n", meaning: "Repayment period in months (12 to 60 months)" },
      ],
      explanation:
        "Two-wheeler loans in India typically run for 1 to 5 years using a reducing-balance rate. Paying 20%–30% upfront trims interest noticeably because bike loan rates are slightly higher than car loans.",
    },
    workedExample: {
      title: "₹1.50 Lakh Motorcycle with ₹30,000 Down Payment",
      scenario:
        "You buy a bike costing ₹1,50,000 on-road, pay ₹30,000 down, and borrow ₹1,20,000 at 11% p.a. for 3 years (36 months).",
      steps: [
        "Loan Principal (P) = ₹1,50,000 − ₹30,000 = ₹1,20,000",
        "Monthly Rate (r) = 11 ÷ (12 × 100) = 0.009167",
        "Tenure (n) = 36 months",
        "EMI ≈ ₹3,929 / month; Total Bank Outflow = ₹1,41,431",
      ],
      conclusion:
        "You pay ₹21,431 in total interest over 3 years, bringing total on-road + financing cost to ₹1,71,431.",
    },
    faqs: [
      {
        question: "What is the average two-wheeler loan interest rate in India?",
        answer:
          "Bank two-wheeler loans typically charge 9.5% to 14% p.a. on a reducing-balance basis, while NBFCs or zero-down-payment schemes can charge 14% to 22% p.a. Always check the effective reducing rate rather than flat rate quotes.",
      },
      {
        question:
          "What is the difference between flat rate and reducing-balance EMI on bike loans?",
        answer:
          "Dealerships sometimes quote a 'flat interest rate' (say 10% flat), which calculates interest on the original principal for the entire tenure and equals nearly 18% reducing-balance APR. Always compare using the reducing-balance EMI shown here.",
      },
      {
        question: "How long can I finance a motorcycle or scooter?",
        answer:
          "Most Indian banks and NBFCs offer two-wheeler tenures from 12 months up to 48 or 60 months (4–5 years). Shorter 24–36 month tenures save significant interest.",
      },
      {
        question: "Can I use this calculator for electric scooters too?",
        answer:
          "Yes. Enter the net on-road price of the electric scooter after state subsidies and your down payment to estimate your exact monthly EMI.",
      },
    ],
    relatedCalculatorSlugs: ["car-loan-emi", "loan-emi", "running-cost", "ev-vs-petrol"],
    relatedBlogSlugs: ["car-loan-emi-smart-guide-india", "ev-vs-petrol-car-india-cost-guide"],
    affiliate: {
      title: "Compare Two-Wheeler Loan & Insurance Offers",
      description:
        "Check low-down-payment bike loan rates and comprehensive two-wheeler insurance covers before visiting the showroom.",
      ctaLabel: "Explore Bike Finance",
      href: publicEnv.affiliateAutoLoanUrl,
      partnerName: "Two-Wheeler Finance Partners",
      badge: "Bike Finance",
    },
  },
  {
    slug: "loan-emi",
    title: "General Loan EMI Calculator (Personal, Home & Education)",
    shortTitle: "General Loan EMI",
    category: "Loans & EMI",
    summary:
      "Flexible EMI calculator for Indian home loans, personal loans, education loans, and gold loans with Years or Months tenure.",
    metaTitle: "Loan EMI Calculator India — Home, Personal & Education Loan EMI",
    metaDescription:
      "Calculate EMI, total interest, and monthly/yearly amortization schedule for any personal loan, home loan, or education loan in India.",
    keywords: [
      "loan emi calculator india",
      "home loan emi calculator",
      "personal loan emi calculator",
      "amortization schedule india",
    ],
    formula: {
      expression: "EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]",
      variables: [
        { symbol: "P", meaning: "Sanctioned loan principal (₹)" },
        { symbol: "r", meaning: "Monthly interest rate = Annual Rate ÷ 1200" },
        { symbol: "n", meaning: "Loan duration in months (up to 360 months)" },
      ],
      explanation:
        "Every EMI splits into interest on the outstanding balance and principal reduction. Switching from a long tenure to a slightly shorter one cuts total interest sharply.",
    },
    workedExample: {
      title: "₹5 Lakh Personal Loan at 11.5% for 3 Years",
      scenario: "Suppose you take a ₹5,00,000 personal loan at 11.5% p.a. for 3 years (36 months).",
      steps: [
        "Principal (P) = ₹5,00,000; Monthly Rate (r) = 11.5 ÷ 1200 = 0.009583",
        "Tenure (n) = 36 months",
        "Monthly EMI ≈ ₹16,488",
        "Total Payable = ₹5,93,568 (₹93,568 total interest)",
      ],
      conclusion:
        "Your total interest equals roughly 18.7% of the borrowed principal over 3 years.",
    },
    faqs: [
      {
        question: "What EMI-to-income ratio is safe in India?",
        answer:
          "Financial planners commonly recommend keeping total EMIs across all loans (home, car, personal) under 35% to 40% of your net monthly take-home pay so savings and emergency funds stay intact.",
      },
      {
        question: "Can I use this for a 20-year or 30-year Indian home loan?",
        answer:
          "Yes. This calculator supports principals up to ₹50 Crore and tenures up to 30 years (360 months), making it suitable for home loans as well as short-term personal loans.",
      },
      {
        question: "How does prepayment affect my loan?",
        answer:
          "Paying an extra lump sum directly reduces your remaining principal, which cuts future interest and shortens your loan tenure. Under RBI rules, floating-rate individual home loans have zero prepayment penalty.",
      },
      {
        question: "Why does interest dominate my initial EMIs?",
        answer:
          "Interest is calculated monthly on your current outstanding principal. Since the balance is highest in Year 1, most of your initial EMI services interest, whereas principal repayment accelerates in later years.",
      },
    ],
    relatedCalculatorSlugs: ["car-loan-emi", "bike-loan-emi", "sip", "fd"],
    relatedBlogSlugs: ["car-loan-emi-smart-guide-india", "sip-vs-fd-rd-india-guide"],
    affiliate: {
      title: "Check Personal & Home Loan Eligibility",
      description:
        "Compare floating-rate home loans and low-fee personal loans across major Indian banks.",
      ctaLabel: "Compare Loan Rates",
      href: publicEnv.affiliateLoanUrl,
      partnerName: "Indian Lending Partners",
      badge: "Loan Offers",
    },
  },
  {
    slug: "sip",
    title: "SIP Calculator — Mutual Fund Returns (India)",
    shortTitle: "SIP Calculator",
    category: "Savings & Investments",
    summary:
      "Estimate how your monthly Systematic Investment Plan (SIP) grows over time in Indian Rupees with optional annual step-up.",
    metaTitle: "SIP Calculator India — Mutual Fund & Step-Up SIP Returns",
    metaDescription:
      "Calculate mutual fund SIP maturity value, wealth gained, and year-by-year corpus growth in INR (Lakh/Crore) with optional annual step-up.",
    keywords: [
      "sip calculator india",
      "mutual fund sip return calculator",
      "step up sip calculator",
      "crorepati sip calculator",
    ],
    formula: {
      expression: "FV = P × [((1 + i)^n − 1) / i] × (1 + i)",
      variables: [
        { symbol: "FV", meaning: "Estimated Maturity Value at the end of the tenure" },
        { symbol: "P", meaning: "Monthly SIP contribution (₹)" },
        { symbol: "i", meaning: "Expected monthly rate of return = Annual Return % ÷ (12 × 100)" },
        { symbol: "n", meaning: "Total number of monthly installments (Years × 12)" },
      ],
      explanation:
        "Mutual fund SIPs invest each installment at the start of the month so that even the final installment earns one month of compounding. Enabling an annual step-up increases your monthly SIP every year to keep pace with salary growth.",
    },
    workedExample: {
      title: "₹10,000 Monthly SIP at 12% p.a. for 10 Years",
      scenario:
        "Suppose you invest ₹10,000 every month into an equity mutual fund SIP targeting 12% annualized returns over 10 years (120 months) with 0% step-up.",
      steps: [
        "Total Principal Invested = ₹10,000 × 120 months = ₹12,00,000 (₹12.00 Lakh)",
        "Monthly Return Rate (i) = 12 ÷ (12 × 100) = 0.01 (1% per month)",
        "Compounding Factor (1.01)^120 ≈ 3.30039",
        "FV = 10,000 × ((3.30039 − 1) ÷ 0.01) × 1.01 ≈ ₹23,23,391 (₹23.23 Lakh)",
      ],
      conclusion:
        "Your ₹12.00 Lakh investment grows to ₹23.23 Lakh — generating ₹11.23 Lakh in estimated wealth gains through compounding.",
    },
    faqs: [
      {
        question: "What rate of return should I assume in an Indian SIP calculator?",
        answer:
          "Historically, diversified Indian equity mutual funds (Nifty 50 / Flexi-cap) have delivered roughly 11% to 13% CAGR over 10+ year horizons, while hybrid funds average 8% to 10% and debt funds 6% to 7.5%. Actual returns vary with market cycles.",
      },
      {
        question: "What is a Step-Up SIP and why does it matter?",
        answer:
          "A Step-Up (or Top-Up) SIP automatically increases your monthly contribution by a fixed percentage each year — for example 10% annually as your income rises. Even a modest 10% annual step-up can nearly double your 15-year corpus compared to a flat SIP.",
      },
      {
        question: "Are SIP returns guaranteed?",
        answer:
          "No. Mutual fund SIPs are market-linked investments and do not offer fixed or guaranteed returns. The calculator projects constant annualized growth to help you plan goals, whereas real market returns fluctuate year to year.",
      },
      {
        question: "How are mutual fund SIP gains taxed in India?",
        answer:
          "Each monthly SIP installment has its own holding period for capital gains. For Indian equity-oriented funds, units held over 12 months qualify for Long-Term Capital Gains (LTCG) above the annual exemption limit, while shorter holdings are taxed as STCG.",
      },
      {
        question: "Can I pause or stop my SIP anytime?",
        answer:
          "Yes, open-ended mutual fund SIPs in India have no lock-in (except ELSS tax-saver funds, which lock each installment for 3 years). You can pause, modify, or stop future installments without penalty.",
      },
    ],
    relatedCalculatorSlugs: ["fd", "rd", "simple-compound-interest", "car-loan-emi"],
    relatedBlogSlugs: ["sip-vs-fd-rd-india-guide", "car-loan-emi-smart-guide-india"],
    affiliate: {
      title: "Start a Zero-Commission Direct Mutual Fund SIP",
      description:
        "Invest in Direct Plans of Indian equity and index mutual funds with lower expense ratios than regular plans.",
      ctaLabel: "Explore Direct SIP Platforms",
      href: publicEnv.affiliateSipUrl,
      partnerName: "Investment Platforms",
      badge: "Direct Plans",
    },
  },
  {
    slug: "fd",
    title: "Fixed Deposit (FD) Calculator (India)",
    shortTitle: "FD Calculator",
    category: "Savings & Investments",
    summary:
      "Calculate Indian bank or NBFC Fixed Deposit maturity value, total interest earned, and effective annual yield with quarterly compounding.",
    metaTitle: "FD Calculator India — Bank Fixed Deposit Maturity & Interest",
    metaDescription:
      "Calculate Fixed Deposit (FD) returns in India using quarterly, monthly, half-yearly, or yearly compounding. View maturity value and year-wise growth.",
    keywords: [
      "fd calculator india",
      "fixed deposit interest calculator",
      "sbi hdfc fd calculator",
      "quarterly compounding fd",
    ],
    formula: {
      expression: "A = P × (1 + r / k)^(k × t)",
      variables: [
        { symbol: "A", meaning: "Maturity Value (Principal + Compounded Interest)" },
        { symbol: "P", meaning: "Lump-sum Fixed Deposit principal (₹)" },
        { symbol: "r", meaning: "Annual interest rate as decimal (Rate % ÷ 100)" },
        {
          symbol: "k",
          meaning: "Compounding frequency per year (4 for quarterly in Indian banks)",
        },
        { symbol: "t", meaning: "Tenure in years (Months ÷ 12)" },
      ],
      explanation:
        "Scheduled banks in India compound cumulative Fixed Deposits every quarter (k = 4), which makes the effective annual yield slightly higher than the headline interest rate.",
    },
    workedExample: {
      title: "₹1,00,000 Fixed Deposit at 7.0% p.a. for 5 Years (Quarterly)",
      scenario:
        "Suppose you lock ₹1,00,000 in a cumulative bank FD paying 7.0% p.a. compounded quarterly for 5 years (60 months).",
      steps: [
        "Principal (P) = ₹1,00,000; Rate (r) = 0.07; Quarters (k × t) = 4 × 5 = 20",
        "Maturity Value = 1,00,000 × (1 + 0.07 ÷ 4)^20 = 1,00,000 × (1.0175)^20",
        "Maturity Value ≈ ₹1,41,478; Total Interest = ₹41,478",
        "Effective Annual Yield = ((1.0175)^4 − 1) × 100 = 7.19% p.a.",
      ],
      conclusion:
        "Quarterly compounding adds ₹6,478 over simple interest across 5 years, lifting maturity to ₹1,41,478.",
    },
    faqs: [
      {
        question: "How do Indian banks compound Fixed Deposit interest?",
        answer:
          "For cumulative FDs (reinvestment plans), almost all Indian public and private sector banks compound interest quarterly (4 times a year). Non-cumulative FDs pay interest monthly or quarterly directly to your bank account.",
      },
      {
        question: "Is FD interest taxable in India?",
        answer:
          "Yes. FD interest is added to your total income and taxed at your applicable income tax slab. Banks deduct 10% TDS if total annual FD interest across a bank exceeds ₹40,000 (₹50,000 for senior citizens; note Budget thresholds apply).",
      },
      {
        question: "How much extra interest do senior citizens get on FDs?",
        answer:
          "Most Indian banks offer senior citizens (aged 60+) an additional 0.25% to 0.75% interest rate over standard card rates.",
      },
      {
        question: "Are Indian bank FDs insured?",
        answer:
          "Yes, deposits (principal plus interest combined) up to ₹5 Lakh per depositor per bank are insured by DICGC, a wholly owned subsidiary of the Reserve Bank of India.",
      },
    ],
    relatedCalculatorSlugs: ["rd", "sip", "simple-compound-interest", "loan-emi"],
    relatedBlogSlugs: ["sip-vs-fd-rd-india-guide", "car-loan-emi-smart-guide-india"],
    affiliate: {
      title: "Compare High-Yield Bank & Corporate FD Rates",
      description:
        "Check DICGC-insured small finance bank FDs and senior citizen special tenure interest slabs in India.",
      ctaLabel: "Compare FD Rates",
      href: publicEnv.affiliateFdUrl,
      partnerName: "Fixed Income Partners",
      badge: "High-Yield FDs",
    },
  },
  {
    slug: "rd",
    title: "Recurring Deposit (RD) Calculator (India)",
    shortTitle: "RD Calculator",
    category: "Savings & Investments",
    summary:
      "Calculate bank or Post Office Recurring Deposit maturity value and interest earned on monthly savings in India.",
    metaTitle: "RD Calculator India — Bank & Post Office Recurring Deposit",
    metaDescription:
      "Calculate monthly Recurring Deposit (RD) maturity amount and interest earned with Indian bank and Post Office quarterly compounding.",
    keywords: [
      "rd calculator india",
      "recurring deposit calculator",
      "post office rd calculator",
      "sbi rd interest calculator",
    ],
    formula: {
      expression: "M = Σ [P × (1 + r / k)^(k × m / 12)] for m = 1 to n",
      variables: [
        { symbol: "M", meaning: "Total RD Maturity Amount" },
        { symbol: "P", meaning: "Monthly RD installment (₹)" },
        { symbol: "r", meaning: "Annual interest rate as decimal (Rate % ÷ 100)" },
        { symbol: "k", meaning: "Compounding periods per year (4 for quarterly)" },
        { symbol: "m", meaning: "Months remaining until maturity for each deposit (1 to n)" },
      ],
      explanation:
        "Each monthly RD installment stays invested for one fewer month than the previous one and compounds quarterly under standard Indian Bank Association and India Post rules.",
    },
    workedExample: {
      title: "₹5,000 Monthly RD at 7.0% p.a. for 12 Months",
      scenario:
        "Suppose you deposit ₹5,000 every month into an RD at 7.0% p.a. (compounded quarterly) for 12 months.",
      steps: [
        "Total Principal Deposited = ₹5,000 × 12 = ₹60,000",
        "Month 1 deposit earns interest for 12 months; Month 12 deposit earns for 1 month",
        "Summing quarterly-compounded installments gives Maturity Value ≈ ₹62,311",
        "Total Interest Earned = ₹62,311 − ₹60,000 = ₹2,311",
      ],
      conclusion:
        "Your disciplined ₹5,000 monthly saving builds ₹62,311 in 1 year with zero market volatility.",
    },
    faqs: [
      {
        question: "How is RD different from a mutual fund SIP?",
        answer:
          "A Recurring Deposit offers fixed, guaranteed returns through a bank or Post Office, whereas a mutual fund SIP invests in market-linked assets with variable returns and higher long-term inflation-beating potential.",
      },
      {
        question: "What is the tenure of a Post Office RD?",
        answer:
          "An India Post Recurring Deposit has a standard 5-year (60-month) lock-in tenure with quarterly compounding, and can be extended for another 5 years.",
      },
      {
        question: "Is TDS applicable on Recurring Deposits in India?",
        answer:
          "Yes, bank RD interest is subject to tax at your slab rate and TDS rules when aggregate interest across FDs/RDs in a bank exceeds the statutory annual threshold.",
      },
      {
        question: "What happens if I miss a monthly RD installment?",
        answer:
          "Banks and India Post may charge a small late-payment fee per ₹100 of delayed deposit or reduce effective maturity interest if installments are missed repeatedly.",
      },
    ],
    relatedCalculatorSlugs: ["fd", "sip", "simple-compound-interest", "bike-loan-emi"],
    relatedBlogSlugs: ["sip-vs-fd-rd-india-guide"],
    affiliate: {
      title: "Compare Recurring Deposit & High-Interest Savings Accounts",
      description:
        "Review top Indian bank RD interest rates and flexible goal-based deposit options.",
      ctaLabel: "Check RD Rates",
      href: publicEnv.affiliateFdUrl,
      partnerName: "Savings Partners",
      badge: "Safe Savings",
    },
  },
  {
    slug: "simple-compound-interest",
    title: "Simple & Compound Interest Calculator (India)",
    shortTitle: "Simple / Compound Interest",
    category: "Savings & Investments",
    summary:
      "Compare Simple Interest vs Compound Interest side-by-side in Indian Rupees across yearly, half-yearly, quarterly, or monthly compounding.",
    metaTitle: "Simple & Compound Interest Calculator India — Side-by-Side Comparison",
    metaDescription:
      "Calculate Simple Interest and Compound Interest in INR and see how compounding frequency grows your wealth faster year after year.",
    keywords: [
      "compound interest calculator india",
      "simple interest calculator",
      "simple vs compound interest",
      "ci si calculator inr",
    ],
    formula: {
      expression: "SI = P × r × t   |   CI = P × (1 + r / k)^(k × t) − P",
      variables: [
        { symbol: "P", meaning: "Initial Principal amount (₹)" },
        { symbol: "r", meaning: "Annual interest rate as decimal (Rate % ÷ 100)" },
        { symbol: "t", meaning: "Time duration in years" },
        { symbol: "k", meaning: "Compounding frequency per year (1, 2, 4, or 12)" },
      ],
      explanation:
        "Simple interest pays returns only on your original principal, growing linearly. Compound interest earns interest on accumulated interest, creating exponential growth over multi-year horizons.",
    },
    workedExample: {
      title: "₹1,00,000 at 10% p.a. for 5 Years (Annual Compounding)",
      scenario:
        "Compare ₹1,00,000 earning 10% p.a. for 5 years under Simple Interest vs Annual Compound Interest.",
      steps: [
        "Simple Interest (SI) = ₹1,00,000 × 0.10 × 5 = ₹50,000 (Total = ₹1,50,000)",
        "Compound Maturity = ₹1,00,000 × (1 + 0.10)^5 = ₹1,61,051",
        "Compound Interest (CI) = ₹61,051",
        "Compounding Extra Earned = ₹61,051 − ₹50,000 = ₹11,051",
      ],
      conclusion:
        "Over just 5 years at 10%, annual compounding generates ₹11,051 more than simple interest on the same ₹1 Lakh principal.",
    },
    faqs: [
      {
        question: "Where is Simple Interest still used in India?",
        answer:
          "Simple interest is commonly seen in short-term personal/gold loans, certain non-cumulative deposit interest payouts, and basic flat-rate lending calculations.",
      },
      {
        question: "Does higher compounding frequency always yield more money?",
        answer:
          "Yes, for the same nominal annual rate, monthly compounding (k=12) yields more than quarterly (k=4), which yields more than half-yearly (k=2) or yearly (k=1), because earned interest starts earning interest sooner.",
      },
      {
        question: "What is the Rule of 72 for compound interest?",
        answer:
          "Divide 72 by your annual compound interest rate to approximate how many years it takes to double your money — for example, at 9% p.a., money roughly doubles in 72 ÷ 9 = 8 years.",
      },
      {
        question: "How does inflation affect real interest returns?",
        answer:
          "If your investment earns 7% p.a. while Indian retail inflation averages 5%, your real inflation-adjusted return is roughly 2% before tax. Comparing nominal compounding against inflation helps preserve purchasing power.",
      },
    ],
    relatedCalculatorSlugs: ["fd", "rd", "sip", "loan-emi"],
    relatedBlogSlugs: ["sip-vs-fd-rd-india-guide"],
    affiliate: {
      title: "Explore Fixed Income & Mutual Fund Wealth Builders",
      description:
        "Compare long-term compounding options from sovereign bonds and FDs to index mutual funds.",
      ctaLabel: "Explore Wealth Tools",
      href: publicEnv.affiliateSipUrl,
      partnerName: "Wealth Partners",
      badge: "Compounding",
    },
  },
  {
    slug: "ev-vs-petrol",
    title: "EV vs Petrol Car Total Cost Comparison (India)",
    shortTitle: "EV vs Petrol",
    category: "Automobile & Fuel",
    summary:
      "Compare 5–10 year total ownership cost, running cost per km, and exact break-even point between an Electric Vehicle and a Petrol vehicle in India.",
    metaTitle: "EV vs Petrol Total Cost Calculator India — Break-Even & Per-Km Savings",
    metaDescription:
      "Calculate whether an electric car or petrol car saves more money in India. Compare on-road prices, ₹/km fuel vs electricity cost, maintenance, and break-even distance.",
    keywords: [
      "ev vs petrol calculator india",
      "electric car vs petrol cost comparison",
      "ev break even calculator india",
      "ev running cost per km india",
    ],
    formula: {
      expression: "TCO = On-Road Price + (Annual Energy Cost + Annual Maintenance) × Years",
      variables: [
        { symbol: "EV ₹/km", meaning: "Home Electricity Tariff (₹/kWh) ÷ EV Efficiency (km/kWh)" },
        { symbol: "Petrol ₹/km", meaning: "Petrol Price (₹/L) ÷ Real-World Mileage (km/L)" },
        {
          symbol: "Break-Even Years",
          meaning: "(EV Price − Petrol Price) ÷ Annual Running + Maintenance Savings",
        },
      ],
      explanation:
        "Electric vehicles usually cost more upfront than equivalent petrol cars, but cost far less per kilometre and need fewer mechanical service parts. Your break-even point depends heavily on how many kilometres you drive each month.",
    },
    workedExample: {
      title: "₹15 Lakh EV vs ₹11.5 Lakh Petrol Car Driving 1,500 km/Month",
      scenario:
        "Compare an EV priced at ₹15,00,000 on-road (₹8/kWh tariff, 8 km/kWh, ₹6,000/yr service) against a ₹11,50,000 petrol car (₹100/L petrol, 16 km/L mileage, ₹14,000/yr service) over 7 years at 1,500 km/month.",
      steps: [
        "EV Energy Cost/km = ₹8 ÷ 8 = ₹1.00/km → ₹18,000/yr + ₹6,000 maintenance = ₹24,000/yr",
        "Petrol Fuel Cost/km = ₹100 ÷ 16 = ₹6.25/km → ₹1,12,500/yr + ₹14,000 maintenance = ₹1,26,500/yr",
        "Annual Running Savings with EV = ₹1,26,500 − ₹24,000 = ₹1,02,500/yr",
        "Break-Even Time = ₹3,50,000 upfront premium ÷ ₹1,02,500/yr ≈ 3.4 Years (~61,463 km)",
      ],
      conclusion:
        "Over 7 years, the EV saves ₹3,67,500 in total ownership cost after fully recovering its ₹3.50 Lakh higher purchase price.",
    },
    faqs: [
      {
        question: "How many kilometres per month justify buying an EV in India?",
        answer:
          "If your monthly driving exceeds 1,000 to 1,200 km and you can charge at home, an EV typically recovers its higher purchase price in 3 to 5 years. Below 500 km/month, a petrol vehicle often remains cheaper over short ownership periods.",
      },
      {
        question: "What electricity rate should I enter for home EV charging in India?",
        answer:
          "Domestic residential tariffs across Indian states generally range from ₹6 to ₹10 per kWh (unit), whereas public DC fast chargers cost ₹18 to ₹25 per kWh. Use a weighted average if you rely partly on highway fast charging.",
      },
      {
        question: "What is a realistic real-world EV efficiency in km/kWh?",
        answer:
          "Small and compact Indian EVs (such as Tiago.ev or Punch.ev) typically deliver 7 to 9 km/kWh in city conditions, while larger electric SUVs deliver 5.5 to 7 km/kWh. Electric scooters achieve 25 to 35 km/kWh.",
      },
      {
        question: "Are road tax and registration waivers reflected in EV on-road price?",
        answer:
          "Yes — enter the final on-road price in your state. Many Indian states offer partial or full RTO road tax exemptions and zero registration fees for EVs, which narrows the upfront gap against petrol models.",
      },
      {
        question: "Does this comparison include battery replacement or resale value?",
        answer:
          "This model compares purchase price, energy/fuel, and routine annual maintenance. Most EVs sold in India include an 8-year / 1,60,000 km battery warranty, though resale value after 7–8 years can vary by brand and battery health.",
      },
    ],
    relatedCalculatorSlugs: ["running-cost", "fuel-cost", "car-loan-emi", "bike-loan-emi"],
    relatedBlogSlugs: ["ev-vs-petrol-car-india-cost-guide", "car-loan-emi-smart-guide-india"],
    affiliate: {
      title: "Compare EV & Petrol Car Insurance Quotes in India",
      description:
        "EV battery add-ons and zero-depreciation covers vary widely across insurers. Compare annual IDV and premium quotes before renewal.",
      ctaLabel: "Compare Motor Insurance",
      href: publicEnv.affiliateInsuranceUrl,
      partnerName: "Motor Insurance Partners",
      badge: "EV & Auto Cover",
    },
  },
  {
    slug: "running-cost",
    title: "Car & Bike Running Cost Calculator (₹ / km India)",
    shortTitle: "Running Cost",
    category: "Automobile & Fuel",
    summary:
      "Find your true monthly, annual, and per-kilometre car or bike running cost in India — including fuel, insurance, maintenance, tolls, and optional EMI.",
    metaTitle: "Car & Bike Running Cost Calculator India — True Cost Per Km",
    metaDescription:
      "Calculate true Indian vehicle running cost per km including petrol/diesel/EV energy, annual insurance, servicing, parking, FASTag tolls, and EMI.",
    keywords: [
      "car running cost calculator india",
      "bike running cost per km",
      "vehicle ownership cost calculator",
      "cost per km car india",
    ],
    formula: {
      expression:
        "Operating ₹/km = [Fuel/km × Monthly km + (Insurance + Maintenance)/12 + Parking/Tolls] ÷ Monthly km",
      variables: [
        { symbol: "Fuel/km", meaning: "Fuel or Electricity Price ÷ Real-World Mileage" },
        {
          symbol: "Upkeep/mo",
          meaning: "(Annual Insurance + Annual Service & Tyres) ÷ 12",
        },
        { symbol: "Total ₹/km", meaning: "Operating cost/mo + Optional Monthly EMI ÷ Monthly km" },
      ],
      explanation:
        "Most drivers only count fuel at the pump, overlooking insurance, annual service, tyre replacement, and FASTag tolls. Including all fixed and variable expenses reveals the true ₹/km cost of keeping a car or bike.",
    },
    workedExample: {
      title: "Petrol Hatchback Driving 1,000 km/Month",
      scenario:
        "A petrol car runs 1,000 km/month at 15 km/L (₹103/L petrol), with ₹22,000 annual insurance, ₹12,000 annual service, and ₹1,000 monthly parking/tolls.",
      steps: [
        "Fuel Cost/km = ₹103 ÷ 15 = ₹6.87/km → ₹6,867/month",
        "Monthly Upkeep = (₹22,000 + ₹12,000) ÷ 12 = ₹2,833/month",
        "Parking & Tolls = ₹1,000/month",
        "Total Operating Cost = ₹10,700/month = ₹10.70/km (₹1,28,400/year)",
      ],
      conclusion:
        "Fuel accounts for ~64% of cash running costs, while insurance, service, and tolls add nearly ₹3.83/km on top.",
    },
    faqs: [
      {
        question: "Why is true running cost higher than fuel cost per km?",
        answer:
          "Fuel is only part of the cost. Annual comprehensive insurance, scheduled servicing, battery/tyre wear, parking fees, and highway tolls add ₹2 to ₹5 per km for cars in Indian metro cities.",
      },
      {
        question: "Should I include car EMI or depreciation in running cost?",
        answer:
          "For day-to-day budgeting or comparing cab fares against driving, look at 'Operating Cost / km'. To compare buying versus renting or upgrading vehicles, include EMI or estimated monthly depreciation.",
      },
      {
        question: "How much does a commuter motorcycle cost per km in India?",
        answer:
          "A 110–125cc commuter bike delivering 50 km/L typically costs around ₹2.00 to ₹2.80/km including fuel, third-party/comprehensive insurance, and regular servicing.",
      },
      {
        question: "Can I use this calculator for CNG or electric vehicles?",
        answer:
          "Yes — select the 'Electric Car (kWh)' preset or enter ₹/kg for CNG and your average km/kg mileage to get exact running cost figures.",
      },
    ],
    relatedCalculatorSlugs: ["fuel-cost", "ev-vs-petrol", "car-loan-emi", "bike-loan-emi"],
    relatedBlogSlugs: ["ev-vs-petrol-car-india-cost-guide", "car-loan-emi-smart-guide-india"],
    affiliate: {
      title: "Save on Annual Car & Bike Insurance Renewals",
      description:
        "Compare zero-depreciation, engine protect, and roadside assistance add-ons across Indian motor insurers.",
      ctaLabel: "Check Renewal Quotes",
      href: publicEnv.affiliateInsuranceUrl,
      partnerName: "Motor Insurance Partners",
      badge: "Save on Upkeep",
    },
  },
  {
    slug: "fuel-cost",
    title: "Fuel Cost & Trip Split Calculator (India)",
    shortTitle: "Fuel Cost",
    category: "Automobile & Fuel",
    summary:
      "Calculate exact petrol, diesel, or CNG quantity, trip fuel expense, cost per passenger, and monthly office commute budget in India.",
    metaTitle: "Fuel Cost Calculator India — Trip Expense, Mileage & Commute Budget",
    metaDescription:
      "Calculate fuel cost and litres required for highway road trips or daily commutes in India. Supports round trips and per-passenger fuel splitting.",
    keywords: [
      "fuel cost calculator india",
      "petrol expense calculator",
      "trip fuel cost splitter",
      "commute fuel cost india",
    ],
    formula: {
      expression: "Fuel Cost = (Effective Distance ÷ Mileage) × Fuel Price",
      variables: [
        {
          symbol: "Effective Distance",
          meaning: "One-way distance (× 2 if Round Trip is checked)",
        },
        { symbol: "Mileage", meaning: "Vehicle fuel efficiency in km/Litre (or km/kg for CNG)" },
        { symbol: "Fuel Price", meaning: "Local Petrol, Diesel, or CNG price in ₹" },
      ],
      explanation:
        "Dividing distance by real-world fuel efficiency yields exact litres needed. Multiplying by pump price gives total fuel expense, which can be divided among passengers or scaled to monthly office commutes.",
    },
    workedExample: {
      title: "240 km Weekend Highway Drive (Split Between 2 People)",
      scenario:
        "Suppose you plan a 240 km one-way highway drive (480 km round trip) in a car delivering 16 km/L with petrol at ₹103/L, split between 2 passengers.",
      steps: [
        "Round-Trip Distance = 240 × 2 = 480 km",
        "Fuel Required = 480 ÷ 16 = 30.00 Litres",
        "Total Fuel Cost = 30 × ₹103 = ₹3,090 (₹6.44/km)",
        "Cost Per Person = ₹3,090 ÷ 2 = ₹1,545 each",
      ],
      conclusion:
        "Splitting fuel across two travelers lowers the per-person travel cost to ₹1,545 for the entire 480 km round trip.",
    },
    faqs: [
      {
        question: "Why does real-world mileage differ from ARAI-claimed mileage?",
        answer:
          "ARAI figures are measured under controlled test conditions. In Indian city traffic with AC running, expect 65% to 80% of ARAI mileage; steady 80–90 km/h highway cruising usually stays closer to ARAI numbers.",
      },
      {
        question: "Can I calculate CNG or Diesel costs here?",
        answer:
          "Yes. Simply enter local Diesel (₹/L) or CNG (₹/kg) price and your vehicle's average km/L or km/kg mileage.",
      },
      {
        question: "How accurate is the 22-working-day monthly commute estimate?",
        answer:
          "It multiplies your single-trip (or daily round-trip if Round Trip is checked) fuel cost by 22 typical corporate working days per month. Check Round Trip if your entered distance is one-way from home to office.",
      },
      {
        question: "How can I reduce my monthly fuel spend?",
        answer:
          "Maintaining proper tyre pressure, avoiding harsh acceleration, using cruise speed on highways, turning off the engine at long signals, and carpooling can cut fuel bills by 10% to 20%.",
      },
    ],
    relatedCalculatorSlugs: ["running-cost", "ev-vs-petrol", "car-loan-emi", "bike-loan-emi"],
    relatedBlogSlugs: ["ev-vs-petrol-car-india-cost-guide"],
    affiliate: {
      title: "Earn Fuel Cashback with Indian Fuel Credit Cards",
      description:
        "Compare co-branded IndianOil, BPCL, and HPCL credit cards offering surcharge waivers and 4%–7% reward points on fuel.",
      ctaLabel: "Explore Fuel Cards",
      href: publicEnv.affiliateFuelCardUrl,
      partnerName: "Card & Fuel Partners",
      badge: "Fuel Rewards",
    },
  },
];

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return CALCULATORS.find((item) => item.slug === slug);
}

export function getCalculatorsByCategory(): Array<{
  category: CalculatorCategory;
  calculators: CalculatorDefinition[];
}> {
  const order: CalculatorCategory[] = ["Loans & EMI", "Savings & Investments", "Automobile & Fuel"];
  return order
    .map((category) => ({
      category,
      calculators: CALCULATORS.filter((calc) => calc.category === category),
    }))
    .filter((group) => group.calculators.length > 0);
}

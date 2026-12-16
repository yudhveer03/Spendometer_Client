import type { CalculatorSlug } from "@/lib/calculators/registry";
import { VehicleLoanEmiCalculator } from "@/components/calculators/widgets/VehicleLoanEmiCalculator";
import { GeneralLoanEmiCalculator } from "@/components/calculators/widgets/GeneralLoanEmiCalculator";
import { SipCalculator } from "@/components/calculators/widgets/SipCalculator";
import { FdCalculator } from "@/components/calculators/widgets/FdCalculator";
import { RdCalculator } from "@/components/calculators/widgets/RdCalculator";
import { InterestCalculator } from "@/components/calculators/widgets/InterestCalculator";
import { EvVsPetrolCalculator } from "@/components/calculators/widgets/EvVsPetrolCalculator";
import { RunningCostCalculator } from "@/components/calculators/widgets/RunningCostCalculator";
import { FuelCostCalculator } from "@/components/calculators/widgets/FuelCostCalculator";

interface CalculatorRendererProps {
  slug: CalculatorSlug;
}

export function CalculatorRenderer({ slug }: CalculatorRendererProps) {
  switch (slug) {
    case "car-loan-emi":
      return <VehicleLoanEmiCalculator variant="car" />;
    case "bike-loan-emi":
      return <VehicleLoanEmiCalculator variant="bike" />;
    case "loan-emi":
      return <GeneralLoanEmiCalculator />;
    case "sip":
      return <SipCalculator />;
    case "fd":
      return <FdCalculator />;
    case "rd":
      return <RdCalculator />;
    case "simple-compound-interest":
      return <InterestCalculator />;
    case "ev-vs-petrol":
      return <EvVsPetrolCalculator />;
    case "running-cost":
      return <RunningCostCalculator />;
    case "fuel-cost":
      return <FuelCostCalculator />;
  }
}

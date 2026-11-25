import { arManagement } from "./ar-management";
import { dentalBilling } from "./dental-billing";
import { digitalMarketing } from "./digital-marketing";
import { eligibilityVerification } from "./eligibility-verification";
import { healthcareBi } from "./healthcare-bi";
import { medicalBillingAndCoding } from "./medical-billing-and-coding";
import { mipsReportingServices } from "./mips-reporting-services";
import { noCostBillingAnalysis } from "./no-cost-billing-analysis";
import { oonReimbursementSolutions } from "./oon-reimbursement-solutions";
import { priorAuthorization } from "./prior-authorization";
import { providerCredentialing } from "./provider-credentialing";
import { revenueCycleManagement } from "./revenue-cycle-management";
import type { ServiceContent } from "./types";

/** One entry per service. The page template reads everything from here. */
export const serviceContent: Record<string, ServiceContent> = Object.fromEntries(
  [
    revenueCycleManagement,
    medicalBillingAndCoding,
    noCostBillingAnalysis,
    providerCredentialing,
    digitalMarketing,
    priorAuthorization,
    eligibilityVerification,
    arManagement,
    healthcareBi,
    dentalBilling,
    oonReimbursementSolutions,
    mipsReportingServices,
  ].map((item) => [item.slug, item]),
);

export type { ServiceContent } from "./types";

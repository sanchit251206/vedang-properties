export const registrySources = {
  collectorRates: "https://sasnagar.nic.in/document-category/collector-rates-of-property/",
  easyRegistry: "https://easyregistry.punjab.gov.in/",
  punjabFees: "https://cag.gov.in/webroot/uploads/download_audit_report/2024/Revenue-Report-6-of-2025-English-069b80b9fbeaf87.22849838.pdf#page=77",
  gmadaTransfers: "https://www.gmada.gov.in/sites/default/files/documents/GMADA_NOC-by-Nutan.pdf#page=2",
  propertyTds: "https://www.incometaxindia.gov.in/documents/20117/42998/TDS-Purchase-of-Immovable-property_2026-07-29_05-34-44_30041d_en.pdf/21d2c550-98de-0977-ccdd-7cc4391ab5bf#page=1",
  rentTds: "https://www.incometaxindia.gov.in/documents/20117/42998/Section-393_2026-04-01_05-15-05_249d73_en.pdf/e3e175fc-b0b9-b1b1-b533-083cff93fcbd#page=1",
  gstBuildingSales: "https://cbic-gst.gov.in/pdf/e-version-gst-fliers/eflier-meaning-scopeofsupply14062017.pdf#page=2",
  gstRentReverseCharge: "https://gstcouncil.gov.in/cgst-rate-notification?field_rate_year_tid=39",
  form141: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/form-141-challan-cum-statement-deduction-tax-us-3931-3932",
};

export const REGISTRATION_FEE_CAP = 200_000;
export const PROPERTY_TDS_THRESHOLD = 5_000_000;

export function calculateSaleFees(consideration: number, stampDutyValue: number, basicRate: number) {
  const valuation = Math.max(consideration, stampDutyValue);
  const basicDuty = Math.round(valuation * basicRate);
  const socialInfrastructureCess = Math.round(valuation * 0.01);
  const infrastructureFee = Math.round(valuation * 0.01);
  const specialInfrastructureFee = Math.round(valuation * 0.0025);
  const uncappedRegistrationFee = Math.round(valuation * 0.01);
  const registrationFee = Math.min(REGISTRATION_FEE_CAP, Math.max(50, uncappedRegistrationFee));

  return {
    valuation,
    basicDuty,
    socialInfrastructureCess,
    infrastructureFee,
    specialInfrastructureFee,
    registrationFee,
    uncappedRegistrationFee,
    total: basicDuty + socialInfrastructureCess + infrastructureFee + specialInfrastructureFee + registrationFee,
    residentTds: valuation >= PROPERTY_TDS_THRESHOLD ? Math.round(valuation * 0.01) : 0,
  };
}

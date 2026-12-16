"use client";

import { useState } from "react";
import Link from "next/link";
import { contact } from "@/data/contact";
import { calculateSaleFees, registrySources, REGISTRATION_FEE_CAP } from "@/data/propertyRegistry";

const modes = [
  { id: "sale", label: "Sale deed", description: "Buying a property" },
  { id: "gmada", label: "GMADA transfer", description: "Before the conveyance deed" },
  { id: "family", label: "Family transfer", description: "Transfer to an eligible relative" },
] as const;

const buyerRates = [
  { id: "female", label: "Sole female buyer", basicRate: 0.03 },
  { id: "joint", label: "Joint male and female buyers", basicRate: 0.04 },
  { id: "standard", label: "Standard rate", basicRate: 0.05 },
] as const;

const gmadaRates = [
  { id: "site", label: "Residential or commercial site (2.5%)", rate: 0.025 },
  { id: "house", label: "House allotted by GMADA (5%)", rate: 0.05 },
] as const;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const money = (value: number) => rupees.format(value);
const numberField = "mt-2 min-h-12 w-full rounded-xl border border-[#c0ceca] bg-white px-3 py-2.5 text-base text-[#10383a] hover:border-[#78918a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28645a]";
const panelLink = "inline-block font-semibold text-[#285846] underline underline-offset-2";
const resultLink = "font-semibold text-[#f2d68c] underline underline-offset-2";

function parseAmount(value: string | number) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 && amount <= Number.MAX_SAFE_INTEGER ? amount : 0;
}

function AmountInput({
  id, label, value, onChange, step = 1,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#10383a]">{label}</label>
      <input id={id} type="number" min={0} step={step} value={value}
        onChange={(event) => onChange(event.target.value)} className={numberField} />
    </div>
  );
}

function FeeRow({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <dt className="text-white/80">{label}</dt>
      <dd className="shrink-0 font-semibold tabular-nums">{money(amount)}</dd>
    </div>
  );
}

export function StampDutyCalculator() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("sale");
  const [consideration, setConsideration] = useState("");
  const [valuationMethod, setValuationMethod] = useState<"official" | "area">("official");
  const [stampValue, setStampValue] = useState("");
  const [area, setArea] = useState("");
  const [collectorRate, setCollectorRate] = useState("");
  const [unit, setUnit] = useState<"sq yd" | "sq ft">("sq yd");
  const [buyer, setBuyer] = useState<(typeof buyerRates)[number]["id"]>("standard");
  const [seller, setSeller] = useState<"resident" | "nonresident">("resident");
  const [saleOtherCharges, setSaleOtherCharges] = useState("");
  const [allotment, setAllotment] = useState("");
  const [gmadaCategory, setGmadaCategory] = useState<(typeof gmadaRates)[number]["id"]>("site");
  const [gmadaProcessingFee, setGmadaProcessingFee] = useState("");
  const [familyCharge, setFamilyCharge] = useState("");

  const salePrice = parseAmount(consideration);
  const manualValuation = parseAmount(stampValue);
  const collectorEstimate = parseAmount(Math.round(parseAmount(area) * parseAmount(collectorRate)));
  const stampDutyValue = valuationMethod === "official" ? manualValuation : collectorEstimate;
  const basicRate = buyerRates.find((item) => item.id === buyer)?.basicRate ?? 0.05;
  const sale = salePrice > 0 && stampDutyValue > 0 ? calculateSaleFees(salePrice, stampDutyValue, basicRate) : null;
  const otherCharges = parseAmount(saleOtherCharges);
  const gmadaRate = gmadaRates.find((item) => item.id === gmadaCategory)?.rate ?? 0.025;
  const originalAllotmentPrice = parseAmount(allotment);
  const transferFee = Math.round(originalAllotmentPrice * gmadaRate);
  const processingFee = parseAmount(gmadaProcessingFee);
  const parsedFamilyCharge = Number(familyCharge);
  const familyFees = familyCharge !== "" && parseAmount(parsedFamilyCharge) === parsedFamilyCharge
    ? parsedFamilyCharge
    : null;
  const total = mode === "sale"
    ? sale && sale.total + otherCharges
    : mode === "gmada"
      ? originalAllotmentPrice > 0 ? transferFee + processingFee : null
      : familyFees;
  const selectedMode = modes.find((item) => item.id === mode)?.label ?? modes[0].label;
  const summary = total === null
    ? `Hello Vedang Properties, I would like help checking the fees for a ${selectedMode}.`
    : `Hello Vedang Properties, I estimated ${money(total)} for a ${selectedMode}. Please help me check the charges for my property.`;
  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(summary)}`;
  const areaValuation = valuationMethod === "area";
  const requiredDetails = {
    sale: [
      { id: "agreement-price", label: "Agreement price", hint: "Use the amount in your sale agreement.", entered: salePrice > 0 },
      areaValuation
        ? {
            id: parseAmount(area) > 0 ? "calc-collector-rate" : "calc-area",
            label: "Property area and collector rate",
            hint: "Use the rate for your locality and match it to the area unit.",
            entered: stampDutyValue > 0,
          }
        : { id: "calc-stamp-value", label: "Official stamp-duty value", hint: "Use the assessed value for the property.", entered: stampDutyValue > 0 },
    ],
    gmada: [
      { id: "calc-allotment", label: "Original allotment or auction price", hint: "Use the amount on the GMADA allotment or auction letter.", entered: originalAllotmentPrice > 0 },
    ],
    family: [
      { id: "calc-family-charge", label: "Confirmed Sub-Registrar charges", hint: "Enter the total the Sub-Registrar confirmed for your deed.", entered: familyFees !== null },
    ],
  }[mode];
  const nextDetail = requiredDetails.find((detail) => !detail.entered);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-7" data-analytics-placement="stamp_duty_calculator">
      <div className="rounded-3xl border border-[#dce2da] bg-white p-4 shadow-[0_12px_36px_-28px_#143c35] sm:p-7">
        <h2 className="text-2xl font-semibold tracking-tight text-[#10383a]">Property details</h2>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">Choose a transaction and enter the figures for your property.</p>
        <a href="#registry-estimate" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-[#285846] underline underline-offset-2 lg:hidden">
          {total === null ? "View required details" : "View your result"} <span className="ml-1.5" aria-hidden="true">↓</span>
        </a>
        <fieldset className="mt-5 min-w-0">
          <legend className="sr-only">Transaction type</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {modes.map((item) => (
              <button key={item.id} type="button" aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
                className={`grid min-h-14 content-center gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28645a] sm:min-h-21 ${mode === item.id ? "border-[#28645a] bg-[#e8f1ec] text-[#10383a] ring-1 ring-[#28645a]" : "border-[#dce2da] bg-[#fafbf9] text-[#10383a] hover:border-[#78918a]"}`}>
                <span className="flex items-center gap-2 text-sm font-bold">
                  <span aria-hidden="true" className={`size-3 shrink-0 rounded-full border ${mode === item.id ? "border-[#28645a] bg-[#28645a] shadow-[inset_0_0_0_2px_#e8f1ec]" : "border-[#78918a]"}`} />
                  {item.label}
                </span>
                <span className="pl-5 text-xs leading-4 text-[#4b635f]">{item.description}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {mode === "sale" && (
          <div className="mt-6 grid gap-5">
            <AmountInput id="agreement-price" label="Agreement price (₹)" value={consideration} onChange={setConsideration} />
            <div className="grid gap-4 rounded-2xl border border-[#e0e8df] bg-[#f4f7f2] p-4">
              <div>
                <label htmlFor="valuation-method" className="block text-sm font-semibold text-[#10383a]">Valuation method</label>
                <select id="valuation-method" value={valuationMethod} className={numberField}
                  onChange={(event) => setValuationMethod(event.target.value === "area" ? "area" : "official")}>
                  <option value="official">Enter the official stamp-duty value</option>
                  <option value="area">Estimate from area and collector rate</option>
                </select>
              </div>
              {valuationMethod === "official" ? (
                <AmountInput id="calc-stamp-value" label="Official stamp-duty value (₹)" value={stampValue} onChange={setStampValue} />
              ) : (
                <div className="grid gap-3 sm:grid-cols-[1fr_1fr_0.7fr]">
                  <AmountInput id="calc-area" label="Property area" value={area} onChange={setArea} step={0.01} />
                  <AmountInput id="calc-collector-rate" label="Collector rate (₹ per unit)" value={collectorRate} onChange={setCollectorRate} />
                  <div>
                    <label htmlFor="calc-unit" className="block text-sm font-semibold text-[#10383a]">Area unit</label>
                    <select id="calc-unit" value={unit} className={numberField}
                      onChange={(event) => setUnit(event.target.value === "sq ft" ? "sq ft" : "sq yd")}>
                      <option value="sq yd">Sq yd</option>
                      <option value="sq ft">Sq ft</option>
                    </select>
                  </div>
                  {collectorEstimate > 0 && (
                    <p className="text-sm text-slate-600 sm:col-span-3">
                      Estimated collector value for {area} {unit} is <strong>{money(collectorEstimate)}</strong>.
                    </p>
                  )}
                </div>
              )}
              <p className="text-sm leading-6 text-slate-600">
                Look up the tehsil, category, and unit in the{" "}
                <a className={panelLink} href={registrySources.collectorRates}>district collector schedules</a>.
                Use the assessed value when the schedule calls for adjustments.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="calc-buyer" className="block text-sm font-semibold text-[#10383a]">Buyer ownership</label>
                <select id="calc-buyer" className={numberField} value={buyer}
                  onChange={(event) => setBuyer(event.target.value as typeof buyer)}>
                  {buyerRates.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="calc-seller" className="block text-sm font-semibold text-[#10383a]">Seller’s tax residency</label>
                <select id="calc-seller" className={numberField} value={seller}
                  onChange={(event) => setSeller(event.target.value === "nonresident" ? "nonresident" : "resident")}>
                  <option value="resident">Resident seller</option>
                  <option value="nonresident">Non-resident seller</option>
                </select>
              </div>
            </div>
            <AmountInput id="calc-sale-other" label="Other charges from your quote (₹, optional)" value={saleOtherCharges} onChange={setSaleOtherCharges} />
          </div>
        )}

        {mode === "gmada" && (
          <div className="mt-6 grid gap-4">
            <p className="text-sm text-slate-600">
              Use this estimate for permission to transfer before the conveyance deed. Enter the price on
              the allotment or auction letter. Confirm the applicable rate and fees in the{" "}
              <a className={panelLink} href={registrySources.gmadaTransfers}>GMADA transfer checklist</a>{" "}
              and the demand for your property.
            </p>
            <AmountInput id="calc-allotment" label="Original allotment or auction price (₹)" value={allotment} onChange={setAllotment} />
            <div>
              <label htmlFor="calc-gmada-type" className="block text-sm font-semibold text-[#10383a]">GMADA property category</label>
              <select id="calc-gmada-type" className={numberField} value={gmadaCategory}
                onChange={(event) => setGmadaCategory(event.target.value === "house" ? "house" : "site")}>
                {gmadaRates.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </div>
            <AmountInput id="calc-gmada-processing" label="Processing and other charges on your demand (₹, optional)" value={gmadaProcessingFee} onChange={setGmadaProcessingFee} />
          </div>
        )}

        {mode === "family" && (
          <div className="mt-6 grid gap-4">
            <p className="text-sm text-slate-600">
              Punjab remissions can apply to eligible lifetime transfers between specified family members.
              Ask the Sub-Registrar to confirm the deed, relationship, eligibility, and any remaining fees.
            </p>
            <AmountInput id="calc-family-charge" label="Total charges confirmed by the Sub-Registrar (₹)" value={familyCharge} onChange={setFamilyCharge} />
          </div>
        )}
      </div>

      <section id="registry-estimate" tabIndex={-1} className="scroll-mt-24 rounded-3xl border border-[#295950] bg-[radial-gradient(ellipse_at_top_right,#225849,#10383a_60%)] p-5 text-white shadow-[0_18px_40px_-24px_#10383a] sm:p-7" aria-labelledby="registry-estimate-heading">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 id="registry-estimate-heading" className="text-sm font-semibold text-[#f2d68c]">
            {mode === "sale" ? "Estimated registry charges" : mode === "gmada" ? "Estimated GMADA transfer charges" : "Confirmed family transfer charges"}
          </h2>
          {total !== null && mode !== "family" && (
            <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
              Your estimate
            </span>
          )}
        </div>
        <p className={`mt-2 break-words text-3xl font-semibold tracking-tight tabular-nums ${total === null ? "" : "sm:text-5xl"}`} aria-live="polite">
          {total === null ? "What you’ll need" : money(total)}
        </p>
        {total === null && (
          <>
            <p className="mt-2 text-sm leading-6 text-white/80">
              {mode === "family"
                ? "Check which charges apply to your transfer with the Sub-Registrar."
                : "Your estimate appears here when you enter the required details."}
            </p>
            <ul className="mt-4 divide-y divide-white/15 rounded-xl border border-white/15 bg-white/8">
              {requiredDetails.map((detail) => (
                <li key={detail.label} className="flex items-start justify-between gap-3 px-3.5 py-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{detail.label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-white/80">{detail.hint}</p>
                  </div>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold ${detail.entered ? "border-[#bbebd2]/30 text-[#bbebd2]" : "border-[#f2d68c]/40 text-[#f2d68c]"}`}>
                    {detail.entered ? "Entered" : "Needed"}
                  </span>
                </li>
              ))}
            </ul>
            {mode === "sale" && (
              <p className="mt-4 text-sm leading-6 text-white/80">
                You’ll see stamp duty and registration charges itemised, with property purchase TDS shown separately.
              </p>
            )}
          </>
        )}
        {mode === "sale" && sale && (
          <>
            <dl className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="min-w-0 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5">
                <dt className="text-xs leading-5 text-white/80">Agreement price</dt>
                <dd className="break-words text-sm font-semibold tabular-nums sm:text-base">{money(salePrice)}</dd>
              </div>
              <div className="min-w-0 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5">
                <dt className="text-xs leading-5 text-white/80">{areaValuation ? "Estimated collector value" : "Stamp-duty value"}</dt>
                <dd className="break-words text-sm font-semibold tabular-nums sm:text-base">{money(stampDutyValue)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Fees are based on <strong className="text-white">{money(sale.valuation)}</strong>.
              {areaValuation && " Verify the estimated collector value before relying on it."}
            </p>
            <h3 className="mt-5 border-b border-white/20 pb-2 text-xs font-semibold tracking-wide text-[#f2d68c]">Fee breakdown</h3>
            <dl className="divide-y divide-white/10 text-sm">
              <FeeRow label={`Basic stamp duty (${Math.round(basicRate * 100)}%)`} amount={sale.basicDuty} />
              <FeeRow label="Social Infrastructure Cess (1%)" amount={sale.socialInfrastructureCess} />
              <FeeRow label="Infrastructure Development Fee (1%)" amount={sale.infrastructureFee} />
              <FeeRow label="Special Infrastructure Development Fee (0.25%)" amount={sale.specialInfrastructureFee} />
              <FeeRow label={sale.uncappedRegistrationFee > REGISTRATION_FEE_CAP ? "Registration fee (₹2 lakh cap)" : "Registration fee"} amount={sale.registrationFee} />
              {otherCharges > 0 && <FeeRow label="Other charges entered" amount={otherCharges} />}
            </dl>
            <div className="mt-4 rounded-xl border border-white/15 bg-[#082728]/55 p-3.5 text-sm leading-6 text-white/85">
              <p className="font-semibold text-white">Property purchase TDS</p>
              {seller === "nonresident" ? (
                <p>
                  Section 393(2) withholding applies on gross NRI sale consideration (use Form 141 Schedule E via PAN for eligible Individual/HUF buyers, or seller Form 128 lower TDS certificate).{" "}
                  <Link
                    href="/blog/nri-buying-selling-property-mohali-punjab-tds-form-128-poa-repatriation"
                    className={resultLink}
                  >
                    Read the complete NRI TDS &amp; repatriation guide →
                  </Link>
                </p>
              ) : sale.residentTds > 0 ? (
                <p><strong>{money(sale.residentTds)}</strong> estimated withholding on an eligible purchase. Report it under Section 393(1) using Form 141, Schedule B, for payments or credits from 1 April 2026.</p>
              ) : (
                <p><strong>₹0</strong> on these inputs. Both amounts are below ₹50 lakh.</p>
              )}
              <p className="mt-2">Withholding comes from the seller’s payment and sits outside the registry total. <a className={resultLink} href={registrySources.form141}>Income Tax Department filing guide</a></p>
            </div>
          </>
        )}
        {mode === "gmada" && total !== null && (
          <>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/20 text-sm">
              <FeeRow label="Original allotment or auction price" amount={originalAllotmentPrice} />
              <FeeRow label={`Transfer permission fee (${gmadaRate * 100}%)`} amount={transferFee} />
              {processingFee > 0 && <FeeRow label="Other charges entered" amount={processingFee} />}
            </dl>
            <p className="mt-4 text-sm text-white/80">Confirm processing, clearance, and any tax or registration charges for the specific transfer.</p>
          </>
        )}
        {mode === "family" && total !== null && (
          <div className="mt-5 rounded-xl border border-white/15 bg-white/8 px-4 py-3 text-sm leading-6 text-white/85">
            <p>Total entered from your Sub-Registrar quote.</p>
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {nextDetail && (
            <button type="button"
              onClick={() => document.getElementById(nextDetail.id)?.focus()}
              className="inline-flex min-h-11 items-center rounded-xl bg-[#f2d68c] px-4 text-sm font-bold text-[#10383a] hover:bg-[#ffe5a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d68c]">
              Go to {nextDetail.label.toLowerCase()} <span className="ml-2" aria-hidden="true">↗</span>
            </button>
          )}
          <a href={whatsappHref} target="_blank" rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-xl border border-white/30 px-4 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2d68c]">
            Ask on WhatsApp <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}

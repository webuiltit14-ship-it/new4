import { CompanyData } from "@/data/companyData";
import { InvoiceFormData } from "@/types/invoice";
import { getGstAmount } from "@/lib/invoiceCalculations";
import { getProprietorSealSrc } from "@/lib/companyStamps";

interface InvoicePreviewProps {
  company: CompanyData;
  data: InvoiceFormData;
}

const InvoicePreview = ({ company, data }: InvoicePreviewProps) => {
  const formatRs = (val: number) => val ? val.toString() : "";
  const formatPs = () => "";
  const gstAmount = getGstAmount(data);
  const proprietorSealSrc = getProprietorSealSrc(company.id);

  return (
    <div
      className="invoice-preview bg-white text-black mx-auto shadow-lg"
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "8mm 12mm",
        fontFamily: "'Courier New', Courier, monospace",
        fontSize: "12px",
        lineHeight: "1.5"
      }}>
      
      {/* Header */}
      <div className="text-center mb-1">
        <div className="text-right" style={{ fontSize: "12px" }}>
          : 2242475, Cell: {company.phone1}, {company.phone2}
        </div>
        <div
          className="font-bold tracking-wide"
          style={{ fontSize: "26px", lineHeight: 1.15 }}
        >
          {company.name}
        </div>
        <div className="font-bold" style={{ fontSize: "14px", lineHeight: 1.3 }}>
          {company.subtitle}
        </div>
        <div className="font-bold" style={{ fontSize: "12px", lineHeight: 1.3 }}>
          {company.address}
        </div>
      </div>

      {/* Tax Invoice / Date row */}
      <div
        className="flex justify-between items-start mt-3 mb-2 font-bold"
        style={{ fontSize: "15px", lineHeight: 1.35 }}
      >
        <div>
          <div>TAX INVOICE:</div>
          <div>{data.paymentType.toUpperCase()}</div>
        </div>
        <div className="text-right">
          <span>Date: </span>
          {data.date ? new Date(data.date).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" }) : ""}
        </div>
      </div>

      {/* Customer Details */}
      <div className="mb-3 font-bold" style={{ fontSize: "14px", lineHeight: 1.45 }}>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Invoice No</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.invoiceNo}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Name of the Company</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.customerCompany}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Name of the party</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.partyName}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Address</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.address}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>GSTIN</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.gstin}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Vehicle Number</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.vehicleNumber}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Date of use</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.dateOfUse ? new Date(data.dateOfUse).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" }) : ""}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>To Date</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.toDate ? new Date(data.toDate).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" }) : ""}</span>
        </div>
        <div className="flex">
          <span className="shrink-0" style={{ width: "190px" }}>Tour</span>
          <span className="shrink-0">:</span>
          <span className="ml-2">{data.tour}</span>
        </div>
      </div>

      {/* Particulars Table */}
      <table
        className="w-full border-collapse border border-black font-bold"
        style={{ fontSize: "13px", lineHeight: 1.35 }}
      >
        <thead>
          <tr>
            <th className="border border-black p-1 text-left" rowSpan={2} style={{ width: "70%" }}>
              PARTICULARS
            </th>
            <th className="border border-black p-1 text-center" colSpan={2}>
              AMOUNT
            </th>
          </tr>
          <tr>
            <th className="border border-black p-1 text-right w-[60px]">Rs.</th>
            <th className="border border-black p-1 text-right w-[40px]">Ps.</th>
          </tr>
        </thead>
        <tbody>
          <Row label={`Car Hire Charges: For ${data.carHireDays || '...'} Days @ Rs. ${data.ratePerDay || '...'} /Day`} rs={formatRs(data.carHireDays * data.ratePerDay)} ps={formatPs()} />
          <Row label={`Airport and back (Allowing 5 hours & 50 Kms)`} rs={formatRs(data.airportAmount)} ps={formatPs()} />
          <Row label={`Hills & Back (Allowing 5 hrs & 30 kms)`} rs={formatRs(data.hillsAmount)} ps={formatPs()} />
          <Row label={`Starting Km: ${data.startingKm}, Ending Km: ${data.endingKm}`} rs="" ps="" />
          <Row label={`Total Running Kms ${data.totalRunningKms} @ Rs. ${data.ratePerKm} / Km.`} rs={formatRs(data.totalRunningKms * data.ratePerKm)} ps={formatPs()} />
          <Row label={`Extra Running Kms ${data.extraRunningKms || '...'} @ Rs. ${data.extraRunningKmsRate || '...'} / Km`} rs={formatRs(data.extraRunningKms * data.extraRunningKmsRate)} ps={formatPs()} />
          <Row label={`Extra Running Hrs ${data.extraRunningHrs || '...'} @ Rs. ${data.extraRunningHrsRate || '...'} / Hrs`} rs={formatRs(data.extraRunningHrs * data.extraRunningHrsRate)} ps={formatPs()} />
          <Row label={`Driver Batta for ${data.driverBattaDays || '...'} Days Rs. ${data.driverBattaRate || '...'} X ${data.driverBattaDays || '...'} Days`} rs={formatRs(data.driverBattaDays * data.driverBattaRate)} ps={formatPs()} />
          <Row label={`Night Halt Charges for ${data.nightHaltDays || '...'} Nights Rs. ${data.nightHaltCharges || '...'} X ${data.nightHaltDays || '...'} Days`} rs={formatRs(data.nightHaltCharges * data.nightHaltDays)} ps={formatPs()} />
          <Row label={`Fuel ${data.fuelLitres || '...'} Ltrs. @ Rs. ${data.fuelRate || '...'}`} rs={formatRs(data.fuelLitres * data.fuelRate)} ps={formatPs()} />
          <Row label={`Oil ${data.oilLitres || '...'} Ltrs @ Rs. ${data.oilRate || '...'}`} rs={formatRs(data.oilLitres * data.oilRate)} ps={formatPs()} />
          <Row label="Toll Gates" rs={formatRs(data.tollGates)} ps={formatPs()} />
          <Row label="Other State Permit" rs={formatRs(data.otherStatePermit)} ps={formatPs()} />
          <Row
            label={
              data.gstPercent > 0
                ? `GST @ ${data.gstPercent}%`
                : "GST"
            }
            rs={data.gstPercent > 0 ? formatRs(gstAmount) : ""}
            ps={formatPs()}
          />
          {/* Spacer rows */}
          <Row label="" rs="" ps="" />
          <tr className="font-bold">
            <td className="border border-black p-1 text-right">Total</td>
            <td className="border border-black p-1 text-right">{formatRs(data.totalAmount)}</td>
            <td className="border border-black p-1 text-right"></td>
          </tr>
        </tbody>
      </table>

      {/* Amount in words */}
      <div className="border border-black border-t-0 p-1 font-bold" style={{ fontSize: "13px", lineHeight: 1.35 }}>
        <span>Rupees in Words: </span>
        {data.amountInWords}
      </div>

      {/* Bank Details */}
      <div className="border border-black border-t-0 p-1 font-bold" style={{ fontSize: "13px", lineHeight: 1.35 }}>
        BANK NAME: {company.bankName}, BANK A/C NO: {company.accountNumber}, IFSC CODE: {company.ifscCode}
      </div>

      {/* Summary Table and Signature side by side */}
      <div className="flex justify-between items-start mt-3">
        {/* Summary Table - Left aligned */}
        <table
          className="border-collapse border border-black font-bold"
          style={{ width: "50%", fontSize: "13px", lineHeight: 1.35 }}
        >
          <thead>
            <tr>
              <th className="border border-black p-1 text-left" style={{ width: "40%" }}></th>
              <th className="border border-black p-1 text-center">Rs.</th>
              <th className="border border-black p-1 text-center">Ps.</th>
            </tr>
          </thead>
          <tbody>
            <tr className="font-bold">
              <td className="border border-black p-1">Total</td>
              <td className="border border-black p-1 text-right whitespace-nowrap">Rs. {data.totalAmount ? `${data.totalAmount} /-` : ''}</td>
              <td className="border border-black p-1 text-right"></td>
            </tr>
            <tr className="font-bold">
              <td className="border border-black p-1">Advance</td>
              <td className="border border-black p-1 text-right whitespace-nowrap">Rs. {data.advance ? `${data.advance} /-` : ''}</td>
              <td className="border border-black p-1 text-right"></td>
            </tr>
            <tr className="font-bold">
              <td className="border border-black p-1">Balance</td>
              <td className="border border-black p-1 text-right whitespace-nowrap">Rs. {data.balance ? `${data.balance} /-` : ''}</td>
              <td className="border border-black p-1 text-right"></td>
            </tr>
          </tbody>
        </table>

        {/* Signature - Right aligned */}
        <div className="text-right">
          <div
            className={`font-bold ${proprietorSealSrc ? "mb-3" : "mb-12"}`}
            style={{ fontSize: "16px", lineHeight: 1.3 }}
          >
            FOR {company.name}
          </div>
          {proprietorSealSrc && (
            <div className="flex justify-end mb-2 print:mb-2">
              <img
                src={proprietorSealSrc}
                alt=""
                className="h-32 w-auto max-w-[160px] object-contain object-right"
                aria-hidden
              />
            </div>
          )}
          <div className="font-bold" style={{ fontSize: "18px", lineHeight: 1.3 }}>
            {company.proprietor}
          </div>
        </div>
      </div>
    </div>);

};

const Row = ({ label, rs, ps }: { label: string; rs: string; ps: string }) => (
  <tr className="font-bold">
    <td className="border border-black p-1">{label}</td>
    <td className="border border-black p-1 text-right">{rs}</td>
    <td className="border border-black p-1 text-right">{ps}</td>
  </tr>
);


export default InvoicePreview;
export interface CompanyData {
  id: string;
  name: string;
  subtitle: string;
  address: string;
  phone1: string;
  phone2: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  proprietor: string;
  gstin: string;
}

export const companies: CompanyData[] = [
  {
    id: "sri-nikhila-travels",
    name: "SRI NIKHILA TRAVELS",
    subtitle: "TOURIST CAR OPERATORS, ROUND THE CLOCK SERVICE",
    address: "Tirupati - 517501.",
    phone1: "98482 00000",
    phone2: "90320 00000",
    bankName: "UNION BANK OF INDIA",
    accountNumber: "435901010035119",
    ifscCode: "UBIN0543594",
    proprietor: "Proprietor",
    gstin: "",
  },
  {
    id: "psr-travels",
    name: "P.S.R TRAVELS",
    subtitle: "CAR RENTAL & TOUR OPERATORS",
    address: "Tirupati - 517501.",
    phone1: "99887 00000",
    phone2: "98765 00000",
    bankName: "STATE BANK OF INDIA",
    accountNumber: "38291047562",
    ifscCode: "SBIN0003421",
    proprietor: "Proprietor",
    gstin: "",
  },
  {
    id: "sarada-cabs",
    name: "SARADA CABS",
    subtitle: "TOURIST CAR OPERATORS, ROUND THE CLOCK SERVICE",
    address: "5-15, OTERU, Tirupati - 517501.",
    phone1: "98482 36288",
    phone2: "90320 36288",
    bankName: "UNION BANK OF INDIA",
    accountNumber: "435901010035119",
    ifscCode: "UBIN0543594",
    proprietor: "Proprietor",
    gstin: "",
  },
  {
    id: "muni-travels",
    name: "MUNI TRAVELS",
    subtitle: "A/C & NON A/C CARS FOR TOURS & TRAVELS",
    address: "Tirupati - 517501.",
    phone1: "94401 00000",
    phone2: "87654 00000",
    bankName: "CANARA BANK",
    accountNumber: "0912010045678",
    ifscCode: "CNRB0000912",
    proprietor: "Proprietor",
    gstin: "",
  },
  {
    id: "anjanamma-travels",
    name: "ANJANAMMA TRAVELS",
    subtitle: "RELIABLE TOUR OPERATORS",
    address: "Tirupati - 517501.",
    phone1: "93456 00000",
    phone2: "91234 00000",
    bankName: "INDIAN BANK",
    accountNumber: "6789012345",
    ifscCode: "IDIB000T012",
    proprietor: "Proprietor",
    gstin: "",
  },
];

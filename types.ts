export interface School {
  name: string;
  address: string;
  logo: string;
}

export interface University {
  name: string;
  location: string;
  logo: string;
}

export interface SalaryComponents {
  basic: number;
  hra: number;
  specialAllowance: number;
  transportAllowance: number;
  gross: number;
  federalTax: number;
  socialSecurity: number; // 6.2%
  medicare: number; // 1.45%
  stateTax: number; // 0 for TX
  healthInsurance: number;
  totalDeductions: number;
  netPay: number;
}

export interface StaffProfile {
  fullName: string;
  designation: string;
  department: string;
  employeeId: string;
  joiningDate: string;
  payPeriodStart: string;
  payPeriodEnd: string;
  payDate: string;
  bankName: string;
  accountNumber: string;
  salary: SalaryComponents;
}

export interface FeeComponent {
  description: string;
  amount: number;
}

export interface StudentProfile {
  fullName: string;
  rollNumber: string;
  course: string;
  semester: string;
  academicYear: string;
  paymentDate: string; // Will be set to 8 months ago
  receiptNo: string;
  paymentMode: string;
  transactionId: string;
  fees: {
    components: FeeComponent[];
    totalAmount: number;
  };
}

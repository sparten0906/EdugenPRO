import React, { forwardRef } from 'react';
import { School, StaffProfile } from '../types';

interface SalarySlipProps {
  school: School;
  staff: StaffProfile;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const numberToWords = (amount: number): string => {
  // Simplified for display
  return `${formatCurrency(amount).replace('$', '')} Dollars Only`;
};

export const SalarySlip = forwardRef<HTMLDivElement, SalarySlipProps>(({ school, staff }, ref) => {
  const currentDate = new Date(staff.payDate);
  const monthYear = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div 
        ref={ref}
        id="salary-slip-element"
        className="bg-white shadow-xl min-h-[1000px] print:shadow-none flex flex-col font-sans text-slate-900"
      >
        {/* Header Section */}
        <div className="px-10 py-8 border-b-4 border-slate-800 flex justify-between items-center bg-slate-50">
           <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-white p-2 border border-slate-200 rounded-lg flex items-center justify-center">
                 <img src={school.logo} alt="Logo" className="max-w-full max-h-full object-contain" crossOrigin="anonymous"/>
              </div>
              <div>
                 <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{school.name}</h1>
                 <p className="text-sm text-slate-600 font-medium">{school.address}</p>
                 <p className="text-xs text-slate-500 mt-1">Tax ID: 74-1829302</p>
              </div>
           </div>
           <div className="text-right">
              <h2 className="text-3xl font-light text-slate-400 uppercase tracking-widest">Payslip</h2>
              <p className="text-lg font-bold text-slate-900 mt-1">{monthYear}</p>
           </div>
        </div>

        {/* Info Strip */}
        <div className="bg-slate-800 text-white px-10 py-3 flex justify-between text-xs font-medium uppercase tracking-wider">
           <div>Pay Date: <span className="text-slate-300 ml-1">{staff.payDate}</span></div>
           <div>Pay Period: <span className="text-slate-300 ml-1">{staff.payPeriodStart} - {staff.payPeriodEnd}</span></div>
           <div>Currency: <span className="text-slate-300 ml-1">USD ($)</span></div>
        </div>

        {/* Employee Details Grid */}
        <div className="px-10 py-8">
           <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              <div className="space-y-4">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-1 mb-2">Employee Details</h3>
                 <div className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-slate-500 font-medium">Name</span>
                    <span className="col-span-2 font-bold">{staff.fullName}</span>
                    
                    <span className="text-slate-500 font-medium">Employee ID</span>
                    <span className="col-span-2 font-mono font-bold">{staff.employeeId}</span>
                    
                    <span className="text-slate-500 font-medium">Designation</span>
                    <span className="col-span-2">{staff.designation}</span>
                    
                    <span className="text-slate-500 font-medium">Department</span>
                    <span className="col-span-2">{staff.department}</span>
                 </div>
              </div>

              <div className="space-y-4">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-1 mb-2">Bank & Tax Details</h3>
                 <div className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-slate-500 font-medium">Bank Name</span>
                    <span className="col-span-2 font-bold">{staff.bankName}</span>
                    
                    <span className="text-slate-500 font-medium">Account No.</span>
                    <span className="col-span-2 font-mono">{staff.accountNumber}</span>
                    
                    <span className="text-slate-500 font-medium">SSN</span>
                    <span className="col-span-2 font-mono">***-**-6721</span>
                    
                    <span className="text-slate-500 font-medium">Filing Status</span>
                    <span className="col-span-2">Single</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Salary Details Table */}
        <div className="px-10 flex-grow">
           <div className="border border-slate-300 rounded-lg overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-2 bg-slate-100 border-b border-slate-300">
                 <div className="py-2 px-4 text-center font-bold text-xs uppercase tracking-wider text-slate-700 border-r border-slate-300">Earnings</div>
                 <div className="py-2 px-4 text-center font-bold text-xs uppercase tracking-wider text-slate-700">Deductions</div>
              </div>

              <div className="grid grid-cols-2">
                 {/* Earnings Column */}
                 <div className="border-r border-slate-300">
                    <div className="p-4 space-y-3">
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Basic Salary</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.basic)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Housing Allowance</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.hra)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Transport Allowance</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.transportAllowance)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Special Allowance</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.specialAllowance)}</span>
                       </div>
                    </div>
                    {/* Gross Total Row */}
                    <div className="bg-slate-50 p-4 border-t border-slate-300 flex justify-between items-center mt-12">
                        <span className="text-xs font-bold uppercase text-slate-500">Total Earnings (Gross)</span>
                        <span className="text-base font-bold text-slate-900">{formatCurrency(staff.salary.gross)}</span>
                    </div>
                 </div>

                 {/* Deductions Column */}
                 <div>
                    <div className="p-4 space-y-3">
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Federal Income Tax</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.federalTax)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Social Security (6.2%)</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.socialSecurity)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Medicare (1.45%)</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.medicare)}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Health Insurance</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(staff.salary.healthInsurance)}</span>
                       </div>
                    </div>
                    {/* Deduction Total Row */}
                    <div className="bg-slate-50 p-4 border-t border-slate-300 flex justify-between items-center mt-12">
                        <span className="text-xs font-bold uppercase text-slate-500">Total Deductions</span>
                        <span className="text-base font-bold text-slate-900">{formatCurrency(staff.salary.totalDeductions)}</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Net Pay Highlight */}
           <div className="flex justify-end mt-8">
              <div className="bg-slate-900 text-white p-6 rounded-xl w-1/2 shadow-lg">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Net Pay Distribution</span>
                    <span className="text-3xl font-bold">{formatCurrency(staff.salary.netPay)}</span>
                 </div>
                 <div className="border-t border-slate-700 pt-2 text-right">
                    <p className="text-xs text-slate-400 italic">{numberToWords(staff.salary.netPay)}</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Footer */}
        <div className="px-10 py-8 mt-auto">
           <div className="border-t border-slate-200 pt-6 flex justify-between items-end">
              <div className="w-1/2">
                 <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wide">
                    <strong>Confidential:</strong> This document contains sensitive personal data. 
                    Uncheck for errors within 5 business days. <br/>
                    Generated by EduStaff Pro System | USA Region
                 </p>
              </div>
              <div className="text-right">
                 <div className="inline-block text-center">
                    <span className="font-script text-2xl text-slate-900 block mb-1 font-bold italic" style={{fontFamily: 'serif'}}>Sarah Jenkins</span>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest border-t border-slate-300 pt-1 block">Payroll Director</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
});

SalarySlip.displayName = "SalarySlip";

import React, { forwardRef, useMemo } from 'react';
import { University, StudentProfile } from '../types';

interface FeeReceiptProps {
  university: University;
  student: StudentProfile;
}

const formatINR = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

const numberToWords = (num: number): string => {
  const a = [
    '', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ',
    'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const getLT20 = (n: number) => a[n];
  const get20Plus = (n: number) => b[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + a[n % 10] : '');

  if (num === 0) return '';
  
  const converter = (n: number): string => {
    if (n < 20) return getLT20(n);
    if (n < 100) return get20Plus(n);
    if (n < 1000) return getLT20(Math.floor(n / 100)) + 'Hundred ' + (n % 100 !== 0 ? converter(n % 100) : '');
    if (n < 100000) return converter(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 !== 0 ? converter(n % 1000) : '');
    if (n < 10000000) return converter(Math.floor(n / 100000)) + 'Lakh ' + (n % 100000 !== 0 ? converter(n % 100000) : '');
    return converter(Math.floor(n / 10000000)) + 'Crore ' + (n % 10000000 !== 0 ? converter(n % 10000000) : '');
  };

  return converter(num).trim();
};

export const FeeReceipt = forwardRef<HTMLDivElement, FeeReceiptProps>(({ university, student }, ref) => {
  
  const { processedFees, totalAmount } = useMemo(() => {
    let fees = [...student.fees.components];
    const hasTuition = fees.some(f => f.description.toLowerCase().includes('tuition'));
    if (!hasTuition) {
      fees.unshift({ description: "Tuition Fee", amount: 55000 });
    }
    const total = fees.reduce((sum, item) => sum + item.amount, 0);
    return { processedFees: fees, totalAmount: total };
  }, [student.fees]);

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div 
        ref={ref}
        id="fee-receipt-element"
        className="bg-white p-10 shadow-xl min-h-[900px] flex flex-col font-sans text-slate-900 border border-slate-200"
      >
        {/* Header - Formal & Centered */}
        <div className="text-center border-b-2 border-slate-900 pb-6 mb-8">
            <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-wide mb-2">{university.name}</h1>
            <p className="text-sm font-semibold text-slate-600 uppercase tracking-widest">{university.location}</p>
            <div className="mt-6 flex justify-center items-center gap-4">
                <div className="h-px bg-slate-300 w-16"></div>
                <h2 className="text-xl font-bold uppercase border-2 border-slate-900 px-6 py-1 inline-block">Official Fee Receipt</h2>
                <div className="h-px bg-slate-300 w-16"></div>
            </div>
        </div>

        {/* Metadata Row */}
        <div className="flex justify-between text-sm font-medium mb-8 px-4">
            <div>
                <span className="text-slate-500 uppercase tracking-wide text-xs">Receipt No:</span>
                <span className="ml-2 font-bold font-mono text-base">{student.receiptNo}</span>
            </div>
            <div>
                <span className="text-slate-500 uppercase tracking-wide text-xs">Date:</span>
                <span className="ml-2 font-bold text-base">{student.paymentDate}</span>
            </div>
            <div>
                <span className="text-slate-500 uppercase tracking-wide text-xs">Session:</span>
                <span className="ml-2 font-bold text-base">{student.academicYear}</span>
            </div>
        </div>

        {/* Student Section - Boxed */}
        <div className="bg-slate-50 border border-slate-200 p-6 rounded mb-8 relative">
            <div className="absolute top-0 left-0 bg-slate-200 text-slate-600 text-[10px] font-bold uppercase px-2 py-0.5 rounded-br">Student Profile</div>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mt-2">
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Student Name</span>
                    <span className="font-bold text-lg text-slate-900">{student.fullName}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Roll Number</span>
                    <span className="font-bold text-lg font-mono text-slate-900">{student.rollNumber}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Course / Branch</span>
                    <span className="font-semibold text-slate-800">{student.course}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Semester</span>
                    <span className="font-semibold text-slate-800">{student.semester}</span>
                </div>
            </div>
        </div>

        {/* Payment Meta */}
        <div className="mb-6 px-4">
            <p className="text-sm">
                <span className="font-bold text-slate-700">Payment Mode:</span> {student.paymentMode} 
                <span className="mx-3 text-slate-300">|</span> 
                <span className="font-bold text-slate-700">Transaction Ref:</span> <span className="font-mono">{student.transactionId}</span>
            </p>
        </div>

        {/* Fees Table */}
        <div className="flex-grow mb-8">
            <table className="w-full border-collapse border-t-2 border-slate-900">
                <thead>
                    <tr className="bg-slate-100 text-slate-900 text-xs uppercase tracking-wider">
                        <th className="py-3 px-4 text-center font-bold border-b border-slate-300 w-16">S.No</th>
                        <th className="py-3 px-4 text-left font-bold border-b border-slate-300">Description of Fees</th>
                        <th className="py-3 px-4 text-right font-bold border-b border-slate-300 w-40">Amount (INR)</th>
                    </tr>
                </thead>
                <tbody>
                    {processedFees.map((fee, index) => (
                        <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="py-3 px-4 text-center text-slate-500 font-medium text-sm">{index + 1}</td>
                            <td className="py-3 px-4 text-slate-800 font-medium text-sm">{fee.description}</td>
                            <td className="py-3 px-4 text-right text-slate-900 font-bold font-mono text-sm">{fee.amount.toLocaleString('en-IN')}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr className="bg-slate-900 text-white">
                        <td colSpan={2} className="py-4 px-6 text-right font-bold uppercase tracking-wider text-sm">Total Amount Paid</td>
                        <td className="py-4 px-4 text-right font-bold text-lg">{formatINR(totalAmount)}</td>
                    </tr>
                </tfoot>
            </table>
            
            <div className="mt-4 px-4 py-3 border border-slate-200 bg-slate-50 text-sm font-serif italic text-slate-700">
                <span className="font-sans font-bold text-slate-400 not-italic uppercase text-xs mr-2">In Words:</span> 
                {numberToWords(totalAmount)} Rupees Only
            </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-10 px-8">
             <div className="flex justify-between items-end">
                 <div className="text-center">
                     <div className="mb-2 font-serif text-xl italic text-slate-800">Vikram Singh</div>
                     <div className="border-t border-slate-400 w-40 pt-1">
                         <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Accountant</p>
                     </div>
                 </div>
                 <div className="text-center">
                     <div className="mb-2 font-serif text-2xl italic text-slate-800">Dr. S. K. Verma</div>
                     <div className="border-t border-slate-400 w-48 pt-1">
                         <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Authorized Signatory</p>
                     </div>
                 </div>
             </div>
             
             <div className="text-center mt-12 pt-4 border-t border-slate-100">
                 <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                    This is a computer generated receipt
                 </p>
             </div>
        </div>

      </div>
    </div>
  );
});

FeeReceipt.displayName = "FeeReceipt";

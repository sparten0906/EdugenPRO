import React, { forwardRef } from 'react';
import { School, StaffProfile } from '../types';

interface IdCardProps {
  school: School;
  staff: StaffProfile;
}

export const IdCard = forwardRef<HTMLDivElement, IdCardProps>(({ school, staff }, ref) => {
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${staff.employeeId}&color=0f172a`;

  return (
    <div className="w-full flex justify-center p-4">
      {/* CR80 Size - Professional Horizontal Layout */}
      <div 
        ref={ref}
        id="id-card-element"
        className="w-[342px] h-[216px] bg-white rounded-xl shadow-2xl overflow-hidden relative flex font-sans select-none"
      >
        {/* Left Brand Bar */}
        <div className="w-[85px] bg-[#0f172a] h-full flex flex-col items-center pt-6 pb-4 justify-between relative z-10">
           
           {/* Logo Container */}
           <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center p-1 shadow-lg">
              <img src={school.logo} alt="Logo" className="max-w-full max-h-full object-contain" crossOrigin="anonymous"/>
           </div>

           {/* Vertical Text */}
           <div className="flex-grow flex items-center justify-center w-full py-4">
               <div className="transform -rotate-90 whitespace-nowrap">
                   <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase">Staff Identity</span>
               </div>
           </div>
           
           {/* Decorative Chip Icon */}
           <div className="w-8 h-6 rounded bg-gradient-to-br from-yellow-200 to-yellow-500 border border-yellow-600 opacity-90 shadow-inner"></div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 p-5 flex flex-col relative bg-slate-50">
           {/* Background Pattern */}
           <div className="absolute inset-0 opacity-[0.03] z-0 pointer-events-none" 
                style={{backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>

           <div className="relative z-10 flex flex-col h-full">
               
               {/* School Name Header */}
               <div className="mb-4 border-b border-slate-200 pb-2">
                  <h2 className="text-[11px] font-black text-[#0f172a] uppercase tracking-wide leading-tight">{school.name}</h2>
               </div>

               {/* Staff Info */}
               <div className="flex-grow">
                  <h1 className="text-lg font-bold text-slate-900 leading-none mb-1">{staff.fullName}</h1>
                  <p className="text-[10px] font-bold text-blue-700 uppercase tracking-wide mb-3">{staff.designation}</p>

                  <div className="space-y-1.5">
                     <div className="flex flex-col">
                        <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">Department</span>
                        <span className="text-[9px] font-semibold text-slate-700">{staff.department}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">ID Number</span>
                        <span className="text-[10px] font-mono font-bold text-slate-900">{staff.employeeId}</span>
                     </div>
                  </div>
               </div>

               {/* Footer / QR */}
               <div className="flex justify-between items-end mt-auto">
                  <div className="flex flex-col">
                     <span className="text-[6px] text-slate-400 uppercase font-bold">Issued</span>
                     <span className="text-[8px] text-slate-600 font-bold">2024-2025</span>
                  </div>
                  <img src={qrCodeUrl} alt="QR" className="w-12 h-12 object-contain mix-blend-multiply opacity-90" crossOrigin="anonymous"/>
               </div>
           </div>
        </div>

        {/* Accent Bar */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full blur-2xl pointer-events-none"></div>
      </div>
    </div>
  );
});

IdCard.displayName = "IdCard";

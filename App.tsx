import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { School, StaffProfile, University, StudentProfile } from './types';
import { SCHOOLS, UNIVERSITIES } from './constants';
import { generateStaffData, generateStudentData } from './services/geminiService';
import { SalarySlip } from './components/SalarySlip';
import { IdCard } from './components/IdCard';
import { FeeReceipt } from './components/FeeReceipt';
import { 
  Building2, 
  User, 
  RefreshCcw, 
  FileText,
  CreditCard,
  GraduationCap,
  Loader2,
  Image as ImageIcon,
  Landmark
} from 'lucide-react';

const App: React.FC = () => {
  // Staff State
  const [selectedSchool, setSelectedSchool] = useState<School>(SCHOOLS[0]);
  const [staffData, setStaffData] = useState<StaffProfile | null>(null);
  
  // Student State
  const [selectedUniversity, setSelectedUniversity] = useState<University>(UNIVERSITIES[0]);
  const [studentData, setStudentData] = useState<StudentProfile | null>(null);

  // UI State
  const [loading, setLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'salary' | 'id' | 'fee'>('salary');
  const [isGenerating, setIsGenerating] = useState(false);

  // Refs
  const salarySlipRef = useRef<HTMLDivElement>(null);
  const idCardRef = useRef<HTMLDivElement>(null);
  const feeReceiptRef = useRef<HTMLDivElement>(null);

  // Initial load
  useEffect(() => {
    handleGenerateStaff();
    handleGenerateStudent();
  }, []);

  const handleGenerateStaff = async () => {
    setLoading(true);
    try {
      const data = await generateStaffData();
      setStaffData(data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate staff data.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateStudent = async () => {
    setLoading(true);
    try {
      const data = await generateStudentData();
      setStudentData(data);
    } catch (err) {
      console.error(err);
      alert("Failed to generate student data.");
    } finally {
      setLoading(false);
    }
  };

  const handleStaffNameChange = (newName: string) => {
    if (staffData) setStaffData({ ...staffData, fullName: newName });
  };

  const handleStudentNameChange = (newName: string) => {
    if (studentData) setStudentData({ ...studentData, fullName: newName });
  };

  const downloadDocument = async (type: 'salary' | 'id' | 'fee') => {
    let element: HTMLElement | null = null;
    let fileName = '';
    let isLandscape = false;
    let isPng = false;

    if (type === 'salary') {
      element = salarySlipRef.current;
      fileName = `${staffData?.fullName}_SalarySlip.pdf`;
    } else if (type === 'id') {
      element = idCardRef.current;
      fileName = `${staffData?.fullName}_IDCard.png`;
      isPng = true;
    } else if (type === 'fee') {
      element = feeReceiptRef.current;
      fileName = `${studentData?.fullName}_FeeReceipt.pdf`;
    }

    if (!element) return;

    setIsGenerating(true);

    try {
      // Small delay to ensure render cycle is complete
      await new Promise(resolve => setTimeout(resolve, 100));

      // Use lower scale for PDF to reduce size (2 is sufficient for print), keep high for PNG ID Card
      const scale = isPng ? 4 : 2; 

      const canvas = await html2canvas(element, {
        scale: scale, 
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1200, // Ensure desktop view for capture
      });

      
      if (isPng) {
        // Keep PNG for ID Cards for transparency/quality
        const imgData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = imgData;
        link.download = fileName.replace(/\s+/g, '_');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Use JPEG with compression for PDFs to drastically reduce file size
        const imgData = canvas.toDataURL('image/jpeg', 0.75);
        
        const pdf = new jsPDF({
          orientation: isLandscape ? 'landscape' : 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        // Calculate dimensions to fit within A4
        const imgRatio = imgProps.width / imgProps.height;
        let finalImgWidth = pdfWidth;
        let finalImgHeight = pdfWidth / imgRatio;

        // If height exceeds page (with small margin), scale down to fit
        if (finalImgHeight > pdfHeight) {
          finalImgHeight = pdfHeight;
          finalImgWidth = pdfHeight * imgRatio;
        }

        // Center horizontally if scaled down width-wise
        const xOffset = (pdfWidth - finalImgWidth) / 2;
        
        pdf.addImage(imgData, 'JPEG', xOffset, 0, finalImgWidth, finalImgHeight);
        pdf.save(fileName.replace(/\s+/g, '_'));
      }

    } catch (error) {
      console.error("Generation Error", error);
      alert("Failed to generate document.");
    } finally {
      setIsGenerating(false);
    }
  };

  const isStudentTab = activeTab === 'fee';

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-96 bg-white border-r border-gray-200 p-6 flex-shrink-0 flex flex-col h-auto md:h-screen overflow-y-auto sticky top-0 z-10 shadow-lg md:shadow-none">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
            <Building2 className="w-8 h-8" />
            EduGen Pro
          </h1>
          <p className="text-sm text-gray-500 mt-1">Multi-Region Educational Docs</p>
        </div>

        <div className="space-y-6">
          
          {/* Org Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {isStudentTab ? "Select University (India)" : "Select School (USA)"}
            </label>
            <div className="relative">
              {isStudentTab ? (
                <select 
                  value={selectedUniversity.name}
                  onChange={(e) => {
                    const uni = UNIVERSITIES.find(u => u.name === e.target.value);
                    if (uni) setSelectedUniversity(uni);
                  }}
                  className="w-full p-2.5 border border-gray-300 rounded-lg appearance-none bg-gray-50 text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {UNIVERSITIES.map(u => (
                    <option key={u.name} value={u.name} className="text-gray-900">{u.name}</option>
                  ))}
                </select>
              ) : (
                <select 
                  value={selectedSchool.name}
                  onChange={(e) => {
                    const school = SCHOOLS.find(s => s.name === e.target.value);
                    if (school) setSelectedSchool(school);
                  }}
                  className="w-full p-2.5 border border-gray-300 rounded-lg appearance-none bg-gray-50 text-sm text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  {SCHOOLS.map(s => (
                    <option key={s.name} value={s.name} className="text-gray-900">{s.name}</option>
                  ))}
                </select>
              )}
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          {/* Generator Control */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
             <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-blue-900">
                  {isStudentTab ? "Student Details" : "Staff Details"}
                </label>
                <button 
                  onClick={isStudentTab ? handleGenerateStudent : handleGenerateStaff}
                  disabled={loading}
                  className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full flex items-center gap-1 transition-all shadow-sm disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-3 h-3 animate-spin"/> : <RefreshCcw className="w-3 h-3"/>}
                  {loading ? 'Generating...' : 'Auto-Generate'}
                </button>
             </div>

             <div className="space-y-3">
               <div>
                  <label className="block text-xs text-gray-500 mb-1">Name (Editable)</label>
                  <div className="relative">
                    <User className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
                    <input 
                      type="text"
                      value={isStudentTab ? (studentData?.fullName || '') : (staffData?.fullName || '')}
                      onChange={(e) => isStudentTab ? handleStudentNameChange(e.target.value) : handleStaffNameChange(e.target.value)}
                      placeholder="Generating..."
                      className="w-full pl-9 p-2 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none placeholder-gray-400"
                    />
                  </div>
               </div>
               
               {!isStudentTab && staffData && (
                 <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 bg-white p-2 rounded-lg border border-gray-200">
                    <div>
                      <span className="block text-gray-400">Designation</span>
                      <span className="font-medium truncate">{staffData.designation}</span>
                    </div>
                    <div>
                      <span className="block text-gray-400">Department</span>
                      <span className="font-medium truncate">{staffData.department}</span>
                    </div>
                 </div>
               )}

               {isStudentTab && studentData && (
                 <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 bg-white p-2 rounded-lg border border-gray-200">
                    <div>
                      <span className="block text-gray-400">Roll No</span>
                      <span className="font-medium truncate">{studentData.rollNumber}</span>
                    </div>
                    <div>
                      <span className="block text-gray-400">Course</span>
                      <span className="font-medium truncate">{studentData.course}</span>
                    </div>
                 </div>
               )}
             </div>
          </div>

          {/* Download Actions */}
          <div className="space-y-3">
            {isStudentTab ? (
              <button 
                onClick={() => downloadDocument('fee')}
                disabled={!studentData || isGenerating}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white p-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                 {isGenerating ? <Loader2 className="w-4 h-4 animate-spin"/> : <FileText className="w-4 h-4" />}
                 Download Fee Receipt (PDF)
              </button>
            ) : (
              <>
                <button 
                  onClick={() => downloadDocument('salary')}
                  disabled={!staffData || isGenerating}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white p-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
                >
                   {isGenerating ? <Loader2 className="w-4 h-4 animate-spin"/> : <FileText className="w-4 h-4" />}
                   Download Salary Slip (PDF)
                </button>
                <button 
                  onClick={() => downloadDocument('id')}
                  disabled={!staffData || isGenerating}
                  className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 p-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm disabled:opacity-50"
                >
                   {isGenerating ? <Loader2 className="w-4 h-4 animate-spin"/> : <ImageIcon className="w-4 h-4" />}
                   Download ID Card (PNG)
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-gray-100 p-4 md:p-8 overflow-y-auto">
        
        {/* Tabs */}
        <div className="flex justify-center mb-6 overflow-x-auto">
          <div className="bg-white p-1 rounded-full shadow-sm border border-gray-200 inline-flex flex-nowrap">
            <button
              onClick={() => setActiveTab('salary')}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'salary' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <FileText className="w-4 h-4" />
              Salary Slip
            </button>
            <button
              onClick={() => setActiveTab('id')}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'id' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <CreditCard className="w-4 h-4" />
              ID Card
            </button>
            <button
              onClick={() => setActiveTab('fee')}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'fee' ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <GraduationCap className="w-4 h-4" />
              Fee Receipt
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex justify-center items-start min-h-[600px]">
          {loading && (!staffData || !studentData) ? (
             <div className="flex flex-col items-center justify-center h-full pt-20">
               <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
               <p className="text-gray-500 font-medium">Generating Data...</p>
             </div>
          ) : (
            <div className="w-full transition-opacity duration-300 animate-in fade-in zoom-in-95">
               {/* 
                 Hidden containers for generation.
                 Moved from "h-0 overflow-hidden" to "fixed left-[-9999px]" 
                 to ensure full height rendering for PDF generation.
               */}
               <div className="fixed top-0 left-[-9999px] z-[-50] opacity-0 pointer-events-none">
                  <div className="w-[800px]">
                     {staffData && <SalarySlip ref={salarySlipRef} school={selectedSchool} staff={staffData} />}
                  </div>
                  <div className="w-[342px]">
                     {staffData && <IdCard ref={idCardRef} school={selectedSchool} staff={staffData} />}
                  </div>
                  <div className="w-[800px]">
                     {studentData && <FeeReceipt ref={feeReceiptRef} university={selectedUniversity} student={studentData} />}
                  </div>
               </div>

               {/* Visible Render */}
               <div className="flex justify-center">
                 {activeTab === 'salary' && staffData && (
                   <SalarySlip school={selectedSchool} staff={staffData} />
                 )}
                 {activeTab === 'id' && staffData && (
                   <div className="flex items-center justify-center pt-20">
                     <IdCard school={selectedSchool} staff={staffData} />
                   </div>
                 )}
                 {activeTab === 'fee' && studentData && (
                   <FeeReceipt university={selectedUniversity} student={studentData} />
                 )}
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;

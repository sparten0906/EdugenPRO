import { GoogleGenAI, Type } from "@google/genai";
import { StaffProfile, StudentProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStaffData = async (): Promise<StaffProfile> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Generate a realistic profile for a K12 school teacher in Texas, USA. 
    The pay date must be the current month of the current year.
    The salary should be realistic for a Texas teacher (Annual range $55k - $75k).
    Calculate monthly values. 
    Texas has 0% state income tax.
    Federal Tax approx 10-12%.
    Social Security is exactly 6.2% of Gross.
    Medicare is exactly 1.45% of Gross.
    Health Insurance deduction approx $100-$300.
    Bank details should be generic major US banks.
    Ensure all math adds up correctly: Net Pay = Gross - Total Deductions.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            designation: { type: Type.STRING },
            department: { type: Type.STRING },
            employeeId: { type: Type.STRING },
            joiningDate: { type: Type.STRING },
            payPeriodStart: { type: Type.STRING },
            payPeriodEnd: { type: Type.STRING },
            payDate: { type: Type.STRING },
            bankName: { type: Type.STRING },
            accountNumber: { type: Type.STRING },
            salary: {
              type: Type.OBJECT,
              properties: {
                basic: { type: Type.NUMBER },
                hra: { type: Type.NUMBER, description: "Housing Rental Allowance or similar" },
                specialAllowance: { type: Type.NUMBER },
                transportAllowance: { type: Type.NUMBER },
                gross: { type: Type.NUMBER },
                federalTax: { type: Type.NUMBER },
                socialSecurity: { type: Type.NUMBER },
                medicare: { type: Type.NUMBER },
                stateTax: { type: Type.NUMBER },
                healthInsurance: { type: Type.NUMBER },
                totalDeductions: { type: Type.NUMBER },
                netPay: { type: Type.NUMBER },
              },
              required: [
                "basic", "hra", "specialAllowance", "transportAllowance", "gross",
                "federalTax", "socialSecurity", "medicare", "stateTax", 
                "healthInsurance", "totalDeductions", "netPay"
              ]
            }
          },
          required: [
            "fullName", "designation", "department", "employeeId", 
            "joiningDate", "payPeriodStart", "payPeriodEnd", "payDate", 
            "salary", "bankName", "accountNumber"
          ]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as StaffProfile;
    }
    throw new Error("No data returned from AI");
  } catch (error) {
    console.error("Error generating staff data:", error);
    // Fallback data in case of error
    const today = new Date();
    return {
      fullName: "Jane Doe",
      designation: "Mathematics Teacher",
      department: "Mathematics",
      employeeId: "TEA-8821",
      joiningDate: "2019-08-15",
      payPeriodStart: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-01`,
      payPeriodEnd: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-30`,
      payDate: today.toLocaleDateString(),
      bankName: "Bank of America",
      accountNumber: "**** 4589",
      salary: {
        basic: 3500,
        hra: 1000,
        specialAllowance: 500,
        transportAllowance: 200,
        gross: 5200,
        federalTax: 520,
        socialSecurity: 322.4,
        medicare: 75.4,
        stateTax: 0,
        healthInsurance: 150,
        totalDeductions: 1067.8,
        netPay: 4132.2
      }
    };
  }
};

export const generateStudentData = async (): Promise<StudentProfile> => {
  const model = "gemini-3-flash-preview";

  const prompt = `
    Generate a realistic student profile for an Indian University student.
    Name should be a common Indian name.
    Course should be typical (B.Tech, MBA, M.Sc, etc.).
    Fees should be in INR (Rupees).
    Include 4-5 fee components (Tuition Fee, Library Fee, Examination Fee, Development Fee, Hostel Fee, etc.).
    Total amount should be realistic (e.g., 50,000 to 2,00,000 INR).
    Semester should be realistic (1st to 8th).
    Transaction ID should be alphanumeric.
    Payment Mode: UPI/Net Banking/NEFT.
    
    IMPORTANT: Do NOT generate the date. The date will be handled by the frontend.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            rollNumber: { type: Type.STRING },
            course: { type: Type.STRING },
            semester: { type: Type.STRING },
            academicYear: { type: Type.STRING, description: "e.g., 2023-2024" },
            receiptNo: { type: Type.STRING },
            paymentMode: { type: Type.STRING },
            transactionId: { type: Type.STRING },
            fees: {
              type: Type.OBJECT,
              properties: {
                components: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      description: { type: Type.STRING },
                      amount: { type: Type.NUMBER }
                    }
                  }
                },
                totalAmount: { type: Type.NUMBER }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as StudentProfile;
      // Calculate date 8 months ago
      const date = new Date();
      date.setMonth(date.getMonth() - 8);
      data.paymentDate = date.toLocaleDateString('en-IN', { 
        day: '2-digit', month: '2-digit', year: 'numeric' 
      });
      return data;
    }
    throw new Error("No data returned from AI");
  } catch (error) {
    console.error("Error generating student data:", error);
    // Fallback data
    const date = new Date();
    date.setMonth(date.getMonth() - 8);
    return {
      fullName: "Rahul Sharma",
      rollNumber: "2021BTCS045",
      course: "B.Tech Computer Science",
      semester: "6th Semester",
      academicYear: "2023-2024",
      paymentDate: date.toLocaleDateString('en-IN'),
      receiptNo: "REC/2023/8821",
      paymentMode: "Net Banking",
      transactionId: "HDFC99281726",
      fees: {
        components: [
          { description: "Tuition Fee", amount: 65000 },
          { description: "Development Fee", amount: 5000 },
          { description: "Library Fee", amount: 2500 },
          { description: "Examination Fee", amount: 1500 },
          { description: "Internet & Lab Charges", amount: 3000 }
        ],
        totalAmount: 77000
      }
    };
  }
};

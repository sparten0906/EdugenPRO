import { School, University } from "./types";

export const SCHOOLS: School[] = [
  {
    name: "Bluebonnet Heights School",
    address: "Dallas, TX, USA",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr1lRco48L26dL4vOm5EBOve8xhJJwrGSKJg&s",
  },
  {
    name: "Lone Star Elementary School",
    address: "Austin, TX, USA",
    logo: "https://lsoa.k12.com/wp-content/uploads/sites/4/2023/11/lsoa_pbk12_logo_rgb.png",
  },
  {
    name: "Prairie Oak Preparatory",
    address: "Houston, TX, USA",
    logo: "https://yt3.googleusercontent.com/ytc/AIdro_n1haiIrTeCCoxhynVduyBpw7WWTzZXgI4fgpjLxGVLuw=s900-c-k-c0x00ffffff-no-rj",
  },
  {
    name: "Rio Grande Valley Collegiate School",
    address: "McAllen, TX, USA",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJpwnLlQxyJBhJMCsqwXMTWxSn7kYrirJ2lw&s",
  },
  {
    name: "Texas Education Institute",
    address: "San Antonio, TX, USA",
    logo: "https://yt3.googleusercontent.com/BnGQgECkqV9hkNrFh_Q6_RbVr9LZKBgp67pq8NWB_D9LrxOyl0T8jKJpp9hn5Gy1bBw5SiPKmQ=s900-c-k-c0x00ffffff-no-rj",
  },
  {
    name: "Austin Preparatory Academy",
    address: "Austin, TX, USA",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Fkf9QXY_B83BR25VX18tCVJUwVwfg33OSQ&s",
  },
  {
    name: "Houston Public School District",
    address: "Houston, TX, USA",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsvBOxDO6BSqWvWYRA312kC1Hx7dZNJA-nIg&s",
  },
];

const indianUniNames = [
  "Indian Institute of Science (Bengaluru)",
  "Jawaharlal Nehru University (New Delhi)",
  "Jamia Millia Islamia (New Delhi)",
  "Manipal Academy of Higher Education (Manipal)",
  "Banaras Hindu University (Varanasi)",
  "University of Delhi (New Delhi)",
  "Amrita Vishwa Vidyapeetham (Coimbatore)",
  "Aligarh Muslim University (Aligarh)",
  "Jadavpur University (Kolkata)",
  "Vellore Institute of Technology (Vellore)",
  "Saveetha Institute of Medical & Technical Sciences (Chennai)",
  "S.R.M. Institute of Science & Technology (Chennai)",
  "Anna University (Chennai)",
  "Siksha 'O' Anusandhan (Bhubaneswar)",
  "Kalinga Institute of Industrial Technology (Bhubaneswar)",
  "Homi Bhabha National Institute (Mumbai)",
  "University of Hyderabad (Hyderabad)",
  "Calcutta University (Kolkata)",
  "Birla Institute of Technology and Science (Pilani)",
  "Chandigarh University (Mohali)"
];

export const UNIVERSITIES: University[] = indianUniNames.map(name => {
  // Extract location from parenthesis
  const locationMatch = name.match(/\((.*?)\)/);
  const location = locationMatch ? locationMatch[1] + ", India" : "India";
  const cleanName = name.replace(/\(.*?\)/, '').trim();
  
  return {
    name: cleanName,
    location: location,
    // Using a placeholder service for logos since specific URLs weren't provided
    logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(cleanName)}&background=0D8ABC&color=fff&size=128&length=2&font-size=0.5`
  };
});

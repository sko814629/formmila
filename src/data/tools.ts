export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolInfo {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  hindiTagline: string;
  description: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  quickAnswer: string;
  steps: string[];
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export const TOOLS: ToolInfo[] = [
  {
    id: "photo-resizer",
    slug: "/photo-resizer",
    title: "Exam Photo Resizer",
    shortTitle: "Photo Resizer",
    hindiTagline: "Exam chunein, sahi cm/pixel + KB me photo payein",
    description:
      "RRB NTPC, SSC, UPSC, Bank ya Police form ke liye apni photo ko exact size, crop, rotate aur sahi KB (20-50 KB) me turant badlein.",
    badge: "Sabse Zaroori",
    seoTitle: "Sarkari Exam Photo Resizer Online Free - 20 KB, 50 KB & Preset",
    seoDescription:
      "SSC, RRB NTPC, UPSC, IBPS aur Police form ke liye photo size aur KB (20-50 KB) online resize karein. Crop, rotate aur 1-click download bina login ke.",
    quickAnswer:
      "Zyadatar sarkari forms (SSC, RRB NTPC, Bank, Police) me passport photo 3.5 x 4.5 cm aur 20 KB se 50 KB ke beech JPEG format me lagti hai. Neeche apna exam chunein aur 30 second me photo tayyar karein.",
    steps: [
      "Apni photo upload karein ya mobile camera se seedha photo khinchein.",
      "Apna exam preset chunein (jaise RRB NTPC, SSC, UPSC) — crop aur rotate se chehra seedha set karein.",
      "Final KB aur preview dekh kar 1-click me 'Download karein' dabayein."
    ],
    faqs: [
      {
        q: "SSC aur RRB ke liye photo kitne KB ki honi chahiye?",
        a: "Aam taur par SSC aur RRB NTPC me photo 20 KB se 50 KB ke beech aur 3.5 x 4.5 cm dimension me maangi jaati hai. Preset select karte hi tool yeh size khud laga deta hai."
      },
      {
        q: "Kya meri photo FormMitra ke server par upload hoti hai?",
        a: "Nahi! Aapki photo 100% aapke hi phone ya laptop ke browser me process hoti hai. Kisi server par kuch bhi save nahi hota."
      },
      {
        q: "Photo resize karne ke baad blur to nahi hogi?",
        a: "Hum smart binary-search JPEG compression use karte hain jisse target KB ke andar maximum clarity aur sharpness bani rehti hai."
      },
      {
        q: "Agar mera exam list me na ho to kya karein?",
        a: "Aap 'Custom Size' chunein aur apna khud ka width (px), height (px) aur target KB daal kar photo resize kar sakte hain."
      }
    ],
    relatedSlugs: ["/signature-resizer", "/photo-with-name-date", "/image-compressor"]
  },
  {
    id: "signature-resizer",
    slug: "/signature-resizer",
    title: "Signature Resizer",
    shortTitle: "Signature Resizer",
    hindiTagline: "Safed background par saaf signature, sahi KB me",
    description:
      "Kagaz par kiye signature ki photo ko white background par saaf karein, crop/rotate karein aur 10-20 KB ya exam preset me download karein.",
    badge: "White Cleanup",
    seoTitle: "Signature Resizer Online Free Hindi - 10 KB to 20 KB White Background",
    seoDescription:
      "Sarkari form ke liye signature resize karein. Safed background cleanup, black/blue ink darkener aur SSC, RRB, IBPS (10-20 KB) preset bilkul free.",
    quickAnswer:
      "SSC, Bank (IBPS/SBI) aur Police forms me signature safed kagaz par black ya blue ink se 10 KB se 20 KB (RRB me 10-40 KB) ke beech hona chahiye. White Background Cleanup on karke peela ya grey paper bilkul safed banayein.",
    steps: [
      "Safed kagaz par kiye signature ki photo upload karein.",
      "Exam preset chunein aur 'White Background Cleanup' slider se paper ko saaf safed karein.",
      "Crop karke 'Download karein' dabayein aur exact KB size check karein."
    ],
    faqs: [
      {
        q: "Mobile se khinche signature ka background kala ya peela kyun aata hai?",
        a: "Kam roshni me phone camera kagaz ko grey/peela dikhata hai. Hamara White Background Cleanup tool paper ko pure white aur ink ko gehra kar deta hai."
      },
      {
        q: "SSC aur Bank form me signature kitne KB ka chahiye?",
        a: "SSC aur IBPS/SBI Bank forms me signature aam taur par 10 KB se 20 KB ke beech aur RRB NTPC me 10 KB se 40 KB ke beech lagta hai."
      },
      {
        q: "Signature ulta ya tedha upload ho jaye to kya karein?",
        a: "Tool me diye Rotate Left / Rotate Right button se signature ko seedha karein aur charo taraf se faltu safed hissa crop kar dein."
      }
    ],
    relatedSlugs: ["/photo-resizer", "/image-compressor", "/image-to-pdf"]
  },
  {
    id: "image-compressor",
    slug: "/image-compressor",
    title: "Image Compressor (KB)",
    shortTitle: "Image Compressor",
    hindiTagline: "Kisi bhi photo ko exact target KB tak chhota karein",
    description:
      "Thumb impression, handwritten declaration, marksheet photo ya kisi bhi image ko exact target KB (jaise 20 KB, 50 KB, 100 KB) tak compress karein.",
    badge: "Exact KB",
    seoTitle: "Image Compressor in KB Online Free - 20 KB, 50 KB, 100 KB",
    seoDescription:
      "Koi bhi photo ya document image exact 20 KB, 50 KB, 100 KB ya 200 KB tak compress karein bina clarity kharab kiye. 100% browser me free.",
    quickAnswer:
      "Thumb impression (20-50 KB), IBPS handwritten declaration (50-100 KB) ya kisi bhi certificate photo ko exact target KB ke andar lane ke liye target KB likhein aur 1 click me compress karein.",
    steps: [
      "Apni image (JPG, PNG ya WebP) upload karein.",
      "Target KB chunein — jaise 20 KB, 50 KB, 100 KB ya apna custom number daalein.",
      "Pehle aur baad ka size compare karke 'Download karein' par click karein."
    ],
    faqs: [
      {
        q: "Kya photo bilkul exact target KB se kam banegi?",
        a: "Haan, tool automatically quality aur zaroorat padne par dimension adjust karta hai taaki final file aapke target KB ke barabar ya usse thodi kam rahe."
      },
      {
        q: "IBPS Handwritten Declaration aur Thumb Impression ke liye kitna KB chahiye?",
        a: "Aam taur par Left Thumb Impression 20-50 KB aur Handwritten Declaration 50-100 KB ke beech upload hota hai."
      },
      {
        q: "PNG file badi ho rahi ho to kya karein?",
        a: "PNG compression limited hota hai. Form uploads ke liye JPEG format chunein — size aasani se 20-50 KB me aa jata hai."
      }
    ],
    relatedSlugs: ["/photo-resizer", "/pdf-compressor", "/image-to-pdf"]
  },
  {
    id: "pdf-compressor",
    slug: "/pdf-compressor",
    title: "PDF Compressor",
    shortTitle: "PDF Compressor",
    hindiTagline: "Certificate aur document PDF ko form ke limit ke andar chhota karein",
    description:
      "Caste certificate, income certificate, marksheet ya Aadhaar PDF ko 100 KB, 200 KB, 300 KB ya 500 KB ke limit me turant compress karein.",
    badge: "100% Browser",
    seoTitle: "PDF Compressor Online Free in KB (100 KB, 200 KB, 300 KB) - Sarkari Form",
    seoDescription:
      "Certificate aur marksheet PDF size kam karein 100 KB, 200 KB ya 300 KB tak. Bina upload ke seedha browser me PDF compress karein.",
    quickAnswer:
      "Sarkari portals par Caste/Income Certificate, Marksheet aur ID Card PDF aksar 200 KB ya 300 KB se kam maange jaate hain. Apni PDF upload karein aur target KB chunein — browser khud uska size ghata dega.",
    steps: [
      "Apni PDF file (certificate, marksheet ya document) select karein.",
      "Target KB preset chunein (jaise 100 KB, 200 KB, 300 KB, 500 KB) aur 'Compress PDF karein' dabayein.",
      "Naya PDF size check karke 1-click me download karein."
    ],
    faqs: [
      {
        q: "2 MB ki certificate PDF ko 200 KB me kaise karein?",
        a: "PDF upload karke '200 KB tak' button chunein. Tool har page ko optimize karke PDF ko 200 KB ke andar le aayega."
      },
      {
        q: "Kya password wali Aadhaar PDF compress hogi?",
        a: "Password-protected PDF browser security ki wajah se seedha compress nahi hoti. Pehle PDF ka password hata kar upload karein."
      },
      {
        q: "Kya mera caste/income certificate server par upload hota hai?",
        a: "Bilkul nahi. Aapke saare documents aapke hi phone ya computer ke andar process hote hain."
      }
    ],
    relatedSlugs: ["/image-to-pdf", "/image-compressor", "/photo-resizer"]
  },
  {
    id: "photo-with-name-date",
    slug: "/photo-with-name-date",
    title: "Photo with Name & Date",
    shortTitle: "Name & Date Photo",
    hindiTagline: "Photo ke neeche saaf safed patti par Naam aur Date jodein",
    description:
      "UPSC, SSC, Railway ya State exams ke liye passport photo ke neeche Candidate ka Naam aur Date of Photo (DOP) jodein aur sahi KB me download karein.",
    badge: "UPSC / SSC",
    seoTitle: "Photo par Name aur Date kaise likhein - Sarkari Form Photo Maker",
    seoDescription:
      "Passport photo ke neeche apna Naam aur Date of Photo (DOP) likhein aur 20-50 KB ya UPSC/SSC preset size me turant download karein.",
    quickAnswer:
      "Kai sarkari forms (UPSC, SSC, Police) me photo ke neeche safed patti par Candidate ka Naam aur photo lene ki Date (DOP) likhna zaroori hota hai. Photo upload karein, Naam & Date daalein aur seedha exam size me download karein.",
    steps: [
      "Apni passport photo upload karein (crop/rotate ki suvidha bhi hai).",
      "Apna poora Naam aur Date of Photo (DD/MM/YYYY) type karein.",
      "Exam size (SSC/RRB 20-50 KB ya UPSC) chunein aur preview dekh kar download karein."
    ],
    faqs: [
      {
        q: "Photo par Date of Photo (DOP) kis format me likhni chahiye?",
        a: "Zyadatar notifications me DD/MM/YYYY ya DD-MM-YYYY format (jaise 05/12/2026) sabse zyada chalta hai. Tool me dono options milte hain."
      },
      {
        q: "Kya naam aur date jod ne se photo ka KB limit badh jayega?",
        a: "Nahi! Tool naam aur date jodne ke baad bhi photo ko aapke chune hue target KB (jaise 20-50 KB) ke andar hi export karta hai."
      },
      {
        q: "Kya naam bade aksharon (CAPITAL) me likhna chahiye?",
        a: "Haan, safed patti par CAPITAL LETTERS me saaf kaale akshar padhne me sabse aasan aur form-friendly hote hain."
      }
    ],
    relatedSlugs: ["/photo-resizer", "/signature-resizer", "/age-calculator"]
  },
  {
    id: "age-calculator",
    slug: "/age-calculator",
    title: "Age Calculator",
    shortTitle: "Age Calculator",
    hindiTagline: "Exam ki cut-off date par apni sahi umar aur eligibility dekhein",
    description:
      "Apni Janm Tithi (DOB) aur exam ki cut-off date daal kar exact saal, mahine, din aur General/OBC/SC-ST eligibility check karein.",
    badge: "Eligibility Check",
    seoTitle: "Sarkari Exam Age Calculator (Cut-off Date par Umar Nikalein)",
    seoDescription:
      "RRB NTPC, SSC CGL, GD, UPSC aur Police form ke liye cut-off date par exact age (Years, Months, Days) aur category relaxation check karein.",
    quickAnswer:
      "Sarkari form bharne se pehle apni exact umar notification ki cut-off date (jaise 01 July ya 01 August) par check karna zaroori hai. Apna exam chunein ya cut-off date daalein aur turant eligibility jaanein.",
    steps: [
      "Apni Janm Tithi (Date of Birth) chunein.",
      "Exam preset chunein ya notification wali cut-off date daalein.",
      "Apni category (General/EWS, OBC, SC/ST) chunein aur exact age + eligibility dekhein."
    ],
    faqs: [
      {
        q: "Exam me Age Calculation kis date se hoti hai?",
        a: "Har exam apni official notification me ek 'Crucial / Cut-off Date' deta hai (jaise 1 July ya 1 August). Aapko usi date ke hisab se apni umar check karni hoti hai."
      },
      {
        q: "OBC aur SC/ST ko kitni age relaxation milti hai?",
        a: "Central Govt exams (SSC, RRB, UPSC) me aam taur par OBC ko +3 saal aur SC/ST ko +5 saal ki upari umar me chhoot milti hai."
      },
      {
        q: "Kya agar main 1 din se overage ho raha hoon to form bhar sakta hoon?",
        a: "Nahi, online portal cut-off date ke hisab se exact din check karta hai. Isliye form bharne se pehle yahan exact din zaroor check karein."
      }
    ],
    relatedSlugs: ["/percentage-calculator", "/photo-resizer", "/rrb-ntpc-photo-size"]
  },
  {
    id: "image-to-pdf",
    slug: "/image-to-pdf",
    title: "Image to PDF",
    shortTitle: "Image to PDF",
    hindiTagline: "1 ya zyada document photos ko ek saaf PDF me badlein",
    description:
      "Marksheet, Aadhar, Caste certificate ya kai photos ko ek multi-page PDF me jodein, page order set karein aur size limit me download karein.",
    badge: "Multi-Page",
    seoTitle: "Image to PDF Converter Online Free - Sarkari Document PDF Maker",
    seoDescription:
      "Ek ya zyada JPG/PNG document photos ko ek PDF file me badlein. A4 page size, reorder aur target KB compression bilkul free.",
    quickAnswer:
      "Kai forms me Front & Back ID card ya 10th-12th marksheet ko ek hi PDF me upload karna hota hai. Sabhi photos select karein, order set karein aur 1 click me ek saaf PDF bana lein.",
    steps: [
      "1 ya zyada document photos select karein (camera ya gallery se).",
      "Pages ko Up/Down button se sahi kram (order) me lagayein aur zaroorat ho to rotate karein.",
      "Page size (A4 / Fit) chunein aur 'PDF Banayein & Download karein' par click karein."
    ],
    faqs: [
      {
        q: "Kya main Aadhaar card ke aage aur peeche ki photo ek PDF me jod sakta hoon?",
        a: "Haan, dono photos upload karein — tool unhe ek hi 2-page PDF me jod dega."
      },
      {
        q: "Agar bani hui PDF 300 KB se badi ho jaye to kya karein?",
        a: "Tool me 'Compact Quality' chunein ya bani hui PDF ko hamare PDF Compressor tool me daal kar 200 KB tak chhota kar lein."
      },
      {
        q: "Kya isme koi watermark lagta hai?",
        a: "Bilkul nahi! FormMitra bilkul saaf, bina watermark wali PDF banata hai."
      }
    ],
    relatedSlugs: ["/pdf-compressor", "/image-compressor", "/photo-resizer"]
  },
  {
    id: "percentage-calculator",
    slug: "/percentage-calculator",
    title: "Percentage / Marks Calculator",
    shortTitle: "Percentage Calculator",
    hindiTagline: "Marks se Percentage, Percentage se Marks aur CGPA nikalein",
    description:
      "Form bharte samay Total Marks aur Obtained Marks se exact Percentage (2 decimal tak), ya CGPA se Percentage turant calculate karein.",
    badge: "Form Helper",
    seoTitle: "Percentage & Marks Calculator for Sarkari Forms (CGPA to %)",
    seoDescription:
      "Marks se percentage, percentage se marks aur 10th/12th/Graduation CGPA se percentage turant nikalein. Sarkari form bharne ke liye asaan calculator.",
    quickAnswer:
      "Sarkari form me kai baar 10th/12th/Graduation ke exact percentage (jaise 68.42%) ya percentage se marks pooche jaate hain. Apne numbers daalein aur 1 second me sahi jawab payein.",
    steps: [
      "Apna mode chunein: 'Marks se %', '% se Marks' ya 'CGPA se %'.",
      "Praapt ank (Obtained Marks) aur Kul ank (Total Marks) daalein.",
      "Turant exact percentage, division aur copy karne ka option payein."
    ],
    faqs: [
      {
        q: "Form me percentage round-off karke daalein ya decimal me?",
        a: "Zyadatar sarkari forms me 2 decimal places (jaise 74.67) tak exact percentage bharna hota hai, round-off nahi karna chahiye."
      },
      {
        q: "CBSE 10th CGPA ko percentage me kaise badlein?",
        a: "CBSE niyam ke anusaar CGPA ko 9.5 se multiply kiya jata hai (jaise 8.4 x 9.5 = 79.8%). Aap apni university ka multiplier bhi badal sakte hain."
      },
      {
        q: "Kya main subject-wise marks jod kar total percentage nikal sakta hoon?",
        a: "Haan! Hamare 'Subject-wise Calculator' tab me har subject ke marks daal kar total aur percentage nikal sakte hain."
      }
    ],
    relatedSlugs: ["/age-calculator", "/pdf-compressor", "/photo-resizer"]
  }
];

export function getToolBySlug(slug: string): ToolInfo | undefined {
  return TOOLS.find((t) => t.slug === slug || t.id === slug);
}

export interface GuideArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  updatedAt: string;
  quickTip: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  recommendedTools: { label: string; href: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "sarkari-form-photo-reject-kyun-hoti-hai",
    title: "Sarkari Form me Photo aur Signature Reject Kyun Hote Hain? (5 Badi Galtiyan)",
    summary:
      "SSC, RRB NTPC aur Police forms me har saal hazaron students ke form galat photo ya blur signature ki wajah se reject ho jaate hain. Janiye 5 galtiyan aur unka asaan hal.",
    category: "Form Guide",
    readTime: "3 min padhein",
    updatedAt: "2026-12-05",
    quickTip:
      "Photo hamesha plain white ya light background me ho, chashma/cap na ho, aur exact official KB range (20-50 KB) ke andar ho.",
    sections: [
      {
        heading: "1. Galat KB size ya pixel dimension",
        points: [
          "Agar exam 20-50 KB mangta hai aur aap 15 KB ya 65 KB upload karte hain, to portal reject kar deta hai ya blurry dikhta hai.",
          "FormMitra ke Exam Photo Resizer me apna exam preset chunein — tool khud sahi KB aur cm/pixel laga dega."
        ]
      },
      {
        heading: "2. Signature CAPITAL LETTERS me ya peele kagaz par karna",
        points: [
          "RRB, SSC aur Bank exams me signature running handwriting me aur pure white paper par black/blue ink se hona chahiye.",
          "Phone se photo lene par paper grey/peela aata hai — Signature Resizer me 'White Background Cleanup' zaroor use karein."
        ]
      },
      {
        heading: "3. Chashma, Selfie ya Tirchha Chehra",
        points: [
          "Front camera selfie aksar ulti ya kam roshni wali hoti hai. Kisi aur se peeche white deewar ke saamne photo khinchwayein.",
          "Dono kaan aur poora chehra seedha dikhna chahiye, bina sunglasses ya cap ke."
        ]
      },
      {
        heading: "4. Photo par Naam aur Date bhool jana (jahan zaroori ho)",
        points: [
          "UPSC aur kuch SSC/State notifications me photo ke neeche safed patti par Naam aur Photo ki Tareekh mangi jaati hai.",
          "Notification me check karein aur zaroorat ho to Photo with Name & Date tool se safed patti jodein."
        ]
      }
    ],
    recommendedTools: [
      { label: "Exam Photo Resizer", href: "/photo-resizer" },
      { label: "Signature Resizer", href: "/signature-resizer" },
      { label: "Photo with Name & Date", href: "/photo-with-name-date" }
    ]
  },
  {
    slug: "rrb-ntpc-photo-signature-guide-hindi",
    title: "RRB NTPC Form ke liye Photo aur Signature Kaise Banayein (Mobile se 30 Second me)",
    summary:
      "Cyber cafe me 50-100 rupaye dene ki zaroorat nahi! Apne mobile phone se RRB NTPC ka exact 3.5x4.5 cm photo aur 10-40 KB signature kaise tayyar karein.",
    category: "RRB Guide",
    readTime: "2 min padhein",
    updatedAt: "2026-12-05",
    quickTip:
      "RRB NTPC ke liye photo 20-50 KB aur signature 10-40 KB (running handwriting) sabse safe preset hai.",
    sections: [
      {
        heading: "RRB NTPC Photo ke zaroori niyam",
        points: [
          "Size: 3.5 cm x 4.5 cm (35 mm x 45 mm) color passport photo.",
          "File size: 20 KB se 50 KB ke beech JPEG format me (notification ke hisab se verify karein).",
          "Background: Safed ya halka plain background, chehra 50% se zyada hisse me saaf dikhna chahiye."
        ]
      },
      {
        heading: "Mobile se kaise banayein?",
        points: [
          "FormMitra ke RRB NTPC Photo Size page par jayein.",
          "Apni photo select karein, crop box se chehra center me rakhein aur 'Download karein' dabayein.",
          "Isi tarah Signature Resizer se apna signature 10-40 KB me safed background ke saath download kar lein."
        ]
      }
    ],
    recommendedTools: [
      { label: "RRB NTPC Photo & Sign Tool", href: "/rrb-ntpc-photo-size" },
      { label: "Age Calculator", href: "/age-calculator" }
    ]
  },
  {
    slug: "certificate-pdf-200-kb-kaise-karein",
    title: "Caste, Income aur Marksheet PDF ko 200 KB se Kam Kaise Karein?",
    summary:
      "Scanner app se bani PDF 1 MB se 5 MB tak ki hoti hai aur sarkari portal upload nahi leta. Janiye bina quality kharab kiye PDF 200 KB me kaise badlein.",
    category: "PDF Guide",
    readTime: "2 min padhein",
    updatedAt: "2026-12-05",
    quickTip:
      "Agar aapke paas certificate ki photos hain, to pehle Image to PDF se ek file banayein aur zaroorat ho to PDF Compressor se 200 KB set karein.",
    sections: [
      {
        heading: "PDF badi kyun ho jaati hai?",
        points: [
          "Phone camera ki har photo 3-5 MB ki hoti hai. Jab aap 2-3 photos ki PDF banate hain to PDF 8-10 MB ki ho jaati hai.",
          "Sarkari websites server load bachane ke liye 100 KB, 200 KB ya 300 KB ka limit rakhti hain."
        ]
      },
      {
        heading: "Asaan 3-step tarika",
        points: [
          "FormMitra ka PDF Compressor tool kholein aur apna certificate PDF chunein.",
          "'200 KB tak' (ya portal ke hisab se 100 KB / 300 KB) target button par click karein.",
          "Download karke khud khol kar padh lein ki saare akshar aur seal saaf dikh rahe hain."
        ]
      }
    ],
    recommendedTools: [
      { label: "PDF Compressor (KB)", href: "/pdf-compressor" },
      { label: "Image to PDF", href: "/image-to-pdf" }
    ]
  }
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

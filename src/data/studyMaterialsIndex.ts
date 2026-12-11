import { TELANGANA_SSC_BOOKS } from "./telanganaBooks";

export type MaterialCategoryKey =
  | "textbooks"
  | "workbooks"
  | "practice"
  | "resources"
  | "handbooks";

export interface BookItem {
  title: string;
  url: string;
  meta: string;
  tag?: string;
}

export interface MediumSection {
  medium: string;
  categories: Partial<Record<MaterialCategoryKey, BookItem[]>>;
}

export interface ClassSection {
  id: string;
  badge: string;
  label: string;
  totalCount: number;
  mediums: MediumSection[];
}

export interface StateMaterialsData {
  state: string;
  slug: string;
  footerNote: string;
  classes: ClassSection[];
}

export interface BoardInfo {
  name: string;
  available: boolean;
  note: string;
}

export interface StateCatalogEntry {
  name: string;
  slug: string;
  available: boolean;
  note: string;
  boards: BoardInfo[];
}

export const STATES_CATALOG: StateCatalogEntry[] = [
  {
    "name": "Andhra Pradesh",
    "slug": "andhra-pradesh",
    "available": true,
    "note": "633 Official PDFs (Pre-Primary–12)",
    "boards": [
      {
        "name": "AP SCERT & BIEAP Board",
        "available": true,
        "note": "Pre-Primary & Classes 1–12 • 9 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Assam",
    "slug": "assam",
    "available": true,
    "note": "973 Official PDFs (Ka-Shreni–12)",
    "boards": [
      {
        "name": "SCERT Assam / ASSEB Board",
        "available": true,
        "note": "Ka-Shreni & Classes 1–12 • 18 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Chhattisgarh",
    "slug": "chhattisgarh",
    "available": true,
    "note": "643 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT Chhattisgarh / CGBSE",
        "available": true,
        "note": "Classes 1–12 • Hindi & English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Goa",
    "slug": "goa",
    "available": true,
    "note": "1,137 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT Goa & GBSHSE Board",
        "available": true,
        "note": "Classes 1–12 • 9 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Gujarat",
    "slug": "gujarat",
    "available": true,
    "note": "1,216 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "GCERT / GSSTB / GSEB Board",
        "available": true,
        "note": "Classes 1–12 • 4 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Haryana",
    "slug": "haryana",
    "available": true,
    "note": "2,083 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT Haryana / BSEH",
        "available": true,
        "note": "Classes 1–12 • Hindi & English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Himachal Pradesh",
    "slug": "himachal-pradesh",
    "available": true,
    "note": "1,160 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT HP & HPBOSE Board",
        "available": true,
        "note": "Classes 1–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Jammu & Kashmir",
    "slug": "jammu-kashmir",
    "available": true,
    "note": "835 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "JKSCERT & JKBOSE Board",
        "available": true,
        "note": "Classes 1–12 • 6 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Jharkhand",
    "slug": "jharkhand",
    "available": true,
    "note": "1,148 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "JCERT & JAC Board",
        "available": true,
        "note": "Classes 1–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Karnataka",
    "slug": "karnataka",
    "available": true,
    "note": "1,507 Official PDFs (Pre-Primary–12)",
    "boards": [
      {
        "name": "KTBS / DSERT / KSEAB",
        "available": true,
        "note": "Pre-Primary & Classes 1–12 • 12 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Kerala",
    "slug": "kerala",
    "available": true,
    "note": "1,620 Official PDFs (Classes 8–12)",
    "boards": [
      {
        "name": "SCERT Kerala / KITE / DHSE",
        "available": true,
        "note": "Classes 8–12 • 7 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Madhya Pradesh",
    "slug": "madhya-pradesh",
    "available": true,
    "note": "11,171 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT MP / RSKMP / MPBSE",
        "available": true,
        "note": "Classes 1–12 • 5 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Maharashtra",
    "slug": "maharashtra",
    "available": true,
    "note": "1,169 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "Balbharati / SCERT / MSBSHSE",
        "available": true,
        "note": "Classes 1–12 • 13 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Manipur",
    "slug": "manipur",
    "available": true,
    "note": "1,886 Official PDFs (Classes 1–10)",
    "boards": [
      {
        "name": "BOSEM / SCERT Manipur",
        "available": true,
        "note": "Classes 1–10 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Meghalaya",
    "slug": "meghalaya",
    "available": true,
    "note": "596 Official PDFs (Classes 1–10)",
    "boards": [
      {
        "name": "MBOSE / DERT Meghalaya",
        "available": true,
        "note": "Classes 1–10 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Mizoram",
    "slug": "mizoram",
    "available": true,
    "note": "2,953 Official PDFs (Classes 1–8)",
    "boards": [
      {
        "name": "SCERT Mizoram / MBSE",
        "available": true,
        "note": "Classes 1–8 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Nagaland",
    "slug": "nagaland",
    "available": true,
    "note": "1,026 Official PDFs (Classes 1–10)",
    "boards": [
      {
        "name": "SCERT Nagaland / NBSE",
        "available": true,
        "note": "Classes 1–10 • English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Odisha",
    "slug": "odisha",
    "available": true,
    "note": "2,859 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "OSEPA / SCERT / BSE Odisha",
        "available": true,
        "note": "Classes 1–10 & 12 • 6 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Punjab",
    "slug": "punjab",
    "available": true,
    "note": "6,357 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "PSEB / SCERT Punjab",
        "available": true,
        "note": "Classes 1–12 • 4 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Rajasthan",
    "slug": "rajasthan",
    "available": true,
    "note": "5,042 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "RSCERT / RBSE Board",
        "available": true,
        "note": "Classes 1–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Sikkim",
    "slug": "sikkim",
    "available": true,
    "note": "3,430 Official PDFs (Classes 6–12)",
    "boards": [
      {
        "name": "Education Dept. Sikkim / NCERT",
        "available": true,
        "note": "Classes 3, 5–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Tamil Nadu",
    "slug": "tamil-nadu",
    "available": true,
    "note": "2,142 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT Tamil Nadu / Samacheer Kalvi",
        "available": true,
        "note": "Classes 1–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Telangana",
    "slug": "telangana",
    "available": true,
    "note": "157 Official SCERT PDFs (Classes 1–10)",
    "boards": [
      {
        "name": "Telangana SSC Board (SCERT)",
        "available": true,
        "note": "Classes 1–10 • Telugu & English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Tripura",
    "slug": "tripura",
    "available": true,
    "note": "330 Official PDFs (Classes 1–11)",
    "boards": [
      {
        "name": "SCERT Tripura / TBSE",
        "available": true,
        "note": "Classes 1–8 & 11 • Bengali & English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Uttar Pradesh",
    "slug": "uttar-pradesh",
    "available": true,
    "note": "4,814 Official PDFs (Pre-Primary–12)",
    "boards": [
      {
        "name": "SCERT UP / Basic Shiksha / UPMSP",
        "available": true,
        "note": "Pre-Primary–Class 12 • Hindi & English Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Uttarakhand",
    "slug": "uttarakhand",
    "available": true,
    "note": "6,812 Official PDFs (Classes 1–12)",
    "boards": [
      {
        "name": "SCERT Uttarakhand / UBSE",
        "available": true,
        "note": "Classes 1–12 • 3 Official Mediums"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "West Bengal",
    "slug": "west-bengal",
    "available": true,
    "note": "325 Official PDFs (Classes 1–6)",
    "boards": [
      {
        "name": "WBBPE / WBBSE / Banglar Shiksha",
        "available": true,
        "note": "Classes 1–6 • Bengali Medium"
      },
      {
        "name": "CBSE Board",
        "available": false,
        "note": "Coming Soon"
      },
      {
        "name": "ICSE Board",
        "available": false,
        "note": "Coming Soon"
      }
    ]
  },
  {
    "name": "Delhi",
    "slug": "delhi",
    "available": false,
    "note": "Coming Soon",
    "boards": []
  }
];

export function getTelanganaMaterials(): StateMaterialsData {
  return {
    state: "Telangana",
    slug: "telangana",
    footerNote:
      "Official SCERT Telangana PDFs hosted via DIKSHA (Govt. of India). Click PDF to open or download directly.",
    classes: TELANGANA_SSC_BOOKS.map((cls) => ({
      id: `Class_${String(cls.classNum).padStart(2, "0")}`,
      badge: String(cls.classNum),
      label: cls.label,
      totalCount:
        cls.englishMedium.textbooks.length +
        cls.teluguMedium.textbooks.length +
        cls.englishMedium.workbooks.length +
        cls.teluguMedium.workbooks.length,
      mediums: [
        {
          medium: "English Medium",
          categories: {
            textbooks: cls.englishMedium.textbooks,
            workbooks: cls.englishMedium.workbooks,
          },
        },
        {
          medium: "Telugu Medium",
          categories: {
            textbooks: cls.teluguMedium.textbooks,
            workbooks: cls.teluguMedium.workbooks,
          },
        },
      ],
    })),
  };
}

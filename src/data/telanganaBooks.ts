export interface BookItem {
  title: string;
  url: string;
  meta: string;
}

export interface MediumMaterials {
  textbooks: BookItem[];
  workbooks: BookItem[];
}

export interface ClassBooks {
  classNum: number;
  label: string;
  teluguMedium: MediumMaterials;
  englishMedium: MediumMaterials;
}

export const TELANGANA_SSC_BOOKS: ClassBooks[] = [
  {
    classNum: 1,
    label: 'Class 1',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443207412869529611451/1-english-2025-26.pdf', meta: '142 pp, 20.6 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106325732147201643/1-maths-tm-2020-21.pdf', meta: '146 pp, 14.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443272298696704012165/class-1-telugu-2025-26.pdf', meta: '158 pp, 7.9 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458926895787212812006/fln-english-ist-class-2026-27.pdf', meta: '190 pp, 35.9 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145898354358272001335/class-1-maths-ws-tms-2026-27.pdf', meta: '253 pp, 6.1 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_314589930075037696147/class-1-telugu-work-sheets-2026-27.pdf', meta: '182 pp, 27.8 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443207412869529611451/1-english-2025-26.pdf', meta: '142 pp, 20.6 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162154109665281501/1st-hindi-fl-2020-21.pdf', meta: '194 pp, 26.1 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106256821862401212/1-maths-em-2020-21.pdf', meta: '146 pp, 19.9 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443272298696704012165/class-1-telugu-2025-26.pdf', meta: '158 pp, 7.9 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458926895787212812006/fln-english-ist-class-2026-27.pdf', meta: '190 pp, 35.9 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458928357055692812009/1st-maths-worksheet-em-2026-27.pdf', meta: '253 pp, 21.3 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_314589930075037696147/class-1-telugu-work-sheets-2026-27.pdf', meta: '182 pp, 27.8 MB' },
      ],
    },
  },
  {
    classNum: 2,
    label: 'Class 2',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208229154816011459/class-2-english-2025-26.pdf', meta: '118 pp, 37.3 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106374549667841845/2-maths-tm-2020-21.pdf', meta: '138 pp, 8.6 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443347698009702412032/class-2-telugu-fl-2025-26.pdf', meta: '142 pp, 12.2 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145892720839393281251/class-2-eng-workbook-2026-27.pdf', meta: '196 pp, 29.2 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145898920127528961413/2nd-maths-tm-2026-27.pdf', meta: '245 pp, 8.6 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145899661528268801458/class-2-telugu-work-sheets-2026-27.pdf', meta: '200 pp, 38.6 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208229154816011459/class-2-english-2025-26.pdf', meta: '118 pp, 37.3 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162178429255681725/2nd-hindi-fl-2020-21.pdf', meta: '146 pp, 12.2 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106365622108161844/2-maths-em-2020-21.pdf', meta: '138 pp, 8.3 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443347698009702412032/class-2-telugu-fl-2025-26.pdf', meta: '142 pp, 12.2 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145892720839393281251/class-2-eng-workbook-2026-27.pdf', meta: '196 pp, 29.2 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458980922711244812058/2nd-class-worksheets-em-2026-27.pdf', meta: '245 pp, 8.8 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145899661528268801458/class-2-telugu-work-sheets-2026-27.pdf', meta: '200 pp, 38.6 MB' },
      ],
    },
  },
  {
    classNum: 3,
    label: 'Class 3',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208343242342411462/class-3-english-2025-26.pdf', meta: '126 pp, 53.0 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106770716753921858/3-evs-tm-2020-21.pdf', meta: '154 pp, 20.7 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106765465436161899/3-maths-tm-2020-21.pdf', meta: '146 pp, 10.4 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348313611468812654/class-3-telugu-fl-2025-26.pdf', meta: '150 pp, 9.7 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458923344758374411982/fln-english-iii-2026-27.pdf', meta: '181 pp, 20.2 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_314589901061890048120/3rd-class-maths-ws-tm-2026-27.pdf', meta: '249 pp, 62.1 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145906014988615681163/class-3-telugu-work-sheets-2026-27.pdf', meta: '197 pp, 14.2 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208343242342411462/class-3-english-2025-26.pdf', meta: '126 pp, 53.0 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106812532572161907/3-evs-em-2020-21.pdf', meta: '154 pp, 21.1 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162351858810881514/3rd-hindi-fl-2020-21.pdf', meta: '138 pp, 22.8 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313110680797356032158/3-mathsem-2020-21.pdf', meta: '146 pp, 10.3 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348313611468812654/class-3-telugu-fl-2025-26.pdf', meta: '150 pp, 9.7 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458923344758374411982/fln-english-iii-2026-27.pdf', meta: '181 pp, 20.2 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458981265593139212062/3rd-maths-worksheets-em-2026-27final.pdf', meta: '249 pp, 20.9 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145906014988615681163/class-3-telugu-work-sheets-2026-27.pdf', meta: '197 pp, 14.2 MB' },
      ],
    },
  },
  {
    classNum: 4,
    label: 'Class 4',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208448831488011464/class-4-english-2025-26.pdf', meta: '134 pp, 24.1 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106587127398401153/4-evs-tm-2020-21.pdf', meta: '162 pp, 16.3 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106579798261761665/4-maths-tm-2020-21.pdf', meta: '162 pp, 14.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348415216025612655/4-tel-fl-2025-26.pdf', meta: '126 pp, 6.1 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145976158770790401167/fln-class-iv-english-2026-27.pdf', meta: '205 pp, 24.5 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145899038797086721430/4th-maths-tm-worksheets-final-2026-27.pdf', meta: '269 pp, 13.3 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145906098023874561179/4th-telugu-worksheets-2026-27.pdf', meta: '166 pp, 43.2 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208448831488011464/class-4-english-2025-26.pdf', meta: '134 pp, 24.1 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313110660012343296124/4-evs-em-2020-21.pdf', meta: '162 pp, 16.1 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162405256806401752/4th-hindi-fl-2020-21.pdf', meta: '146 pp, 20.0 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106594309324801808/4-maths-em-2020-21.pdf', meta: '162 pp, 14.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348415216025612655/4-tel-fl-2025-26.pdf', meta: '126 pp, 6.1 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145976158770790401167/fln-class-iv-english-2026-27.pdf', meta: '205 pp, 24.5 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145898178085437441311/4th-workbook-maths-em-2026-27.pdf', meta: '269 pp, 22.5 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145906098023874561179/4th-telugu-worksheets-2026-27.pdf', meta: '166 pp, 43.2 MB' },
      ],
    },
  },
  {
    classNum: 5,
    label: 'Class 5',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208546911846412109/5-english-2025-26.pdf', meta: '150 pp, 11.6 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131105969977917441759/5-evs-tm-2020-21.pdf', meta: '194 pp, 17.6 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313110589119561728189/5-maths-tm-2020-21.pdf', meta: '186 pp, 14.1 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348574771609612033/class-5-tel-fl-2025-26.pdf', meta: '126 pp, 5.6 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458926757484953612005/fln-class-v-english-2026-27.pdf', meta: '202 pp, 8.5 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_3145899054623211521432/5th-maths-tm-worksheet-2026-27.pdf', meta: '229 pp, 17.5 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_314590614237978624182/class-5-telugu-work-sheets-2026-27.pdf', meta: '158 pp, 64.5 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208546911846412109/5-english-2025-26.pdf', meta: '150 pp, 11.6 MB' },
        { title: 'Environmental Studies EVS', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313113411745914880132/5-evs-em-2020-21.pdf', meta: '194 pp, 18.3 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162869542256641791/5th-hindi-fl-2020-21.pdf', meta: '139 pp, 13.9 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131106325872312321644/5-maths-em-2020-21.pdf', meta: '186 pp, 14.4 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348574771609612033/class-5-tel-fl-2025-26.pdf', meta: '126 pp, 5.6 MB' },
      ],
      workbooks: [
        { title: 'English FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458926757484953612005/fln-class-v-english-2026-27.pdf', meta: '202 pp, 8.5 MB' },
        { title: 'Mathematics FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31458982040580915212069/5th-maths-worksheets-em-2026-27.pdf', meta: '229 pp, 10.8 MB' },
        { title: 'Telugu FLN Workbook', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_314590614237978624182/class-5-telugu-work-sheets-2026-27.pdf', meta: '158 pp, 64.5 MB' },
      ],
    },
  },
  {
    classNum: 6,
    label: 'Class 6',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208629856665611466/6-english-2025-26.pdf', meta: '158 pp, 12.2 MB' },
        { title: 'General Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310856205347225614742/6-general-science-tm-2020-21.pdf', meta: '186 pp, 10.1 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131176540668395521238/6th-hindi-sl-2020-21.pdf', meta: '82 pp, 12.9 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313108563002253312143/6-maths-tm-2020-21.pdf', meta: '226 pp, 4.5 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131085641405480961167/6-social-tm-2020-21.pdf', meta: '202 pp, 17.4 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348666603929612656/class-6-telugu-fl-2025-26_.pdf', meta: '182 pp, 56.2 MB' },
      ],
      workbooks: [],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443208629856665611466/6-english-2025-26.pdf', meta: '158 pp, 12.2 MB' },
        { title: 'General Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310854488172953613647/6-general-science-em-2020-21.pdf', meta: '190 pp, 10.3 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31311765061512396811054/6th-hindi-fl-2020-21.pdf', meta: '122 pp, 8.2 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131176540668395521238/6th-hindi-sl-2020-21.pdf', meta: '82 pp, 12.9 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131085538430320641207/6-maths-em-2020-21.pdf', meta: '218 pp, 6.2 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131085556943011841210/6-social-em-2020-21.pdf', meta: '202 pp, 17.9 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348666603929612656/class-6-telugu-fl-2025-26_.pdf', meta: '182 pp, 56.2 MB' },
        { title: 'Telugu Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310856726393651214769/6th-telugu-for-other-media-2020-21.pdf', meta: '98 pp, 13.6 MB' },
      ],
      workbooks: [],
    },
  },
  {
    classNum: 7,
    label: 'Class 7',
    teluguMedium: {
      textbooks: [
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310846072997478413911/7th-class-english-2020-21.pdf', meta: '162 pp, 9.3 MB' },
        { title: 'General Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313108450511839232195/7-general-science-tm-2020-21.pdf', meta: '202 pp, 10.9 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31311916874921574412479/7th-hindi-sl-2020-21.pdf', meta: '82 pp, 10.5 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310845871158886414140/7-maths-tm-2020-21.pdf', meta: '326 pp, 7.1 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310845228076236813575/7-social-tm-2020-21.pdf', meta: '226 pp, 22.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348781065830412034/class-7-telugu-fl-2025-26.pdf', meta: '182 pp, 73.4 MB' },
      ],
      workbooks: [],
    },
    englishMedium: {
      textbooks: [
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310846072997478413911/7th-class-english-2020-21.pdf', meta: '162 pp, 9.3 MB' },
        { title: 'General Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310843215079833614121/7-general-science-em-2020-21.pdf', meta: '182 pp, 12.5 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31311916754527027212223/7th-hindi-fl-2020-21.pdf', meta: '138 pp, 9.8 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31311916874921574412479/7th-hindi-sl-2020-21.pdf', meta: '82 pp, 10.5 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310844878816870413897/7-maths-em-2020-21.pdf', meta: '326 pp, 6.7 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131084457254748161126/7-social-em-2020-21.pdf', meta: '226 pp, 23.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348781065830412034/class-7-telugu-fl-2025-26.pdf', meta: '182 pp, 73.4 MB' },
        { title: 'Telugu Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310846446974566413913/7th-telugu-for-other-medium-2020-21.pdf', meta: '114 pp, 9.6 MB' },
      ],
      workbooks: [],
    },
  },
  {
    classNum: 8,
    label: 'Class 8',
    teluguMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776455154073613255/8-bio-sci-tm-2020-21.pdf', meta: '202 pp, 15.2 MB' },
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310775511412736013916/8th-class-english-2020-21.pdf', meta: '162 pp, 13.3 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131176823234641921824/8th-hindi-sl-2020-21.pdf', meta: '82 pp, 10.0 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776529266278414/8-maths-tm-2020-21.pdf', meta: '374 pp, 49.5 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776618563174413054/8-physics-tm-2020-21.pdf', meta: '202 pp, 8.5 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310786178263449613132/8-social-tm-2020-21.pdf', meta: '282 pp, 21.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348888453120012657/8telugu-fl-2025-26.pdf', meta: '182 pp, 5.7 MB' },
      ],
      workbooks: [],
    },
    englishMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310773399274291212929/8-bio-sci-em-2020-21.pdf', meta: '202 pp, 15.8 MB' },
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310775511412736013916/8th-class-english-2020-21.pdf', meta: '162 pp, 13.3 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131176768049807361249/8th-hindi-fl-2020-21.pdf', meta: '130 pp, 15.1 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131176823234641921824/8th-hindi-sl-2020-21.pdf', meta: '82 pp, 10.0 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310773580162662413563/8-maths-em-2020-21.pdf', meta: '374 pp, 6.9 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310775317177139213592/8-physics-em-2020-21.pdf', meta: '194 pp, 8.2 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310775413101363214402/8-social-em-2020-21.pdf', meta: '282 pp, 22.1 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348888453120012657/8telugu-fl-2025-26.pdf', meta: '182 pp, 5.7 MB' },
        { title: 'Telugu Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310846655375769613926/8th-telugu-for-other-media-2020-21.pdf', meta: '98 pp, 11.7 MB' },
      ],
      workbooks: [],
    },
  },
  {
    classNum: 9,
    label: 'Class 9',
    teluguMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778669336166413061/9-bio-sci-tm-2020-21.pdf', meta: '201 pp, 12.2 MB' },
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310916853252096013267/9th-class-english-2020-21.pdf', meta: '194 pp, 16.7 MB' },
        { title: 'Environmental Education', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131091612155002881144/9-ee-tm-2020-21.pdf', meta: '90 pp, 6.3 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162226940641281506/9th-hindi-sl-2020-21.pdf', meta: '82 pp, 7.6 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776615099596816/9-maths-tm.pdf', meta: '362 pp, 7.2 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778776304025614423/9-physics-tm.pdf', meta: '238 pp, 14.5 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778883239116813063/9-social-tm-2020-21.pdf', meta: '298 pp, 26.5 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348983358259212035/class-9-telugu-fl-2025-26.pdf', meta: '194 pp, 3.0 MB' },
      ],
      workbooks: [],
    },
    englishMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310774490179174414389/9-biosci-em-2020-21.pdf', meta: '194 pp, 13.3 MB' },
        { title: 'English', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310916853252096013267/9th-class-english-2020-21.pdf', meta: '194 pp, 16.7 MB' },
        { title: 'Environmental Education', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131091599449620481321/9-ee-em-2020-21.pdf', meta: '90 pp, 6.2 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162212180377601727/9th-hindi-fl-2020-21.pdf', meta: '146 pp, 11.3 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162226940641281506/9th-hindi-sl-2020-21.pdf', meta: '82 pp, 7.6 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776101472665613051/9-maths-em-2020-21.pdf', meta: '362 pp, 9.6 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776259532390413052/9-physics-em-2020-21.pdf', meta: '238 pp, 12.3 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776375084646413053/9-social-em-2020-21.pdf', meta: '298 pp, 27.8 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443348983358259212035/class-9-telugu-fl-2025-26.pdf', meta: '194 pp, 3.0 MB' },
        { title: 'Telugu Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131092044056494081381/9th-telugu-sl-2020-21.pdf', meta: '98 pp, 9.4 MB' },
      ],
      workbooks: [],
    },
  },
  {
    classNum: 10,
    label: 'Class 10',
    teluguMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778737937612813934/10-biology-tm-20.pdf', meta: '258 pp, 11.0 MB' },
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443346037171814412028/10-english-2025-26.pdf', meta: '278 pp, 16.2 MB' },
        { title: 'Environmental Education', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778924534169613066/10-ee-tm-20.pdf', meta: '66 pp, 5.8 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162455735418881693/10th-hindi-sl-2020-21.pdf', meta: '90 pp, 4.4 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310777167238758418/10-maths-tm-20.pdf', meta: '406 pp, 8.5 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310770205523148813853/10th-class-physical-science-tm.pdf', meta: '322 pp, 11.6 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310778824667955213062/10-social-tm-20.pdf', meta: '342 pp, 19.0 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443350311125811212041/10-telugu-fl-2025-26.pdf', meta: '182 pp, 9.3 MB' },
      ],
      workbooks: [
        { title: 'Abhyasa Deepika Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254316629671936128321/bio-science-study-material-tm-for-website.pdf', meta: '73 pp, 10.0 MB' },
        { title: 'Abhyasa Deepika Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254286057996288128268/maths-tm_abhyasa-deepika_for-website-07.04.2021-final.pdf', meta: '89 pp, 15.3 MB' },
        { title: 'Abhyasa Deepika Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254321919000576128331/social-studies-abhyasa-deepika-tm-for-website1.pdf', meta: '108 pp, 28.2 MB' },
      ],
    },
    englishMedium: {
      textbooks: [
        { title: 'Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310775835165491212959/10-biology-em.pdf', meta: '242 pp, 10.8 MB' },
        { title: 'English', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443346037171814412028/10-english-2025-26.pdf', meta: '278 pp, 16.2 MB' },
        { title: 'Environmental Education', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162699418664961453/10-ee-em.pdf', meta: '66 pp, 5.5 MB' },
        { title: 'Hindi First Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162448555048961711/10th-hindi-fl-2020-21.pdf', meta: '114 pp, 4.2 MB' },
        { title: 'Hindi Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_3131162455735418881693/10th-hindi-sl-2020-21.pdf', meta: '90 pp, 4.4 MB' },
        { title: 'Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310771345439129612914/10-maths-em-20.pdf', meta: '406 pp, 12.0 MB' },
        { title: 'Physical Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776388956979214410/10-physics-em-20.pdf', meta: '306 pp, 9.6 MB' },
        { title: 'Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310776546833203214413/10-social-em-20.pdf', meta: '342 pp, 18.6 MB' },
        { title: 'Telugu First Language', url: 'https://files.odev.oci.diksha.gov.in/ntp-content-production/content/assets/do_31443350311125811212041/10-telugu-fl-2025-26.pdf', meta: '182 pp, 9.3 MB' },
        { title: 'Telugu Second Language', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_31310779073382809613271/10th-telugu-sl-2020-21.pdf', meta: '106 pp, 8.1 MB' },
      ],
      workbooks: [
        { title: 'Abhyasa Deepika Biological Science', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254311757217792128314/bio-science-study-material-em-for-website.pdf', meta: '74 pp, 10.1 MB' },
        { title: 'Abhyasa Deepika Mathematics', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254282342629376128242/maths-em_abhyasa-deepika_for-website-07.04.2021-final.pdf', meta: '85 pp, 23.8 MB' },
        { title: 'Abhyasa Deepika Social Studies', url: 'https://obj.diksha.gov.in/ntp-content-production/content/assets/do_313254320308215808128329/social-studies-abhyasa-deepika-em-for-website-1.pdf', meta: '107 pp, 8.0 MB' },
      ],
    },
  },
];

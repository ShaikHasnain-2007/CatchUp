/**
 * CatchUp: Campus Transit Recovery Copilot
 * Comprehensive Real Transit Database for SRM AP
 * Ingested from Campus Transit Complete Database (Official University Schedule)
 */

(typeof window !== 'undefined' ? window : globalThis).CATCHUP_DATA = {
  meta: {
    university: "SRM University AP, Amaravati",
    campusLocation: { name: "Neerukonda Campus Main Gate", lat: 16.4635, lng: 80.5082 },
    academicCutoff: "08:30 AM",
    walkingSpeedMpm: 80
  },

  // Featured Demo Profiles (Real Students from Document)
  students: [
  {
    "regNo": "AP25110070228",
    "name": "Shaik Hasnain",
    "dept": "B.Tech.-CSE AIML \u2022 Batch 2025 (SEAS)",
    "phone": "+91 99598 09292",
    "photo": "",
    "defaultRoute": "G-17",
    "boardingPointId": "GNT_MG_COLLEGE",
    "boardingPointName": "M G College (Guntur)",
    "scheduledPickupTime": "07:25 AM",
    "morningClass": "Artificial Intelligence & Machine Learning Lab",
    "classLocation": "Engineering Block E-301",
    "classTime": "08:30 AM",
    "advisorName": "Dr. K. S. Murali",
    "advisorEmail": "murali.k@srmap.edu.in",
    "advisorPhone": "+91 94401 88231",
    "parentName": "Mr. Shaik (Father)",
    "parentPhone": "+91 94401 55678",
    "parentWhatsapp": "+919440155678",
    "parentAlertActive": true,
    "attendanceStatus": "76.5% (Warning: Debarment cutoff!)",
    "city": "Guntur"
  },
  {
    "regNo": "AP25110070012",
    "name": "Kikkuru Akshaya Tanushka",
    "dept": "B.Tech.-CSE AIML \u2022 Batch 2025 (SEAS)",
    "phone": "+91 98480 23145",
    "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "G-4",
    "boardingPointId": "GNT_MILITARY_CANTEEN",
    "boardingPointName": "Military Canteen (Samalanagar)",
    "scheduledPickupTime": "07:45 AM",
    "morningClass": "Operating Systems Lab (CSE-301)",
    "classLocation": "AL-Block Room 304",
    "classTime": "08:30 AM",
    "advisorName": "Dr. K. S. Murali",
    "advisorEmail": "murali.k@srmap.edu.in",
    "advisorPhone": "+91 94401 88231",
    "parentName": "Mr. K. Narayana (Father)",
    "parentPhone": "+91 98481 99221",
    "parentWhatsapp": "+919848199221",
    "parentAlertActive": true,
    "attendanceStatus": "76.5% (Warning: Debarment cutoff!)",
    "city": "Guntur"
  },
  {
    "regNo": "AP24110010568",
    "name": "Sunkara Deepak",
    "dept": "B.Tech.-CSE \u2022 Batch 2024 (SEAS)",
    "phone": "+91 97033 11209",
    "photo": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "G-9",
    "boardingPointId": "GNT_VIDYANAGAR_1ST",
    "boardingPointName": "Vidya Nagar 1st Line",
    "scheduledPickupTime": "07:30 AM",
    "morningClass": "Data Structures & Algorithms Lab",
    "classLocation": "Tiered Classroom C-102",
    "classTime": "08:30 AM",
    "advisorName": "Prof. Ananya Sen",
    "advisorEmail": "ananya.s@srmap.edu.in",
    "advisorPhone": "+91 98492 54109",
    "parentName": "Mrs. Sunkara Padmavati (Mother)",
    "parentPhone": "+91 97033 88441",
    "parentWhatsapp": "+919703388441",
    "parentAlertActive": true,
    "attendanceStatus": "78.0%",
    "city": "Guntur"
  },
  {
    "regNo": "AP24110020029",
    "name": "Anshika Kodukula",
    "dept": "B.Tech.-ECE \u2022 Batch 2024 (SEAS)",
    "phone": "+91 99890 44211",
    "photo": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "V-1",
    "boardingPointId": "BZA_TIME_HOSPITAL",
    "boardingPointName": "TIME HOSPITAL (Bandar Road)",
    "scheduledPickupTime": "07:30 AM",
    "morningClass": "Microprocessors & Embedded Systems Lab",
    "classLocation": "Lab Complex 4th Floor",
    "classTime": "08:45 AM",
    "advisorName": "Dr. Venkat Rao",
    "advisorEmail": "venkat.r@srmap.edu.in",
    "advisorPhone": "+91 99632 77140",
    "attendanceStatus": "74.8% (CRITICAL: Below 75% cutoff!)",
    "city": "Vijayawada"
  },
  {
    "regNo": "AP26110010619",
    "name": "Sekuru Rajesh",
    "dept": "B.Tech.-CSE \u2022 Batch 2026 (SEAS)",
    "phone": "+91 96181 99201",
    "photo": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "TN-1",
    "boardingPointId": "TNL_VADLAMUDI_X",
    "boardingPointName": "Vadlamudi X Road",
    "scheduledPickupTime": "07:10 AM",
    "morningClass": "Fluid Mechanics Practical",
    "classLocation": "Workshop Block B-08",
    "classTime": "08:30 AM",
    "advisorName": "Dr. P. Rajesh Kumar",
    "advisorEmail": "rajesh.p@srmap.edu.in",
    "advisorPhone": "+91 98850 12093",
    "attendanceStatus": "81.2%",
    "city": "Tenali"
  },
  {
    "regNo": "AP25110010232",
    "name": "Garimella Sai Tripura Pranathi",
    "dept": "B.Tech.-CSE \u2022 Batch 2025 (SEAS)",
    "phone": "+91 91008 34567",
    "photo": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "V-31",
    "boardingPointId": "BZA_BENZ_CIRCLE",
    "boardingPointName": "BENZ CIRCLE",
    "scheduledPickupTime": "07:40 AM",
    "morningClass": "Digital Signal Processing Lab",
    "classLocation": "Engineering Block E-201",
    "classTime": "08:30 AM",
    "advisorName": "Dr. S. Lakshmi",
    "advisorEmail": "lakshmi.s@srmap.edu.in",
    "advisorPhone": "+91 94901 32187",
    "attendanceStatus": "75.2% (Borderline)",
    "city": "Vijayawada"
  },
  {
    "regNo": "AP25110070095",
    "name": "Kommanaboyina Mahesh Kumar",
    "dept": "B.Tech.-CSE AIML \u2022 Batch 2025 (SEAS)",
    "phone": "+91 94411 22334",
    "photo": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "G-15",
    "boardingPointId": "GNT_ANDE_SILK",
    "boardingPointName": "Ande Silks (Lakshmipuram)",
    "scheduledPickupTime": "07:38 AM",
    "morningClass": "Machine Learning Lab",
    "classLocation": "Block C-301",
    "classTime": "08:30 AM",
    "advisorName": "Dr. K. Srinivas",
    "advisorEmail": "srinivas.k@srmap.edu.in",
    "advisorPhone": "+91 98480 99881",
    "attendanceStatus": "83.4%",
    "city": "Guntur"
  },
  {
    "regNo": "AP25110130028",
    "name": "Inturi Manoj",
    "dept": "B.Tech.-CSE AIFT \u2022 Batch 2025 (SEAS)",
    "phone": "+91 98490 11223",
    "photo": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "G-10",
    "boardingPointId": "GNT_KFC",
    "boardingPointName": "KFC Lakshmipuram",
    "scheduledPickupTime": "07:32 AM",
    "morningClass": "FinTech Systems Lab",
    "classLocation": "Management Block M-104",
    "classTime": "08:30 AM",
    "advisorName": "Dr. P. V. Ramana",
    "advisorEmail": "ramana.pv@srmap.edu.in",
    "advisorPhone": "+91 97011 44556",
    "attendanceStatus": "79.0%",
    "city": "Guntur"
  },
  {
    "regNo": "AP25110010741",
    "name": "Ponduri Jaswanth",
    "dept": "B.Tech.-CSE \u2022 Batch 2025 (SEAS)",
    "phone": "+91 91234 56780",
    "photo": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    "defaultRoute": "G-1",
    "boardingPointId": "GNT_SVN_COLONY",
    "boardingPointName": "SVN Colony",
    "scheduledPickupTime": "07:30 AM",
    "morningClass": "Computer Architecture Lab",
    "classLocation": "Engineering Block E-102",
    "classTime": "08:30 AM",
    "advisorName": "Dr. B. K. Rao",
    "advisorEmail": "rao.bk@srmap.edu.in",
    "advisorPhone": "+91 94902 33445",
    "attendanceStatus": "77.5%",
    "city": "Guntur"
  }
],

  // Extended Searchable University Directory (from Document)
  directory: [
  {
    "regNo": "AP24110010568",
    "name": "SUNKARA DEEPAK",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070012",
    "name": "Female 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130028",
    "name": "INTURI MANOJ",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070095",
    "name": "Male 2025",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020061",
    "name": "ADIDAM PRANEETH",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010076",
    "name": "CHAVA VARSHINI",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011247",
    "name": "GANESUNI SUCHARITA",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011458",
    "name": "Female 2024",
    "route": "G-15",
    "stop": "VIJETHA(RAJENDRA NAGER)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010530",
    "name": "Female 2024",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010443",
    "name": "Female 2024",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010741",
    "name": "PONDURI JASWANTH",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070862",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011126",
    "name": "MAJETI NAGASAI RISHI",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070199",
    "name": "MANNAVA NAVYA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010002",
    "name": "DASARI SAHITHI",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010017",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010095",
    "name": "PUTTI NITHISHA",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110011539",
    "name": "NIKITHA PUTTI",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010092",
    "name": "KONDURI SANKAR",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010029",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011827",
    "name": "Female 2024",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010019",
    "name": "BOINA REVANTH",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010196",
    "name": "Female 2024",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011577",
    "name": "CHAVA SAI HARSHINI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010976",
    "name": "Male 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111190005",
    "name": "Female 2025",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010330",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010017",
    "name": "Male 2024",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070604",
    "name": "Female 2025",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010926",
    "name": "VISWANADH SAI",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011916",
    "name": "JAMPANI AKSHAYA SAI",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010436",
    "name": "VADDURI AKSHAYA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010063",
    "name": "SHAIK SOHAIL AHAMAD",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011188",
    "name": "CHILLARA SAI HARSHINI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012126",
    "name": "KALLURI RENUKA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130033",
    "name": "Male 2025",
    "route": "G-21",
    "stop": "MIRCHI YARD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010816",
    "name": "KUNDAKARLA DIVYA",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122230012",
    "name": "SOHALI PRIYANKA ATCHI",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010394",
    "name": "Female 2024",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020034",
    "name": "VASUDEVA SESHA SAI",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010238",
    "name": "ATLA HASINI REDDY",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011863",
    "name": "Female 2024",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010900",
    "name": "Male 2024",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010004",
    "name": "Male 2025",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010700",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070228",
    "name": "SHAIK HASNAIN",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011161",
    "name": "Male 2024",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090002",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071366",
    "name": "KOSURI MADHULATHA",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25122230018",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020126",
    "name": "Male 2024",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25111200037",
    "name": "DADI NAGAMANJUSHA",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010645",
    "name": "Female 2025",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070437",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070156",
    "name": "VENKATA VISWA",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010791",
    "name": "NAGA VENKATA KAVYA",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071146",
    "name": "REDDY PAVITHRA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010745",
    "name": "Male 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070326",
    "name": "GOTTAM BHAVYA SRI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010460",
    "name": "Male 2023",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011889",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011194",
    "name": "PATHAN SADIYA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010658",
    "name": "CHARVI CHEKURI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110030020",
    "name": "Male 2025",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010075",
    "name": "MULPURI HITHA SRI",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070470",
    "name": "CHAGANTI NEERAJ SAI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011095",
    "name": "PATHAN SANIYA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010251",
    "name": "KOTHAPALLI AKHILSAI",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130003",
    "name": "Female 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012069",
    "name": "Male 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011477",
    "name": "Male 2024",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010612",
    "name": "GURRAM TANMAI SAI",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020159",
    "name": "Male 2025",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311020005",
    "name": "BOORADA JOWAKI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070722",
    "name": "MADA BALAJI",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010461",
    "name": "Male 2024",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360027",
    "name": "CHAVALI VASANTHI",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010577",
    "name": "SHAIK ROSHAN",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360029",
    "name": "SARASWATHI GEETHIKA",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070900",
    "name": "Male 2025",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010601",
    "name": "GUDIVADA POOJITHA",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011335",
    "name": "GANDIKOTA SRUTHI",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012103",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "SANKARA VILAS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020088",
    "name": "Female 2025",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24211270014",
    "name": "ATLURI SRAVYA",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110130005",
    "name": "GAYAM GEETHANJALI",
    "route": "G-6",
    "stop": "RATNAGIRI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071386",
    "name": "ARUMALLA SAI KISHORE",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011466",
    "name": "POLISETTY KIRANMAI",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020004",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010266",
    "name": "Female 2024",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010914",
    "name": "KOTHA MEGHANA",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071188",
    "name": "DASARI DEEPANVITHA",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010765",
    "name": "SHAIK FARZANA",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070244",
    "name": "CHITTE HARINI REDDY",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071132",
    "name": "MAGULURI SAI ASWITHA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010739",
    "name": "Female 2023",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010725",
    "name": "Female 2025",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010129",
    "name": "BOMMU ADITYA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080106",
    "name": "Male 2025",
    "route": "G-8",
    "stop": "CHEBROLU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010872",
    "name": "SYED TANVEER AHMED",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070997",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010630",
    "name": "SHAIK TABASSUM",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070547",
    "name": "MULUPURI SREERAM",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070592",
    "name": "VENKATA SAI ABHINAV",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130110",
    "name": "Male 2025",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010639",
    "name": "SUMANTH KAMEPALLI",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110011000",
    "name": "Female 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130129",
    "name": "Male 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010169",
    "name": "KADIYAM UDAYASRI",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011255",
    "name": "SHAZIA PARVEEN SHAIK",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010585",
    "name": "APPISETTI PRANATHI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020113",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110130127",
    "name": "YADLA LEELA SRI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020058",
    "name": "DEGALA LAVANYA",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110130086",
    "name": "Male 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070324",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110080024",
    "name": "SHAIK MUSAIB",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020196",
    "name": "GATTU MURALI GANESH",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070678",
    "name": "Male 2025",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010927",
    "name": "ELCHURI PAVITHRA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010848",
    "name": "Male 2025",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010186",
    "name": "Female 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010400",
    "name": "MUVVA NIKHIL REDDY",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200031",
    "name": "JALAGAM BHARGAVA SAI",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010794",
    "name": "Female 2024",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070739",
    "name": "NARRA JISHNU",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090011",
    "name": "KOLLA VENKATA TRISHIK",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011373",
    "name": "Female 2024",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010303",
    "name": "Female 2024",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010012",
    "name": "Female 2025",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130037",
    "name": "SHAIK JUBI",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010216",
    "name": "SHAIK ABDUL KALEEM",
    "route": "G-8",
    "stop": "LEMALLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011495",
    "name": "VENKATA SRI SAI",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070390",
    "name": "BODDU PRANEETH",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011555",
    "name": "DODDA AAKASH",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070205",
    "name": "RAMISETTI SANJANA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010191",
    "name": "Male 2024",
    "route": "G-3",
    "stop": "NAAZ CENTRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010073",
    "name": "Female 2024",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010910",
    "name": "MALLIKHARJUNA",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010172",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010029",
    "name": "NALLURI CHAITANYA",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012035",
    "name": "Female 2024",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130136",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010766",
    "name": "KOTAMARTHI ROHAN",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110140009",
    "name": "NALLAGORLA ROHITH",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110130062",
    "name": "TALLAM VINEELA",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020131",
    "name": "Female 2025",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010557",
    "name": "Male 2024",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070110",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070050",
    "name": "SHAIK MARYAM",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010688",
    "name": "REVATHI BHAVANA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010646",
    "name": "Male 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010944",
    "name": "Male 2024",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010205",
    "name": "Female 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011987",
    "name": "Male 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070196",
    "name": "THEEKSHAN MANI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010981",
    "name": "SHAIK TASKIN ANJUM",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070247",
    "name": "MADALA RISHITHA",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070446",
    "name": "Female 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070412",
    "name": "KOLLI HANSIKA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070077",
    "name": "Male 2025",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070892",
    "name": "PANGULURI RAMYA SRI",
    "route": "G-15",
    "stop": "SITARAMAIAH SCHOOL",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011919",
    "name": "Female 2024",
    "route": "G-6",
    "stop": "RATNAGIRI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070131",
    "name": "SHAIK FIRDOSE",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010149",
    "name": "Male 2024",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020264",
    "name": "Male 2025",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020054",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070625",
    "name": "Male 2025",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070329",
    "name": "PONNAM REVARSHINI",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070548",
    "name": "BANDLA UDAYA SRI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010581",
    "name": "MOHAMMED NIHAL",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080026",
    "name": "RAVELLA NAGA DHEERAJ",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011088",
    "name": "SHAIK AYEESHA",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020140",
    "name": "Male 2025",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070125",
    "name": "Male 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211360038",
    "name": "Female 2025",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070236",
    "name": "Male 2025",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070747",
    "name": "Male 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071179",
    "name": "Female 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130056",
    "name": "KOLISETTY HAASINI",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130008",
    "name": "KOLISETTY HANSIKA",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070434",
    "name": "Female 2025",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010021",
    "name": "Male 2025",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011380",
    "name": "Male 2024",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090003",
    "name": "VENKATASIVASAI",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010280",
    "name": "Female 2024",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011963",
    "name": "SHAIK RAESAH FARHEEN",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010047",
    "name": "KURRA NAGA SANJANA",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010901",
    "name": "Female 2024",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010244",
    "name": "GOPARAJU B V SATHVIK",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122230007",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25311010179",
    "name": "AMARANENI AKSHAYA",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020148",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010085",
    "name": "PONUGOTI DHATRIKA",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020152",
    "name": "Male 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090032",
    "name": "SHAIK FAYAZ AHAMED",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010262",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010806",
    "name": "ALAPATI SAI SREEJA",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080002",
    "name": "SAI LALITHA ADITYA",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070621",
    "name": "Female 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010138",
    "name": "RAVELA BHAVYANA",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010779",
    "name": "SHAIK SHARISHMA",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070234",
    "name": "PARIMI PARVESH SAI",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130148",
    "name": "AKULA DAKSHINYA",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110140032",
    "name": "NARA NITYA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080037",
    "name": "PRODDUTURU SAHASRA",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080041",
    "name": "Male 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010152",
    "name": "Female 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010650",
    "name": "MAMIDALA VARNIKA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090141",
    "name": "Female 2025",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011187",
    "name": "KARI PRANEETH",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070356",
    "name": "Male 2025",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090018",
    "name": "Male 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010466",
    "name": "Female 2025",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010107",
    "name": "Male 2024",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110140003",
    "name": "YERUVA ANSHITHA",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070144",
    "name": "NAKKA NANDINI",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110030018",
    "name": "K V MANISH CHANDRA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011688",
    "name": "Male 2024",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020252",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010455",
    "name": "Female 2025",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010690",
    "name": "Female 2024",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010617",
    "name": "PONAKALA SAI ADITYA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020258",
    "name": "SAYED ASMA FARHAT",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010044",
    "name": "NANDURU LAHARI",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200009",
    "name": "Male 2025",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010177",
    "name": "KUNISETTY SOHITH",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011036",
    "name": "SAYYAD RUDA KAUSAR",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020133",
    "name": "SHAIK MUDASSER",
    "route": "G-6",
    "stop": "RATNAGIRI",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010549",
    "name": "DURGA LAKSHMI",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010321",
    "name": "Male 2023",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010443",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010412",
    "name": "Female 2025",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080090",
    "name": "Female 2025",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071137",
    "name": "MANNAVA DEEKSHITHA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010961",
    "name": "SHAIK SHAHEEN",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070540",
    "name": "SHAIK AFIFA AZMI",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071121",
    "name": "PEDAVALLI MANIDEEPAK",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010514",
    "name": "Female 2024",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200008",
    "name": "Female 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011267",
    "name": "NAVYA SAGARI VELPURI",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010921",
    "name": "VADLAMUDI SUPRAJA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122230019",
    "name": "ANEESHWAR PUVVADA",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010013",
    "name": "Male 2024",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070495",
    "name": "Female 2025",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010132",
    "name": "Female 2025",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010163",
    "name": "MANIKANTHA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071301",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011383",
    "name": "Female 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010572",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130055",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070338",
    "name": "ANNE SAI NIKHITA",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110080100",
    "name": "Male 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020082",
    "name": "KAGITALA HAMSITHA",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010864",
    "name": "KOSARAJU SRUTHI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010019",
    "name": "MUDDANA VIVEK",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110030002",
    "name": "MALLISETTY SAHASRA",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070728",
    "name": "EDARA PUJITH SAI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071016",
    "name": "VINNAKOTA KOUSHIK",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25122230041",
    "name": "NAIDU JYOTHIRMAYEE",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012002",
    "name": "SHAIK NAZMA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010044",
    "name": "Female 2024",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012040",
    "name": "SHAIK RUKHYA MUSKAN",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071085",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070275",
    "name": "Male 2025",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070763",
    "name": "ALA ANANTHA LAKSHMI",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011073",
    "name": "BANDARU MONIKA DEVI",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110100011",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110100002",
    "name": "Male 2025",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071407",
    "name": "KANNA MEGHASHYAM",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070430",
    "name": "PUPPALA TEJO RAM",
    "route": "G-8",
    "stop": "VELLALURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011708",
    "name": "Female 2024",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070687",
    "name": "GADE LOHITH",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010638",
    "name": "SIRI ALLU",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010018",
    "name": "NAGARAJU KEERTHANA",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24211360006",
    "name": "Female 2024",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010044",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011571",
    "name": "Male 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010539",
    "name": "Female 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360016",
    "name": "Female 2024",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26135010005",
    "name": "G RAVI CHANDRA",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070342",
    "name": "VENKATA",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211360020",
    "name": "Female 2025",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25111200019",
    "name": "KOTA SAI SRI HASINI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24211360030",
    "name": "SIMRAN SOLANKI",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080051",
    "name": "PULLAGURA HARSHITH",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010071",
    "name": "VIDADALA REVANTH",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010775",
    "name": "SANKA SURYA KUMAR",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070669",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010813",
    "name": "THOKALA SRIVIGNESH",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080013",
    "name": "KARANAM LENEENA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011881",
    "name": "SHAIK ASIF ROSHAN",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071072",
    "name": "SHAIK UZMA EFATH",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23111260024",
    "name": "Male 2023",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23111260016",
    "name": "Female 2023",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020296",
    "name": "Female 2025",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23111260012",
    "name": "Female 2023",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25111200022",
    "name": "SHAIK AFEEFA TASNEEM",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25135020001",
    "name": "Female 2025",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24135010025",
    "name": "ANUSHA BONDILI",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135050002",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24135010011",
    "name": "THATAVARTHI SUPRIYA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010032",
    "name": "KOTA SREYA CHOWDARY",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135070020",
    "name": "AASHIK SHAIK",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23135010003",
    "name": "GHANTA SWETHA",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010039",
    "name": "Female 2025",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24135010017",
    "name": "SARADA KORRAPATI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012122",
    "name": "Male 2024",
    "route": "G-21",
    "stop": "MIRCHI YARD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24335230005",
    "name": "Female 2024",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010371",
    "name": "KATRAGADDA TANVI SRI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011777",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070282",
    "name": "PATCHALA VIVEK",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011301",
    "name": "Male 2024",
    "route": "G-8",
    "stop": "CHEBROLU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23235090002",
    "name": "Female 2023",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020112",
    "name": "Male 2025",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010737",
    "name": "Male 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200036",
    "name": "IMADABATTINI DIVYA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011584",
    "name": "Female 2024",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011880",
    "name": "VUNNAM NISHIKHA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070298",
    "name": "SYED VASEEMULLAH",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010095",
    "name": "Male 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070923",
    "name": "PEDDI HEMA CHAND",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070797",
    "name": "MOHAMMAD ZAHEER",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070332",
    "name": "SHAIK SHAHID",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010844",
    "name": "VALLAPU JYOTHIKA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090073",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011065",
    "name": "MEDEPALLI HARSHITHA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071096",
    "name": "Male 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24111260026",
    "name": "Male 2024",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110090150",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010368",
    "name": "KOTA SAI GANESH",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020170",
    "name": "Male 2025",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010175",
    "name": "Female 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010365",
    "name": "Male 2024",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010125",
    "name": "Female 2025",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070668",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020312",
    "name": "PULA GAGAN MANEESH",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011925",
    "name": "KURAPATI PRANAY",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260013",
    "name": "VAISHNAVI THUMMURI",
    "route": "G-21",
    "stop": "MIRCHI YARD",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011641",
    "name": "Female 2024",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260008",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070846",
    "name": "KATRAGADDA NEHA SRI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020176",
    "name": "Female 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010231",
    "name": "GUNTUPALLI SRIHITHA",
    "route": "G-6",
    "stop": "RATNAGIRI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260035",
    "name": "Male 2024",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010082",
    "name": "Female 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011689",
    "name": "Female 2024",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010022",
    "name": "KAVURU MEGHANA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010971",
    "name": "MADHALA GANGADHAR",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010945",
    "name": "Female 2024",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010026",
    "name": "Female 2025",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25122180006",
    "name": "SIKHA PRASANTHI",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010481",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211270007",
    "name": "AMBATI VARSHINI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012012",
    "name": "DAMINENI LAASYA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200013",
    "name": "AKHILA MOKKALA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25111200005",
    "name": "DASARI NOAH NISSI",
    "route": "G-12",
    "stop": "STAMBALAGARUVU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010231",
    "name": "Male 2024",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130012",
    "name": "Female 2025",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070755",
    "name": "MEKALA NAGA HARINI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110011036",
    "name": "MUVVA ABHIRAM",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080039",
    "name": "KARANKI AKSHAYA SAI",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010620",
    "name": "KALLAM GAYATHRI DEVI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012068",
    "name": "Female 2024",
    "route": "G-15",
    "stop": "SITARAMAIAH SCHOOL",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010752",
    "name": "CHINTALA VASUDHA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011184",
    "name": "Female 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071066",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010742",
    "name": "TADIKONDA KEERTHI",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020015",
    "name": "Female 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070558",
    "name": "GOGINENI MANEESH",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071347",
    "name": "Female 2025",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012047",
    "name": "Female 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010388",
    "name": "Female 2023",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211350008",
    "name": "Female 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011385",
    "name": "Male 2024",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070230",
    "name": "SHAIK ABDUL SAMEE",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070738",
    "name": "Female 2025",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090188",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070506",
    "name": "VONTIPULI NANDINI",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011372",
    "name": "VENKATA NAGA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010123",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010730",
    "name": "Male 2024",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012048",
    "name": "Male 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010866",
    "name": "Male 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070491",
    "name": "Female 2025",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011083",
    "name": "Male 2024",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070363",
    "name": "KARAMPUDI KARTHIK",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020311",
    "name": "Female 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010503",
    "name": "SHAIK NAZEERUN",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010148",
    "name": "Male 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122180003",
    "name": "SYED VAHEEDA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010509",
    "name": "Female 2024",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070339",
    "name": "CHINTALA BALADITHYA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010703",
    "name": "VUDDANTI BHUVANA",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130030",
    "name": "KARLAPUDI HEMASRI",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010215",
    "name": "YARRA KHYATHISREE",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070362",
    "name": "JAMMULA KARTHIKEYA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010119",
    "name": "Female 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070515",
    "name": "Male 2025",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010968",
    "name": "BOBBADI KUMAR",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010001",
    "name": "TULASI VISWAMBHAR",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020340",
    "name": "CHAVALI LAHARI",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070521",
    "name": "KONDAVEETI ABHINAV",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010190",
    "name": "KOMMATHOTI RONITH",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020016",
    "name": "CHINTAKUNTA JATHIN",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010041",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020077",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110030005",
    "name": "PALADUGU NAVADEEP",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010774",
    "name": "MANEESH AKULA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011344",
    "name": "SHAIK MUBASHIR",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010083",
    "name": "SHAIK SOHALE",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011999",
    "name": "LEPAKSHI GUNA",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012104",
    "name": "Female 2024",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010563",
    "name": "GOVARDHANA KRISHNA",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010330",
    "name": "Female 2023",
    "route": "G-18",
    "stop": "YANDRAI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070913",
    "name": "BANDARU RAM SAI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071212",
    "name": "Female 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010730",
    "name": "Male 2025",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200016",
    "name": "HARIKA THUMATI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25122060007",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020137",
    "name": "ANUHYA GAVINI",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071088",
    "name": "NAGA NIKITHA SANAKA",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070624",
    "name": "DADI VENKATA LOKESH",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070109",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070460",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010389",
    "name": "SUDA AKHILA",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071426",
    "name": "DESU MOHIT",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020206",
    "name": "Female 2024",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010309",
    "name": "KHANDE NIHAR",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070056",
    "name": "CHENNA JEESHMA",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010268",
    "name": "CHENNA TEJASWI",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135020011",
    "name": "G V S VAMSI KRISHNA",
    "route": "G-21",
    "stop": "SRI RAM NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011912",
    "name": "MEDA BHARGAV",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011079",
    "name": "MULPURI RAJARSHI",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011597",
    "name": "Female 2023",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130007",
    "name": "Female 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010840",
    "name": "Female 2024",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071309",
    "name": "NAGOTHU ROHITH",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010019",
    "name": "DOSAPATI MANOGYNA",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010574",
    "name": "RAVIPATI KANISHK",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011122",
    "name": "THOTA SAI CHARAN",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010194",
    "name": "BODEPUDI CHETHAN",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070866",
    "name": "JAGARLAPUDI TARUN TEJ",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211150001",
    "name": "Female 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010047",
    "name": "ALLAM PRANATHI",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010221",
    "name": "ELISETTY PRANATHI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010105",
    "name": "Female 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010832",
    "name": "KANKIPATI MOSHE",
    "route": "G-8",
    "stop": "MANCHALA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071139",
    "name": "MADDINENI RUCHITHA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070487",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012080",
    "name": "DETA NISSI NAOMI",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135020013",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011415",
    "name": "SHAIK KAMRAN AKMAL",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080084",
    "name": "Male 2025",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070292",
    "name": "Female 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010151",
    "name": "Male 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020118",
    "name": "Male 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010324",
    "name": "PUTIKAM NANDA SAI",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080086",
    "name": "Female 2025",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010202",
    "name": "ELISETTY INDRA TEJA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010456",
    "name": "KALLURI HIMA SAHITHI",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010054",
    "name": "Female 2024",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070068",
    "name": "Male 2025",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070381",
    "name": "CHINNAM PRANAVI",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25111190009",
    "name": "SHAIK HUMMERA",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012143",
    "name": "PERAM BHARGAVA SAI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070561",
    "name": "KONDAVEETI AKSHAI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071053",
    "name": "MEDEPALLI JAGADEESH",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010156",
    "name": "Female 2024",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020181",
    "name": "MADAMANCHI LOKESH",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010416",
    "name": "T KAAVYA SREE",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090196",
    "name": "ANDE LIKHITH SAI",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010111",
    "name": "SANAKA CHANDRIKA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011819",
    "name": "NAMBURI POOJITHA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010264",
    "name": "VEMURI SUHITHA",
    "route": "G-12",
    "stop": "STAMBALAGARUVU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070627",
    "name": "GUMMADI LAHARI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010067",
    "name": "KOTHAMASU HASINI",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070918",
    "name": "Female 2025",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010683",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "INNER RING ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110100008",
    "name": "Female 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011235",
    "name": "KONDAVEETI MEGHANA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071381",
    "name": "Male 2025",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011016",
    "name": "ODUGU VENKATA AJAY",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010834",
    "name": "Male 2024",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012039",
    "name": "GOVINDU RENUKA",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011415",
    "name": "SAVARAM MEGHANA",
    "route": "G-8",
    "stop": "BUDAMPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012083",
    "name": "Female 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070223",
    "name": "OGURI SANJEEVAN",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070620",
    "name": "Male 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010777",
    "name": "ITHAMRAJU DINESH",
    "route": "G-1",
    "stop": "MOURAYA CONVENTION",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010347",
    "name": "THOKA NAGAVARDHAN",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071133",
    "name": "CHEVALA KAVYA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020047",
    "name": "Male 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070413",
    "name": "TANNIRU KARTHIK",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070099",
    "name": "PACHVA THANISH SAI",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070541",
    "name": "NAGA MANIKANTA",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071239",
    "name": "NALLA BHAVITHA",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010487",
    "name": "KANAPARTHI DHANUSH",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010035",
    "name": "Male 2025",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070690",
    "name": "THIRUNALA GOWTHAM",
    "route": "G-8",
    "stop": "BUDAMPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010659",
    "name": "PARCHURI KARTHIK",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020384",
    "name": "Female 2025",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010314",
    "name": "Female 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010696",
    "name": "Male 2025",
    "route": "G-21",
    "stop": "MIRCHI YARD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010036",
    "name": "SHAIK NAGUL MEERA",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010639",
    "name": "Male 2023",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110050018",
    "name": "GUNJI PRATHYUSH",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010003",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070040",
    "name": "SHAIK RABIA BASRI",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011049",
    "name": "SHAIK ARSHAD BASHA",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010325",
    "name": "Female 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011074",
    "name": "Male 2024",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010055",
    "name": "TALLA SAGAR KUMAR",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071354",
    "name": "Male 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071306",
    "name": "NAGOTHU GOWTHAM",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070532",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011605",
    "name": "RAYALA AKHIL TEJA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012074",
    "name": "Female 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011417",
    "name": "KEDARI SNEHA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010348",
    "name": "VENKATA NAGA PAVAN",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070089",
    "name": "GUDURU PRANAV",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110100013",
    "name": "Male 2025",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010854",
    "name": "Female 2024",
    "route": "G-18",
    "stop": "MOTHADAKA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011812",
    "name": "Female 2024",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011905",
    "name": "Female 2024",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070996",
    "name": "PERAM ROHIT",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012094",
    "name": "SHAIK FAZAL",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110020011",
    "name": "Female 2023",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010111",
    "name": "SHAIK ASHRAF",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110011041",
    "name": "MANTI YOSHI ANURAG",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010153",
    "name": "GHANTA USHASWINI",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010649",
    "name": "Male 2025",
    "route": "G-12",
    "stop": "STAMBALAGARUVU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010982",
    "name": "SALAVADI GEETHIKA",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110030040",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110011596",
    "name": "Female 2023",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010722",
    "name": "DHULIPALLA HARSHITH",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090118",
    "name": "Male 2025",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010166",
    "name": "Male 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010836",
    "name": "SHAIK AFSHEEN",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130080",
    "name": "JALADI KARTHIK PRASAD",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020274",
    "name": "Female 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010101",
    "name": "EMANI VEDHA SRI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010505",
    "name": "AINAMPUDI MANOJ",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010101",
    "name": "GUDURU YESHWANT",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070922",
    "name": "Male 2025",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011298",
    "name": "BORRA KOUSHIK SRI SAI",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070113",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070358",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070681",
    "name": "Female 2025",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090076",
    "name": "ADAPA PRASANTH SAI",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020377",
    "name": "RISHIKA THATI",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070878",
    "name": "Male 2025",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090070",
    "name": "Male 2025",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010483",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011174",
    "name": "SHAIK JAFFER JANI",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010070",
    "name": "Male 2024",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010770",
    "name": "GOGINENI DHANUSH",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200012",
    "name": "SHAIK HUSNI BARISHA",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011228",
    "name": "GONDI LOKESHWAR SAI",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020146",
    "name": "MAJETY HITESH VIKRAM",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010846",
    "name": "Male 2024",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135010024",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135010023",
    "name": "PAMIDI ESWAR",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211270002",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011332",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010379",
    "name": "KANTHETY NIHAL",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010032",
    "name": "Male 2024",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070268",
    "name": "Male 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011440",
    "name": "MAN HEMA SREE",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010637",
    "name": "RADHARAPU PAVAN SAI",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010550",
    "name": "Female 2023",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011368",
    "name": "PETETI AKSHAYA",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012070",
    "name": "Female 2024",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020165",
    "name": "Male 2025",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110130035",
    "name": "SHAIK ZIBRAN",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090064",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011015",
    "name": "Male 2024",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010570",
    "name": "KANAGALA SAHITHI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122140015",
    "name": "Female 2025",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010198",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071292",
    "name": "CHALLA SANTHI",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24122230026",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020170",
    "name": "SANKURI KARTHIK",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020198",
    "name": "Male 2025",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110130126",
    "name": "Male 2025",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090052",
    "name": "SURYADEVARA ADITHYA",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011935",
    "name": "Female 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011826",
    "name": "NALLURI UMA SANKAR",
    "route": "G-16",
    "stop": "LVR CLUB",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010626",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011207",
    "name": "BATCHU MINARVA",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011337",
    "name": "Male 2024",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071171",
    "name": "Female 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010155",
    "name": "Male 2025",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080053",
    "name": "Male 2025",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010447",
    "name": "Male 2025",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010893",
    "name": "Female 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071094",
    "name": "RAYAPATI SAHASRA",
    "route": "G-18",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24211360010",
    "name": "YADAVALLI RASAGNA",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010180",
    "name": "GADIPARTHI TEJASWINI",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071257",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010064",
    "name": "Male 2025",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110040010",
    "name": "SAMUDRALA ASRITHA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25311010145",
    "name": "Male 2025",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011595",
    "name": "Male 2024",
    "route": "G-18",
    "stop": "(AMARAVATHI MUSEAM)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071116",
    "name": "VIGNESH REVANTH",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011731",
    "name": "Female 2024",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011256",
    "name": "Male 2024",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070936",
    "name": "Male 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071204",
    "name": "RAYAPATI YAGNASRI",
    "route": "G-18",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071093",
    "name": "YANNAM MAHESH",
    "route": "G-8",
    "stop": "CHEBROLU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071290",
    "name": "CHINKA MANIKANTA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011281",
    "name": "Male 2024",
    "route": "G-8",
    "stop": "CHEBROLU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010708",
    "name": "Male 2024",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070753",
    "name": "GORANTLA MONICA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020208",
    "name": "Female 2024",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110012044",
    "name": "VIKRAMADITYA",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010830",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010205",
    "name": "ATCHUTA SIDDHU AKHIL",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010103",
    "name": "Male 2025",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011981",
    "name": "PYNENI SUNIL",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010707",
    "name": "RAYAPUDI KARTHIKEYA",
    "route": "G-14",
    "stop": "LAMM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010879",
    "name": "Male 2024",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011650",
    "name": "Male 2024",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010662",
    "name": "KESARA CHANDRIKA",
    "route": "G-12",
    "stop": "STAMBALAGARUVU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080055",
    "name": "MALE HEMANTH REDDY",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071117",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010485",
    "name": "VARIKUTI LOKESWARI",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071256",
    "name": "Female 2025",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011749",
    "name": "DASARI PRIYANJALI",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130085",
    "name": "RELLA PAVAN SAI RAHUL",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011270",
    "name": "PALADUGU SRIVEDA",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011121",
    "name": "Male 2023",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070825",
    "name": "Male 2025",
    "route": "G-3",
    "stop": "NAAZ CENTRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110080042",
    "name": "KORRAPATI HEMANTH",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011236",
    "name": "Male 2024",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010500",
    "name": "AMBATI SHANVIDH",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011009",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020180",
    "name": "Male 2024",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010177",
    "name": "VIRAT JAIN",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25311010220",
    "name": "MARNENI HARSHA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070398",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070685",
    "name": "NAVULURI ABHIRAM",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010503",
    "name": "Male 2024",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360023",
    "name": "CHIMATA BINDU LASYA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071389",
    "name": "MOHAMMED AANISH",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011130",
    "name": "Male 2024",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010261",
    "name": "Male 2024",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010806",
    "name": "SHAIK YAASEEN",
    "route": "G-6",
    "stop": "RATNAGIRI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260048",
    "name": "HAFSA AHMED",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010702",
    "name": "KUSAM ADARSH REDDY",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110030016",
    "name": "Male 2025",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012079",
    "name": "SRIRAMULA HARSHITHA",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070949",
    "name": "THOTA SAIDORARAJU",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010106",
    "name": "Male 2025",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110020072",
    "name": "Male 2023",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110011129",
    "name": "MANUKONDA PRADEEP",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130013",
    "name": "Male 2025",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010115",
    "name": "MALLADI SRIKIRAN",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010437",
    "name": "Male 2024",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012093",
    "name": "Female 2024",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011993",
    "name": "SHAIK NEELOFAR",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012016",
    "name": "NUKAVARAPU SAHITHI",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011407",
    "name": "Female 2024",
    "route": "G-18",
    "stop": "MOTHADAKA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110140014",
    "name": "BANDI UJVALA",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010057",
    "name": "GALI DEEKSHITHA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090025",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070479",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26111190005",
    "name": "VEMULAPALLI HAINDAVI",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090029",
    "name": "Male 2026",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070231",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020272",
    "name": "Female 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070214",
    "name": "VUYYURU SAI SNEHITHA",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010389",
    "name": "ABBARAJU SRI LASYA",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090196",
    "name": "Male 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110050004",
    "name": "Male 2026",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010374",
    "name": "Male 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010125",
    "name": "ANIS BAIG",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130042",
    "name": "DUMPALA MAHAA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122190009",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070648",
    "name": "Male 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070247",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090101",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122140016",
    "name": "CHINNI PUJYA VYSHNAVI",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070549",
    "name": "GADIYAM VYSHNAVI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110200007",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110050005",
    "name": "THONDAPI SATWIK",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070306",
    "name": "Male 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070423",
    "name": "SIVA NAGA MOKSHIT",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020154",
    "name": "JAVVADI KAVYANJALI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020053",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070275",
    "name": "Male 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010490",
    "name": "CHETANA SURYADEVARA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130046",
    "name": "Female 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070713",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070625",
    "name": "Male 2026",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122060014",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070019",
    "name": "NABHANYU BODAPATI",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070342",
    "name": "V RANJITH",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122050010",
    "name": "ACHANTA NAGA SAI SIRI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070595",
    "name": "Female 2026",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010213",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122160002",
    "name": "SHAIK ASIYA",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070393",
    "name": "CHILUKURI BRAHMANI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26211360013",
    "name": "Male 2026",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26222250002",
    "name": "Female 2026",
    "route": "G-6",
    "stop": "PALAKALURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070657",
    "name": "KARAMCHETI NEERAJA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070891",
    "name": "Female 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020379",
    "name": "Female 2026",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010006",
    "name": "PASUPULETI TEJASWINI",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070186",
    "name": "SARIPUDI GAYATHRI",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020145",
    "name": "Male 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010365",
    "name": "VUSA JAYA NAGA SAI",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010028",
    "name": "GOGINENI MADHURIMA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070737",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080085",
    "name": "Male 2026",
    "route": "G-2",
    "stop": "RAJENDRA NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110200004",
    "name": "VUSA MADHUBALA",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070708",
    "name": "Female 2026",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110040015",
    "name": "UPPE NANDINI PRABHA",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010002",
    "name": "Female 2026",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130005",
    "name": "KOLLI PURVIKA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020129",
    "name": "Male 2026",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090143",
    "name": "BACHINA MEGHANA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080008",
    "name": "DUNNA NIVEDITHA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070253",
    "name": "ARTHIMALLA ROHITHA",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122140007",
    "name": "Female 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070010",
    "name": "Male 2026",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110200016",
    "name": "Female 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110060020",
    "name": "Male 2026",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080045",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070793",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130024",
    "name": "APPISETTY DEVANSIKHA",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100019",
    "name": "Male 2026",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010193",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211140003",
    "name": "KOUSHIKI DATTA",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110210017",
    "name": "DAMINENI LASYA SREE",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070513",
    "name": "SIVA RAMA KRISHNA",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020097",
    "name": "BODI JASWANTH SAI",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070726",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070548",
    "name": "VENKATA NAGA SAI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010295",
    "name": "KOTTAPALLI JAHNAVI",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070736",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070644",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010004",
    "name": "Female 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010330",
    "name": "MEKAPATI ABHINAY",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020244",
    "name": "ALLU RAKESH REDDY",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020114",
    "name": "JYOTHULA ABHINAV",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090026",
    "name": "Male 2026",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020212",
    "name": "Male 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26211360014",
    "name": "KUCHINAPUDI JOSHIKA",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080060",
    "name": "Female 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070149",
    "name": "SARNALA SAI LIKHITH",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070717",
    "name": "VELPURI YASHWITA",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010031",
    "name": "MOKSHITA BHANDARI",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010023",
    "name": "ATHARAV BABAR",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090145",
    "name": "Male 2026",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010021",
    "name": "BHAKTI BHANDARI",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070492",
    "name": "Male 2026",
    "route": "G-18",
    "stop": "AMARAVATHI BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070491",
    "name": "KARANKI CHARAN TEJA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020064",
    "name": "PENDYALA KARTHIKEYA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110180029",
    "name": "DAMA HIMA VARSHINI",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130061",
    "name": "VADAPALLI REHAN SHA",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360010",
    "name": "Female 2026",
    "route": "G-15",
    "stop": "VIJETHA(RAJENDRA NAGER)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030006",
    "name": "Male 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070728",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26111190007",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070448",
    "name": "Male 2026",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030031",
    "name": "BODDU KRISHNA",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122230024",
    "name": "Male 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020051",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090141",
    "name": "PILLELA LOKESH",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070684",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010027",
    "name": "Female 2026",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010327",
    "name": "KOLIPAKULA NAVYASRI",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010205",
    "name": "Male 2026",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070875",
    "name": "Male 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130048",
    "name": "GUDI TANVI SAI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070418",
    "name": "Female 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070840",
    "name": "Male 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090116",
    "name": "Female 2026",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070052",
    "name": "Male 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010003",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010088",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070593",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010105",
    "name": "Female 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070033",
    "name": "SUNKARA SANJANA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020016",
    "name": "CHAGANTI SAHITE",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070297",
    "name": "Male 2026",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010412",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070617",
    "name": "Male 2026",
    "route": "G-17",
    "stop": "M G College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010077",
    "name": "SHAIK FAIZA YAMEEN",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130055",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020099",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090192",
    "name": "AASIM SHAIK",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020115",
    "name": "MEKALA YASASWINI",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111190011",
    "name": "Female 2026",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110050011",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070579",
    "name": "MANNAVA SRIVALLI",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070552",
    "name": "Female 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010030",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020189",
    "name": "Male 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010095",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122140001",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020076",
    "name": "VENKATA SHANMUKHA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070832",
    "name": "VANGA DINESH REDDY",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070629",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070805",
    "name": "BETHINEEDI RAGHURAM",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130003",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090058",
    "name": "BOGA SAI DEEPAK",
    "route": "G-15",
    "stop": "BRINDAVAN GARDENS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070207",
    "name": "Female 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070599",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26211380002",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070443",
    "name": "YERUVA JYOSHIKA",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070245",
    "name": "Male 2026",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070645",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070499",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020342",
    "name": "TAVVA YASWANTH",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111190004",
    "name": "TUMMALA NIVRITHI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010146",
    "name": "Female 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010429",
    "name": "Male 2024",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070285",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070666",
    "name": "PENNATI HARINI",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070116",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100012",
    "name": "VASA PRIYADARSHINI",
    "route": "G-15",
    "stop": "VIJETHA(RAJENDRA NAGER)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080032",
    "name": "Female 2026",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111200005",
    "name": "Female 2026",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020211",
    "name": "NEELAM BINDU",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26335230003",
    "name": "DUMPALA GLORY ANGEL",
    "route": "G-24",
    "stop": "INNER RING ROAD (Chillis)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110210022",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070452",
    "name": "Female 2026",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010094",
    "name": "KANTHETI PUJITHA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311020011",
    "name": "ANUMULA SRUTHI",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010016",
    "name": "DASARI VIKAS SRI",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090010",
    "name": "CHITTELA TULASIDAR",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070691",
    "name": "Female 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070547",
    "name": "VENKATA SATYA NAGA",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010143",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010198",
    "name": "METTU MANVITHA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070289",
    "name": "Female 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071086",
    "name": "KOTA JASWANTH REDDY",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070300",
    "name": "CHOKKAM TEJITH",
    "route": "G-6",
    "stop": "COLONEY(CURRENT OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070429",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100056",
    "name": "NEELAPU DEEPIKA SAI",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010016",
    "name": "Female 2025",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010013",
    "name": "ABHINAYA KOTI",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070677",
    "name": "KALLURI BHANU",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010036",
    "name": "VALLAMSETTI JANANI",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130045",
    "name": "MADDI USHA RANI",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010314",
    "name": "SAI PAVAN SUBHASH",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070855",
    "name": "Female 2026",
    "route": "G-8",
    "stop": "LEMALLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140006",
    "name": "Male 2026",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090115",
    "name": "Male 2026",
    "route": "G-2",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110040051",
    "name": "JANAPARAPU RAVI TEJA",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070436",
    "name": "Male 2026",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020255",
    "name": "Male 2026",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020324",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "LAMM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110100014",
    "name": "SHAIK HAFSA KOUSER",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020202",
    "name": "CHILLA ADARSH",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010148",
    "name": "Female 2026",
    "route": "G-12",
    "stop": "SWAMY THEATRE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070741",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010373",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070654",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010124",
    "name": "Female 2026",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020435",
    "name": "RAYAPATI NISHITHA",
    "route": "G-1",
    "stop": "MOURAYA CONVENTION",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020334",
    "name": "MANDAPAKALA JAHNAVI",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020224",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130075",
    "name": "Female 2026",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010526",
    "name": "NUKALA DEEKSHITHA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070755",
    "name": "Male 2026",
    "route": "G-7",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010153",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020361",
    "name": "SHAIK ASHFAQ ALI",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130084",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070318",
    "name": "Female 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080036",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010142",
    "name": "ALLA VARNIKA REDDY",
    "route": "G-14",
    "stop": "BSNL Office (KORITEPADU)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070615",
    "name": "CHALAVADHI HARSHITH",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100040",
    "name": "RACHAKONDA ABHIRAM",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135010030",
    "name": "MOKAMATAM BINDUSRI",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020147",
    "name": "Male 2026",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020257",
    "name": "WOOTLA KOVIDH",
    "route": "G-10",
    "stop": "KFC LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070111",
    "name": "Female 2026",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070716",
    "name": "ATHIPATLA JAIDEEP",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070390",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010285",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070238",
    "name": "SHAIK SHAHUL HAMEED",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010154",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070566",
    "name": "Male 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110210004",
    "name": "KATLAMUDI RAJESH",
    "route": "G-18",
    "stop": "TADIKONDA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010135",
    "name": "Female 2024",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080083",
    "name": "MUPPALLA SAHITHYA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070588",
    "name": "PATHAN REHAAN KHAN",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070615",
    "name": "KORRAPATI BHARATH",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010579",
    "name": "CHENNUPATI VIVEK",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070945",
    "name": "Male 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070167",
    "name": "GORANTLA LOKESH",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011874",
    "name": "Female 2024",
    "route": "G-18",
    "stop": "YANDRAI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200033",
    "name": "BHIMAVARAPU NANDINI",
    "route": "G-1",
    "stop": "Campus Point",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110140058",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090165",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100068",
    "name": "SURESH NISSI TANNIRU",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130094",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070712",
    "name": "MOGAL MUNEER SOHEL",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070546",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010582",
    "name": "TALASILA SREE HANIKA",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070646",
    "name": "Female 2026",
    "route": "G-15",
    "stop": "BRINDAVAN GARDENS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070527",
    "name": "SHANMUKHA LAKSHMI",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130039",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011429",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071032",
    "name": "Female 2026",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140039",
    "name": "VINDHYA POLISETTY",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110010985",
    "name": "SHAIK SAMEER",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010091",
    "name": "VELAGA PRAVALLIKA",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090074",
    "name": "RYAN SETH MURARI",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070282",
    "name": "Female 2026",
    "route": "G-8",
    "stop": "CHEBROLU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070490",
    "name": "JALLI ANURAG SASANK",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070833",
    "name": "YALLA DASARADHA RAM",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090253",
    "name": "GUNTI MANOJKUMAR",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010076",
    "name": "SHAIK FOUZIYA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011204",
    "name": "MARACHU JAYA SRI",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130083",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011306",
    "name": "NARADASU AKSHAYA",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011779",
    "name": "VELLANKI JYOTHI",
    "route": "G-18",
    "stop": "YANDRAI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010464",
    "name": "Male 2024",
    "route": "G-14",
    "stop": "BSNL Office (KORITEPADU)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070839",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011185",
    "name": "DEVARA SAI RAJESH",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090097",
    "name": "PARCHURI VINEELA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140033",
    "name": "KORITIPATI SRAVANTHI",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030072",
    "name": "KANAGALA THANUSRI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010590",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110030051",
    "name": "SWARNA KAILASH NADH",
    "route": "G-3",
    "stop": "NAAZ CENTRE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020155",
    "name": "MANILAKSHMI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070672",
    "name": "Female 2026",
    "route": "G-17",
    "stop": "COLLECTOR OFFICE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25122060004",
    "name": "Male 2025",
    "route": "G-17",
    "stop": "AT AGRAHARAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111200032",
    "name": "Female 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122230028",
    "name": "Female 2026",
    "route": "G-8",
    "stop": "NARAKODURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110010617",
    "name": "JETTY SANJANA",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010204",
    "name": "TIRUMANI SWATHI",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122040002",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070218",
    "name": "DUDEKULA BASHEER",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010567",
    "name": "KALISETTY MANJARI",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070914",
    "name": "CHALLA JASHMITHA",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010292",
    "name": "Male 2024",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020191",
    "name": "Female 2026",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011456",
    "name": "Male 2024",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070205",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25111200043",
    "name": "CHILAKA RATHAN RAJU",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010324",
    "name": "Female 2026",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130120",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071044",
    "name": "VARSHA SREE VIPPALA",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140050",
    "name": "ONTERU ROHITH",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122140023",
    "name": "Female 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110071031",
    "name": "CHALLA KAMAL SAI",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020467",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110100057",
    "name": "THOKALA SRILAKSHMI",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140075",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070516",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122230074",
    "name": "KARNATI PRIYANKA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010040",
    "name": "NAINA DHOOT",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030058",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110180018",
    "name": "Male 2026",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070679",
    "name": "BANDLA SUPRIYA",
    "route": "G-18",
    "stop": "YANDRAI",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100030",
    "name": "MOPARTHI RISHITHA",
    "route": "G-3",
    "stop": "S Convention",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070569",
    "name": "CHUNDU JHANAVI",
    "route": "G-18",
    "stop": "AMARAVATI TEMPLE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071023",
    "name": "YARRAPOTU SARANYA",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071068",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090093",
    "name": "ALA JYOTSNI",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010563",
    "name": "Female 2026",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020420",
    "name": "SHAIK ABDUL RAZAK",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010043",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "PALAKALURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130088",
    "name": "KOTA SANDEEP PRABHU",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090251",
    "name": "Male 2026",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100021",
    "name": "LANKE BHANU PRAKASH",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070614",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090174",
    "name": "Male 2025",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130098",
    "name": "Male 2026",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070465",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011618",
    "name": "NAGAM KEERTHANA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090243",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140046",
    "name": "YERRAMSETTY MANASVI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110140076",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020418",
    "name": "KANDULA JYOTSANA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110071075",
    "name": "Female 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071088",
    "name": "PALATI AKSHARA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010660",
    "name": "SAI KRISHNA",
    "route": "G-16",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24135220014",
    "name": "SYED VAHEED",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130121",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110050018",
    "name": "Male 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010739",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130123",
    "name": "Male 2026",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010179",
    "name": "Female 2026",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110180003",
    "name": "YASASAWITHA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360053",
    "name": "KOLLIKONDA MANASWI",
    "route": "G-14",
    "stop": "LAMM",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090239",
    "name": "Female 2026",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020449",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070970",
    "name": "CHITYALA DEEPIKA",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110200003",
    "name": "TELLA MONISHA",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010785",
    "name": "Male 2026",
    "route": "G-15",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010101",
    "name": "KONDEPU HAASINI",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070564",
    "name": "ELURI RAM CHARAN",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070856",
    "name": "ALLAPARTHI JESWITHA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020112",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090179",
    "name": "Male 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010104",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020261",
    "name": "JAMI MANASVI",
    "route": "G-12",
    "stop": "PATTABHIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090108",
    "name": "CHAVA DHARMIK",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071042",
    "name": "TAI BHAGYA SRI",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26111190028",
    "name": "SHAIK ASIF",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190014",
    "name": "KURAPATI JAHNAVI",
    "route": "G-21",
    "stop": "PALM SPRINGS",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020190",
    "name": "Male 2026",
    "route": "G-1",
    "stop": "MOURAYA CONVENTION",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110140073",
    "name": "Female 2026",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010555",
    "name": "POTLA YASWANTH SAI",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012120",
    "name": "KOTLAPATI HASINI",
    "route": "G-3",
    "stop": "NAAZ CENTRE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020298",
    "name": "SHAIK NAYEEM AHMED",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010653",
    "name": "Female 2026",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010625",
    "name": "NUNSAVATH SAHITHI",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010877",
    "name": "Male 2026",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010717",
    "name": "SHAIK SHAHANAAZ",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010650",
    "name": "KATTAMUDI JUHITA",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070747",
    "name": "Female 2026",
    "route": "G-24",
    "stop": "Road) (Velangini Nagar,",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090089",
    "name": "BATHULA RAJA",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070628",
    "name": "AVVARU MOHANTH",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010142",
    "name": "TAMMA POOJA SHREYA",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010666",
    "name": "Female 2026",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020490",
    "name": "SHAIK AALIA ANJUM",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110180043",
    "name": "SANKURI KOMALI",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010350",
    "name": "Female 2026",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111190020",
    "name": "KOMARAVOLU HASINI",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010802",
    "name": "Female 2026",
    "route": "G-18",
    "stop": "TADIKONDA X ROAD",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111170008",
    "name": "Male 2026",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25211360001",
    "name": "Female 2025",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010072",
    "name": "ADURI NAGA SATISH",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010632",
    "name": "Male 2024",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260076",
    "name": "MEKA JANARDHANI",
    "route": "G-23",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010643",
    "name": "PRATHIPATI NITHEEN",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010066",
    "name": "ANGADI RISHI HANSIKA",
    "route": "G-12",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130113",
    "name": "SHAIK ZIYA TABASUM",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020485",
    "name": "ARE PRATHIMA REDDY",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110200111",
    "name": "KALAGARA BALAJI",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090262",
    "name": "Male 2026",
    "route": "G-2",
    "stop": "NEW RTO OFFICE(JKC ROAD)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080065",
    "name": "CHUKKA VENNELA",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080070",
    "name": "SHAIK FARUKH",
    "route": "G-13",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010816",
    "name": "GUNTUPALLI YAMUNA",
    "route": "G-12",
    "stop": "STAMBALAGARUVU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010671",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010481",
    "name": "GERA JESSIKA",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100086",
    "name": "GUNDA R DINESH",
    "route": "G-6",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071107",
    "name": "GURRAM RAKESH BABU",
    "route": "G-6",
    "stop": "JKC College",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071111",
    "name": "Male 2026",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020509",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "NALLAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010669",
    "name": "Male 2026",
    "route": "G-21",
    "stop": "ITC SRINIVASA RAO THOTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011175",
    "name": "PRATEEK PULKIT",
    "route": "G-10",
    "stop": "LAKSHMIPURAM",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010879",
    "name": "Male 2026",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010706",
    "name": "DHULIPALLA KIREETI",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011673",
    "name": "MEDARAMETLA SATHVIK",
    "route": "G-7",
    "stop": "MUTHYALA REDDY NAGAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070721",
    "name": "Female 2025",
    "route": "G-11",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071108",
    "name": "Male 2026",
    "route": "G-6",
    "stop": "PALAKALURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010123",
    "name": "Female 2026",
    "route": "G-1",
    "stop": "MOURAYA CONVENTION",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080017",
    "name": "Male 2026",
    "route": "G-11",
    "stop": "GUJJANAGUNDLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010399",
    "name": "Male 2024",
    "route": "G-16",
    "stop": "KORETAPADU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011005",
    "name": "AMBATI GAYATHRI",
    "route": "G-22",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100081",
    "name": "SASANK SAI MUDDANA",
    "route": "G-9",
    "stop": "VIDYANAGAR 1st LINE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010058",
    "name": "Male 2024",
    "route": "G-3",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080035",
    "name": "SHAIK SANIYA",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070531",
    "name": "Male 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011618",
    "name": "SAKALA BHAGYASRI",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010888",
    "name": "SIRIGINEEDI ADITYA",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070600",
    "name": "GUDIVADA SAI CHARAN",
    "route": "G-5",
    "stop": "ETUKURU BYPASS",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010740",
    "name": "Male 2025",
    "route": "G-13",
    "stop": "MANIPURAM BRIDGE",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020137",
    "name": "KANDULA SRAVANTHI",
    "route": "G-1",
    "stop": "S V N Colony",
    "city": "Guntur",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010915",
    "name": "PATAN SHAMEENA KHAN",
    "route": "G-20",
    "stop": "SANGADIGUNTA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010150",
    "name": "KOTA BHAGYA SRI",
    "route": "G-2",
    "stop": "SPENCERS (GARDENS)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070368",
    "name": "Male 2026",
    "route": "G-19",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211360008",
    "name": "Female 2025",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011240",
    "name": "Male 2024",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010647",
    "name": "MAITI TITHI",
    "route": "G-21",
    "stop": "OLD BUS STAND",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010090",
    "name": "GOLLA SAMBASIVA RAO",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140081",
    "name": "Male 2026",
    "route": "G-14",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010781",
    "name": "Male 2026",
    "route": "G-5",
    "stop": "ADAPA BAZAR",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071048",
    "name": "Female 2026",
    "route": "G-16",
    "stop": "NAGARALU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070743",
    "name": "Male 2026",
    "route": "G-8",
    "stop": "PONNURU",
    "city": "Guntur",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26211400003",
    "name": "Female 2026",
    "route": "G-10",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360066",
    "name": "BADDELA HARSHIT",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122040008",
    "name": "SHAIK SHAKEEL AHMED",
    "route": "G-11",
    "stop": "MEDIKONDURU",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090266",
    "name": "ADDAGOTTAM HASITHA",
    "route": "G-15",
    "stop": "VIJETHA(RAJENDRA NAGER)",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122190023",
    "name": "SHAIK RAJIYA SULTHANA",
    "route": "G-7",
    "stop": "LODGE CENTER (BRODIPET)",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010133",
    "name": "NAVULURI DHEERAJ SAI",
    "route": "G-23",
    "stop": "GORANTLA",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010835",
    "name": "VAVILALA PAVAN TEJA",
    "route": "G-24",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122210034",
    "name": "Female 2026",
    "route": "G-4",
    "stop": "Designated Stop",
    "city": "Guntur",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110010493",
    "name": "PATHAN SHAKEEL KHAN",
    "route": "G-20",
    "stop": "ANANDHAPETA",
    "city": "Guntur",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020029",
    "name": "ANSHIKA KODUKULA",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110011097",
    "name": "RUDRARAJU RAMA RAJU",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010030",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010308",
    "name": "JYOTHI LIKHITHA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010232",
    "name": "Female 2025",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011492",
    "name": "DONEPUDI TANYA",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070557",
    "name": "KOTAPATI LEKYA",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010107",
    "name": "Female 2025",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010674",
    "name": "Female 2024",
    "route": "V-25",
    "stop": "PENUMAKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010406",
    "name": "BALLA DHEERAJ",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020297",
    "name": "KANCHARLA NIKHIL",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070618",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070500",
    "name": "Female 2025",
    "route": "V-6",
    "stop": "CHUTTUGUNTA SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010039",
    "name": "KAJA SNEHA VARSHA",
    "route": "V-3",
    "stop": "PRIYA (PORANKI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070724",
    "name": "Male 2025",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110100012",
    "name": "KOLLURU BHASITA",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070020",
    "name": "SUBRAMANYA BALA",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070325",
    "name": "SANKEPALLY MANOGNA",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070809",
    "name": "KOMATI MOHAN SAI",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020070",
    "name": "CHINNI JASWANTH",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25122170002",
    "name": "AKULA THRIVENI",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110040009",
    "name": "Female 2024",
    "route": "V-10",
    "stop": "SITARA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080033",
    "name": "Male 2025",
    "route": "V-17",
    "stop": "JAGAN HOME (TADAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011376",
    "name": "Female 2024",
    "route": "V-29",
    "stop": "MEESALA RAJARAO BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020365",
    "name": "VEERAVALLI HARSHITH",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070350",
    "name": "Male 2025",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010454",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130034",
    "name": "KANDULA SAI HARINI",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23211210009",
    "name": "ANIMISETTY MADHURI",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020160",
    "name": "VOONNA MANOJINI",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011178",
    "name": "Female 2024",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011684",
    "name": "Female 2024",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010902",
    "name": "SREEJA N",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011131",
    "name": "Male 2024",
    "route": "V-6",
    "stop": "GUNADALA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080075",
    "name": "Male 2025",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010421",
    "name": "Male 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011381",
    "name": "DONEPUDI TVISHA SRI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010334",
    "name": "Female 2024",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070626",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090020",
    "name": "Male 2025",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070269",
    "name": "GRANDHI ROSHINI",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010053",
    "name": "MANTHENA ASHMITHA",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070192",
    "name": "Male 2025",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110100010",
    "name": "GHANTA PRIYANKA",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010759",
    "name": "Male 2023",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110060035",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010112",
    "name": "Male 2024",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071032",
    "name": "Female 2025",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110030021",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "ELURU LAKULU",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010632",
    "name": "Female 2025",
    "route": "V-7",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070220",
    "name": "Male 2025",
    "route": "V-5",
    "stop": "SURAMPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010663",
    "name": "DHRUTI R TALATI",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360003",
    "name": "Female 2024",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020187",
    "name": "Female 2024",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070528",
    "name": "Male 2025",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130011",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010710",
    "name": "UDAYAGIRI YOGESHWAR",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010025",
    "name": "KAZA TANISHA",
    "route": "V-31",
    "stop": "STELLA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070670",
    "name": "KOTTA NAGA ROHINI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070036",
    "name": "MIRIYALA AASRITHA",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011702",
    "name": "Female 2024",
    "route": "V-10",
    "stop": "CHITTI NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070464",
    "name": "KONDABOLU POOJA",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010006",
    "name": "KANNEGANTI SARANYA",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010764",
    "name": "Male 2024",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070141",
    "name": "Male 2025",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070396",
    "name": "RAJULAPATI CHARAN",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070401",
    "name": "GUNUKULA RAMYA SRI",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010087",
    "name": "Female 2024",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070520",
    "name": "ROWTHU VAMSI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011424",
    "name": "KARRI SADWIKA DEVI",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071351",
    "name": "GOTETI CHHARISHMA",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24211270020",
    "name": "EJJALA LIKITHA PAVANI",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010069",
    "name": "SUNKARA JYOTHSNA",
    "route": "V-17",
    "stop": "JAGAN HOME (TADAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070407",
    "name": "ABDUL HALEEM",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020339",
    "name": "VENNU MADHUVANI",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010439",
    "name": "BAVINENI HARSHITHA",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260020",
    "name": "Male 2024",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070227",
    "name": "PRATHIPATI MAHESH",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010461",
    "name": "Male 2025",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070428",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010590",
    "name": "Male 2025",
    "route": "V-6",
    "stop": "GUNADALA BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020026",
    "name": "TIRUPATI PRATEEKA",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25122140011",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020076",
    "name": "Female 2025",
    "route": "V-21",
    "stop": "MANIPAL HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011045",
    "name": "GOPALAM SANJANA",
    "route": "V-20",
    "stop": "PRASADAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011244",
    "name": "Female 2024",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010336",
    "name": "KAPA HARVIN",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010523",
    "name": "PACHA SHRITHA",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011664",
    "name": "MAKINENI SIVA CHARAN",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010767",
    "name": "Male 2025",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070045",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020390",
    "name": "NANDAM SADHANA",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020428",
    "name": "Female 2025",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010094",
    "name": "VANGARA VEDAKSHARI",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070950",
    "name": "Female 2025",
    "route": "V-21",
    "stop": "VARADHI (DOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011763",
    "name": "KATEVARAPU NAVADEEP",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010405",
    "name": "GOTTIPATI SANJANA",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011514",
    "name": "Female 2024",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080016",
    "name": "Female 2025",
    "route": "V-7",
    "stop": "B Colony(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010199",
    "name": "MUVVA BHAVANA",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110040011",
    "name": "VENKATA SHANMUKHA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010157",
    "name": "GORANTLA AUNSHIKA",
    "route": "V-33",
    "stop": "HAPPY RESORTS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010607",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "NEW GOVT HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020362",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071135",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090089",
    "name": "MADDALI VENU TEJA",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090079",
    "name": "Male 2025",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020164",
    "name": "NANEPALLI VARSHITH",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24211360004",
    "name": "KRITI BHATTAD",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070211",
    "name": "NIKHILESWA",
    "route": "V-15",
    "stop": "VARUN MOTORS (M G ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012150",
    "name": "OGIRALA HARSHITHA",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020174",
    "name": "Female 2025",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25211360016",
    "name": "Female 2025",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070794",
    "name": "GARIMELLA JAHNAVI",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010157",
    "name": "Female 2025",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011092",
    "name": "ALLA KAVERI REDDY",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090039",
    "name": "MAJETY DEEPSHITHA",
    "route": "V-2",
    "stop": "KOTHAVANTHENA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010579",
    "name": "MD TASLEEMUDDIN",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010407",
    "name": "Male 2024",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011160",
    "name": "MAJETI MOUNIKA",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200002",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010033",
    "name": "KODALI PRAGNA",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311020003",
    "name": "NANDINI",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012000",
    "name": "Male 2024",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010313",
    "name": "GODITHI RAM TEJA",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011013",
    "name": "L JAHNAVI KARANAM",
    "route": "V-10",
    "stop": "KABELA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070006",
    "name": "Female 2025",
    "route": "V-21",
    "stop": "KOLANUKONDA HIGH WAY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010050",
    "name": "KOLLA SUHAAS",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010455",
    "name": "Female 2024",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010002",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011008",
    "name": "GANDU SNEHITHA",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010218",
    "name": "Male 2024",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080021",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211270019",
    "name": "MYNENI SRIVALLI",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020048",
    "name": "Male 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311020012",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020330",
    "name": "Female 2025",
    "route": "V-27",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010123",
    "name": "KONDEPATI HARINI",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020241",
    "name": "BODDU SIRI",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010393",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070235",
    "name": "KAMISETTY SHREYA",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130022",
    "name": "PRATTIPATI SAI NANDAN",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010114",
    "name": "KAKI SAMEERA",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070810",
    "name": "Female 2025",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110030035",
    "name": "KOKKERA RISHITA SAI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010680",
    "name": "Male 2024",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020058",
    "name": "Female 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011351",
    "name": "SHAIK CHANDINI",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080022",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24122230014",
    "name": "Female 2024",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011513",
    "name": "Female 2024",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070001",
    "name": "OGGU JASHWANTH",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311020002",
    "name": "RAMYA SRI APPANA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010515",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010148",
    "name": "SHAIK ZOHORA JABEEN",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25211360033",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010753",
    "name": "MADDUKURI JAI RAM",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070433",
    "name": "Female 2025",
    "route": "V-7",
    "stop": "KILLA ROAD(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110100021",
    "name": "NALABOTHU PRANAV",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011254",
    "name": "Female 2024",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010550",
    "name": "Female 2024",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010121",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070823",
    "name": "DASARATH MALI",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211350003",
    "name": "NAMINENI HOMINI",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010652",
    "name": "IPPILI PRANAY TEJ",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012065",
    "name": "Female 2024",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070589",
    "name": "Female 2025",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020189",
    "name": "KOVELAMUDI JAYANTH",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24122230009",
    "name": "PERUMALLA ABHINAY",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010607",
    "name": "Male 2024",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070080",
    "name": "Female 2025",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010579",
    "name": "Male 2025",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070242",
    "name": "CHENCHU SAI JAHNAVI",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010022",
    "name": "VEERAPANENI JOSHUA",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010008",
    "name": "YADLA SETHIN",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010103",
    "name": "Male 2024",
    "route": "V-3",
    "stop": "PRIYA (PORANKI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020028",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "PRASADAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011011",
    "name": "Male 2024",
    "route": "V-26",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010078",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011895",
    "name": "SAJAL POREY",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020244",
    "name": "JAMI SRIVARSHA",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070761",
    "name": "AMIRINENI HASINI",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211390004",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011020",
    "name": "Male 2024",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010372",
    "name": "MOHAMMAD SHOAIB",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020056",
    "name": "LIKITHA RAMANADHAM",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070252",
    "name": "VEPURI AASRITHA",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010465",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "GYMKHANA GROUNDS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110060004",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020120",
    "name": "Male 2025",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070371",
    "name": "MURAKONDA PAVANI",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010343",
    "name": "MURAKONDA KALYANI",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010005",
    "name": "MENDU ADARSH",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110011063",
    "name": "VANKA HASINI",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080034",
    "name": "SAHINI ABHIRAM",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090006",
    "name": "GUNTUPALLI BHARGAV",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090110",
    "name": "MATTA KUSHWANTH SAI",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020410",
    "name": "Male 2025",
    "route": "V-15",
    "stop": "DIMPLE BAR (LABBIPET)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110010702",
    "name": "Male 2023",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070888",
    "name": "Male 2025",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020249",
    "name": "Male 2025",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020111",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25211360007",
    "name": "KUSHMITHA SIVAGNA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011057",
    "name": "DONEPUDI JHERI SREE",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010718",
    "name": "YERRAGUNTA RANA",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010445",
    "name": "DONEPUDI HARSHITA",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070217",
    "name": "Male 2025",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020084",
    "name": "Female 2025",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110040007",
    "name": "PADAKANDLA GANESH",
    "route": "V-6",
    "stop": "CHUTTUGUNTA SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020263",
    "name": "YEDDU RUKSHMITH",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071371",
    "name": "MOKKAPATI ROHIT RAM",
    "route": "V-4",
    "stop": "AVUTUPALLI( GANNAVARAM)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010049",
    "name": "Male 2024",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130031",
    "name": "JASTHI HIMESH KOTI",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070349",
    "name": "Female 2025",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070088",
    "name": "PODUGU PRANAYA SRI",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010564",
    "name": "Male 2024",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071193",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070096",
    "name": "PEDDISETTY NEHA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010446",
    "name": "Male 2025",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020110",
    "name": "Male 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010287",
    "name": "Female 2024",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010657",
    "name": "Female 2024",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070927",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070665",
    "name": "Male 2025",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010088",
    "name": "KARNATI VYSHNAVI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070295",
    "name": "SHAIK FATHIMUNNISA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010958",
    "name": "Female 2024",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010072",
    "name": "KADIYALA SREYA SREE",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24122230028",
    "name": "Female 2024",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011677",
    "name": "Female 2024",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011366",
    "name": "MANDALA SUMANVITHA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020089",
    "name": "YALAMANCHILI KEERTHI",
    "route": "V-6",
    "stop": "GUNADALA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011214",
    "name": "PRAVA LALITH SURYA",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011028",
    "name": "APPIDI POOJITHA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010343",
    "name": "Male 2025",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080017",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110011011",
    "name": "UPPU LAKSHMI SUHANI",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070079",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25111200018",
    "name": "BANOTH VYSHALI",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070169",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011200",
    "name": "NADELLA THANVI",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010024",
    "name": "Male 2024",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011346",
    "name": "BOMMU JAYATHI",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010253",
    "name": "Male 2023",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012033",
    "name": "SHAIK IMRAN SIDDIQ",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010037",
    "name": "NUKALA MEENAKSHI",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070344",
    "name": "K LAKSHMI PRANATHI",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211360025",
    "name": "Female 2025",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011470",
    "name": "Female 2024",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010161",
    "name": "MEDARA YUGANDHAR",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010069",
    "name": "SHAIK RAAFIYA IFATH",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010366",
    "name": "KURETI SAI MEGHANA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070844",
    "name": "PIRINTI GANESH",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010034",
    "name": "Female 2024",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25122190005",
    "name": "Female 2025",
    "route": "V-25",
    "stop": "MANDHADAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010334",
    "name": "PULAPA CHARAN TEJA",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020063",
    "name": "Female 2025",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070014",
    "name": "VANKADARU AADITYA",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010012",
    "name": "PALLI RAM KARTHIK",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010088",
    "name": "Female 2024",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010129",
    "name": "Female 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070290",
    "name": "CHENNOJU GAYATHRI",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020068",
    "name": "CHANDRA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010285",
    "name": "Male 2024",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011784",
    "name": "Female 2024",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360022",
    "name": "Female 2025",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010915",
    "name": "DUBBAKU HARSHITHA",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080079",
    "name": "UDIMUDI HANISHKA",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020075",
    "name": "TUREEYA KONDA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110011049",
    "name": "YERRA HANSIKA",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070882",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010853",
    "name": "Female 2024",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200025",
    "name": "PARASA MOHAN SRI SAI",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010961",
    "name": "Male 2024",
    "route": "V-31",
    "stop": "STELLA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010170",
    "name": "Male 2024",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020179",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070049",
    "name": "Male 2025",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011382",
    "name": "SHAFIYA KHATOON",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070729",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130069",
    "name": "Female 2025",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010246",
    "name": "Male 2024",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070694",
    "name": "PHATTAN SOHAIL KHAN",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110030037",
    "name": "GALLA JOSHITHA",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020163",
    "name": "DEVAHARSHA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010669",
    "name": "Male 2024",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071279",
    "name": "POLAVARAPU HARINI",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090084",
    "name": "JAKKULA SATHVIKA",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010046",
    "name": "MANDAVA MAHENDRA",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110110005",
    "name": "SHANMUKH RAJ",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110040002",
    "name": "Male 2024",
    "route": "V-8",
    "stop": "HIGH SCHOOL GOLLAPUDI",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110130079",
    "name": "Male 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260025",
    "name": "ALA SANDEEP",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010889",
    "name": "BATHINA RAJESWARI",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111190001",
    "name": "Female 2025",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070479",
    "name": "KORA NIKHIL",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071340",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110030004",
    "name": "Male 2025",
    "route": "V-33",
    "stop": "HAPPY RESORTS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010860",
    "name": "Female 2025",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070496",
    "name": "Male 2025",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24135060001",
    "name": "Female 2024",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070570",
    "name": "PALAKAYALA NAVYA SRI",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24135050005",
    "name": "Female 2024",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010305",
    "name": "PATIBALLA SADHANA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011313",
    "name": "VALLAMKONDA TANVI",
    "route": "V-29",
    "stop": "GYMKHANA GROUNDS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071105",
    "name": "Male 2025",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071114",
    "name": "JANGA JAHNAVI",
    "route": "V-33",
    "stop": "JUST BAKE(MANGALAGIRI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311020002",
    "name": "KONDA JAHNAVI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070451",
    "name": "GOLLAPALLI GANESH",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25122040004",
    "name": "ALAJINGI SHIVANI",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010143",
    "name": "Male 2025",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020319",
    "name": "AKULA MOUNIKA PRIYA",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071115",
    "name": "PALLA VIVEK",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010234",
    "name": "AKKISETTI VARSHINI",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070302",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP22135220014",
    "name": "Female 2022",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110010090",
    "name": "Male 2023",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24122230025",
    "name": "NARASA REVANTH",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020227",
    "name": "Female 2025",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011096",
    "name": "VEMULAPALLI HIMASRI",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200020",
    "name": "Female 2025",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070522",
    "name": "NARLA LIKHITA",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011406",
    "name": "Female 2024",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012078",
    "name": "Male 2024",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070575",
    "name": "Female 2025",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071215",
    "name": "KANDUKURI UJWALA",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23135020003",
    "name": "Male 2023",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25135010011",
    "name": "MUDE SASIKANTH",
    "route": "V-26",
    "stop": "GANGURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010031",
    "name": "Female 2025",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135020014",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25135030011",
    "name": "P CHAITANYA",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25135010036",
    "name": "TUMMALA MOUNIKA",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25135010046",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070208",
    "name": "LANKA UMA SAHITHI",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25335230014",
    "name": "Female 2025",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25335230018",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25335230024",
    "name": "MOHAMMAD YOUNUS",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010075",
    "name": "GOGINENI BHUVAN",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010100",
    "name": "MADDALA SATAKSHI",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011565",
    "name": "GANTA VANI KALYANI",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010084",
    "name": "Male 2024",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070659",
    "name": "Male 2025",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070154",
    "name": "Male 2025",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070599",
    "name": "THULLIMELLI DHEERAJ",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011642",
    "name": "Female 2024",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020009",
    "name": "Female 2024",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110130009",
    "name": "IPPILI TEJASWINI",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070793",
    "name": "CHAKKA AISHWARYA",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070359",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071060",
    "name": "KISTAM SAMHITHA",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010162",
    "name": "MUKESH SAI VAJJA",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130091",
    "name": "Male 2025",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010475",
    "name": "Male 2024",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011359",
    "name": "Female 2024",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071419",
    "name": "ANNE SUSHMA SREE",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010787",
    "name": "Female 2024",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070645",
    "name": "Male 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070657",
    "name": "JESWITHA SAI MADHURI",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010542",
    "name": "Male 2023",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071222",
    "name": "Female 2025",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020114",
    "name": "Male 2025",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090007",
    "name": "NITTA RAVI SASANK",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010399",
    "name": "LIKHITH RAM YEPURI",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080097",
    "name": "Male 2025",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010777",
    "name": "KOPPISETTY SIRI",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010088",
    "name": "ERLA POOJITHA PRIYA",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110011607",
    "name": "KUNAM DAY HARIKA",
    "route": "V-25",
    "stop": "PENUMAKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070920",
    "name": "BOYAPATI PARDHU",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020138",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311020004",
    "name": "AVANIGADDA NAVA TEJH",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010511",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090197",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071201",
    "name": "KELLA PRANEETH",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020371",
    "name": "Male 2025",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020066",
    "name": "CHINMAI TATHINENI",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110080028",
    "name": "JULURU KUSAL",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010897",
    "name": "Male 2024",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122190029",
    "name": "Female 2025",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070261",
    "name": "KOVI MYTHRI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010050",
    "name": "Male 2025",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020268",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110030014",
    "name": "D REVAN KARTHEEK",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010594",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122230015",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080066",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "AVUTUPALLI( GANNAVARAM)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070526",
    "name": "SIVARATHRI TEJASWI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020067",
    "name": "Male 2024",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010554",
    "name": "Female 2025",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070241",
    "name": "PITTU SAI KRISHNA TEJA",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070908",
    "name": "N DEEKSHA BAJAJ",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011043",
    "name": "Male 2023",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020374",
    "name": "Female 2025",
    "route": "V-7",
    "stop": "AP HML Road",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110050014",
    "name": "Male 2024",
    "route": "V-22",
    "stop": "KETHANAKONDA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25122180009",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020103",
    "name": "Male 2024",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010936",
    "name": "KALEPU SRI MUKESH",
    "route": "V-2",
    "stop": "KOTHAVANTHENA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010043",
    "name": "KILARU KHYATI MITHRA",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010546",
    "name": "Male 2024",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110050004",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070989",
    "name": "SHAIK VAHEEDA",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071230",
    "name": "GERA TANUSRI",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010781",
    "name": "Male 2023",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010825",
    "name": "Female 2024",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010542",
    "name": "LAKSHMINARASIMHA",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010193",
    "name": "MORLA SADHVIKA",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011793",
    "name": "Male 2024",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010248",
    "name": "VEEKSHANA GUMMADI",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070153",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "JAGAN HOME (TADAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011229",
    "name": "Female 2024",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020026",
    "name": "MALLAMPATI GEETHIKA",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110010993",
    "name": "Female 2023",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011048",
    "name": "Male 2024",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011054",
    "name": "Male 2024",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360024",
    "name": "YERNENI PUJITHA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010056",
    "name": "KOLAVENNU TUSHAR",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020093",
    "name": "PRITAM KUMAR",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010274",
    "name": "JERRI RUPA SRI",
    "route": "V-32",
    "stop": "NRI HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020125",
    "name": "CHENNU SRI GANESH",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070059",
    "name": "MADALA RISHITH SAI",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020239",
    "name": "Male 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110012086",
    "name": "KOMATI GNANA SAI",
    "route": "V-8",
    "stop": "HIGH SCHOOL GOLLAPUDI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071409",
    "name": "Female 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010561",
    "name": "Male 2025",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070818",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020385",
    "name": "CHIMALA KALYANI",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071370",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24211360037",
    "name": "ADI SARITHA SRINIVAS",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070083",
    "name": "Female 2025",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130057",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010023",
    "name": "ASMIT PATTNAIK",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012084",
    "name": "Male 2024",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130102",
    "name": "CHIMATA KIRAN TEJA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260065",
    "name": "VEPURI SHEBA RANI",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25211350009",
    "name": "RAJANI AUMIKA AJAY",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011070",
    "name": "PONDRAJ SRI SINDHU",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010202",
    "name": "Male 2025",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010538",
    "name": "Female 2024",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011476",
    "name": "JAGAN SAI SOBHAN",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130063",
    "name": "Male 2025",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010027",
    "name": "Female 2025",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011090",
    "name": "Female 2024",
    "route": "V-22",
    "stop": "KETHANAKONDA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020172",
    "name": "NIMMAGADDA VARNIKA",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071297",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110020073",
    "name": "Female 2023",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110012077",
    "name": "JUPUDI PRIYANKA",
    "route": "V-10",
    "stop": "SITARA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090051",
    "name": "VUYYURU PRAVEEN SAI",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010453",
    "name": "Female 2025",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011983",
    "name": "Female 2024",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011830",
    "name": "Female 2024",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010098",
    "name": "Male 2024",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070053",
    "name": "Male 2025",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020188",
    "name": "Male 2025",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010028",
    "name": "Male 2024",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122170003",
    "name": "Female 2025",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070167",
    "name": "THAMMU YASHWANTH",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011201",
    "name": "Male 2024",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020023",
    "name": "Male 2024",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110030011",
    "name": "YADDANAPUDI PRANAV",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071081",
    "name": "MUPPALLA MOKSHASRI",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020002",
    "name": "KONDIPUDI YOGESH",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010028",
    "name": "MYNENI VARSHITANJALI",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070550",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011198",
    "name": "UMMADI RAKESH",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011479",
    "name": "Female 2024",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070436",
    "name": "Male 2025",
    "route": "V-4",
    "stop": "AVUTUPALLI( GANNAVARAM)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010241",
    "name": "Male 2025",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130006",
    "name": "TANMAYE JAYAVARAPU",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090026",
    "name": "SUDABATHULA NIKITHA",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020363",
    "name": "Female 2025",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25122230005",
    "name": "KATTA NIKHIL",
    "route": "V-32",
    "stop": "NRI HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020053",
    "name": "CHANDRA BHAVANA",
    "route": "V-31",
    "stop": "STELLA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010720",
    "name": "MYLA JONAH AMRUTHA",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010646",
    "name": "Male 2025",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070756",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130120",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110040004",
    "name": "MANDAVA JINENDRA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070563",
    "name": "SIRIPURAPU VIJAYA",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090067",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010571",
    "name": "KATTA KAMALI",
    "route": "V-10",
    "stop": "KABELA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070859",
    "name": "KORA MANASVI",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070181",
    "name": "KARTHIKEYA VENKATA",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070074",
    "name": "Female 2025",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070307",
    "name": "JAVVAJI KUMAR KAILASH",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070473",
    "name": "VEJENDLA JAHNAVI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010851",
    "name": "Female 2025",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070572",
    "name": "Female 2025",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010167",
    "name": "Male 2024",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010525",
    "name": "Male 2024",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360021",
    "name": "Female 2024",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020309",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110010132",
    "name": "Male 2023",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090029",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020417",
    "name": "SOLE BALA ABHINAV",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070198",
    "name": "Female 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110130150",
    "name": "Female 2025",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011017",
    "name": "Male 2024",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010360",
    "name": "GADDE SAI NISCHAL",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111160003",
    "name": "RUSHITA JALLA",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080009",
    "name": "Female 2025",
    "route": "V-3",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020105",
    "name": "Male 2025",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070691",
    "name": "Female 2025",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011404",
    "name": "SHAIK AAFREEN",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010528",
    "name": "ARTHIMALLA RAJA SREE",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130067",
    "name": "Male 2025",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP22110010890",
    "name": "NALIGALA KEREN MARY",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070711",
    "name": "Male 2025",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071007",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011691",
    "name": "DAVU JISHNAVI",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010367",
    "name": "Female 2024",
    "route": "V-7",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020052",
    "name": "Male 2024",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020233",
    "name": "Male 2025",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110080087",
    "name": "MUPPA KRISHNA VAMSI",
    "route": "V-22",
    "stop": "KETHANAKONDA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110011042",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010705",
    "name": "Male 2024",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090019",
    "name": "Male 2025",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020115",
    "name": "KASARANENI TEJASWINI",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010392",
    "name": "NALLURI PRANATHI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010005",
    "name": "KOTI GEERISH KARTHIK",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020152",
    "name": "TARUNI MEDA",
    "route": "V-7",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011293",
    "name": "BATCHU SAI MANISH",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24211360036",
    "name": "SINGAMSETTY SREEJA",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020336",
    "name": "MANEM HEMANTH",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110011376",
    "name": "Female 2023",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130144",
    "name": "MADASU DIVIT KUMAR",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010922",
    "name": "Male 2024",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070534",
    "name": "MANDAVA LIKHITHA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110140024",
    "name": "Male 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP23110040012",
    "name": "Female 2023",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010061",
    "name": "MEDASANI PUJITHA",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011472",
    "name": "Male 2024",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070138",
    "name": "RAVULAPATI BHAGYA SRI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010481",
    "name": "GOTTIPATI NISHANTH",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090113",
    "name": "Female 2025",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070176",
    "name": "MADINENI NIKHIL",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020289",
    "name": "Female 2025",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070837",
    "name": "VENKATA VEERENDRA",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070568",
    "name": "EMANI PREETHI SAI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020092",
    "name": "Male 2024",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011788",
    "name": "Male 2024",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020074",
    "name": "Female 2024",
    "route": "V-15",
    "stop": "VARUN MOTORS (M G ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090154",
    "name": "BHASKARUNI HANSIKA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130103",
    "name": "DOGIPARTHI SASHANK",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070808",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070760",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010555",
    "name": "BACHINA DHANYA SAI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070664",
    "name": "POTHINA JASWANTH",
    "route": "V-10",
    "stop": "CHITTINAGAR Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23311130009",
    "name": "JAKKA SRI RAJESWARI",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110090149",
    "name": "Male 2025",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070271",
    "name": "YERNENI ROHAN",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070486",
    "name": "GUDE LOHITHA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090065",
    "name": "MEDA CHANDANA PRIYA",
    "route": "V-7",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070469",
    "name": "AKULA SHARAN TEJA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26135010019",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135010021",
    "name": "PERAVALI KEERTHANA",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020394",
    "name": "ZUBAIR AHMED SHERIFF",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090058",
    "name": "KOLLI KARTHIKEYA",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020219",
    "name": "Female 2025",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020044",
    "name": "Male 2025",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010593",
    "name": "DANABOYINA ABHIRAM",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260053",
    "name": "Female 2024",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011446",
    "name": "DEVINENI VENU GOPAL",
    "route": "V-7",
    "stop": "AP HML Road",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011033",
    "name": "PUJA HANSIKA SADHU",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010823",
    "name": "KAMBHAMMETTU SRIJA",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012053",
    "name": "CHIMATA NITHEESH",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010492",
    "name": "Male 2024",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011274",
    "name": "Female 2024",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071108",
    "name": "PRAVEEN KOUSHIK",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24111260016",
    "name": "BADUGU DOLY HELAN",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011208",
    "name": "KOLLATI RAAGA PRIYA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070461",
    "name": "SYED REHAN SAQIB",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070180",
    "name": "Male 2025",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070783",
    "name": "Female 2025",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211390010",
    "name": "Female 2025",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010905",
    "name": "MUSINI MOHAN SATVIK",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130002",
    "name": "PADAVALA KARTHIK",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130001",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071210",
    "name": "SAREDE MADHUMITA",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010463",
    "name": "PRATHI SRI SAI",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011189",
    "name": "KOVELAMUDI GEETESH",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010189",
    "name": "JAVANGULA SAI SRAVANI",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020199",
    "name": "BADISA SAI SANJANA",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110012087",
    "name": "Male 2024",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070360",
    "name": "Female 2025",
    "route": "V-22",
    "stop": "PARITALA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071375",
    "name": "DUGGI ABHISHEK",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010861",
    "name": "YESUMALA HIMA BINDU",
    "route": "V-21",
    "stop": "VARADHI (DOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010964",
    "name": "CHALASANI VEDASWI",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011700",
    "name": "BONTHA AJAY",
    "route": "V-25",
    "stop": "TULLURU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090140",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070788",
    "name": "KOLLA AKHIL KUMAR",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011281",
    "name": "RAGHAVA LALITH",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011435",
    "name": "Female 2024",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010124",
    "name": "Female 2025",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070543",
    "name": "Male 2025",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010121",
    "name": "UKKADALA NIKHIL",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012063",
    "name": "SAI SARANYA MATCHA",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020317",
    "name": "Female 2025",
    "route": "V-7",
    "stop": "KAJI PETA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010845",
    "name": "KUPPILI RAM GANESH",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070719",
    "name": "PARCHURI PRANAVI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070123",
    "name": "DAMERA TEJ SRIKAR",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25122050025",
    "name": "GUJJULA BHAVITHA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071264",
    "name": "KASIREDDY YAGNASRI",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010617",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090144",
    "name": "Male 2025",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090083",
    "name": "Male 2025",
    "route": "V-25",
    "stop": "VUNDAVALLI (VILLAGE)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110011053",
    "name": "GOLLA VIVEK",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070299",
    "name": "KADIYALA NIDHIN",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011337",
    "name": "Female 2023",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010062",
    "name": "MANDALAPU LAHARI",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010729",
    "name": "CHANDIKA ANSHITHA",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311020022",
    "name": "GEETIKA ACHHPELIYA",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020006",
    "name": "Female 2024",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090199",
    "name": "DASYAM DHANYATHA",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010872",
    "name": "HRISHIKESH MALPANI",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110020078",
    "name": "SEELUM BLESSY",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070488",
    "name": "RAYA AKSHAYA",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010820",
    "name": "KOLLI KAMANEEYA",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071376",
    "name": "SIDDU TEJESWINI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010374",
    "name": "SYED SHAZIA",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020059",
    "name": "SEERAM LOHITH",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070740",
    "name": "Male 2025",
    "route": "V-16",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011195",
    "name": "Male 2024",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010039",
    "name": "MANDAVA MOHITH RAM",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110020333",
    "name": "CHALASANI GANESH",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010818",
    "name": "KAMINENI SRIVALLI",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010792",
    "name": "Female 2024",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360012",
    "name": "A SHAHIN RAMZIYA",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110130151",
    "name": "JASTI HASIT SRIRAM",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090093",
    "name": "GAVARA RISHITHA",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070493",
    "name": "GAVARA AJAY",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010197",
    "name": "JUPUDI MRIDINI",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012151",
    "name": "AKUTHOTA MANIKANTA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070527",
    "name": "MAREEDU LIKHITHA",
    "route": "V-3",
    "stop": "PRIYA (PORANKI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010838",
    "name": "KILARI BHAVANA",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010256",
    "name": "Female 2025",
    "route": "V-17",
    "stop": "JAGAN HOME (TADAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010522",
    "name": "GURAZADA ABHIRAM",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010591",
    "name": "Male 2024",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071028",
    "name": "Male 2025",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071259",
    "name": "MUNI CHARAN TEJA",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011081",
    "name": "RUPALI SENDA",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071365",
    "name": "MALLAMPALLI LASYA",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110020134",
    "name": "ROYYALA MANVITHA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110080008",
    "name": "VENKATA DURGA",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010426",
    "name": "BUDDI JYOSHITHA SAI",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070459",
    "name": "ELISETTY DHARANI",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010885",
    "name": "MOGGA ADITHYA",
    "route": "V-10",
    "stop": "CHITTINAGAR Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010227",
    "name": "SUNKARA SATYA VASU",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010428",
    "name": "Male 2024",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010543",
    "name": "Female 2023",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011087",
    "name": "Female 2023",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010833",
    "name": "Male 2024",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122190017",
    "name": "Female 2025",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070340",
    "name": "RAMISETTY SARANYA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070610",
    "name": "ELISETTY SIDDHARTHA",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010230",
    "name": "KANTETY JAYA RAM",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360021",
    "name": "Female 2025",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011809",
    "name": "Female 2024",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070454",
    "name": "MANNEM GREESHMA",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070769",
    "name": "Male 2025",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070511",
    "name": "MIRZA DANISH ASGAR",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070306",
    "name": "Male 2025",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090145",
    "name": "SESHAM YAMINI PRIYA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070564",
    "name": "BORRA MOXIT AKASH",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011652",
    "name": "SYED YASMEEN FATHIMA",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010877",
    "name": "Female 2025",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010011",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020014",
    "name": "Male 2025",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090005",
    "name": "MORA JAIVEER REDDY",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360018",
    "name": "Female 2025",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110030025",
    "name": "Male 2024",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071111",
    "name": "Male 2025",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010826",
    "name": "Male 2025",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011621",
    "name": "POLINA PRAKARSHI",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011063",
    "name": "Female 2023",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070894",
    "name": "SYED SHAKIR AMAAN",
    "route": "V-6",
    "stop": "PADAVALAREVU(GUNADALA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071298",
    "name": "PONAMALA PRANEETHA",
    "route": "V-26",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010909",
    "name": "Male 2024",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26135020014",
    "name": "MONICA SUSAN PARASA",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011615",
    "name": "DAVU PADMASRIKARI",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012128",
    "name": "VARRE SAI SOHITH",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020102",
    "name": "Female 2025",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110090179",
    "name": "SUKASI MUKESH",
    "route": "V-10",
    "stop": "KABELA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071161",
    "name": "MOKANA VILOK",
    "route": "V-20",
    "stop": "ENIKEPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010345",
    "name": "SHAIK BASITH ALI",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071074",
    "name": "Male 2025",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070514",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010666",
    "name": "BANAVATHU SUHAAS",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011941",
    "name": "Male 2024",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111200011",
    "name": "NIDAMANURI ASHRITH",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070283",
    "name": "Male 2025",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010836",
    "name": "DUDDUKURI PRAGNA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071251",
    "name": "VENKATA SATYA SAI",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010888",
    "name": "MALLELA RUSHYANTH",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010391",
    "name": "Male 2024",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010201",
    "name": "Male 2024",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010203",
    "name": "Male 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010167",
    "name": "Female 2025",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110140017",
    "name": "DOKKU PRASHANTH",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011465",
    "name": "Female 2024",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211380004",
    "name": "KOLLIPARA REENA ROY",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010295",
    "name": "Male 2025",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010257",
    "name": "Male 2025",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110140026",
    "name": "SHAIK AAYAN JAVED",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110090066",
    "name": "Female 2025",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010319",
    "name": "BANDI NISHKAL RAJ",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010166",
    "name": "POLUR ADARSH AMASAI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360044",
    "name": "KALAPALA ASWINIEL",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010141",
    "name": "BOBBA PRANAY",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071090",
    "name": "SIGINAM RUTWIKSAI",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020036",
    "name": "Male 2024",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110020393",
    "name": "Male 2025",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25311010009",
    "name": "Female 2025",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071224",
    "name": "Male 2025",
    "route": "V-3",
    "stop": "PRIYA (PORANKI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010120",
    "name": "Female 2025",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070129",
    "name": "GONDI HASINI",
    "route": "V-32",
    "stop": "NRI HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071395",
    "name": "Female 2025",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110090138",
    "name": "Male 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010180",
    "name": "Female 2025",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25311010158",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110012055",
    "name": "JOHN ELIEZER MADDALA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011632",
    "name": "SADAM TANUJA",
    "route": "V-5",
    "stop": "SURAMPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011997",
    "name": "SADAM VARSHITHA",
    "route": "V-5",
    "stop": "SURAMPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360019",
    "name": "PAYEL MAITY",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011032",
    "name": "KANUKOLLU AKHIL",
    "route": "V-6",
    "stop": "GUNADALA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010163",
    "name": "TIRUMALASETTI DHANVI",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070559",
    "name": "VARIKUTI VARUN",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071008",
    "name": "Male 2025",
    "route": "V-22",
    "stop": "PARITALA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070280",
    "name": "KOLLI HAASINI",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010502",
    "name": "MANNEM YASASWINI",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071394",
    "name": "YADALA HEMA TEJAS",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010528",
    "name": "KODURU PRATEEK",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010238",
    "name": "Female 2024",
    "route": "V-1",
    "stop": "CHOWDHARY PETA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010434",
    "name": "MOUNIKA NUNNA",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020415",
    "name": "MOHAMMAD SADIQ",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011807",
    "name": "SYED NAGUL MEERA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011117",
    "name": "ALLA BHAVITHA REDDY",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010699",
    "name": "KURRA JAYANTH",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011716",
    "name": "GANTA KUMAR SWAMY",
    "route": "V-17",
    "stop": "JAGAN HOME (TADAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011237",
    "name": "Male 2024",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130081",
    "name": "GOPAL CHANDANA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010972",
    "name": "CHILAKA RIYA",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010996",
    "name": "MOHAMMED AFTAB",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010667",
    "name": "Female 2023",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010060",
    "name": "SRISHA DEVINENI",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010097",
    "name": "AARAV SHARMA",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110020195",
    "name": "PEDIREDDI SAI CHARAN",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110020055",
    "name": "Male 2024",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071260",
    "name": "VIJAYANAND",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010586",
    "name": "Female 2024",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020229",
    "name": "DURGA LAKSHMI",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24111260077",
    "name": "SHAIK THAMANNA SAIF",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011189",
    "name": "Male 2024",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020121",
    "name": "Male 2025",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011534",
    "name": "RAYANKULA MOUNISH",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010597",
    "name": "Male 2024",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360023",
    "name": "NAVYA AKARSHA GARRE",
    "route": "V-29",
    "stop": "ELURU LAKULU",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24211270012",
    "name": "Female 2024",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011693",
    "name": "TANKALA SAI DATTA",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011316",
    "name": "PATHI DEEKSHITHA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010414",
    "name": "Female 2024",
    "route": "V-25",
    "stop": "TULLURU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010164",
    "name": "BADARLA UJWAL",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011203",
    "name": "PAMARTHI VYSHALI",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012100",
    "name": "Female 2024",
    "route": "V-22",
    "stop": "MULAPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010804",
    "name": "Male 2025",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130076",
    "name": "JAITHRE MADHIRA",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012037",
    "name": "Female 2024",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011546",
    "name": "Female 2024",
    "route": "V-21",
    "stop": "KOLANUKONDA HIGH WAY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010994",
    "name": "Male 2023",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010106",
    "name": "SYED AAMNA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011238",
    "name": "Male 2024",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110011070",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110060017",
    "name": "NEKKALAPUDI JIGNASH",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110030042",
    "name": "Male 2025",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071084",
    "name": "K V SUDEEKSHA REDDY",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24111260006",
    "name": "Female 2024",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110090143",
    "name": "PUTHI RAM SAI",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071414",
    "name": "MERUGU NIKHILESH",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010098",
    "name": "Female 2024",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24111260023",
    "name": "ISUNURI PALLAVI",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070323",
    "name": "Female 2025",
    "route": "V-10",
    "stop": "SITARA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010125",
    "name": "PULUPULA RADHIKA",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25111190011",
    "name": "Female 2025",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25311010149",
    "name": "ARADHYULA HIMA SIRI",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011322",
    "name": "Male 2024",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012008",
    "name": "Female 2024",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011787",
    "name": "CHINTALA SRIKEERTHI",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070465",
    "name": "Female 2025",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010608",
    "name": "V AISHWARYA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011532",
    "name": "GUNTAKA MADHAV",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011097",
    "name": "KURAPATI MADHAN",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020032",
    "name": "VORUGANTI KARTHIK",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010494",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010319",
    "name": "Female 2026",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020086",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110180002",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "PRASADAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010018",
    "name": "Male 2026",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110180019",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070298",
    "name": "RAVURI SURYA",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122060003",
    "name": "CHINTA SAMYUKTHA",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070043",
    "name": "TIRUMALIKA AKHIL SAI",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070420",
    "name": "Female 2026",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100015",
    "name": "Female 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130012",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "STELLA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090094",
    "name": "BOBBA DEVI DASRITHA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090028",
    "name": "Male 2026",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090043",
    "name": "MAHAMOOD KHAN",
    "route": "V-26",
    "stop": "GANGURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070196",
    "name": "Female 2026",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090090",
    "name": "THOTA LAKSHMI LASYA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110030032",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020055",
    "name": "Male 2026",
    "route": "V-1",
    "stop": "CHOWDHARY PETA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130007",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "STELLA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010089",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020127",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "SRR and CVR COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111190009",
    "name": "ACHANTA NUHA SRI",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360002",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130037",
    "name": "KARNATI SARANYA SRI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010093",
    "name": "GALI INARYA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070197",
    "name": "NALLANA NANDINI",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090186",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070860",
    "name": "KOTHA HARINI",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070434",
    "name": "Female 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020052",
    "name": "KOGANTI SATHVIK",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111190006",
    "name": "Female 2026",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010375",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020036",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090123",
    "name": "TATI SATVIKA SAI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010440",
    "name": "Male 2026",
    "route": "V-16",
    "stop": "KOTHAPETA FISH MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070030",
    "name": "Male 2026",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010060",
    "name": "POTTURU RITHISHA",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070159",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070371",
    "name": "KALUVA SRI SHARANYA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311020012",
    "name": "Female 2026",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070495",
    "name": "Female 2026",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070620",
    "name": "PALLAPOLU SAKETH",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130002",
    "name": "Female 2026",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010104",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010001",
    "name": "Female 2026",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020008",
    "name": "VUBA SANJAY",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070222",
    "name": "ANNE JASWANTH",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010410",
    "name": "VEGESNA ASHISH",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090064",
    "name": "BEJJANKI DHANUSH",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211390003",
    "name": "SHAIK ANZAR",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130013",
    "name": "Female 2026",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020120",
    "name": "BADDURI JITENDRA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020229",
    "name": "Female 2026",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070283",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090199",
    "name": "Male 2026",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070379",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090068",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122230014",
    "name": "PARNAM DEEKSHITHA",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070071",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070187",
    "name": "Male 2026",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010029",
    "name": "PULAMALA VARUN SAI",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020269",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070485",
    "name": "KODURU KAUSHAL SAI",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140019",
    "name": "MUNIPALLI LAHARISH",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111170001",
    "name": "VELLANKI SUCHITA",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070634",
    "name": "Female 2026",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130018",
    "name": "Male 2026",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010052",
    "name": "BILLA CHAKRIKA RAJ",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070574",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020075",
    "name": "MACHINENI SANJANA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020221",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020365",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111160001",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010349",
    "name": "TADI NIKHIL SATYA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020208",
    "name": "GARIKAPATI JITHENDRA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110060009",
    "name": "Male 2026",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122230020",
    "name": "MARAM TANMAI",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090220",
    "name": "KOTA ASHISH",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070082",
    "name": "Male 2026",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070584",
    "name": "PALADUGU HUTHIKA",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070594",
    "name": "MEDASANI JAYASRI",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080005",
    "name": "KATAKAM HASINI",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070928",
    "name": "KOSARAJU TEJORAM",
    "route": "V-25",
    "stop": "PENUMAKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140002",
    "name": "Male 2026",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360019",
    "name": "Female 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211390002",
    "name": "DASARI BHARATH",
    "route": "V-29",
    "stop": "GYMKHANA GROUNDS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122230017",
    "name": "NARRA TITIKSHA",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111200001",
    "name": "C U NAYANA HARSHITHA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090114",
    "name": "Female 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070089",
    "name": "KOGANTI SAI VENKAT",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122050021",
    "name": "KALYANAM ROHITHA",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010315",
    "name": "Female 2026",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010047",
    "name": "GAJJALA JANESH KUMAR",
    "route": "V-26",
    "stop": "EDUPUGALLU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010346",
    "name": "NARENDRANATH",
    "route": "V-22",
    "stop": "PARITALA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010442",
    "name": "Male 2026",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070073",
    "name": "PERAM HARITEJA REDDY",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090072",
    "name": "POLU HARSHA",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070395",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010218",
    "name": "SEGU SASANK RAGHAVA",
    "route": "V-3",
    "stop": "PRIYA (PORANKI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070357",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070398",
    "name": "Male 2026",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090166",
    "name": "KONA PRANATHI DIYA",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070509",
    "name": "BORRA SUCHARITA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010063",
    "name": "Female 2026",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122190013",
    "name": "TADI PRAVEENA",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020022",
    "name": "KANNAN BALA GANGAA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010100",
    "name": "Male 2026",
    "route": "V-32",
    "stop": "NRI HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070711",
    "name": "Male 2026",
    "route": "V-25",
    "stop": "TULLURU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122140005",
    "name": "SHAIK SHABEENA",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111160004",
    "name": "RENU INAPAKUTHIKA",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020079",
    "name": "KAKARALA SAI SUHAAS",
    "route": "V-4",
    "stop": "AVUTUPALLI( GANNAVARAM)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110100039",
    "name": "Male 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122040026",
    "name": "CHAPPIDI MOHITHA",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010075",
    "name": "Male 2026",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020205",
    "name": "VENKATA SAI NAGA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070377",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070315",
    "name": "VELAGAPUDI LAASYA SRI",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070029",
    "name": "Female 2026",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030026",
    "name": "Male 2026",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020045",
    "name": "KURAKULA NAMISH",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010359",
    "name": "MYLAPOGU HARSHITHA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130021",
    "name": "TATAPUDI DIVIJA",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070818",
    "name": "THOTA HARINI",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122060001",
    "name": "KADIYALA RAJESH",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110040038",
    "name": "NEMALIKANTI VARSHA",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030009",
    "name": "NAKKA MERVIN",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070228",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070828",
    "name": "MUBEEN BASHA SHAIK",
    "route": "V-22",
    "stop": "MULAPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070906",
    "name": "SHAIK ARSHIYA AJMAL",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130028",
    "name": "EJJADA SAI CHARAN",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110200039",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110050022",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070286",
    "name": "POTLURI HANEESH",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070334",
    "name": "VENKATA NAGA SAI",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030036",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070699",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070250",
    "name": "GOTTIPATI REVANTH SAI",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110050007",
    "name": "YANNAM JOEL",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010033",
    "name": "KISTAM SARAYU",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070618",
    "name": "KAKARLA DEDEEPYA",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130035",
    "name": "GUTLA SNEHITH",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020164",
    "name": "Female 2026",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130009",
    "name": "KOLLURU YASHWANTH",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070074",
    "name": "Female 2026",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122190018",
    "name": "KANAJAM SREEJA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010034",
    "name": "PUTCHA S S G CHINMAYI",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090062",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090131",
    "name": "Male 2026",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070433",
    "name": "GOBBURI CHARAN TEJ",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020277",
    "name": "CHENNUPATI JAITHRA",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020071",
    "name": "SAKETHRAM DEVINENI",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070562",
    "name": "MUNAGA NIKHILESH",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070308",
    "name": "GARIMELLA THANMAYI",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030011",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020328",
    "name": "JASTHI CHANDRADITYA",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070610",
    "name": "Male 2026",
    "route": "V-32",
    "stop": "NIDAMARRU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010156",
    "name": "Male 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070836",
    "name": "SHAIK ABDUL SATTAR",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080015",
    "name": "Female 2026",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122190019",
    "name": "Female 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020401",
    "name": "BASAVA THANAUV",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070565",
    "name": "ALLA MADHU PRIYA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090148",
    "name": "KASI JASMITHA SIVANI",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122210023",
    "name": "Female 2026",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122040025",
    "name": "Female 2026",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070748",
    "name": "SHANMUKH ABHIRAM",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010007",
    "name": "RAVURI LASYA SRI",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070427",
    "name": "NIMISH MALPANI",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130030",
    "name": "ROKKALA HASINI",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020142",
    "name": "Male 2026",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070505",
    "name": "Female 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26211360005",
    "name": "NAYUDU JEEVANA",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070324",
    "name": "POTLURI TEJ KIRAN",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010072",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070932",
    "name": "Male 2026",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070766",
    "name": "Female 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071109",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070507",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26111200002",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090181",
    "name": "KANTA PAVAN SAI",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090099",
    "name": "Male 2026",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122190021",
    "name": "PAMARTHI KUSHMITHA",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190003",
    "name": "Female 2026",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070910",
    "name": "TERLI KEYA KARTHIKA",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070292",
    "name": "MADASANI PRANAV",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090163",
    "name": "CHIMATA BHARGAV",
    "route": "V-6",
    "stop": "GUNADALA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070461",
    "name": "KOMMARAJU JASWITHA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070922",
    "name": "DARAPUREDDY SUPRAJA",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070817",
    "name": "Male 2026",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110050003",
    "name": "Male 2026",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070199",
    "name": "PARTH POTTI",
    "route": "V-8",
    "stop": "HIGH SCHOOL GOLLAPUDI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070227",
    "name": "Male 2026",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26211390004",
    "name": "TANGELLA SRI SAGARIKA",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070428",
    "name": "Male 2026",
    "route": "V-27",
    "stop": "BALAJI NAGAR KATTA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070503",
    "name": "BILLURI VYSHNAVI",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020291",
    "name": "Female 2026",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020363",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130063",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140008",
    "name": "Female 2026",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070424",
    "name": "AKULA SRAVYA SRI SAI",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020383",
    "name": "MAREEDU DEVARSH",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070481",
    "name": "TIRIVEEDHI NITYA SREE",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122230027",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020084",
    "name": "Male 2026",
    "route": "V-4",
    "stop": "KESARAPALLI BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070597",
    "name": "Male 2026",
    "route": "V-10",
    "stop": "CHITTINAGAR Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110100044",
    "name": "VANGARA YASASWINI",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090136",
    "name": "Female 2026",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070295",
    "name": "KOLLI SREE RITHVIKA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020123",
    "name": "BHAVISHYA GULLAPALLI",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26211360022",
    "name": "PURAMSETTI AASRITA",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070041",
    "name": "Male 2026",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070067",
    "name": "VATTIPROLU JEDIDIAH",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020405",
    "name": "SHAIK REHAN MASTAN",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010049",
    "name": "Female 2026",
    "route": "V-21",
    "stop": "KOLANUKONDA HIGH WAY",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010328",
    "name": "KANTETI DAEDEEPYA",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020131",
    "name": "YARAMAREDDY TEJASWI",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010332",
    "name": "SHAIK ROSHAN",
    "route": "V-1",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070667",
    "name": "USA YESHWIN KUMAR",
    "route": "V-7",
    "stop": "KILLA ROAD(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080080",
    "name": "Male 2026",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110210002",
    "name": "GADIRAJU RAMANUJA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110100041",
    "name": "SHAIK KALAM",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110030050",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010110",
    "name": "Male 2026",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070898",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010513",
    "name": "Male 2026",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111200014",
    "name": "HARINI TELAPROLU",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070665",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122060004",
    "name": "NALLAPATI RASHMIKA",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010142",
    "name": "AKBAR MOHAMMAD",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020113",
    "name": "Male 2026",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020347",
    "name": "SHAIK MOHSEEN",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070592",
    "name": "PATIBANDLA LOKESH",
    "route": "V-5",
    "stop": "SURAMPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010087",
    "name": "GADDIPATI PRANUTHI",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070445",
    "name": "Male 2025",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010344",
    "name": "Male 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020355",
    "name": "KOLLA NIKILESH",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090087",
    "name": "Male 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020057",
    "name": "BADE ESWAR VIGNA SAI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090158",
    "name": "Female 2026",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070794",
    "name": "Male 2026",
    "route": "V-4",
    "stop": "AVUTUPALLI( GANNAVARAM)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070700",
    "name": "Female 2026",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130027",
    "name": "Male 2026",
    "route": "V-22",
    "stop": "PARITALA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080027",
    "name": "DAVU MOHANA RUPA",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020258",
    "name": "Male 2026",
    "route": "V-25",
    "stop": "VUNDAVALLI (VILLAGE)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070372",
    "name": "TADALA VAISHNAVI",
    "route": "V-21",
    "stop": "KOLANUKONDA HIGH WAY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010260",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122230018",
    "name": "ALLA ROHITH REDDY",
    "route": "V-5",
    "stop": "NUNNA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP22110010759",
    "name": "CHANDRALA GYANDEEP",
    "route": "V-2",
    "stop": "KOTHAVANTHENA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070467",
    "name": "Male 2026",
    "route": "V-10",
    "stop": "K L Rao Park (CHITTI NAGER)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311020017",
    "name": "PARISABOINA LASYA SRI",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080058",
    "name": "Female 2026",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080038",
    "name": "ANDE KAVYA SRI",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122040021",
    "name": "DIVYA TEJ ATLURI",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360003",
    "name": "VEMULAPALLI SONIKA",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070290",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070680",
    "name": "SANKEPALLY RIDHIMA",
    "route": "V-26",
    "stop": "KANKIPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020422",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110080100",
    "name": "SHAIK ROSHAN BAZEED",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070571",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "SITHARAMA PURAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030057",
    "name": "Male 2026",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090228",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010426",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070360",
    "name": "SHAIK MASTAN RAIHAN",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26111200020",
    "name": "MD SOHAIL HASAN",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070153",
    "name": "PODUGU LAHARI PRIYA",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010216",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020412",
    "name": "NAGA BHANU SAI",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110140027",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070284",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070802",
    "name": "Female 2026",
    "route": "V-5",
    "stop": "SURAMPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010111",
    "name": "KANAGALA BHAVISHYA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020197",
    "name": "SANAGAPATI ABHINAV",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090037",
    "name": "HARSHITH SAI SRI",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130036",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122210004",
    "name": "AKUTHOTA PUJA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070299",
    "name": "Male 2026",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020194",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "PRASADAMPADU (TOYOTA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010356",
    "name": "SHAIK SAHIR SOHAIL",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110050027",
    "name": "Male 2026",
    "route": "V-7",
    "stop": "KILLA ROAD(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020432",
    "name": "Male 2026",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010013",
    "name": "BYSANI TILAK",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020050",
    "name": "Male 2026",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110210014",
    "name": "GAGAN KOKKIRALA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070918",
    "name": "Female 2026",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070487",
    "name": "Female 2026",
    "route": "V-25",
    "stop": "VUNDAVALLI (VILLAGE)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070462",
    "name": "Male 2026",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010567",
    "name": "DARAPANENI AKHIL",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090051",
    "name": "SYED ARIFULLA",
    "route": "V-2",
    "stop": "SRR and CVR COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070277",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "EENADU (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010568",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080103",
    "name": "Female 2026",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020233",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020427",
    "name": "TALLA NAVIN",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110071010",
    "name": "Female 2026",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140007",
    "name": "NAKKINA SAI AKHIL",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090167",
    "name": "KURAPATI YAMINI",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020297",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010348",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071018",
    "name": "SURATHI LOHITH",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070976",
    "name": "VAJJA SREE SLOKA",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070842",
    "name": "Male 2026",
    "route": "V-30",
    "stop": "CURRENCY NAGAR",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020253",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020274",
    "name": "Female 2026",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010255",
    "name": "Male 2026",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070663",
    "name": "LAKSHMI GANESH",
    "route": "V-4",
    "stop": "GUDAVALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020278",
    "name": "Male 2026",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110200120",
    "name": "Female 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130100",
    "name": "SUNKARA HEMASRI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070655",
    "name": "MORLA VISHNU",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311020016",
    "name": "PEDAKOTLA ABHIJITH",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26135010033",
    "name": "SONTI SWATHI",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140025",
    "name": "Male 2026",
    "route": "V-20",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110140034",
    "name": "MALLIPEDDI NIHARIKA",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070534",
    "name": "Male 2026",
    "route": "V-10",
    "stop": "SAI RAM THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011299",
    "name": "SHAIK TAKHREEM",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071105",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010867",
    "name": "BANGARU RISHITA",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011259",
    "name": "VUSSE SATHVIK",
    "route": "V-21",
    "stop": "TADEPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071028",
    "name": "GULLAPALLI AKSHITA",
    "route": "V-14",
    "stop": "GURUNANAK COLONY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211350002",
    "name": "SYED SOHA",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122190005",
    "name": "MANGAPATLA SIVALEELA",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020455",
    "name": "ANNE HAREESWAR",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110071006",
    "name": "THOTA JUHITHA",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080035",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020082",
    "name": "Male 2026",
    "route": "V-24",
    "stop": "PIPULAROAD CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111200016",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130077",
    "name": "Male 2026",
    "route": "V-22",
    "stop": "Nandigama Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110200010",
    "name": "JERRI GEETHA SRI",
    "route": "V-32",
    "stop": "NRI HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110180035",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070343",
    "name": "ADDALA KEERTI PRIYA",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110040005",
    "name": "BUDDEPU DHARMARAJ",
    "route": "V-7",
    "stop": "KILLA ROAD(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010436",
    "name": "Male 2026",
    "route": "V-4",
    "stop": "GUDAVALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020048",
    "name": "LINGA JAHNAVI",
    "route": "V-20",
    "stop": "PRASADAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010151",
    "name": "Male 2026",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020003",
    "name": "Male 2026",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110140026",
    "name": "SHAIK AFSHAAN",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130110",
    "name": "GAYATRI POTLURI",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080096",
    "name": "VENKATA SAI",
    "route": "V-6",
    "stop": "CHUTTUGUNTA SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110030034",
    "name": "VENKATA RANGA SAI SRI",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122040016",
    "name": "Female 2026",
    "route": "V-9",
    "stop": "PUSHPA HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070417",
    "name": "Female 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090247",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010152",
    "name": "VENNA PRAVALLIKA",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070681",
    "name": "AKKALA SAKETH RAM",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010128",
    "name": "IMMADI THATHVIKA",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010069",
    "name": "AKULA VIJAYA SAI",
    "route": "V-6",
    "stop": "GUNADALA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122040022",
    "name": "KASUKURTHI POOJA",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090041",
    "name": "Male 2026",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010046",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070633",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110060026",
    "name": "THOTA AKSHAYA",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070567",
    "name": "NEELISETTY SURYA SRI",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020181",
    "name": "PEDAPUDI VIMAL SANIL",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26222250004",
    "name": "NAVYA SREE DASARI",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110040057",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110071025",
    "name": "Male 2026",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130095",
    "name": "SAYALA KEERTHI RANI",
    "route": "V-4",
    "stop": "GUDAVALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360056",
    "name": "Female 2026",
    "route": "V-16",
    "stop": "KBN COLLEGE(ONE TOWN)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070519",
    "name": "MASANAM MUKESH",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010042",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110200006",
    "name": "CHAGANTI SRAVANTHI",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020266",
    "name": "PRAGNITHA MEDA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090245",
    "name": "KOLLI MEGHANA REDDY",
    "route": "V-25",
    "stop": "PENUMAKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122140012",
    "name": "Female 2026",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080097",
    "name": "SAJITH SHAIK",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020195",
    "name": "VENKATA NAGA SAI",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070447",
    "name": "AAYUSH SHARMA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070873",
    "name": "MAITY DEV",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010582",
    "name": "SURAVARAPU ESWAR",
    "route": "V-2",
    "stop": "SRR and CVR COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070515",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020187",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011697",
    "name": "RAYUDU YASHWANTH",
    "route": "V-11",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071097",
    "name": "Male 2025",
    "route": "V-7",
    "stop": "KONDAPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090103",
    "name": "KOPPARAPU ABHISHEK",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010725",
    "name": "Female 2024",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010986",
    "name": "CHINTALAPUDI ROHIT",
    "route": "V-7",
    "stop": "B Colony(KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25211360042",
    "name": "PEESA JESSIKA SRI",
    "route": "V-10",
    "stop": "CHITTINAGAR Center",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25211360037",
    "name": "Female 2025",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190018",
    "name": "PAVARALA TANISHQ",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070279",
    "name": "Male 2026",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012043",
    "name": "Female 2024",
    "route": "V-34",
    "stop": "PRABHAS COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070255",
    "name": "VADLAMUDI KAVYA",
    "route": "V-7",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080019",
    "name": "Male 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020484",
    "name": "Female 2026",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090007",
    "name": "Male 2026",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010173",
    "name": "INTY SAI LOKESH",
    "route": "V-16",
    "stop": "KOTHAPETA FISH MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020239",
    "name": "Female 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110090255",
    "name": "SAJJA VAGDEVI",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130025",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011527",
    "name": "SAI VENYA BHIMA",
    "route": "V-21",
    "stop": "MANIPAL HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360046",
    "name": "TANVI AGARWAL",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070493",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "TADEPALLI PETROL BUNK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070998",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090124",
    "name": "Male 2026",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070950",
    "name": "DAMERA HRUDAY",
    "route": "V-1",
    "stop": "POWER ONE MALL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010357",
    "name": "BOLISETTY SAI ASISH",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070414",
    "name": "Female 2025",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020483",
    "name": "VALAPARLA VAISHNAVI",
    "route": "V-25",
    "stop": "RAYAPUDI",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110130016",
    "name": "Male 2026",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110050010",
    "name": "KODRU VIJAY",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070740",
    "name": "GUDE BHARGAV TEJA",
    "route": "V-22",
    "stop": "KANCHIKACHERLA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110030062",
    "name": "Male 2026",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020251",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010156",
    "name": "BASAVA MANOJ KUMAR",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020223",
    "name": "PREETHISH SRI SAI",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110071060",
    "name": "Female 2026",
    "route": "V-21",
    "stop": "KOLANUKONDA HIGH WAY",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011038",
    "name": "MANYAM DEVI DHATRI",
    "route": "V-2",
    "stop": "MACHAVARAM DOWN",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070425",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "GOLLAPUDI MARKET YARD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090105",
    "name": "DONAVALLI SUMEDHA",
    "route": "V-14",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130085",
    "name": "CHIMAKURTHI LOHITHA",
    "route": "V-16",
    "stop": "KOTHAPETA FISH MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071073",
    "name": "Female 2026",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020421",
    "name": "Male 2026",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24311020005",
    "name": "GOPIKA SINGHI",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360024",
    "name": "KHYATI PATIBANDLA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020054",
    "name": "SHAIK ALTHAF HUSSAIN",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020299",
    "name": "KAJA VENKATA ANUHYA",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071023",
    "name": "Female 2025",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010487",
    "name": "Male 2026",
    "route": "V-30",
    "stop": "AYUSH HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110080081",
    "name": "Female 2026",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311020005",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010075",
    "name": "MANUPUDI SRIRAM",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070226",
    "name": "PERALA LAXYA KRISHNA",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070335",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070701",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "SBI MUTAYALAMPADU",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070996",
    "name": "Male 2026",
    "route": "V-33",
    "stop": "JUST BAKE(MANGALAGIRI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130119",
    "name": "Female 2026",
    "route": "V-33",
    "stop": "PATHURU X ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360040",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "GUNADALA VANTHENA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110060029",
    "name": "UNGATI RUTHWIKH",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010176",
    "name": "Female 2026",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110071011",
    "name": "SYED ARSH AHMED",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010698",
    "name": "YALLAMATI SAHITH",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090004",
    "name": "SHAIK SADIYA MUSKAN",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360039",
    "name": "KONERU RESHMITHA",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360044",
    "name": "KANNEGANTI TANMAI",
    "route": "V-23",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111200029",
    "name": "M DEEKSHITHA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030061",
    "name": "AKSHIT BHARDWAJ",
    "route": "V-34",
    "stop": "RAGHAVENDRA THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111200010",
    "name": "Female 2026",
    "route": "V-31",
    "stop": "ITI COLLEGE BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360012",
    "name": "BORRA JOHN VENSON",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010084",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080003",
    "name": "Male 2026",
    "route": "V-9",
    "stop": "PB SIDDHARTHA COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140064",
    "name": "SHAIK AYESHA MYMUN",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080006",
    "name": "Female 2026",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071062",
    "name": "Female 2026",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020219",
    "name": "MAHAMMAD SALMAN",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070801",
    "name": "KADIMI PRAVITHA",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020308",
    "name": "BAVINENI DARSHAN SAI",
    "route": "V-25",
    "stop": "PENUMAKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020438",
    "name": "Male 2026",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020013",
    "name": "NASINA SRINIDHI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010181",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010190",
    "name": "Male 2026",
    "route": "V-1",
    "stop": "TIME HOSPITAL",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360057",
    "name": "GUTTI NITHYA",
    "route": "V-11",
    "stop": "RAMAVARAPPADU CERNTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010708",
    "name": "KAMA AJAY",
    "route": "V-7",
    "stop": "KONDAPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010639",
    "name": "SHAIK YUSRA",
    "route": "V-25",
    "stop": "RAYAPUDI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071098",
    "name": "SRI NIKESH ATLURI",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010682",
    "name": "Female 2026",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070348",
    "name": "SAKALA DIMPU SAI",
    "route": "V-10",
    "stop": "KABELA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010788",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070791",
    "name": "RUNJA KARTHIK",
    "route": "V-9",
    "stop": "JAMMI CHETTU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110050031",
    "name": "TUMULURI GUNA SAI",
    "route": "V-20",
    "stop": "ENIKEPADU",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130103",
    "name": "D POOJA CHOWDARY",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070216",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130111",
    "name": "KILARU SAI TEJASWI",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070751",
    "name": "SHAIK ZAID",
    "route": "V-5",
    "stop": "AGIRIPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071102",
    "name": "Male 2026",
    "route": "V-8",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010086",
    "name": "MANDA NAGA AKSHARA",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111200013",
    "name": "JAHNAVI TUMMALA",
    "route": "V-3",
    "stop": "PORANKI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360020",
    "name": "GURALA HASINI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070949",
    "name": "KOPPAKA SAI VARSHINI",
    "route": "V-20",
    "stop": "NIDAMANURU BYPASS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010096",
    "name": "KOUTHARAPU VYSHNAVI",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090142",
    "name": "NALLANI MOUKTHIKA",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130067",
    "name": "Female 2026",
    "route": "V-10",
    "stop": "K L Rao Park (CHITTI NAGER)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010122",
    "name": "KOUTHARAPU SASHANK",
    "route": "V-17",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020183",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26111170005",
    "name": "Female 2026",
    "route": "V-25",
    "stop": "VUNDAVALLI (VILLAGE)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070650",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010065",
    "name": "AKSHAYA KALLAKURI",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070695",
    "name": "AKULA JASWANTH SAI",
    "route": "V-6",
    "stop": "GUNADALA VANTHENA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020265",
    "name": "Female 2026",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110100074",
    "name": "Female 2026",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010765",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "GUNADALA VANTHENA",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010680",
    "name": "MUVVA MAITHILI",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090119",
    "name": "PALA SREE HARSHA",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360052",
    "name": "DARLA KUNDANA",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110100087",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010120",
    "name": "DILLI RAJESH",
    "route": "V-4",
    "stop": "GANNAVARAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190024",
    "name": "MADDALI KEERTHI",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110100066",
    "name": "KONDETI MANIKANTA",
    "route": "V-27",
    "stop": "SCREW BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110100069",
    "name": "MADDALA SHRESTA",
    "route": "V-10",
    "stop": "CHITTINAGAR Center",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020460",
    "name": "BHUVANESWAR YARASI",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26211360050",
    "name": "Female 2026",
    "route": "V-1",
    "stop": "CHOWDHARY PETA",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010129",
    "name": "RUCHI RAMNANI",
    "route": "V-14",
    "stop": "NAC KALYANAMANDAPAM",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090208",
    "name": "CHALASANI BRAHMANI",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360061",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010828",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "GOVERNMENT PRESS",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111160002",
    "name": "TORLIKONDA MEGHANA",
    "route": "V-7",
    "stop": "KONDAPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070851",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110040041",
    "name": "Male 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070718",
    "name": "Female 2026",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070968",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110080040",
    "name": "DUTTA TUSHAAR",
    "route": "V-6",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311020021",
    "name": "JAALA HARINI",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010166",
    "name": "KOTA NIKITHA SRI",
    "route": "V-21",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020128",
    "name": "GORIPARTI RISHITH",
    "route": "V-21",
    "stop": "KRISHNA LANKA",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020436",
    "name": "Male 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010553",
    "name": "BUGGALA RAM TEJ",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122190003",
    "name": "MARRI SAI SANDHYA",
    "route": "V-12",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070623",
    "name": "ANCHA HITESH SRI",
    "route": "V-30",
    "stop": "NOVOTEL HOTEL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140001",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190022",
    "name": "MAROJU BHAVANA",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070438",
    "name": "CHITITHOTI MAANVITH",
    "route": "V-4",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011975",
    "name": "Male 2024",
    "route": "V-9",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071090",
    "name": "Male 2026",
    "route": "V-15",
    "stop": "PVP MALL (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070983",
    "name": "Female 2026",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110130043",
    "name": "PALLIPAMU MAYANK",
    "route": "V-29",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071072",
    "name": "PITTALA AMRITH",
    "route": "V-5",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011252",
    "name": "Female 2023",
    "route": "V-29",
    "stop": "LOTUS LAND MARK",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110140082",
    "name": "SHAIK AAMIR",
    "route": "V-6",
    "stop": "GUNADALA ESI BUS STOP",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020482",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP23110011250",
    "name": "POTHURI SWATHIKA",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070545",
    "name": "MAJETY BILVIKA SIRI",
    "route": "V-16",
    "stop": "KR MARKET",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010872",
    "name": "CHAVA UDAYA SRI",
    "route": "V-13",
    "stop": "PATAMATA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211390012",
    "name": "Female 2026",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020474",
    "name": "RAMAVATH SAHITHI",
    "route": "V-25",
    "stop": "TULLURU",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26122190026",
    "name": "Female 2026",
    "route": "V-2",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010706",
    "name": "PANDIPATI AKSHAYA",
    "route": "V-16",
    "stop": "PANJA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010902",
    "name": "KANCHARLA DEVA SRI",
    "route": "V-26",
    "stop": "Vuyyuru",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020511",
    "name": "Male 2026",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071361",
    "name": "Male 2025",
    "route": "V-30",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011900",
    "name": "Male 2024",
    "route": "V-10",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360064",
    "name": "Female 2026",
    "route": "V-19",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010664",
    "name": "Female 2026",
    "route": "V-13",
    "stop": "NTR CIRCLE (PATAMATA)",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110200072",
    "name": "KANIKALLA MADHAV",
    "route": "V-33",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110050009",
    "name": "DARA AASHRITHA",
    "route": "V-31",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010901",
    "name": "POTU KRISHNA KIRITI",
    "route": "V-12",
    "stop": "AUTONAGAR TERMINAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24311010014",
    "name": "Female 2024",
    "route": "V-29",
    "stop": "MEESALA RAJARAO BRIDGE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110071077",
    "name": "Male 2026",
    "route": "V-6",
    "stop": "BHANUNAGAR SIGNAL",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010730",
    "name": "MEKA DIVYA ANUSHNA",
    "route": "V-28",
    "stop": "GOLLAPUDI ONE CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090248",
    "name": "NANDYALA NAVYASRI",
    "route": "V-10",
    "stop": "KABELA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360015",
    "name": "TALLURI ANUSHA",
    "route": "V-7",
    "stop": "A Colony (KONDAPALLI)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360065",
    "name": "KALARI JASWITHA",
    "route": "V-3",
    "stop": "PENAMALURU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110130058",
    "name": "Male 2026",
    "route": "V-2",
    "stop": "SRR and CVR COLLEGE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010203",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020380",
    "name": "MOHOMMED SAMEER",
    "route": "V-22",
    "stop": "IBRAHIMPATNAM",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110020472",
    "name": "JALLA BHOMIKA",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26311010204",
    "name": "Female 2026",
    "route": "V-15",
    "stop": "DV MANOR (MG ROAD)",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010174",
    "name": "Female 2026",
    "route": "V-31",
    "stop": "BENZ CIRCLE",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110040005",
    "name": "Female 2024",
    "route": "V-14",
    "stop": "MAHANADU ROAD",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211390010",
    "name": "GURRAM SAI BILHANI",
    "route": "V-11",
    "stop": "RAMAVARAPPADU RING",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26111190019",
    "name": "NANDAM GNANADEEP",
    "route": "V-23",
    "stop": "TADIGADAPA CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010284",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070301",
    "name": "Male 2026",
    "route": "V-17",
    "stop": "VUNDAVALLI CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26311010208",
    "name": "Male 2026",
    "route": "V-9",
    "stop": "MADHU GARDEN",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020179",
    "name": "YELLI PREETHAM",
    "route": "V-15",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26211360067",
    "name": "Female 2026",
    "route": "V-24",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010199",
    "name": "Male 2026",
    "route": "V-18",
    "stop": "KAMAIAH THOPU CENTER",
    "city": "Vijayawada",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070328",
    "name": "PAVETHRA KATTA",
    "route": "V-7",
    "stop": "GUNTUPALLI",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110070550",
    "name": "Female 2026",
    "route": "V-32",
    "stop": "Designated Stop",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070535",
    "name": "Male 2025",
    "route": "V-28",
    "stop": "SWATHI THEATRE",
    "city": "Vijayawada",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010018",
    "name": "Female 2023",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070303",
    "name": "Male 2025",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070646",
    "name": "VEERISETTY SOHAN",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020175",
    "name": "Male 2025",
    "route": "TN-1",
    "stop": "LEMON YARD",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110080006",
    "name": "Male 2025",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011761",
    "name": "Female 2024",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110020004",
    "name": "Female 2024",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110070106",
    "name": "Female 2025",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110011001",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070037",
    "name": "Male 2025",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010027",
    "name": "Female 2024",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110060005",
    "name": "MUNAGALA CHARMY",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011523",
    "name": "Female 2024",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070477",
    "name": "Female 2025",
    "route": "TN-2",
    "stop": "REVENDRAPADU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010289",
    "name": "Male 2024",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090022",
    "name": "TALLURI BRAHMANI",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070296",
    "name": "Male 2025",
    "route": "TN-2",
    "stop": "REVENDRAPADU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010514",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070352",
    "name": "PEMMASANI TARUN",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070151",
    "name": "EDIGA THULASIRAM",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071142",
    "name": "Female 2025",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25211360027",
    "name": "Female 2025",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070800",
    "name": "MUDIGONDA RAHUL",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010852",
    "name": "Male 2024",
    "route": "TN-1",
    "stop": "JAGARALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010654",
    "name": "Male 2025",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070044",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020079",
    "name": "KODURU HEMANYA",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010435",
    "name": "Male 2024",
    "route": "TN-1",
    "stop": "BHANU TEA STALL",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080014",
    "name": "Male 2025",
    "route": "TN-1",
    "stop": "JAGARALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010160",
    "name": "Male 2024",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010216",
    "name": "BURLE MADHU SREE",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24211360028",
    "name": "BURLE UMA SREE",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070785",
    "name": "Female 2025",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110011806",
    "name": "PONNURU SHASHANK",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010109",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24122230022",
    "name": "KARA ROSHNI VALJI",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010760",
    "name": "GURRAM LEKHANA",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110011989",
    "name": "SUTARI SAI MADAN",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020108",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110010215",
    "name": "Female 2025",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071160",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010007",
    "name": "Male 2024",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010831",
    "name": "VELAGA SONIKA",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071283",
    "name": "KASARANENI YASASRI",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110010685",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010256",
    "name": "Male 2024",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110020341",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110011931",
    "name": "Female 2024",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110050005",
    "name": "SHAIK SUMAYA AMREEN",
    "route": "TN-2",
    "stop": "REVENDRAPADU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011771",
    "name": "Male 2024",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24111260024",
    "name": "Male 2024",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24311010008",
    "name": "Male 2024",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24211350006",
    "name": "KOLLURU SATHVIKA",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110010605",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110010322",
    "name": "KRITIKA VIKRAM",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110090042",
    "name": "SANKA RUTHVIK",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122160005",
    "name": "POTTURI SONU SAHANA",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070285",
    "name": "KOPPURAVURI ANISH",
    "route": "TN-3",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010536",
    "name": "VEMURI AKASH",
    "route": "TN-1",
    "stop": "LEMON YARD",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010146",
    "name": "DURU JAYADEV",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110030048",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010993",
    "name": "Female 2024",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010481",
    "name": "Female 2023",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110010318",
    "name": "EDARA SAI TEJASWINI",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070140",
    "name": "SYED ASHWAQ",
    "route": "TN-2",
    "stop": "REVENDRAPADU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070229",
    "name": "Female 2025",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010647",
    "name": "CHAVALI BHUVANESH",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070380",
    "name": "CHUKKAPALLI AKSHITHA",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110010997",
    "name": "NAGA VENKATA SUDHA",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122180007",
    "name": "Female 2025",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110010747",
    "name": "Female 2024",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070335",
    "name": "SHAIK TANVIR E KAUSAR",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010576",
    "name": "Male 2024",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010882",
    "name": "YELLA SAI BHAVITHA",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110071364",
    "name": "SYED MUFEED",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP23110011328",
    "name": "MOKA VYSHNAVI",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP23110011272",
    "name": "Female 2023",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010299",
    "name": "JASMITHA KOLLURU",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110130073",
    "name": "Male 2025",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070947",
    "name": "PARDHAVA KRISHNA",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110010675",
    "name": "VISHNU SAI CHALLA",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010948",
    "name": "Female 2024",
    "route": "TN-1",
    "stop": "MANGALAGIRI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110080004",
    "name": "JETTI HEMA SRI",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070671",
    "name": "Female 2025",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070240",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070963",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110012026",
    "name": "Female 2024",
    "route": "TN-1",
    "stop": "MANGALAGIRI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110012095",
    "name": "KARNATI GEETHIKA",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110040030",
    "name": "Female 2025",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071080",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25311010034",
    "name": "RAVI LAKSHMI SRIVALLY",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110070941",
    "name": "TRIDEEP SAI SOMISETTY",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070422",
    "name": "KOLLURU THANUSHA",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24311010007",
    "name": "MURALIDHARAHA VAKA",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110071281",
    "name": "KOLLIPARA VARSHITHA",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110070567",
    "name": "TURLAPATI NITHIN",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110071024",
    "name": "RAMA NAGA",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP25110020285",
    "name": "UDARAPU PUNITH",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP25110071337",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP24110020200",
    "name": "DARA AMULYA",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP24110010124",
    "name": "Male 2024",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110040020",
    "name": "CHAVALI JYOTHI",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP24110011754",
    "name": "MUNAGALA MEGHANA",
    "route": "TN-1",
    "stop": "MANGALAGIRI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122140004",
    "name": "GUMMADI ROHITH",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110040037",
    "name": "GAMPALA RAVI KIRAN",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020209",
    "name": "Male 2026",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26122230022",
    "name": "IWALANI ROSITA W",
    "route": "TN-1",
    "stop": "MANGALAGIRI",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122040020",
    "name": "Female 2026",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122060008",
    "name": "Female 2026",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090042",
    "name": "Male 2026",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311020006",
    "name": "Female 2026",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070605",
    "name": "CHALLA KAVYA SRI",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020027",
    "name": "PEDAGADI VISWANATH",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26122230016",
    "name": "SRI SAHASRA KELLA",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070130",
    "name": "Male 2026",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110090175",
    "name": "Male 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26111190012",
    "name": "MOVVA NAVADEEP",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090213",
    "name": "KURMALA JOSHITH RAJ",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010102",
    "name": "Female 2026",
    "route": "V-32",
    "stop": "NIDAMARRU - Vijaywada",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010008",
    "name": "Female 2026",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110070488",
    "name": "VEJENDLA SRINISHA SAI",
    "route": "TN-1",
    "stop": "BHANU TEA STALL",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020066",
    "name": "VALIVETI THANUSRI",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110070397",
    "name": "Male 2026",
    "route": "TN-3",
    "stop": "KOTTA VANTENA",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122230021",
    "name": "Male 2026",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010045",
    "name": "KETHA VEDA PRIYA",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110020275",
    "name": "ANNE SAI SRUTHI",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110080074",
    "name": "PARUCHURI SAI SUDHA",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110210009",
    "name": "Female 2026",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090263",
    "name": "Female 2026",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010463",
    "name": "Female 2026",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110090153",
    "name": "KOTHA LOKESH SAI",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122230015",
    "name": "Male 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080007",
    "name": "SHAIK RUKSANA",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122040015",
    "name": "Female 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110030028",
    "name": "Female 2026",
    "route": "TN-1",
    "stop": "BHANU TEA STALL",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26122140013",
    "name": "BODI V R S RUPA SRI",
    "route": "TN-1",
    "stop": "NANDIVELUGU",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090092",
    "name": "GUTTA MAADHAVI",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070468",
    "name": "PERAKAM KEDARNADH",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110140051",
    "name": "PILLI AKSHAYA",
    "route": "TN-4",
    "stop": "LINGARAO CENTER",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP25110080003",
    "name": "Male 2025",
    "route": "TN-1",
    "stop": "CHENCHU PET",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP24110010804",
    "name": "KANCHARLA SWETHA",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130096",
    "name": "VENNAM HARSHITHA",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25122070005",
    "name": "CHINDA KAVYA SREE",
    "route": "TN-2",
    "stop": "TENALI MAIN BUS STAND",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010267",
    "name": "BATCHU NAVYA HARINI",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25110070909",
    "name": "Male 2025",
    "route": "TN-3",
    "stop": "TENALI PARK",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110010298",
    "name": "BATTU SRAVANA SAI",
    "route": "TN-1",
    "stop": "MANGALAGIRI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP25311010205",
    "name": "Female 2025",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010144",
    "name": "SHAIK NEEHA",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110100027",
    "name": "Female 2026",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110070992",
    "name": "SUNKARA SUSHYA",
    "route": "TN-2",
    "stop": "PEDAVADDALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110020111",
    "name": "PILLI DAISY SELEENA",
    "route": "TN-4",
    "stop": "LINGARAO CENTER",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110210013",
    "name": "GUDURU JOSHIT BABU",
    "route": "TN-4",
    "stop": "LINGARAO CENTER",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26211360060",
    "name": "KOLISETTY HASINI",
    "route": "TN-3",
    "stop": "BILAL HOTEL(NEW BRIDGE)",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010025",
    "name": "TADIBOINA DHANUSH",
    "route": "TN-4",
    "stop": "LAKSHMI TAKIES",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110080021",
    "name": "KOLUSU THANUJA",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110020143",
    "name": "VALLURU JANAKI RAM",
    "route": "TN-4",
    "stop": "DUGGIRALA",
    "city": "Tenali",
    "dept": "B.Tech.-ECE"
  },
  {
    "regNo": "AP26110010645",
    "name": "Female 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110130122",
    "name": "Male 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010368",
    "name": "Male 2026",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010584",
    "name": "Male 2026",
    "route": "TN-3",
    "stop": "TEMPLE(CHINARAVURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110071058",
    "name": "Male 2026",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26110071049",
    "name": "DASARI DHANUSH KOTI",
    "route": "TN-4",
    "stop": "LINGARAO CENTER",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  },
  {
    "regNo": "AP26122060025",
    "name": "AVULA GNAPIKA",
    "route": "TN-1",
    "stop": "JAGARALAMUDI",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010814",
    "name": "Male 2026",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010619",
    "name": "SEKURU RAJESH",
    "route": "TN-1",
    "stop": "VADLAMUDI X ROAD",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26211360063",
    "name": "Female 2026",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110090252",
    "name": "KANAPARTHI SPANITH",
    "route": "TN-4",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26110010861",
    "name": "YALLAMATI RAJIV",
    "route": "TN-2",
    "stop": "Designated Stop",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26122150002",
    "name": "SIMHADRI SAI KRISHNA",
    "route": "TN-1",
    "stop": "VADLAMUDI X ROAD",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110010911",
    "name": "Female 2026",
    "route": "TN-1",
    "stop": "ANGALAKUDURU",
    "city": "Tenali",
    "dept": "B.Tech.-CSE"
  },
  {
    "regNo": "AP26311010189",
    "name": "Male 2026",
    "route": "TN-3",
    "stop": "TOWN CHURCH",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26311010169",
    "name": "KAMBHAM SHYAM TEJA",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech (SEAS)"
  },
  {
    "regNo": "AP26110071113",
    "name": "VENKATA SAI CHANDU",
    "route": "TN-4",
    "stop": "VARDHAN MART",
    "city": "Tenali",
    "dept": "B.Tech.-CSE AIML"
  }
],

  stops: {
  "GNT_HOUSING_BOARD": {
    "id": "GNT_HOUSING_BOARD",
    "name": "Housing Board (Janatha Bazar)",
    "landmark": "Housing Board Janatha Bazar Main Arch",
    "city": "Guntur",
    "zone": "Guntur West",
    "lat": 16.2896,
    "lng": 80.4053,
    "mapsQuery": "APHB Colony Housing Board, Nallapadu Road, Guntur, Andhra Pradesh",
    "corridor": "Housing Board Corridor",
    "walkingConnections": [
      {
        "toStopId": "GNT_MG_COLLEGE",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk 450m northeast along Janatha Bazar Road to M G College."
      },
      {
        "toStopId": "GNT_MILITARY_CANTEEN",
        "distanceM": 450,
        "walkingTimeMin": 5,
        "directions": "Walk 450m northeast toward Military Canteen bus shelter."
      },
      {
        "toStopId": "GNT_NGO_COLONY",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk east toward NGO Colony junction."
      }
    ],
    "adjacentStops": ["GNT_MG_COLLEGE", "GNT_MILITARY_CANTEEN", "GNT_NGO_COLONY"]
  },
  "GNT_AT_AGRAHARAM": {
    "id": "GNT_AT_AGRAHARAM",
    "name": "At Agraharam",
    "landmark": "At Agraharam Main Road junction",
    "city": "Guntur",
    "zone": "Guntur Central",
    "lat": 16.2999,
    "lng": 80.4406,
    "mapsQuery": "A.T. Agraharam, Guntur, Andhra Pradesh",
    "corridor": "Ring Road Corridor",
    "walkingConnections": [
      {
        "toStopId": "GNT_MG_COLLEGE",
        "distanceM": 300,
        "walkingTimeMin": 4,
        "directions": "Walk 300m southwest along Ring Road to M G College."
      },
      {
        "toStopId": "GNT_COLLECTOR_OFFICE",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk 450m east down Main Road to Collector Office."
      }
    ],
    "adjacentStops": ["GNT_MG_COLLEGE", "GNT_COLLECTOR_OFFICE"]
  },
  "GNT_NGO_COLONY": {
    "id": "GNT_NGO_COLONY",
    "name": "NGO Colony",
    "landmark": "NGO Colony Park Stop",
    "city": "Guntur",
    "zone": "Guntur West",
    "lat": 16.3005,
    "lng": 80.4330,
    "corridor": "Housing Board Corridor",
    "walkingConnections": [
      {
        "toStopId": "GNT_MILITARY_CANTEEN",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk 350m north to Military Canteen shelter."
      },
      {
        "toStopId": "GNT_HOUSING_BOARD",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk 380m west to Housing Board."
      }
    ],
    "adjacentStops": ["GNT_MILITARY_CANTEEN", "GNT_HOUSING_BOARD"]
  },
  "GNT_PERECHARLA": {
    "id": "GNT_PERECHARLA",
    "name": "Perecharla",
    "landmark": "Perecharla Center",
    "city": "Guntur",
    "zone": "Guntur Rural",
    "lat": 16.3200,
    "lng": 80.3400,
    "corridor": "Perecharla Highway",
    "walkingConnections": [],
    "adjacentStops": []
  },
  "GNT_MG_COLLEGE": {
    "id": "GNT_MG_COLLEGE",
    "name": "M G College",
    "landmark": "M G College Gate, Ring Road",
    "city": "Guntur",
    "zone": "Guntur West",
    "lat": 16.2975,
    "lng": 80.4406,
    "mapsQuery": "Mahatma Gandhi College, Guntur, Andhra Pradesh",
    "corridor": "Ring Road - Samalanagar",
    "walkingConnections": [
      {
        "toStopId": "GNT_MILITARY_CANTEEN",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk 320m west along Ring Road straight to Military Canteen bus shelter (Route G-4 stop)."
      },
      {
        "toStopId": "GNT_HOUSING_BOARD",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk 450m southwest along Janatha Bazar Road to Housing Board shelter."
      },
      {
        "toStopId": "GNT_COLLECTOR_OFFICE",
        "distanceM": 480,
        "walkingTimeMin": 6,
        "directions": "Walk 480m northeast down Main Road to Collector Office circle."
      }
    ],
    "adjacentStops": ["GNT_MILITARY_CANTEEN", "GNT_HOUSING_BOARD", "GNT_COLLECTOR_OFFICE", "GNT_CHUTTUGUNTA"]
  },
  "GNT_MILITARY_CANTEEN": {
    "id": "GNT_MILITARY_CANTEEN",
    "name": "Military Canteen (Samalanagar)",
    "landmark": "Syamala Nagar Main Road near NCC / CSD Military Canteen",
    "zone": "Guntur West",
    "lat": 16.3069,
    "lng": 80.4121,
    "mapsQuery": "NCC Military Canteen, Syamala Nagar Main Road, Guntur, Andhra Pradesh",
    "corridor": "Pattabhipuram-Lakshmipuram",
    "walkingConnections": [
      {
        "toStopId": "GNT_MG_COLLEGE",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk 320m east along Ring Road straight to M G College gate."
      },
      {
        "toStopId": "GNT_ANDE_SILK",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk north on Pattabhipuram Main Rd, turn right toward Ande Silks shelter"
      },
      {
        "toStopId": "GNT_PATTABHIPURAM",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk northeast along 4th line straight to Pattabhipuram stop"
      },
      {
        "toStopId": "GNT_HOUSING_BOARD",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk southwest toward Housing Board Colony gate"
      },
      {
        "toStopId": "GNT_SWAMY_THEATER",
        "distanceM": 580,
        "walkingTimeMin": 7,
        "directions": "Walk north towards Swamy Theater junction"
      }
    ]
  },
  "GNT_ANDE_SILK": {
    "id": "GNT_ANDE_SILK",
    "name": "Ande Silks (Lakshmipuram)",
    "landmark": "Opposite Ande Silks Showroom shelter",
    "zone": "Guntur West",
    "lat": 16.3095,
    "lng": 80.4323,
    "mapsQuery": "Ande Silks, Lakshmipuram Main Road, Guntur, Andhra Pradesh",
    "corridor": "Lakshmipuram-Collectorate",
    "walkingConnections": [
      {
        "toStopId": "GNT_MILITARY_CANTEEN",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk south down Pattabhipuram road toward Military Canteen gate"
      },
      {
        "toStopId": "GNT_KFC",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk northeast toward KFC Lakshmipuram corner"
      },
      {
        "toStopId": "GNT_BAKERS_FUN",
        "distanceM": 420,
        "walkingTimeMin": 5,
        "directions": "Walk north along Lakshmipuram main road to Bakers Fun"
      },
      {
        "toStopId": "GNT_SITARAMAIAH_SCHOOL",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk 320m down 2nd cross line to Sitaramaiah High School"
      }
    ]
  },
  "GNT_VIDYANAGAR_1ST": {
    "id": "GNT_VIDYANAGAR_1ST",
    "name": "Vidya Nagar 1st Line",
    "landmark": "Near Vidyanagar 1st Line Arch",
    "zone": "Guntur Central",
    "lat": 16.3195,
    "lng": 80.4244,
    "mapsQuery": "Vidyanagar 1st Line, Guntur, Andhra Pradesh",
    "corridor": "Vidyanagar-Lakshmipuram",
    "walkingConnections": [
      {
        "toStopId": "GNT_BAKERS_FUN",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk south toward Bakers Fun / KFC intersection"
      },
      {
        "toStopId": "GNT_KFC",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk 450m down to KFC Lakshmipuram junction"
      },
      {
        "toStopId": "GNT_ANDE_SILK",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk south-west toward Ande Silks shelter"
      },
      {
        "toStopId": "GNT_SWAMY_THEATER",
        "distanceM": 500,
        "walkingTimeMin": 6,
        "directions": "Walk west towards Swamy Theater"
      }
    ]
  },
  "GNT_BAKERS_FUN": {
    "id": "GNT_BAKERS_FUN",
    "name": "Bakers Fun (Lakshmipuram)",
    "landmark": "Near Bakers Fun Bakery & Sweets",
    "zone": "Guntur Central",
    "lat": 16.307,
    "lng": 80.4395,
    "corridor": "Lakshmipuram-Collectorate",
    "walkingConnections": [
      {
        "toStopId": "GNT_KFC",
        "distanceM": 180,
        "walkingTimeMin": 2,
        "directions": "Walk 180m south directly to KFC Lakshmipuram"
      },
      {
        "toStopId": "GNT_ANDE_SILK",
        "distanceM": 420,
        "walkingTimeMin": 5,
        "directions": "Walk southwest toward Ande Silks shelter"
      },
      {
        "toStopId": "GNT_VIDYANAGAR_1ST",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk north into Vidya Nagar 1st Line"
      }
    ]
  },
  "GNT_KFC": {
    "id": "GNT_KFC",
    "name": "KFC Lakshmipuram",
    "landmark": "Opposite KFC & Reliance Digital",
    "zone": "Guntur Central",
    "lat": 16.306,
    "lng": 80.439,
    "corridor": "Lakshmipuram-Collectorate",
    "walkingConnections": [
      {
        "toStopId": "GNT_BAKERS_FUN",
        "distanceM": 180,
        "walkingTimeMin": 2,
        "directions": "Walk 180m north to Bakers Fun"
      },
      {
        "toStopId": "GNT_ANDE_SILK",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk southwest toward Ande Silks shelter"
      },
      {
        "toStopId": "GNT_RELIANCE",
        "distanceM": 280,
        "walkingTimeMin": 3,
        "directions": "Walk 280m south along main road to Reliance"
      }
    ]
  },
  "GNT_SVN_COLONY": {
    "id": "GNT_SVN_COLONY",
    "name": "SVN Colony",
    "landmark": "SVN Colony Welcome Arch near Indian Oil",
    "zone": "Guntur Central",
    "lat": 16.312,
    "lng": 80.443,
    "corridor": "Collectorate-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_MOURAYA_CONVENTION",
        "distanceM": 480,
        "walkingTimeMin": 6,
        "directions": "Walk 480m east towards Mouraya Convention"
      },
      {
        "toStopId": "GNT_GARDENS_SIGNAL",
        "distanceM": 420,
        "walkingTimeMin": 5,
        "directions": "Walk south-west toward Gardens Signal"
      },
      {
        "toStopId": "GNT_SPENCERS",
        "distanceM": 520,
        "walkingTimeMin": 7,
        "directions": "Walk south down Brodipet 4th line to Spencers"
      }
    ]
  },
  "GNT_MOURAYA_CONVENTION": {
    "id": "GNT_MOURAYA_CONVENTION",
    "name": "MOURAYA CONVENTION",
    "landmark": "Mouraya Convention Hall Gate",
    "zone": "Guntur Central",
    "lat": 16.3135,
    "lng": 80.447,
    "corridor": "Collectorate-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_SVN_COLONY",
        "distanceM": 480,
        "walkingTimeMin": 6,
        "directions": "Walk west down main road to SVN Colony"
      }
    ]
  },
  "GNT_SPENCERS": {
    "id": "GNT_SPENCERS",
    "name": "Spencers (Gardens)",
    "landmark": "Spencers Supermarket near Gardens",
    "zone": "Guntur Central",
    "lat": 16.3085,
    "lng": 80.442,
    "corridor": "Gardens-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_VIJETHA",
        "distanceM": 200,
        "walkingTimeMin": 3,
        "directions": "Walk 200m east to Vijetha Supermarket"
      },
      {
        "toStopId": "GNT_RAJENDRA_NAGAR",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk east down 2nd line to Rajendra Nagar"
      }
    ]
  },
  "GNT_VIJETHA": {
    "id": "GNT_VIJETHA",
    "name": "Vijetha (Rajendra Nagar)",
    "landmark": "Vijetha Supermarket corner",
    "zone": "Guntur Central",
    "lat": 16.308,
    "lng": 80.444,
    "corridor": "Gardens-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_SPENCERS",
        "distanceM": 200,
        "walkingTimeMin": 3,
        "directions": "Walk 200m west to Spencers"
      },
      {
        "toStopId": "GNT_RAJENDRA_NAGAR",
        "distanceM": 250,
        "walkingTimeMin": 3,
        "directions": "Walk 250m east into Rajendra Nagar 2nd line"
      }
    ]
  },
  "GNT_RAJENDRA_NAGAR": {
    "id": "GNT_RAJENDRA_NAGAR",
    "name": "Rajendra Nagar 2nd Line",
    "landmark": "Rajendra Nagar 2nd line corner",
    "zone": "Guntur Central",
    "lat": 16.3075,
    "lng": 80.446,
    "corridor": "Gardens-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_VIJETHA",
        "distanceM": 250,
        "walkingTimeMin": 3,
        "directions": "Walk west to Vijetha"
      },
      {
        "toStopId": "GNT_HANUMAIAH",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk south to Hanumaiah Company"
      }
    ]
  },
  "GNT_PATTABHIPURAM": {
    "id": "GNT_PATTABHIPURAM",
    "name": "Pattabhipuram",
    "landmark": "Pattabhipuram Main Junction",
    "zone": "Guntur West",
    "lat": 16.3114,
    "lng": 80.4139,
    "mapsQuery": "Pattabhipuram, Guntur, Andhra Pradesh",
    "corridor": "Pattabhipuram-Lakshmipuram",
    "walkingConnections": [
      {
        "toStopId": "GNT_MILITARY_CANTEEN",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk southwest to Military Canteen gate"
      },
      {
        "toStopId": "GNT_SWAMY_THEATER",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk north to Swamy Theater"
      },
      {
        "toStopId": "GNT_STHAMBALAGARUVU",
        "distanceM": 500,
        "walkingTimeMin": 6,
        "directions": "Walk northwest towards Sthambalagaruvu"
      }
    ]
  },
  "GNT_SWAMY_THEATER": {
    "id": "GNT_SWAMY_THEATER",
    "name": "Swamy Theater",
    "landmark": "Swamy Theater Junction",
    "zone": "Guntur West",
    "lat": 16.307,
    "lng": 80.4345,
    "corridor": "Pattabhipuram-RingRoad",
    "walkingConnections": [
      {
        "toStopId": "GNT_PATTABHIPURAM",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk south to Pattabhipuram"
      },
      {
        "toStopId": "GNT_STHAMBALAGARUVU",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk north to Sthambalagaruvu"
      },
      {
        "toStopId": "GNT_VIDYANAGAR_1ST",
        "distanceM": 500,
        "walkingTimeMin": 6,
        "directions": "Walk east toward Vidyanagar 1st Line"
      }
    ]
  },
  "GNT_GUJJANAGUNDLA": {
    "id": "GNT_GUJJANAGUNDLA",
    "name": "Gujjanagundla",
    "landmark": "Gujjanagundla Ring Road Circle",
    "zone": "Guntur West",
    "lat": 16.3225,
    "lng": 80.4109,
    "mapsQuery": "Gujjanagundla Circle, Guntur, Andhra Pradesh",
    "corridor": "Ring Road-Inner Bypass",
    "walkingConnections": [
      {
        "toStopId": "GNT_SWAMY_THEATER",
        "distanceM": 650,
        "walkingTimeMin": 8,
        "directions": "Walk east toward Swamy Theater"
      },
      {
        "toStopId": "GNT_KORITEPADU",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk northeast down Ring Road toward Koritepadu"
      }
    ]
  },
  "GNT_KORITEPADU": {
    "id": "GNT_KORITEPADU",
    "name": "Koritepadu",
    "landmark": "Koritepadu center near water tank",
    "zone": "Guntur West",
    "lat": 16.3150,
    "lng": 80.4347,
    "mapsQuery": "Koritepadu, Guntur, Andhra Pradesh",
    "corridor": "Ring Road-Inner Bypass",
    "walkingConnections": [
      {
        "toStopId": "GNT_GUJJANAGUNDLA",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk south down Ring Road to Gujjanagundla"
      },
      {
        "toStopId": "GNT_LVR_CLUB",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk east down club road to LVR Club"
      }
    ]
  },
  "GNT_LVR_CLUB": {
    "id": "GNT_LVR_CLUB",
    "name": "LVR Club",
    "landmark": "LVR Club gate",
    "zone": "Guntur Central",
    "lat": 16.31,
    "lng": 80.43,
    "corridor": "Ring Road-Inner Bypass",
    "walkingConnections": [
      {
        "toStopId": "GNT_KORITEPADU",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk west to Koritepadu"
      },
      {
        "toStopId": "GNT_PRIYA_GARDENS",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk southeast to Priya Gardens"
      }
    ]
  },
  "GNT_PRIYA_GARDENS": {
    "id": "GNT_PRIYA_GARDENS",
    "name": "Priya Gardens (Nagaralu)",
    "landmark": "Priya Gardens Function Hall",
    "zone": "Guntur Central",
    "lat": 16.3095,
    "lng": 80.434,
    "corridor": "Ring Road-Inner Bypass",
    "walkingConnections": [
      {
        "toStopId": "GNT_LVR_CLUB",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk northwest to LVR Club"
      },
      {
        "toStopId": "GNT_NAGARALU",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk east to Nagaralu stop"
      }
    ]
  },
  "GNT_NAGARALU": {
    "id": "GNT_NAGARALU",
    "name": "Nagaralu",
    "landmark": "Nagaralu Junction",
    "zone": "Guntur Central",
    "lat": 16.309,
    "lng": 80.437,
    "corridor": "Ring Road-Inner Bypass",
    "walkingConnections": [
      {
        "toStopId": "GNT_PRIYA_GARDENS",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk west to Priya Gardens"
      },
      {
        "toStopId": "GNT_VIDYANAGAR_1ST",
        "distanceM": 300,
        "walkingTimeMin": 4,
        "directions": "Walk south into Vidyanagar 1st Line"
      }
    ]
  },
  "GNT_LODGE_CENTER": {
    "id": "GNT_LODGE_CENTER",
    "name": "Lodge Center (Brodipet)",
    "landmark": "Lodge Center Grand Nagarjuna circle",
    "zone": "Guntur Central",
    "lat": 16.308,
    "lng": 80.448,
    "corridor": "Collectorate-Brodipet",
    "walkingConnections": [
      {
        "toStopId": "GNT_MUTYALAREDDY_NAGAR",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk south to Mutyalareddy Nagar"
      },
      {
        "toStopId": "GNT_COLLECTOR_OFFICE",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk north down Court Road to Collector Office"
      }
    ]
  },
  "GNT_COLLECTOR_OFFICE": {
    "id": "GNT_COLLECTOR_OFFICE",
    "name": "Collector Office",
    "landmark": "District Collectorate Circle",
    "zone": "Guntur Central",
    "lat": 16.312,
    "lng": 80.449,
    "corridor": "Collectorate-RTC Complex",
    "walkingConnections": [
      {
        "toStopId": "GNT_LODGE_CENTER",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk south down Court Road to Lodge Center"
      },
      {
        "toStopId": "GNT_AT_AGRAHARAM",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk northwest to At Agraharam"
      }
    ]
  },
  "GNT_OLD_BUS_STAND": {
    "id": "GNT_OLD_BUS_STAND",
    "name": "Old Bus Stand",
    "landmark": "Old RTC Terminal & Clock Tower",
    "zone": "Guntur East",
    "lat": 16.301,
    "lng": 80.457,
    "corridor": "Guntur-Kaza-Campus",
    "walkingConnections": [
      {
        "toStopId": "GNT_PALM_SPRINGS",
        "distanceM": 520,
        "walkingTimeMin": 7,
        "directions": "Walk northwest towards Palm Springs"
      },
      {
        "toStopId": "GNT_MIRCHI_YARD",
        "distanceM": 900,
        "walkingTimeMin": 11,
        "directions": "Walk southeast along GT Road to Mirchi Yard"
      }
    ]
  },
  "BZA_TIME_HOSPITAL": {
    "id": "BZA_TIME_HOSPITAL",
    "name": "TIME HOSPITAL",
    "landmark": "Time Hospital Gate, Bandar Road",
    "zone": "Vijayawada Central",
    "lat": 16.5062,
    "lng": 80.6480,
    "mapsQuery": "Time Hospital, MG Road, Vijayawada, Andhra Pradesh",
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_BENZ_CIRCLE",
        "distanceM": 480,
        "walkingTimeMin": 6,
        "directions": "Walk east along Bandar Road service bay to Benz Circle underpass"
      },
      {
        "toStopId": "BZA_DV_MANOR",
        "distanceM": 420,
        "walkingTimeMin": 5,
        "directions": "Walk west toward Hotel DV Manor bus shelter"
      },
      {
        "toStopId": "BZA_PVP_MALL",
        "distanceM": 520,
        "walkingTimeMin": 7,
        "directions": "Walk west down MG Road to PVP Mall entrance"
      },
      {
        "toStopId": "BZA_POWER_ONE_MALL",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk east along service lane to Power One Mall"
      }
    ]
  },
  "BZA_BENZ_CIRCLE": {
    "id": "BZA_BENZ_CIRCLE",
    "name": "BENZ CIRCLE",
    "landmark": "Benz Circle Flyover Column 14 Service Bay",
    "zone": "Vijayawada Central",
    "lat": 16.4973,
    "lng": 80.6551,
    "mapsQuery": "Benz Circle, Vijayawada, Andhra Pradesh",
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_TIME_HOSPITAL",
        "distanceM": 480,
        "walkingTimeMin": 6,
        "directions": "Walk west 480m along Bandar road service lane to Time Hospital"
      },
      {
        "toStopId": "BZA_NOVOTEL",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Cross over to Novotel Varun Inox intersection"
      },
      {
        "toStopId": "BZA_BHANUNAGAR_SIGNAL",
        "distanceM": 450,
        "walkingTimeMin": 5,
        "directions": "Walk north-east toward Bhanunagar Signal bus bay"
      },
      {
        "toStopId": "BZA_CHUTTUGUNTA_SIGNAL",
        "distanceM": 520,
        "walkingTimeMin": 6,
        "directions": "Walk north down Ring Road to Chuttugunta Signal"
      },
      {
        "toStopId": "BZA_NIRMALA_CONVENT",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk 380m north along MG road to Nirmala Convent shelter"
      },
      {
        "toStopId": "BZA_STELLA_COLLEGE",
        "distanceM": 500,
        "walkingTimeMin": 6,
        "directions": "Walk north up road toward Stella College"
      }
    ]
  },
  "BZA_DV_MANOR": {
    "id": "BZA_DV_MANOR",
    "name": "DV MANOR (MG ROAD)",
    "landmark": "Hotel DV Manor bus shelter",
    "zone": "Vijayawada Central",
    "lat": 16.503,
    "lng": 80.645,
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_TIME_HOSPITAL",
        "distanceM": 420,
        "walkingTimeMin": 5,
        "directions": "Walk east along Bandar road to Time Hospital"
      },
      {
        "toStopId": "BZA_PVP_MALL",
        "distanceM": 300,
        "walkingTimeMin": 4,
        "directions": "Walk west 300m directly to PVP Mall"
      },
      {
        "toStopId": "BZA_KANDARI_HOTEL",
        "distanceM": 220,
        "walkingTimeMin": 3,
        "directions": "Walk 220m to Kandari Hotel (Fortune Murali Park)"
      }
    ]
  },
  "BZA_PVP_MALL": {
    "id": "BZA_PVP_MALL",
    "name": "PVP MALL (MG ROAD)",
    "landmark": "PVP Square Mall main gate",
    "zone": "Vijayawada Central",
    "lat": 16.504,
    "lng": 80.642,
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_DV_MANOR",
        "distanceM": 300,
        "walkingTimeMin": 4,
        "directions": "Walk east to DV Manor"
      },
      {
        "toStopId": "BZA_DIMPLE_BAR",
        "distanceM": 250,
        "walkingTimeMin": 3,
        "directions": "Walk west to Dimple Bar Labbipet"
      }
    ]
  },
  "BZA_NOVOTEL": {
    "id": "BZA_NOVOTEL",
    "name": "NOVOTEL HOTEL",
    "landmark": "Novotel Hotel & Varun Inox intersection",
    "zone": "Vijayawada Central",
    "lat": 16.4995,
    "lng": 80.658,
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_BENZ_CIRCLE",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk west down service slip road to Benz Circle"
      },
      {
        "toStopId": "BZA_SWEET_MAGIC_MAHANADU",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk north toward Sweet Magic Mahanadu signal"
      }
    ]
  },
  "BZA_POWER_ONE_MALL": {
    "id": "BZA_POWER_ONE_MALL",
    "name": "POWER ONE MALL",
    "landmark": "Power One Mall bus bay",
    "zone": "Vijayawada Central",
    "lat": 16.5005,
    "lng": 80.652,
    "corridor": "Bandar Road Express",
    "walkingConnections": [
      {
        "toStopId": "BZA_TIME_HOSPITAL",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk west to Time Hospital"
      },
      {
        "toStopId": "BZA_BENZ_CIRCLE",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk east toward Benz Circle underpass"
      }
    ]
  },
  "BZA_OLD_CHECK_POST": {
    "id": "BZA_OLD_CHECK_POST",
    "name": "OLD CHECK POST CENTER(AUTO NAGAR GATE)",
    "landmark": "Auto Nagar Gate Old Check Post",
    "zone": "Vijayawada East",
    "lat": 16.493,
    "lng": 80.662,
    "corridor": "Auto Nagar-Kanuru",
    "walkingConnections": [
      {
        "toStopId": "BZA_AUTONAGAR_GATE",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk north into Auto Nagar Gate Patamata"
      },
      {
        "toStopId": "BZA_TIME_HOSPITAL",
        "distanceM": 950,
        "walkingTimeMin": 12,
        "directions": "Walk northwest along highway service lane"
      }
    ]
  },
  "BZA_AUTONAGAR_GATE": {
    "id": "BZA_AUTONAGAR_GATE",
    "name": "AUTONAGAR GATE (PATAMATA)",
    "landmark": "Patamata Auto Nagar Arch",
    "zone": "Vijayawada East",
    "lat": 16.495,
    "lng": 80.6635,
    "corridor": "Auto Nagar-Kanuru",
    "walkingConnections": [
      {
        "toStopId": "BZA_OLD_CHECK_POST",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk south to Old Check Post"
      },
      {
        "toStopId": "BZA_HIGH_SCHOOL_PATAMATA",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk west to High School Road Patamata"
      }
    ]
  },
  "BZA_PATAMATA_CENTER": {
    "id": "BZA_PATAMATA_CENTER",
    "name": "PATAMATA CENTER",
    "landmark": "Patamata Center Signal",
    "zone": "Vijayawada East",
    "lat": 16.4935,
    "lng": 80.659,
    "corridor": "Patamata-Bandar",
    "walkingConnections": [
      {
        "toStopId": "BZA_NTR_CIRCLE_PATAMATA",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk east down main road to NTR Circle"
      },
      {
        "toStopId": "BZA_HIGH_SCHOOL_PATAMATA",
        "distanceM": 380,
        "walkingTimeMin": 5,
        "directions": "Walk north to High School Road"
      }
    ]
  },
  "BZA_NTR_CIRCLE_PATAMATA": {
    "id": "BZA_NTR_CIRCLE_PATAMATA",
    "name": "NTR CIRCLE (PATAMATA)",
    "landmark": "NTR Statue Island, Patamata",
    "zone": "Vijayawada East",
    "lat": 16.494,
    "lng": 80.661,
    "corridor": "Patamata-Bandar",
    "walkingConnections": [
      {
        "toStopId": "BZA_PATAMATA_CENTER",
        "distanceM": 320,
        "walkingTimeMin": 4,
        "directions": "Walk west to Patamata Center"
      },
      {
        "toStopId": "BZA_EENADU_PATAMATA",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk north to Eenadu office Patamata"
      }
    ]
  },
  "TNL_VADLAMUDI_X": {
    "id": "TNL_VADLAMUDI_X",
    "name": "Vadlamudi X Road",
    "landmark": "Near Vignan University Arch / Highway intersection",
    "zone": "Tenali North",
    "lat": 16.2248,
    "lng": 80.5594,
    "mapsQuery": "Vadlamudi Cross Road, Chebrolu, Andhra Pradesh",
    "corridor": "Tenali-Chebrolu-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_CHINNARAVURI_PARK",
        "distanceM": 350,
        "walkingTimeMin": 4,
        "directions": "Walk north along highway to Chinnaravuri Park bus bay"
      },
      {
        "toStopId": "TNL_SAIBABA_TEMPLE",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk east down Main Road toward Sai Baba Temple shelter"
      },
      {
        "toStopId": "TNL_JAGARLAMUDI",
        "distanceM": 600,
        "walkingTimeMin": 8,
        "directions": "Head north-west down canal road to Jagarlamudi"
      }
    ]
  },
  "TNL_JAGARLAMUDI": {
    "id": "TNL_JAGARLAMUDI",
    "name": "Jagarlamudi",
    "landmark": "Jagarlamudi Center",
    "zone": "Tenali North",
    "lat": 16.241,
    "lng": 80.568,
    "corridor": "Tenali-Chebrolu-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_VADLAMUDI_X",
        "distanceM": 600,
        "walkingTimeMin": 8,
        "directions": "Walk south-east to Vadlamudi X Road cross"
      },
      {
        "toStopId": "TNL_ANGALAKUDURU",
        "distanceM": 650,
        "walkingTimeMin": 8,
        "directions": "Walk northeast towards Angalakuduru junction"
      }
    ]
  },
  "TNL_ANGALAKUDURU": {
    "id": "TNL_ANGALAKUDURU",
    "name": "Angalakuduru",
    "landmark": "Angalakuduru Bridge Center",
    "zone": "Tenali North",
    "lat": 16.244,
    "lng": 80.573,
    "corridor": "Tenali-Chebrolu-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_JAGARLAMUDI",
        "distanceM": 650,
        "walkingTimeMin": 8,
        "directions": "Walk southwest to Jagarlamudi"
      },
      {
        "toStopId": "TNL_CHENCHUPETA",
        "distanceM": 750,
        "walkingTimeMin": 9,
        "directions": "Walk east along road into Chenchupeta"
      }
    ]
  },
  "TNL_CHENCHUPETA": {
    "id": "TNL_CHENCHUPETA",
    "name": "Chenchupeta",
    "landmark": "Chenchupet Center near Vijaya Bank",
    "zone": "Tenali Central",
    "lat": 16.247,
    "lng": 80.641,
    "corridor": "Tenali Town-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_BUS_STAND",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk south along main market road to Tenali Bus Stand"
      },
      {
        "toStopId": "TNL_KOTHAVANTHENA",
        "distanceM": 500,
        "walkingTimeMin": 6,
        "directions": "Walk south-west to KothaVanthana bridge"
      }
    ]
  },
  "TNL_BUS_STAND": {
    "id": "TNL_BUS_STAND",
    "name": "Tenali Bus stand",
    "landmark": "Tenali RTC Bus Station Out-gate",
    "zone": "Tenali Central",
    "lat": 16.2415,
    "lng": 80.6355,
    "corridor": "Tenali Town-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_CHENCHUPETA",
        "distanceM": 550,
        "walkingTimeMin": 7,
        "directions": "Walk north to Chenchupeta"
      },
      {
        "toStopId": "TNL_SAIBABA_TEMPLE",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk east down Main Road to Sai Baba Temple"
      }
    ]
  },
  "TNL_SAIBABA_TEMPLE": {
    "id": "TNL_SAIBABA_TEMPLE",
    "name": "Sai Baba Temple (Main Road)",
    "landmark": "Sri Shirdi Sai Baba Temple Gate",
    "zone": "Tenali Central",
    "lat": 16.2425,
    "lng": 80.639,
    "corridor": "Tenali Town-Campus",
    "walkingConnections": [
      {
        "toStopId": "TNL_BUS_STAND",
        "distanceM": 400,
        "walkingTimeMin": 5,
        "directions": "Walk west to Tenali Bus Stand"
      },
      {
        "toStopId": "TNL_KOTHAVANTHENA",
        "distanceM": 450,
        "walkingTimeMin": 6,
        "directions": "Walk north to KothaVanthana"
      }
    ]
  }
},

  // Official 62 Routes (Vijayawada V-1..V-34, Tenali TN-1..TN-4, Guntur G-1..G-24)
  routes: [
  {
    "routeId": "V-1",
    "routeName": "Route V-1: Time Hospital - Auto Nagar Express",
    "busNumber": "AP 16 TY 4001",
    "driverName": "SUNNY BABU",
    "driverPhone": "+91 94413 92938",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_TIME_HOSPITAL",
        "stopName": "TIME HOSPITAL",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_CHOWDHARY_PETA",
        "stopName": "CHOWDHARY PETA",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_POWER_ONE_MALL",
        "stopName": "POWER ONE MALL",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_OLD_CHECK_POST",
        "stopName": "OLD CHECK POST CENTER(AUTO NAGAR GATE)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "V-2",
    "routeName": "Route V-2: Machavaram - Eluru Road Direct",
    "busNumber": "AP 16 TY 4002",
    "driverName": "Y.KIRAN",
    "driverPhone": "+91 99598 25734",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_MACHAVARAM_DOWN",
        "stopName": "MACHAVARAM DOWN",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_MACHAVARAM_TEMPLE",
        "stopName": "MACHAVARAM ANJANEYA SWAMY TEMPLE",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_SRR_CVR_COLLEGE",
        "stopName": "SRR and CVR COLLEGE",
        "time": "07:34 AM",
        "minutesFromMidnight": 454
      },
      {
        "stopId": "BZA_MARUTHI_NAGAR",
        "stopName": "MARUTHI NAGAR (ELURU ROAD)",
        "time": "07:36 AM",
        "minutesFromMidnight": 456
      },
      {
        "stopId": "BZA_SITHARAMA_PURAM",
        "stopName": "SITHARAMA PURAM",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_KOTHAVANTHENA",
        "stopName": "KOTHAVANTHENA CENTER",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      },
      {
        "stopId": "BZA_VIJAYA_TALKIES",
        "stopName": "VIJAYA TALKIES (ELURU ROAD)",
        "time": "07:44 AM",
        "minutesFromMidnight": 464
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "V-3",
    "routeName": "Route V-3: Penamaluru - Poranki Corridor",
    "busNumber": "AP 16 TY 4003",
    "driverName": "S.RAMESH",
    "driverPhone": "+91 81870 44766",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_PENAMALURU_CENTER",
        "stopName": "PENAMALURU CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_PRIYA_PORANKI",
        "stopName": "PRIYA (PORANKI)",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_RAMAPURAM_PORANKI",
        "stopName": "RAMAPURAM COLONY(PORANKI)",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_PORANKI_CENTER",
        "stopName": "PORANKI CENTER",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:20 AM",
    "campusArrivalMinutes": 500
  },
  {
    "routeId": "V-4",
    "routeName": "Route V-4: Gannavaram Highway Express",
    "busNumber": "AP 16 TY 4004",
    "driverName": "B.PRAVEEN KUMAR",
    "driverPhone": "+91 81858 77795",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_ATHUKURU_BUNK",
        "stopName": "ATHUKURU PETROL BUNK",
        "time": "06:55 AM",
        "minutesFromMidnight": 415
      },
      {
        "stopId": "BZA_AVUTUPALLI",
        "stopName": "AVUTUPALLI( GANNAVARAM)",
        "time": "07:00 AM",
        "minutesFromMidnight": 420
      },
      {
        "stopId": "BZA_GANNAVARAM",
        "stopName": "GANNAVARAM",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "BZA_VENKATESWARA_THEATRE",
        "stopName": "VENKATESWARA THEATRE(GANNAVARAM)",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "BZA_BHUDDAVARAM",
        "stopName": "BHUDDAVARAM BUS STOP(GANNAVARAM)",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "BZA_KESARAPALLI",
        "stopName": "KESARAPALLI BYPASS",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "BZA_GUDAVALLI",
        "stopName": "GUDAVALLI",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      }
    ],
    "campusArrival": "08:15 AM",
    "campusArrivalMinutes": 495
  },
  {
    "routeId": "V-5",
    "routeName": "Route V-5: Agiripalli - Nunna Shuttle",
    "busNumber": "AP 16 TY 4005",
    "driverName": "P.RAVI KUMAR",
    "driverPhone": "+91 93475 99599",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_AGIRIPALLI",
        "stopName": "AGIRIPALLI",
        "time": "07:00 AM",
        "minutesFromMidnight": 420
      },
      {
        "stopId": "BZA_SURAMPALLI",
        "stopName": "SURAMPALLI",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "BZA_NUNNA",
        "stopName": "NUNNA",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "BZA_NUNNA_DMART",
        "stopName": "NUNNA DMART",
        "time": "07:22 AM",
        "minutesFromMidnight": 442
      },
      {
        "stopId": "BZA_PAYAKAPURAM_PS",
        "stopName": "PAYAKAPURAM POLICE STATION",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_PRAKASH_NAGAR",
        "stopName": "PRAKASH NAGAR (NEAR SING NAGAR)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-6",
    "routeName": "Route V-6: Gunadala - Chuttugunta Ring",
    "busNumber": "AP 16 TY 4006",
    "driverName": "SP.VIJAY KUMAR",
    "driverPhone": "+91 96765 99397",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_GUNADALA_ESI",
        "stopName": "GUNADALA ESI BUS STOP",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_GUNADALA_VANTHENA",
        "stopName": "GUNADALA VANTHENA",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_GUNADALA_CENTER",
        "stopName": "GUNADALA CENTER",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_PADAVALAREVU",
        "stopName": "PADAVALAREVU(GUNADALA)",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_MADHURANAGAR_VANTHENA",
        "stopName": "MADHURANAGAR VANTHENA",
        "time": "07:39 AM",
        "minutesFromMidnight": 459
      },
      {
        "stopId": "BZA_BHANUNAGAR_SIGNAL",
        "stopName": "BHANUNAGAR SIGNAL",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "BZA_CHUTTUGUNTA_SIGNAL",
        "stopName": "CHUTTUGUNTA SIGNAL",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "V-7",
    "routeName": "Route V-7: Kondapalli - Gollapudi Express",
    "busNumber": "AP 16 TY 4007",
    "driverName": "SK.MOULALI",
    "driverPhone": "+91 95539 69860",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_AP_HML_ROAD",
        "stopName": "AP HML Road",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "BZA_KONDAPALLI",
        "stopName": "KONDAPALLI",
        "time": "07:12 AM",
        "minutesFromMidnight": 432
      },
      {
        "stopId": "BZA_KILLA_ROAD",
        "stopName": "KILLA ROAD(KONDAPALLI)",
        "time": "07:12 AM",
        "minutesFromMidnight": 432
      },
      {
        "stopId": "BZA_B_COLONY",
        "stopName": "B Colony(KONDAPALLI)",
        "time": "07:13 AM",
        "minutesFromMidnight": 433
      },
      {
        "stopId": "BZA_A_COLONY",
        "stopName": "A Colony (KONDAPALLI)",
        "time": "07:18 AM",
        "minutesFromMidnight": 438
      },
      {
        "stopId": "BZA_THUMMALAPALEM",
        "stopName": "THUMMALAPALEM",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "BZA_KAJI_PETA",
        "stopName": "KAJI PETA",
        "time": "07:27 AM",
        "minutesFromMidnight": 447
      },
      {
        "stopId": "BZA_GUNTUPALLI",
        "stopName": "GUNTUPALLI",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_AYYAPPA_GOLLAPUDI",
        "stopName": "AYYAPPA SWAMY TEMPLE GOLLAPUDI",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-8",
    "routeName": "Route V-8: Vidhyadharapuram - Bhavanipuram",
    "busNumber": "AP 16 TY 4008",
    "driverName": "E.YAKOBU",
    "driverPhone": "+91 90141 77592",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_VIDHYADHARAPURAM_WORKSHOP",
        "stopName": "VIDHYADHARAPURAM RTC WORK SHOP ROAD",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_S_CONVENSION",
        "stopName": "S Convension(BHAVANI PURAM)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_CHURCH_CENTER_BHAVANI",
        "stopName": "CHURCH CENTER (BHAVANIPURAM)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_HB_COLONY",
        "stopName": "HB COLONY (BHAVANIPURAM)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_GOLLAPUDI_MARKET",
        "stopName": "GOLLAPUDI MARKET YARD",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      },
      {
        "stopId": "BZA_HIGH_SCHOOL_GOLLAPUDI",
        "stopName": "HIGH SCHOOL GOLLAPUDI",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-9",
    "routeName": "Route V-9: Siddhartha College - Pushpa Hotel",
    "busNumber": "AP 16 TY 4009",
    "driverName": "B.SRINIVASA RAO",
    "driverPhone": "+91 90141 36597",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_AMMA_KALYANAMANDAPAM",
        "stopName": "AMMA KALYANAMANDAPAM (SUNNAPUBATTI CENTER)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_PB_SIDDHARTHA",
        "stopName": "PB SIDDHARTHA COLLEGE",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_JAMMI_CHETTU",
        "stopName": "JAMMI CHETTU CENTER",
        "time": "07:36 AM",
        "minutesFromMidnight": 456
      },
      {
        "stopId": "BZA_MADHU_GARDEN",
        "stopName": "MADHU GARDEN",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      },
      {
        "stopId": "BZA_PUSHPA_HOTEL",
        "stopName": "PUSHPA HOTEL",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "V-10",
    "routeName": "Route V-10: Sitara - Chitti Nagar Link",
    "busNumber": "AP 16 TY 4010",
    "driverName": "J.SURESH",
    "driverPhone": "+91 91606 64702",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_SITARA_CENTER",
        "stopName": "SITARA CENTER",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "BZA_KABELA_CENTER",
        "stopName": "KABELA CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_MILK_PROJECT",
        "stopName": "MILK PROJECT(CHITTI NAGER)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_SAI_RAM_THEATRE",
        "stopName": "SAI RAM THEATRE",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_KL_RAO_PARK",
        "stopName": "K L Rao Park (CHITTI NAGER)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_CHITTI_NAGAR",
        "stopName": "CHITTI NAGAR",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_CHITTINAGAR_CENTER",
        "stopName": "CHITTINAGAR Center",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "BZA_MYLU_RAI_GOLLAPUDI",
        "stopName": "MYLU RAI CENTRE (GOLLAPUDU)",
        "time": "07:55 AM",
        "minutesFromMidnight": 475
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "V-11",
    "routeName": "Route V-11: Ramavarappadu Ring Fast Track",
    "busNumber": "AP 16 TY 4011",
    "driverName": "BANDI SRINIVASA RAO",
    "driverPhone": "+91 98494 69414",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_RAMAVARAPPADU_CENTER",
        "stopName": "RAMAVARAPPADU CERNTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_RAMAVARAPPADU_HYUNDAI",
        "stopName": "RAMAVARAPPADU (HUNDAI SHOW ROOM)",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_RAMAVARAPPADU_RING",
        "stopName": "RAMAVARAPPADU RING",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "V-12",
    "routeName": "Route V-12: Autonagar Gate - Patamata",
    "busNumber": "AP 16 TY 4012",
    "driverName": "G.NARASIMHA RAO NAIK",
    "driverPhone": "+91 89856 69932",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_AUTONAGAR_TERMINAL",
        "stopName": "AUTONAGAR TERMINAL",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_AUTONAGAR_GATE",
        "stopName": "AUTONAGAR GATE (PATAMATA)",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_HIGH_SCHOOL_PATAMATA",
        "stopName": "HIGH SCHOOL ROAD (PATAMATA)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:20 AM",
    "campusArrivalMinutes": 500
  },
  {
    "routeId": "V-13",
    "routeName": "Route V-13: Patamata Center - NTR Circle",
    "busNumber": "AP 16 TY 4013",
    "driverName": "S.YEDUKONDALU",
    "driverPhone": "+91 94943 97407",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_PATAMATA_CENTER",
        "stopName": "PATAMATA CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_NTR_CIRCLE_PATAMATA",
        "stopName": "NTR CIRCLE (PATAMATA)",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_EENADU_PATAMATA",
        "stopName": "EENADU (PATAMATA)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:20 AM",
    "campusArrivalMinutes": 500
  },
  {
    "routeId": "V-14",
    "routeName": "Route V-14: Mahanadu Road - Gurunanak Colony",
    "busNumber": "AP 16 TY 4014",
    "driverName": "P.VIJAY KUMAR",
    "driverPhone": "+91 89191 86339",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_MAHANADU_ROAD",
        "stopName": "MAHANADU ROAD",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_NAC_KALYANA",
        "stopName": "NAC KALYANAMANDAPAM",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_GURUNANAK_COLONY",
        "stopName": "GURUNANAK COLONY",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_FUNTIME_ROAD",
        "stopName": "FUNTIME ROAD (GURUNANAK COLONY)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:23 AM",
    "campusArrivalMinutes": 503
  },
  {
    "routeId": "V-15",
    "routeName": "Route V-15: Bandar Road - DV Manor - PVP Mall",
    "busNumber": "AP 16 TY 4015",
    "driverName": "A.RAMA KRISHNA",
    "driverPhone": "+91 98851 69009",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_KALYAN_JEWELLERS",
        "stopName": "KALYAN JEWELLERES (BANDAR ROAD)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_RADIO_STATION",
        "stopName": "RADIO STATION (BANDAR ROAD)",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_INDIRA_GANDHI_STADIUM",
        "stopName": "INDIRA GANDHI MUNICIPAL STADIUM",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_DIMPLE_BAR",
        "stopName": "DIMPLE BAR (LABBIPET)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_PVP_MALL",
        "stopName": "PVP MALL (MG ROAD)",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_KANDARI_HOTEL",
        "stopName": "KANDARI HOTEL ( FORTUNE MURALI PARK)",
        "time": "07:39 AM",
        "minutesFromMidnight": 459
      },
      {
        "stopId": "BZA_DV_MANOR",
        "stopName": "DV MANOR (MG ROAD)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_PT_QUARTERS",
        "stopName": "P and T QUARTERS (BANDAR ROAD)",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      },
      {
        "stopId": "BZA_VARUN_MOTORS",
        "stopName": "VARUN MOTORS (M G ROAD)",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "V-16",
    "routeName": "Route V-16: One Town - KR Market",
    "busNumber": "AP 16 TY 4016",
    "driverName": "B.VENKATESWARA RAO",
    "driverPhone": "+91 99080 39738",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_BANGARAIAH_KOTTU",
        "stopName": "BANGARAIAH KOTTU CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_KBN_COLLEGE",
        "stopName": "KBN COLLEGE(ONE TOWN)",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_KOTHAPETA_FISH_MARKET",
        "stopName": "KOTHAPETA FISH MARKET",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_PANJA_CENTER",
        "stopName": "PANJA CENTER",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_KR_MARKET",
        "stopName": "KR MARKET",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-17",
    "routeName": "Route V-17: Tadepalli - Vundavalli - Mangalagiri",
    "busNumber": "AP 16 TY 4017",
    "driverName": "D.RAJESH",
    "driverPhone": "+91 91216 57698",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_TADEPALLI_PETROL_BUNK",
        "stopName": "TADEPALLI PETROL BUNK",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_JAGAN_HOME",
        "stopName": "JAGAN HOME (TADAPALLI)",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "BZA_VUNDAVALLI_CENTER",
        "stopName": "VUNDAVALLI CENTER",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      },
      {
        "stopId": "BZA_NULAKAPETA",
        "stopName": "NULAKAPETA",
        "time": "07:55 AM",
        "minutesFromMidnight": 475
      },
      {
        "stopId": "BZA_DOLASNAGAR",
        "stopName": "DOLASNAGAR",
        "time": "08:00 AM",
        "minutesFromMidnight": 480
      },
      {
        "stopId": "BZA_MANGALAGIRI_OLD_BUS_STAND",
        "stopName": "MANGALAGIRI OLD BUS STAND",
        "time": "08:10 AM",
        "minutesFromMidnight": 490
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "V-18",
    "routeName": "Route V-18: VR Siddhartha - Kamaiah Thopu",
    "busNumber": "AP 16 TY 4018",
    "driverName": "D.SRINIVASA RAO",
    "driverPhone": "+91 90142 45466",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_VR_SIDDHARTHA",
        "stopName": "VR SIDDHARTHA ENG COLLEGE",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_KAMAIAH_THOPU",
        "stopName": "KAMAIAH THOPU CENTER",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      }
    ],
    "campusArrival": "08:16 AM",
    "campusArrivalMinutes": 496
  },
  {
    "routeId": "V-19",
    "routeName": "Route V-19: Government Press - BRTS Road",
    "busNumber": "AP 16 TY 4019",
    "driverName": "N.PRASAD BABU",
    "driverPhone": "+91 98668 20867",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_GOVERNMENT_PRESS",
        "stopName": "GOVERNMENT PRESS",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_SBI_MUTAYALAMPADU",
        "stopName": "SBI MUTAYALAMPADU",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_FOOD_JUNCTION",
        "stopName": "FOOD JUNCTION (BRTS ROAD)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_BABU_RAO_MEDA",
        "stopName": "BABU RAO MEDA (FOOD JUNCTION)",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_SARADA_COLLEGE",
        "stopName": "SARADA COLLEGE (SN PURAM)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-20",
    "routeName": "Route V-20: Nidamanuru - Prasadampadu",
    "busNumber": "AP 16 TY 4020",
    "driverName": "A.AYYAPPA",
    "driverPhone": "+91 93981 67382",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_NIDAMANURU",
        "stopName": "NIDAMANURU",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_ENIKEPADU",
        "stopName": "ENIKEPADU",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_SCR_CENTER",
        "stopName": "SCR CENTER(PRASADAM PADU)",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      },
      {
        "stopId": "BZA_PRASADAMPADU",
        "stopName": "PRASADAMPADU (TOYOTA)",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "BZA_BALLEM_VAARI",
        "stopName": "BALLEM VAARI VEEDI(RAMAVAPADU)",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "V-21",
    "routeName": "Route V-21: Vijayawada Bus Stand - Krishna Lanka",
    "busNumber": "AP 16 TY 4021",
    "driverName": "A.VEERAIAH",
    "driverPhone": "+91 93473 47331",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_BUS_STAND",
        "stopName": "VIJAYAWADA BUS STAND",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_KRISHNA_LANKA_PS",
        "stopName": "KRISHNA LANKA POLICE STATION",
        "time": "07:31 AM",
        "minutesFromMidnight": 451
      },
      {
        "stopId": "BZA_KRISHNA_LANKA",
        "stopName": "KRISHNA LANKA",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_VARADHI_DOWN",
        "stopName": "VARADHI (DOWN)",
        "time": "07:36 AM",
        "minutesFromMidnight": 456
      },
      {
        "stopId": "BZA_MANIPAL_HOSPITAL",
        "stopName": "MANIPAL HOSPITAL",
        "time": "07:41 AM",
        "minutesFromMidnight": 461
      },
      {
        "stopId": "BZA_TADEPALLI",
        "stopName": "TADEPALLI",
        "time": "07:43 AM",
        "minutesFromMidnight": 463
      },
      {
        "stopId": "BZA_KOLANUKONDA",
        "stopName": "KOLANUKONDA",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      },
      {
        "stopId": "BZA_KURAGALLU",
        "stopName": "KURAGALLU",
        "time": "08:35 AM",
        "minutesFromMidnight": 515
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "V-23",
    "routeName": "Route V-23: Tadigadapa - Pappula Mill Express",
    "busNumber": "AP 16 TY 4023",
    "driverName": "K.RAMESH",
    "driverPhone": "+91 80748 97577",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_TADIGADAPA_CENTER",
        "stopName": "TADIGADAPA CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_PAPPULA_MILL",
        "stopName": "PAPPULA MILL CENTER (BANDAR ROAD)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:16 AM",
    "campusArrivalMinutes": 496
  },
  {
    "routeId": "V-24",
    "routeName": "Route V-24: Pipula Road - Singh Nagar",
    "busNumber": "AP 16 TY 4024",
    "driverName": "G.VARA PRASAD",
    "driverPhone": "+91 70361 31001",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_PIPULAROAD",
        "stopName": "PIPULAROAD CENTER",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_SAI_BABA_PIPULA",
        "stopName": "SAI BABA TEMPLE PIPULA ROAD",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_SINGH_NAGAR_TEMPLE",
        "stopName": "SINGH NAGAR SAI BABA TEMPLE",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "V-30",
    "routeName": "Route V-30: Currency Nagar - Novotel",
    "busNumber": "AP 16 TY 4030",
    "driverName": "D.RAMA KRISHNA",
    "driverPhone": "+91 70955 47056",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_CURRENCY_NAGAR",
        "stopName": "CURRENCY NAGAR",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_AYUSH_HOSPITAL",
        "stopName": "AYUSH HOSPITAL",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "BZA_NEW_GOVT_HOSPITAL",
        "stopName": "NEW GOVT HOSPITAL",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "BZA_SWEET_MAGIC_MAHANADU",
        "stopName": "SWEET MAGIC MAHANADU SIGNAL",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_NOVOTEL",
        "stopName": "NOVOTEL HOTEL",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      }
    ],
    "campusArrival": "08:21 AM",
    "campusArrivalMinutes": 501
  },
  {
    "routeId": "V-31",
    "routeName": "Route V-31: ITI College - Benz Circle",
    "busNumber": "AP 16 TY 4031",
    "driverName": "K.SRINIVASA RAO",
    "driverPhone": "+91 91604 23560",
    "city": "Vijayawada",
    "capacity": 55,
    "stops": [
      {
        "stopId": "BZA_ITI_COLLEGE",
        "stopName": "ITI COLLEGE BUS STOP",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "BZA_MC_DONALDS_RAMESH",
        "stopName": "Mc DONALDS (RAMESH HOSPITAL)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "BZA_STELLA_COLLEGE",
        "stopName": "STELLA COLLEGE",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "BZA_NIRMALA_CONVENT",
        "stopName": "NIRMALA CONVENT BUS STOP",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      },
      {
        "stopId": "BZA_BENZ_CIRCLE",
        "stopName": "BENZ CIRCLE",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "TN-1",
    "routeName": "Route TN-1: Vadlamudi - Angalakuduru - Chenchupeta",
    "busNumber": "AP39 WH 0352",
    "driverName": "Mr V Sudheer",
    "driverPhone": "+91 95024 41274",
    "city": "Tenali",
    "capacity": 55,
    "stops": [
      {
        "stopId": "TNL_VADLAMUDI_X",
        "stopName": "Vadlamudi X Road",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "TNL_JAGARLAMUDI",
        "stopName": "Jagarlamudi",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "TNL_ANGALAKUDURU",
        "stopName": "Angalakuduru",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "TNL_SULTHANABAD",
        "stopName": "Sulthanabad",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "TNL_CHENCHUPETA",
        "stopName": "Chenchupeta",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "TNL_NANDIVELUGU",
        "stopName": "Nandivelugu",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "TNL_THUMMAPUDI",
        "stopName": "Thummapudi",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      }
    ],
    "campusArrival": "08:16 AM",
    "campusArrivalMinutes": 496
  },
  {
    "routeId": "TN-2",
    "routeName": "Route TN-2: Sai Baba Temple - Tenali Bus Stand",
    "busNumber": "AP39 UH 9613",
    "driverName": "Mr P Andand Babu",
    "driverPhone": "+91 90522 76465",
    "city": "Tenali",
    "capacity": 55,
    "stops": [
      {
        "stopId": "TNL_SAIBABA_TEMPLE",
        "stopName": "Sai Baba Temple",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "TNL_BUS_STAND",
        "stopName": "Tenali Bus stand",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "TNL_DUGGIRALA",
        "stopName": "Duggirala",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "TNL_RAVINDRAPADU",
        "stopName": "Ravindrapadu",
        "time": "07:55 AM",
        "minutesFromMidnight": 475
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "TN-3",
    "routeName": "Route TN-3: Chinnaravuri Park - KothaVanthana",
    "busNumber": "AP39 UM 2725",
    "driverName": "Mr Salam",
    "driverPhone": "+91 95509 31109",
    "city": "Tenali",
    "capacity": 55,
    "stops": [
      {
        "stopId": "TNL_CHINNARAVURI_PARK",
        "stopName": "Chinnaravuri Park",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "TNL_ANJANEYA_TEMPLE",
        "stopName": "Anjaneyaswamy Temple",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "TNL_BILLAL_HOTEL",
        "stopName": "Billal Hotel",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "TNL_KOTHAVANTHENA",
        "stopName": "KothaVanthana",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "TNL_DUGGIRALA",
        "stopName": "Duggirala",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "TN-4",
    "routeName": "Route TN-4: Sivaji Chowk - Duggirala - Mangalagiri",
    "busNumber": "AP39 UM 2726",
    "driverName": "Mr Narendra",
    "driverPhone": "+91 83330 56369",
    "city": "Tenali",
    "capacity": 55,
    "stops": [
      {
        "stopId": "TNL_SIVAJI_CHOWK",
        "stopName": "Sivaji Chowk",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "TNL_MYTHRI_HOSPITAL",
        "stopName": "Mythri Hospial",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "TNL_CHAKALI_CHERUVU",
        "stopName": "Chakali Cheruvu",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "TNL_LAKSHMI_THEATER",
        "stopName": "Lakshmi Theater",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "TNL_KATIVARAM",
        "stopName": "Kativaram",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "G-1",
    "routeName": "Route G-1: SVN Colony - Mouraya Convention",
    "busNumber": "AP39 WG 9908",
    "driverName": "Mr. P Nagaraju",
    "driverPhone": "+91 99595 53119",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_SVN_COLONY",
        "stopName": "SVN Colony",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_MOURAYA_CONVENTION",
        "stopName": "MOURAYA CONVENTION",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "G-2",
    "routeName": "Route G-2: Spencers - Rajendra Nagar - JKC",
    "busNumber": "AP39 UK 4004",
    "driverName": "Mr. Ch Murali",
    "driverPhone": "+91 99492 74624",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_SPENCERS",
        "stopName": "Spencers",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_VIJETHA",
        "stopName": "Vijetha",
        "time": "07:37 AM",
        "minutesFromMidnight": 457
      },
      {
        "stopId": "GNT_RAJENDRA_NAGAR",
        "stopName": "Rajendra Nagar 2nd Line",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_HANUMAIAH",
        "stopName": "Hanumaiah Company",
        "time": "07:43 AM",
        "minutesFromMidnight": 463
      },
      {
        "stopId": "GNT_JKC_ROAD",
        "stopName": "JKC College Road",
        "time": "07:47 AM",
        "minutesFromMidnight": 467
      },
      {
        "stopId": "GNT_RTO_OFFICE",
        "stopName": "RTO Office",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-3",
    "routeName": "Route G-3: AC College - Nazz Center - S Convention",
    "busNumber": "AP39 Y 8487",
    "driverName": "Mr. P Prasanth",
    "driverPhone": "+91 96663 08862",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_AC_COLLEGE",
        "stopName": "AC College",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "GNT_NAZZ_CENTER",
        "stopName": "Nazz Center",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_BASAVAPUNNAIAH",
        "stopName": "Basavapunnaiah Hospital",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_S_CONVENTION",
        "stopName": "S Convention",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "GNT_KAKANI",
        "stopName": "Kakani",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      }
    ],
    "campusArrival": "08:20 AM",
    "campusArrivalMinutes": 500
  },
  {
    "routeId": "G-4",
    "routeName": "Route G-4: Perecharla - Housing Board - Military Canteen",
    "busNumber": "AP39 UJ 0164",
    "driverName": "Mr. G Manoj",
    "driverPhone": "+91 93982 53693",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_PERECHARLA",
        "stopName": "Perecharla",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "GNT_HOUSING_BOARD",
        "stopName": "Housing Board (Janatha Bazar)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_NGO_COLONY",
        "stopName": "NGO Colony",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_MILITARY_CANTEEN",
        "stopName": "Military Canteen",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "G-5",
    "routeName": "Route G-5: Adapa Bazar - Lorry Stand - Etukur",
    "busNumber": "AP39 UK 4009",
    "driverName": "Mr. B Venkaeswara Rao",
    "driverPhone": "+91 88853 73281",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_ADAPA_BAZAR",
        "stopName": "Adapa Bazar",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "GNT_NALLA_CHERUVU",
        "stopName": "Nalla Cheruvu (zero Line)",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_LORRY_STAND",
        "stopName": "Lorry Stand",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_BOMMALA_CENTER",
        "stopName": "Bommala Center",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_ETUKUR_BYPASS",
        "stopName": "Etukur Bypass",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "G-6",
    "routeName": "Route G-6: Pedapalakaluru - Vignan - JKC College",
    "busNumber": "AP39 UG 6458",
    "driverName": "Mr. P srinivasa Rao",
    "driverPhone": "+91 96760 38239",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_PEDAPALAKALURU",
        "stopName": "Pedapalakaluru",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "GNT_VIGNAN_COLLEGE",
        "stopName": "Vignan college",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "GNT_RATNAGIRI_NAGAR",
        "stopName": "Ratnagiri Nagar",
        "time": "07:17 AM",
        "minutesFromMidnight": 437
      },
      {
        "stopId": "GNT_CURRENT_OFFICE",
        "stopName": "Current Office",
        "time": "07:19 AM",
        "minutesFromMidnight": 439
      },
      {
        "stopId": "GNT_JKC_COLLEGE",
        "stopName": "JKC College",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      }
    ],
    "campusArrival": "08:16 AM",
    "campusArrivalMinutes": 496
  },
  {
    "routeId": "G-7",
    "routeName": "Route G-7: Lodge Center - Mutyalareddy Nagar",
    "busNumber": "AP39 UK 4003",
    "driverName": "Mr. N Manohar",
    "driverPhone": "+91 84989 62176",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_LODGE_CENTER",
        "stopName": "Lodge Center",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_MUTYALAREDDY_NAGAR",
        "stopName": "Mutyalareddy Nagar",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-8",
    "routeName": "Route G-8: Ponnuru - Narakoduru - Budampadu",
    "busNumber": "AP39 WG 9907",
    "driverName": "Mr. Ch Venkateswara Rao",
    "driverPhone": "+91 73866 76626",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_PONNURU",
        "stopName": "Ponnuru",
        "time": "07:00 AM",
        "minutesFromMidnight": 420
      },
      {
        "stopId": "GNT_VELLALURU",
        "stopName": "Vellaluru",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "GNT_MANCHALA",
        "stopName": "Manchala",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "GNT_NARAKODURU",
        "stopName": "Narakoduru",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "GNT_BUDAMPADU",
        "stopName": "Budampadu",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "G-9",
    "routeName": "Route G-9: Vidya Nagar 1st Line Direct",
    "busNumber": "AP39 WH 0343",
    "driverName": "Mr. Somasekhar",
    "driverPhone": "+91 99124 49369",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_VIDYANAGAR_1ST",
        "stopName": "Vidya Nagar 1st Line",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      }
    ],
    "campusArrival": "08:15 AM",
    "campusArrivalMinutes": 495
  },
  {
    "routeId": "G-10",
    "routeName": "Route G-10: Bakers Fun - KFC - Reliance Lakshmipuram",
    "busNumber": "AP39 UJ 6194",
    "driverName": "Mr. V Mannaiah",
    "driverPhone": "+91 99499 30473",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_BAKERS_FUN",
        "stopName": "Bakers Fun",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_KFC",
        "stopName": "KFC",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_RELIANCE",
        "stopName": "Reliance",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_HOLLYWOOD",
        "stopName": "Hollywood, Bolywood",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      }
    ],
    "campusArrival": "08:20 AM",
    "campusArrivalMinutes": 500
  },
  {
    "routeId": "G-11",
    "routeName": "Route G-11: Medikonduru - MBTS - Gujjanagundla",
    "busNumber": "AP39 UG 3061",
    "driverName": "Mr. Venu Babu",
    "driverPhone": "+91 95504 02909",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_MEDIKONDURU",
        "stopName": "Medikonduru",
        "time": "07:10 AM",
        "minutesFromMidnight": 430
      },
      {
        "stopId": "GNT_MBTS_COLLEGE",
        "stopName": "MBTS College",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "GNT_CHALLAVARIPALEM",
        "stopName": "Challavaripalem",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_GUJJANAGUNDLA",
        "stopName": "Gujjanagundla",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "G-12",
    "routeName": "Route G-12: Swamy Theater - Pattabhipuram - Ushodaya",
    "busNumber": "AP39 WG 9887",
    "driverName": "Mr. N Pitchaiah",
    "driverPhone": "+91 90308 46777",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_SWAMY_THEATER",
        "stopName": "Swamy Theater",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "GNT_PATTABHIPURAM",
        "stopName": "Pattabhipuram",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_STHAMBALAGARUVU",
        "stopName": "Sthambalagaruvu",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_USHODAYA",
        "stopName": "Ushodaya",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-13",
    "routeName": "Route G-13: NTR Circle - Bus Stand - Bridge Down",
    "busNumber": "AP39 WG 9901",
    "driverName": "Mr. B Syam Babu",
    "driverPhone": "+91 91545 07046",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_NTR_CIRCLE",
        "stopName": "NTR Circle (Bus stand)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_BUS_STAND",
        "stopName": "Bus Stand",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      },
      {
        "stopId": "GNT_BRIDGE_DOWN",
        "stopName": "Bridge Down",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "G-14",
    "routeName": "Route G-14: Saibaba Road - Anjaneyaswamy Temple - Laam",
    "busNumber": "AP39 UG 6460",
    "driverName": "Mr. Y Venkata Rao",
    "driverPhone": "+91 96188 41334",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_SAIBABA_ROAD",
        "stopName": "Saibaba Road",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_ANJANEYASWAMY",
        "stopName": "Anjaneyaswamy Temple",
        "time": "07:38 AM",
        "minutesFromMidnight": 458
      },
      {
        "stopId": "GNT_HUSSAINMANDIR",
        "stopName": "Hussainmandir",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "GNT_LAAM",
        "stopName": "Laam",
        "time": "07:55 AM",
        "minutesFromMidnight": 475
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "G-15",
    "routeName": "Route G-15: Ayyappaswamy Temple - Ande Silks Relief",
    "busNumber": "AP39 WH 0347",
    "driverName": "Mr. N Sankar Rao",
    "driverPhone": "+91 99485 31133",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_AYYAPPASWAMY",
        "stopName": "Ayyappaswamy Temple",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_GARDENS_SIGNAL",
        "stopName": "Gardens Signal",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_SITARAMAIAH_SCHOOL",
        "stopName": "Sitaramaiah High School",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_ANDE_SILK",
        "stopName": "Ande Silks",
        "time": "07:42 AM",
        "minutesFromMidnight": 462
      }
    ],
    "campusArrival": "08:15 AM",
    "campusArrivalMinutes": 495
  },
  {
    "routeId": "G-16",
    "routeName": "Route G-16: Koritepadu - LVR Club - Nagaralu",
    "busNumber": "AP39 WG 9884",
    "driverName": "Mr. K Suresh",
    "driverPhone": "+91 99663 40412",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_KORITEPADU",
        "stopName": "Koritepadu",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_LVR_CLUB",
        "stopName": "LVR Club",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_PRIYA_GARDENS",
        "stopName": "Priya Gardens",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_NAGARALU",
        "stopName": "Nagaralu",
        "time": "07:43 AM",
        "minutesFromMidnight": 463
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-17",
    "routeName": "Route G-17: Housing Board - At Agraharam - Collector Office",
    "busNumber": "AP39 UG 3064",
    "driverName": "Mr. M Moshe",
    "driverPhone": "+91 99598 09292",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_HOUSING_BOARD",
        "stopName": "Housing Board",
        "time": "07:15 AM",
        "minutesFromMidnight": 435
      },
      {
        "stopId": "GNT_AT_AGRAHARAM",
        "stopName": "At Agraharam",
        "time": "07:20 AM",
        "minutesFromMidnight": 440
      },
      {
        "stopId": "GNT_MG_COLLEGE",
        "stopName": "M G College",
        "time": "07:25 AM",
        "minutesFromMidnight": 445
      },
      {
        "stopId": "GNT_COLLECTOR_OFFICE",
        "stopName": "Collector Office",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      }
    ],
    "campusArrival": "08:18 AM",
    "campusArrivalMinutes": 498
  },
  {
    "routeId": "G-18",
    "routeName": "Route G-18: Amaravathi Center - Thadikonda - Parimi",
    "busNumber": "AP39 UJ 6192",
    "driverName": "Mr. Sk Azaruddin",
    "driverPhone": "+91 96665 73727",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_AMARAVATHI_CENTER",
        "stopName": "Amaravathi Center",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_MUSEAM",
        "stopName": "Museam",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_AMARAVATHI_BUS_STAND",
        "stopName": "Amaravathi Bus Stand",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_THADIKONDA_X",
        "stopName": "Thadikonda X Road",
        "time": "08:13 AM",
        "minutesFromMidnight": 493
      },
      {
        "stopId": "GNT_THADIKONDA",
        "stopName": "Thadikonda",
        "time": "08:15 AM",
        "minutesFromMidnight": 495
      },
      {
        "stopId": "GNT_PARIMI",
        "stopName": "Parimi",
        "time": "08:20 AM",
        "minutesFromMidnight": 500
      }
    ],
    "campusArrival": "08:28 AM",
    "campusArrivalMinutes": 508
  },
  {
    "routeId": "G-19",
    "routeName": "Route G-19: Vasavi Complex - Inner Ring Road YSR Statue",
    "busNumber": "AP39 UK 4705",
    "driverName": "Mr. N Srinivasulu",
    "driverPhone": "+91 99630 17889",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_VASAVI_COMPLEX",
        "stopName": "Vasavi Complex",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_RELIANCE_BUNK",
        "stopName": "Reliance Petrol Bunk",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_INNER_RING_YSR",
        "stopName": "Inner Ring Road (Ysr Statue)",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-20",
    "routeName": "Route G-20: Sangadigunta - Anandhpeta",
    "busNumber": "AP39 WH 0353",
    "driverName": "Mr. T Venkateswara Rao",
    "driverPhone": "+91 98492 18392",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_SANGADIGUNTA",
        "stopName": "Sangadigunta",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_ANANDHPETA",
        "stopName": "Anandhpeta",
        "time": "07:33 AM",
        "minutesFromMidnight": 453
      },
      {
        "stopId": "GNT_NTR_CIRCLE",
        "stopName": "NTR Circle (Bus stand)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:22 AM",
    "campusArrivalMinutes": 502
  },
  {
    "routeId": "G-21",
    "routeName": "Route G-21: Mirchi Yard - Palm Springs - Old Bus Stand",
    "busNumber": "AP39 UK 4007",
    "driverName": "Mr. B Raju",
    "driverPhone": "+91 75692 50375",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_MIRCHI_YARD",
        "stopName": "Mirchi Yard",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_SRI_RAM_NAGAR",
        "stopName": "Sri Ram Nagar",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_ITC",
        "stopName": "ITC",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_PALM_SPRINGS",
        "stopName": "Palm Springs",
        "time": "07:45 AM",
        "minutesFromMidnight": 465
      },
      {
        "stopId": "GNT_OLD_BUS_STAND",
        "stopName": "Old Bus Stand",
        "time": "07:55 AM",
        "minutesFromMidnight": 475
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "G-22",
    "routeName": "Route G-22: Nalanda Nagar - Chalapathi Grounds - ITC Hotel",
    "busNumber": "AP39 UG 3059",
    "driverName": "Mr. Sk Karim Basha",
    "driverPhone": "+91 89854 30725",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_NALANDA_NAGAR",
        "stopName": "Nalanda Nagar",
        "time": "07:30 AM",
        "minutesFromMidnight": 450
      },
      {
        "stopId": "GNT_CHALAPATHI_GROUNDS",
        "stopName": "Chalapathi Grounds",
        "time": "07:32 AM",
        "minutesFromMidnight": 452
      },
      {
        "stopId": "GNT_WELCOME_HOTEL_ITC",
        "stopName": "ITC (Welcome Hotel)",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  },
  {
    "routeId": "G-23",
    "routeName": "Route G-23: Lodge Center - Ala Hospital - Gorantla",
    "busNumber": "AP39 UG 3063",
    "driverName": "Mr. Y Nagaraju",
    "driverPhone": "+91 70758 27887",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_LODGE_CENTER",
        "stopName": "Lodge Center",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_ALA_HOSPITAL",
        "stopName": "Ala Hospital",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      },
      {
        "stopId": "GNT_GORANTLA",
        "stopName": "Gorantla",
        "time": "07:50 AM",
        "minutesFromMidnight": 470
      }
    ],
    "campusArrival": "08:25 AM",
    "campusArrivalMinutes": 505
  },
  {
    "routeId": "G-24",
    "routeName": "Route G-24: Vijaya Digitals - Chillies Inner Ring",
    "busNumber": "AP39 WG 9890",
    "driverName": "Mr. K Vinod",
    "driverPhone": "+91 97051 42108",
    "city": "Guntur",
    "capacity": 55,
    "stops": [
      {
        "stopId": "GNT_VIJAYA_DIGITALS",
        "stopName": "Vijaya Digitals",
        "time": "07:35 AM",
        "minutesFromMidnight": 455
      },
      {
        "stopId": "GNT_CHILLIS",
        "stopName": "Chillis",
        "time": "07:40 AM",
        "minutesFromMidnight": 460
      }
    ],
    "campusArrival": "08:24 AM",
    "campusArrivalMinutes": 504
  }
],

  // Emergency Shared Campus Auto & Shuttle Pools
  sharedTransitPools: [
  {
    "id": "POOL_GNT_CHUTTUGUNTA",
    "name": "Chuttugunta Shared Student Cruiser",
    "type": "SRM AP Student Auto-Pool",
    "vehicle": "Force Trax / 7-Seater Auto",
    "departureFreq": "Every 7 minutes",
    "fareEstimate": "\u20b935 per student",
    "nearestHub": "Chuttugunta Circle",
    "dropLocation": "SRM AP Campus Gate 2",
    "etaCampusMin": 32,
    "contact": "+91 94412 88410 (Chuttugunta Union)"
  },
  {
    "id": "POOL_BZA_BENZ_CIRCLE",
    "name": "Benz Circle Amaravati Shuttle Pool",
    "type": "Shared Campus Maxi-Cab",
    "vehicle": "Tata Winger AC",
    "departureFreq": "Every 10 minutes",
    "fareEstimate": "\u20b945 per student",
    "nearestHub": "Benz Circle Pillar 14",
    "dropLocation": "SRM AP Admin Block",
    "etaCampusMin": 28,
    "contact": "+91 98488 22100 (Vijayawada Desk)"
  },
  {
    "id": "POOL_TNL_VADLAMUDI",
    "name": "Vadlamudi Campus Auto Stand",
    "type": "Fixed Fare Shared Auto",
    "vehicle": "Piaggio Ape 6-Seater",
    "departureFreq": "Continuous on 4 passengers",
    "fareEstimate": "\u20b930 per student",
    "nearestHub": "Vadlamudi X Road",
    "dropLocation": "SRM AP Neerukonda Gate",
    "etaCampusMin": 30,
    "contact": "+91 99631 00412 (Tenali Corridor Stand)"
  }
],

  // Official Transport Desk & Contacts
  contacts: {
  "transportHelpdesk": "+91 863 234 3000",
  "transportHead": "Mr. B. N. Raju (Transport Manager): +91 94907 88100",
  "controlRoomWhatsapp": "+91 94401 23999",
  "campusSecurityGate1": "+91 863 234 3111",
  "academicDeansOffice": "dean.academics@srmap.edu.in"
}
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = (typeof window !== 'undefined' ? window : globalThis).CATCHUP_DATA;
}


// Site data for DJS Antariksh website

export type ModelStagePreset = "rembrandt" | "portrait" | "upfront" | "soft"

/**
 * Optional per-model tuning for the shared 3D viewer. Models exported through
 * gltfpack's material palette can lose sensible metalness/roughness values; these
 * knobs correct that at runtime without touching the GLB or its textures.
 */
export interface ModelLightingProfile {
  /** Multiplier for material.metalness (multiplied again by the metallic-roughness map). */
  metalnessScale?: number
  /** Multiplier for material.roughness. */
  roughnessScale?: number
  /** Strength of environment reflections for the model's materials. */
  envMapIntensity?: number
  /** KHR_materials_specular specular intensity override. */
  specularIntensity?: number
  /** Clamp specularColor channels down to this value (1 = physically sensible). */
  specularColorClamp?: number
  /** Override Stage's light rig intensity (default 0.5). */
  stageIntensity?: number
  /** Override Stage's light rig preset (default "rembrandt"). */
  stagePreset?: ModelStagePreset
  /** Add a cool rim + warm fill light to define the silhouette. */
  rimLight?: boolean
}

export interface RoverIteration {
  id: string
  name: string
  generation: number
  year: string
  modelPath: string
  leftSpecs: string[]
  rightSpecs: string[]
  rotation?: [number, number, number]
  position?: [number, number, number]
  scale?: [number, number, number] | number
  lighting?: ModelLightingProfile
}

export interface DroneIteration {
  id: string
  name: string
  prototype: string
  year: string
  modelPath: string
  leftSpecs: string[]
  rightSpecs: string[]
  rotation?: [number, number, number]
  position?: [number, number, number]
  scale?: [number, number, number] | number
  lighting?: ModelLightingProfile
}

export interface TeamMember {
  id: string
  name: string
  role: string
  department?: string
  image: string
  level: "captain" | "lead" | "department"
  linkedin?: string
}

export interface Competition {
  id: string
  name: string
  shortName: string
  location: string
  rank: string
  year: string
  image: string
  description: string
}

export interface Achievement {
  id: string
  title: string
  year: string
  rank: string
  rankLabel: "rank" | "runner up"
  badge: string
  caption: string
  award?: string
  image: string
  // Set when object-fit: cover would crop people or text out of a 4:3 card
  imageFit?: "contain"
  imagePosition?: string
}

export interface Sponsor {
  id: string
  name: string
  logo: string
  tier: "platinum" | "gold" | "silver"
  url: string
}

// Rover Data
export const roverData: RoverIteration[] = [
  {
    id: "Avyaan",
    name: "Avyaan",
    generation: 4,
    year: "2025-2026",
    modelPath: "/models/avyaan-web.glb",
    leftSpecs: ["Weight: 65 kg", "1140mm X 885mm", "ZED2i, Intel Stereo camera, Logitech camera", "Max speed: 1.0 m/s"],
    rightSpecs: ["Four Wheel Independent Steering System", "Can climb inclination upto 60 degree", "5-DOF robotic arm", "Double-Ackermann, Spot Turn and Crabbing Motion", "On-board Spectrometer"],
    rotation: [0, -Math.PI / 2, 0], // Spun -90 degrees horizontally (adjusted to face viewer)
    position: [0, 0, 0],
    scale: 1,
  },
  {
    id: "Vidyaan",
    name: "Vidyaan",
    generation: 3,
    year: "2024-2025",
    modelPath: "/models/vidyaan-optimized.glb",
    leftSpecs: ["Weight: 65 kg", "1140mm X 885mm", "ZED2i, Intel Depth camera, Logitech camera", "Max speed: 1.0 m/s"],
    rightSpecs: [
      "Double-Rocker Suspension System",
      "Differential drive",
      "Can climb inclination upto 60 degree",
      "On-board Science lab",
      "6-DOF robotic arm",
    ],
  },
  {
    id: "Abhyaan",
    name: "Abhyaan",
    generation: 2,
    year: "2023-2024",
    modelPath: "/models/abhyan-optimized.glb",
    leftSpecs: ["Weight: 59 kg", "1056.83mm X 816.6mm", "ZED2, Intel Depth camera, Logitech camera", "Max speed: 1.0 m/s"],
    rightSpecs: ["Double-Rocker Suspension System", "Can climb inclination upto 60 degree", "On-board Science lab", "Robotic Arm Integration"],
    // This gltfpack export collapsed into mostly fully-metallic palette
    // materials with no normal maps, so it read dark under the shared city HDRI.
    lighting: {
      metalnessScale: 0.35,
      envMapIntensity: 1.6,
      specularIntensity: 0.8,
      specularColorClamp: 1,
      stageIntensity: 0.75,
      stagePreset: "soft",
      rimLight: true,
    },
  },
  {
    id: "Prayaan",
    name: "Prayaan",
    generation: 1,
    year: "2022-2023",
    modelPath: "/models/prayan-optimized.glb",
    leftSpecs: ["Weight: 70.4 kg", "1040.911mm X 1143.984mm", "ZED2, Intel Depth camera, Logitech camera", "Max speed: 1.0 m/s"],
    rightSpecs: ["Rocker-Bogie suspension", "Can climb inclination upto 60 degree", "On-board Science lab", "Robotic Arm Integration"],
    rotation: [0, Math.PI, 0], // Spun 180 degrees horizontally
    position: [0, 0, 0],
    scale: 1,
  },
]

// Drone Data
export const droneData: DroneIteration[] = [
  {
    id: "Agneyaan",
    name: "Agneyaan",
    prototype: "GEN 4",
    year: "2026-2027",
    modelPath: "/models/agneyaan-draco.glb",
    leftSpecs: [
      "2300kv BLDC motors",
      "Carbon-fiber (CF) rods",
      "3300mAh battery",
      "5\" props",
      "GPS module",
    ],
    rightSpecs: [
      "Precision altitude control",
      "Adaptive flight stability",
      "Autonomous flight capabilities",
      "Dynamic flight control",
      "Precision payload deployment",
      "High-resolution aerial imaging",
    ],
    rotation: [-Math.PI / 12, 0, Math.PI / 6],
    position: [0, 0, 0],
    scale: 1,
    lighting: {
      metalnessScale: 0.6,
      roughnessScale: 0.85,
      envMapIntensity: 1.5,
      stageIntensity: 1.3,
      stagePreset: "soft",
      rimLight: true,
    },
  },
  {

    id: "Akshayaan",
    name: "Akshayaan",
    prototype: "GEN 3",
    year: "2025-2026",
    modelPath: "/models/akshayaan-compressed.glb",
    leftSpecs: [
      "2300kv BLDC motors",
      "Carbon-fiber (CF) rods",
      "3300mAh battery",
      "5\" props",
      "GPS module",
    ],
    rightSpecs: [
      "Flight Time - 15 minutes",
      "Wider field of view",
      "Range: 2 - 3 kilometres",
      "Deadcat frame",
    ],
    rotation: [-Math.PI / 4, Math.PI, Math.PI / 2], // Spun 90 degrees Z axis, tilted 45 deg X
    position: [0, 0, 0],
    scale: 1,
  },
  {
    id: "Nabhyaan",
    name: "Nabhyaan",
    prototype: "GEN 2",
    year: "2024-2025",
    modelPath: "/models/nabhyaan.glb",
    leftSpecs: [
      "10\" Propellers",
      "8000mAh battery",
      "Raspberry Pi onboard",
      "GPS",
    ],
    rightSpecs: [
      "Logitech camera",
      "Onboard logging",
      "Range: 2 - 3 kilometres",
      "Electronic Speed Controller",
      "H-frame configuration",
    ],
    rotation: [Math.PI, Math.PI * 1.5, Math.PI * 1.2], // Spun -90 degrees horizontally, tilted 45 deg X
    position: [0, 0, 0],
    scale: 1,
  },
  {
    id: "Jatayu",
    name: "Jatayu",
    prototype: "GEN 1",
    year: "2023-2024",
    modelPath: "/models/jatayu_compressed.glb",
    leftSpecs: [
      "10\" quad",
      "950kv BLDC motors",
      "8000mAh battery",
      "Analog camera",
      "GPS",
    ],
    rightSpecs: [
      "Flight Time - 15 minutes",
      "Range - 2-3 kilometres",
      "Plus frame configuration",
      "Tilt-wing mechanism",
    ],
    rotation: [Math.PI / 4, Math.PI, Math.PI / 2], // Rotated 45 deg X to match Akshayaan's style
    position: [0, 0, 0],
    scale: 1,
  },
]

// Team Data
export const teamDataByYear: Record<string, TeamMember[]> = {
  "2026-2027": [
    { id: "vidit", name: "Vidit Thakkar", role: "Captain", level: "captain", image: "/images_of_team_members/2026-2027/Vidit_Thakkar.webp", linkedin: "https://www.linkedin.com/in/vidit-thakkar-a929ba310/" },
    { id: "varun", name: "Varun Danturi", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2026-2027/Varun_Danturi.webp", linkedin: "https://www.linkedin.com/in/var-d007/" },
    { id: "milee", name: "Milee Dugar", role: "Team Manager", level: "lead", image: "/images_of_team_members/2026-2027/Milee_Dugar.webp", linkedin: "https://www.linkedin.com/in/milee-dugar-b55149314/" },
    { id: "romir", name: "Romir Naik", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2026-2027/Romir_Naik.webp", linkedin: "https://www.linkedin.com/in/romir-naik-11552233b" },
    { id: "vihaan", name: "Vihaan Raut", role: "Electronics Head", level: "department", image: "/images_of_team_members/2026-2027/Vihaan_Raut.webp", linkedin: "https://www.linkedin.com/in/vihaan-raut/" },
    { id: "kuvam", name: "Kuvam Moitra", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2026-2027/Kuvam_Moitra.webp", linkedin: "https://www.linkedin.com/in/kuvam-moitra-ab2495247/" },
    { id: "nihaal", name: "Nihaal Bhanushali", role: "Coding Head", level: "department", image: "/images_of_team_members/2026-2027/Nihaal_Bhanushali.webp", linkedin: "https://www.linkedin.com/in/nihaal-bhanushali-a1a22832b/" },
    { id: "manav", name: "Manav Gandhi", role: "Science Head", level: "department", image: "/images_of_team_members/2026-2027/Manav_Gandhi.webp", linkedin: "https://www.linkedin.com/in/manav-gandhi-b2b439318/" },
    { id: "riddhi", name: "Riddhi Jain", role: "Marketing & Management Head", level: "department", image: "/images_of_team_members/2026-2027/Riddhi_Jain.webp", linkedin: "https://www.linkedin.com/in/riddhi-jain-bb3838246/" },
    { id: "tushar", name: "Tushar Hodage", role: "Integrations Head", level: "department", image: "/images_of_team_members/2026-2027/Tushar_Hodage.webp", linkedin: "https://www.linkedin.com/in/tushar-hodage-5ba93b30a/" },
    { id: "amogh", name: "Amogh Chakravarthi", role: "Integrations Head", level: "department", image: "/images_of_team_members/2026-2027/Amogh_Chakravarthi.webp", linkedin: "https://www.linkedin.com/in/amogh-chakravarthi-616a2637a/" },
  ],
  "2025-2026": [
    { id: "kashyap", name: "Kashyap Dattani", role: "Captain", level: "captain", image: "/images_of_team_members/2025-2026/Kashyap_Dattani.webp", linkedin: "https://www.linkedin.com/in/kashyap-dattani-a75b7b288/" },
    { id: "meet", name: "Meet Shah", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2025-2026/Meet_Shah.webp", linkedin: "https://www.linkedin.com/in/meet-shah-70522a2b5/" },
    { id: "tanvi", name: "Tanvi Gupte", role: "Team Manager", level: "lead", image: "/images_of_team_members/2025-2026/Tanvi_gupte.webp", linkedin: "https://www.linkedin.com/in/tanvi-gupte-aa1a0a267/" },
    { id: "manav", name: "Manav Bosmiya", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2025-2026/Manav_Bosmiya.webp", linkedin: "https://www.linkedin.com/in/manav-bosmiya-4b8b91302/" },
    { id: "eeshan", name: "Eeshan Amdekar", role: "Electronics Head", level: "department", image: "/images_of_team_members/2025-2026/Eeshan_Amdekar.webp", linkedin: "https://www.linkedin.com/in/eeshan-amdekar-576a86304/" },
    { id: "shakthi", name: "Shakthi Ravishankar", role: "Electronics Head", level: "department", image: "/images_of_team_members/2025-2026/Shakthi_ravishankar.webp", linkedin: "https://www.linkedin.com/in/shakthi-ravishankar-82aa6a2b1/" },
    { id: "palash", name: "Palash Dhabalia", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2025-2026/Palash_Dhabalia.webp", linkedin: "https://www.linkedin.com/in/palash-dhabalia-9b8a52324/" },
    { id: "harsh", name: "Harsh Vasa", role: "Coding Head", level: "department", image: "/images_of_team_members/2025-2026/Harsh_Vasa.webp", linkedin: "https://www.linkedin.com/in/harsh-vasa-b0018821b/" },
    { id: "shreya", name: "Shreya Dalvi", role: "Science Head", level: "department", image: "/images_of_team_members/2025-2026/Shreya_Dalvi.webp", linkedin: "https://www.linkedin.com/in/shreya-dalvi-a724312b6/" },
    { id: "shaan", name: "Shaan Upadhyay", role: "Marketing & Management Head", level: "department", image: "/images_of_team_members/2025-2026/Shaan_Updhyay.webp", linkedin: "https://www.linkedin.com/in/shaan-upadhyay-220b56330/" },
    { id: "chaahat", name: "Chaahat Singh", role: "Marketing & Management Head", level: "department", image: "/images_of_team_members/2025-2026/Chahat_Singh.webp", linkedin: "https://www.linkedin.com/in/chaahatsingh600905/" },
    { id: "pranita", name: "Pranita Kakirde", role: "Integrations Head", level: "department", image: "/images_of_team_members/2025-2026/Pranita_Kakirde.webp", linkedin: "https://www.linkedin.com/in/pranita-kakirde-a48046309/" },
    { id: "om", name: "Om Bubna", role: "Integrations Head", level: "department", image: "/images_of_team_members/2025-2026/Om_Bubna.webp", linkedin: "https://www.linkedin.com/in/om-bubna-395b36283/" },
  ],
  "2024-2025": [
    { id: "shubham", name: "Shubham Vyas", role: "Captain", level: "captain", image: "/images_of_team_members/2024-2025/ShubhamVyas.webp", linkedin: "https://www.linkedin.com/in/shubham-vyas-4b738428b/" },
    { id: "spoorthi", name: "Spoorthi Shetty", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2024-2025/SpoorthiShetty.webp", linkedin: "https://www.linkedin.com/in/spoorthi-shetty-13b196323/" },
    { id: "krupali", name: "Krupali Furia", role: "Team Manager", level: "lead", image: "/images_of_team_members/2024-2025/KrupaliFuria.webp", linkedin: "https://www.linkedin.com/in/krupali-furia-0bb490289/" },
    { id: "rachit", name: "Rachit Garg", role: "Vice Captain & Science Head", level: "lead", image: "/images_of_team_members/2024-2025/RachitGarg.webp", linkedin: "https://www.linkedin.com/in/rachitgarg6326/" },
    { id: "janay", name: "Janay Asher", role: "Electronics Head", level: "department", image: "/images_of_team_members/2024-2025/JanayAsher.webp", linkedin: "https://www.linkedin.com/in/janay-asher-56a8551b0/" },
    { id: "subhrajyoti", name: "Subhrajyoti Meher", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2024-2025/SubhrajyotiMeher.webp" },
    { id: "atharv", name: "Atharv Mendhe", role: "Coding Head", level: "department", image: "/images_of_team_members/2024-2025/AtharvMendhe.webp", linkedin: "https://www.linkedin.com/in/atharv-mendhe-118442237/" },
    { id: "harsh", name: "Harsh Thakur", role: "Marketing Head", level: "department", image: "/images_of_team_members/2024-2025/HarshThakur.webp", linkedin: "https://www.linkedin.com/in/harsh-thakur-388982249/" },
    { id: "eshaan", name: "Eshaan Sawant", role: "Integrations Head", level: "department", image: "/images_of_team_members/2024-2025/EshaanSaawant.webp" },
    { id: "shraavya", name: "Shraavya Bharti", role: "Integrations Head", level: "department", image: "/images_of_team_members/2024-2025/ShraavyaBharti.webp", linkedin: "https://www.linkedin.com/in/shraavya-bharti-000a25250/" },
    { id: "aryan", name: "Aryan Singh", role: "Integrations Head (Aerosystem)", level: "department", image: "/images_of_team_members/2024-2025/AryanSingh.webp", linkedin: "https://www.linkedin.com/in/aryan-singh-348277299/" },
  ],
  "2023-2024": [
    { id: "ojas", name: "Ojas Chanakya", role: "Captain", level: "captain", image: "/images_of_team_members/2023-2024/OjasChanakya.webp", linkedin: "https://www.linkedin.com/in/ojas-chanakya-6833b8249/" },
    { id: "mann", name: "Mann Bhanushali", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2023-2024/MannBhanushali.webp", linkedin: "https://www.linkedin.com/in/innomer/" },
    { id: "vedica", name: "Vedica Bafna", role: "Team Manager", level: "lead", image: "/images_of_team_members/2023-2024/VedicaBafna.webp", linkedin: "https://www.linkedin.com/in/vedicabafna/" },
    { id: "chinmay", name: "Chinmay Gotarane", role: "Vice Captain & Mechanical Head", level: "lead", image: "/images_of_team_members/2023-2024/ChinmayGotarane.webp", linkedin: "https://www.linkedin.com/in/chinmay-gotarane-470b47232/" },
    { id: "aniruddh", name: "Aniruddh Viswanathan", role: "Electronics Head", level: "department", image: "/images_of_team_members/2023-2024/AniruddhViswanathan.webp", linkedin: "https://www.linkedin.com/in/aniruddh-viswanathan-32017b23b/" },
    { id: "chaitya", name: "Chaitya Shah", role: "Coding Head", level: "department", image: "/images_of_team_members/2023-2024/ChaityaShah.webp", linkedin: "https://www.linkedin.com/in/chaityas/" },
    { id: "divyam", name: "Divyam Dedhia", role: "Science Head", level: "department", image: "/images_of_team_members/2023-2024/DivyamDedhia.webp" },
    { id: "bhavyan", name: "Bhavyan Daiya", role: "Marketing Head", level: "department", image: "/images_of_team_members/2023-2024/BhavyanDaiya.webp", linkedin: "https://www.linkedin.com/in/bhavyan-daiya-648939241/" },
    { id: "meet", name: "Meet Chudasama", role: "Marketing Head", level: "department", image: "/images_of_team_members/2023-2024/MeetChudasama.webp", linkedin: "https://www.linkedin.com/in/meet-chudasama-19b318232/" },
    { id: "om", name: "Om Gabani", role: "Integration Head", level: "department", image: "/images_of_team_members/2023-2024/OmGabani.webp", linkedin: "https://www.linkedin.com/in/omgabani23/" },
    { id: "kashish", name: "Kashish Patni", role: "Integration Head", level: "department", image: "/images_of_team_members/2023-2024/KashishPatni.webp", linkedin: "https://www.linkedin.com/in/kashish-p-8a27aa22a/" },
  ],
  "2022-2023": [
    { id: "bhaumik", name: "Bhaumik Thakker", role: "Captain", level: "captain", image: "/images_of_team_members/2022-2023/BhaumikThakker.webp", linkedin: "https://www.linkedin.com/in/bhaumik-thakker/" },
    { id: "sanchit", name: "Sanchit Patel", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2022-2023/SanchitPatil.webp" },
    { id: "niharika", name: "Niharika Damodaran", role: "Team Manager", level: "lead", image: "/images_of_team_members/2022-2023/NiharikaDamodaran.webp", linkedin: "https://www.linkedin.com/in/niharika-damodaran/" },
    { id: "reuben", name: "Reuben Manjaly", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2022-2023/ReubenManjaly.webp", linkedin: "https://www.linkedin.com/in/reuben-manjaly-b18849254/" },
    { id: "anish", name: "Anish Koyande", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2022-2023/AnishKoyande.webp", linkedin: "https://www.linkedin.com/in/anish-koyande0512/" },
    { id: "vedangi", name: "Vedangi Gupte", role: "Electronics Head", level: "department", image: "/images_of_team_members/2022-2023/VedangiGupte.webp", linkedin: "https://www.linkedin.com/in/vedangi-gupte/" },
    { id: "taher", name: "Taher Kapadia", role: "Coding Head", level: "department", image: "/images_of_team_members/2022-2023/TaherKapadia.webp", linkedin: "https://www.linkedin.com/in/taherkapadia/" },
    { id: "ansh", name: "Ansh Shah", role: "Marketing Head", level: "department", image: "/images_of_team_members/2022-2023/AnshShah.webp" },
    { id: "krushang", name: "Krushang Vakil", role: "Integration Head", level: "department", image: "/images_of_team_members/2022-2023/KrushangVakil.webp", linkedin: "https://www.linkedin.com/in/vakilkrushang12/" },
    { id: "juhi", name: "Juhi Khare", role: "Science Head", level: "department", image: "/images_of_team_members/2022-2023/JuhiKhare.webp", linkedin: "https://www.linkedin.com/in/juhikhare87/" },
    { id: "jinay", name: "Jinay Shah", role: "Operations Head", level: "department", image: "/images_of_team_members/2022-2023/JinayShah.webp", linkedin: "https://www.linkedin.com/in/jinayshah2407/" },
  ],
  "2021-2022": [
    { id: "rutwik", name: "Rutwik Bhangale", role: "Captain", level: "captain", image: "/images_of_team_members/2021-2022/RutwikBhangale.webp", linkedin: "https://www.linkedin.com/in/rutwik-bhangale-5080331b2/" },
    { id: "sandeep", name: "Sandeep Jha", role: "Vice Captain", level: "lead", image: "/images_of_team_members/2021-2022/SandeepJala.webp" },
    { id: "yukti", name: "Yukti Shah", role: "Team Manager", level: "lead", image: "/images_of_team_members/2020-2021/yukti.webp", linkedin: "https://www.linkedin.com/in/yukti-shah-b203b11b2/" },
    { id: "vedant", name: "Vedant Singh", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2021-2022/VedantSingh.webp", linkedin: "https://www.linkedin.com/in/vedanthsingh/" },
    { id: "parshvi", name: "Parshvi Shah", role: "Electronics Head", level: "department", image: "/images_of_team_members/2021-2022/ParshviShah.webp" },
    { id: "jazib", name: "Jazib Dawre", role: "Coding Head", level: "department", image: "/images_of_team_members/2021-2022/JazibDawre.webp", linkedin: "https://www.linkedin.com/in/jazibdawre/" },
    { id: "darshan", name: "Darshan Mehta", role: "Marketing Head", level: "department", image: "/images_of_team_members/2021-2022/DarshanMehta.webp", linkedin: "https://www.linkedin.com/in/darshanmehta1712/" },
    { id: "vishal", name: "Vishal Umaria", role: "Science Head", level: "department", image: "/images_of_team_members/2021-2022/VishalUmaria.webp", linkedin: "https://www.linkedin.com/in/vishalumaria/" },
  ],
  "2020-2021": [
    { id: "rohit", name: "Rohit Kalkundre", role: "Captain", level: "captain", image: "/images_of_team_members/2020-2021/Rohit.webp", linkedin: "https://www.linkedin.com/in/rohit-kalkundre/" },
    { id: "vivekanand", name: "Vivekanand Sahu", role: "Vice Captain & Electronics Head", level: "lead", image: "/images_of_team_members/2020-2021/Vivekanand.webp", linkedin: "https://www.linkedin.com/in/vivekanand-sahu/" },
    { id: "omkar", name: "Omkar Malwade", role: "Team Manager", level: "lead", image: "/images_of_team_members/2020-2021/omkar.webp", linkedin: "https://www.linkedin.com/in/omkar-malwade-895296190/" },
    { id: "neel", name: "Neel Busa", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2020-2021/NeelBusa.webp", linkedin: "https://www.linkedin.com/in/neel-busa-b88620166/" },
    { id: "priyam", name: "Priyam Shah", role: "Mechanical Head", level: "department", image: "/images_of_team_members/2020-2021/priyam.webp", linkedin: "https://www.linkedin.com/in/priyam-shah-b1aa63189/" },
    { id: "nishi", name: "Nishi Modi", role: "Coding Head", level: "department", image: "/images_of_team_members/2020-2021/NishiModi.webp", linkedin: "https://www.linkedin.com/in/nishi-modi/" },
    { id: "shyamal", name: "Shyamal Oza", role: "Marketing Head", level: "department", image: "/images_of_team_members/2020-2021/ShyamalOza.webp", linkedin: "https://www.linkedin.com/in/shyamaloza/" },
    { id: "siddhant", name: "Siddhant Salvi", role: "Integration Head", level: "department", image: "/images_of_team_members/2020-2021/SiddhantSalvi.webp", linkedin: "https://www.linkedin.com/in/siddhantsalvi/" },
  ],
}

export const teamData = teamDataByYear["2025-2026"]

export const achievementsData: Achievement[] = [
  {
    id: "erc-onsite-2026",
    title: "5th Rank ERC On-Site 2026",
    year: "2026",
    rank: "5th",
    rankLabel: "rank",
    badge: "ERC 2026",
    caption: "European Rover Challenge On-Site",
    award: "Best Scientific Exploration",
    image: "/about_team_images/ERC_2026.webp",
  },
  {
    id: "irc-2026",
    title: "5th Rank IRC 2026",
    year: "2026",
    rank: "5th",
    rankLabel: "rank",
    badge: "IRC 2026",
    caption: "International Rover Challenge",
    award: "1st Place in the PIMA",
    image: "/about_team_images/IRC_2026.webp",
    imageFit: "contain",
  },
  {
    id: "erc-onsite-2025",
    title: "7th Rank ERC On-Site 2025",
    year: "2025",
    rank: "7th",
    rankLabel: "rank",
    badge: "ERC 2025",
    caption: "European Rover Challenge On-Site",
    image: "/about_team_images/ERC_2025_ACHIEVEMENTS.webp",
  },
  {
    id: "ircs-2025",
    title: "2nd Runner Up IRC 2025",
    year: "2025",
    rank: "2nd",
    rankLabel: "runner up",
    badge: "IRC 2025",
    caption: "International Rover Challenge Series",
    image: "/about_team_images/IRC_2025.webp",
  },
  {
    id: "erc-2024",
    title: "11th Rank ERC On-Site 2024",
    year: "2024",
    rank: "11th",
    rankLabel: "rank",
    badge: "ERC 2024",
    caption: "European Rover Challenge On-Site",
    image: "/aboutus_images/about3.webp",
  },
  {
    id: "isdc-2024",
    title: "1st Runner Up ISDC 2024",
    year: "2024",
    rank: "1st",
    rankLabel: "runner up",
    badge: "ISDC 2024",
    caption: "International Space Drone Challenge",
    image: "/about_team_images/ISDC_2024.webp",
    imageFit: "contain",
  },
  {
    id: "irc-2024",
    title: "2nd Runner Up IRC 2024",
    year: "2024",
    rank: "2nd",
    rankLabel: "runner up",
    badge: "IRC 2024",
    caption: "International Rover Challenge",
    image: "/about_team_images/IRC_2024.webp",
  },
  {
    id: "erc-remote-2023",
    title: "2nd Rank ERC Remote 2023",
    year: "2023",
    rank: "2nd",
    rankLabel: "rank",
    badge: "ERC Remote 2023",
    caption: "European Rover Challenge Remote",
    image: "/about_team_images/ERCremote_2023.webp",
  },
  {
    id: "erc-onsite-2023",
    title: "10th Rank ERC On-Site 2023",
    year: "2023",
    rank: "10th",
    rankLabel: "rank",
    badge: "ERC 2023",
    caption: "European Rover Challenge On-Site",
    image: "/about_team_images/ERConsite_2023.webp",
    imagePosition: "center 90%",
  },
  {
    id: "irc-2023",
    title: "8th Rank IRC 2023",
    year: "2023",
    rank: "8th",
    rankLabel: "rank",
    badge: "IRC 2023",
    caption: "International Rover Challenge",
    image: "/about_team_images/irc-2023.webp",
  },
  {
    id: "irdc-2022",
    title: "3rd Rank IRDC 2022",
    year: "2022",
    rank: "3rd",
    rankLabel: "rank",
    badge: "IRDC 2022",
    caption: "International Rover Design Challenge",
    image: "/about_team_images/IRDC.webp",
  },
  {
    id: "erc-remote-2022",
    title: "1st Rank ERC Remote 2022",
    year: "2022",
    rank: "1st",
    rankLabel: "rank",
    badge: "ERC Remote 2022",
    caption: "European Rover Challenge Remote",
    image: "/about_team_images/erc_remote_2022.webp",
  },
  {
    id: "erc-remote-2021",
    title: "1st Rank ERC Remote 2021",
    year: "2021",
    rank: "1st",
    rankLabel: "rank",
    badge: "ERC Remote 2021",
    caption: "European Rover Challenge Remote",
    image: "/about_team_images/erc_202.webp",
    imageFit: "contain",
  },
  {
    id: "ipasc-2021",
    title: "2nd Rank IPASC 2021",
    year: "2021",
    rank: "2nd",
    rankLabel: "rank",
    badge: "IPASC 2021",
    caption: "International Planetary Aerial Systems Challenge",
    image: "/about_team_images/2nd_IPASC.webp",
    imageFit: "contain",
  },
  {
    id: "imh-2020",
    title: "8th Rank International Mars Hackathon 2020",
    year: "2020",
    rank: "8th",
    rankLabel: "rank",
    badge: "IMH 2020",
    caption: "International Mars Hackathon",
    image: "/about_team_images/MarsHackathon.webp",
    imageFit: "contain",
  },
  {
    id: "erc-remote-2020",
    title: "3rd Rank ERC Remote 2020",
    year: "2020",
    rank: "3rd",
    rankLabel: "rank",
    badge: "ERC Remote 2020",
    caption: "European Rover Challenge Remote",
    image: "/about_team_images/erc_remote_3rrd.webp",
  },
]


// Sponsors Data
export const sponsorsData: Sponsor[] = [
  {
    id: "sponsor1",
    name: "Spectra Connectronics LLP",
    logo: "/sponsors2026/2_white.webp",
    tier: "platinum",
    url: "https://www.spectraconnectronics.com/",
  },
  {
    id: "sponsor2",
    name: "PCB Power",
    logo: "/sponsors2026/3_white.webp",
    tier: "platinum",
    url: "https://www.pcbpower.com/",
  },
  {
    id: "sponsor3",
    name: "Precise Fastners Pvt Ltd",
    logo: "/sponsors2026/4_white.webp",
    tier: "gold",
    url: "https://fastenerindia.com/",
  },
  {
    id: "sponsor4",
    name: " Shri Baghubhai Mafatlal Polytechnic",
    logo: "/sponsors2026/5_white.webp",
    tier: "gold",
    url: "",
  },
  {
    id: "sponsor5",
    name: "Tessract",
    logo: "/sponsors2026/6_white.webp",
    tier: "silver",
    url: "https://www.tesseract3d.com/?utm_source=google&utm_medium=cpc&utm_campaign=%7Bcampaignname%7D&utm_adgroup=%7Badgroupname%7D&utm_term=tesseract%203d%20printing&gad_source=1&gad_campaignid=22505696565&gbraid=0AAAAA9v6gXporjS-_l2yN4NDiiwo5oUrz&gclid=Cj0KCQiAgbnKBhDgARIsAGCDdldp4bbxa1ls09c5GRra4C-jBk09wABsQBocGHCssq5vxdZs0DRqWGoaAu21EALw_wcB",
  },
  {
    id: "sponsor6",
    name: "SNS Fabricators",
    logo: "/sponsors2026/7_white.webp",
    tier: "silver",
    url: "",
  },
]

export const sponsorsDataBottom: Sponsor[] = [
  {
    id: "sponsor1",
    name: "Spectra Connectronics LLP",
    logo: "/sponsors2026/2_bw_new.webp",
    tier: "platinum",
    url: "https://www.spectraconnectronics.com/",
  },
  {
    id: "sponsor2",
    name: "PCB Power",
    logo: "/sponsors2026/3.webp",
    tier: "platinum",
    url: "https://www.pcbpower.com/",
  },
  {
    id: "sponsor3",
    name: "Precise Fastners Pvt Ltd",
    logo: "/sponsors2026/4.webp",
    tier: "gold",
    url: "https://fastenerindia.com/",
  },
  {
    id: "sponsor5",
    name: "Tesseract",
    logo: "/sponsors2026/6.webp",
    tier: "silver",
    url: "https://www.tesseract3d.com/?utm_source=google&utm_medium=cpc&utm_campaign=%7Bcampaignname%7D&utm_adgroup=%7Badgroupname%7D&utm_term=tesseract%203d%20printing&gad_source=1&gad_campaignid=22505696565&gbraid=0AAAAA9v6gXporjS-_l2yN4NDiiwo5oUrz&gclid=Cj0KCQiAgbnKBhDgARIsAGCDdldp4bbxa1ls09c5GRra4C-jBk09wABsQBocGHCssq5vxdZs0DRqWGoaAu21EALw_wcB",
  },
  {
    id: "sponsor6",
    name: "SNS Fabricators",
    logo: "/sponsors2026/7_bw.webp",
    tier: "silver",
    url: "",
  },
]

// Department Data
export const departmentData = [
  {
    id: "coding",
    name: "Coding",
    description: "Control hub for operations, developing software for autonomous navigation, arm control, and real-time visualization via a custom GUI.",
    color: "#10B981",
  },
  {
    id: "electronics",
    name: "Electronics",
    description: "Oversees data acquisition, telemetry, and power. Ensures stable communication and provides regulated power via custom-designed PCBs.",
    color: "#3B82F6",
  },
  {
    id: "mechanical",
    name: "Mechanical",
    description: "Designs and builds the rover's structural systems—suspension, chassis, and robotic arm—ensuring reliability and performance.",
    color: "#F59E0B",
  },
  {
    id: "marketing",
    name: "Marketing & Management",
    description: "Secures resources for development while overseeing outreach and logistics.",
    color: "#8B5CF6",
  },
  {
    id: "science",
    name: "Science",
    description: "Conducts geological research on samples using instruments and cameras to investigate environmental conditions and biosignatures.",
    color: "#EC4899",
  },
]

// Videos Data
export const videosData = [
  {
    id: "irc-2027",
    title: "DJS Antariksh 2027",
    url: "https://www.youtube.com/embed/wD1_ds4zXk8",
    year: "2027",
  },
  {
    id: "erc-2026",
    title: "DJS Antariksh 2026",
    url: "https://www.youtube.com/embed/x4igTvvHhuU",
    year: "2026",
  },
  {
    id: "irc-2026",
    title: "DJS Antariksh 2026",
    url: "https://www.youtube.com/embed/OEYZWgZUsKU",
    year: "2026",
  },
  {
    id: "erc-2025",
    title: "DJS Antariksh 2025",
    url: "https://www.youtube.com/embed/3iWMzUXBsAk",
    year: "2025",
  },
  {
    id: "irc-2025",
    title: "DJS Antariksh 2025",
    url: "https://www.youtube.com/embed/HHPISYQ5EmY",
    year: "2025",
  },
  {
    id: "irc-2024",
    title: "DJS Antariksh 2024",
    url: "https://www.youtube.com/embed/-kD3rZAMYdg",
    year: "2024",
  },
];

// Instagram Posts
// Temporary placeholders from the About section. Field names match a Behold.so
// feed (id, mediaUrl, permalink, caption), so these can be replaced by the feed later.
// The carousel shows at most 6 posts.
export interface InstagramPost {
  id: string
  mediaUrl: string
  permalink: string
  caption: string
  alt: string
}

export const INSTAGRAM_HANDLE = "djs_antariksh"
export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/djs_antariksh/"

export const instagramPosts: InstagramPost[] = [
  {
    id: "ig-1",
    mediaUrl: "/instagram/erc 2026.webp",
    permalink: "https://www.instagram.com/p/DdHJwXZASXG/?knvt=MWZ3MDczOHY4YzV1dQ==",
    caption: "1st in India & Asia, 5th worldwide at ERC 2026.",
    alt: "DJS Antariksh at the European Rover Challenge 2026",
  },
  {
    id: "ig-2",
    mediaUrl: "/instagram/erc26 reel.webp",
    permalink: "https://www.instagram.com/reel/DgH3x4xtHPG/?bqrl=NTc4MTIwNjQ2YQ==",
    caption: "Bringing home the trophy from ERC 2026.",
    alt: "DJS Antariksh team at work in 2026",
  },
  {
    id: "ig-3",
    mediaUrl: "/instagram/testing photo dump 26.webp",
    permalink: "https://www.instagram.com/p/Dcf0pc4lz12/?jplx=MXFwMHp4dGxvaHVwaA==",
    caption: "Avyaan in testing — from workshop to marsyard.",
    alt: "DJS Antariksh at the European Rover Challenge 2025",
  },
  {
    id: "ig-4",
    mediaUrl: "/instagram/starwars post.webp",
    permalink: "https://www.instagram.com/p/DcSesfKF9ev/?lqvp=MTN1NHVrNTc1MWZwZg==",
    caption: "Meet the crew, straight out of a galaxy far away.",
    alt: "DJS Antariksh exhibition at the International Rover Challenge 2025",
  },
  {
    id: "ig-5",
    mediaUrl: "/instagram/irc.webp",
    permalink: "https://www.instagram.com/p/DUvY4_djPSq/?dmpr=MTB4eXE5YjBscjdjaA==",
    caption: "5th worldwide and Best PIMA Award at IRC 2026.",
    alt: "DJS Antariksh team members",
  },
  {
    id: "ig-6",
    mediaUrl: "/instagram/outreach.webp",
    permalink: "https://www.instagram.com/p/Daz9YVRDK4g/?gwpx=ZjdyY20waG0yanli",
    caption: "Handing the controls to future explorers.",
    alt: "DJS Antariksh team members",
  },
]

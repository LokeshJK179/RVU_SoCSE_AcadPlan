/** Bump when roster or merge rules change to trigger a one-time localStorage reseed in AppState.init. */
export const SOCSE_FACULTY_SEED_VERSION = "socse-roster-v1";

/**
 * School of CSE faculty roster sourced from registrar spreadsheet (assistant + senior tables).
 * - Merges duplicate people across sheets (same normalized name): keeps assistant initials unless senior row refines designation.
 * - Shristy Kumari appears twice with different initials (SYK vs SHK); kept as separate records.
 * - Mohammed Danish initials MDH vs MDD resolved to MDD (assistant row) with merged meta.
 * Exported builders feed mockData + storage migration so timetable uses real IDs, not dummy names.
 */

const trim = (s) => String(s ?? "").trim().replace(/\s+/g, " ");
const stripDr = (s) => trim(s).replace(/^dr\.?\s+/i, "");

/** Match rows between sheets without collapsing different people who share the same display name */
function assistantKey(name, initials) {
  return `${stripDr(name).toLowerCase()}|${trim(initials).toUpperCase()}`;
}

function seniorMatchKey(fullName) {
  return stripDr(fullName).toLowerCase();
}

/** Assistant table: name | initials | optional note (designation hint) */
const ASSISTANT_ROWS = [
  ["Thotrekhem Haogray", "TNH", ""],
  ["R S Chidhananda", "RSC", ""],
  ["Kalpana Devi S", "KDS", ""],
  ["Ekta Muralidhar", "MRH", ""],
  ["Aishwarya Singh Gautam", "ASG", ""],
  ["Ashwini Kumar Mathur", "AKM", ""],
  ["N Suresh", "NSH", ""],
  ["Guttula Durgarao", "GAD", ""],
  ["Harish K R", "HKR", ""],
  ["Evlin Vidya Latha P", "EVLP", ""],
  ["Shoeb Ahmad", "SBA", ""],
  ["Sheba Pari N", "SPN", ""],
  ["Sravan V Maju", "SVM", ""],
  ["Bharath Manchikaldi", "BUM", ""],
  ["Kabangai Maneesh Rajan", "KMR", ""],
  ["A V Amruthesh Bhat", "AVAB", ""],
  ["Aparna R", "AAR", ""],
  ["Priyanka S", "PAS", ""],
  ["Khushboo Pandey", "KBP", ""],
  ["Sasikala Jeganathan", "SAJ", ""],
  ["Lokesh J K", "LJK", ""],
  ["T Narmadha", "TNA", ""],
  ["Shilpa Hiremath", "SAH", ""],
  ["Ananya Chakraborty", "ACY", ""],
  ["Akriti K S", "AKS", ""],
  ["Madugundu Chinnaeevi", "MUC", ""],
  ["Ashwin Prasad S", "APS", ""],
  ["Chethan Kumar G", "CKG", ""],
  ["Neha Najam", "NAN", ""],
  ["Sangeeta Bhanja Chaudhuri", "SBC", ""],
  ["Sharath Shetty B R", "SSBR", ""],
  ["Shristy Kumari", "SYK", ""],
  ["Vinod Kumar Raju", "VKR", ""],
  ["Anoop A", "APA", ""],
  ["Sumathi H R", "SHR", ""],
  ["Debasish Mukherjee", "DHM", ""],
  ["Ishita Chakraborty", "IAC", ""],
  ["V Ramachandran", "VRN", ""],
  ["Shouvik Chakraborty", "SKC", ""],
  ["Basavaraj Patil", "BJP", ""],
  ["V Balaji", "VBJ", ""],
  ["Thenmozhi K", "TIK", ""],
  ["Deepika S", "DAS", ""],
  ["J Sunil Kumar", "JSK", ""],
  ["Akhilesh K S", "AKH", ""],
  ["Sheela S", "SAS", ""],
  ["Subir Roy", "SBR", ""],
  ["Rekha Satish", "RAS", ""],
  ["Saliha Batool", "SAB", ""],
  ["Mahadev Kalasurau Patil", "MKP", ""],
  ["S N Mythreyi", "MSN", ""],
  ["Ramakrishnan Varadharajan", "RAV", ""],
  ["Shrikant Utagi", "STU", ""],
  ["Madderla Chinrajeevi", "MAC", ""],
  ["Aruna S", "SAA", ""],
  ["Pranjul Shukla", "PSA", "Assistant Professor Trainee"],
  ["Anushree M R", "AMR", ""],
  ["Rahul Panja", "RAP", "Assistant Professor Trainee"],
  ["Prashant Adhikari", "PRA", ""],
  ["Srinivas Mishra", "SRM", ""],
  ["Roopesh R", "RPR", ""],
  ["Raksh Raju", "RUR", ""],
  ["Manasa H C", "MHC", "Assistant Professor Trainee"],
  ["Subhajit Ghosh", "SBG", "Assistant Professor Trainee"],
  ["Rakesh Kumar", "RKK", ""],
  ["Suruchi Sabherwal", "SRS", ""],
  ["Bhavini Prasad", "BHP", ""],
  ["Shristy Kumari", "SHK", ""],
  ["Lavanya V", "LVV", ""],
  ["Abhishek Chakraborty", "ABC", ""],
  ["Mohammed Danish", "MDD", "Assistant Professor Trainee"],
  ["Soumik Banerjee", "SOB", "Assistant Professor Trainee"],
  ["N Mahesh", "NMH", "Assistant Professor Trainee"],
  ["Ayesha Nafrah A M", "ANAM", "Assistant Professor Trainee"],
  ["Harish H", "HH", "assistant professor"],
];

/** Senior table: displayName | designation | extra responsibility | initials */
const SENIOR_ROWS = [
  ["Shobha G", "Professor & Dean", "", "SAG"],
  ["Phani Kumar Pullela", "Professor", "Dean - Student Affairs", "PKP"],
  ["Sudhakar K N", "Associate Professor", "Programme Director - B.Tech", "SKN"],
  ["Sathya D", "Associate Professor", "Programme Director - M.Tech", "SAT"],
  ["Kerin Thomas", "Associate Professor", "Assistant Dean, IQAC, Minors", "MNT"],
  ["Baishali Garai", "Associate Professor", "Programme Director - Basic Sciences", "BIG"],
  ["Sreebadha Pandey", "Associate Professor", "", "SAP"],
  ["Karthikeyan Periyasami", "Associate Professor", "", "KPS"],
  ["Vaidyanathan Sivasubramanian", "Professor of Practice", "", "VNS"],
  ["Manjul Krishna Gupta", "Professor of Practice", "", "MKG"],
  ["Manish Kumar", "Associate Professor", "Program Director - BCA", "MHK"],
  ["K Lokanandhi", "Associate Professor", "Programme Director - B.Sc Program", "LIK"],
  ["Vidya M J", "Associate Professor", "", "VMJ"],
  ["K Sailaja Kumar", "Associate Professor", "", "KSK"],
  ["Rammohan Bhanumurthy", "Professor", "", "RNR"],
  ["Karamangala Chandrashekara", "Associate Professor", "", "KCN"],
  ["Ashwini K", "Professor", "Programme Director - B.Tech I & II", "AIK"],
  ["Jyothi V Devadiga", "Associate Professor", "", "JVD"],
  ["Nagaraja J", "Associate Professor", "", "NAJ"],
  ["Shyam Mohan J S", "Associate Professor", "", "SMJS"],
  ["S Thiruselvan", "Associate Professor", "", "STN"],
  ["Mohammed Danish", "Assistant Professor Trainee", "", "MDH"],
  ["Shivi Sharma", "Associate Professor", "", "SIS"],
  ["Junsumi Das", "Assistant Professor Trainee", "", "JSD"],
  ["Soumik Banerjee", "Assistant Professor Trainee", "", "SKB"],
  ["N Mahesh", "Assistant Professor Trainee", "", "NMH"],
  ["Rashmi S", "Professor", "", "RIS"],
  ["Harikumar Vasudevan Pillai", "Professor of Practice", "", "HVPS"],
  ["Saraswathi V", "Professor", "", "SIV"],
  ["Ayesha Nafrah A M", "Assistant Professor Trainee", "", "ANAM"],
  ["Dattatraya Prabhakar", "Professor", "", "DPM"],
  ["Cynthia J", "Professor", "", "JCA"],
  ["Challa Venkata Satyanarayana", "Professor of Practice", "", "CVSR"],
  ["Priya V Nandihal", "Professor", "", "PVN"],
  ["Vennila Selvi G", "Professor", "", "VSG"],
  ["S Vinayak", "Professor of Practice", "", "SVY"],
  ["Thirukumaran Subbramani", "Associate Professor", "", "TSM"],
  ["Raghavendra Rajendra", "Professor of Practice", "", "RVR"],
];

/** Fix sheet typo / alternate spelling alignment */
const DISPLAY_NAME_PATCH = new Map([[seniorMatchKey("Sudhakar K N"), "Dr. Sudhakar K N"]]);

export const SOCSE_DEPARTMENT = "School of CSE";

export const SOCSE_WORKLOAD_LIMITS = {
  "Assistant Professor": 14,
  "Associate Professor": 12,
  "Professor": 10,
  "Professor & Dean": 8,
  "Professor of Practice": 10,
  "Assistant Professor Trainee": 14,
  "assistant professor": 14,
  "Visiting Professor": 8,
};

const PALETTE = [
  "#4361ee", "#06d6a0", "#ffb703", "#9d4edd", "#e3646b", "#6b705c", "#118ab2", "#ef476f",
  "#8338ec", "#3a86ff", "#fb5607", "#ff006e", "#8ac926", "#0077b6", "#bc6c25", "#6a4c93",
];

function maxHoursForDesignation(designation) {
  const d = trim(designation);
  if (SOCSE_WORKLOAD_LIMITS[d] != null) return SOCSE_WORKLOAD_LIMITS[d];
  const lower = d.toLowerCase();
  const hit = Object.keys(SOCSE_WORKLOAD_LIMITS).find((k) => k.toLowerCase() === lower);
  if (hit) return SOCSE_WORKLOAD_LIMITS[hit];
  return 12;
}

function slugForEmail(name) {
  return stripDr(name)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .slice(0, 3)
    .join(".");
}

function mergeRoster() {
  const byKey = new Map();

  for (const [rawName, rawInitials, note] of ASSISTANT_ROWS) {
    const name = trim(rawName);
    const initials = trim(rawInitials).toUpperCase();
    let designation = "Assistant Professor";
    const nlow = trim(note).toLowerCase();
    if (nlow.includes("trainee")) designation = "Assistant Professor Trainee";
    else if (nlow.includes("associate")) designation = "Associate Professor";
    else if (nlow.includes("professor") && !nlow.includes("assistant")) designation = trim(note) || designation;
    const key = assistantKey(name, initials);
    byKey.set(key, {
      keys: key,
      name,
      initials,
      designation,
      duty: "",
      source: "assistant",
    });
  }

  /** Merge seniors into assistant rows sharing normalized name where unique; else attach by initials match */
  for (let [senName0, designation, duty, initials] of SENIOR_ROWS) {
    const senName = trim(senName0);
    initials = trim(initials).toUpperCase();
    const nk = seniorMatchKey(senName);
    const sameName = [...byKey.entries()].filter(
      ([, v]) => seniorMatchKey(v.name) === nk
    );

    /** Prefer matching initials when multiple assistant rows share a name */
    let targetKey = sameName.find(([, v]) => v.initials === initials)?.[0];

    /** Mohammed Danish MDH merges onto MDD */
    if (!targetKey && nk === seniorMatchKey("Mohammed Danish")) {
      targetKey = [...byKey.keys()].find((k) =>
        seniorMatchKey(byKey.get(k).name).includes("mohammed") && seniorMatchKey(byKey.get(k).name).includes("danish")
      );
      if (!targetKey) targetKey = sameName[0]?.[0];
    }
    /** Soumik Banerjee */
    if (!targetKey && nk === seniorMatchKey("Soumik Banerjee")) {
      targetKey = sameName.find(([, v]) => v.initials === "SOB" || v.initials === "SKB")?.[0] ?? sameName[0]?.[0];
    }
    /** Fallback: single ambiguous name bucket */
    if (!targetKey && sameName.length === 1) targetKey = sameName[0][0];

    /** New senior-only entry */
    const displayPatch = DISPLAY_NAME_PATCH.get(nk);
    const displayName = displayPatch || senName;

    if (!targetKey) {
      const newKey = assistantKey(displayName, initials);
      byKey.set(newKey, {
        keys: newKey,
        name: displayName,
        initials,
        designation: trim(designation),
        duty: trim(duty),
        source: "senior",
      });
      continue;
    }

    const row = byKey.get(targetKey);
    row.designation = trim(designation);
    row.duty = trim(duty);
    row.source = `${row.source}+senior`;
    if (displayPatch) row.name = displayPatch;
  }

  return [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Subject lists per course/semester — kept in sync with academic mockData structure.
 * defaultFaculty keys are reassigned per build.
 */
export const SOCSE_SEMESTER_SUBJECTS = {
  BTech: {
    1: ["BT101", "BT102", "BT103", "BT104", "BT105", "BT106", "BT107", "BT108"],
    2: ["BT201", "BT202", "BT203", "BT204", "BT205", "BT206", "BT207", "BT208", "BT209", "BT210", "BT211", "BT212"],
  },
  BSc: {
    1: ["BS101", "BS102", "BS103", "BS104", "BS105", "BS106", "BS107"],
    2: ["BS201", "BS202", "BS203", "BS204", "BS205", "BS206", "BS207"],
  },
  BCA: {
    1: ["BC101", "BC102", "BC103", "BC104", "BC105", "BC106", "BC107"],
    2: ["BC201", "BC202", "BC203", "BC204", "BC205", "BC206", "BC207"],
  },
};

export function buildSocseFacultyRecords() {
  const merged = mergeRoster();
  const usedEmails = new Set();

  return merged.map((row, idx) => {
    const id = 100 + idx;
    const slug = slugForEmail(row.name);
    let email = `socse.${row.initials.toLowerCase()}.${slug}@acadplan.demo`;
    if (usedEmails.has(email)) {
      email = `socse.${row.initials.toLowerCase()}.${slug}.${id}@acadplan.demo`;
    }
    usedEmails.add(email);

    const course = ["BTech", "BSc", "BCA"][idx % 3];
    const maxHours = maxHoursForDesignation(row.designation);
    const color = PALETTE[idx % PALETTE.length];

    return {
      id,
      facultyId: `SCSE-${row.initials}`,
      name: row.name,
      avatar: row.initials,
      dept: "CSE",
      department: SOCSE_DEPARTMENT,
      designation: row.designation,
      additionalResponsibility: row.duty || undefined,
      specialization: "",
      subjectsHandled: [],
      availability: undefined,
      course,
      maxHours,
      assignedHours: 0,
      remainingHours: maxHours,
      preferences: [],
      color,
      email,
      password: "faculty123",
      passwordChanged: true,
    };
  });
}

export function buildSocseSubjectPreferences(faculty) {
  return faculty.map((f, i) => ({
    id: i + 1,
    facultyId: f.id,
    facultyName: f.name,
    avatar: f.avatar,
    status: "pending",
    submitted: false,
    feedback: "",
    preferences: [],
  }));
}

/** Round-robin faculty ids onto every subject code (same pool for all programmes — all SoCSE). */
export function buildSocseSemesterDetails(facultyIds) {
  let cursor = 0;
  const next = () => {
    const id = facultyIds[cursor % facultyIds.length];
    cursor += 1;
    return id;
  };

  const out = {};
  for (const course of Object.keys(SOCSE_SEMESTER_SUBJECTS)) {
    out[course] = {};
    for (const sem of Object.keys(SOCSE_SEMESTER_SUBJECTS[course])) {
      const subjects = SOCSE_SEMESTER_SUBJECTS[course][sem];
      const defaultFaculty = {};
      for (const code of subjects) {
        defaultFaculty[code] = next();
      }
      out[course][sem] = { subjects, defaultFaculty };
    }
  }
  return out;
}

export function buildSocseClassTeachers(faculty) {
  const btech = faculty.filter((f) => f.course === "BTech").map((f) => f.id);
  const bsc = faculty.filter((f) => f.course === "BSc").map((f) => f.id);
  const bca = faculty.filter((f) => f.course === "BCA").map((f) => f.id);
  return {
    BTech: {
      1: { facultyId: btech[0] ?? faculty[0]?.id ?? null, assignedDate: null },
      2: { facultyId: btech[1] ?? btech[0] ?? null, assignedDate: null },
    },
    BSc: {
      1: { facultyId: bsc[0] ?? faculty[0]?.id ?? null, assignedDate: null },
      2: { facultyId: bsc[1] ?? bsc[0] ?? null, assignedDate: null },
    },
    BCA: {
      1: { facultyId: bca[0] ?? faculty[0]?.id ?? null, assignedDate: null },
      2: { facultyId: bca[1] ?? bca[0] ?? null, assignedDate: null },
    },
  };
}

export function buildSocseCourseLeads(faculty) {
  const pick = (c) => faculty.find((f) => f.course === c)?.id ?? faculty[0]?.id ?? null;
  return {
    BTech: { facultyId: pick("BTech"), assignedDate: null },
    BSc: { facultyId: pick("BSc"), assignedDate: null },
    BCA: { facultyId: pick("BCA"), assignedDate: null },
  };
}

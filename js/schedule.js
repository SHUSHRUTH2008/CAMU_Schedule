// ---------------------------------------------------------------
// EDIT THIS FILE to match your own timetable.
// Subjects, timings and venues below are sample values.
// ---------------------------------------------------------------

const SUBJECTS = {
  PY:  { name: "Python Programming",                        type: "Theory" },
  PYL: { name: "Python Programming Lab",                    type: "Lab"    },
  WEB: { name: "Fundamentals of Web Application Development", type: "Theory" },
  WEBL:{ name: "Web Application Development Lab",          type: "Lab"    },
  DL:  { name: "Deep Learning and Its Applications",        type: "Theory" },
  ML:  { name: "Introduction to Machine Learning",          type: "Theory" },
  MLL: { name: "Machine Learning Lab",                      type: "Lab"    }
};

// Period timings (24-hour format for the "current period" highlight)
const PERIODS = [
  { no: 1, start: "08:45", end: "09:35" },
  { no: 2, start: "09:35", end: "10:25" },
  { no: "Break", start: "10:25", end: "10:40", isBreak: true, label: "Short break" },
  { no: 3, start: "10:40", end: "11:30" },
  { no: 4, start: "11:30", end: "12:20" },
  { no: "Lunch", start: "12:20", end: "13:10", isBreak: true, label: "Lunch break" },
  { no: 5, start: "13:10", end: "14:00" },
  { no: 6, start: "14:00", end: "14:50" }
];

// For each day: the subject key and venue for periods 1–6 (in order).
// Use null for a free period.
const TIMETABLE = {
  Monday:    [["PY","Room 101"],["PY","Room 101"],["WEB","Room 101"],["ML","Room 101"],["DL","Room 101"],["DL","Room 101"]],
  Tuesday:   [["ML","Room 101"],["DL","Room 101"],["PY","Room 101"],["WEB","Room 101"],["PYL","Lab 2"],["PYL","Lab 2"]],
  Wednesday: [["WEB","Room 101"],["WEB","Room 101"],["DL","Room 101"],["PY","Room 101"],["ML","Room 101"],null],
  Thursday:  [["DL","Room 101"],["ML","Room 101"],["WEBL","Lab 3"],["WEBL","Lab 3"],["PY","Room 101"],["WEB","Room 101"]],
  Friday:    [["PY","Room 101"],["ML","Room 101"],["DL","Room 101"],["WEB","Room 101"],["MLL","Lab 1"],["MLL","Lab 1"]],
  Saturday:  [["ML","Room 101"],["DL","Room 101"],["PY","Room 101"],["WEB","Room 101"],null,null]
};

const WEEK_DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

import { addDays } from "./dates";

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const REQUIRED = ["title", "poster", "alt", "time"];
const OPTIONAL = ["weekday", "date", "starts", "until", "location", "link", "linkLabel"];

export type Program = {
  id: string;
  title: string;
  /** Path inside `public/`, such as /programs/seerah-class.jpg. */
  poster: string;
  alt: string;
  time: string;
  caption: string;
  /** Weekly programs. */
  weekday?: string;
  /** First date a weekly program meets, or meets again after a break. */
  starts?: string;
  /** One-off events. With `until`, an event lasting several days. */
  date?: string;
  /** Last day the program is shown. */
  until?: string;
  location?: string;
  link?: string;
  linkLabel?: string;
};

function isRealDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && addDays(value, 0) === value;
}

/**
 * Reads one file from `content/programs/`. The build runs this on every file too
 * (see vite.config.ts), so a mistake stops the deployment instead of reaching visitors.
 */
export function parseProgram(fileName: string, raw: string): Program {
  const fail = (problem: string): never => { throw new Error(`content/programs/${fileName}: ${problem}`); };
  const match = raw.trimStart().replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/);
  if (!match) return fail("the details must sit between two lines containing only ---");

  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n").filter((text) => text.trim())) {
    const colon = line.indexOf(":");
    const name = line.slice(0, colon).trim();
    if (colon < 0 || ![...REQUIRED, ...OPTIONAL].includes(name)) fail(`unknown line "${line}"`);
    const value = line.slice(colon + 1).trim();
    if (value) fields[name] = value;
  }

  for (const name of REQUIRED) if (!fields[name]) fail(`"${name}" is missing`);
  for (const name of ["date", "starts", "until"]) {
    if (fields[name] && !isRealDate(fields[name])) fail(`"${name}" must be a real date written as YYYY-MM-DD`);
  }
  if (fields.weekday && !WEEKDAYS.includes(fields.weekday)) fail(`"weekday" must be one of ${WEEKDAYS.join(", ")}`);
  if (fields.weekday && fields.date) fail("use either \"weekday\" or \"date\", not both");
  if (fields.starts && !fields.weekday) fail("\"starts\" only works together with \"weekday\"");
  if (fields.date && fields.until && fields.until < fields.date) fail("\"until\" is before \"date\"");
  if (!fields.poster.startsWith("/")) fail("\"poster\" must start with /, for example /programs/my-poster.jpg");
  if (Boolean(fields.link) !== Boolean(fields.linkLabel)) fail("\"link\" and \"linkLabel\" must be used together");

  return {
    ...fields,
    id: fileName.replace(/\.md$/, ""),
    // Hashtags help on social media but are noise here, so captions can be pasted as they are.
    caption: (match[2] ?? "").replace(/(^|\s)#[\p{L}_][\p{L}\p{N}_]*/gu, "$1").replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim(),
  } as Program;
}

/** The next day the program happens, or null when it is ongoing or has finished. */
export function nextDate(program: Program, today: string) {
  if (program.date) {
    if (program.date >= today) return program.date;
    return program.until && program.until >= today ? today : null;
  }
  if (!program.weekday) return null;
  const from = program.starts && program.starts > today ? program.starts : today;
  const daysAhead = (WEEKDAYS.indexOf(program.weekday) - new Date(`${from}T00:00:00Z`).getUTCDay() + 7) % 7;
  const next = addDays(from, daysAhead);
  return program.until && next > program.until ? null : next;
}

/** Programs that have not finished: dated ones soonest first, then limited-time, then ongoing. */
export function currentPrograms(programs: Program[], today: string) {
  const sortKey = (program: Program) => nextDate(program, today) ?? (program.until ? `a${program.until}` : "b");
  return programs
    .filter((program) => program.date || program.weekday ? nextDate(program, today) : !program.until || program.until >= today)
    .sort((a, b) => sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : a.title.localeCompare(b.title));
}

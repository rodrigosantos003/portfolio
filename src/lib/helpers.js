import { Fragment } from "react";
import data from "./data.json";

function toDate(value) {
  const str = String(value);
  return Temporal.PlainDate.from(/^\d{4}$/.test(str) ? `${str}-01-01` : str);
}

function daysBetween(start, end) {
  // +1 para incluir o último dia
  return toDate(start).until(toDate(end), { largestUnit: "days" }).days + 1;
}

function hasEnded(end) {
  if (!end) return false;

  const today = Temporal.Now.plainDateISO();
  return Temporal.PlainDate.compare(toDate(end), today) < 0;
}

export function calculateExperience() {
  const today = Temporal.Now.plainDateISO();

  const days = data.experiences
    .filter(
      ({ start, volunteer }) =>
        start &&
        !volunteer &&
        Temporal.PlainDate.compare(toDate(start), today) <= 0,
    )
    .reduce(
      (sum, { start, end }) =>
        sum + daysBetween(start, hasEnded(end) ? end : today),
      0,
    );

  return Math.floor(days / 365.25);
}

function isCurrent({ start, end }) {
  const today = Temporal.Now.plainDateISO();
  const hasStarted = Temporal.PlainDate.compare(toDate(start), today) <= 0;

  return hasStarted && !hasEnded(end);
}

function getCurrentExperience() {
  return getExperiences().find((exp) => exp.current) ?? null;
}

export function getCurrentRole() {
  const current = getCurrentExperience();
  return current ? (
    <>
      working as a <strong>{current.role} at {current.company}</strong>
    </>
  ) : (
    "Open to work"
  );
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(value) {
  const str = String(value);
  if (/^\d{4}$/.test(str)) return str;

  const date = toDate(str);
  return `${MONTHS[date.month - 1]} ${date.year}`;
}

function formatPeriod({ start, end }) {
  const from = formatDate(start);
  const to = hasEnded(end) ? formatDate(end) : "Now";

  return from === to ? from : `${from} — ${to}`;
}

export function getExperiences() {
  return data.experiences
    .filter((exp) => exp.start)
    .toSorted((a, b) =>
      Temporal.PlainDate.compare(toDate(b.start), toDate(a.start)),
    )
    .map((exp) => ({
      ...exp,
      current: isCurrent(exp),
      period: formatPeriod(exp),
    }));
}

export function extractTechStack(repos) {
  const techStack = new Set();

  repos.forEach((repo) => {
    techStack.add(repo.language);
  });

  return Array.from(techStack);
}

const TECHNOLOGIES = [
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "AWS",
  "AI-assisted development",
];

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const highlightTechnologies = (text, technologies = TECHNOLOGIES) => {
  // Longest first, so "Node.js" wins over a hypothetical "Node"
  const pattern = technologies
    .slice()
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join("|");

  // Capturing group keeps the matches in the split result
  const regex = new RegExp(`(${pattern})`, "gi");

  return text.split(regex).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{part}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
};
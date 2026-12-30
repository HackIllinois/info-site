import { StaffMember } from "./types";

// Teams missing from this list are shown last
const TEAM_ORDER = [
    "Co-Directors",
    "Systems",
    "Experience",
    "Design",
    "Marketing",
    "Outreach"
];

function teamRank(team: string) {
    const index = TEAM_ORDER.indexOf(team);
    return index === -1 ? TEAM_ORDER.length : index;
}

// Co-directors go by last name, which keeps the 2026 pair in the correct order
function sortName({ name, team }: StaffMember) {
    return team === "Co-Directors" ? name.trim().split(/\s+/).pop()! : name;
}

function compareStaff(a: StaffMember, b: StaffMember) {
    return (
        teamRank(a.team) - teamRank(b.team) ||
        a.team.localeCompare(b.team, "en") ||
        Number(b.isLead) - Number(a.isLead) ||
        a.title.localeCompare(b.title, "en") ||
        sortName(a).localeCompare(sortName(b), "en", { sensitivity: "base" })
    );
}

/** Teams in page order, each with leads first and then by title and name (co-directors by last name). */
export function groupByTeam(staff: StaffMember[]): [string, StaffMember[]][] {
    const groups = new Map<string, StaffMember[]>();
    [...staff].sort(compareStaff).forEach(member => {
        groups.set(member.team, [...(groups.get(member.team) ?? []), member]);
    });
    return Array.from(groups);
}

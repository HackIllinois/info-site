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

function compareStaff(a: StaffMember, b: StaffMember) {
    return (
        teamRank(a.team) - teamRank(b.team) ||
        a.team.localeCompare(b.team, "en") ||
        Number(b.isLead) - Number(a.isLead) ||
        a.title.localeCompare(b.title, "en") ||
        a.name.localeCompare(b.name, "en", { sensitivity: "base" })
    );
}

/** Teams in page order, each with leads first and then by title and name. */
export function groupByTeam(staff: StaffMember[]): [string, StaffMember[]][] {
    const groups = new Map<string, StaffMember[]>();
    [...staff].sort(compareStaff).forEach(member => {
        groups.set(member.team, [...(groups.get(member.team) ?? []), member]);
    });
    return Array.from(groups);
}

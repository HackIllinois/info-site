export type MethodType = "GET" | "POST" | "PUT" | "DELETE";

// What GET /staff/info/ returns for each person
export type StaffMember = {
    year: number;
    name: string;
    title: string;
    team: string;
    isLead: boolean;
    emoji: string;
    funFact: string;
    profilePictureId: string;
};

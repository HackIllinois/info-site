"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./Team.module.scss";
import Container from "@/components/Container/Container";
import Select from "../Select/Select";
import StaffPhoto from "./StaffPhoto";
import { getSeasons, getStaff } from "@/utils/api";
import { groupByTeam } from "@/utils/staff";
import { StaffMember } from "@/utils/types";

type Teams = Record<string, StaffMember[]>;

/** The newest year that has staff. A new season has none until people add their profiles. */
async function loadNewestTeam() {
    const years = await getSeasons();
    for (let index = 0; index < years.length; index += 1) {
        const staff = await getStaff(years[index]);
        if (staff.length > 0) {
            return { years: years.slice(index).map(String), staff };
        }
    }
    throw new Error("No year has any staff");
}

const Team = () => {
    const router = useRouter();
    const requestedYear = useSearchParams().get("year");
    const [years, setYears] = useState<string[]>([]);
    // Undefined until the years load. Unknown years show the newest team.
    const year = years.find(option => option === requestedYear) ?? years[0];
    // Keeps every year that was loaded, so switching back is instant
    const [teams, setTeams] = useState<Teams>({});
    const [failed, setFailed] = useState(false);

    const load = useCallback(async () => {
        setFailed(false);
        try {
            if (!year) {
                const newest = await loadNewestTeam();
                setTeams({ [newest.years[0]]: newest.staff });
                setYears(newest.years);
            } else if (!teams[year]) {
                const staff = await getStaff(Number(year));
                setTeams(current => ({ ...current, [year]: staff }));
            }
        } catch (error) {
            console.error("Failed to load the team:", error);
            setFailed(true);
        }
    }, [year, teams]);

    useEffect(() => {
        load();
    }, [load]);

    const staff = teams[year];

    return (
        <>
            <Container>
                <div className={styles.mainTitle}>
                    <h1>Meet our</h1>
                    {years.length > 0 && (
                        <Select
                            options={years}
                            selected={year}
                            titleStyle={styles.selectTitleStyle}
                            optionStyle={styles.optionStyle}
                            selectedStyle={styles.selectedStyle}
                            setSelected={option =>
                                router.push(`/team?year=${option}`, {
                                    scroll: false
                                })
                            }
                        />
                    )}
                    <h1>Team</h1>
                </div>
                {!staff && (
                    <div className={styles.status} role="status">
                        {failed ? (
                            <>
                                <p>We couldn&apos;t load the team.</p>
                                <button onClick={load}>Try again</button>
                            </>
                        ) : (
                            <p>Loading...</p>
                        )}
                    </div>
                )}
                {staff?.length === 0 && (
                    <div className={styles.status} role="status">
                        <p>The {year} team isn&apos;t available yet.</p>
                    </div>
                )}
                {groupByTeam(staff ?? []).map(([team, members]) => (
                    <div className={styles.teamLayout} key={`${year} ${team}`}>
                        <h1>{team}</h1>
                        <div className={styles.membersLayout}>
                            {members.map((member, index) => (
                                <div className={styles.memberCard} key={index}>
                                    <div className={styles.nameAndPosition}>
                                        <span className={styles.name}>
                                            {member.name}
                                        </span>
                                        <span className={styles.position}>
                                            {member.title}
                                        </span>
                                    </div>
                                    <div className={styles.emojiAndPhoto}>
                                        <div className={styles.emojiContainer}>
                                            <span className={styles.emoji}>
                                                {member.emoji}
                                            </span>
                                        </div>
                                        <StaffPhoto
                                            id={member.profilePictureId}
                                            name={member.name}
                                        />
                                    </div>
                                    <div className={styles.funFact}>
                                        <span className={styles.fact}>
                                            {member.funFact}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </Container>
            <div className={styles.footerArt}>
                <img src="team-footer-shapes.svg" className={styles.shapes} />
                <img
                    src="team-footer-characters.svg"
                    className={styles.characters}
                />
            </div>
        </>
    );
};

export default Team;

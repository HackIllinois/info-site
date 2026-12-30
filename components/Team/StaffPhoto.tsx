import React, { useState } from "react";
import styles from "./Team.module.scss";

const MEDIA_URL =
    process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://media.hackillinois.org";
const DEFAULT_PICTURE = "/team/default.svg";

const StaffPhoto = ({ id, name }: { id: string; name: string }) => {
    const [missing, setMissing] = useState(!id);

    return (
        <img
            src={
                missing
                    ? DEFAULT_PICTURE
                    : `${MEDIA_URL}/staff-photos/${id}.webp`
            }
            onError={() => setMissing(true)}
            alt={name}
            className={styles.photo}
            loading="lazy"
        />
    );
};

export default StaffPhoto;

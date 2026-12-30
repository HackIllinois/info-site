"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Select.module.scss";
import clsx from "clsx";

type SelectProps = {
    options: readonly string[];
    selected: string;
    titleStyle: string;
    optionStyle: string;
    selectedStyle: string;
    setSelected: (option: string) => void;
};

const Select: React.FC<SelectProps> = ({
    options,
    selected,
    titleStyle,
    optionStyle,
    selectedStyle,
    setSelected
}) => {
    const [open, setOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const buttonRef =  useRef<HTMLButtonElement | null>(null);

    const closeMenu = (event: MouseEvent) => {
        if (dropdownRef.current && open && !dropdownRef.current.contains(event.target as Node) && !buttonRef.current?.contains(event.target as Node)) {
            setOpen(false);
        }
    }

    useEffect(() => {
        document.addEventListener("mousedown", closeMenu);
        return () => {
            document.removeEventListener("mousedown", closeMenu);
        }
    }, [open]);

    return (
        <div className={styles.select}>
            <button
                ref={buttonRef}
                onClick={() => setOpen(previous => !previous)}
                className={`${styles.dropdownBtn} ${
                    open ? styles.openSelect : ""
                }`}
            >
                <h1 className={titleStyle}>{selected}</h1>
                <div className={styles.underline}></div>
            </button>
            <div ref={dropdownRef} className={
                clsx(
                    styles.dropdown,
                    open ? styles.show : styles.hide
                )
            }>
                    <div className={styles.row}>
                    <div className={styles.closeBtn} onClick={() => {
                        setOpen(false);
                    }}>
                        <span></span>
                        <span></span>
                    </div>
                </div>
                {options.map((option, index) => (
                    <>
                        <button
                            key={option}
                            onClick={() => {
                                setSelected(option);
                                setOpen(false);
                            }}
                            className={
                                option === selected ? selectedStyle : optionStyle
                            }
                        >
                            <p>{option}</p>
                        </button>
                        {(index === 0) ? <hr/> : <></>}
                    </>

                ))}
            </div>
        </div>
    );
};

export default Select;

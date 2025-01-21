'use client';

import * as React from 'react';


export interface ButtonVarientType {
    primary: string;
    secondary: string;
    success: string;
    danger: string;
    warning: string;
    info: string;
    light: string;
    dark: string;
    link: string;
}

export const ButtonVarient: ButtonVarientType = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    danger: "btn-danger",
    warning: "btn-warning",
    info: "btn-info",
    light: "btn-light",
    dark: "btn-dark",
    link: "btn-link",
}

export const ButtonOutlineVarient: ButtonVarientType = {
    primary: "btn-outline-primary",
    secondary: "btn-outline-secondary",
    success: "btn-outline-success",
    danger: "btn-outline-danger",
    warning: "btn-outline-warning",
    info: "btn-outline-info",
    light: "btn-outline-light",
    dark: "btn-outline-dark",
    link: "btn-outline-link",
}

const ThemeButton = (props: any) => {

    const { variant = ButtonVarient.primary, label = "button", className = "", onClick, outlineBtn = false } = props;

    const renderButton = () => {
        if(outlineBtn){
           return <button
                className={`btn btn-outline ${variant} ${className ? className : ' btn-xs border-slate-600 rounded-2xl bg-gray-200 w-[80px] justify-center'}`}
                onClick={onClick}
            >
                {label}
            </button>
        }
        return (
            <button
                className={`btn ${variant} ${className ? className : ' btn-xs border-slate-600 rounded-2xl bg-gray-200 w-[80px] justify-center'}`}
                onClick={onClick}
            >
                {label}
            </button>
        )
    }

    return (
        renderButton()
    )
}

export { ThemeButton }

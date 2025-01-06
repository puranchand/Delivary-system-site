import { toAbsoluteUrl } from "@/utils";
import React from "react";
import { Link } from "react-router-dom";

const SmallCard = (props: any) => {
    const {
        icon,
        btnIcon,
        title = "Landing-page.docx",
        contentList = [
            "1.9 MB",
            "1.20 MB"
        ],
        content,
        className,
        btnClick,
        primaryBtn, 
        iconSrc,
    } = props;



    return (
        <div className={`card shadow-none flex items-center justify-between flex-row gap-1.5 p-2.5 rounded-lg bg-light-active ${className}`}>
            <div className="flex items-center gap-1.5">
                {icon ? icon : <img src={iconSrc ? iconSrc : toAbsoluteUrl('/media/file-types/word.svg')} className="h-6" alt="" />}
                <div className="flex flex-col gap-0.5">
                    <Link
                        to="#"
                        className="hover:text-primary-active text-gray-500 font-medium me-1 text-xs"
                    >
                        {title}
                    </Link>
                    {content ? content : 
                        contentList.map((item: string, index: number) => {
                        return (<span className="font-medium text-gray-700 text-2xs" key={index}>{item}</span>)
                    })}
                </div>
            </div>

            {primaryBtn ? primaryBtn : <button className="btn btn-icon btn-xs btn-clear btn-light" onClick={btnClick}>
                {btnIcon ? btnIcon : <img src={toAbsoluteUrl('/media/app/opration-icon/link-icon.svg')} className="h-[17px]" alt="" />}
            </button>}
        </div>
    )
}

export default SmallCard;
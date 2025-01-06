import React, { ReactNode } from "react";

interface InnerScrollType {
    children: ReactNode;
    heigth?: string;
    width?: string;
    className?: string;
}

const InnerScrollDiv = (props: InnerScrollType) => {
    const {width = '100%', heigth =  'calc(100% - 180px)', className} = props;

    return(
        <div className={`overflow-auto ${className}`} style={{height: heigth, width: width}}>{props.children}</div>
    )
}

export default InnerScrollDiv;
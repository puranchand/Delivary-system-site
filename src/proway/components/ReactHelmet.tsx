import React from 'react'
import { Helmet } from "react-helmet";

const ReactHelmet = (props: any) => {
    const { title = "", href = "https://prwy-ft.us-fx.pro/"} = props;
    return (
        <>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{title}</title>
                <link rel="canonical" href={href} />
            </Helmet>
        </>
    )
}

export default ReactHelmet;
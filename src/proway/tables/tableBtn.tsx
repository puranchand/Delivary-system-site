export const ButtonByType: any = (btnName: string, onClick: any, variant: string, className:string = "") => {
    if (btnName.toLowerCase() === "in-transit" || btnName.toLowerCase() === "on hold" || btnName.toLowerCase() === "out for delivery") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm ${variant ? variant : "yellow-btn-tab"} btn-outline rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    }
    if (btnName.toLowerCase() === "delivered" || btnName.toLowerCase() === "active") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm ${variant ? variant : "btn-success"} btn-outline rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    }
    if (btnName.toLowerCase() === "cancelled" || btnName.toLowerCase() === "deactive") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm  ${variant ? variant : "btn-danger"}  btn-outline rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    }

    if (btnName.toLowerCase() === "refund") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm btn-outline  ${variant ? variant : "btn-success-dark"} rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    }

    if (btnName.toLowerCase() === "refunded") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm btn-outline  ${variant ? variant : "btn-refund-dark"}  rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    }

    if (btnName.toLowerCase() === "on the way" || btnName.toLowerCase() === "returned") {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm  ${variant ? variant : "btn-warning"}  btn-outline rounded-2xl min-w-[90px] justify-center whitespace-nowrap`}
            >
                {btnName}
            </button>
        )
    } else {
        return (
            <button
                onClick={onClick}
                className={`btn btn-xs text-sm  ${variant ? variant : "btn-primary"} ${className ? className : 'btn-outline rounded-2xl min-w-[80px] justify-center whitespace-nowrap'}`}
            >
                {btnName}
            </button>
        )
    }
}

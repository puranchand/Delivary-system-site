import React from "react";
import DriverWrapper from "./DriverWrapper";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import { Container } from "@/components";
import { Grid } from "@/proway/components/Grid";
import { DriverDomenticTable } from "@/proway/tables/DriverDomenticTable";

const DriverBatchRoute = () => {

    return (
        <DriverWrapper>
            <DriverDomenticTable gotoDetailRoutePrefix="drivers" />
        </DriverWrapper>
    )
}

export default DriverBatchRoute;
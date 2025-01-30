import React from "react";
import DriverWrapper from "./DriverWrapper";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import { Container } from "@/components";
import { Grid } from "@/proway/components/Grid";
import FromToGMap from "@/proway/components/FromToGMap";

const DriverLocation = () => {

    return (
        <DriverWrapper>
            <Container className="mb-4">
                <FromToGMap height={"calc(100vh - 420px)"} width={"100%"} />
            </Container>
        </DriverWrapper>
    )
}

export default DriverLocation;
import React from "react";
import { Container } from "@/components/container";
import Dashboard from "../../components/Dashboard/Dashboard";
import { Empty } from "@/pages/public-profile/empty";

const DashboardCalculator = () => {
    return (
        <Dashboard>
            <Container>
                <Empty />
            </Container>
        </Dashboard>
    )
}

export default DashboardCalculator;
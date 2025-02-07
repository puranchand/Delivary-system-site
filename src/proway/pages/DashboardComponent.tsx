import React, { useEffect } from "react";
import { Container } from "@/components/container";
import Dashboard from "../components/Dashboard/Dashboard";
import { ProfileDefaultPage } from "@/pages/public-profile";

const DashboardComponent = () => {
    return (
        <Dashboard>
            <Container>
                <ProfileDefaultPage />
            </Container>
        </Dashboard>
    )
}

export default DashboardComponent;
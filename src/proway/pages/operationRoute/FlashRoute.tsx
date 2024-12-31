import React from "react";
import Operation from "../Operation";
import { OperationTable } from "@/pages/network/user-table/team-crew/blocks/users/OperationTable";
import { Container } from "@/components/container";

const FlashRoute = () => {
    return (
        <Operation>
            <Container>
                <OperationTable />
            </Container>
        </Operation>
    )
}

export default FlashRoute;
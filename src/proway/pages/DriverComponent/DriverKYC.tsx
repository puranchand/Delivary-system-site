import React from "react";
import DriverWrapper from "./DriverWrapper";
import { Container } from "@/components";
import { useResponsive } from "@/hooks";
import { ModalSearchNoResults } from "@/partials/modals/search";

const DriverKYC = () => {
    const mobileMode = useResponsive('down', 'lg');
   

    return (
        <DriverWrapper>
            <Container>
                <ModalSearchNoResults 
                    title={"No result found!"} 
                    description="Page is work in Progress!"
                />
            </Container>
        </DriverWrapper>
    )
}

export default DriverKYC;


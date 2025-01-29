import React from "react";
import DriverWrapper from "./DriverWrapper";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import { Container } from "@/components";
import { Grid } from "@/proway/components/Grid";

const DriverProfileDetails = () => {

    const orderInfo: OrderCardTypes = [
        { label: 'Phone Number​', value: '0770 055 6633' },
        { label: 'Email Address​', value: 'Testuser@example.com' },
        { label: 'Company Driver', value: 'Yes' },
        { label: 'Route Planing', value: 'Yes' },
        { label: 'Instant', value: 'Yes' },
        { label: 'Domestic', value: 'Yes' },
        { label: 'Address', value: 'Rizgari st., Sulaymaniah, Iraq ' },
        { label: 'City', value: 'Sulaymaniah' },
        { label: 'Date of Birth​', value: '19-05-1999' },
        { label: 'Driver License Issuing Date ', value: '24-09-2011' },
        { label: 'Driver License Expiry Date', value: '24-09-2035' },
    ];

    return (
        <DriverWrapper>
            <Container>
                <Grid gap = '5' lgGap = '7.5' col = '1' smCol= '1' mdCol = '2' lgCol = '2' xlCol = '2'>
                    <OrderDetailCard
                        className="border-0"
                        detailList={orderInfo}
                        rightTextAlign="text-left text-gray-950"
                    />
                </Grid>
            </Container>
        </DriverWrapper>
    )
}

export default DriverProfileDetails;
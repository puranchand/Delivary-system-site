import React from "react";
import { Container } from "@/components/container";
import Dashboard from "../../components/Dashboard/Dashboard";
import GridRow, { GridCol } from "@/proway/components/Grid/MuiGrid";
import { circleChartType, Contributions, MediaUploads } from "@/pages/public-profile/profiles/default";
import AlertCardBox from "@/proway/components/Dashboard/AlertCardBox";
import { LocationDetails } from "@/proway/components/Dashboard/LocationDetails";
import { IconBgColor, SmallCardBoxItem } from "@/proway/components/Dashboard/SmallCardBox";
import { OderInfoCard } from "@/proway/components/Dashboard/OderInfoCard";
import { MappedOutMapTable } from "@/pages/network/user-table/team-crew/blocks/users/MappedOutMapTable";

const topDataList: any = [
    {
        logo: 'order.svg',
        name: 'Total Orders in Pipeline',
        description: '+18.2% than last week',
        count: '256',
        bgType: IconBgColor.Blue
    },
    {
        logo: 'parcel.svg',
        name: 'Pre Shipment Orders',
        description: 'View Pending Approvals',
        count: '15',
        bgType: IconBgColor.Orange
    },
    {
        logo: 'check.svg',
        name: 'Phoenix SaaS',
        description: 'Real-time photo sharing app',
        count: '85%',
        bgType: IconBgColor.Blue
    },
    {
        logo: 'stuck-order.svg',
        name: 'Stuck Orders',
        isLink: "#",
        description: 'View Details',
        count: '24',
        bgType: IconBgColor.Voilet  
    },
]

const DashboardAwaitingResolution = () => {
    return (
        <Dashboard>
            <Container>
                <GridRow className="mb-4">
                    {topDataList.map((item: any, index: number) => {
                        return (
                            <GridCol key={index} xl={3} lg={3} md={3} sm={12}>
                                <SmallCardBoxItem data={item} />
                            </GridCol>
                        )
                    })}
                </GridRow>

                {/* <GridRow className="mb-4">
                    <GridCol xl={4} lg={4} md={4} sm={12}>
                        <OderInfoCard className="mb-4" />
                        <OderInfoCard />
                    </GridCol>
                    <GridCol xl={8} lg={8} md={8} sm={12}>
                        <div className="field-div w-full">
                            <LocationDetails />
                        </div>
                    </GridCol>
                </GridRow> */}

                <GridRow className="mb-4">
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Orders by Current Status" type={circleChartType.donut} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Driver Assignment" type={circleChartType.donut} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <MediaUploads />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Vehicle Utilization" type={circleChartType.donut} />
                        </div>
                    </GridCol>
                   
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Vehicle Utilization" type={circleChartType.pie} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <MappedOutMapTable />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <MediaUploads />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <Contributions title="Vehicle Utilization" type={circleChartType.pie} />
                    </GridCol>
                </GridRow>
            </Container>
        </Dashboard>
    )
}

export default DashboardAwaitingResolution;
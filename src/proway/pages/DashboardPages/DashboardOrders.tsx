import React from "react";
import { Container } from "@/components/container";
import Dashboard from "../../components/Dashboard/Dashboard";
import GridRow, { GridCol } from "@/proway/components/Grid/MuiGrid";
import { circleChartType, Contributions, MediaUploads, ProfileDefaultContent } from "@/pages/public-profile/profiles/default";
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
        logo: 'split.svg',
        name: 'Plotting and Route Planning Overview',
        // descriptionList: [
        //     {
        //         description: 'Routes Successfully Planned',
        //         textColor: '#5ECC49'
        //     },
        //     {
        //         description: 'Routes Successfully Planned',
        //         textColor: '#EF4444'
        //     }
        // ],
        count: '70% Planned',
        bgType: IconBgColor.Red
    },
    {
        logo: 'pause.svg',
        name: 'Stuck Orders',
        description: '',
        count: '42',
        bgType: IconBgColor.IconBgColor,
        hasSelect: true,
        option: ["option1", "option2"]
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
    {
        logo: 'order.svg',
        name: 'Total Orders in Pipeline',
        description: '+18.2% than last week',
        count: '256',
        bgType: IconBgColor.Blue
    },
    {
        logo: 'order.svg',
        name: 'Total Orders in Pipeline',
        description: '+18.2% than last week',
        count: '256',
        bgType: IconBgColor.Blue
    },
]

const DashboardOrders = () => {
    return (
        <Dashboard>
            <Container>
                <GridRow className="mb-4">
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                    <GridRow className="mb-4">
                    {topDataList.map((item: any, index: number) => {
                        return (
                            <GridCol key={index} xl={4} lg={4} md={4} sm={12}>
                                <SmallCardBoxItem data={item} />
                            </GridCol>
                        )
                    })}
                    </GridRow>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <LocationDetails />
                        </div>
                    </GridCol>
                </GridRow>

                <GridRow className="mb-4">
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Orders by Current Status" type={circleChartType.donut} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Driver Assignment" type={circleChartType.pie} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <MappedOutMapTable title="Vehicle Utilization" />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                        <Contributions title="Vehicle Utilization" type={circleChartType.donut} />
                            {/* <MediaUploads /> */}
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                        <MappedOutMapTable title="Vehicle Utilization" />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                        <MappedOutMapTable title="Vehicle Utilization" />
                        </div>
                    </GridCol>
                    {/* <GridCol xl={6} lg={6} md={6} sm={12}>
                        <div className="field-div w-full">
                            <Contributions title="Driver Assignment" type={circleChartType.pie} />
                        </div>
                    </GridCol>
                    <GridCol xl={6} lg={6} md={6} sm={12}>
                            <AlertCardBox title="Alerts" />
                    </GridCol> */}
                </GridRow>
            </Container>
        </Dashboard>
    )
}

export default DashboardOrders;
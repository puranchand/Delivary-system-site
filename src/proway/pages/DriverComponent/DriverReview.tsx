import React from "react";
import DriverWrapper from "./DriverWrapper";
import { OrderCardTypes, OrderDetailCard } from "@/proway/components/OrderDetailCard";
import { Container, KeenIcon } from "@/components";
import { Grid } from "@/proway/components/Grid";
import { CardTeamRow } from "@/partials/cards";
import { Link } from "react-router-dom";
import { CommonAvatars, CommonRating } from "@/partials/common";
import { useResponsive } from "@/hooks";

export interface InfoItem {
    icon: string;
    title: string;
    description: string;
    labels: string[];
    orderId: string;
    rating: {
      value: number;
      round: number;
    };
  }

const DriverReview = () => {
    const mobileMode = useResponsive('down', 'lg');
    const items: InfoItem[] = [
        {
            icon: '/media/app/review-user-icon.svg',
            title: 'Great service',
            description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum.`,
            labels: ['Test Customer', 'Customer ID : 12345'],
            orderId: "23-433-56",
            rating: { value: 4, round: 0 }
        },
        {
            icon: '/media/app/review-user-icon.svg',
            title: 'Great service',
            description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum.`,
            labels: ['Test Customer', 'Customer ID : 12345'],
            orderId: "23-433-29",
            rating: { value: 4, round: 0.5 }
        },
    ];

    const renderData = (data: InfoItem, index: number) => {

        return (

            <div className="card p-3" key={index}>
                <div className="flex flex-wrap justify-between items-center">
                    <div className="flex items-center gap-4 ">

                        <div className="grid grid-col sm:grid-cols- gap-1">
                            {mobileMode ?
                                <div className="m-auto w-full">
                                    <div className="flex justify-center items-center">
                                        <img src={data.icon} className="text-2xl text-gray-600 mr-2" />
                                    </div>
                                    <div className="flex items-center flex-wrap gap-1 lg:gap-2">
                                        <p className="text-2sm text-gray-700 font-medium">Test Customer</p>
                                        <p className="text-2sm text-gray-700 font-medium">Customer ID : 12345</p>
                                    </div>
                                    <div className="grid justify-start gap-6 lg:text-end py-2">
                                        <CommonRating rating={data.rating.value} round={data.rating.round} />
                                    </div>
                                </div>
                                :
                                <div className="flex justify-between">
                                    <div className="flex justify-center items-center">
                                        <img src={data.icon} className="text-2xl text-gray-600 mr-2" />
                                        <div className="flex items-center flex-wrap gap-1 lg:gap-2">
                                            <p className="text-sm text-gray-500 font-medium">Test Customer</p>
                                            <p className="text-sm text-gray-500 font-medium">Customer ID : 12345</p>
                                        </div>
                                    </div>
                                    <div className="grid justify-end gap-6 lg:text-end">
                                        <CommonRating rating={data.rating.value} round={data.rating.round} />
                                    </div>
                                </div>
                            }
                            <div className="flex justify-start">
                             <p className="text-sm text-gray-500 font-medium">Order ID : {data.orderId}</p>
                             </div>
                            <a
                                href="#"
                                className="text-base font-medium text-gray-900 hover:text-primary-active mb-px"
                            >
                                {data.title}
                            </a>
                            <span className="text-2sm text-gray-700">{data.description}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 lg:gap-12">
                       
                    </div>
                </div>
            </div>
        );
    };

    return (
        <DriverWrapper>
            <Container>
                <div className="my-4">
                    <div className="flex flex-col gap-5 lg:gap-7.5">
                        {items.map((data: any, index: number) => {
                            return renderData(data, index);
                        })}
                    </div>
                </div>
            </Container>
        </DriverWrapper>
    )
}

export default DriverReview;


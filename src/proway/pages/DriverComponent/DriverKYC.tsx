import React, { useState } from "react";
import DriverWrapper from "./DriverWrapper";
import { Container } from "@/components";
import { useResponsive } from "@/hooks";
import { ModalSearchNoResults } from "@/partials/modals/search";
import { Grid } from "@/proway/components/Grid";
import { DocFileUploader } from "@/partials/crud/DocFileUploader";

const DriverKYC = () => {
    const mobileMode = useResponsive('down', 'lg');
    const [passport, setPassport] = useState("/media/demo-img/password.png");
    const [driverLicence, setDriverLicence] = useState("/media/demo-img/DL-front.png");
    const [coSigner, setCoSigner] = useState(null);
    const [nationalId, setNationalId] = useState(null);

    return (
        <DriverWrapper>
            <Container className="my-4">
                <Grid gap='5' lgGap='7.5' col='1' smCol='1' mdCol='2' lgCol='4' xlCol='4'>
                    <div className="min-h-[200px]">
                        <div className="flex items-center flex-wrap gap-3 lg:gap-5 justify-center">
                            <p className="text-2sm text-gray-700 font-bold">Passport</p>
                        </div>
                        <div className="text-gray-700 text-2sm font-normal min-w-32 text-center my-4">
                            File format JPEG, PNG Image
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center items-center">
                                <DocFileUploader file={passport} setFile={setPassport} />
                            </div>
                        </div>
                    </div>
                    <div className="min-h-[200px]">
                        <div className="flex items-center flex-wrap gap-3 lg:gap-5 justify-center">
                            <p className="text-2sm text-gray-700 font-bold">Driver Licence</p>
                        </div>
                        <div className="text-gray-700 text-2sm font-normal min-w-32 text-center my-4">
                            File format JPEG, PNG Image
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center items-center">
                                <DocFileUploader file={driverLicence} setFile={setDriverLicence} />
                            </div>
                        </div>
                    </div>
                    <div className="min-h-[200px]">
                        <div className="flex items-center flex-wrap gap-3 lg:gap-5 justify-center">
                            <p className="text-2sm text-gray-700 font-bold">Co-Signer</p>
                        </div>
                        <div className="text-gray-700 text-2sm font-normal min-w-32 text-center my-4">
                            File format JPEG, PNG Image
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center items-center">
                                <DocFileUploader file={coSigner} setFile={setCoSigner} />
                            </div>
                        </div>
                    </div>
                    <div className="min-h-[200px]">
                        <div className="flex items-center flex-wrap gap-3 lg:gap-5 justify-center">
                            <p className="text-2sm text-gray-700 font-bold">National ID</p>
                        </div>
                        <div className="text-gray-700 text-2sm font-normal min-w-32 text-center my-4">
                            File format JPEG, PNG Image
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center items-center">
                                <DocFileUploader file={nationalId} setFile={setNationalId} />
                            </div>
                        </div>
                    </div>
                </Grid>
                {/* <ModalSearchNoResults 
                    title={"No result found!"} 
                    description="Page is work in Progress!"
                /> */}
            </Container>
        </DriverWrapper>
    )
}

export default DriverKYC;


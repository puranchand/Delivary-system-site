import { useResponsive } from '@/hooks';
import { Container } from '@/components';
import { Separator } from '@/components/ui/separator';
import { Navbar } from '@/proway/components/OperationNav';
import { INavbarMenuItems } from '@/layouts/demo5';
import { useParams } from 'react-router';
import DriverWrapper from '../DriverWrapper';

interface propsType {
    className: string;
    children: string | JSX.Element | JSX.Element[];
    navList: INavbarMenuItems;
}

const DriverVehicleWrapper = (props: propsType) => {
    const mobileMode = useResponsive('down', 'sm');
    const { id } = useParams();

    const dataItems: INavbarMenuItems = [
        {
            title: 'Vehicle Info',
            path: `/drivers/${id}/vehicle/info`,
        },
        {
            title: 'Vehicle Notes',
            path: `/drivers/${id}/vehicle/notes`,
        }
    ];

    const renderdriverInfo = () => {
        return (
            <>
                <div className="card">
                    <Navbar data={props.navList ? props.navList : dataItems} classes="bg-[--tw-header-bg] dark:bg-[--tw-header-bg-dark] mb-0 px-4 lg:px-8" />
                    <Separator className='mb-2' />
                    <div>
                        {props.children}
                    </div>
                </div>
            </>
        )
    }

    return (
        <DriverWrapper>
                <div className={`${props.className} vehicle-wrapper w-full ${mobileMode ? 'mt-4' : 'mt-2'}`}>
                    <div className='w-full z-10'>
                        <Container>
                            {renderdriverInfo()}
                        </Container>
                    </div>
                </div>
        </DriverWrapper>


    )
}

export default DriverVehicleWrapper;
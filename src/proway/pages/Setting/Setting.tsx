/* eslint-disable prettier/prettier */
import { Container } from '@/components';
import { BreadcrumbTypes } from '@/components/menu';
import CustomBreadCrumbs from '../../components/CustomBreadCrumbs';
import SettingWrapper from '@/proway/components/SettingWrapper';

const routeConfig: BreadcrumbTypes = [
    {
        title: 'Settings',
        path: '/settings/users',
        active: true,
    },
    {
        title: 'Users',
        path: '/settings/users',
        active: true
    },
]

const Setting = (props: any) => {
    const { pageTitle = "Customer List", totalCount = 0, breadcrumbRoutes = [...routeConfig], upperContent} = props;

    return (
        <SettingWrapper>
            <div className='px-0'>
                <Container>
                    <div className='px-0'>
                        <CustomBreadCrumbs data={breadcrumbRoutes} />
                    </div>
                    <div className='mt-4 mb-2'>
                        {upperContent ? upperContent : <div className="card-header pt-0 flex-wrap gap-2 px-0 border-b-0">
                            <h3 className="card-title font-medium text-2xl leading-4">
                                {pageTitle}
                                {totalCount ? <p className='text-sm'>Total: {totalCount}</p> : ""}
                            </h3>
                        </div>}
                    </div>
                </Container>
                <>
                    {props.children}
                </>
            </div>
        </SettingWrapper>
    )
}

export default Setting;
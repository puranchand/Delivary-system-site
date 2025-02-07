/* eslint-disable prettier/prettier */
import DashboardWrapper from './DashboardWrapper';


const Dashboard = (props: any) => {

    return (
        <DashboardWrapper>
            <div className='px-0'>
                <>
                    {props.children}
                </>
            </div>
        </DashboardWrapper>
    )
}

export default Dashboard;
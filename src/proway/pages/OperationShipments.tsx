import React from 'react'
import OperationHeader from '../components/OperationHeader';
import OperationWrapper from '../components/OperationWrapper';

const OperationShipments = () => {

    return (
        <OperationWrapper>
            <OperationHeader />
            <div className='w-full z-10 h-full flex justify-center items-center'>
                <h4 className='text-black'>Operation Shipments Page</h4>
            </div>
        </OperationWrapper>
    )
}

export default OperationShipments;
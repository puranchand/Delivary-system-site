import React from 'react'
import type { RootState } from '../../redux/store'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '../../redux/counterSlice'

export function Dashboard() {
    // const count = useSelector((state: RootState) => state.counter.value)
    // const dispatch = useDispatch()

    return (
        <div className='h-full w-full flex justify-center items-center'>
            <div className='text-2xl'>
                <h4 className='text-black'>In Progress</h4>
                {/* <div>
                    <button
                        aria-label="Increment value"
                        onClick={() => dispatch(increment())}
                    >
                        Increment
                    </button>
                    <span>{count}</span>
                    <button
                        aria-label="Decrement value"
                        onClick={() => dispatch(decrement())}
                    >
                        Decrement
                    </button>
                </div> */}

            </div>
        </div>
    )
}
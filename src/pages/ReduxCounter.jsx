import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ReduxCounter = () => {
    // let counterStore = useSelector(store => store)
    // let count = counterStore.count

    // let count = useSelector(store => store.count)

    let { count } = useSelector(store => store.counterStore)
    const dispatch = useDispatch()

    return (
        <div className='h-[80vh] flex justify-center items-center text-3xl'>
            <h1>Count: {count}</h1>
            <button onClick={()=>dispatch({type: "INCREASE"})}>INCREASE</button>
        </div>
    )
}

export default ReduxCounter
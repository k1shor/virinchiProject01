import React, { useContext } from 'react'
import Student from '../components/Student'
import { MyContext } from '../hooks/MyContext'

const Classroom = () => {
    let msg = useContext(MyContext)
    return (
        <div>
            <h1>{msg}</h1>
            <Student name='Shaktiman' roll='1' address='delhi' />
            {/* {name: 'Shaktiman', roll: '1', address: 'delhi'} */}
            <Student name="Ram" roll='2' address='kathmandu' />
            <Student name='shyam' roll='3' address='lalitpur' />
            <Student name='sita' />
        </div>
    )
}

export default Classroom
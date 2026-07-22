import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import First from './First'
import Second from './Second'
import LetConstVar from './pages/LetConstVar'
import RevisionLayout from './components/layouts/RevisionLayout'
import PageNotFound from './pages/PageNotFound'
import Layout from './components/layouts/Layout'
import Homepage from './pages/Homepage'
import Counter from './hooks/Counter'
import Classroom from './pages/Classroom'
import DataFetch from './hooks/DataFetch'
import Post from './hooks/Post'
import ReduxCounter from './pages/ReduxCounter'
import ReduxPersons from './pages/ReduxPersons'

const MyRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>

                    {/* landing page */}
                    <Route index element={<Homepage />} />
                    {/* or
            <Route path='/' element={<First/>} /> */}

                    <Route path='/second' element={<Second />} />
                    <Route path='/revision' element={<RevisionLayout />}>
                        <Route path='topic1' element={<LetConstVar />} />
                        <Route index element={<First />} />

                    </Route>
                    <Route path='counter' element={<Counter />} />
                    <Route path='class' element={<Classroom />} />
                    <Route path='posts' element={<DataFetch />} />

                    <Route path='/post/:id' element={<Post />} />

<Route path='reduxcounter' element = {<ReduxCounter/>} />
<Route path='person' element = {<ReduxPersons/>} />

                    {/* <Route path='/post/*' element={<PageNotFound />} /> */}

                    <Route path='*' element={<PageNotFound />} />

                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default MyRoutes
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import First from './First'
import Second from './Second'
import LetConstVar from './pages/LetConstVar'
import RevisionLayout from './components/layouts/RevisionLayout'
import PageNotFound from './pages/PageNotFound'
import Layout from './components/layouts/Layout'
import Homepage from './pages/Homepage'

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

                    <Route path='*' element={<PageNotFound />} />

                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default MyRoutes
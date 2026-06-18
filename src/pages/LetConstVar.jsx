import React from 'react'

const LetConstVar = () => {
    function add() {
        var a = 5
        let b = 4
        return a + b
    }


    return (
        <div>
            a = {a}

            <h1 className='text-2xl text-center underline text-blue-400 bg-slate-300! py-5 font-bold hover:text-5xl md:text-3xl'>Let/Const/Var</h1>

            <div className="lg:grid lg:grid-cols-3">
                <div>
                    <h2>LET</h2>
                    <ul>
                        <li>defines variable</li>
                    </ul>
                </div>
                <div>
                    <h2>CONST</h2>
                </div>
                <div>
                    <h2>VAR</h2>
                </div>
            </div>




        </div>
    )
}

export default LetConstVar
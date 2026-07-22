import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const DataFetch = () => {
    let [posts, setPosts] = useState([])
    let [length, setLength] = useState(20)

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts`)
            .then((response) => {
                return response.json()
            })
            .then(data => setPosts(data.slice(0, length)))
            .catch((error) => { console.log(error) })
    }, [length])

    return (
        <div>
            {
                posts.map((post) => {
                    return <div className='p-5 shadow-2xl rounded-2xl' key={post.id}>
                        <Link to={`/post/${post.id}`}>
                            {post.id}. {post.title}
                        </Link>

                    </div>
                })
            }
            {
                length < 100 ?
                <button onClick={() => setLength(length + 20)}>SHOW MORE</button>
                :
                <div>ALL posts loaded</div>
            }
            {
                length> 20 &&
                <button onClick={() => setLength(length - 20)}>SHOW LESS</button>
            }
        </div>
    )
}

export default DataFetch
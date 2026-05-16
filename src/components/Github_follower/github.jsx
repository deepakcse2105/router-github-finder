import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Github() {

  const [data, setData] = useState([])

  const { username } = useParams()

  useEffect(() => {

    fetch (`https://api.github.com/users/${username}`)
      .then((response) => response.json())
      .then((data) => setData(data))

  }, [username])

  return (
    <div>
{
    data && (
        <h1>{data.followers}</h1>
    )
}
      {data && (
        <div>
          <img
            src={data.avatar_url}
            alt=""
            width="100"
          />

          
        </div>
      )}
      {( data &&
        <h1>
{data.login}
        </h1>)
      }

    </div>
  )
}

export default Github
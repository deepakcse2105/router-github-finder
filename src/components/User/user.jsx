import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

function User() {




  const {userid} = useParams()




  return (
    <div>
      <div className='bg-blue-600 p-3 text-3xl text-cyan-50'>user : {userid}</div>
    </div>
  )
}

export default User

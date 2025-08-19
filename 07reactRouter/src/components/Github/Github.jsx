import React from 'react'
import { useLoaderData } from 'react-router-dom'

export default function Github() {
  const data = useLoaderData()

  return (
    <div className="text-center m-4 bg-gray-700 text-white p-4 text-3xl">
      Github Followers: {data.followers}
      <br />
      <img src={data.avatar_url} alt="Avatar" width={300} />
    </div>
  )
}

// 🔑 FIX: return the data
export const githubinfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/hiteshchoudhary')
  const data = await response.json()
  return data
}

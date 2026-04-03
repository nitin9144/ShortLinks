"use client"
import React, { useEffect, useState } from 'react'
const page = () => {
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState(false)
    const [url, seturl] = useState("")

    const generate=async()=>{
        const res = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ url: url, shorturl: shorturl })
        })
        const result = await res.json()
        console.log(result)
        setgenerated(true)
    }
  return (
    <div className='flex flex-col'>
      <input type="text" value={shorturl} placeholder='Short url' onChange={e => setshorturl(e.target.value)} />
      <input type="text" value={url} placeholder='enter url' onChange={ e=>{ seturl(e.target.value); console.log({url})}} className='' />
      <div>
generated url:
      {shorturl}
      </div>
      <div className='bg-amber-300'>
      <button onClick={generate}>Generate</button>
      </div>
    </div>
  )
}

export default page

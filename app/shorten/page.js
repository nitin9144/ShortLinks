"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
const Page = () => {
  const [shorturl, setshorturl] = useState("")
  const [url, seturl] = useState("")
  const [generated, setgenerated] = useState("")
const [docs, setdocs] = useState([])
  const generate = async () => {
    try {
      if (url === "" || shorturl === "") {
        return alert("please enter the fields")
      }
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url, shorturl: shorturl })
      })
      const result = await res.json()
      if (result.success) {
        setgenerated(`${process.env.NEXT_PUBLIC_HOST || "/"}/${shorturl}`)
        seturl("")
        setshorturl("")
        alert(result.message)
      } else {
        alert(result.message || "Something went wrong")
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/links"); // Assuming you have an API route to GET links
        const result = await res.json();
        if (result.success) {
          setdocs(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch links", error);
      }
    })();


  }, [])

  return (
    <div className='flex flex-col'>
      <input type="text" value={url} placeholder='enter url' onChange={e => { seturl(e.target.value) }} className='' />
      <input type="text" value={shorturl} placeholder='Short url' onChange={e => setshorturl(e.target.value)} />

      <div className='bg-amber-300'>
        <button onClick={generate}>Generate</button><br />
        {
          generated && <Link href={generated} target="_blank"> <code><span>Link:{generated}</span></code></Link>
        }
      </div>

      <div className="mt-10">
        <h2 className="font-bold text-xl">Your Links</h2>
        {docs.map((item, index) => (
          <div key={index} className="p-2 border-b flex gap-4">
            <span className="font-semibold">{item.shorturl}:</span>
            <span className="text-gray-500">{item.url}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Page
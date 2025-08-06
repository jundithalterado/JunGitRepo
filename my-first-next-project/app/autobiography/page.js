
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Bio() {
  return (
    <div>
        <h1>My Autobiography</h1>
        <Link href="/">Go back to Home</Link>
        <Image
          src="/cloud.webp"
          alt="An image of a cloud"
          width={500}
          height={300}
        />  
    </div>
  )
}

export default Bio
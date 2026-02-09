import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <>
      <section>
        <img className='mx-auto w-[800px]' src="https://assets.dochipo.com/editor/animations/404-error/45944626-6789-4eb1-8c49-28696d67a690.gif" alt="" />
      </section>

      <div className='flex justify-center mb-2 mt-4'>
        <Link to={"/"}>
          <Button sx={{ backgroundColor: '#f98b15ff' }} variant="contained">Back to Home</Button>

        </Link>   
         </div>

    </>
  )
}

export default Pnf
import React from 'react'
import { Container } from 'react-bootstrap'
import SectorCard from './sector-card'

const SlugForSectors = ({ currentSector, otherSectors }) => {
  return (
    <Container className="py-5">
    <h2 className="text-center mb-4">{currentSector.title}</h2>
    <p className="text-center">{currentSector.description}</p>
    <div className="mt-5">
      <SectorCard sectors={otherSectors} />
    </div>
  </Container>  )
}

export default SlugForSectors
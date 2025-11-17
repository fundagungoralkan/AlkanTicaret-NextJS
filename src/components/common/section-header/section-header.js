import React from 'react'
import "./section-header.scss"

export const SectionHeader = ({title}) => {
  return (
    <h2 className='section-header'>{title}</h2>
  )
}

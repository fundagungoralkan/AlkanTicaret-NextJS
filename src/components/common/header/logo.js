import { appConfig } from '@/helpers/config'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { NavbarBrand } from 'react-bootstrap'

const Logo = () => {
  return (
    <NavbarBrand href="/" as={Link}>
  
    </NavbarBrand>
  )
}

export default Logo
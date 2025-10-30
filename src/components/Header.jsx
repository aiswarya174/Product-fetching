import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { RiShoppingBag2Fill } from "react-icons/ri";
import { FaHome } from "react-icons/fa";
import { MdPageview } from "react-icons/md";
import Stack from 'react-bootstrap/Stack';

function Header() {
  return (
    <div>
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home"><RiShoppingBag2Fill className='fs-1 me-2' />SHOPNSHOP</Navbar.Brand>
          <Stack direction="horizontal" gap={3}>
          <Nav className="mx-4">
            <Nav.Link href="#home"><FaHome className='fs-1 me-2' />HOME</Nav.Link>
            <Nav.Link href="#features"><MdPageview className='fs-1 me-2'/>VIEW ALL PRODUCTS</Nav.Link>
          </Nav>
          </Stack>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
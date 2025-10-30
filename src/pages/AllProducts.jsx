import React, { useEffect } from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom'
import { useState } from 'react';

function AllProducts() {
    // 1. Define url
    const baseUrl = 'https://dummyjson.com/products'

    // 4. Create a state for holding products
    const [products,setProducts]=useState([]) 

    // 2. Defne a function to fetch data from url

    const getData = async () => {
        const response = await fetch(baseUrl)
        console.log(response);
        const productData = await response.json()
        console.log(productData.products);
        setProducts(productData.products)



    }
    // 3. Call the API function

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <Row className='m-5'>
                {
                    products.length > 0 ?
                        products.map((item) => {
                            return(
                            <Col className='m-3'>
                                <Link to={`/viewproducts/${item.id}`} style={{ textDecoration: 'none', }}>
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Img variant="top" src="https://maatbeauty.com/wp-content/uploads/08/61Ql0C1FciL._AC_SL1500_.jpg" />
                                        <Card.Body className='text-center'>
                                            <Card.Title >{item.title}</Card.Title>
                                            <Card.Body>${item.price}</Card.Body>

                                            <Button variant="dark">Buy Now</Button>
                                        </Card.Body>
                                    </Card>
                                </Link>
                            </Col>
                          )
                        })
                        :"Empty"
                    }
            </Row>
        </div>
    )
}

export default AllProducts
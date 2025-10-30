import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react'
import { useState } from 'react'

function ViewProducts() {
    // 1. get products id from url
    const {id} = useParams()
    console.log(id);
    // Define url
     const baseUrl=`https://dummyjson.com/products/${id}`
    
     // Create a state for holding products
     const [products,setProducts]=useState({})
     
     //Define a function to fetch data from the url
    const viewData=async ()=>{
        const response=await fetch(baseUrl)
        console.log(response);
        const productData=await response.json()
        console.log(productData); //product data as object
        setProducts(productData)
        
        
    }
useEffect(()=>{
    viewData()
},[id])


  return (
    <div className="d-flex justify-content-center mt-4">
      <Card style={{ width: '20rem' }}>
        <Card.Img variant="top" src={products?.thumbnail} alt='' />
        <Card.Body>
          <Card.Title>{products.title}</Card.Title>
          <Card.Text>{products.description}</Card.Text>
          <Card.Text>
            <strong>Price: ${products.price}</strong>
          </Card.Text>
          <Button variant="primary">Buy Now</Button>
        </Card.Body>
      </Card>
    </div>
  );

    
}

export default ViewProducts
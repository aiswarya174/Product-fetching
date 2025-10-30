import React from 'react'
import './LandingPage.css'
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';
function LandingPage() {
    return (
        <div>
            <section className='bg'>
                <Carousel>
                    <Carousel.Item>
                        <img src="https://cdn.pixabay.com/photo/2018/01/14/00/05/makeup-3081015_1280.jpg" alt="" />
                        https://cdn.pixabay.com/photo/2020/03/27/17/03/shopping-4974313_1280.jpg
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src="https://cdn.pixabay.com/photo/2020/12/17/13/34/discount-5839311_1280.jpg" alt="" />
                        
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src="https://cdn.pixabay.com/photo/2020/03/27/17/03/shopping-4974313_1280.jpg" alt="" />
                    </Carousel.Item>
                </Carousel>
                <section className='text-center mt-3'>
                <Link to={'/allproducts'}>
                <Button variant="dark" size='lg' className='text-center'>VIEW OUR PRODUCTS</Button>
                </Link>
            </section>
            </section>
            

        </div>
    )
}

export default LandingPage

import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='p-2 flex gap-5  items-center bg-base-200'>
            <p className='text-base-100 bg-secondary  px-3'>Latest </p>
            <Marquee className='flex gap-5' pauseOnHover={true} direction='right'>

                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis sit quo nulla illo hic repellendus quae dolores enim, aliquam maxime.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis sit quo nulla illo hic repellendus quae dolores enim, aliquam maxime.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis sit quo nulla illo hic repellendus quae dolores enim, aliquam maxime.</p>
            </Marquee>



        </div>
    );
};

export default LatestNews;
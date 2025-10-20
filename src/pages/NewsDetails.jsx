import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import NewsDetailsCard from '../components/NewsDetailsCard';
import RightAside from '../components/HomeLayout/RightAside';
import { useLoaderData, useParams } from 'react-router';


const NewsDetails = () => {
    const data = useLoaderData()
    const { id } = useParams()
    const [news, setNews] = useState({})

    useEffect(() => {
        const flterData = data.find(singleNews => singleNews.id == id)
        setNews(flterData)
    }, [data, id])

    return (
        <div>
            <header className='my-5'>
                <Header />
            </header>
            <main className=' w-11/12 mx-auto grid grid-cols-12'>
                <section className='col-span-9'>
                    <NewsDetailsCard news={news} />
                </section>
                <aside className='col-span-3'>
                    <RightAside />
                </aside>

            </main>
        </div>
    );
};

export default NewsDetails;
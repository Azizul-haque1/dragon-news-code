import React, { use } from 'react';
import { NavLink } from 'react-router';


const categoryPromise = fetch('/categories.json').then(res => res.json())

const Categories = () => {
    const categoriesData = use(categoryPromise)

    return (
        <div>
            <h2 className=' font-bold'>All categories({categoriesData.length}) </h2>

            <div className="category grid grid-cols-1 text-left mt-5 gap-3">
                {
                    categoriesData.map((category) => (
                        <NavLink
                            key={category.id}
                            to={`/category/${category.id}`}

                            className='btn flex  border-0 text-accent shadow-none bg-base-100 hover:bg-base-200 hover:shadow '
                        >{category.name}</NavLink>
                    ))
                }
            </div>
        </div>
    );
};

export default Categories;
import { FaEye, FaStar } from "react-icons/fa";
import { MdOutlineBookmarkAdd, MdShare } from "react-icons/md";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
    const { id,
        title,
        rating,
        total_view,
        author,
        thumbnail_url,
        details,
        tags,
    } = news;

    return (
        <div className="card bg-base-200 shadow-lg rounded-2xl overflow-hidden">
            {/* Author Info */}
            <div className="flex justify-between items-center p-4 border-b">
                <div className="flex items-center gap-3">
                    <img
                        src={author.img}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold text-gray-800">{author.name}</h3>
                        <p className="text-sm text-gray-500">
                            {new Date(author.published_date).toDateString()}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-xl text-gray-500">
                    <MdOutlineBookmarkAdd className="cursor-pointer hover:text-primary" />
                    <MdShare className="cursor-pointer hover:text-primary" />
                </div>
            </div>

            {/* Image */}
            <figure>
                <img
                    src={thumbnail_url}
                    alt={title}
                    className="w-full h-56 object-cover"
                />
            </figure>

            {/* Content */}
            <div className="card-body">
                <h2 className="card-title text-lg font-semibold text-gray-900">
                    {title}
                </h2>
                <p className="text-sm text-gray-600 mt-2">
                    {details.slice(0, 200)}...
                    <Link to={`/news-details/${id}`} className="text-primary font-medium cursor-pointer hover:underline">
                        Read More
                    </Link>
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                        <span
                            key={i}
                            className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center mt-4 pt-3 border-t text-sm text-gray-500">
                    <div className="flex items-center gap-1 text-warning">
                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className={i < rating.number ? "text-warning" : "text-gray-300"} />
                        ))}
                        <span className="ml-1 text-gray-700">{rating.number}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaEye />
                        <span>{total_view}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;

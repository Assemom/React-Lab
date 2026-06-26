import React, { useEffect, useState, useMemo } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { instance } from '@/lib/axiosInstance';
import Loader from '@/Loader';
import { Button } from '@/components/ui/button';

const ProductPage = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);

                const response = await instance.get();

                setProducts(response.data);
            } catch (error) {
                console.error(error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const categories = useMemo(() => {
        const cats = [...new Set(products.map((p) => p.category))];
        return ['All', ...cats];
    }, [products]);

    const filteredProducts = useMemo(() => {
        let result = products;

        if (selectedCategory !== 'All') {
            result = result.filter((p) => p.category === selectedCategory);
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter((p) =>
                p.title.toLowerCase().includes(q)
            );
        }

        return result;
    }, [products, selectedCategory, searchQuery]);

    return (
        <>
            {error && (
                <div className="text-red-500 text-center my-5">
                    {error}
                </div>
            )}

            {loading && (
                <div className="flex justify-center items-center min-h-[50vh]">
                    <Loader />
                </div>
            )}

            {!loading && !error && (
                <>
                    <div className="flex flex-col sm:flex-row gap-3 m-5 items-center">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="border rounded p-2 w-full sm:w-64"
                        />

                        <div className="flex flex-wrap gap-2">
                            {categories.map((cat) => (
                                <Button
                                    key={cat}
                                    variant={selectedCategory === cat ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat === 'All' ? 'All' : cat}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 m-5">
                        {filteredProducts.map((product) => (
                            <Link
                                key={product.id}
                                to={`/products/${product.id}`}
                            >
                                <Card
                                    size="sm"
                                    className="mx-auto w-full max-w-sm h-full hover:shadow-lg transition"
                                >
                                    <CardHeader>
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-40 h-40 object-contain mx-auto"
                                        />

                                        <CardTitle className="line-clamp-2">
                                            {product.title}
                                        </CardTitle>

                                        <CardDescription className="line-clamp-3">
                                            {product.description}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent>
                                        <p
                                            className={`font-bold ${product.price > 100
                                                    ? 'text-blue-600'
                                                    : 'text-green-600'
                                                }`}
                                        >
                                            Price: ${product.price}
                                        </p>

                                        <p>Rate: {product.rating.rate}</p>

                                        <p>
                                            Available in stock:{' '}
                                            {product.rating.count}
                                        </p>

                                        {product.category && (
                                            <p className="text-xs text-gray-500 mt-1 capitalize">
                                                {product.category}
                                            </p>
                                        )}

                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                dispatch(addToCart(product));
                                            }}
                                            className="mt-3 w-full bg-black text-white p-2 rounded cursor-pointer"
                                        >
                                            Add to Cart
                                        </button>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <p className="text-center text-gray-500 my-10">
                            No products match your search.
                        </p>
                    )}
                </>
            )}
        </>
    );
};

export default ProductPage;

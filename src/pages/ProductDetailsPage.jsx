import React, { useEffect, useState } from 'react';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import { useParams } from 'react-router';
import { instance } from '@/lib/axiosInstance';
import Loader from '@/Loader';

const ProductDetailsPage = () => {
    const { id } = useParams();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);

                const response = await instance.get(`/${id}`);

                setProduct(response.data);
            } catch (error) {
                console.error(error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading) {
        return (
            <div className="text-center my-10">
                <Loader></Loader>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-red-500 text-center my-10">
                {error}
            </div>
        );
    }

    return (
        <>
            {product && (
                <div className="flex justify-center p-5">
                    <Card
                        size="sm"
                        className="w-full max-w-lg"
                    >
                        <CardHeader>
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-56 h-56 object-contain mx-auto"
                            />

                            <CardTitle>
                                {product.title}
                            </CardTitle>

                            <CardDescription>
                                {product.description}
                            </CardDescription>
                        </CardHeader>

                        <CardContent>
                            <p
                                className={`font-bold text-xl ${product.price > 100
                                    ? 'text-blue-600'
                                    : 'text-green-600'
                                    }`}
                            >
                                Price: ${product.price}
                            </p>

                            <p className="mt-2">
                                Category: {product.category}
                            </p>

                            <p className="mt-2">
                                Rate: {product.rating.rate}
                            </p>

                            <p className="mt-2">
                                Available in stock:{' '}
                                {product.rating.count}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    );
};

export default ProductDetailsPage;
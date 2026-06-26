import { Link } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '@/store/cartSlice';
import { useAuthStore } from '@/store/useAuthStore';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

const CartPage = () => {
    const user = useAuthStore((s) => s.user);
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    if (!user) {
        return (
            <div className="text-center my-20">
                <h2 className="text-2xl font-bold mb-4">
                    Please log in to view your cart
                </h2>
                <Link
                    to="/login"
                    className="inline-block bg-black text-white px-6 py-2 rounded"
                >
                    Login
                </Link>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="text-center my-20">
                <p className="text-lg">Your cart is empty.</p>
                <Link
                    to="/products"
                    className="inline-block mt-4 bg-black text-white px-6 py-2 rounded"
                >
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 m-5">
            {cartItems.map((item, index) => (
                <Card key={item.id + '-' + index} className="mx-auto w-full max-w-sm">
                    <CardHeader>
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-40 h-40 object-contain mx-auto"
                        />
                        <CardTitle className="line-clamp-2">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-bold">Price: ${item.price}</p>
                        <button
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="mt-3 w-full bg-red-500 text-white p-2 rounded cursor-pointer"
                        >
                            Remove
                        </button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default CartPage;

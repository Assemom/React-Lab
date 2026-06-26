import React from 'react';
import { NavLink, Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import { useAuthStore } from '@/store/useAuthStore';
import { Badge } from '@/components/ui/badge';

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
);

const MainLayout = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { user, logout } = useAuthStore();

    return (
        <div className='flex flex-col min-h-screen'>
            <nav className='sticky top-0 z-10 w-full border-b shadow-sm p-4 bg-white'>
                <ul className='container flex mx-auto justify-between items-center'>
                    <li>
                        <NavLink
                            to='/'
                            className={({ isActive }) =>
                                `font-medium ${isActive ? 'text-blue-500' : 'hover:text-blue-500'}`
                            }>
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to='/products'
                            className={({ isActive }) =>
                                `font-medium ${isActive ? 'text-blue-500' : 'hover:text-blue-500'}`
                            }>
                            Products
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to='/cart'
                            className={({ isActive }) =>
                                `font-medium ${isActive ? 'text-blue-500' : 'hover:text-blue-500'}`
                            }>
                            <span className="flex items-center gap-1">
                                <CartIcon />
                                {cartItems.length > 0 && (
                                    <Badge variant="default" className="h-5 min-w-5 px-1">{cartItems.length}</Badge>
                                )}
                            </span>
                        </NavLink>
                    </li>

                    {user ? (
                        <li className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Hello, {user.name}</span>
                            <button
                                onClick={logout}
                                className="text-sm text-red-500 hover:text-red-700 cursor-pointer"
                            >
                                Logout
                            </button>
                        </li>
                    ) : (
                        <>
                            <li>
                                <NavLink
                                    to='/login'
                                    className={({ isActive }) =>
                                        `font-medium ${isActive ? 'text-blue-500' : 'hover:text-blue-500'}`
                                    }>
                                    Login
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to='/register'
                                    className={({ isActive }) =>
                                        `font-medium ${isActive ? 'text-blue-500' : 'hover:text-blue-500'}`
                                    }>
                                    Register
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>
            </nav>

            <main className='container grow mx-auto p-10 max-w-3xl'>
                <Outlet />
            </main>

            <footer className='border-t p-6 text-center text-sm'>
                <p>© 2026 ITI by Assem Omar</p>
            </footer>
        </div>
    );
};

export default MainLayout;

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';

const HomePage = () => {
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(true);

    const handleNavigation = () => {
        if (isLoggedIn) {
            navigate('/products');
        } else {
            navigate('/login');
        }
    };

    return (
        <>
            <div className="flex gap-3 m-5">
                <Button onClick={handleNavigation}>
                    Navigate
                </Button>

                <Button
                    variant="outline"
                    onClick={() => setIsLoggedIn(!isLoggedIn)}
                >
                    Change Login State
                </Button>
            </div>

            <p className="m-5">
                Is Logged In ? {isLoggedIn ? '✅' : '❌'}
            </p>
        </>
    );
};

export default HomePage;
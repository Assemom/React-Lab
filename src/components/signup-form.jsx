import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/store/useAuthStore';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const usernameRegex = /^\S+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{8,}$/;

function validate(data) {
    const newErrors = {};

    if (!data.name.trim()) {
        newErrors.name = 'Name is required';
    }

    if (!data.email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!emailRegex.test(data.email)) {
        newErrors.email = 'Enter a valid email address';
    }

    if (!data.username.trim()) {
        newErrors.username = 'Username is required';
    } else if (!usernameRegex.test(data.username)) {
        newErrors.username = 'Username cannot contain spaces';
    }

    if (!data.password) {
        newErrors.password = 'Password is required';
    } else if (!passwordRegex.test(data.password)) {
        newErrors.password =
            'Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character';
    }

    if (!data.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
    } else if (data.confirmPassword !== data.password) {
        newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
}

export function SignupForm() {
    const navigate = useNavigate();
    const register = useAuthStore((s) => s.register);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const updated = { ...formData, [name]: value };
        setFormData(updated);

        if (submitted) {
            setErrors(validate(updated));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            register(formData.name, formData.email, formData.password);
            alert(JSON.stringify(formData, null, 2));
            navigate('/');
        }
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <h2 className="text-2xl font-bold text-center">
                Register
            </h2>

            <div>
                <input
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
            </div>

            <div>
                <input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
            </div>

            <div>
                <input
                    name="username"
                    placeholder="User Name"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                />
                {errors.username && (
                    <p className="text-red-500 text-sm mt-1">{errors.username}</p>
                )}
            </div>

            <div>
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                />
                {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
            </div>

            <div>
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full border rounded p-2"
                />
                {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                )}
            </div>

            <button
                type="submit"
                className="w-full bg-black text-white p-2 rounded cursor-pointer"
            >
                Register
            </button>
        </form>
    );
}

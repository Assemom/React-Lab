import { LoginForm } from '@/components/login-form';

const LoginPage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-sm">
                <LoginForm />
            </div>
        </div>
    );
};

export default LoginPage;
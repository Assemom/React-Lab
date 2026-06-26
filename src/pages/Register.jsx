import { SignupForm } from '@/components/signup-form';

const Register = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-sm">
                <SignupForm />
            </div>
        </div>
    );
};

export default Register;
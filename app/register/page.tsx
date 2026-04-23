"use client"
import { useRouter } from 'next/navigation';
import react from 'react'

function RegisterPage() {
    const [email, setEmail] = react.useState('');
    const [password, setPassword] = react.useState('');
    const [confirmPassword, setConfirmPassword] = react.useState('');
    const router = useRouter();

    const handleSubmit = async (e: react.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }
            ),
             
             })
             const data = await res.json();

             if(!res.ok){
                throw new Error(data.message || "Something went wrong");
             }
             console.log("User registered successfully:", data);
             router.push("/login");
            } 
            catch (error) {
                console.error("Error registering user:", error);
            }
        }


    return <div> 
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
            <input 
                type="email" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
            />
            <br />
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
            />
            <br />
            <input 
                type="password" 
                placeholder="Confirm Password" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
                required 
            />
            <br />
            <button type="submit">Register</button>
        </form>
        <div>
            Already have an account? <a href="/login">Login here</a>
        </div>
    </div>

    }

    export default RegisterPage;
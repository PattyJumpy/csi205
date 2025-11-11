import React, { useState } from 'react';
import { verifyUser } from '../data/user'


export default function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     const userData = verifyUser(username, password)
        
    //     if(userData){
    //         onLogin(userData);
    //     }else{
    //         setError('username or password error');
    //         setPassword('');
    //     }
    // };

    const handleSubmit = (e) => {
        e.preventDefault(); 
        const userData = verifyUser(username, password); 

        if (userData) {
            onLogin(userData); 
        } else {
            setError('username or password ไม่ถูกต้อง'); 
            setPassword('');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6"
            >
                <h2 className="text-2xl font-semibold text-center">เข้าสู่ระบบ</h2>

                {error && (
                    <div className="text-sm text-red-600 bg-red-50 border border-red-100 p-2 rounded">
                        {error}
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium mb-1">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Username"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
                >
                    เข้าสู่ระบบ
                </button>
            </form>
        </div>
    );
}

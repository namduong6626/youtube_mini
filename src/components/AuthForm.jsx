import React, { useState } from 'react';
// QUAN TRỌNG: Dùng "../" để nhảy ra khỏi thư mục components để tìm localStorage.js
import { registerUser, loginUser, saveApiKey, getApiKey } from '../localStorage';

function AuthForm({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [apiKey, setApiKey] = useState(getApiKey() || '');

    // State quản lý ẩn hiện mật khẩu và API Key
    const [showPassword, setShowPassword] = useState(false);
    const [showApiKey, setShowApiKey] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // 1. Kiểm tra và lưu API Key trước
        if (!apiKey) {
            alert("Vui lòng nhập YouTube API Key để sử dụng ứng dụng!");
            return;
        }
        saveApiKey(apiKey);

        // 2. Logic Đăng nhập / Đăng ký
        if (isLogin) {
            const success = loginUser(email, password);
            if (success) onLogin();
        } else {
            if (!email || !password || !confirmPassword) {
                alert("Vui lòng điền đầy đủ thông tin!");
                return;
            }

            if (password !== confirmPassword) {
                alert("Mật khẩu xác nhận không khớp!");
                return;
            }

            const success = registerUser(email, password);
            if (success) {
                setIsLogin(true);
                setConfirmPassword('');
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100 px-4">
            <div className="bg-white p-8 shadow-2xl w-full max-w-md rounded-2xl border border-gray-100">
                <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
                    {isLogin ? "Đăng nhập" : "Tạo tài khoản"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Email</label>
                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            className="border w-full p-3 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Mật khẩu</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="border w-full p-3 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="absolute right-3 top-10 text-xs font-bold text-gray-400 hover:text-red-500"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "ẨN" : "HIỆN"}
                        </button>
                    </div>

                    {/* Confirm Password (Chỉ hiện khi Đăng ký) */}
                    {!isLogin && (
                        <div className="animate-in fade-in duration-300">
                            <label className="block text-sm font-semibold text-gray-600 mb-1">Xác nhận mật khẩu</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="border w-full p-3 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    {/* API Key (Tính năng ẩn/hiện mượn từ Bài 2) */}
                    <div className="pt-4 border-t mt-4 relative">
                        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                            YouTube API Key (Cấu hình hệ thống)
                        </label>
                        <input
                            type={showApiKey ? "text" : "password"}
                            placeholder="Dán API Key của bạn tại đây"
                            className="border border-dashed w-full p-3 text-sm rounded-xl bg-gray-50 focus:bg-white outline-none transition-all"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                        />
                        <button
                            type="button"
                            className="absolute right-3 bottom-3 text-[10px] font-bold text-blue-500 hover:underline"
                            onClick={() => setShowApiKey(!showApiKey)}
                        >
                            {showApiKey ? "BẢO MẬT" : "XEM KEY"}
                        </button>
                    </div>

                    {/* Nút Submit đỏ rực kiểu YouTube */}
                    <button
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white w-full py-3.5 rounded-xl font-bold transition-all shadow-lg active:scale-95 mt-2"
                    >
                        {isLogin ? "ĐĂNG NHẬP" : "ĐĂNG KÝ NGAY"}
                    </button>
                </form>

                <div className="mt-8 text-center border-t pt-4">
                    <p className="text-sm text-gray-500">
                        {isLogin ? "Bạn chưa có tài khoản?" : "Đã có tài khoản rồi?"}
                        <button
                            className="ml-2 text-red-600 font-bold hover:underline"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setConfirmPassword('');
                            }}
                        >
                            {isLogin ? "Đăng ký ngay" : "Quay lại Đăng nhập"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AuthForm;
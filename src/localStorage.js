// ================= KHỞI TẠO HỆ THỐNG =================
// Hàm này giúp App.jsx gọi khi vừa load trang để tránh lỗi null
export const initLocalStorage = () => {
    if (!localStorage.getItem("youtube_app_users")) {
        localStorage.setItem("youtube_app_users", JSON.stringify([]));
    }

    if (!localStorage.getItem("current_user")) {
        localStorage.setItem("current_user", JSON.stringify(null));
    }

    if (!localStorage.getItem("youtube_api_key")) {
        localStorage.setItem("youtube_api_key", "");
    }
};

// ================= QUẢN LÝ API KEY =================
export const saveApiKey = (key) => {
    localStorage.setItem("youtube_api_key", key);
};

export const getApiKey = () => {
    return localStorage.getItem("youtube_api_key") || "";
};

// ================= QUẢN LÝ DANH SÁCH NGƯỜI DÙNG =================
export const getUsers = () => {
    const users = localStorage.getItem("youtube_app_users");
    return users ? JSON.parse(users) : [];
};

export const saveUsers = (users) => {
    localStorage.setItem("youtube_app_users", JSON.stringify(users));
};

// ================= ĐĂNG KÝ (REGISTER) =================
export const registerUser = (email, password) => {
    const users = getUsers();

    // Kiểm tra trùng email
    const userExists = users.find(user => user.email === email);
    if (userExists) {
        alert("Email này đã tồn tại trên hệ thống!");
        return false;
    }

    // Tạo user mới (Không có mảng favorites theo yêu cầu)
    const newUser = {
        email: email,
        password: password
    };

    users.push(newUser);
    saveUsers(users);

    alert("Đăng ký tài khoản thành công!");
    return true;
};

// ================= ĐĂNG NHẬP (LOGIN) =================
export const loginUser = (email, password) => {
    const users = getUsers();

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        // Lưu phiên đăng nhập
        localStorage.setItem(
            "current_user",
            JSON.stringify({ email: user.email })
        );
        return true;
    }

    alert("Sai email hoặc mật khẩu!");
    return false;
};

// ================= ĐĂNG XUẤT & USER HIỆN TẠI =================
export const logoutUser = () => {
    localStorage.removeItem("current_user");
};

export const getCurrentUser = () => {
    const user = localStorage.getItem("current_user");
    return user ? JSON.parse(user) : null;
};
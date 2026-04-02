# 📺 Mini YouTube Project

Ứng dụng cho phép tìm kiếm và xem video YouTube trực tiếp trên giao diện web, được xây dựng bằng **React + Vite**.

## 🔑 Hướng dẫn lấy YouTube API Key

Dự án này sử dụng dịch vụ của Google. Để tính năng tìm kiếm hoạt động, bạn cần thực hiện các bước sau:

1. **Truy cập:** [Google Cloud Console](https://console.cloud.google.com/).
2. **Tạo Project:** Nhấn vào menu dự án ở góc trên bên trái và chọn **New Project**.
3. **Kích hoạt API:** Vào mục **Library**, tìm kiếm **"YouTube Data API v3"** và nhấn **Enable**.
4. **Tạo mã:** Vào mục **Credentials** -> **Create Credentials** -> **API Key**.
5. **Sử dụng:** Copy mã API Key vừa tạo.

## 🚀 Cách cấu hình vào App

1. Truy cập link đã deploy.
2. Tại màn hình **Đăng nhập**, dán mã API Key vào ô **"YOUTUBE API KEY (CẤU HÌNH HỆ THỐNG)"**.
3. Nhấn **Đăng nhập** để bắt đầu sử dụng.

> **💡 Lưu ý:** Key này sẽ được lưu an toàn trong trình duyệt (LocalStorage) của bạn, không lo bị lộ lên mã nguồn GitHub.
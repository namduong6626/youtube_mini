import React, { useState, useEffect } from 'react';
// Import các Component từ thư mục components
import SearchBar from './components/SearchBar';
import VideoList from './components/VideoList';
import VideoModal from './components/VideoModal';
import AuthForm from './components/AuthForm';

// Import API logic
import { searchVideos } from './api/youtube';

// Import các hàm bổ trợ từ localStorage.js (cùng cấp thư mục src)
import {
  initLocalStorage,
  getCurrentUser,
  logoutUser
} from './localStorage';

function App() {
  // --- STATES ---
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('ReactJS tutorial');

  const [nextPageToken, setNextPageToken] = useState(null);
  const [prevPageToken, setPrevPageToken] = useState(null);

  const [user, setUser] = useState(null);

  // --- 1. KHỞI TẠO ỨNG DỤNG (INIT APP) ---
  useEffect(() => {
    // Gọi hàm khởi tạo để đảm bảo localStorage không bị trống
    initLocalStorage();

    // Kiểm tra xem đã có người dùng đăng nhập chưa
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      fetchVideos(searchTerm); // Nếu có user thì mới tải video
    }
  }, []);

  // --- 2. GỌI API YOUTUBE ---
  const fetchVideos = async (query, pageToken = '') => {
    if (!query) return;

    setLoading(true);
    try {
      const response = await searchVideos(query, pageToken);

      // Lọc bỏ các mục không phải là video (như channel hoặc playlist)
      const onlyVideos = response.data.items.filter(
          item => item.id.kind === "youtube#video"
      );

      setVideos(onlyVideos);
      setNextPageToken(response.data.nextPageToken || null);
      setPrevPageToken(response.data.prevPageToken || null);

    } catch (error) {
      console.error("Lỗi khi gọi YouTube API:", error);
      alert("Đã xảy ra lỗi khi tải video. Vui lòng kiểm tra lại API Key!");
    } finally {
      setLoading(false);
    }
  };

  // --- 3. XỬ LÝ TÌM KIẾM ---
  const handleSearch = (term) => {
    setSearchTerm(term);
    fetchVideos(term);
  };

  // --- 4. XỬ LÝ PHÂN TRANG (PAGINATION) ---
  const handlePageChange = (direction) => {
    const token = direction === 'next' ? nextPageToken : prevPageToken;
    if (token) {
      fetchVideos(searchTerm, token);
      // Cuộn lên đầu trang khi sang trang mới cho chuyên nghiệp
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- 5. XỬ LÝ ĐĂNG XUẤT ---
  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
      logoutUser();
      setUser(null);
      setVideos([]); // Xóa danh sách video khi đăng xuất
    }
  };

  // --- 6. XỬ LÝ SAU KHI ĐĂNG NHẬP THÀNH CÔNG ---
  const handleLoginSuccess = () => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    fetchVideos(searchTerm);
  };

  // --- GIAO DIỆN CHƯA ĐĂNG NHẬP ---
  if (!user) {
    return <AuthForm onLogin={handleLoginSuccess} />;
  }

  // --- GIAO DIỆN CHÍNH (ĐÃ ĐĂNG NHẬP) ---
  return (
      <div className="min-h-screen bg-gray-50 pb-10">

        {/* Navbar hiện đại */}
        <nav className="bg-white shadow-md py-3 sticky top-0 z-40 flex justify-between items-center px-4 md:px-8">
          <div className="flex items-center gap-2">
            {/* Icon YouTube giả lập */}
            <div className="bg-red-600 p-1 rounded-lg">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">
              MyTube<span className="text-red-600 font-extrabold">Search</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Tài khoản</p>
              <p className="text-sm font-medium text-gray-700">{user?.email}</p>
            </div>

            <button
                onClick={handleLogout}
                className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-4 py-2 rounded-xl text-sm font-bold transition-all border border-transparent hover:border-red-200"
            >
              Đăng xuất
            </button>
          </div>
        </nav>

        {/* SearchBar Component */}
        <div className="mt-6">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Khu vực hiển thị nội dung */}
        <main className="max-w-7xl mx-auto px-4 mt-8">
          {loading ? (
              /* Hiệu ứng Loading đẹp mắt */
              <div className="flex flex-col justify-center items-center my-32 space-y-4">
                <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-b-4 border-red-600"></div>
                <p className="text-gray-500 font-medium animate-pulse">Đang tải video...</p>
              </div>
          ) : (
              /* VideoList Component */
              <VideoList
                  videos={videos}
                  onVideoSelect={(video) => setSelectedVideo(video)}
                  onPageChange={handlePageChange}
                  hasNextPage={!!nextPageToken}
                  hasPrevPage={!!prevPageToken}
              />
          )}
        </main>

        {/* VideoModal (Popup xem video) */}
        <VideoModal
            video={selectedVideo}
            onClose={() => setSelectedVideo(null)}
        />

        {/* Footer nhỏ */}
        <footer className="text-center mt-20 text-gray-400 text-xs">
          © 2024 MyTube Search App - Built with React & YouTube API
        </footer>
      </div>
  );
}

export default App;
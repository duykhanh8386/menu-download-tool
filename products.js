// Chỉnh file này để thêm/sửa tool. Không cần sửa index.html.
// repo: "user/repo" -> trang tự lấy phiên bản + link tải mới nhất từ GitHub Releases.
// asset: tên file .exe trong Release (bỏ trống = tự chọn file .exe/.msi đầu tiên).
// url: link tải thủ công (dùng khi không có repo). version: ghi tay khi không có repo.
window.PRODUCTS = [
  { name: "Visual Loop Studio", desc: "Render video + nhạc loop hàng loạt",
    repo: "duykhanh8386/tool-video-nhac", asset: "VisualLoopStudio-Windows-x64.exe", color: "#10b981" },
  { name: "YouTube MP3 Downloader", desc: "Tải nhạc YouTube tốc độ cao",
    url: "https://github.com/duykhanh8386/menu-download-tool/releases/download/v1/YouTube.MP3.Downloader.exe", version: "1.0", color: "#ef4444" },
  { name: "Tuat Videos", desc: "Render video + nhạc hàng loạt, ghép audio, SEO",
    repo: "duykhanh8386/tool_vippro", asset: "TuatVideos_Setup.exe", color: "#6d5bd0" },
  { name: "TV AutoSEO", desc: "Quét kênh, SEO và lên lịch đăng video tự động",
    repo: "duykhanh8386/TV-AutoSEO", asset: "", color: "#0ea5e9" },
  { name: "Render Video AI Loop", desc: "Tạo video loop bằng AI",
    url: "https://github.com/duykhanh8386/menu-download-tool/releases/download/v1/Render.Video.AI.loop.2.exe", version: "2.0", color: "#f59e0b" },
  { name: "Local Live Studio", desc: "Phát livestream local 24/7",
    url: "https://github.com/duykhanh8386/menu-download-tool/releases/download/v1/LocalLiveStudio-Windows-x64.exe", version: "1.0", color: "#8b5cf6" }
];

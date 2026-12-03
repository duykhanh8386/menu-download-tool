// Chỉnh file này để thêm/sửa tool. Không cần sửa index.html.
// repo: "user/repo" -> trang tự lấy phiên bản + link tải mới nhất từ GitHub Releases.
// asset: tên file .exe trong Release (bỏ trống = tự chọn file .exe/.msi đầu tiên).
// url: link tải thủ công (dùng khi không có repo). version: ghi tay khi không có repo.
window.PRODUCTS = [
  { name: "Visual Loop Studio", desc: "Render video + nhạc loop hàng loạt",
    repo: "duykhanh8386/tool-video-nhac", asset: "VisualLoopStudio-Windows-x64.exe", color: "#10b981" },
  { name: "YouTube MP3 Downloader", desc: "Tải nhạc YouTube tốc độ cao",
    url: "", version: "", color: "#ef4444" },
  { name: "Tuat Videos", desc: "Render video + nhạc hàng loạt, ghép audio, SEO",
    repo: "duykhanh8386/tool_vippro", asset: "TuatVideos_Setup.exe", color: "#6d5bd0" },
  { name: "TV AutoSEO", desc: "Quét kênh, SEO và lên lịch đăng video tự động",
    repo: "duykhanh8386/TV-AutoSEO", asset: "TVAutoSEO_Setup.exe", color: "#0ea5e9" },
  { name: "Render Video AI Loop", desc: "Tạo video loop bằng AI",
    url: "", version: "", color: "#f59e0b" }
];

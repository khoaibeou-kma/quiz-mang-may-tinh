# Ôn thi Mạng máy tính

Trang ôn tập có **lý thuyết theo đề cương và sáu chương bài giảng**, **300 câu trắc nghiệm** cho ba chương đầu và đề thi thử có bấm giờ. Mỗi câu có bốn lựa chọn và lời giải. Các câu tính toán trình bày công thức và các bước làm.

**[Làm quiz trực tuyến](https://khoaibeou-kma.github.io/quiz-mang-may-tinh/)**

## Nội dung ôn tập

| Chương | Chủ đề | Số câu luyện tập |
| --- | --- | ---: |
| 1 | Tổng quan mạng máy tính, thông lượng và độ trễ | 100 |
| 2 | Mô hình mạng, giao thức và địa chỉ IP | 100 |
| 3 | Tầng truy nhập mạng, Ethernet, LAN và VLAN | 100 |
| 4 | Tầng liên mạng, định tuyến IP và WAN | — |
| 5 | Tầng giao vận, TCP và UDP | — |
| 6 | Tầng ứng dụng, HTTP, FTP và thư điện tử | — |

## Cách sử dụng

- [**Lý thuyết**](https://khoaibeou-kma.github.io/quiz-mang-may-tinh/#ly-thuyet) diễn giải các mục trong bài giảng, có công thức, ví dụ, nguồn theo slide và liên kết đến từng mục. Ba chương đầu có nút chuyển thẳng sang luyện tập.
- **Luyện tập** chấm ngay từng câu. Có thể lọc câu, đánh dấu để xem lại, xáo trộn và nhảy nhanh bằng **Lưới câu**. Nút **Làm lại** xóa các đáp án luyện tập trong phạm vi đang chọn.
- **Thi thử** tạo đề ngẫu nhiên theo phạm vi, số câu và thời lượng đã chọn. Sau khi nộp, có thể xem điểm, đọc lời giải và ôn lại các câu sai.
- **Thống kê & Sổ tay** hiển thị tiến độ luyện tập và lưu câu đã trả lời sai. Câu được gỡ khỏi sổ tay khi bạn trả lời đúng.
- Tiến độ được lưu trong trình duyệt. Dùng **Sao lưu** để tải hoặc khôi phục bản JSON khi chuyển trình duyệt hoặc thiết bị.

## Chạy trên máy

Tải kho mã và mở `index.html` trong trình duyệt. Nếu muốn dùng máy chủ cục bộ, chạy lệnh sau từ thư mục dự án rồi mở `http://localhost:8000`.

```sh
python -m http.server 8000
```

## Cấu trúc và triển khai

- `index.html` và `styles.css` chứa giao diện.
- `questions.js` giữ ngân hàng câu hỏi và thứ tự lựa chọn cố định để tương thích với tiến độ từ phiên bản trước.
- `theory.js` chứa đề cương, lý thuyết sáu chương, công thức, ví dụ và nguồn theo slide bài giảng.
- `app.js` xử lý luyện tập, thi thử, thống kê và lưu tiến độ.
- `.nojekyll` cho phép GitHub Pages phục vụ dự án dưới dạng tệp tĩnh.
- `.gitattributes` giữ nguyên cách xuống dòng của `index.html` khi đưa tệp vào Git.

GitHub Pages lấy mã từ thư mục gốc của nhánh `main`. Dự án dùng HTML, CSS và JavaScript, có thể chạy trực tiếp mà không cần cài gói hay chạy bước build.

Có thể gửi góp ý về một câu trong [GitHub Issues](https://github.com/khoaibeou-kma/quiz-mang-may-tinh/issues). Khi báo lỗi, ghi rõ chương, số câu và nội dung cần sửa.

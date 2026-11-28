# Trắc nghiệm Mạng máy tính

Quiz tương tác gồm **300 câu trắc nghiệm** ôn tập Mạng máy tính, chia đều cho ba chương. Mỗi câu có bốn lựa chọn, phản hồi ngay sau khi trả lời và lời giải. Các câu tính toán trình bày công thức và các bước làm.

**[Làm quiz trực tuyến](https://khoaibeou-kma.github.io/quiz-mang-may-tinh/)**

## Nội dung ôn tập

| Chương | Chủ đề | Số câu |
| --- | --- | ---: |
| 1 | Tổng quan mạng máy tính, thông lượng và độ trễ | 100 |
| 2 | Mô hình mạng, giao thức và địa chỉ IP | 100 |
| 3 | Tầng truy nhập mạng, Ethernet, LAN và VLAN | 100 |

## Cách sử dụng

- Chọn một chương hoặc **Tổng 300** để ôn cả ba chương.
- Lọc theo **Chưa làm**, **Có tính toán**, **Lý thuyết & bẫy** hoặc **Làm sai**.
- Dùng **Bảng câu** để nhảy đến một câu hoặc **Đảo thứ tự** để luyện tập lại theo thứ tự khác.
- Tiến độ được lưu trong trình duyệt cho địa chỉ đang mở. Nút **Làm lại** xóa đáp án đã chọn trong phạm vi chương hoặc bộ câu hỏi hiện tại.

## Chạy trên máy

Tải kho mã và mở `index.html` trong trình duyệt. Nếu muốn dùng máy chủ cục bộ, chạy lệnh sau từ thư mục dự án rồi mở `http://localhost:8000`.

```sh
python -m http.server 8000
```

## Cấu trúc và triển khai

- `index.html` chứa giao diện, ngân hàng câu hỏi, logic chấm điểm và lưu tiến độ.
- `.nojekyll` cho phép GitHub Pages phục vụ dự án dưới dạng tệp tĩnh.
- `.gitattributes` giữ nguyên cách xuống dòng của `index.html` khi đưa tệp vào Git.

GitHub Pages lấy mã từ thư mục gốc của nhánh `main`. Dự án dùng HTML, CSS và JavaScript, có thể chạy trực tiếp mà không cần cài gói hay chạy bước build.

Có thể gửi góp ý về một câu trong [GitHub Issues](https://github.com/khoaibeou-kma/quiz-mang-may-tinh/issues). Khi báo lỗi, ghi rõ chương, số câu và nội dung cần sửa.

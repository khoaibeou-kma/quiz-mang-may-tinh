// Ngân hàng câu hỏi gốc và thứ tự đáp án cố định của quiz.
const Q_CH1 = [
  {
    q: "Trong định nghĩa mạng máy tính, đặc điểm nào sau đây khẳng định tính độc lập giữa các máy tính tham gia mạng?",
    opts: [
      "Mọi máy tính đều phải cài đặt cùng một hệ điều hành mạng",
      "Không có máy nào có khả năng khởi động hoặc đình chỉ hoạt động của một máy khác",
      "Mỗi máy tính bắt buộc phải vừa đóng vai trò client vừa là server",
      "Các máy tính chỉ trao đổi dữ liệu khi được kết nối trực tiếp điểm-điểm"
    ],
    a: 1, calc: false, tag: "Khái niệm MMT",
    exp: "Theo slide 3, các máy tham gia mạng có tính tự trị, nghĩa là chúng có thể hoạt động độc lập. Việc các máy đóng vai trò ngang hàng, chạy chung hệ điều hành hay kết nối điểm–điểm thuộc các khía cạnh khác của thiết kế mạng."
  },
  {
    q: "Kiến trúc mạng máy tính (Network Architecture) được cấu thành trực tiếp từ cặp yếu tố nào sau đây?",
    opts: [
      "Thiết bị đầu cuối và phương tiện truyền dẫn",
      "Hệ điều hành mạng và kỹ thuật chuyển mạch",
      "Tô-pô mạng (cấu trúc hình học) và giao thức mạng",
      "Băng thông đường truyền và thông lượng thực tế"
    ],
    a: 2, calc: false, tag: "Kiến trúc mạng",
    exp: "Slide 3 và slide 12 khẳng định: Kiến trúc mạng = Tô-pô mạng + Giao thức mạng. Các phương án A, B, D nêu các thành phần hoặc đặc trưng khác của MMT, không phải định nghĩa kiến trúc mạng."
  },
  {
    q: "Một bạn sinh viên liệt kê 3 thành phần cơ bản của mạng máy tính gồm: (1) Thiết bị đầu cuối, (2) Phương tiện truyền dẫn, (3) Hệ điều hành mạng. Nhận xét nào đúng?",
    opts: [
      "Chính xác hoàn toàn vì hệ điều hành mạng quản lý toàn bộ hệ thống",
      "Sai ở mục (3), thành phần cơ bản thứ 3 phải là Giao thức truyền thông (Network Protocol)",
      "Sai ở mục (1), phải thay bằng Thiết bị trung gian như Switch và Router",
      "Thiếu mục (4) là Kỹ thuật chuyển mạch"
    ],
    a: 1, calc: false, tag: "Thành phần MMT",
    exp: "Theo slide 5, 3 thành phần cơ bản của MMT là: Thiết bị đầu cuối (End system), Phương tiện truyền dẫn và Giao thức truyền thông hay giao thức mạng (Network Protocol). Hệ điều hành mạng nằm ở nhóm 'Các đặc trưng của MMT'."
  },
  {
    q: "Trong bảng thiết bị mạng (slide 6 Chương 1), thiết bị đầu cuối (host) được định nghĩa chính xác là gì?",
    opts: [
      "Chỉ bao gồm máy tính để bàn PC và máy chủ Server",
      "Là thiết bị nằm ở lõi mạng làm nhiệm vụ định tuyến gói tin",
      "Là nơi khởi phát dữ liệu truyền thông trên mạng và là đích đến cuối cùng của dữ liệu",
      "Là thiết bị trung gian chuyển đổi tín hiệu số sang tương tự"
    ],
    a: 2, calc: false, tag: "Thiết bị đầu cuối",
    exp: "Slide 6 nêu rõ: Thiết bị đầu cuối thường gọi là host, là nơi khởi phát dữ liệu truyền thông trên mạng và là đích đến cuối cùng của dữ liệu (có thể là PC, Laptop, PDA, Printer, Scanner, IP phone...)."
  },
  {
    q: "Phát biểu nào sau đây ghép ĐÚNG toàn bộ các phương tiện truyền dẫn vô tuyến được đề cập trong Chương 1?",
    opts: [
      "Sóng vô tuyến điện (Radio), vi ba, tia hồng ngoại (Infrared), sóng ánh sáng (Lightwave)",
      "Sóng Radio, vi ba, cáp đồng trục, tia hồng ngoại",
      "Sóng ánh sáng, cáp quang, Bluetooth, tia X",
      "vi ba, cáp xoắn đôi, sóng siêu âm, tia hồng ngoại"
    ],
    a: 0, calc: false, tag: "Truyền dẫn",
    exp: "Slide 7 liệt kê bốn nhóm phương tiện vô tuyến: sóng vô tuyến điện, vi ba, tia hồng ngoại và sóng ánh sáng truyền trong không gian tự do. Cáp đồng trục, cáp quang và cáp xoắn đôi đều là phương tiện hữu tuyến."
  },
  {
    q: "Trong cấu trúc của một giao thức mạng (Network Protocol), yếu tố nào thuộc thành phần 'Cú pháp' (Syntax) chứ KHÔNG thuộc 'Ngữ nghĩa'?",
    opts: [
      "Thông tin điều khiển và cơ chế điều khiển lưu lượng",
      "Cơ chế phát hiện và xử lý lỗi khi truyền tin",
      "Định dạng dữ liệu, phương thức mã hóa và các mức tín hiệu",
      "Thứ tự bắt tay và xác nhận giữa hai thực thể"
    ],
    a: 2, calc: false, tag: "Giao thức mạng",
    exp: "Slide 8 phân biệt rõ 2 thành phần của giao thức: Cú pháp gồm định dạng dữ liệu, phương thức mã hóa và các mức tín hiệu; Ngữ nghĩa gồm thông tin điều khiển, điều khiển lưu lượng và xử lý lỗi."
  },
  {
    q: "Chức năng nào sau đây KHÔNG nằm trong danh sách các chức năng chính của giao thức mạng ở Chương 1?",
    opts: [
      "Đóng gói, bóc tách gói tin, phân đoạn và hợp lại",
      "Địa chỉ hóa các thực thể và đồng bộ hóa trạng thái kết nối",
      "Điều khiển liên kết, giám sát, điều khiển lưu lượng và điều khiển lỗi",
      "Cấp phát bộ nhớ RAM và lập lịch CPU cho ứng dụng cục bộ trên host"
    ],
    a: 3, calc: false, tag: "Giao thức mạng",
    exp: "Slide 9 liệt kê 8 chức năng chính của giao thức mạng (đóng gói/bóc tách, phân đoạn/hợp lại, điều khiển liên kết, giám sát, điều khiển lưu lượng, điều khiển lỗi, địa chỉ hóa, đồng bộ hóa). Việc quản lý RAM/CPU cục bộ là chức năng của hệ điều hành."
  },
  {
    q: "Về bản chất vật lý, 'Băng thông' (Bandwidth) của một đường truyền được định nghĩa như thế nào trong Chương 1?",
    opts: [
      "Là lượng dữ liệu thực tế truyền thành công qua đường truyền trong 1 giây",
      "Là độ rộng dải tần — hiệu giữa tần số cao nhất và tần số thấp nhất trên cùng một kênh",
      "Là tổng dung lượng bộ nhớ đệm trên các bộ định tuyến dọc đường truyền",
      "Là tốc độ lan truyền tín hiệu điện từ tính bằng m/s trên cáp"
    ],
    a: 1, calc: false, tag: "Băng thông",
    exp: "Slide 10 định nghĩa: Băng thông là độ rộng dải tần — phạm vi tần số cao nhất với tần số thấp nhất trên cùng một kênh; đại diện cho tốc độ truyền tải tối đa (băng thông lý thuyết). Câu A là định nghĩa của Thông lượng (Throughput)."
  },
  {
    q: "Trong hệ thống các thông số kỹ thuật mạng, mối quan hệ đúng giữa Thông lượng (Throughput) và Băng thông (Bandwidth) là gì?",
    opts: [
      "Throughput luôn lớn hơn Bandwidth nhờ kỹ thuật nén gói tin",
      "Throughput luôn bằng đúng Bandwidth khi không có mất gói",
      "Throughput ≤ Bandwidth vì Throughput là băng thông thực tế chịu ảnh hưởng của nhiều yếu tố",
      "Throughput và Bandwidth là hai đại lượng độc lập, không liên hệ với nhau"
    ],
    a: 2, calc: false, tag: "Thông lượng",
    exp: "Slide 15 khẳng định: Thông lượng là băng thông thực tế, luôn thỏa mãn Throughput ≤ Bandwidth do phụ thuộc khoảng cách liên kết, môi trường truyền dẫn, dạng dữ liệu và số lượng người dùng."
  },
  {
    q: "Host A gửi tệp dung lượng F = 15 MB tới Host B. Sau đúng T = 20 giây, Host B nhận đủ toàn bộ tệp. Thông lượng trung bình của kết nối là bao nhiêu (tính theo chuẩn thập phân 1 MB = 10^6 byte)?",
    opts: [
      "0,75 Mbps",
      "6 Mbps",
      "60 Mbps",
      "1,5 Mbps"
    ],
    a: 1, calc: true, tag: "Tính thông lượng",
    exp: "Bẫy đổi đơn vị byte sang bit!\n- Dung lượng F = 15 MB = 15 * 8 = 120 Megabits (Mb).\n- Thời gian T = 20 giây.\n- Thông lượng trung bình R = F / T = 120 Mb / 20 s = 6 Mbps.\n(0,75 là MB/s chứ không phải Mbps!)"
  },
  {
    q: "Host A cần tải một tệp kích thước 450 MiB (1 MiB = 2^20 byte) với thông lượng trung bình ổn định là 12 Mbps (1 Mbps = 10^6 bps). Thời gian truyền tối thiểu xấp xỉ bao nhiêu giây?",
    opts: [
      "37,5 giây",
      "300 giây",
      "314,57 giây",
      "39,32 giây"
    ],
    a: 2, calc: true, tag: "Tính thông lượng",
    exp: "Bẫy kép: byte -> bit VÀ MiB (2^20) vs Mb (10^6)!\n- F = 450 * 1.048.576 * 8 = 3.774.873.600 bit.\n- R = 12 * 1.000.000 = 12.000.000 bps.\n- T = F / R = 3.774.873.600 / 12.000.000 = 314,5728 giây ≈ 314,57 giây.\n(300 s là nếu lấy 1 MB = 10^6 B; 37,5 s là quên nhân 8)."
  },
  {
    q: "Xét kết nối giữa Host A và Host B đi qua 2 chặng nối tiếp có băng thông lần lượt là Rs = 100 Mbps và Rc = 25 Mbps (không có lưu lượng khác). Thông lượng trung bình đạt được theo hiện tượng nghẽn cổ chai là bao nhiêu?",
    opts: [
      "125 Mbps",
      "62,5 Mbps",
      "25 Mbps",
      "100 Mbps"
    ],
    a: 2, calc: true, tag: "Nghẽn cổ chai",
    exp: "Theo slide 17, công thức nghẽn cổ chai: Rtb = min{Rs, Rc} = min{100, 25} = 25 Mbps. Chặng có khả năng truyền nhỏ nhất quyết định thông lượng toàn tuyến."
  },
  {
    q: "Mười cặp máy khách–máy chủ dùng chung đường trục 200 Mbps. Mỗi máy chủ nối vào đường trục ở tốc độ 50 Mbps và mỗi máy khách ở 30 Mbps. Nếu đường trục chia đều băng thông cho 10 kết nối đang hoạt động, thông lượng tối đa của mỗi kết nối là bao nhiêu?",
    opts: [
      "30 Mbps",
      "50 Mbps",
      "20 Mbps",
      "10 Mbps"
    ],
    a: 2, calc: true, tag: "Nghẽn cổ chai",
    exp: "Bẫy rất hay từ sơ đồ slide 17!\n- Đường trục lõi 200 Mbps phải chia đều cho 10 kết nối đồng thời → mỗi kết nối chỉ được cấp phần lõi R_core = 200 / 10 = 20 Mbps.\n- Thông lượng mỗi kết nối: Rtb = min{Rs, Rc, R_core} = min{50, 30, 20} = 20 Mbps."
  },
  {
    q: "Giả sử trong bài toán mạng có 10 kết nối dùng chung đường trục lõi R = 400 Mbps, mỗi server có Rs = 35 Mbps và mỗi client có Rc = 50 Mbps. Điểm nghẽn cổ chai của mỗi kết nối nằm ở đâu và thông lượng bằng bao nhiêu?",
    opts: [
      "Nằm ở đường trục lõi, thông lượng 40 Mbps",
      "Nằm ở liên kết phía server, thông lượng 35 Mbps",
      "Nằm ở liên kết phía client, thông lượng 50 Mbps",
      "Nằm ở đường trục lõi, thông lượng 35 Mbps"
    ],
    a: 1, calc: true, tag: "Nghẽn cổ chai",
    exp: "- Băng thông chia cho mỗi kết nối trên lõi = 400 / 10 = 40 Mbps.\n- Ta có Rtb = min{Rs = 35, Rc = 50, R_core = 40} = 35 Mbps.\n- Như vậy điểm nghẽn cổ chai lần này chính là liên kết phía server (Rs = 35 Mbps)."
  },
  {
    q: "Theo công thức ở slide 18: Giữa 2 nút đầu cuối có N - 1 bộ định tuyến, độ trễ đầu cuối d_sd bằng:",
    opts: [
      "(N - 1) * (d_proc + d_queue + d_trans + d_prop)",
      "N * (d_proc + d_queue + d_trans + d_prop)",
      "N * (d_proc + d_queue) + d_trans + d_prop",
      "(N + 1) * (d_proc + d_queue + d_trans + d_prop)"
    ],
    a: 1, calc: true, tag: "Độ trễ mạng",
    exp: "Slide 18 viết nguyên văn: 'giữa 2 nút đầu cuối có N-1 bộ định tuyến → d_sd = N * (d_proc + d_queue + d_trans + d_prop)', vì N - 1 router tạo thành N chặng truyền nối tiếp nhau."
  },
  {
    q: "Một đường truyền nối hai nút đầu cuối đi qua ĐÚNG 4 bộ định tuyến (router) ở giữa. Giả sử các chặng giống hệt nhau và mỗi chặng có độ trễ nút d_nodal = 12 ms. Tổng độ trễ đầu cuối d_sd là bao nhiêu?",
    opts: [
      "48 ms",
      "60 ms",
      "36 ms",
      "24 ms"
    ],
    a: 1, calc: true, tag: "Tính độ trễ",
    exp: "Cẩn thận bẫy N vs N - 1!\n- Slide 18 ghi: có N - 1 bộ định tuyến thì có N chặng.\n- Đề cho 4 bộ định tuyến → N - 1 = 4 → N = 5 chặng!\n- Vậy d_sd = 5 * 12 ms = 60 ms. (48 ms là bẫy nhầm lấy 4 * 12)."
  },
  {
    q: "Độ trễ truyền tin (Transmission delay, d_trans = L/R) phụ thuộc vào các đại lượng nào sau đây?",
    opts: [
      "Độ dài vật lý của đường truyền (d) và tốc độ lan truyền tín hiệu (s)",
      "Kích thước dữ liệu (L) và băng thông đường truyền (R)",
      "Lượng dữ liệu đang chờ trong hàng đợi của router",
      "Thời gian kiểm tra lỗi bit và tra cứu bảng định tuyến"
    ],
    a: 1, calc: false, tag: "Độ trễ mạng",
    exp: "Slide 18 phân biệt 4 thành phần:\n- d_proc: kiểm tra lỗi bit & xác định liên kết ra.\n- d_queue: phụ thuộc lượng dữ liệu trong hàng đợi.\n- d_trans = L/R (kích thước dữ liệu / băng thông).\n- d_prop = d/s (độ dài đường truyền / tốc độ lan truyền)."
  },
  {
    q: "Một gói tin có kích thước L = 1.500 byte được truyền qua liên kết có băng thông R = 10 Mbps. Giá trị d_trans bằng bao nhiêu?",
    opts: [
      "0,15 ms",
      "1,2 ms",
      "12 ms",
      "0,12 ms"
    ],
    a: 1, calc: true, tag: "Tính d_trans",
    exp: "Bẫy đổi byte -> bit!\n- L = 1.500 byte = 1.500 * 8 = 12.000 bit.\n- R = 10 Mbps = 10 * 10^6 bps.\n- d_trans = L / R = 12.000 / 10.000.000 = 0,0012 giây = 1,2 ms.\n(0,15 ms là lỗi quên nhân 8)."
  },
  {
    q: "Tính độ trễ lan truyền (d_prop) của một tín hiệu đi qua cáp quang dài d = 1.200 km với tốc độ lan truyền tín hiệu s = 2 * 10^8 m/s.",
    opts: [
      "6 ms",
      "0,6 ms",
      "60 ms",
      "4 ms"
    ],
    a: 0, calc: true, tag: "Tính d_prop",
    exp: "- Đổi d = 1.200 km = 1.200.000 m = 1,2 * 10^6 m.\n- d_prop = d / s = (1,2 * 10^6) / (2 * 10^8) = 0,006 giây = 6 ms.\n(4 ms là nhầm tốc độ ánh sáng trong chân không 3*10^8 m/s; 0,6 ms là sai 10 lần)."
  },
  {
    q: "Nếu ta tăng gấp đôi kích thước gói tin L và giữ nguyên khoảng cách d, tốc độ lan truyền s, băng thông R, thì các thành phần độ trễ thay đổi như thế nào?",
    opts: [
      "Cả d_trans và d_prop đều tăng gấp đôi",
      "d_trans tăng gấp đôi, còn d_prop không đổi",
      "d_prop tăng gấp đôi, còn d_trans không đổi",
      "d_trans giảm một nửa, d_prop không đổi"
    ],
    a: 1, calc: true, tag: "Độ trễ mạng",
    exp: "- d_trans = L / R: tỷ lệ thuận với L nên L tăng gấp đôi thì d_trans tăng gấp đôi.\n- d_prop = d / s: chỉ phụ thuộc độ dài cáp d và tốc độ lan truyền s, hoàn toàn KHÔNG phụ thuộc vào kích thước gói tin L hay băng thông R!"
  },
  {
    q: "Nếu tăng băng thông đường truyền R lên 4 lần (từ 100 Mbps lên 400 Mbps) trên cùng một tuyến cáp quang dài 500 km, điều gì xảy ra với độ trễ lan truyền d_prop?",
    opts: [
      "d_prop giảm đi 4 lần",
      "d_prop tăng lên 4 lần",
      "d_prop hoàn toàn không thay đổi",
      "d_prop giảm đi 2 lần"
    ],
    a: 2, calc: false, tag: "Độ trễ mạng",
    exp: "Bẫy kinh điển! Băng thông R chỉ làm giảm độ trễ truyền tin (d_trans = L/R), còn độ trễ lan truyền d_prop = d/s chỉ phụ thuộc vật liệu và chiều dài đường truyền, không đổi khi tăng băng thông."
  },
  {
    q: "Giữa Host A và Host B có 2 router ở giữa (tạo thành 3 chặng giống nhau). Mỗi gói tin dài 1.000 byte, mỗi chặng có băng thông R = 8 Mbps, dài d = 400 km, tốc độ s = 2 * 10^8 m/s, d_proc = 0,5 ms/chặng, d_queue = 0,5 ms/chặng. Tổng độ trễ d_sd là bao nhiêu?",
    opts: [
      "8 ms",
      "12 ms",
      "10 ms",
      "6 ms"
    ],
    a: 1, calc: true, tag: "Tính tổng d_sd",
    exp: "Tính từng bước cho 1 chặng:\n- Số chặng N = 2 + 1 = 3.\n- d_trans = (1.000 * 8) / (8 * 10^6) = 0,001 s = 1 ms.\n- d_prop = (400 * 10^3) / (2 * 10^8) = 0,002 s = 2 ms.\n- d_nodal = d_proc + d_queue + d_trans + d_prop = 0,5 + 0,5 + 1 + 2 = 4 ms.\n- Tổng d_sd = N * d_nodal = 3 * 4 ms = 12 ms.\n(Bẫy 8 ms là lấy N = 2 thay vì N = 3)."
  },
  {
    q: "Với gói tin kích thước L = 125 byte trên đường truyền R = 1 Mbps, d = 200 m, s = 2 * 10^8 m/s. Tỷ lệ d_trans / d_prop bằng bao nhiêu?",
    opts: [
      "1.000",
      "100",
      "125",
      "10"
    ],
    a: 0, calc: true, tag: "So sánh d_trans & d_prop",
    exp: "- d_trans = (125 * 8) / 10^6 = 1.000 / 10^6 = 10^-3 s (1 ms = 1.000 µs).\n- d_prop = 200 / (2 * 10^8) = 10^-6 s (1 µs).\n- Tỷ lệ d_trans / d_prop = 10^-3 / 10^-6 = 1.000.\n(Bẫy 125 là quên nhân 8 bit/byte)."
  },
  {
    q: "Khi nào hiện tượng mất gói tin (Packet loss) xảy ra tại một bộ định tuyến theo nội dung Chương 1?",
    opts: [
      "Khi tốc độ lan truyền tín hiệu s lớn hơn tốc độ xử lý CPU",
      "Khi kích thước hàng đợi trên bộ định tuyến bị đầy và có gói tin mới đến",
      "Khi gói tin có kích thước nhỏ hơn kích thước tối thiểu cho phép",
      "Khi độ trễ lan truyền vượt quá 100 ms"
    ],
    a: 1, calc: false, tag: "Mất gói tin",
    exp: "Slide 19 giải thích: Trên các bộ định tuyến, nơi gửi và nơi nhận, kích thước hàng đợi có giới hạn → các gói tin đến sẽ bị hủy nếu kích thước hàng đợi đầy. Độ mất gói tin phụ thuộc kích thước hàng đợi và thông lượng mạng."
  },
  {
    q: "Một mạng hoạt động liên tục 24/7 trong 1 năm (365 ngày = 525.600 phút). Trong năm đó mạng gặp sự cố ngừng hoạt động tổng cộng 8 giờ 45 phút 36 giây. Tính sẵn sàng (Availability) của mạng là bao nhiêu?",
    opts: [
      "99,0%",
      "99,9%",
      "99,99%",
      "99,83%"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng",
    exp: "- Tổng số phút trong 1 năm = 365 * 24 * 60 = 525.600 phút.\n- Thời gian không khả dụng = 8 * 60 + 45 + 36/60 = 480 + 45 + 0,6 = 525,6 phút.\n- Tính sẵn sàng = [(525.600 - 525,6) / 525.600] * 100% = (525.074,4 / 525.600) * 100% = 99,9%."
  },
  {
    q: "Một hệ thống mạng cam kết tính sẵn sàng đạt 99,99% trong một năm không nhuận (365 ngày). Tổng thời gian không khả dụng tối đa trong cả năm là khoảng bao nhiêu?",
    opts: [
      "5,26 phút",
      "52,56 phút",
      "8,76 giờ",
      "525,6 phút"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng",
    exp: "- Thời gian không khả dụng tỷ lệ là 100% - 99,99% = 0,01% = 0,0001.\n- Tổng phút 1 năm = 365 * 24 * 60 = 525.600 phút.\n- Thời gian gián đoạn tối đa = 525.600 * 0,0001 = 52,56 phút.\n(5,26 phút ứng với 99,999%; 8,76 giờ = 525,6 phút ứng với 99,9%)."
  },
  {
    q: "Theo slide 20 Chương 1, giả sử mạng dùng liên tục có thời gian không khả dụng trong 1 năm là 2.628 phút. Tính sẵn sàng đạt mức nào?",
    opts: [
      "95%",
      "99,5%",
      "99,95%",
      "98,5%"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng",
    exp: "- Số phút trong 1 năm (365 ngày) = 525.600 phút.\n- Tỷ lệ không khả dụng = 2.628 / 525.600 = 0,005 = 0,5%.\n- Tính sẵn sàng = 100% - 0,5% = 99,5%.\n(Bẫy 95% là nhầm 0,5 thành 5%)."
  },
  {
    q: "Hệ quả nào xảy ra khi thiết kế và tối ưu hóa mạng chỉ quan tâm đến những nhu cầu hiện tại (slide 21)?",
    opts: [
      "Tăng độ tin cậy tuyệt đối cho thiết bị đầu cuối",
      "Giảm hẳn độ mất gói tin trong dài hạn",
      "Khi phát triển mở rộng mạng sẽ tốn kém và khó khăn triển khai yêu cầu mới",
      "Tự động rút ngắn độ trễ lan truyền của cáp quang"
    ],
    a: 2, calc: false, tag: "Tính mở rộng",
    exp: "Slide 21 (Tính mở rộng): Khi thiết kế và tối ưu hóa mạng mà chỉ quan tâm đến nhu cầu hiện tại thì khi phát triển, mở rộng mạng sẽ tốn kém và gặp khó khăn khi triển khai những yêu cầu mới."
  },
  {
    q: "Trong Chương 1, thông số 'Độ tin cậy' (Reliability) của mạng thường được đo lường bằng tiêu chí nào?",
    opts: [
      "Chỉ đo bằng tổng băng thông lý thuyết của các cổng switch",
      "Bằng sự tin cậy đối với việc hỏng hóc hoặc bằng thời gian khôi phục sau sự cố",
      "Bằng khoảng cách địa lý tối đa giữa các host",
      "Bằng số lượng người dùng truy cập đồng thời trong giờ cao điểm"
    ],
    a: 1, calc: false, tag: "Độ tin cậy",
    exp: "Slide 22 (Độ tin cậy): Thể hiện sự đáng tin cậy của các thành phần cấu thành mạng (Router, switch, PC, server, phương tiện truyền dẫn, giao thức) và thường được đo bằng sự tin cậy đối với việc hỏng hóc hoặc thời gian khôi phục sau sự cố."
  },
  {
    q: "Theo phân loại theo khoảng cách địa lý ở slide 24, mạng cục bộ (LAN) có thiết bị kết nối mạng hoạt động đến tầng nào (theo mô hình OSI)?",
    opts: [
      "Chỉ tầng vật lý",
      "Đến tầng liên kết dữ liệu",
      "Đến tầng phiên",
      "Đến tầng ứng dụng"
    ],
    a: 1, calc: false, tag: "Phân loại MMT",
    exp: "Slide 24 ghi rất cụ thể ở mục LAN: 'Quy mô mạng nhỏ, phạm vi hoạt động vào khoảng vài km; Thiết bị kết nối mạng hoạt động đến tầng liên kết dữ liệu'."
  },
  {
    q: "Loại mạng nào theo khoảng cách địa lý thường cung cấp các dịch vụ thoại, phi thoại và truyền hình cáp trong phạm vi một thành phố hoặc đặc khu kinh tế?",
    opts: [
      "PAN (Personal Area Network)",
      "LAN (Local Area Network)",
      "MAN (Metropolitan Area Network)",
      "WAN (Wide Area Network)"
    ],
    a: 2, calc: false, tag: "Phân loại MMT",
    exp: "Slide 24: Mạng đô thị (MAN) kết nối các máy tính trong phạm vi một thành phố, một đặc khu kinh tế và thường cung cấp các dịch vụ thoại, phi thoại và truyền hình cáp."
  },
  {
    q: "Trong phân loại các chủ thể tham gia hoạt động mạng toàn cầu (GAN / Internet) ở slide 25, cặp ghép nào sau đây bị SAI?",
    opts: [
      "Bậc cơ sở: Người sử dụng dịch vụ Internet",
      "Bậc trung chuyển: ISP (Internet Service Provider)",
      "Bậc trên cùng: IAP/IXP (nhà cung cấp cổng truy cập Internet)",
      "Bậc trung chuyển: ICP (Internet Content Provider)"
    ],
    a: 3, calc: false, tag: "Chủ thể Internet",
    exp: "Theo slide 25: Bậc cơ sở = Người sử dụng; Bậc trung chuyển = ISP; Bậc trên cùng = IAP/IXP; còn ICP (Internet Content Provider) là Nhà cung cấp thông tin lên Internet (mục riêng, không phải bậc trung chuyển)."
  },
  {
    q: "Điểm khác biệt cốt lõi giữa chuyển mạch gói kiểu datagram và chuyển mạch gói theo kênh ảo là gì?",
    opts: [
      "Chuyển mạch gói không chia nhỏ thông báo, chuyển mạch gói ảo có chia nhỏ",
      "Chuyển mạch gói ảo thiết lập một kênh truyền vật lý cố định hoàn toàn không chia sẻ",
      "Với datagram, mỗi gói được định tuyến độc lập. Với kênh ảo, các gói cùng kết nối đi theo tuyến đã thiết lập.",
      "Chuyển mạch gói ảo không cần phần thông tin điều khiển trên mỗi gói"
    ],
    a: 2, calc: false, tag: "Kỹ thuật chuyển mạch",
    exp: "Datagram cùng đích có thể đi theo cùng đường hoặc theo các đường khác nhau, tùy quyết định định tuyến. Khi dùng kênh ảo, mạng thiết lập một tuyến logic cho kết nối. Nhiều kênh ảo có thể dùng chung hạ tầng vật lý."
  },
  {
    q: "Nhược điểm chính khiến mạng chuyển mạch thông báo (Message switching) ít được sử dụng là gì?",
    opts: [
      "Bắt buộc phải thiết lập kênh vật lý dành riêng trước khi truyền",
      "Tất cả dữ liệu truyền như một thông báo, sự khác biệt chiều dài mỗi thông báo dẫn đến kém hiệu quả",
      "Không thể lưu trữ tạm thời thông báo tại các nút trung gian",
      "Các thông báo bắt buộc phải đi qua một đường duy nhất cố định"
    ],
    a: 1, calc: false, tag: "Chuyển mạch thông báo",
    exp: "Slide 28–29: Tất cả dữ liệu (tệp, ảnh...) truyền như một thông báo, sự khác biệt chiều dài dữ liệu giữa các thông báo dẫn đến kém hiệu quả nên ít được sử dụng. Các nút vẫn lưu tạm để đọc điều khiển và có thể chuyển tiếp theo nhiều đường."
  },
  {
    q: "Trong mạng chuyển mạch thông báo, một thông báo (Message) có cấu trúc gồm 2 phần nào?",
    opts: [
      "Phần địa chỉ MAC và phần kiểm tra lỗi CRC",
      "Phần thông tin điều khiển (địa chỉ đích, số hiệu...) và phần thông tin (dữ liệu) của máy nguồn cần gửi",
      "Phần độ trễ nút và phần thông lượng tối đa",
      "Phần tiền tố mạng và phần định danh máy"
    ],
    a: 1, calc: false, tag: "Chuyển mạch thông báo",
    exp: "Slide 28: Thông báo là đơn vị dữ liệu có khuôn dạng quy định trước gồm 2 phần: Thông tin điều khiển (địa chỉ đích của thông báo, số hiệu thông báo...) và Thông tin (dữ liệu) của máy nguồn cần gửi."
  },
  {
    q: "Nhóm công nghệ nào sau đây thuộc phân loại theo phương thức truy cập và công nghệ mạng dành cho mạng diện rộng (WAN) ở slide 32?",
    opts: [
      "Ethernet, Token Ring, FDDI",
      "ISDN, Frame Relay, ATM, MPLS",
      "Bus, Star, Ring",
      "Bluetooth, PAN, USB"
    ],
    a: 1, calc: false, tag: "Phân loại MMT",
    exp: "Slide 32 chia công nghệ mạng thành:\n- LAN: Ethernet, Token Ring, FDDI.\n- WAN: ISDN, Frame Relay, ATM, MPLS, v.v.\n(Bus, Star, Ring là phân loại theo tô-pô LAN)."
  },
  {
    q: "Đặc trưng nào đúng khi mô tả 'Mạng ngang hàng' (Peer-to-Peer) theo slide 33?",
    opts: [
      "Có một máy chủ chuyên dụng quản lý toàn bộ tài nguyên tập trung",
      "Các máy tính có vai trò như nhau, vừa có thể là máy khách vừa là máy chủ, tài nguyên lưu phân tán trên các máy trạm",
      "Chỉ sử dụng được với tô-pô hình vòng (Ring)",
      "Không thể chia sẻ dữ liệu khi thiếu Router định tuyến"
    ],
    a: 1, calc: false, tag: "Quan hệ máy tính",
    exp: "Slide 33: Trong mạng ngang hàng, các máy tính có vai trò như nhau (vừa là máy khách, vừa là máy chủ) và tài nguyên mạng được lưu trữ phân tán trên các máy trạm."
  },
  {
    q: "Một gói tin 2.000 byte được truyền qua mạng gồm 3 chặng có băng thông lần lượt R1 = 10 Mbps, R2 = 4 Mbps, R3 = 8 Mbps. Không tính các độ trễ khác, tổng thời gian truyền tin (sum d_trans) qua cả 3 chặng bằng bao nhiêu?",
    opts: [
      "1,6 ms",
      "7,6 ms",
      "0,95 ms",
      "4,0 ms"
    ],
    a: 1, calc: true, tag: "Tính d_trans nhiều chặng",
    exp: "Cẩn thận: tổng thời gian truyền qua 3 chặng nối tiếp (store-and-forward) = d_trans1 + d_trans2 + d_trans3!\n- L = 2.000 * 8 = 16.000 bit.\n- d_trans1 = 16.000 / 10^7 = 1,6 ms.\n- d_trans2 = 16.000 / (4*10^6) = 4,0 ms.\n- d_trans3 = 16.000 / (8*10^6) = 2,0 ms.\n- Tổng = 1,6 + 4,0 + 2,0 = 7,6 ms. (0,95 ms là quên nhân 8; 4,0 ms là chỉ tính chặng chậm nhất)."
  },
  {
    q: "Khi so sánh giữa đường truyền hữu tuyến và vô tuyến, băng thông của một kênh có dải tần từ 300 Hz đến 3.400 Hz có độ rộng dải tần là bao nhiêu?",
    opts: [
      "3.700 Hz",
      "3.100 Hz",
      "1.850 Hz",
      "300 Hz"
    ],
    a: 1, calc: true, tag: "Băng thông dải tần",
    exp: "Theo định nghĩa slide 10: Băng thông là độ rộng dải tần — phạm vi (hiệu) giữa tần số cao nhất với tần số thấp nhất trên cùng một kênh = 3.400 - 300 = 3.100 Hz."
  },
  {
    q: "Một tệp 10 MB được gửi từ A đến B qua một tuyến có băng thông lý thuyết 100 Mbps, nhưng đo được thông lượng trung bình thực tế chỉ đạt 16 Mbps. Thời gian thực tế để B nhận đủ tệp là bao nhiêu?",
    opts: [
      "0,8 giây",
      "5 giây",
      "0,625 giây",
      "10 giây"
    ],
    a: 1, calc: true, tag: "Thông lượng thực tế",
    exp: "Bẫy: phải dùng Thông lượng thực tế (16 Mbps) chứ không phải băng thông lý thuyết (100 Mbps), và đổi MB -> Mb!\n- F = 10 MB = 80 Mb.\n- T = F / R_thực = 80 Mb / 16 Mbps = 5 giây.\n(0,8 s là dùng nhầm 100 Mbps; 0,625 s là quên nhân 8)."
  },
  {
    q: "Một mạng chuyển mạch kênh và một mạng chuyển mạch gói đều có độ trễ lan truyền d_prop lớn. Đặc điểm nào khiến chuyển mạch kênh vẫn duy trì kênh cố định sau khi truyền xong một lượt tin ngắn?",
    opts: [
      "Kênh truyền vật lý được thiết lập và duy trì cố định cho đến khi một trong hai bên ngắt liên lạc",
      "Chuyển mạch kênh phải lưu trữ tạm toàn bộ thông báo tại từng nút",
      "Mỗi gói tin trong chuyển mạch kênh đi theo một đường ngẫu nhiên",
      "Chuyển mạch kênh không dùng thiết bị chuyển mạch trung gian"
    ],
    a: 0, calc: false, tag: "Chuyển mạch kênh",
    exp: "Slide 27: Trong mạng chuyển mạch kênh, mỗi lần yêu cầu truyền dữ liệu phát ra, một kênh truyền vật lý được thiết lập cố định và duy trì cho đến khi một trong hai bên ngắt liên lạc."
  },
  {
    q: "Trong hệ điều hành mạng (NOS), nhiệm vụ nào sau đây là phần MỞ RỘNG đặc thù so với một hệ điều hành máy đơn thông thường (slide 13)?",
    opts: [
      "Điều hành, quản lý thiết bị phần cứng cục bộ trên một máy",
      "Quản lý tài nguyên phần mềm trên chính máy tính cá nhân đó",
      "Quản lý tài nguyên toàn hệ thống mạng, người dùng/thiết bị/công việc trên hệ thống và cung cấp công cụ giám sát mạng",
      "Biên dịch trực tiếp mã nguồn chương trình ứng dụng thành mã máy"
    ],
    a: 2, calc: false, tag: "Hệ điều hành mạng",
    exp: "Slide 13: Ngoài chức năng như HĐH thông thường, HĐH mạng đảm nhận: quản lý tài nguyên của toàn hệ thống mạng; quản lý người dùng, thiết bị và công việc trên hệ thống; cung cấp tiện ích khai thác thuận lợi và công cụ giám sát hoạt động mạng."
  },
  {
    q: "Trong công thức độ trễ nút d_nodal = d_proc + d_queue + d_trans + d_prop, thành phần nào chịu biến động ngẫu nhiên lớn nhất theo lưu lượng tức thời trên mạng?",
    opts: [
      "d_prop (trễ lan truyền)",
      "d_trans (trễ truyền tin)",
      "d_queue (trễ hàng đợi)",
      "Cả d_prop và d_trans đều biến động theo hàng đợi"
    ],
    a: 2, calc: false, tag: "Độ trễ mạng",
    exp: "Slide 18: d_queue là trễ hàng đợi, phụ thuộc vào lượng dữ liệu đang có trong hàng đợi tại thời điểm gói tin đến. Trong khi d_prop = d/s và d_trans = L/R là cố định nếu L, R, d, s không đổi."
  },
  {
    q: "Một bộ định tuyến nhận 1.000 gói tin trong một giây, trong đó hàng đợi chứa tối đa 940 gói và bị tràn làm hủy bỏ 60 gói. Tỷ lệ mất gói tin (Packet loss rate) và tỷ lệ nhận thành công lần lượt là:",
    opts: [
      "6% và 94%",
      "6,38% và 93,62%",
      "0,6% và 99,4%",
      "60% và 40%"
    ],
    a: 0, calc: true, tag: "Tính mất gói",
    exp: "- Tổng số gói đến = 1.000 gói.\n- Số gói bị hủy = 60 gói → Tỷ lệ mất gói = 60 / 1.000 = 6%.\n- Tỷ lệ còn lại = 940 / 1.000 = 94%.\n(6,38% là bẫy chia cho 940 thay vì tổng số gói đến 1.000)."
  },
  {
    q: "Giữa hai nút đầu cuối có 3 bộ định tuyến. Biết mỗi chặng có d_proc = 1 ms, d_queue = 2 ms, đường truyền dài 600 km (s = 2 * 10^8 m/s), băng thông R = 10 Mbps, gói tin L = 1.250 byte. Tổng độ trễ d_sd bằng:",
    opts: [
      "21 ms",
      "28 ms",
      "24 ms",
      "18 ms"
    ],
    a: 1, calc: true, tag: "Tính tổng d_sd",
    exp: "- Có 3 router ở giữa → số chặng N = 3 + 1 = 4.\n- d_trans = (1.250 * 8) / (10 * 10^6) = 10.000 / 10^7 = 1 ms.\n- d_prop = (600 * 10^3) / (2 * 10^8) = 3 ms.\n- d_nodal mỗi chặng = 1 + 2 + 1 + 3 = 7 ms.\n- d_sd = 4 * 7 ms = 28 ms.\n(21 ms là bẫy lấy N = 3)."
  },
  {
    q: "Nếu một liên kết có kích thước dữ liệu truyền L = 64 kbit (1 kbit = 10^3 bit) và mất thời gian truyền tin d_trans = 12,8 ms, băng thông R của liên kết là bao nhiêu?",
    opts: [
      "5 Mbps",
      "40 Mbps",
      "0,5 Mbps",
      "50 Mbps"
    ],
    a: 0, calc: true, tag: "Tính băng thông từ d_trans",
    exp: "Từ d_trans = L / R → R = L / d_trans:\n- L = 64 * 10^3 = 64.000 bit.\n- d_trans = 12,8 ms = 0,0128 giây.\n- R = 64.000 / 0,0128 = 5.000.000 bps = 5 Mbps.\n(40 Mbps là bẫy nhân nhầm thêm 8 dù đề đã cho sẵn đơn vị kbit!)."
  },
  {
    q: "Trong cùng một năm 365 ngày, mạng X gián đoạn 43,8 giờ và mạng Y gián đoạn 87,6 giờ. Tính sẵn sàng của hai mạng chênh lệch bao nhiêu điểm phần trăm?",
    opts: [
      "0,05 điểm phần trăm",
      "0,5 điểm phần trăm",
      "1,0 điểm phần trăm",
      "5,0 điểm phần trăm"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng",
    exp: "Một năm có 365 × 24 = 8.760 giờ. Mạng X đạt (1 − 43,8/8.760) × 100% = 99,5%. Mạng Y đạt (1 − 87,6/8.760) × 100% = 99,0%. Chênh lệch là 99,5% − 99,0% = 0,5 điểm phần trăm."
  },
  {
    q: "Trong các phát biểu về mạng chuyển mạch gói và chuyển mạch thông báo sau đây, phát biểu nào SAI?",
    opts: [
      "Cả hai kỹ thuật đều sử dụng phần thông tin điều khiển (chứa địa chỉ đích...) gắn với dữ liệu",
      "Trong chuyển mạch gói, các gói có khuôn dạng quy định trước và mang thông tin điều khiển để chuyển tiếp.",
      "Trong chuyển mạch gói, mọi gói tin bắt buộc phải đi trên cùng một đường truyền vật lý duy nhất",
      "Trong chuyển mạch thông báo, mỗi nút cần lưu trữ tạm thời để đọc thông tin điều khiển rồi chuyển tiếp"
    ],
    a: 2, calc: false, tag: "So sánh chuyển mạch",
    exp: "Chuyển mạch gói kiểu datagram cho phép định tuyến độc lập từng gói. Chuyển mạch thông báo lưu tạm một thông báo rồi mới chuyển tiếp. Cả hai đều cần thông tin điều khiển, chẳng hạn địa chỉ đích."
  },
  {
    q: "Theo phân loại theo tô-pô mạng trong Chương 1 (slide 12 & 32), cặp nào đúng?",
    opts: [
      "Trong toàn bộ MMT chỉ có Bus và Ring; trong LAN chỉ có Point-to-Point",
      "MMT gồm Point-to-Point và Point-to-Multipoint; trong LAN gồm Bus, Star, Ring",
      "MMT gồm Ethernet và ATM; trong LAN gồm ISDN và Frame Relay",
      "LAN chỉ có tô-pô điểm tới điểm"
    ],
    a: 1, calc: false, tag: "Tô-pô mạng",
    exp: "Slide 32 phân rõ: Căn cứ vào tô-pô mạng:\n- MMT: kiểu mạng Point-to-Point, kiểu mạng Point-to-Multipoint.\n- Trong LAN: mạng hình đường trục (Bus), mạng hình sao (Star), mạng hình vòng (Ring)."
  },
  {
    q: "Một kết nối tải video đạt thông lượng tức thời tại giây thứ 1 là 10 Mbps, giây thứ 2 là 30 Mbps, giây thứ 3 là 20 Mbps. Sau 3 giây, tổng lượng dữ liệu nhận được đúng bằng 60 Mb. Phát biểu nào ĐÚNG?",
    opts: [
      "Thông lượng trung bình trong 3 giây là 20 Mbps, luôn nhỏ hơn hoặc bằng băng thông đường truyền",
      "Thông lượng trung bình là 60 Mbps",
      "Thông lượng tức thời luôn phải bằng thông lượng trung bình ở mọi thời điểm",
      "Băng thông đường truyền chắc chắn bằng 20 Mbps"
    ],
    a: 0, calc: true, tag: "Thông lượng tức thời & TB",
    exp: "- Thông lượng trung bình R = F / T = 60 Mb / 3 s = 20 Mbps.\n- Thông lượng tức thời thay đổi theo từng thời điểm (10, 30, 20 Mbps), còn băng thông đường truyền phải ≥ max(thông lượng) = 30 Mbps nên không thể bằng 20 Mbps!"
  },
  {
    q: "Trong mạng chuyển mạch kênh, điều gì xảy ra nếu hai máy đã thiết lập kênh truyền vật lý cố định nhưng tạm thời không truyền dữ liệu trong 30 giây?",
    opts: [
      "Các gói tin của người dùng khác tự động chèn vào dùng chung kênh vật lý đó",
      "Kênh truyền vẫn được giữ cố định và duy trì cho đến khi một trong hai bên ngắt liên lạc",
      "Kênh tự động chuyển sang cơ chế lưu trữ và chuyển tiếp thông báo",
      "Kênh tự động giải phóng sau 10 giây nếu không có gói tin nào"
    ],
    a: 1, calc: false, tag: "Chuyển mạch kênh",
    exp: "Slide 27 nêu rõ: Trong mạng chuyển mạch kênh, mỗi lần yêu cầu truyền phát ra, một kênh truyền vật lý được thiết lập, cố định và duy trì cho đến khi một trong hai bên ngắt liên lạc."
  },
  {
    q: "Khác biệt nào sau đây là ĐÚNG khi nói về 'Mạng chuyển mạch gói ảo' (Virtual packet switching) theo slide 31?",
    opts: [
      "Dữ liệu không bị chia nhỏ mà gửi nguyên cả thông báo",
      "Thông tin chia làm nhiều gói, mỗi gói tự tìm đường đi độc lập khác nhau",
      "Tuyến đường (kênh ảo) được xác định lúc các máy khởi động và tất cả các gói đi trên cùng tuyến đường đó",
      "Sử dụng kênh vật lý dành riêng không chia sẻ với bất kỳ cặp máy nào khác"
    ],
    a: 2, calc: false, tag: "Chuyển mạch gói ảo",
    exp: "Slide 31: Chuyển mạch gói ảo kết hợp mạng chuyển mạch gói — thông tin chia làm nhiều gói nhưng được truyền trên cùng 1 tuyến đường (kênh ảo), và tuyến đường này được xác định lúc các máy khởi động."
  },
  {
    q: "Trong một đường truyền mạng, tần số tín hiệu (Frequency) được đề cập trong phần Băng thông ở slide 10 biểu thị điều gì?",
    opts: [
      "Số lượng gói tin bị hủy bỏ tại hàng đợi trong một giây",
      "Số chu kỳ tín hiệu được gửi đi trong 1 giây",
      "Khoảng cách vật lý giữa nơi gửi và nơi nhận tính bằng mét",
      "Thời gian khôi phục sau sự cố của router"
    ],
    a: 1, calc: false, tag: "Băng thông & Tần số",
    exp: "Slide 10 giải thích: 'Tần số cho biết trong 1 giây sẽ gửi được bao nhiêu chu kỳ', từ đó băng thông biểu thị khả năng truyền tải tín hiệu của đường truyền (tốc độ truyền tải tối đa lý thuyết)."
  },
  {
    q: "Một đường truyền có băng thông lý thuyết R = 100 Mbps. Host A truyền một khung dữ liệu L = 12.500 byte tới Host B. Nếu bỏ qua d_proc, d_queue và d_prop, tổng thời gian truyền tin d_trans là bao nhiêu?",
    opts: [
      "0,125 ms",
      "1 ms",
      "10 ms",
      "8 ms"
    ],
    a: 1, calc: true, tag: "Tính d_trans",
    exp: "- Kích thước L = 12.500 byte = 12.500 * 8 = 100.000 bit = 10^5 bit.\n- Băng thông R = 100 Mbps = 100 * 10^6 bps = 10^8 bps.\n- d_trans = L / R = 10^5 / 10^8 = 10^-3 giây = 1 ms.\n(Bẫy 0,125 ms là quên đổi byte sang bit)."
  },
  {
    q: "Một gói tin kích thước L = 1.500 byte đi qua một liên kết dài d = 3.000 km với tốc độ lan truyền tín hiệu s = 2 * 10^8 m/s và băng thông R = 2 Mbps. So sánh d_trans và d_prop trên liên kết này:",
    opts: [
      "d_trans = 6 ms và d_prop = 15 ms (d_prop > d_trans)",
      "d_trans = 15 ms và d_prop = 6 ms (d_trans > d_prop)",
      "d_trans = 0,75 ms và d_prop = 15 ms (d_prop > d_trans)",
      "d_trans = 6 ms và d_prop = 10 ms (d_prop > d_trans)"
    ],
    a: 0, calc: true, tag: "So sánh d_trans & d_prop",
    exp: "- d_trans = L / R = (1.500 * 8) / (2 * 10^6) = 12.000 / 2.000.000 = 0,006 s = 6 ms.\n- d_prop = d / s = (3.000 * 10^3) / (2 * 10^8) = 3 * 10^6 / (2 * 10^8) = 0,015 s = 15 ms.\n(0,75 ms là quên nhân 8; 10 ms là nhầm s = 3*10^8 m/s)."
  },
  {
    q: "Giữa hai host A và B có 5 router ở giữa (các chặng có thông số khác nhau không đáng kể, xem như đồng nhất). Mỗi chặng có d_proc = 0,4 ms, d_queue = 1,6 ms, d_trans = 1,2 ms và d_prop = 2,8 ms. Tính d_nodal tại 1 nút và tổng độ trễ d_sd giữa A và B:",
    opts: [
      "d_nodal = 6 ms; d_sd = 30 ms",
      "d_nodal = 6 ms; d_sd = 36 ms",
      "d_nodal = 5 ms; d_sd = 25 ms",
      "d_nodal = 6 ms; d_sd = 24 ms"
    ],
    a: 1, calc: true, tag: "Tính d_nodal & d_sd",
    exp: "- Độ trễ tại 1 nút/chặng: d_nodal = d_proc + d_queue + d_trans + d_prop = 0,4 + 1,6 + 1,2 + 2,8 = 6 ms.\n- Có 5 router ở giữa (tức N - 1 = 5) → số chặng N = 6.\n- Tổng độ trễ d_sd = 6 * 6 ms = 36 ms.\n(30 ms là bẫy nhân với số router 5 thay vì số chặng N = 6)."
  },
  {
    q: "Trong công thức d_sd = N * (d_proc + d_queue + d_trans + d_prop), tại sao thành phần d_proc vẫn xuất hiện ở mỗi nút trên tuyến đường?",
    opts: [
      "Vì mỗi router phải khuếch đại sóng điện từ lên mức điện áp ban đầu",
      "Vì tại mỗi nút cần thời gian xử lý: kiểm tra lỗi bit và xác định liên kết ra",
      "Vì mỗi nút phải chia lại gói tin thành các kích thước hoàn toàn bằng nhau",
      "Vì mỗi nút phải nén toàn bộ dữ liệu trước khi đưa vào hàng đợi"
    ],
    a: 1, calc: false, tag: "Độ trễ xử lý d_proc",
    exp: "Slide 18 định nghĩa chính xác: 'd_proc là trễ xử lý, bao gồm kiểm tra lỗi bit và xác định liên kết ra'."
  },
  {
    q: "Cần truyền 20.000 gói tin kích thước mỗi gói 500 byte từ A sang B. Sau 40 giây, B nhận đủ toàn bộ (giả sử không mất gói). Thông lượng trung bình của quá trình truyền này đạt:",
    opts: [
      "250 kbps",
      "2 Mbps",
      "1 Mbps",
      "16 Mbps"
    ],
    a: 1, calc: true, tag: "Tính thông lượng",
    exp: "- Tổng dung lượng F = 20.000 gói * 500 byte/gói = 10.000.000 byte = 10.000.000 * 8 = 80.000.000 bit = 80 Mb.\n- Thời gian T = 40 giây.\n- Thông lượng trung bình R = F / T = 80 Mb / 40 s = 2 Mbps.\n(250 kbps là bẫy quên nhân 8 bit/byte)."
  },
  {
    q: "Host A gửi dữ liệu tới Host B qua 3 chặng nối tiếp nhau với khả năng truyền lần lượt R1 = 40 Mbps, R2 = 12 Mbps, R3 = 100 Mbps. Nếu có thêm một kết nối thứ hai dùng chung CHẶNG R2 (chia đều băng thông chặng R2), thông lượng trung bình tối đa của kết nối từ A tới B là:",
    opts: [
      "12 Mbps",
      "6 Mbps",
      "20 Mbps",
      "10 Mbps"
    ],
    a: 1, calc: true, tag: "Nghẽn cổ chai",
    exp: "- Chặng R2 có tổng băng thông 12 Mbps nhưng chia đều cho 2 kết nối → mỗi kết nối chỉ được 12 / 2 = 6 Mbps trên chặng R2.\n- Thông lượng kết nối A->B: Rtb = min{R1, R2_share, R3} = min{40, 6, 100} = 6 Mbps."
  },
  {
    q: "Một công ty có 4 mạng LAN đặt tại Hà Nội, Đà Nẵng, TP.HCM và Singapore, cần kết nối với nhau thành mạng nội bộ xuyên quốc gia của công ty. Theo phân loại theo khoảng cách địa lý (slide 25), mô hình mạng phù hợp nhất là:",
    opts: [
      "LAN (Local Area Network)",
      "MAN (Metropolitan Area Network)",
      "WAN (Wide Area Network)",
      "PAN (Personal Area Network)"
    ],
    a: 2, calc: false, tag: "Phân loại địa lý",
    exp: "Slide 25 định nghĩa mạng diện rộng (WAN): 'Phạm vi bao phủ rộng lớn, có thể vượt biên giới quốc gia; Thường kết nối các LAN của một công ty'."
  },
  {
    q: "Khi nói đến các chủ thể tham gia hoạt động Internet trong mạng toàn cầu (GAN - slide 25), vai trò của 'ICP (Internet Content Provider)' là gì?",
    opts: [
      "Nhà cung cấp cổng truy cập Internet ở bậc trên cùng",
      "Nhà cung cấp dịch vụ Internet ở bậc trung chuyển",
      "Nhà cung cấp thông tin lên Internet",
      "Người sử dụng dịch vụ Internet ở bậc cơ sở"
    ],
    a: 2, calc: false, tag: "Chủ thể Internet",
    exp: "Slide 25 phân biệt rõ: ISP = Nhà cung cấp dịch vụ Internet (trung chuyển); IAP/IXP = Nhà cung cấp cổng truy cập Internet (bậc trên cùng); ICP = Internet Content Provider = Nhà cung cấp thông tin lên Internet."
  },
  {
    q: "Theo bảng thiết bị đầu cuối và thiết bị mạng ở slide 6 Chương 1, thiết bị nào giữ vai trò 'Thiết bị điều chế giải điều chế'?",
    opts: [
      "Access Point",
      "Switch",
      "Modem",
      "Router"
    ],
    a: 2, calc: false, tag: "Thiết bị mạng",
    exp: "Bảng trang 1 (slide 6) liệt kê: Router - Bộ định tuyến; Switch - Bộ chuyển mạch; Modem - Thiết bị điều chế giải điều chế; Access Point - Thiết bị thu phát sóng."
  },
  {
    q: "Một bộ định tuyến có hàng đợi ban đầu rỗng, dung lượng 200 kB (1 kB = 1.000 byte). Dữ liệu đến đều ở tốc độ 16 Mbps, còn cổng ra phục vụ 8 Mbps. Theo mô hình dòng dữ liệu liên tục, sau bao lâu hàng đợi đầy?",
    opts: [
      "0,1 giây",
      "0,2 giây",
      "0,4 giây",
      "2 giây"
    ],
    a: 1, calc: true, tag: "Hàng đợi & Mất gói",
    exp: "Bài toán tốc độ tích lũy hàng đợi:\n- Tốc độ tích lũy vào hàng đợi = R_vào - R_ra = 16 - 8 = 8 Mbps.\n- Dung lượng hàng đợi = 200 kB = 200 * 1.000 * 8 = 1.600.000 bit = 1,6 Mb.\n- Thời gian làm đầy hàng đợi = 1,6 Mb / 8 Mbps = 0,2 giây.\n(0,1 s là bẫy chia cho 16 Mbps mà quên trừ phần đã phát ra 8 Mbps!)."
  },
  {
    q: "Trong một năm 365 ngày, một mạng hoạt động được 525.074,4 phút. Tính sẵn sàng (availability) và tổng thời gian mạng ngừng hoạt động lần lượt là bao nhiêu?",
    opts: [
      "99,9% và 525,6 phút",
      "99,99% và 52,56 phút",
      "99,0% và 5.256 phút",
      "99,5% và 2.628 phút"
    ],
    a: 0, calc: true, tag: "Tính sẵn sàng",
    exp: "- Tổng số phút 1 năm = 365 * 24 * 60 = 525.600 phút.\n- Thời gian không khả dụng = 525.600 - 525.074,4 = 525,6 phút.\n- Tính sẵn sàng = (525.074,4 / 525.600) * 100% = 99,9%."
  },
  {
    q: "Tại sao trong mạng chuyển mạch gói, một thông báo dài thường được chia thành nhiều gói nhỏ có kích thước quy định trước?",
    opts: [
      "Để loại bỏ hoàn toàn phần thông tin điều khiển (Header) ở đầu mỗi gói",
      "Để khắc phục nhược điểm kém hiệu quả do sự chênh lệch chiều dài dữ liệu của chuyển mạch thông báo và cho phép truyền linh hoạt qua nhiều đường",
      "Để thiết lập một kênh truyền vật lý cố định không bao giờ thay đổi",
      "Để không cần địa chỉ máy gửi và máy nhận trong gói tin"
    ],
    a: 1, calc: false, tag: "Chuyển mạch gói",
    exp: "Chuyển mạch gói chia thông báo dài thành các đơn vị nhỏ có khuôn dạng xác định để có thể chuyển tiếp từng gói. Mỗi gói có thông tin điều khiển. Các gói có thể có kích thước khác nhau, chẳng hạn gói cuối mang phần dữ liệu còn lại."
  },
  {
    q: "Một máy trạm trong mạng không thể khởi động máy khác, nhưng trong mạng nó vừa đóng vai trò lấy dữ liệu từ máy bạn vừa cung cấp thư mục chia sẻ cho máy khác dùng trực tiếp. Đây là mô hình mạng nào?",
    opts: [
      "Mạng khách/chủ (Client/Server)",
      "Mạng ngang hàng (Peer-to-Peer)",
      "Mạng chuyển mạch kênh chuyên dụng",
      "Mạng toàn cầu phân cấp IAP"
    ],
    a: 1, calc: false, tag: "Quan hệ máy tính",
    exp: "Slide 33: Trong mạng ngang hàng, các máy tính có vai trò như nhau, vừa có thể là máy khách vừa là máy chủ, tài nguyên mạng lưu trữ phân tán trên các máy trạm."
  },
  {
    q: "Phát biểu nào sau đây là SAI về thành phần thông tin điều khiển của gói tin trong mạng chuyển mạch gói (slide 30)?",
    opts: [
      "Chứa thông tin máy gửi",
      "Chứa thông tin máy nhận",
      "Chứa số hiệu của gói tin",
      "Chứa toàn bộ bảng định tuyến của mọi router trên Internet"
    ],
    a: 3, calc: false, tag: "Cấu trúc gói tin",
    exp: "Slide 30 nêu rõ: Mỗi gói tin chia thành 2 phần: Thông tin điều khiển (chứa thông tin máy gửi, máy nhận, số hiệu của gói tin, v.v.) và phần dữ liệu. Gói tin không chứa bảng định tuyến của mọi router."
  },
  {
    q: "Xét mạng có 1 nút gửi A, 1 nút nhận B và KHÔNG có bộ định tuyến nào ở giữa (kết nối trực tiếp 1 chặng). Với gói L = 4.000 bit, băng thông R = 2 Mbps, khoảng cách d = 40 km, tốc độ s = 2 * 10^8 m/s, d_proc = 0,1 ms, d_queue = 0 ms. Độ trễ từ A đến B bằng bao nhiêu?",
    opts: [
      "2,3 ms",
      "0 ms",
      "2,2 ms",
      "4,3 ms"
    ],
    a: 0, calc: true, tag: "Tính d_sd trực tiếp",
    exp: "Cẩn thận: không có router ở giữa nghĩa là N - 1 = 0 → N = 1 chặng!\n- d_trans = 4.000 / (2 * 10^6) = 0,002 s = 2,0 ms.\n- d_prop = (40 * 10^3) / (2 * 10^8) = 0,0002 s = 0,2 ms.\n- d_proc = 0,1 ms, d_queue = 0 ms.\n- d_sd = 1 * (0,1 + 0 + 2,0 + 0,2) = 2,3 ms."
  },
  {
    q: "Trong mạng máy tính, yếu tố nào sau đây KHÔNG phải là yếu tố ảnh hưởng trực tiếp tới Thông lượng (Throughput) được liệt kê tại slide 15?",
    opts: [
      "Khoảng cách liên kết",
      "Môi trường truyền dẫn",
      "Dạng dữ liệu được truyền và số lượng người dùng trên mạng",
      "Hãng sản xuất màn hình máy tính đầu cuối"
    ],
    a: 3, calc: false, tag: "Thông lượng",
    exp: "Slide 15 liệt kê các yếu tố ảnh hưởng tới thông lượng: khoảng cách liên kết, môi trường truyền dẫn, dạng dữ liệu được truyền, số lượng người dùng trên mạng, v.v."
  },
  {
    q: "Một kênh truyền dẫn có băng thông lý thuyết 64 kbps (1 kbps = 10^3 bps). Cần truyền 1 tệp văn bản dung lượng 32 kB (1 kB = 10^3 byte). Thời gian truyền tối thiểu theo lý thuyết là:",
    opts: [
      "0,5 giây",
      "4 giây",
      "2 giây",
      "8 giây"
    ],
    a: 1, calc: true, tag: "Băng thông & Đơn vị",
    exp: "Bẫy kB vs Kb (chữ hoa B = byte, chữ thường b = bit)!\n- 32 kB = 32 * 8 = 256 kbit = 256.000 bit.\n- Tốc độ R = 64 kbps = 64.000 bps.\n- Thời gian tối thiểu = 256.000 / 64.000 = 4 giây.\n(0,5 s là bẫy quên nhân 8)."
  },
  {
    q: "Theo slide 12 Chương 1, khi phân loại tô-pô mạng tổng quát của mạng máy tính (trước khi đi sâu vào LAN), hai kiểu tô-pô cơ bản là gì?",
    opts: [
      "Bus và Ring",
      "Điểm tới điểm (Point-to-Point) và Điểm tới nhiều điểm (Point-to-Multipoint/Broadcast)",
      "Chuyển mạch kênh và Chuyển mạch gói",
      "Client/Server và Peer-to-Peer"
    ],
    a: 1, calc: false, tag: "Tô-pô mạng",
    exp: "Slide 12 & 32: Ở cấp độ MMT tổng quát có 2 kiểu tô-pô: Point-to-Point (điểm tới điểm) và Point-to-Multipoint/Broadcast (điểm tới nhiều điểm); còn Bus, Star, Ring là các kiểu tô-pô cụ thể trong mạng LAN."
  },
  {
    q: "Trong mạng chuyển mạch thông báo, đặc điểm nào giúp nút trung gian biết phải gửi thông báo tiếp tới đâu?",
    opts: [
      "Nút thiết lập sẵn kênh truyền vật lý cố định từ đầu tới cuối",
      "Mỗi nút lưu trữ tạm thời thông báo để đọc địa chỉ máy đích trong phần thông tin điều khiển rồi chuyển tiếp",
      "Mỗi nút phát quảng bá thông báo tới tất cả mọi máy trên toàn thế giới",
      "Nút chỉ căn cứ vào kích thước byte của dữ liệu mà không đọc phần điều khiển"
    ],
    a: 1, calc: false, tag: "Chuyển mạch thông báo",
    exp: "Slide 29 nêu 3 đặc điểm của chuyển mạch thông báo: dựa vào địa chỉ máy đích trong thông tin điều khiển để chuyển tiếp; mỗi nút phải lưu trữ tạm thời để đọc thông tin điều khiển rồi chuyển tiếp; các thông báo có thể gửi đi theo nhiều đường khác nhau."
  },
  {
    q: "Host A gửi tệp F = 240 Mb tới Host B. Biết thông lượng tức thời trong 4 giây đầu đạt 20 Mbps, trong 6 giây tiếp theo tụt xuống còn 10 Mbps, và phần còn lại chạy với 25 Mbps cho đến khi truyền xong hoàn toàn. Thông lượng trung bình trên toàn bộ phiên truyền là bao nhiêu?",
    opts: [
      "18,33 Mbps",
      "17,14 Mbps",
      "20 Mbps",
      "15 Mbps"
    ],
    a: 1, calc: true, tag: "Thông lượng trung bình",
    exp: "Bẫy lấy trung bình cộng (20+10+25)/3 = 18,33 Mbps là SAI!\nPhải tính theo công thức R_tb = Tổng F / Tổng T:\n- Trong 4 giây đầu gửi được: 4 * 20 = 80 Mb.\n- Trong 6 giây tiếp gửi được: 6 * 10 = 60 Mb.\n- Lượng còn lại = 240 - 80 - 60 = 100 Mb.\n- Thời gian truyền phần còn lại = 100 / 25 = 4 giây.\n- Tổng thời gian T = 4 + 6 + 4 = 14 giây.\n- Thông lượng trung bình R = 240 / 14 = 17,1428... ≈ 17,14 Mbps!"
  },
  {
    q: "Hai tuyến đều có độ trễ truyền tin d_trans = 2 ms trên mỗi chặng và bỏ qua độ trễ xử lý, xếp hàng. Tuyến 1 đi qua một router, gồm hai chặng cáp đồng, mỗi chặng dài 300 km với tốc độ lan truyền 1,5 × 10^8 m/s. Tuyến 2 đi thẳng qua một chặng cáp quang dài 600 km với tốc độ lan truyền 2 × 10^8 m/s. Kết luận nào đúng?",
    opts: [
      "Tuyến 1: 6 ms. Tuyến 2: 5 ms. Tuyến 2 có độ trễ thấp hơn.",
      "Tuyến 1: 8 ms. Tuyến 2: 5 ms. Tuyến 2 có độ trễ thấp hơn.",
      "Tuyến 1: 8 ms. Tuyến 2: 6 ms. Tuyến 2 có độ trễ thấp hơn.",
      "Tuyến 1: 4 ms. Tuyến 2: 5 ms. Tuyến 1 có độ trễ thấp hơn."
    ],
    a: 1, calc: true, tag: "Tính toán độ trễ",
    exp: "1. Tuyến 1 có hai chặng. Mỗi chặng có d_prop = 300.000/(1,5 × 10^8) = 0,002 s = 2 ms. Tổng độ trễ là 2 × (2 + 2) = 8 ms.\n2. Tuyến 2 có một chặng. d_prop = 600.000/(2 × 10^8) = 0,003 s = 3 ms. Tổng độ trễ là 2 + 3 = 5 ms.\nNếu tính 6 ms cho tuyến 1, bạn đã lấy nhầm 300 km làm tổng chiều dài của cả hai chặng."
  },
  {
    q: "Trong định nghĩa mạng cá nhân (PAN) ở slide 24, công nghệ nào được nêu làm ví dụ tiêu biểu?",
    opts: [
      "MPLS",
      "Frame Relay",
      "Bluetooth",
      "FDDI"
    ],
    a: 2, calc: false, tag: "Phân loại PAN",
    exp: "Slide 24: Mạng cá nhân (PAN - Personal Area Network) kết nối giữa các thiết bị cá nhân (laptop, PC, điện thoại...) trong phạm vi hẹp, thường dùng Bluetooth."
  },
  {
    q: "Trong mạng khách/chủ (Client/Server), điểm khác biệt cơ bản so với mạng ngang hàng (Peer-to-Peer) là gì?",
    opts: [
      "Có sự phân biệt vai trò giữa máy cung cấp dịch vụ/tài nguyên (Server) và máy yêu cầu/sử dụng dịch vụ (Client)",
      "Không sử dụng bất kỳ giao thức mạng nào",
      "Mọi máy tính đều lưu trữ phân tán toàn bộ tài nguyên giống hệt nhau",
      "Chỉ kết nối được tối đa 2 máy tính"
    ],
    a: 0, calc: false, tag: "Mạng khách/chủ",
    exp: "Slide 33 phân chia quan hệ giữa các máy tính thành 2 loại: Mạng ngang hàng (các máy vai trò như nhau, lưu trữ phân tán) và Mạng khách/chủ (tách biệt vai trò Server và Client)."
  },
  {
    q: "Một đường truyền giữa A và B có băng thông 100 Mbps, đang có 5 người dùng chia đều băng thông khi cùng tải dữ liệu từ một server có đường ra Rs = 25 Mbps. Tốc độ tải tối đa của mỗi người dùng là bao nhiêu?",
    opts: [
      "20 Mbps",
      "5 Mbps",
      "25 Mbps",
      "100 Mbps"
    ],
    a: 1, calc: true, tag: "Nghẽn cổ chai đa luồng",
    exp: "Cẩn thận bẫy chỉ chia cho đường truyền 100 Mbps!\n- Đường truyền phía client/chung 100 Mbps chia 5 người → 20 Mbps/người.\n- Nhưng phía Server có đường ra Rs = 25 Mbps cũng phải phục vụ cả 5 người dùng đồng thời → 25 / 5 = 5 Mbps/người!\n- Theo nguyên lý nghẽn cổ chai: Rtb = min{20, 5} = 5 Mbps."
  },
  {
    q: "Hàm ý nào sau đây về 'Mục tiêu kết nối mạng' ở slide 4 Chương 1 là KHÔNG ĐÚNG?",
    opts: [
      "Chia sẻ tài nguyên phần cứng và phần mềm không phụ thuộc vị trí địa lý",
      "Tạo môi trường giao tiếp, làm việc thuận tiện không bị giới hạn khoảng cách",
      "Kết hợp truyền thông với xử lý trong các hệ phân tán",
      "Loại bỏ hoàn toàn nhu cầu sử dụng giao thức mạng khi các máy cùng hãng"
    ],
    a: 3, calc: false, tag: "Mục tiêu MMT",
    exp: "Slide 4 nêu 3 mục tiêu kết nối mạng: Chia sẻ tài nguyên (không phụ thuộc vị trí địa lý); Tạo môi trường giao tiếp thuận tiện (không giới hạn khoảng cách, kết hợp truyền thông với xử lý trong hệ phân tán); Nâng cao độ tin cậy. Giao thức mạng là thành phần cơ bản bắt buộc (slide 5)."
  },
  {
    q: "Khi chuyển từ mạng LAN nội bộ sang liên kết mạng toàn cầu (GAN), thứ tự cấp bậc các chủ thể Internet từ dưới lên trên (theo slide 25) là:",
    opts: [
      "ISP -> Người dùng -> IAP/IXP",
      "Người sử dụng -> ISP (trung chuyển) -> IAP/IXP (trên cùng)",
      "IAP/IXP -> ISP -> Người sử dụng",
      "ICP -> Người sử dụng -> ISP"
    ],
    a: 1, calc: false, tag: "Phân cấp Internet",
    exp: "Slide 25 ghi thứ tự rõ ràng: Bậc cơ sở: Người sử dụng dịch vụ Internet -> Bậc trung chuyển: ISP -> Bậc trên cùng: IAP/IXP (và ICP là nhà cung cấp thông tin lên Internet)."
  },
  {
    q: "Một kỹ sư tính tổng độ trễ một chiều từ A tới B là 40 ms với N = 4 chặng đồng nhất. Biết mỗi chặng có d_proc = 1 ms, d_queue = 2 ms, d_prop = 5 ms, kích thước gói L = 1.000 byte. Băng thông R của mỗi chặng là bao nhiêu?",
    opts: [
      "4 Mbps",
      "0,5 Mbps",
      "2 Mbps",
      "8 Mbps"
    ],
    a: 0, calc: true, tag: "Tìm băng thông từ độ trễ",
    exp: "Giải ngược từ công thức d_sd:\n- d_nodal mỗi chặng = d_sd / N = 40 / 4 = 10 ms.\n- d_trans = d_nodal - (d_proc + d_queue + d_prop) = 10 - (1 + 2 + 5) = 2 ms = 0,002 s.\n- Với L = 1.000 byte = 8.000 bit → R = L / d_trans = 8.000 / 0,002 = 4.000.000 bps = 4 Mbps.\n(0,5 Mbps là bẫy quên nhân 8)."
  },
  {
    q: "Điều gì phân biệt trực tiếp khái niệm 'Thông lượng tức thời' với 'Thông lượng trung bình' (slide 16)?",
    opts: [
      "Thông lượng tức thời đo bằng byte/s, thông lượng trung bình đo bằng bit/s",
      "Thông lượng tức thời là thông lượng tại một thời điểm cụ thể; thông lượng trung bình tính trung bình trong một khoảng thời gian (R = F/T)",
      "Thông lượng tức thời luôn bằng băng thông lý thuyết",
      "Thông lượng trung bình luôn lớn hơn thông lượng tức thời tại mọi thời điểm"
    ],
    a: 1, calc: false, tag: "Thông lượng",
    exp: "Slide 16 định nghĩa: Thông lượng tức thời là thông lượng tại một thời điểm cụ thể; Thông lượng trung bình là thông lượng tính trung bình trong một khoảng thời gian (R = F/T)."
  },
  {
    q: "Nếu tốc độ lan truyền tín hiệu trên một môi trường cáp là s = 2 * 10^8 m/s, thì trong 1 mili giây (1 ms), mặt sóng tín hiệu lan truyền được quãng đường bao xa?",
    opts: [
      "20 km",
      "200 km",
      "2.000 km",
      "200 m"
    ],
    a: 1, calc: true, tag: "Tốc độ lan truyền",
    exp: "- Quãng đường d = s * t = (2 * 10^8 m/s) * (10^-3 s) = 2 * 10^5 m = 200.000 m = 200 km.\n- Đây là con số thực tế rất hữu ích để ước lượng nhanh d_prop: cứ 200 km cáp quang mất khoảng 1 ms lan truyền!"
  },
  {
    q: "Yếu tố nào thuộc phần 'Ngữ nghĩa' (Semantics) của giao thức mạng (slide 8)?",
    opts: [
      "Số lượng bit dành cho trường địa chỉ",
      "Điện áp biểu diễn bit 0 và bit 1",
      "Thông tin điều khiển, điều khiển lưu lượng và xử lý lỗi",
      "Phương thức mã hóa ký tự"
    ],
    a: 2, calc: false, tag: "Giao thức mạng",
    exp: "Slide 8: Cú pháp là định dạng dữ liệu, phương thức mã hóa, các mức tín hiệu; Ngữ nghĩa là thông tin điều khiển, điều khiển lưu lượng và xử lý lỗi."
  },
  {
    q: "Một gói tin 1.500 byte đi qua một router trung gian. Trước và sau router là hai chặng giống nhau, mỗi chặng dài 500 m, có băng thông 100 Mbps và tốc độ lan truyền 2 × 10^8 m/s. Bỏ qua xử lý và xếp hàng. Tổng độ trễ truyền tin và lan truyền qua cả hai chặng là bao nhiêu?",
    opts: [
      "0,1225 ms",
      "0,245 ms",
      "0,0325 ms",
      "0,240 ms"
    ],
    a: 1, calc: true, tag: "Tính độ trễ qua router",
    exp: "Cẩn thận: có 1 router ở giữa → có N = 2 chặng giống nhau!\n- Trên 1 chặng: d_trans = (1.500 * 8) / 10^8 = 12.000 / 10^8 = 0,12 ms.\n- d_prop = 500 / (2 * 10^8) = 2,5 * 10^-6 s = 0,0025 ms.\n- Độ trễ 1 chặng = 0,1225 ms.\n- Qua 2 chặng (1 router): d_sd = 2 * 0,1225 = 0,245 ms.\n(Bẫy 0,1225 ms là quên nhân 2 chặng!)."
  },
  {
    q: "Trong bảng phân loại công nghệ mạng ở slide 32, nhóm nào được xếp vào mục LAN?",
    opts: [
      "ISDN, Frame Relay",
      "ATM, MPLS",
      "Ethernet, Token Ring, FDDI",
      "Point-to-Point và Point-to-Multipoint"
    ],
    a: 2, calc: false, tag: "Công nghệ LAN/WAN",
    exp: "Slide 32: Theo phương thức truy cập và công nghệ mạng: LAN gồm Ethernet, Token Ring, FDDI; WAN gồm ISDN, Frame Relay, ATM, MPLS..."
  },
  {
    q: "Một hệ thống mạng được thiết kế với độ sẵn sàng mục tiêu 99,999% ('five nines') trong 1 năm (365 ngày = 525.600 phút). Thời gian ngừng hoạt động cho phép trong cả năm xấp xỉ:",
    opts: [
      "52,56 phút",
      "5,26 phút",
      "0,53 phút",
      "525,6 phút"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng 5 số 9",
    exp: "- Tỷ lệ không khả dụng = 100% - 99,999% = 0,001% = 10^-5.\n- Thời gian tối đa = 525.600 * 10^-5 = 5,256 phút ≈ 5,26 phút mỗi năm."
  },
  {
    q: "Phát biểu nào sau đây SAI khi nói về đặc điểm của các phương tiện truyền dẫn hữu tuyến trong Chương 1?",
    opts: [
      "Cáp đồng trục là một loại phương tiện truyền dẫn hữu tuyến",
      "Cáp xoắn đôi là một loại phương tiện truyền dẫn hữu tuyến",
      "Cáp quang sử dụng sóng vô tuyến điện để truyền tín hiệu",
      "Phương tiện truyền dẫn dùng để truyền tải các tín hiệu điện tử giữa các thành phần trong mạng"
    ],
    a: 2, calc: false, tag: "Truyền dẫn",
    exp: "Slide 7: Phương tiện hữu tuyến gồm cáp đồng trục, cáp xoắn đôi, cáp quang; còn sóng vô tuyến điện (Radio) thuộc phương tiện vô tuyến (cáp quang truyền tín hiệu bằng ánh sáng, không phải sóng radio)."
  },
  {
    q: "Nếu muốn nâng cao độ tin cậy của hệ thống theo mục tiêu kết nối mạng (slide 4), giải pháp kiến trúc phù hợp là gì?",
    opts: [
      "Thiết kế để khi một số thành phần xảy ra sự cố kỹ thuật thì hệ thống vẫn duy trì sự hoạt động bình thường",
      "Dồn toàn bộ dữ liệu vào một máy tính trung tâm không có đường dự phòng",
      "Giảm kích thước hàng đợi trên router xuống bằng 0",
      "Chỉ dùng phương tiện truyền dẫn có băng thông thấp"
    ],
    a: 0, calc: false, tag: "Mục tiêu & Tin cậy",
    exp: "Slide 4: Mục tiêu 'Nâng cao độ tin cậy của hệ thống': Khi một số thành phần của mạng xảy ra sự cố kỹ thuật thì hệ thống vẫn duy trì sự hoạt động bình thường."
  },
  {
    q: "Trong một bài kiểm tra mạng, sinh viên đo được băng thông lý thuyết là 50 Mbps và thông lượng trung bình thực tế truyền tệp 20 MB mất 4 giây. Hiệu suất sử dụng băng thông (Thông lượng / Băng thông) đạt bao nhiêu phần trăm?",
    opts: [
      "40%",
      "80%",
      "10%",
      "62,5%"
    ],
    a: 1, calc: true, tag: "Hiệu suất thông lượng",
    exp: "- Dung lượng tệp F = 20 MB = 20 * 8 = 160 Mb.\n- Thông lượng thực tế R = 160 Mb / 4 s = 40 Mbps.\n- Hiệu suất so với băng thông 50 Mbps = 40 / 50 = 80%.\n(10% là bẫy quên đổi MB sang Mb: 5/50)."
  },
  {
    q: "Tại sao trong các hệ thống mạng có hàng đợi hữu hạn trên router, khi lưu lượng đến vượt quá khả năng phục vụ lâu dài thì hiện tượng gì chắc chắn xảy ra?",
    opts: [
      "Độ trễ lan truyền d_prop tăng lên vô hạn",
      "Hàng đợi đầy làm các gói tin đến sau bị hủy (mất gói tin)",
      "Băng thông lý thuyết của cáp tự động tăng gấp đôi",
      "Router tự động chuyển sang cơ chế chuyển mạch kênh"
    ],
    a: 1, calc: false, tag: "Mất gói tin",
    exp: "Slide 19: Trên các bộ định tuyến, nơi gửi và nơi nhận, kích thước hàng đợi có giới hạn → các gói tin đến sẽ bị hủy nếu kích thước hàng đợi đầy."
  },
  {
    q: "Giữa Host A và Host B có 2 đường đi song song hoàn toàn độc lập: Đường 1 có Rs=20 Mbps, Rc=10 Mbps; Đường 2 có Rs=15 Mbps, Rc=25 Mbps. Nếu chỉ được chọn MỘT đường có thông lượng tốt nhất, thông lượng tối đa đạt được là bao nhiêu?",
    opts: [
      "10 Mbps",
      "15 Mbps",
      "25 Mbps",
      "20 Mbps"
    ],
    a: 1, calc: true, tag: "Nghẽn cổ chai",
    exp: "- Thông lượng Đường 1: min{20, 10} = 10 Mbps.\n- Thông lượng Đường 2: min{15, 25} = 15 Mbps.\n- Chọn đường tốt nhất → max{10, 15} = 15 Mbps."
  },
  {
    q: "Trong một phiên truyền 1 phút (60 giây), thông lượng trung bình đo được là 12 Mbps. Tổng lượng dữ liệu đã truyền thành công tính theo Megabyte (MB, với 1 MB = 8 Mb) là bao nhiêu?",
    opts: [
      "720 MB",
      "90 MB",
      "180 MB",
      "15 MB"
    ],
    a: 1, calc: true, tag: "Đổi đơn vị dữ liệu",
    exp: "- Tổng số bit F = R * T = 12 Mbps * 60 s = 720 Mb.\n- Đổi sang Megabyte: 720 / 8 = 90 MB.\n(Bẫy 720 MB là quên chia cho 8; 15 MB là nhầm 12*10/8)."
  },
  {
    q: "Kỹ thuật chuyển mạch nào thiết lập một tuyến logic cho kết nối, chia dữ liệu thành nhiều gói và chuyển tất cả các gói của kết nối theo tuyến đó?",
    opts: [
      "Chuyển mạch kênh",
      "Chuyển mạch thông báo",
      "Chuyển mạch gói (Datagram)",
      "Chuyển mạch gói ảo"
    ],
    a: 3, calc: false, tag: "Chuyển mạch gói ảo",
    exp: "Trong chuyển mạch gói ảo, mỗi gói dùng kênh ảo của kết nối. Chuyển mạch kênh dành trước tài nguyên trên kênh. Chuyển mạch thông báo gửi theo từng thông báo, còn chuyển mạch kiểu datagram định tuyến riêng từng gói."
  },
  {
    q: "Một bộ định tuyến mất 0,2 ms để kiểm tra lỗi bit và tra bảng chọn cổng ra (d_proc), gói tin phải chờ 1,8 ms trong bộ đệm (d_queue). Với L = 1.000 byte, R = 10 Mbps, chiều dài liên kết d = 200 km (s = 2 * 10^8 m/s). Độ trễ tại một nút (d_nodal) bằng:",
    opts: [
      "3,8 ms",
      "2,8 ms",
      "3,1 ms",
      "4,0 ms"
    ],
    a: 0, calc: true, tag: "Tính d_nodal",
    exp: "- d_proc = 0,2 ms; d_queue = 1,8 ms.\n- d_trans = (1.000 * 8) / (10 * 10^6) = 0,0008 s = 0,8 ms.\n- d_prop = 200.000 / (2 * 10^8) = 0,001 s = 1,0 ms.\n- d_nodal = 0,2 + 1,8 + 0,8 + 1,0 = 3,8 ms.\n(Bẫy 3,1 ms là quên nhân 8 cho L: d_trans = 0,1 ms)."
  },
  {
    q: "Loại mạng nào sau đây theo slide 24 có phạm vi hoạt động khoảng vài km và thiết bị kết nối hoạt động đến tầng liên kết dữ liệu?",
    opts: [
      "PAN",
      "LAN",
      "MAN",
      "GAN"
    ],
    a: 1, calc: false, tag: "Mạng LAN",
    exp: "Slide 24: Mạng cục bộ (LAN - Local Area Network) có quy mô nhỏ, phạm vi hoạt động vào khoảng vài km, thiết bị kết nối mạng hoạt động đến tầng liên kết dữ liệu."
  },
  {
    q: "Phân biệt chức năng 'Phân đoạn và hợp lại' với 'Đóng gói và bóc tách gói tin' của giao thức mạng (slide 9):",
    opts: [
      "Đóng gói/bóc tách là thêm hoặc bỏ thông tin điều khiển vào gói; Phân đoạn/hợp lại là chia dữ liệu lớn thành các phần nhỏ hơn và ghép lại ở đích",
      "Cả hai thực chất là một tên gọi khác của định tuyến gói tin",
      "Phân đoạn/hợp lại chỉ xảy ra ở tầng vật lý bằng tín hiệu điện",
      "Đóng gói là nén tệp ZIP trước khi gửi email"
    ],
    a: 0, calc: false, tag: "Chức năng giao thức",
    exp: "Đóng gói/bóc tách (Encapsulation/De-encapsulation) gắn hoặc gỡ thông tin điều khiển (Header), còn phân đoạn/hợp lại (Segmentation/Reassembly) chia khối dữ liệu lớn thành các phần phù hợp kích thước truyền và ghép lại ở đích."
  },
  {
    q: "Trong công thức tính sẵn sàng ở slide 20 (số phút trong 1 năm thường = 525.600 phút), nếu mạng có 12 lần sự cố trong năm, mỗi lần gián đoạn trung bình 43,8 phút, độ sẵn sàng cả năm là:",
    opts: [
      "99,0%",
      "99,9%",
      "99,99%",
      "98,9%"
    ],
    a: 1, calc: true, tag: "Tính sẵn sàng",
    exp: "- Tổng thời gian không khả dụng = 12 * 43,8 = 525,6 phút.\n- Tính sẵn sàng = [(525.600 - 525,6) / 525.600] * 100% = 99,9%."
  },
  {
    q: "Nếu gói tin đi qua 6 bộ định tuyến (router) trung gian để đến đích, hỏi có bao nhiêu chặng (N) trong công thức tính tổng độ trễ d_sd = N * d_nodal?",
    opts: [
      "5",
      "6",
      "7",
      "8"
    ],
    a: 2, calc: true, tag: "Công thức N chặng",
    exp: "Theo slide 18: 'giữa 2 nút đầu cuối có N - 1 bộ định tuyến → d_sd = N * d_nodal'.\nKhi có 6 bộ định tuyến ở giữa (N - 1 = 6), số chặng là N = 6 + 1 = 7 chặng!"
  },
  {
    q: "Kết nối mạng nào dưới đây KHÔNG hợp lý khi xếp vào nhóm phân loại theo 'khoảng cách địa lý' trong Chương 1?",
    opts: [
      "PAN",
      "MAN",
      "GAN",
      "Peer-to-Peer"
    ],
    a: 3, calc: false, tag: "Tiêu chí phân loại",
    exp: "Slide 23–25 & 33: PAN, LAN, MAN, WAN, GAN phân loại theo khoảng cách địa lý; còn Peer-to-Peer (mạng ngang hàng) và Client/Server phân loại theo quan hệ giữa các máy tính."
  },
  {
    q: "Một tệp dữ liệu dung lượng 48 MB (1 MB = 10^6 byte) được gửi từ Host A sang Host B qua đường truyền có băng thông lý thuyết 100 Mbps, nhưng thông lượng trung bình thực tế chỉ đạt 60% băng thông lý thuyết. Thời gian thực tế để Host B nhận đủ tệp là bao nhiêu?",
    opts: [
      "0,8 giây",
      "3,84 giây",
      "6,4 giây",
      "0,48 giây"
    ],
    a: 2, calc: true, tag: "Thông lượng thực tế & Hiệu suất",
    exp: "Bẫy kép: đổi MB -> Mb VÀ dùng thông lượng thực tế (60% của 100 Mbps)!\n- Dung lượng F = 48 MB = 48 * 8 = 384 Mb.\n- Thông lượng thực tế R = 60% * 100 = 60 Mbps.\n- Thời gian truyền T = F / R = 384 / 60 = 6,4 giây.\n(3,84 giây là dùng nhầm băng thông lý thuyết 100 Mbps; 0,8 giây là quên nhân 8)."
  }
];

const Q_CH2 = [
  {
    q: "Cơ sở nào dẫn đến sự ra đời của mô hình kiến trúc đa tầng và nhu cầu chuẩn hóa mạng máy tính (Bài 1, slide 3)?",
    opts: [
      "Tất cả máy tính thời kỳ đầu đều dùng cùng một hệ điều hành nên cần tách tầng",
      "Sự khác biệt về kiến trúc mạng giữa các nhà sản xuất gây trở ngại cho kết nối liên mạng và khả năng mở rộng",
      "Để loại bỏ hoàn toàn phần thông tin điều khiển (Header) trong gói tin",
      "Vì các đường truyền vật lý thời kỳ đầu không hỗ trợ chuyển mạch gói"
    ],
    a: 1, calc: false, tag: "Chuẩn hóa mạng",
    exp: "Slide 3 (Chương 2 - Bài 1): Sự khác biệt về kiến trúc mạng đã gây trở ngại cho việc kết nối liên mạng và khả năng mở rộng của liên mạng, nên cần xây dựng mô hình chuẩn làm cơ sở nghiên cứu, thiết kế và phát triển."
  },
  {
    q: "Tổ chức nào sau đây KHÔNG nằm trong bộ 3 tổ chức tiêu chuẩn hóa mạng máy tính được nêu ở slide 4 Chương 2 - Bài 1?",
    opts: [
      "ISO (International Standards Organization)",
      "ITU (International Telecommunication Union)",
      "IEEE (Institute of Electrical and Electronics Engineers)",
      "W3C (World Wide Web Consortium)"
    ],
    a: 3, calc: false, tag: "Tổ chức tiêu chuẩn",
    exp: "Slide 4 liệt kê 3 tổ chức tiêu chuẩn hóa MMT: ISO, ITU và IEEE. W3C không nằm trong slide này."
  },
  {
    q: "Trong quy tắc phân tầng (slide 6), 'Quan hệ theo chiều ngang' phản ánh điều gì?",
    opts: [
      "Quan hệ giữa các tầng kề nhau trong cùng một thiết bị thông qua giao diện tầng",
      "Quan hệ giữa các thực thể đồng tầng ở hai thiết bị, do giao thức của tầng đó quy định",
      "Quá trình tầng dưới cung cấp dịch vụ cho tầng trên qua SAP",
      "Việc gán địa chỉ IP và MAC cho cùng một card mạng"
    ],
    a: 1, calc: false, tag: "Quy tắc phân tầng",
    exp: "Quan hệ theo chiều ngang là quan hệ logic giữa các thực thể đồng tầng. Giao thức quy định cách chúng trao đổi và xử lý thông tin. Quan hệ theo chiều dọc diễn ra giữa các tầng kề nhau trong một thiết bị, qua giao diện cung cấp dịch vụ."
  },
  {
    q: "Phát biểu nào sau đây đúng về vai trò của 'Điểm truy cập dịch vụ' SAP (Service Access Points) theo slide 11–12?",
    opts: [
      "Thực thể tầng N cung cấp dịch vụ cho tầng N - 1 qua SAP trên giao diện N/(N-1)",
      "Thực thể tầng N cung cấp dịch vụ cho tầng N + 1 qua các SAP trên giao diện (N+1)/N và mỗi SAP có một nhận dạng duy nhất",
      "Các thực thể đồng tầng giữa 2 máy A và B trao đổi trực tiếp với nhau qua SAP vật lý",
      "Nhiều SAP khác nhau của cùng một dịch vụ dùng chung một mã nhận dạng"
    ],
    a: 1, calc: false, tag: "Giao diện & SAP",
    exp: "Bẫy đảo chiều tầng!\nSlide 11 nêu chính xác: 'Chức năng của các tầng là cung cấp dịch vụ cho tầng trên kề nó. Thực thể tầng N cung cấp dịch vụ cho tầng N+1 qua các SAP trên giao diện N+1/N. Mỗi một SAP có một nhận dạng duy nhất.'"
  },
  {
    q: "Mối quan hệ giữa các đơn vị dữ liệu PCI, SDU và PDU tại một tầng N (slide 10 & 12) được biểu diễn đúng bằng công thức nào?",
    opts: [
      "SDU = PCI + PDU",
      "PCI = PDU + SDU",
      "PDU = PCI + SDU",
      "N-PDU = (N-1)-SDU - N-PCI"
    ],
    a: 2, calc: true, tag: "Đơn vị dữ liệu PDU",
    exp: "Slide 10: PDU = PCI + SDU, trong đó PCI (Protocol Control Information) là thông tin điều khiển giao thức được thêm vào đầu các gói tin, còn SDU (Service Data Unit) là đơn vị dữ liệu dịch vụ truyền giữa các tầng kề nhau."
  },
  {
    q: "Một tầng 4 tạo khối H4 | M từ thông điệp M. Tầng mạng chia khối này thành hai phần X1 và X2 rồi thêm một tiêu đề H3 vào mỗi phần. Với mỗi gói, tầng liên kết thêm H2 ở đầu và T2 ở cuối. Hai khung có cấu trúc nào?",
    opts: [
      "H2 | H3 | X1 | H3 | X2 | T2 trong cùng một khung",
      "H2 | H3 | X1 | T2 và H2 | H3 | X2 | T2",
      "H2 | H4 | H3 | X1 | T2 và H2 | H4 | H3 | X2 | T2",
      "H3 | H2 | X1 | T2 và H3 | H2 | X2 | T2"
    ],
    a: 1, calc: false, tag: "Đóng gói & Phân mảnh",
    exp: "X1 và X2 cùng tạo thành khối H4 | M gốc. Tầng mạng gắn H3 cho mỗi mảnh. Sau đó tầng liên kết đóng gói từng mảnh vào khung riêng. Nếu H3 là tiêu đề IPv4 và H4 là tiêu đề TCP, các byte của H4 nằm trong phần dữ liệu IPv4 ban đầu. IPv4 thêm tiêu đề của mình vào mỗi mảnh mà không tự nhân bản tiêu đề TCP (RFC 791)."
  },
  {
    q: "Một thông điệp ứng dụng dài L = 1.400 byte đi xuống qua 4 tầng (Transport, Network, Data Link, Physical). Giả sử Transport thêm PCI = 20 byte, Network thêm PCI = 20 byte, Data Link thêm Header 14 byte + Trailer 4 byte, và Physical không thêm gì. Tỷ lệ phần trăm chi phí điều khiển (overhead) chiếm trong tổng khung truyền ở tầng Data Link là:",
    opts: [
      "4,14%",
      "3,98%",
      "3,86%",
      "5,80%"
    ],
    a: 1, calc: true, tag: "Tính kích thước PDU",
    exp: "- Tổng phần thông tin điều khiển (PCI) = 20 + 20 + (14 + 4) = 58 byte.\n- Tổng kích thước Frame = 1.400 + 58 = 1.458 byte.\n- Tỷ lệ overhead = 58 / 1.458 = 0,03978... ≈ 3,98%.\n(Bẫy 4,14% là chia 58 cho 1.400 thay vì chia cho tổng kích thước Frame 1.458!)."
  },
  {
    q: "Quá trình tại nơi nhận tách bỏ phần thông tin điều khiển thuộc từng tầng trước khi chuyển dữ liệu lên tầng trên được gọi là gì?",
    opts: [
      "Encapsulation (Đóng gói)",
      "De-encapsulation (Bóc gói)",
      "Fragmentation (Phân mảnh)",
      "Resolution (Phân giải)"
    ],
    a: 1, calc: false, tag: "Đóng gói & Bóc gói",
    exp: "Slide 9: Nơi gửi thực hiện Đóng gói (Encapsulation — bổ sung Header); Nơi nhận thực hiện Bóc gói (De-encapsulation — tách thông tin điều khiển thuộc tầng đó trước khi chuyển lên tầng trên)."
  },
  {
    q: "Sự khác biệt cơ bản giữa 'Giao thức hướng kết nối' và 'Giao thức không kết nối' trong mô hình OSI (slide 16) là gì?",
    opts: [
      "Giao thức không kết nối truyền qua 3 giai đoạn, hướng kết nối chỉ có 1 giai đoạn",
      "Giao thức hướng kết nối phải thiết lập kết nối logic trước khi truyền và hủy bỏ kết nối sau khi truyền; giao thức không kết nối chỉ có giai đoạn duy nhất là truyền dữ liệu",
      "Giao thức không kết nối có cơ chế kiểm soát lỗi và lưu lượng chặt chẽ hơn hướng kết nối",
      "Giao thức hướng kết nối chỉ hoạt động ở tầng Vật lý"
    ],
    a: 1, calc: false, tag: "Loại giao thức OSI",
    exp: "Slide 16: Giao thức hướng kết nối gồm thiết lập kết nối logic -> thỏa thuận tham số -> truyền dữ liệu (kiểm soát lỗi, luồng, phân mảnh/hợp nhất) -> hủy bỏ kết nối. Giao thức không kết nối chỉ có giai đoạn duy nhất là truyền dữ liệu."
  },
  {
    q: "Theo bảng 'Truyền dữ liệu trong mô hình OSI' ở slide 17 Bài 1, cặp ghép tên dữ liệu và Header nào sau đây ĐÚNG với bảng trong tài liệu?",
    opts: [
      "Application: H_A / Message & Packet; Transport: H_T / Datagram, Segment & Packet; Data Link: H_D / Frame & Packet",
      "Transport: H_T / Chỉ có Frame; Network: H_N / Chỉ có Bit",
      "Session: H_S / Segment; Physical: H_Ph / Frame",
      "Presentation: H_P / Bit; Data Link: H_D / Message"
    ],
    a: 0, calc: false, tag: "PDU trong OSI",
    exp: "Bảng slide 17 ghi cụ thể:\n- Application (H_A): Message & Packet\n- Presentation (H_P): Packet\n- Session (H_S): Packet\n- Transport (H_T): Datagram, Segment & Packet\n- Network (H_N): Datagram & Packet\n- Data Link (H_D): Frame & Packet\n- Physical: Bit (không có Header)."
  },
  {
    q: "Tầng nào trong mô hình OSI chịu trách nhiệm 'chuyển đổi dữ liệu gửi đi trên mạng từ một loại biểu diễn này sang một loại khác' để phù hợp với thông tin làm việc của mạng?",
    opts: [
      "Tầng Ứng dụng (Application Layer)",
      "Tầng Trình bày (Presentation Layer)",
      "Tầng Phiên (Session Layer)",
      "Tầng Giao vận (Transport Layer)"
    ],
    a: 1, calc: false, tag: "Chức năng tầng OSI",
    exp: "Slide 18: Tầng trình bày (Presentation Layer) biểu diễn thông tin người sử dụng phù hợp với thông tin làm việc của mạng và ngược lại; chuyển đổi dữ liệu từ loại biểu diễn này sang loại khác. (Tầng Phiên lo thiết lập, duy trì, hủy bỏ và đồng bộ phiên)."
  },
  {
    q: "Chức năng nào sau đây thuộc Tầng Phiên (Session Layer) trong mô hình OSI mà KHÔNG phải của Tầng Trình bày hay Tầng Giao vận?",
    opts: [
      "Định tuyến gói tin giữa các mạng khác nhau",
      "Chuyển đổi mã hóa ký tự và nén biểu diễn dữ liệu",
      "Thiết lập, duy trì, hủy bỏ và đồng bộ các giao dịch (phiên làm việc) giữa các thực thể đầu cuối",
      "Chia khung thông tin (Frame) và xử lý frame xác nhận ACK"
    ],
    a: 2, calc: false, tag: "Chức năng tầng OSI",
    exp: "Slide 18: Tầng phiên (Session Layer) thiết lập các giao dịch (phiên làm việc) giữa các thực thể đầu cuối: thiết lập, duy trì, hủy bỏ và đồng bộ."
  },
  {
    q: "So sánh cặp chức năng theo slide 19 (Chương 2 - Bài 1): Tầng Giao vận (Transport) và Tầng Mạng (Network) trong OSI khác nhau ở điểm nào?",
    opts: [
      "Transport thực hiện định tuyến qua mạng, Network chia nhỏ gói và đánh số thứ tự",
      "Transport lo vận chuyển tin cậy giữa các host, chia nhỏ/đánh số thứ tự/điều khiển luồng/mạch ảo; Network lo định tuyến từ nguồn tới đích và điều khiển tắc nghẽn",
      "Cả hai tầng đều làm nhiệm vụ đóng khung Frame và biến đổi thành chuỗi bit",
      "Transport chỉ dùng trong cùng một mạng LAN, còn Network dùng để quản lý phiên làm việc"
    ],
    a: 1, calc: false, tag: "Transport vs Network",
    exp: "Slide 19:\n- Transport: chia gói lớn thành nhỏ & đánh số đảm bảo đúng thứ tự, vận chuyển giữa các host, vận chuyển tin cậy, thiết lập/duy trì mạch ảo, phát hiện lỗi, phục hồi và điều khiển luồng.\n- Network: định tuyến các gói tin từ nguồn tới đích (trong cùng mạng hoặc khác mạng) và điều khiển tắc nghẽn (Congestion Control)."
  },
  {
    q: "Tại tầng Liên kết dữ liệu (Data Link Layer) trong OSI (slide 20), đơn vị dữ liệu cơ bản được xử lý và hoạt động chuyển xuống tầng Vật lý là gì?",
    opts: [
      "Chia thành các Segment và chuyển xuống dưới dạng Datagram",
      "Chia thông tin thành các Frame, xử lý Acknowledgement Frame và tháo gỡ thành chuỗi bit không cấu trúc chuyển xuống tầng Vật lý",
      "Gắn địa chỉ IP logic và chọn đường đi tối ưu qua bảng định tuyến",
      "Thiết lập các hàm điện, cơ, quang để kích hoạt đường truyền"
    ],
    a: 1, calc: false, tag: "Tầng Data Link OSI",
    exp: "Slide 20: Tầng liên kết dữ liệu chia thông tin thành các Frame, truyền tuần tự và xử lý frame xác nhận (ACK Frame), tháo gỡ khung thành chuỗi bit không cấu trúc chuyển xuống tầng vật lý; bên thu tái tạo chuỗi bit thành các khung."
  },
  {
    q: "Trong bảng đối chiếu tương quan giữa mô hình TCP/IP (4 tầng) và OSI (7 tầng) ở slide 22 Bài 1, tầng 'Network Access Layer' của TCP/IP tương ứng với các tầng nào của OSI?",
    opts: [
      "Chỉ tầng Data Link",
      "Chỉ tầng Physical",
      "Cả hai tầng Data Link và Physical",
      "Ba tầng Network, Data Link và Physical"
    ],
    a: 2, calc: false, tag: "TCP/IP vs OSI",
    exp: "Slide 22 cho thấy:\n- Process/Application (TCP/IP) <-> Application + Presentation + Session (OSI).\n- Host-to-Host / Vận chuyển <-> Transport.\n- Internet / Mạng <-> Network.\n- Network Access / Truy nhập mạng <-> Data Link + Physical."
  },
  {
    q: "Theo sơ đồ kiến trúc TCP/IP và các giao thức ở slide 23 Bài 1, nhóm giao thức nào nằm ở tầng Network Access (tương ứng Data Link & Physical của OSI)?",
    opts: [
      "Telnet, FTP, SMTP, DNS, SNMP",
      "TCP và UDP",
      "RIP, ICMP, IP và ARP",
      "Ethernet (IEEE 802.3), Token Bus (IEEE 802.4), Token Ring (IEEE 802.5), FDDI (ANSI X3 T95)"
    ],
    a: 3, calc: false, tag: "Giao thức TCP/IP",
    exp: "Sơ đồ slide 23 đặt Ethernet (IEEE 802.3), Token Bus (IEEE 802.4), Token Ring (IEEE 802.5) và FDDI (ANSI X3 T95) ở tầng Network Access dưới cùng."
  },
  {
    q: "Theo sơ đồ đóng gói và chuyển tiếp gói tin qua Link-layer switch và Router ở slide 26 Bài 1, mỗi thiết bị trung gian xử lý tối đa đến tầng nào của chồng giao thức TCP/IP?",
    opts: [
      "Link-layer switch xử lý đến tầng Link; Router xử lý đến tầng Network",
      "Link-layer switch xử lý đến tầng Network; Router xử lý đến tầng Transport",
      "Cả Switch và Router đều chỉ xử lý ở tầng Physical",
      "Router phải bóc tách dữ liệu lên tận tầng Application để xem nội dung"
    ],
    a: 0, calc: false, tag: "Switch & Router trong TCP/IP",
    exp: "Hình vẽ slide 26 minh họa rất trực quan: Link-layer switch chỉ có 2 tầng (Physical và Link), còn Router có 3 tầng (Physical, Link và Network). Switch đọc H_L, Router đọc cả H_N."
  },
  {
    q: "Một gói IPv4 dài 3.800 byte gồm tiêu đề 20 byte và 3.780 byte dữ liệu. MTU là 1.500 byte và mỗi mảnh cũng có tiêu đề 20 byte. Nếu lấp đầy tối đa từng mảnh theo thứ tự và phần dữ liệu của mọi mảnh trừ mảnh cuối phải là bội số của 8 byte, cần bao nhiêu mảnh và mỗi mảnh mang bao nhiêu byte dữ liệu?",
    opts: [
      "3 mảnh: 1.480 B, 1.480 B, 820 B",
      "3 mảnh: 1.500 B, 1.500 B, 780 B",
      "2 mảnh: 1.500 B, 2.280 B",
      "4 mảnh: 1.000 B, 1.000 B, 1.000 B, 780 B"
    ],
    a: 0, calc: true, tag: "Phân mảnh MTU",
    exp: "Bẫy kinh điển khi tính phân mảnh MTU!\n- MTU = 1.500 byte là kích thước TỐI ĐA của cả gói (Header + Data).\n- Vì IP Header = 20 byte → dữ liệu tối đa mỗi mảnh = 1.500 - 20 = 1.480 byte (và 1.480 chia hết cho 8: 1.480 / 8 = 185).\n- Tổng dữ liệu cần gửi = 3.780 byte:\n  + Mảnh 1: 1.480 B dữ liệu (tổng gói 1.500 B).\n  + Mảnh 2: 1.480 B dữ liệu (tổng gói 1.500 B).\n  + Mảnh 3: 3.780 - 1.480 - 1.480 = 820 B dữ liệu (tổng gói 840 B).\n(Phương án B nhầm lấy 1.500 B dữ liệu sẽ khiến tổng gói thành 1.520 B > MTU!)."
  },
  {
    q: "Một ứng dụng tạo ra gói tin IP dài tổng cộng 4.020 byte (20 byte IP Header + 4.000 byte Payload). Mạng chặng kế tiếp có MTU = 1.020 byte. Cần phân thành bao nhiêu mảnh (mỗi mảnh chứa 20 byte Header)?",
    opts: [
      "3 mảnh",
      "4 mảnh",
      "5 mảnh",
      "6 mảnh"
    ],
    a: 1, calc: true, tag: "Phân mảnh MTU",
    exp: "- Kích thước dữ liệu tối đa mỗi mảnh = MTU - Header = 1.020 - 20 = 1.000 byte (1.000 chia hết cho 8 = 125).\n- Tổng payload = 4.000 byte → chia đều vừa khít thành 4.000 / 1.000 = 4 mảnh!\n(Cẩn thận không lấy 4.020 / 1.020 rồi làm tròn sai thành 5)."
  },
  {
    q: "Trong chồng giao thức TCP/IP (Bài 2, slide 4), phát biểu nào sau đây ĐÚNG về giao thức UDP?",
    opts: [
      "Có cơ chế xác nhận ACK và tự động phát lại gói mất",
      "Loại bỏ các gói tin trùng lặp và sắp xếp đúng thứ tự trước khi đưa lên ứng dụng",
      "Không có ACK, không loại bỏ gói trùng lặp, nhưng vẫn cung cấp cơ chế gán và quản lý số hiệu cổng (Port) để định danh ứng dụng",
      "Hoạt động hướng kết nối, dùng cho truyền tệp lớn yêu cầu độ tin cậy tuyệt đối"
    ],
    a: 2, calc: false, tag: "Giao thức UDP",
    exp: "Slide 4 Bài 2 nêu rõ: UDP là giao thức không kết nối, không có ACK, không đảm bảo đến đích/đúng thứ tự, không loại bỏ gói trùng lặp, NHƯNG có cung cấp cơ chế gán và quản lý các số hiệu cổng để định danh duy nhất cho các ứng dụng (phù hợp SNMP, VoIP)."
  },
  {
    q: "Điểm nào sau đây là đặc điểm ĐÚNG của giao thức điều khiển truyền TCP (slide 5–6 Bài 2)?",
    opts: [
      "Khi phát hiện một gói tin bị lỗi, TCP hủy bỏ toàn bộ dòng dữ liệu và bắt đầu kết nối lại từ đầu",
      "Bên nhận dùng số thứ tự để tái lập luồng byte đúng thứ tự. Bên gửi có thể truyền lại các đoạn TCP bị mất hoặc chưa được xác nhận.",
      "TCP không sử dụng số hiệu cổng nên không hỗ trợ đa kết nối",
      "Đơn vị dữ liệu sử dụng trong TCP được gọi là Frame"
    ],
    a: 1, calc: false, tag: "Giao thức TCP",
    exp: "TCP đánh số thứ tự byte trong luồng và dùng ACK để xác nhận dữ liệu. Bên nhận có thể đệm dữ liệu đến sai thứ tự. Bên gửi chịu trách nhiệm truyền lại khi cơ chế khôi phục mất gói hoặc bộ định thời yêu cầu. Đơn vị dữ liệu là đoạn TCP (segment), và các cổng giúp phân biệt các kết nối. Đối chiếu RFC 9293."
  },
  {
    q: "Theo slide 7–8 Bài 2, giá trị tổng kiểm tra checksum nằm trong IP Header có tác dụng kiểm tra lỗi cho phần nào?",
    opts: [
      "Toàn bộ cả IP Header lẫn phần dữ liệu (Payload) bên trong gói IP",
      "Chỉ kiểm tra lỗi thông tin điều khiển (IP Header)",
      "Kiểm tra lỗi và sửa lỗi cho phần dữ liệu tầng ứng dụng",
      "Thay thế hoàn toàn chức năng của giao thức ICMP"
    ],
    a: 1, calc: false, tag: "Giao thức IP & checksum",
    exp: "Bẫy rất tinh tế từ slide 7 & 8 Bài 2!\nSlide 7 ghi: 'Kiểm tra lỗi thông tin điều khiển, IP Header bằng giá trị tổng checksum'. Và slide 8 nhấn mạnh: 'Giao thức IP không có cơ chế kiểm soát lỗi và kiểm soát luồng dữ liệu' (chính vì vậy mới cần ICMP/TCP)."
  },
  {
    q: "Giao thức nào hỗ trợ IPv4 báo lỗi và trao đổi thông tin chẩn đoán, chẳng hạn thông báo không tới được đích (Destination Unreachable)?",
    opts: [
      "ARP",
      "RARP",
      "ICMP",
      "UDP"
    ],
    a: 2, calc: false, tag: "Giao thức ICMP",
    exp: "ICMP (Internet Control Message Protocol) mang các thông báo điều khiển và lỗi cho IPv4. Ví dụ, router có thể gửi Destination Unreachable, và ping dùng Echo Request/Echo Reply. UDP cung cấp dịch vụ vận chuyển, còn ARP/RARP liên quan đến phân giải địa chỉ."
  },
  {
    q: "Máy A muốn gửi một IP Datagram tới máy B nằm TRONG CÙNG MỘT mạng vật lý Ethernet nhưng mới chỉ biết địa chỉ IP của B. Giao thức nào được dùng để tìm địa chỉ vật lý (MAC) của B?",
    opts: [
      "RARP (Reverse Address Resolution Protocol)",
      "ARP (Address Resolution Protocol)",
      "ICMP (Internet Control Message Protocol)",
      "DHCP"
    ],
    a: 1, calc: false, tag: "ARP vs RARP",
    exp: "Slide 9 Bài 2:\n- ARP: biết IP -> tìm địa chỉ vật lý (MAC) của trạm đích trong cùng mạng vật lý Ethernet để tầng liên kết dữ liệu xây dựng Frame.\n- RARP: cho trước địa chỉ MAC -> tìm địa chỉ IP tương ứng."
  },
  {
    q: "Đổi địa chỉ IPv4 172.16.30.56 sang dạng thập lục phân (Hexadecimal) từng octet (ví dụ chuẩn từ slide 10 Bài 2):",
    opts: [
      "AC.10.1E.38",
      "AC.16.1E.38",
      "AB.10.1F.38",
      "AC.10.1D.36"
    ],
    a: 0, calc: true, tag: "Biểu diễn IPv4",
    exp: "Chuyển từng octet sang hệ 16:\n- 172 = 10*16 + 12 = AC\n- 16 = 1*16 + 0 = 10\n- 30 = 1*16 + 14 = 1E\n- 56 = 3*16 + 8 = 38\n→ AC 10 1E 38 (đúng như ví dụ tại slide 10 Bài 2!). Bẫy 16 ở đáp án B là giữ nguyên số thập phân 16 thay vì đổi sang 0x10."
  },
  {
    q: "Một địa chỉ IPv4 có dạng nhị phân 11000000 10101000 00010100 11111111. Dạng thập phân có dấu chấm và lớp mạng của địa chỉ này là:",
    opts: [
      "192.168.20.255 — Lớp B",
      "192.168.20.255 — Lớp C",
      "192.168.14.255 — Lớp C",
      "224.168.20.255 — Lớp D"
    ],
    a: 1, calc: true, tag: "Nhị phân IPv4 & Lớp",
    exp: "- 11000000 = 128 + 64 = 192 (3 bit đầu là 110 → Lớp C!)\n- 10101000 = 128 + 32 + 8 = 168\n- 00010100 = 16 + 4 = 20\n- 11111111 = 255\n→ 192.168.20.255 thuộc Lớp C (và đây chính là địa chỉ quảng bá trực tiếp của mạng 192.168.20.0)."
  },
  {
    q: "Địa chỉ IPv4 có dạng thập lục phân 80.FF.01.0A tương ứng với địa chỉ thập phân và thuộc lớp địa chỉ nào?",
    opts: [
      "128.255.1.10 — Lớp A",
      "128.255.1.10 — Lớp B",
      "192.255.1.10 — Lớp C",
      "128.254.1.10 — Lớp B"
    ],
    a: 1, calc: true, tag: "Hex IPv4 & Lớp",
    exp: "- 0x80 = 8*16 = 128 (nhị phân 10000000 -> bắt đầu bằng 10 -> Lớp B, dải 128–191).\n- 0xFF = 255.\n- 0x01 = 1.\n- 0x0A = 10.\n→ 128.255.1.10 thuộc Lớp B. (Bẫy A nhầm 128 vẫn thuộc Lớp A; Lớp A chỉ từ 0–127, thực tế gán được 1–126)."
  },
  {
    q: "Theo quy tắc nhận diện 5 lớp địa chỉ IPv4 (slide 11 & 13 Bài 2), dải bit đầu tiên (High Order Bits) định danh cho các lớp A, B, C, D, E lần lượt là:",
    opts: [
      "0, 10, 110, 1110, 1111",
      "0, 01, 100, 1100, 1111",
      "1, 10, 110, 1110, 1111",
      "0, 10, 111, 1110, 1111"
    ],
    a: 0, calc: false, tag: "Phân lớp IPv4",
    exp: "Slide 11 Bài 2: 0 – Lớp A, 10 – Lớp B, 110 – Lớp C, 1110 – Lớp D (multicast), 1111 – Lớp E (nghiên cứu)."
  },
  {
    q: "Theo công thức tại slide 15 Bài 2: Số mạng của một lớp là 2^(N1 - N0), với Lớp A (N0 = 1 bit, N1 = 8 bit) có tổng số mạng được phép sử dụng cho các mạng thực tế (loại trừ 2 địa chỉ mạng đặc biệt) là bao nhiêu?",
    opts: [
      "128 mạng",
      "127 mạng",
      "126 mạng",
      "254 mạng"
    ],
    a: 2, calc: true, tag: "Miền địa chỉ Lớp A",
    exp: "- Lớp A có N0 = 1 (bit 0), N1 = 8 → 2^(8 - 1) = 2^7 = 128 giá trị octet đầu (0 đến 127).\n- Slide 15 nêu rõ: 'Với lớp A, 2 địa chỉ mạng đặc biệt 0 và 127 (01111111) không được sử dụng'.\n- Vậy số mạng sử dụng được = 128 - 2 = 126 mạng (từ 1.0.0.0 đến 126.0.0.0)."
  },
  {
    q: "Áp dụng công thức ở slide 15 Bài 2 cho Lớp B (N0 = 2, N1 = 16, N2 = 16), số mạng tối đa và số host khả dụng trên mỗi mạng Lớp B lần lượt là:",
    opts: [
      "16.384 mạng và 65.534 host",
      "16.382 mạng và 65.536 host",
      "65.536 mạng và 16.382 host",
      "32.768 mạng và 65.534 host"
    ],
    a: 0, calc: true, tag: "Miền địa chỉ Lớp B",
    exp: "- Số mạng Lớp B = 2^(N1 - N0) = 2^(16 - 2) = 2^14 = 16.384 mạng.\n- Số host mỗi mạng = 2^(N2) - 2 = 2^16 - 2 = 65.536 - 2 = 65.534 host (trừ 1 địa chỉ mạng và 1 địa chỉ broadcast)."
  },
  {
    q: "Xét một mạng Lớp C chuẩn (không chia mạng con). Áp dụng công thức slide 15 Bài 2 (N0 = 3, N1 = 24, N2 = 8), số mạng Lớp C và số host tối đa trong mỗi mạng là:",
    opts: [
      "2.097.152 mạng và 256 host",
      "2.097.152 mạng và 254 host",
      "16.777.216 mạng và 254 host",
      "2.097.150 mạng và 254 host"
    ],
    a: 1, calc: true, tag: "Miền địa chỉ Lớp C",
    exp: "- Lớp C có 3 bit đầu cố định 110 (N0 = 3), phần mạng N1 = 24 bit → Số mạng = 2^(24 - 3) = 2^21 = 2.097.152 mạng.\n- Phần host N2 = 8 bit → Số host/mạng = 2^8 - 2 = 256 - 2 = 254 host."
  },
  {
    q: "Địa chỉ nào sau đây thuộc dải địa chỉ IP riêng (RFC 1918 internal address range) KHÔNG được dùng định tuyến trên Internet (slide 17 Bài 2)?",
    opts: [
      "172.32.10.5",
      "192.169.1.100",
      "172.31.254.1",
      "11.0.0.1"
    ],
    a: 2, calc: false, tag: "RFC 1918 (Bẫy dải IP)",
    exp: "Slide 17 liệt kê bảng RFC 1918:\n- Class A: 10.0.0.0 to 10.255.255.255\n- Class B: 172.16.0.0 to 172.31.255.255\n- Class C: 192.168.0.0 to 192.168.255.255\nCẩn thận bẫy: 172.32.x.x nằm ngoài 172.16–172.31; 192.169.x.x nằm ngoài 192.168; 11.x.x.x nằm ngoài 10.x.x.x!"
  },
  {
    q: "Có thể gán trực tiếp địa chỉ 192.168.20.255 (với subnet mask mặc định 255.255.255.0) cho card mạng của một máy chủ trong LAN được không? Vì sao?",
    opts: [
      "Được, vì giá trị octet cuối vẫn nhỏ hơn 256",
      "Không được, vì toàn bộ các bit Host_ID đều bằng 1 nên đây là địa chỉ quảng bá trực tiếp (Direct Broadcast) của mạng 192.168.20.0",
      "Không được, vì đây là địa chỉ quảng bá nội bộ (Limited Broadcast)",
      "Được, nếu đặt cấu hình gateway trỏ về 192.168.20.1"
    ],
    a: 1, calc: false, tag: "Broadcast vs Host",
    exp: "Slide 12–14 Bài 2: Khi các bit Host_ID đồng thời bằng 1, đó là địa chỉ quảng bá trực tiếp (192.168.20.255 đại diện cho tất cả host trong mạng 192.168.20.0), không được cấp phát cho host hay interface. Quảng bá nội bộ là 255.255.255.255."
  },
  {
    q: "Cho địa chỉ IP 172.16.0.0 với Subnet Mask 255.255.0.0 (Lớp B mặc định). Địa chỉ 172.16.255.255 và 172.16.0.255 lần lượt đóng vai trò gì?",
    opts: [
      "Cả hai đều là địa chỉ broadcast không dùng cho host",
      "172.16.255.255 là địa chỉ Broadcast của mạng; còn 172.16.0.255 là một địa chỉ Host hợp lệ",
      "172.16.0.255 là Broadcast của mạng; 172.16.255.255 là Host hợp lệ",
      "172.16.255.255 là địa chỉ mạng; 172.16.0.255 là địa chỉ loopback"
    ],
    a: 1, calc: true, tag: "Bẫy Broadcast Lớp B",
    exp: "Bẫy kinh điển với địa chỉ Lớp B/A hoặc subnet lớn!\n- Với /16 (255.255.0.0), phần Host_ID dài tới 16 bit (2 octet cuối).\n- 172.16.255.255 có 16 bit Host_ID = 11111111 11111111 (toàn 1) → là Broadcast.\n- 172.16.0.255 có 16 bit Host_ID = 00000000 11111111 (không phải toàn 0 cũng không phải toàn 1!) → HOÀN TOÀN LÀ ĐỊA CHỈ HOST HỢP LỆ!"
  },
  {
    q: "Xét mạng 10.0.0.0/8 (Lớp A mặc định). Địa chỉ nào sau đây là địa chỉ HOST HỢP LỆ nằm trong mạng này?",
    opts: [
      "10.0.0.0",
      "10.255.255.255",
      "10.255.255.0",
      "Cả 10.255.255.255 và 10.255.255.0 đều không hợp lệ"
    ],
    a: 2, calc: true, tag: "Bẫy Host Lớp A",
    exp: "Cẩn thận bẫy đuôi .0!\n- Với /8, phần Host_ID gồm 24 bit (3 octet cuối).\n- 10.0.0.0 có 24 bit host toàn 0 → Địa chỉ mạng (không gán cho host).\n- 10.255.255.255 có 24 bit host toàn 1 → Địa chỉ broadcast.\n- 10.255.255.0 có 24 bit host là 11111111 11111111 00000000 (khác toàn 0 và toàn 1) → ĐỊA CHỈ HOST HỢP LỆ!"
  },
  {
    q: "Với địa chỉ IP 192.168.45.200/26, hãy xác định Lớp mạng gốc (theo phân lớp), Địa chỉ mạng con (Network ID) và Địa chỉ Broadcast của mạng con này:",
    opts: [
      "Lớp C; Mạng: 192.168.45.128; Broadcast: 192.168.45.191",
      "Lớp C; Mạng: 192.168.45.192; Broadcast: 192.168.45.255",
      "Lớp C; Mạng: 192.168.45.192; Broadcast: 192.168.45.223",
      "Lớp B; Mạng: 192.168.45.192; Broadcast: 192.168.45.255"
    ],
    a: 1, calc: true, tag: "Tính Subnet /26",
    exp: "- Octet đầu 192 (110...) → Lớp C.\n- Prefix /26 → Subnet Mask là 255.255.255.192 (mượn 2 bit ở octet thứ 4, còn 6 bit host).\n- Bước nhảy (block size) = 256 - 192 = 64 (hay 2^6 = 64).\n- Các mạng con: .0, .64, .128, .192.\n- Vì 200 nằm trong [192, 255] → Địa chỉ mạng con là 192.168.45.192/26, Broadcast là 192.168.45.255."
  },
  {
    q: "Chia mạng 205.131.175.0/24 thành ít nhất 7 mạng con bằng nhau theo ví dụ ở slide 21–22 Bài 2. Nếu mượn ít bit nhất để mỗi mạng con còn nhiều địa chỉ host nhất, mặt nạ và số host khả dụng là bao nhiêu?",
    opts: [
      "255.255.255.224 (/27) — 30 host/mạng con",
      "255.255.255.224 (/27) — 32 host/mạng con",
      "255.255.255.240 (/28) — 14 host/mạng con",
      "255.255.255.192 (/26) — 62 host/mạng con"
    ],
    a: 0, calc: true, tag: "Subnetting (Ví dụ slide 21)",
    exp: "Theo ví dụ slide 21–22 Bài 2:\n- Số bit mượn = ceil(log2(7)) = 3 bit.\n- Số bit Net_ID mới = 24 + 3 = 27 → Subnet Mask: 255.255.255.224 (octet cuối 11100000 = 224).\n- Số bit host còn lại = 32 - 27 = 5 bit → Số host khả dụng mỗi subnet = 2^5 - 2 = 30 host (bẫy 32 là quên trừ 2 địa chỉ mạng và broadcast!)."
  },
  {
    q: "Từ kết quả chia mạng con của mạng 205.131.175.0/24 thành /27 (8 mạng con từ #0 đến #7 ở slide 22 Bài 2), mạng con thứ 5 (chỉ số #4, giá trị 3 bit mượn = 100) có dải địa chỉ host hợp lệ từ đâu đến đâu?",
    opts: [
      "205.131.175.128 đến 205.131.175.159",
      "205.131.175.129 đến 205.131.175.158",
      "205.131.175.161 đến 205.131.175.190",
      "205.131.175.129 đến 205.131.175.159"
    ],
    a: 1, calc: true, tag: "Dải Host Subnetting",
    exp: "- Giá trị 3 bit mượn = 100 → octet thứ 4 bắt đầu tại 10000000 = 128 (205.131.175.128/27, đúng dòng #4 trên slide 22).\n- Mạng kế tiếp #5 (101) là .160, nên Broadcast của #4 là .159.\n- Do đó dải host hợp lệ của #4 là .129 đến .158 (bẫy A gồm cả mạng/broadcast; C là của #5; D lẫn broadcast)."
  },
  {
    q: "Cho địa chỉ mạng Lớp B 172.20.0.0/16. Nếu cần chia mạng này thành ít nhất 20 mạng con có kích thước bằng nhau, ta phải mượn bao nhiêu bit, Subnet Mask mới là gì và mỗi mạng con chứa tối đa bao nhiêu host?",
    opts: [
      "Mượn 4 bit; 255.255.240.0 (/20); 4.094 host",
      "Mượn 5 bit; 255.255.248.0 (/21); 2.046 host",
      "Mượn 5 bit; 255.255.248.0 (/21); 2.048 host",
      "Mượn 5 bit; 255.255.255.248 (/29); 6 host"
    ],
    a: 1, calc: true, tag: "Subnetting Lớp B",
    exp: "- Cần ≥ 20 mạng con: 2^4 = 16 < 20 (thiếu!), 2^5 = 32 ≥ 20 → phải mượn 5 bit.\n- Prefix mới = 16 + 5 = 21 → Subnet Mask: octet 3 có 5 bit 1 đầu (11111000 = 248), octet 4 bằng 0 → 255.255.248.0.\n- Số bit host còn lại = 32 - 21 = 11 bit → Số host/mạng con = 2^11 - 2 = 2.048 - 2 = 2.046 host.\n(Bẫy D đặt nhầm 248 vào octet thứ 4!)."
  },
  {
    q: "Hai máy tính A và B được gán IP và cùng Subnet Mask 255.255.255.240 (/28): Máy A là 192.168.1.46, Máy B là 192.168.1.49. Hai máy này có nằm trong CÙNG một mạng con (subnet) không?",
    opts: [
      "Có, vì cả hai cùng nằm trong mạng 192.168.1.0/24",
      "Có, vì 46 và 49 chỉ cách nhau 3 địa chỉ",
      "Không, vì 192.168.1.46 thuộc subnet .32/28 (từ .32 đến .47) còn 192.168.1.49 thuộc subnet .48/28 (từ .48 đến .63)",
      "Không xác định được nếu không biết địa chỉ MAC"
    ],
    a: 2, calc: true, tag: "Kiểm tra cùng Subnet",
    exp: "Bẫy cực phổ biến! 46 và 49 rất gần nhau nhưng lại nằm hai bên ranh giới subnet!\n- Mask 255.255.255.240 (/28) có bước nhảy = 256 - 240 = 16.\n- Các subnet: .0 (0–15), .16 (16–31), .32 (32–47), .48 (48–63).\n- Máy A (.46) thuộc mạng .32/28 (thực chất .46 là host cuối cùng trước broadcast .47).\n- Máy B (.49) thuộc mạng .48/28.\n→ Hai máy ở HAI SUBNET KHÁC NHAU, muốn thông nhau phải qua Router!"
  },
  {
    q: "Cho địa chỉ mạng 192.168.10.0/24 cần chia theo kỹ thuật VLSM cho các phòng ban: Phòng A cần 64 host, Phòng B cần 30 host, Phòng C cần 12 host. Theo nguyên tắc VLSM, Phòng A phải dùng prefix (mặt nạ) nào?",
    opts: [
      "/26 (255.255.255.192)",
      "/25 (255.255.255.128)",
      "/27 (255.255.255.224)",
      "/24 (255.255.255.0)"
    ],
    a: 1, calc: true, tag: "Bẫy VLSM 64 host",
    exp: "Bẫy kinh điển giữa 60 host và 64 host!\n- Trong ví dụ slide 24: 60 host chỉ cần 6 bit host vì 2^6 - 2 = 62 ≥ 60 → dùng /26.\n- Nhưng ở đây Phòng A cần ĐÚNG 64 host! Nếu dùng 6 bit (/26) thì 2^6 - 2 = 62 < 64 (THIẾU 2 HOST do phải trừ 1 địa chỉ mạng + 1 broadcast!).\n- Do đó bắt buộc phải dùng 7 bit host (2^7 - 2 = 126 ≥ 64) → prefix = 32 - 7 = /25!"
  },
  {
    q: "Theo ví dụ VLSM tại slide 24–25 Bài 2: Cho mạng 200.38.4.0/24 chia cho Net1 (60 host), Net2 (30 host), Net3 (10 host). Sau khi gán Net1 = 200.38.4.0/26, Net2 = 200.38.4.64/27, Net3 = 200.38.4.96/28, các khối địa chỉ dư thừa còn lại để dự phòng là:",
    opts: [
      "200.38.4.112/28, 200.38.4.128/26, 200.38.4.192/26",
      "200.38.4.128/26 và 200.38.4.192/26 (không còn dải nào khác)",
      "200.38.4.112/27 và 200.38.4.128/25",
      "200.38.4.106/28, 200.38.4.128/26, 200.38.4.192/26"
    ],
    a: 0, calc: true, tag: "VLSM (Ví dụ slide 25)",
    exp: "Theo đúng bảng tổng hợp tại slide 25 Bài 2:\n- Net1 = 200.38.4.0/26 (0–63)\n- Net2 = 200.38.4.64/27 (64–95)\n- Net3 = 200.38.4.96/28 (96–111)\n- Các địa chỉ còn dư dự phòng:\n  + #111: 200.38.4.112/28 (112–127)\n  + #2: 200.38.4.128/26 (128–191)\n  + #3: 200.38.4.192/26 (192–255)."
  },
  {
    q: "Trong bài tập VLSM áp dụng quy tắc dành riêng cả địa chỉ mạng lẫn địa chỉ quảng bá, một liên kết điểm–điểm cần đúng hai địa chỉ host. Mặt nạ nào dùng ít địa chỉ nhất theo quy tắc này?",
    opts: [
      "/29 (255.255.255.248)",
      "/30 (255.255.255.252)",
      "/28 (255.255.255.240)",
      "/31 (255.255.255.254)"
    ],
    a: 1, calc: true, tag: "VLSM cho liên kết WAN",
    exp: "Theo quy tắc của đề, số địa chỉ host bằng 2^h − 2. Với /30, h = 2 nên có 4 địa chỉ, trong đó 2 địa chỉ gán được cho hai đầu. Với /29 có 6 địa chỉ host, còn /31 cho 0 theo công thức này. Trong triển khai thực tế, RFC 3021 cho phép cả hai địa chỉ của /31 được dùng làm địa chỉ đầu mút trên liên kết điểm–điểm tương thích."
  },
  {
    q: "Áp dụng đúng quy trình VLSM 5 bước (slide 23 Bài 2) cho mạng 192.168.50.0/24 với các yêu cầu: NetA cần 100 host, NetB cần 50 host, NetC cần 20 host, NetD cần 2 host. Thứ tự xét và cặp địa chỉ gán đúng là:",
    opts: [
      "NetA: .0/25; NetB: .128/26; NetC: .192/27; NetD: .224/30",
      "NetA: .0/26; NetB: .64/26; NetC: .128/27; NetD: .160/30",
      "NetA: .0/25; NetB: .128/25; NetC: .192/27; NetD: .224/29",
      "NetD: .0/30; NetC: .4/27; NetB: .64/26; NetA: .128/25"
    ],
    a: 0, calc: true, tag: "Chia VLSM đầy đủ",
    exp: "Theo B1–B5 slide 23, luôn xếp giảm dần theo số host:\n1. NetA (100 host): cần 7 bit (2^7 - 2 = 126 ≥ 100) → /25: 192.168.50.0/25 (0–127).\n2. NetB (50 host): cần 6 bit (2^6 - 2 = 62 ≥ 50) → /26: 192.168.50.128/26 (128–191).\n3. NetC (20 host): cần 5 bit (2^5 - 2 = 30 ≥ 20) → /27: 192.168.50.192/27 (192–223).\n4. NetD (2 host): cần 2 bit (2^2 - 2 = 2) → /30: 192.168.50.224/30 (224–227).\n(Bẫy D chia từ nhỏ đến lớn sẽ làm phân mảnh sai ranh giới bit của .4/27!)."
  },
  {
    q: "Tại sao trong VLSM (slide 23 Bài 2), Bước 1 luôn yêu cầu xác định mạng con Net_max có số host LỚN NHẤT để chia trước?",
    opts: [
      "Để các mạng con có địa chỉ broadcast bằng nhau",
      "Để đảm bảo các khối địa chỉ cấp phát luôn căn chỉnh (align) đúng theo lũy thừa của 2, tránh chồng lấn hoặc không lấy đủ khối liên tiếp cho mạng lớn",
      "Vì giao thức ARP chỉ nhận diện được subnet có prefix nhỏ trước",
      "Vì các mạng nhỏ hơn 10 host không dùng được kỹ thuật Subnetting"
    ],
    a: 1, calc: false, tag: "Nguyên lý VLSM",
    exp: "Mọi subnet có kích thước 2^h phải bắt đầu tại địa chỉ chia hết cho 2^h. Nếu cấp phát khối nhỏ trước (ví dụ /30 ở .0) rồi mới cấp /25 thì khối .0–.127 bị kẹt mất 4 IP đầu, buộc /25 phải nhảy sang .128, gây lãng phí và dễ sai ranh giới."
  },
  {
    q: "Cho địa chỉ IP 172.16.19.45 với mặt nạ 255.255.248.0. Địa chỉ mạng và địa chỉ broadcast của subnet chứa IP này là:",
    opts: [
      "Mạng: 172.16.16.0; Broadcast: 172.16.23.255",
      "Mạng: 172.16.16.0; Broadcast: 172.16.19.255",
      "Mạng: 172.16.18.0; Broadcast: 172.16.23.255",
      "Mạng: 172.16.0.0; Broadcast: 172.16.255.255"
    ],
    a: 0, calc: true, tag: "Subnetting octet thứ 3",
    exp: "- Mask 255.255.248.0 → /21 (thay đổi ở octet thứ 3).\n- Bước nhảy ở octet thứ 3 = 256 - 248 = 8.\n- Các mạng con theo octet thứ 3: 0, 8, 16, 24, ...\n- Số 19 nằm giữa 16 và 24 → Mạng là 172.16.16.0/21.\n- Broadcast là ngay trước mạng 172.16.24.0, tức 172.16.23.255!"
  },
  {
    q: "Trong mô hình OSI, tầng nào giao khung cho tầng vật lý ở bên phát và nhận chuỗi bit từ tầng vật lý để tái tạo khung ở bên thu?",
    opts: [
      "Chỉ tầng Vật lý thực hiện cả hai công việc này",
      "Tầng Liên kết dữ liệu (Data Link Layer)",
      "Tầng Mạng (Network Layer)",
      "Tầng Trình bày (Presentation Layer)"
    ],
    a: 1, calc: false, tag: "Tầng Data Link OSI",
    exp: "Tầng liên kết dữ liệu tạo và nhận khung. Tầng vật lý truyền và nhận chuỗi bit qua môi trường vật lý. Đây là hai tầng kề nhau trong mô hình OSI, được mô tả ở slide 20 Bài 1."
  },
  {
    q: "Một gói dữ liệu ở tầng Transport có kích thước tổng (Segment) là 1.480 byte. Khi đi qua tầng Internet (thêm 20 byte IP Header) và xuống tầng Network Access (thêm 18 byte khung Ethernet), nếu không phân mảnh thì kích thước Frame là bao nhiêu, và trường hợp mạng có MTU = 1.500 byte thì có bị phân mảnh không?",
    opts: [
      "Frame = 1.518 byte; CÓ bị phân mảnh IP vì 1.518 > 1.500",
      "Frame = 1.518 byte; KHÔNG bị phân mảnh IP vì gói IP (Datagram) chỉ là 1.500 byte ≤ MTU",
      "Frame = 1.500 byte; KHÔNG bị phân mảnh",
      "Frame = 1.480 byte; KHÔNG bị phân mảnh"
    ],
    a: 1, calc: true, tag: "MTU & Frame vs Datagram",
    exp: "Bẫy cực kỳ hay!\n- MTU = 1.500 byte là kích thước payload tối đa của khung tầng Liên kết dữ liệu, tức là giới hạn dành cho GÓI IP (IP Datagram), không tính 18 byte Header/Trailer của Ethernet!\n- Kích thước IP Datagram = 1.480 + 20 = 1.500 byte ≤ MTU (1.500 byte) → KHÔNG bị phân mảnh IP.\n- Toàn bộ khung Ethernet trên dây dài 1.500 + 18 = 1.518 byte (chính là kích thước frame chuẩn Ethernet ở Chương 3!)."
  },
  {
    q: "Trong danh sách 'Một số kiến trúc & giao thức khác' ở cuối Chương 2 - Bài 2 (slide 26), đâu KHÔNG phải là kiến trúc/giao thức được liệt kê?",
    opts: [
      "Kiến trúc SNA",
      "Kiến trúc Apple Talk",
      "Kiến trúc DNA",
      "Kiến trúc VLAN 802.1Q"
    ],
    a: 3, calc: false, tag: "Kiến trúc mở rộng",
    exp: "Slide 26 Bài 2 liệt kê 4 mục: Kiến trúc SNA, Kiến trúc Apple Talk, Kiến trúc DNA, và Giao thức IPX/SPX. (VLAN thuộc Chương 3)."
  },
  {
    q: "Tại tầng Vật lý (Physical Layer) trong mô hình OSI (slide 20 Bài 1), vai trò cốt lõi của tầng này là gì?",
    opts: [
      "Đánh số thứ tự các gói tin và kiểm soát lỗi theo khung (Frame)",
      "Xác định các chức năng, thủ tục về điện, cơ, quang để kích hoạt, duy trì và giải phóng các kết nối vật lý giữa các hệ thống mạng",
      "Ánh xạ địa chỉ IP sang địa chỉ MAC bằng bảng ARP",
      "Điều khiển tắc nghẽn giữa các bộ định tuyến liên mạng"
    ],
    a: 1, calc: false, tag: "Tầng Vật lý OSI",
    exp: "Slide 20 Bài 1: Tầng Vật lý là tầng thấp nhất trong 7 lớp OSI, xác định các chức năng, thủ tục về điện, cơ, quang để kích hoạt, duy trì và giải phóng các kết nối vật lý giữa các hệ thống mạng."
  },
  {
    q: "Theo định nghĩa ở slide 19 Bài 1, chức năng 'Điều khiển tắc nghẽn (Congestion Control)' thuộc về tầng nào trong mô hình OSI?",
    opts: [
      "Tầng Liên kết dữ liệu (Data Link)",
      "Tầng Giao vận (Transport)",
      "Tầng Mạng (Network)",
      "Tầng Phiên (Session)"
    ],
    a: 2, calc: false, tag: "Bẫy Transport vs Network",
    exp: "Bẫy rất hay nhầm giữa Flow Control (Điều khiển luồng) và Congestion Control (Điều khiển tắc nghẽn)!\nTheo slide 19 Bài 1:\n- Tầng Giao vận (Transport): phát hiện lỗi, phục hồi thông tin và điều khiển luồng.\n- Tầng Mạng (Network): định tuyến và Điều khiển tắc nghẽn (Congestion Control)."
  },
  {
    q: "Trong mô hình TCP/IP (slide 24 Bài 1), tầng nào được mô tả là 'Kiểm soát các giao thức lớp cao, các chủ đề về trình bày, biểu diễn thông tin, mã hóa và điều khiển hội thoại'?",
    opts: [
      "Tầng Ứng dụng (Process/Application Layer)",
      "Tầng Giao vận (Transport Layer)",
      "Tầng Liên mạng (Internet Layer)",
      "Tầng Truy nhập mạng (Network Access Layer)"
    ],
    a: 0, calc: false, tag: "Tầng Ứng dụng TCP/IP",
    exp: "Slide 24 Bài 1: Vì TCP/IP gộp 3 tầng trên của OSI (Application, Presentation, Session) thành một tầng, nên Tầng Ứng dụng trong TCP/IP đảm nhận luôn cả trình bày, biểu diễn thông tin, mã hóa và điều khiển hội thoại."
  },
  {
    q: "Theo slide 25 Bài 1, tầng nào trong mô hình TCP/IP cung cấp cơ chế ánh xạ giữa địa chỉ vật lý (MAC) và địa chỉ logic (IP) thông qua ARP và RARP?",
    opts: [
      "Tầng Ứng dụng (Application Layer)",
      "Tầng Giao vận (Transport Layer)",
      "Tầng Liên mạng (Internet Layer)",
      "Tầng Truy nhập mạng (Network Access Layer)"
    ],
    a: 2, calc: false, tag: "Tầng Internet TCP/IP",
    exp: "Slide 25 Bài 1 ghi trực tiếp trong mục Tầng liên mạng (Internet Layer): 'Hỗ trợ các ánh xạ giữa địa chỉ vật lý (MAC) với địa chỉ logic (IP): Giao thức phân giải địa chỉ ARP và Phân giải địa chỉ đảo RARP'."
  },
  {
    q: "Một gói IP gốc ở nguồn dài 2.020 byte (20 B Header + 2.000 B Payload) đi lần lượt qua 3 chặng nối tiếp có MTU lần lượt là 1.500 byte, 1.000 byte và 520 byte. Biết các router thực hiện phân mảnh tuần tự tại từng chặng (mỗi mảnh chứa 20 B Header, payload các mảnh không phải mảnh cuối phải chia hết cho 8 byte). Khi tới đích cuối cùng, có tổng cộng bao nhiêu mảnh?",
    opts: [
      "4 mảnh",
      "5 mảnh",
      "6 mảnh",
      "3 mảnh"
    ],
    a: 2, calc: true, tag: "Phân mảnh qua nhiều chặng MTU",
    exp: "Bẫy phân mảnh tuần tự qua nhiều router (5 mảnh là bẫy chỉ chia thẳng 2.000/496 mà quên việc router chặng 2 đã tách trước!):\n1. Chặng 1 (MTU = 1.500 B, max payload = 1.480 B) → tách 2.000 B thành 2 mảnh: 1.480 B và 520 B.\n2. Chặng 2 (MTU = 1.000 B, max payload = 980 B -> bội của 8 là 976 B) → mảnh 1.480 B tách thành 976 B và 504 B; mảnh 520 B giữ nguyên (tổng 540 B ≤ 1.000).\n3. Chặng 3 (MTU = 520 B, max payload = 500 B -> bội của 8 là 496 B):\n   - Mảnh 976 B -> 496 B và 480 B (2 mảnh).\n   - Mảnh 504 B -> 496 B và 8 B (2 mảnh).\n   - Mảnh 520 B -> 496 B và 24 B (2 mảnh).\n→ Tổng cộng tới đích là 6 mảnh!"
  },
  {
    q: "Xét lại tình huống một gói IP gốc có 1.400 byte dữ liệu (tổng gói 1.420 byte gồm 20 B Header) đi qua một chặng duy nhất có MTU = 600 byte. Biết phần dữ liệu các mảnh không phải mảnh cuối phải là bội số của 8 byte. Các mảnh tạo thành có kích thước dữ liệu lần lượt là:",
    opts: [
      "580 B, 580 B, 240 B",
      "576 B, 576 B, 248 B",
      "600 B, 600 B, 200 B",
      "560 B, 560 B, 280 B"
    ],
    a: 1, calc: true, tag: "Bẫy bội số 8 trong phân mảnh MTU",
    exp: "Bẫy cực kỳ quan trọng trong phân mảnh IP!\n- MTU = 600 byte, IP Header = 20 byte → dữ liệu tối đa mỗi mảnh là 600 - 20 = 580 byte.\n- Tuy nhiên, trường Fragment Offset tính theo đơn vị 8 byte nên phần dữ liệu của các mảnh đầu PHẢI chia hết cho 8!\n- 580 chia 8 = 72 dư 4 → bội số lớn nhất của 8 ≤ 580 là 72 * 8 = 576 byte!\n- Vậy 3 mảnh mang dữ liệu: 576 B, 576 B, và phần còn lại 1.400 - 576 - 576 = 248 B."
  },
  {
    q: "Một thực thể tầng N nhận đơn vị dữ liệu N-SDU dài 1.000 byte từ tầng N+1 qua điểm truy cập dịch vụ SAP, gắn thêm N-PCI dài 24 byte để tạo thành N-PDU rồi truyền xuống tầng N-1. Kích thước của (N-1)-SDU mà tầng N-1 nhận được là bao nhiêu?",
    opts: [
      "1.000 byte",
      "976 byte",
      "1.024 byte",
      "1.048 byte"
    ],
    a: 2, calc: true, tag: "Quan hệ PCI, SDU, PDU",
    exp: "Theo sơ đồ slide 10 & 12 Bài 1:\n- N-PDU = N-PCI + N-SDU = 24 + 1.000 = 1.024 byte.\n- Khi chuyển qua giao diện N/(N-1) xuống tầng dưới, toàn bộ N-PDU trở thành phần dữ liệu dịch vụ của tầng dưới, tức (N-1)-SDU = N-PDU = 1.024 byte!"
  },
  {
    q: "Một mạng sử dụng giao thức hướng kết nối tại tầng N. Trong giai đoạn truyền dữ liệu (sau khi đã thiết lập kết nối logic và thỏa thuận tham số), cơ chế nào dưới đây KHÔNG có trong mô tả ở slide 16 Bài 1?",
    opts: [
      "Kiểm soát lỗi",
      "Kiểm soát luồng dữ liệu",
      "Phân mảnh và hợp nhất dữ liệu",
      "Đóng ngắt nguồn điện của máy đối tác từ xa"
    ],
    a: 3, calc: false, tag: "Giao thức hướng kết nối",
    exp: "Slide 16 Bài 1: Giao thức hướng kết nối truyền dữ liệu với các cơ chế kiểm soát lỗi, kiểm soát luồng dữ liệu, phân mảnh/hợp nhất dữ liệu; sau khi trao đổi xong thì hủy bỏ kết nối."
  },
  {
    q: "Tại sao hai máy tính ở hai mạng LAN khác nhau (ngăn cách bởi một Router) không thể dùng giao thức ARP trực tiếp để lấy địa chỉ MAC của máy đích ở LAN bên kia?",
    opts: [
      "Vì ARP hoạt động ở tầng Ứng dụng nên Router chặn lại",
      "Vì ARP dùng để tìm địa chỉ vật lý của hệ thống đích trong CÙNG một mạng vật lý Ethernet (gói ARP không đi qua Router sang mạng khác)",
      "Vì Router chỉ hiểu địa chỉ IPv6, không hiểu địa chỉ MAC",
      "Vì máy ở LAN khác không có card mạng NIC"
    ],
    a: 1, calc: false, tag: "Phạm vi hoạt động ARP",
    exp: "Slide 9 Bài 2 nêu rõ: ARP dùng khi cần gửi một IP Datagram cho một hệ thống khác 'trên cùng một mạng vật lý Ethernet' (nếu gửi ra ngoài mạng, host sẽ dùng ARP để tìm MAC của Default Gateway/Router)."
  },
  {
    q: "Trong bộ giao thức TCP/IP (slide 4–6 Bài 2), ứng dụng nào sau đây phù hợp sử dụng UDP thay vì TCP?",
    opts: [
      "Truyền tải tệp lớn qua FTP cần đảm bảo không mất byte nào",
      "Quản trị mạng SNMP và truyền thoại thời gian thực VoIP cần xử lý nhanh",
      "Truy cập điều khiển dòng lệnh từ xa Telnet yêu cầu mọi ký tự chính xác",
      "Truyền thư điện tử SMTP cần bảo toàn nội dung văn bản"
    ],
    a: 1, calc: false, tag: "Ứng dụng UDP vs TCP",
    exp: "Slide 4 Bài 2 nêu chính xác: UDP phù hợp cho các ứng dụng yêu cầu xử lý nhanh và không đòi hỏi độ tin cậy quá cao như SNMP (Simple Network Management Protocol) và VoIP (Voice over IP)."
  },
  {
    q: "Trong giao thức TCP (slide 6 Bài 2), hai thực thể liên kết với nhau phải trao đổi, đàm phán thông tin liên kết trước khi truyền nhằm mục đích gì?",
    opts: [
      "Để loại bỏ nhu cầu đánh số thứ tự cho các Segment",
      "Để ngăn chặn sự tràn lụt và mất dữ liệu khi truyền",
      "Để xác định địa chỉ MAC của tất cả router trên tuyến đường",
      "Để chuyển giao thức thành dạng không kết nối"
    ],
    a: 1, calc: false, tag: "Đàm phán trong TCP",
    exp: "Slide 6 Bài 2 ghi rõ: 'Hai thực thể liên kết với nhau phải trao đổi, đàm phán với nhau về các thông tin liên kết. Hội thoại, đàm phán nhằm ngăn chặn sự tràn lụt và mất dữ liệu khi truyền.'"
  },
  {
    q: "Trong định tuyến của giao thức IP (slide 7 Bài 2), tại mỗi bước nhảy (hop) hay Router, IP quyết định đường đi bằng cách nào?",
    opts: [
      "Hỏi lại máy gửi nguồn trước mỗi gói tin",
      "Tra địa chỉ IP đích trong bảng định tuyến hoặc bảng chuyển tiếp tại router để chọn chặng kế tiếp",
      "Phát quảng bá mọi IP Datagram ra toàn bộ Internet",
      "Đọc trường số hiệu cổng TCP để chọn đường"
    ],
    a: 1, calc: false, tag: "Định tuyến IP",
    exp: "Mỗi router tra địa chỉ IP đích để chọn giao diện ra và chặng kế tiếp. Với IPv4 theo CIDR, router ưu tiên mục khớp có tiền tố dài nhất. Các mục có thể đến từ mạng kết nối trực tiếp, cấu hình tĩnh hoặc định tuyến động."
  },
  {
    q: "Tài liệu chuẩn gốc mô tả giao thức IPv4 được nhắc tới tại slide 10 Bài 2 là văn bản RFC số hiệu nào?",
    opts: [
      "RFC 1918",
      "RFC 791",
      "RFC 826",
      "IEEE 802.3"
    ],
    a: 1, calc: false, tag: "Chuẩn IPv4",
    exp: "Slide 10 Bài 2 ghi: 'IPv4 là giao thức được triển khai rộng rãi nhất ở tầng liên mạng (mô tả trong RFC 791)'. (Còn RFC 1918 ở slide 17 mô tả dải địa chỉ nội bộ)."
  },
  {
    q: "Trong các địa chỉ IPv4 sau đây, địa chỉ nào thuộc Lớp D (dùng cho nhóm Multicast) theo bảng phân lớp ở slide 11 & 13 Bài 2?",
    opts: [
      "191.255.1.1",
      "223.255.255.1",
      "224.0.0.5",
      "240.0.0.1"
    ],
    a: 2, calc: false, tag: "Phân lớp IPv4",
    exp: "- Lớp A: 0–127 (dùng 1–126)\n- Lớp B: 128–191 (191.255.1.1 thuộc Lớp B)\n- Lớp C: 192–223 (223.255.255.1 thuộc Lớp C)\n- Lớp D: 224–239 (bit đầu 1110 → 224.0.0.5 thuộc Lớp D)\n- Lớp E: 240–255 (240.0.0.1 thuộc Lớp E)."
  },
  {
    q: "Theo quy định phần Net_ID và Host_ID tại slide 12 Bài 2, phát biểu nào sau đây SAI?",
    opts: [
      "Các bit Net_ID không được phép đồng thời là 0",
      "Các bit Host_ID đồng thời là 0 dành riêng cho địa chỉ mạng",
      "Các bit Host_ID đồng thời là 1 dành riêng cho địa chỉ quảng bá (broadcast)",
      "Địa chỉ có các bit Host_ID đồng thời bằng 0 được ưu tiên cấp cho máy chủ chính (Server)"
    ],
    a: 3, calc: false, tag: "Quy tắc Net_ID & Host_ID",
    exp: "Slide 12–13 Bài 2: Không được sử dụng địa chỉ mạng (Host_ID toàn 0) hay địa chỉ quảng bá (Host_ID toàn 1) để cấp phát cho các host hay các interface trên mạng (kể cả Server)."
  },
  {
    q: "Đổi địa chỉ IPv4 10.128.63.192 sang biểu diễn nhị phân 32-bit và xác định 4 bit đầu tiên của địa chỉ này:",
    opts: [
      "00001010 10000000 00111111 11000000 — 4 bit đầu là 0000 (Lớp A)",
      "00001010 10000000 00111111 11000000 — 4 bit đầu là 0001 (Lớp A)",
      "00001100 10000000 00111111 11000000 — 4 bit đầu là 0000 (Lớp A)",
      "00001010 01000000 00111111 11000000 — 4 bit đầu là 0000 (Lớp B)"
    ],
    a: 0, calc: true, tag: "Chuyển đổi nhị phân IPv4",
    exp: "- 10 = 8 + 2 = 00001010\n- 128 = 10000000\n- 63 = 32 + 16 + 8 + 4 + 2 + 1 = 00111111\n- 192 = 128 + 64 = 11000000\nBit đầu tiên là 0 → thuộc Lớp A."
  },
  {
    q: "Xét mạng Lớp C 198.51.100.0/24. Cần chia thành ít nhất 10 mạng con bằng nhau theo kỹ thuật Subnetting. Số bit cần mượn, Subnet Mask và số lượng host khả dụng tối đa trên MỖI mạng con là:",
    opts: [
      "Mượn 4 bit; 255.255.255.240; 14 host",
      "Mượn 3 bit; 255.255.255.224; 30 host",
      "Mượn 4 bit; 255.255.255.240; 16 host",
      "Mượn 4 bit; 255.255.255.248; 6 host"
    ],
    a: 0, calc: true, tag: "Subnetting Lớp C",
    exp: "- Cần ≥ 10 mạng con: 2^3 = 8 < 10 (thiếu!), 2^4 = 16 ≥ 10 → mượn 4 bit.\n- Prefix mới = 24 + 4 = /28 → Subnet Mask: 255.255.255.240 (11110000 = 240).\n- Số bit host còn lại = 32 - 28 = 4 bit → Số host khả dụng mỗi subnet = 2^4 - 2 = 14 host."
  },
  {
    q: "Một mạng có Subnet Mask 255.255.255.248. Hỏi có tổng cộng bao nhiêu địa chỉ IP trong mỗi subnet (bao gồm cả mạng & broadcast) và bao nhiêu host khả dụng?",
    opts: [
      "16 địa chỉ; 14 host khả dụng",
      "8 địa chỉ; 6 host khả dụng",
      "4 địa chỉ; 2 host khả dụng",
      "8 địa chỉ; 8 host khả dụng"
    ],
    a: 1, calc: true, tag: "Subnet Mask /29",
    exp: "- Octet cuối 248 = 11111000 → còn 3 bit host (000), tức prefix /29.\n- Tổng số IP trong subnet = 2^3 = 8 địa chỉ.\n- Số host khả dụng = 2^3 - 2 = 6 host."
  },
  {
    q: "Cho địa chỉ IP 172.18.95.255/19. Phát biểu nào sau đây ĐÚNG về vai trò của địa chỉ này?",
    opts: [
      "Đây chắc chắn là địa chỉ Broadcast của subnet vì octet cuối là 255",
      "Đây là một địa chỉ HOST hợp lệ nằm trong subnet 172.18.64.0/19 (vì Broadcast của /19 là 172.18.95.255 — KHOAN, kiểm tra kỹ!)",
      "Đây là địa chỉ Broadcast trực tiếp của subnet 172.18.64.0/19",
      "Đây là địa chỉ mạng của subnet /19"
    ],
    a: 2, calc: true, tag: "Kiểm tra ranh giới /19",
    exp: "Kiểm tra thật kỹ bằng tính toán!\n- Prefix /19 → Mask là 255.255.224.0 (mượn 3 bit ở octet 3: 11100000 = 224).\n- Bước nhảy ở octet thứ 3 = 256 - 224 = 32.\n- Các subnet tại octet 3: 0, 32, 64, 96, 128, ...\n- Số 95 nằm cuối khối [64..95] (ngay trước mạng 172.18.96.0/19), và octet 4 là 255!\n- Trong nhị phân, 13 bit host cuối của 172.18.95.255 = (010)11111 11111111 → 13 bit host TOÀN BỘ LÀ 1!\n→ Vậy 172.18.95.255/19 CHÍNH XÁC LÀ ĐỊA CHỈ BROADCAST của mạng 172.18.64.0/19!"
  },
  {
    q: "Cho địa chỉ IP 172.18.95.255/18. Lúc này địa chỉ này đóng vai trò gì trong subnet của nó?",
    opts: [
      "Địa chỉ Broadcast của subnet",
      "Địa chỉ Mạng của subnet",
      "Địa chỉ HOST hợp lệ trong subnet 172.18.64.0/18",
      "Địa chỉ IP không hợp lệ vì có số 255"
    ],
    a: 2, calc: true, tag: "Bẫy /18 vs /19",
    exp: "So sánh trực tiếp với câu trước để thấy bẫy prefix!\n- Với /18, Mask là 255.255.192.0, bước nhảy ở octet 3 = 256 - 192 = 64.\n- Các mạng con: 172.18.0.0/18 (0–63), 172.18.64.0/18 (64–127), 172.18.128.0/18...\n- Broadcast của 172.18.64.0/18 là 172.18.127.255!\n- Vì vậy 172.18.95.255/18 nằm giữa .64.0 và .127.255 → là ĐỊA CHỈ HOST HỢP LỆ!"
  },
  {
    q: "Từ mạng 10.10.0.0/16, một tổ chức cần chia các mạng con bằng nhau, mỗi mạng con hỗ trợ ít nhất 500 host. Tiền tố và mặt nạ nào đáp ứng yêu cầu với khối địa chỉ nhỏ nhất?",
    opts: [
      "/24 (255.255.255.0)",
      "/23 (255.255.254.0)",
      "/22 (255.255.252.0)",
      "/25 (255.255.255.128)"
    ],
    a: 1, calc: true, tag: "Tìm Mask từ số Host",
    exp: "- Số bit host h phải thỏa mãn 2^h - 2 ≥ 500.\n- Với h = 8 (/24): 2^8 - 2 = 254 < 500 (thiếu).\n- Với h = 9 (/23): 2^9 - 2 = 512 - 2 = 510 ≥ 500 (đủ và tiết kiệm nhất!).\n- Prefix = 32 - 9 = /23 → Mask: octet 3 giữ 7 bit (11111110 = 254), octet 4 bằng 0 → 255.255.254.0."
  },
  {
    q: "Từ mạng 10.10.0.0/16 chia đều thành các mạng con /23 (như bài trên), tổng cộng tạo ra được bao nhiêu mạng con /23 và mạng con thứ 3 (tính từ #0, #1, #2) có địa chỉ mạng là gì?",
    opts: [
      "128 mạng con; 10.10.4.0/23",
      "256 mạng con; 10.10.3.0/23",
      "128 mạng con; 10.10.6.0/23",
      "64 mạng con; 10.10.8.0/23"
    ],
    a: 0, calc: true, tag: "Liệt kê Subnet /23",
    exp: "- Từ /16 sang /23: mượn 23 - 16 = 7 bit → số mạng con = 2^7 = 128 mạng con.\n- Bước nhảy ở octet 3 = 256 - 254 = 2.\n- Liệt kê: #0 = 10.10.0.0/23, #1 = 10.10.2.0/23, #2 (thứ 3) = 10.10.4.0/23."
  },
  {
    q: "Một mạng Lớp C 210.245.1.0/24 được chia VLSM cho 4 mạng: Net1 (55 host), Net2 (28 host), Net3 (14 host), Net4 (6 host). Khi xét đến Net3 (14 host), số bit host tối thiểu cần dùng và mặt nạ tương ứng là:",
    opts: [
      "4 bit host (/28), vì 2^4 - 2 = 14",
      "5 bit host (/27), vì 14 + 2 = 16 không vừa 4 bit",
      "4 bit host (/28), nhưng chỉ còn 12 host khả dụng",
      "3 bit host (/29), vì 2^3 = 8"
    ],
    a: 0, calc: true, tag: "VLSM khít biên 14 host",
    exp: "Kiểm tra biên 2^h - 2:\n- Với h = 4 bit (/28): tổng 2^4 = 16 địa chỉ, trừ 1 địa chỉ mạng và 1 địa chỉ broadcast còn ĐÚNG 16 - 2 = 14 host khả dụng!\n- Vậy 14 host vừa khít với /28 (255.255.255.240)."
  },
  {
    q: "Tiếp tục bài toán VLSM từ mạng 210.245.1.0/24 với Net1 (55 host), Net2 (28 host), Net3 (14 host), Net4 (6 host). Sau khi chia lần lượt từ lớn đến nhỏ, tổng số địa chỉ IP còn dư chưa cấp phát (tính cả mạng/broadcast của phần dư) bằng bao nhiêu?",
    opts: [
      "128 địa chỉ (khối 210.245.1.128/25)",
      "136 địa chỉ (khối .120/29 và .128/25)",
      "144 địa chỉ",
      "120 địa chỉ"
    ],
    a: 1, calc: true, tag: "Tính địa chỉ dư VLSM",
    exp: "Chia từng bước chuẩn:\n- Net1 (55 host): cần /26 (64 IP) -> 210.245.1.0/26 (0–63).\n- Net2 (28 host): cần /27 (32 IP) -> 210.245.1.64/27 (64–95).\n- Net3 (14 host): cần /28 (16 IP) -> 210.245.1.96/28 (96–111).\n- Net4 (6 host): cần /29 (8 IP: 2^3 - 2 = 6) -> 210.245.1.112/29 (112–119).\n- Tổng đã dùng = 64 + 32 + 16 + 8 = 120 địa chỉ (từ .0 đến .119).\n- Số địa chỉ còn dư = 256 - 120 = 136 địa chỉ (gồm khối 210.245.1.120/29 = 8 IP và 210.245.1.128/25 = 128 IP)!"
  },
  {
    q: "Trong một bài tập kiểm tra IP, nếu cho một địa chỉ mạng Lớp C 192.168.12.0/24 chia bằng VLSM cho 2 phòng: Phòng A (120 host) và Phòng B (120 host). Kết quả nào đúng?",
    opts: [
      "Chia được: Phòng A là .0/25 (126 host), Phòng B là .128/25 (126 host)",
      "Không chia được vì 120 + 120 = 240 > 256",
      "Phải dùng /26 cho mỗi phòng",
      "Cần ít nhất 2 địa chỉ mạng Lớp C riêng biệt"
    ],
    a: 0, calc: true, tag: "VLSM 2 nhánh /25",
    exp: "- Mỗi mạng /25 có 2^7 - 2 = 126 host khả dụng ≥ 120 host.\n- Một mạng /24 chia đôi thành 2 mạng /25: 192.168.12.0/25 (host .1–.126) và 192.168.12.128/25 (host .129–.254). Hoàn toàn chia được!"
  },
  {
    q: "Nếu một mạng Lớp C 192.168.12.0/24 cần chia cho 3 phòng ban, mỗi phòng cần ĐÚNG 65 host, điều gì xảy ra?",
    opts: [
      "Chia được thành 3 subnet /26",
      "Không đủ địa chỉ trên một mạng /24, vì mỗi phòng 65 host bắt buộc cần 7 bit host (/25 = 128 IP), mà một /24 chỉ có tối đa 2 khối /25",
      "Chia được thành 3 subnet /25 nếu bỏ qua địa chỉ broadcast",
      "Dùng subnet /27 sẽ đủ 65 host"
    ],
    a: 1, calc: true, tag: "Bẫy không đủ không gian VLSM",
    exp: "Bẫy thực tế cực hay!\n- 65 host > 62 host (của /26), nên mỗi phòng bắt buộc cần tối thiểu /25 (128 IP, 126 host).\n- 3 phòng x 128 IP = 384 IP > 256 IP của một mạng /24.\n- Do đó một mạng /24 không thể đáp ứng đủ 3 phòng 65 host!"
  },
  {
    q: "Cho địa chỉ IP 192.168.8.77 với Subnet Mask 255.255.255.224. Địa chỉ host ĐẦU TIÊN và host CUỐI CÙNG có thể gán trong cùng subnet với IP này là:",
    opts: [
      "192.168.8.64 và 192.168.8.95",
      "192.168.8.65 và 192.168.8.94",
      "192.168.8.33 và 192.168.8.62",
      "192.168.8.65 và 192.168.8.95"
    ],
    a: 1, calc: true, tag: "Tìm dải host hợp lệ",
    exp: "- Mask .224 (/27) → bước nhảy = 256 - 224 = 32.\n- Các mạng con: .0, .32, .64, .96, ...\n- Số 77 thuộc khoảng [64..95] → Địa chỉ mạng là .64, Broadcast là .95.\n- Dải host hợp lệ từ .65 đến .94."
  },
  {
    q: "Tính nhanh phép toán AND theo từng bit giữa địa chỉ IP 172.16.45.140 và Subnet Mask 255.255.240.0 để tìm địa chỉ mạng (Network ID):",
    opts: [
      "172.16.32.0",
      "172.16.40.0",
      "172.16.44.0",
      "172.16.45.0"
    ],
    a: 0, calc: true, tag: "AND bit tìm Network ID",
    exp: "- Octet 1 & 2 giữ nguyên (172.16), octet 4 thành 0.\n- Tại octet 3: 45 = 00101101, 240 = 11110000.\n- Phép AND: 00101101 & 11110000 = 00100000 = 32 (cũng chính là bội của bước nhảy 256 - 240 = 16: 0, 16, 32, 48...).\n→ Địa chỉ mạng: 172.16.32.0/20."
  },
  {
    q: "Vì sao địa chỉ 127.0.0.1 dù có bit đầu tiên là 0 (01111111...) nhưng không được gán làm địa chỉ mạng thực tế cho host trong Lớp A (slide 15 Bài 2)?",
    opts: [
      "Vì 127 là số lẻ không chia hết cho 2",
      "Vì theo quy chuẩn IPv4 (slide 15), 2 địa chỉ mạng đặc biệt của Lớp A là 0 và 127 (01111111) không được sử dụng để cấp cho mạng/host thông thường",
      "Vì 127 thuộc dải Multicast Lớp D",
      "Vì 127.0.0.1 là địa chỉ Broadcast nội bộ"
    ],
    a: 1, calc: false, tag: "Địa chỉ đặc biệt Lớp A",
    exp: "Slide 15 Bài 2 nêu rõ: 'Với lớp A, 2 địa chỉ mạng đặc biệt 0 và 127 (01111111) không được sử dụng'. (Trong thực tế mạng 127.0.0.0/8 dành cho loopback kiểm thử nội bộ)."
  },
  {
    q: "Trong ví dụ ở slide 14 Bài 2, 255.255.255.255 là loại địa chỉ nào và khác gì so với 192.168.20.255 trong mạng 192.168.20.0/24?",
    opts: [
      "255.255.255.255 là địa chỉ quảng bá nội bộ (Limited Broadcast), còn 192.168.20.255 là địa chỉ quảng bá trực tiếp (Direct Broadcast) của mạng 192.168.20.0",
      "Cả hai đều có phạm vi phát tán giống hệt nhau qua mọi router Internet",
      "255.255.255.255 là địa chỉ mạng mặc định, 192.168.20.255 là địa chỉ host",
      "255.255.255.255 thuộc Lớp A"
    ],
    a: 0, calc: false, tag: "Quảng bá nội bộ vs trực tiếp",
    exp: "Slide 14 Bài 2 phân biệt hai khái niệm:\n- Địa chỉ quảng bá nội bộ: 255.255.255.255 (chỉ trong mạng nội bộ hiện tại).\n- Địa chỉ quảng bá trực tiếp: ví dụ mạng 192.168.20.0 → địa chỉ quảng bá là 192.168.20.255."
  },
  {
    q: "Khi đóng gói dữ liệu qua nhiều tầng trong mô hình OSI (slide 17 & slide 9 Bài 1), nếu tầng Transport nhận từ Session một gói SDU dài 1.000 byte rồi thêm Header H_T = 20 byte, xuống Network thêm H_N = 20 byte, xuống Data Link thêm H_D = 18 byte (gồm đầu và đuôi). Tại bên NHẬN, tầng Network sẽ bóc phần nào trước khi đẩy lên Transport?",
    opts: [
      "Bóc cả H_D, H_N và H_T cùng một lúc",
      "Chỉ bóc H_N (20 byte) rồi chuyển khối 1.020 byte (H_T + dữ liệu) lên tầng Transport",
      "Chỉ bóc H_T và giữ nguyên H_N",
      "Bóc H_D rồi chuyển thẳng lên tầng Session"
    ],
    a: 1, calc: true, tag: "Quá trình De-encapsulation",
    exp: "Theo nguyên tắc bóc gói (slide 9 Bài 1): Khi đi qua từng tầng ở nơi nhận, gói tin chỉ tách thông tin điều khiển (PCI/Header) thuộc ĐÚNG tầng đó trước khi chuyển lên tầng trên kề nó. Data Link đã bóc H_D (18B) và chuyển 1.040B lên Network; Network bóc H_N (20B) và chuyển 1.020B lên Transport."
  },
  {
    q: "Trong mô hình TCP/IP, tại sao nói kiến trúc này giúp tầng Internet kết nối 'một cách mềm dẻo và linh hoạt' các loại mạng vật lý khác nhau như Ethernet, Token Ring (slide 25 Bài 1)?",
    opts: [
      "Vì tầng Internet bỏ qua hoàn toàn tầng Network Access",
      "Vì tầng Internet cung cấp một hệ thống địa chỉ logic thống nhất (IP) độc lập với công nghệ vật lý bên dưới và ánh xạ sang MAC qua ARP/RARP",
      "Vì mọi mạng Ethernet và Token Ring đều dùng chung một độ dài Frame y hệt nhau",
      "Vì tầng Internet chỉ chạy qua kết nối không dây"
    ],
    a: 1, calc: false, tag: "Vai trò tầng Internet",
    exp: "Slide 25 Bài 1: Tầng liên mạng (Internet Layer) cung cấp địa chỉ logic thống nhất cho giao diện vật lý, cho phép kết nối mềm dẻo các loại mạng vật lý khác nhau (Ethernet, Token Ring...) nhờ ánh xạ MAC-IP (ARP/RARP) và phân mảnh MTU."
  },
  {
    q: "Nếu một hệ thống không sử dụng subnetting (phân lớp cổ điển) và cần cấp phát địa chỉ cho 1 mạng nội bộ có 400 máy tính kết nối trực tiếp vào cùng một miền mạng không chia nhỏ, lớp địa chỉ tối thiểu phải dùng là lớp nào và lãng phí tối đa bao nhiêu địa chỉ IP host?",
    opts: [
      "Lớp C; không lãng phí",
      "Lớp B; lãng phí 65.534 - 400 = 65.134 địa chỉ host",
      "Lớp A; lãng phí 16.777.214 - 400 địa chỉ",
      "Lớp B; lãng phí 65.536 - 400 = 65.136 địa chỉ host"
    ],
    a: 1, calc: true, tag: "Hạn chế phân lớp IPv4",
    exp: "Slide 18 Bài 2 nêu hạn chế của phân lớp địa chỉ: 'Lãng phí không gian — các lớp cố định → khó sử dụng hết dải địa chỉ'.\n- Lớp C chỉ cấp tối đa 254 host (< 400).\n- Phải dùng Lớp B (65.534 host khả dụng), gây lãng phí tới 65.534 - 400 = 65.134 địa chỉ host!"
  },
  {
    q: "Một quản trị viên nhận dải địa chỉ 192.168.1.0/24 và muốn chia đều thành 8 mạng con bằng nhau. Nếu xét cặp (Số bit mượn, Số mạng con tạo được, Số host dùng được/mạng), phương án nào đúng?",
    opts: [
      "(3 bit, 8 mạng con, 30 host/mạng)",
      "(3 bit, 6 mạng con, 32 host/mạng)",
      "(4 bit, 8 mạng con, 14 host/mạng)",
      "(3 bit, 8 mạng con, 32 host/mạng)"
    ],
    a: 0, calc: true, tag: "Subnetting 8 mạng con",
    exp: "- Để có 8 mạng con: 2^3 = 8 → mượn 3 bit (/24 + 3 = /27).\n- Số bit host còn lại = 32 - 27 = 5 bit.\n- Số host khả dụng mỗi mạng = 2^5 - 2 = 30 host.\n(Bẫy B nhầm trừ 2 vào số mạng con; bẫy D quên trừ 2 vào số host)."
  },
  {
    q: "Trong một bài tập phân chia subnet, một sinh viên viết Subnet Mask là 255.255.255.200. Tại sao mặt nạ mạng con này KHÔNG HỢP LỆ?",
    opts: [
      "Vì octet cuối nhỏ hơn 255",
      "Vì 200 trong nhị phân là 11001000 — các bit 1 không nằm liên tiếp nhau từ trái sang phải",
      "Vì Lớp C chỉ được dùng mặt nạ 255.255.255.0",
      "Vì 200 lớn hơn 192"
    ],
    a: 1, calc: true, tag: "Bẫy Subnet Mask hợp lệ",
    exp: "Slide 19 Bài 2 định nghĩa: 'Mặt nạ mạng: là bộ số 32 bit, phần địa chỉ mạng gồm toàn bit 1, phần địa chỉ host gồm toàn bit 0'.\nDo các bit 1 phải liên tiếp bên trái và bit 0 liên tiếp bên phải, một octet hợp lệ của Subnet Mask chỉ có thể nhận một trong các giá trị: 0, 128, 192, 224, 240, 248, 252, 254, 255. Giá trị 200 = 11001000 là bất hợp lệ!"
  },
  {
    q: "Một gói tin đi qua Router. Tại tầng Network của Router, gói tin bị phân mảnh thành 3 mảnh vì MTU đầu ra nhỏ hơn kích thước gói tin. Hỏi tại đâu các mảnh này sẽ được hợp nhất (reassembly) lại thành gói IP ban đầu?",
    opts: [
      "Ngay tại Router tiếp theo ngay sau đó nếu MTU chặng sau lớn hơn",
      "Tại máy đích cuối cùng (Destination Host)",
      "Tại Switch tầng 2 kế tiếp",
      "Không bao giờ hợp nhất lại, ứng dụng tự đọc từng mảnh thô"
    ],
    a: 1, calc: false, tag: "Phân mảnh & Hợp nhất IP",
    exp: "Trong giao thức IP (tầng Network), các router dọc đường chỉ thực hiện phân mảnh thêm nếu gặp MTU nhỏ hơn nữa; việc hợp nhất các mảnh thành IP Datagram hoàn chỉnh chỉ diễn ra tại máy đích cuối cùng (Destination) vì các mảnh có thể đi theo nhiều đường khác nhau."
  },
  {
    q: "Cho địa chỉ mạng 172.16.0.0/16 được chia theo VLSM cho 2 phân mạng lớn: Net1 cần 1.000 host, Net2 cần 500 host. Địa chỉ mạng và prefix đúng của Net1 và Net2 (gán nối tiếp từ .0.0) là:",
    opts: [
      "Net1: 172.16.0.0/22; Net2: 172.16.4.0/23",
      "Net1: 172.16.0.0/22; Net2: 172.16.2.0/23",
      "Net1: 172.16.0.0/21; Net2: 172.16.8.0/23",
      "Net1: 172.16.0.0/23; Net2: 172.16.2.0/23"
    ],
    a: 0, calc: true, tag: "VLSM Lớp B (1000 & 500 host)",
    exp: "- Net1 (1.000 host): cần h = 10 bit host (2^10 - 2 = 1.022 ≥ 1.000) → prefix 32 - 10 = /22 (bước nhảy ở octet 3 là 256 - 252 = 4).\n  → Net1 = 172.16.0.0/22 (chiếm octet 3 từ 0 đến 3, tức .0.0 đến .3.255).\n- Net2 (500 host): cần h = 9 bit host (2^9 - 2 = 510 ≥ 500) → prefix 32 - 9 = /23 (bước nhảy ở octet 3 là 2).\n  → Bắt đầu ngay sau .3.255 là 172.16.4.0/23 (chiếm .4.0 đến .5.255)!"
  },
  {
    q: "Đổi chuỗi nhị phân 32 bit 10101100 00011111 11111111 00000001 sang địa chỉ IPv4 thập phân và cho biết nó có thuộc dải địa chỉ riêng RFC 1918 không?",
    opts: [
      "172.31.255.1 — CÓ thuộc RFC 1918 (Class B)",
      "172.31.255.1 — KHÔNG thuộc RFC 1918",
      "172.32.255.1 — KHÔNG thuộc RFC 1918",
      "172.30.255.1 — CÓ thuộc RFC 1918 (Class B)"
    ],
    a: 0, calc: true, tag: "Nhị phân & RFC 1918",
    exp: "- 10101100 = 128 + 32 + 8 + 4 = 172.\n- 00011111 = 16 + 8 + 4 + 2 + 1 = 31.\n- 11111111 = 255; 00000001 = 1.\n→ 172.31.255.1 nằm đúng ở phần cuối của dải RFC 1918 Class B (172.16.0.0 – 172.31.255.255)!"
  },
  {
    q: "Trong sơ đồ giao diện và dịch vụ hệ thống mở (slide 11–12 Bài 1), nếu xét tại tầng N-1, thực thể tầng N-1 tương tác với thực thể đồng tầng bên kia thông qua yếu tố nào?",
    opts: [
      "Gửi trực tiếp SDU qua giao diện dọc lên tầng N+1",
      "Thông qua Giao thức tầng (N-1) trao đổi các đơn vị dữ liệu (N-1)-PDU theo chiều ngang (thực tế đi qua các tầng thấp hơn)",
      "Thông qua bảng định tuyến tĩnh của tầng Vật lý",
      "Không cần bất kỳ giao thức nào ở tầng N-1"
    ],
    a: 1, calc: false, tag: "Mô hình SAP & Giao thức",
    exp: "Slide 12 Bài 1 minh họa rõ: Các thực thể tầng N-1 có cặp (N-1)-PDU = (N-1)-PCI + (N-1)-SDU trao đổi với nhau qua 'Giao thức tầng (N-1)', còn giao tiếp giữa tầng N và tầng N-1 diễn ra theo chiều dọc qua SAP."
  },
  {
    q: "Một mạng LAN dùng địa chỉ 192.168.100.0/25. Địa chỉ nào dưới đây là KHÔNG HỢP LỆ để gán làm Default Gateway cho router trong LAN này?",
    opts: [
      "192.168.100.1",
      "192.168.100.126",
      "192.168.100.127",
      "192.168.100.64"
    ],
    a: 2, calc: true, tag: "Bẫy Gateway trong /25",
    exp: "- Mạng 192.168.100.0/25 có dải địa chỉ từ .0 đến .127.\n- Trong đó .0 là địa chỉ mạng, .127 là địa chỉ Broadcast của subnet này, dải host hợp lệ là .1 đến .126.\n- Bẫy ở D: .64 trông giống địa chỉ mạng của /26, nhưng với /25 thì .64 hoàn toàn là một địa chỉ host hợp lệ! Còn .127 mới là Broadcast không được gán cho interface!"
  },
  {
    q: "Trong các giao thức thuộc tầng Application trong sơ đồ TCP/IP ở slide 23 Bài 1, giao thức nào KHÔNG nằm ở tầng Application trên hình vẽ đó?",
    opts: [
      "Telnet",
      "SMTP",
      "SNMP",
      "ICMP"
    ],
    a: 3, calc: false, tag: "Sơ đồ TCP/IP (slide 23)",
    exp: "Sơ đồ slide 23 Bài 1 liệt kê ở tầng Application: Telnet, FTP, SMTP, DNS, SNMP. Còn ICMP nằm ở tầng Internet (cùng IP và RIP)."
  },
  {
    q: "Một gói tin đi từ ứng dụng ở Host A qua 1 Link-layer Switch và 1 Router rồi đến Host B (theo mô hình slide 26 Bài 1). Địa chỉ nào giữ nguyên từ đầu đến cuối trên cả chặng từ Host A tới Host B, và địa chỉ nào thay đổi khi đi qua Router?",
    opts: [
      "Địa chỉ MAC giữ nguyên từ A đến B; Địa chỉ IP thay đổi qua Router",
      "Địa chỉ IP nguồn/đích giữ nguyên (nếu không NAT); Địa chỉ MAC (H_L) thay đổi qua mỗi chặng khi đi qua Router",
      "Cả IP và MAC đều thay đổi qua Switch",
      "Cả IP và MAC đều không bao giờ thay đổi"
    ],
    a: 1, calc: false, tag: "Đóng gói qua Switch/Router",
    exp: "Từ slide 26 Bài 1: Switch xử lý tầng Link (chỉ chuyển tiếp Frame), còn Router xử lý đến tầng Network: bóc Frame cũ (H_L), đọc IP Datagram (H_N) để định tuyến rồi đóng gói Frame mới (H_L mới) sang chặng kế tiếp! Vì vậy địa chỉ lớp Liên kết (MAC) thay đổi theo từng chặng qua Router, còn địa chỉ lớp Mạng (IP) giữ nguyên từ nguồn đến đích."
  },
  {
    q: "Cho địa chỉ IP 200.38.4.115 với Subnet Mask 255.255.255.240. Đây là địa chỉ gì trong mạng con của nó?",
    opts: [
      "Địa chỉ mạng của mạng con",
      "Địa chỉ Broadcast của mạng con",
      "Địa chỉ Host hợp lệ thuộc mạng con 200.38.4.112/28",
      "Địa chỉ Host hợp lệ thuộc mạng con 200.38.4.96/28"
    ],
    a: 2, calc: true, tag: "Xác định vai trò IP /28",
    exp: "- Mask .240 (/28) → bước nhảy = 256 - 240 = 16.\n- Các mạng con: .0, .16, ..., .96 (96–111), .112 (112–127), .128...\n- Số 115 nằm trong [112..127] (mạng .112, broadcast .127, host .113–.126).\n→ Vậy 200.38.4.115 là địa chỉ Host hợp lệ thuộc mạng con 200.38.4.112/28."
  },
  {
    q: "Sự khác biệt giữa tên gọi 'Datagram' và 'Segment' trong chồng giao thức TCP/IP là gì?",
    opts: [
      "Segment là đơn vị dữ liệu của UDP, Datagram là đơn vị dữ liệu của TCP",
      "Segment là đơn vị dữ liệu của TCP (tầng Transport), còn IP Datagram là đơn vị dữ liệu của tầng Internet (IP) (và User Datagram dùng trong UDP)",
      "Cả hai đều là tên gọi đơn vị dữ liệu tầng Vật lý",
      "Datagram chỉ dùng khi truyền không dây Wi-Fi"
    ],
    a: 1, calc: false, tag: "Segment vs Datagram",
    exp: "Slide 6 & 9 Bài 2 (cùng slide 26 Bài 1): Đơn vị dữ liệu sử dụng trong TCP được gọi là Segment; trong tầng Internet gọi là IP Datagram (UDP gọi User Datagram); xuống tầng Link gọi là Frame."
  },
  {
    q: "Khi thực hiện Subnetting từ mạng 192.168.5.0/24 với mặt nạ mới /26, câu nào sau đây SAI?",
    opts: [
      "Chia được tổng cộng 4 mạng con",
      "Mỗi mạng con có 62 địa chỉ host khả dụng",
      "Địa chỉ mạng của mạng con thứ hai (chỉ số #1) là 192.168.5.64/26",
      "Địa chỉ 192.168.5.191 là địa chỉ host cuối cùng của mạng con thứ ba (#2)"
    ],
    a: 3, calc: true, tag: "Bẫy Broadcast /26",
    exp: "Kiểm tra các mạng con của /26 (bước nhảy 64):\n- #0: .0 (host .1–.62, broadcast .63)\n- #1: .64 (host .65–.126, broadcast .127)\n- #2: .128 (host .129–.190, broadcast .191!)\n- #3: .192 (host .193–.254, broadcast .255)\n→ Do đó 192.168.5.191 là địa chỉ BROADCAST của #2 chứ KHÔNG phải host cuối cùng (host cuối là .190)!"
  },
  {
    q: "Một máy trạm không đĩa khi khởi động biết địa chỉ MAC của chính mình và cần hỏi máy chủ trên cùng mạng để lấy địa chỉ IPv4 tương ứng. Giao thức nào được thiết kế cho tình huống này?",
    opts: [
      "ARP",
      "RARP",
      "ICMP",
      "RIP"
    ],
    a: 1, calc: false, tag: "Giao thức RARP",
    exp: "RARP (Reverse Address Resolution Protocol) cho phép máy trạm yêu cầu địa chỉ giao thức tương ứng với địa chỉ phần cứng. Máy chủ RARP giữ bảng ánh xạ và trả lời yêu cầu. ARP thực hiện chiều tra cứu ngược lại: từ địa chỉ IPv4 sang địa chỉ phần cứng. Đối chiếu RFC 903."
  },
  {
    q: "Tầng nào trong mô hình OSI chịu trách nhiệm 'Thiết lập, duy trì, kết nối các mạch ảo' và 'đánh số các gói tin đảm bảo chúng chuyển theo đúng thứ tự' theo slide 19 Bài 1?",
    opts: [
      "Tầng Liên kết dữ liệu (Data Link)",
      "Tầng Mạng (Network)",
      "Tầng Giao vận (Transport)",
      "Tầng Phiên (Session)"
    ],
    a: 2, calc: false, tag: "Tầng Transport OSI",
    exp: "Slide 19 Bài 1 liệt kê ở mục Tầng Giao vận (Transport): chia gói lớn thành nhỏ và đánh số đảm bảo đúng thứ tự; vận chuyển giữa các host; vận chuyển tin cậy; thiết lập, duy trì, kết nối các mạch ảo; phát hiện lỗi, phục hồi và điều khiển luồng."
  },
  {
    q: "Cho địa chỉ IP 128.0.10.5 và 191.255.200.1. Theo phân lớp địa chỉ IPv4 cổ điển (slide 11–13 Bài 2), hai địa chỉ này lần lượt thuộc lớp nào?",
    opts: [
      "Lớp A và Lớp C",
      "Cả hai đều thuộc Lớp B",
      "Lớp B và Lớp C",
      "Lớp A và Lớp B"
    ],
    a: 1, calc: false, tag: "Biên phân lớp IPv4",
    exp: "Bảng slide 13 Bài 2:\n- Lớp A: 0–127\n- Lớp B: 128–191 (2 bit đầu 10)\n- Lớp C: 192–223 (3 bit đầu 110)\n- Lớp D: 224–239\nCả 128 và 191 đều nằm đúng hai đầu mút của Lớp B!"
  },
  {
    q: "Một thông điệp 2.000 byte được chia thành hai đoạn TCP bằng nhau. Mỗi đoạn thêm tiêu đề TCP 20 byte, tiêu đề IPv4 20 byte và 18 byte tiêu đề/đuôi Ethernet. Tính tổng kích thước hai khung Ethernet. Bỏ qua phần mở đầu và khoảng cách giữa các khung.",
    opts: [
      "2.058 byte",
      "2.116 byte",
      "2.076 byte",
      "2.096 byte"
    ],
    a: 1, calc: true, tag: "Tổng dung lượng qua nhiều tầng",
    exp: "Bẫy: Dữ liệu bị chia thành 2 Segment nên mỗi mảnh đều phải chịu ĐẦY ĐỦ Header của TCP, IP và Frame!\n- Mỗi Segment tầng Transport: 1.000 + 20 = 1.020 B.\n- Xuống IP: 1.020 + 20 = 1.040 B.\n- Xuống Link: 1.040 + 18 = 1.058 B.\n- Tổng cộng cho 2 khung truyền đi = 2 * 1.058 = 2.116 byte.\n(2.058 B là bẫy chỉ tính 1 lần Header cho 2.000 byte!)."
  },
  {
    q: "Nếu áp dụng kỹ thuật Subnetting chia mạng 192.168.1.0/24 thành các mạng con /28, có tổng cộng bao nhiêu mạng con và tổng số địa chỉ IP HOST khả dụng trên toàn bộ tất cả các mạng con cộng lại là bao nhiêu?",
    opts: [
      "16 mạng con và 224 host khả dụng",
      "16 mạng con và 254 host khả dụng",
      "8 mạng con và 240 host khả dụng",
      "16 mạng con và 240 host khả dụng"
    ],
    a: 0, calc: true, tag: "Tổng host sau Subnetting",
    exp: "Bẫy so sánh tổng host trước và sau khi chia subnet!\n- Trước khi chia (/24): có 254 host khả dụng.\n- Sau khi chia /28: mượn 4 bit → có 2^4 = 16 mạng con.\n- Mỗi mạng con có 2^4 - 2 = 14 host khả dụng.\n- Tổng số host khả dụng trên cả 16 mạng con = 16 * 14 = 224 host (mất đi 30 địa chỉ làm các địa chỉ mạng & broadcast cho 16 subnet mới!)."
  },
  {
    q: "Theo slide 5 Bài 2, cơ chế nào cho phép TCP thực hiện đa kết nối cho nhiều quá trình (ứng dụng) khác nhau đồng thời giữa cùng một máy nguồn và máy đích?",
    opts: [
      "Cấp nhiều địa chỉ MAC khác nhau trên cùng một dây cáp",
      "Sử dụng số hiệu cổng (Port number)",
      "Chia mỗi quá trình sang một lớp địa chỉ IP A, B, C khác nhau",
      "Thay đổi MTU của đường truyền cho từng ứng dụng"
    ],
    a: 1, calc: false, tag: "Đa kết nối TCP",
    exp: "Slide 5 Bài 2: TCP cung cấp khả năng đa kết nối cho các quá trình khác nhau giữa thực thể nguồn và thực thể đích thông qua việc sử dụng số hiệu cổng (tương tự UDP cũng dùng số hiệu cổng để định danh ứng dụng ở slide 4)."
  }
];

const Q_CH3 = [
  {
    q: "Trong Chương 3 (slide 3), tầng truy nhập mạng thực hiện 4 vấn đề kỹ thuật chính nào sau đây?",
    opts: [
      "Định tuyến liên mạng, kiểm soát tắc nghẽn, cấp IP động và mã hóa ứng dụng",
      "Thông tin với lớp trên qua LLC; địa chỉ hóa ngang bằng (địa chỉ vật lý); đóng gói frame; dùng MAC chọn máy nào được truyền khi nhiều máy muốn truyền cùng lúc",
      "Tạo phiên làm việc, đồng bộ hóa, nén dữ liệu và phân giải tên miền DNS",
      "Thiết lập mạch ảo TCP, điều khiển cửa sổ trượt và kiểm tra checksum IP"
    ],
    a: 1, calc: false, tag: "Chức năng tầng truy nhập",
    exp: "Slide 3 Chương 3 nêu 4 vấn đề kỹ thuật chính: thông tin với lớp trên qua LLC; dùng chuẩn địa chỉ hóa ngang bằng (địa chỉ vật lý); đóng gói frame; dùng MAC để chọn máy tính được truyền dữ liệu nhị phân khi tất cả cùng muốn truyền."
  },
  {
    q: "Theo đặc tả IEEE 802.2 tại tầng con Điều khiển liên kết logic (LLC - slide 6 Chương 3), khi nhận PDU từ lớp mạng trên (như gói IP), LLC bổ sung thêm hai thành phần địa chỉ nào?",
    opts: [
      "Địa chỉ IP nguồn và địa chỉ IP đích",
      "Số hiệu cổng TCP nguồn và số hiệu cổng TCP đích",
      "DSAP (Destination Service Access Point) và SSAP (Source Service Access Point)",
      "Số thứ tự Frame và trường FCS"
    ],
    a: 2, calc: false, tag: "Tầng con LLC",
    exp: "Slide 6 Chương 3: LLC nhận PDU lớp mạng (như gói IP) và thêm hai thành phần địa chỉ của đặc tả 802.2: DSAP (điểm truy xuất dịch vụ đích) và SSAP (điểm truy xuất dịch vụ nguồn)."
  },
  {
    q: "Trong phân loại cơ chế điều khiển truy nhập tại tầng con MAC (slide 5 Chương 3), cặp phương pháp 'Roll Call Polling' và 'Hub Polling' thuộc nhóm cơ chế nào?",
    opts: [
      "Cơ chế truy nhập ngẫu nhiên (Random Access)",
      "Cơ chế dành sẵn kênh truyền với kỹ thuật điều khiển truy nhập phân tán",
      "Cơ chế dành sẵn kênh truyền với kỹ thuật điều khiển tập trung",
      "Cơ chế chuyển mạch gói ảo"
    ],
    a: 2, calc: false, tag: "Phân loại MAC",
    exp: "Slide 5 Chương 3 chia MAC thành 3 loại:\n- Dành sẵn kênh truyền với điều khiển TẬP TRUNG: Roll Call Polling (hỏi vòng tập trung) và Hub Polling (hỏi vòng bán tập trung).\n- Dành sẵn với điều khiển PHÂN TÁN: Token Passing (Token Ring, Token Bus).\n- Truy nhập NGẪU NHIÊN (Random Access)."
  },
  {
    q: "Phát biểu nào sau đây ĐÚNG về cáp đồng trục (Coaxial cable) theo slide 9–10 Chương 3?",
    opts: [
      "Cấu tạo gồm 4 lớp: lõi đồng, lớp cách điện, lớp vỏ lưới kim loại chống nhiễu và vỏ nhựa bọc ngoài; cáp RG-58 dùng cho Thinnet, RG-59 dùng cho truyền hình cáp",
      "Chỉ truyền được tín hiệu trong mạng hình sao ARCnet với tốc độ 100 Mbps",
      "Sử dụng lõi thủy tinh phản xạ ánh sáng để đạt băng thông 2 Gbps",
      "Cáp RG-58 là cáp đồng trục béo dùng cho Thicknet"
    ],
    a: 0, calc: false, tag: "Cáp đồng trục",
    exp: "Slide 9–10 Chương 3: Cáp đồng trục có băng thông từ 2,5 Mbps (ARCnet) đến 10 Mbps (Ethernet), cấu tạo gồm lõi đồng, lớp cách điện, vỏ lưới kim loại, vỏ nhựa ngoài; RG-58 dùng cho Thinnet, RG-59 dùng cho truyền hình cáp, RG-8/TCA-11 cho Thicknet, RG-62 cho ARCnet."
  },
  {
    q: "Trong ví dụ cáp STP dùng cho Token Ring ở slide 14–16, bộ thông số nào khớp với tốc độ Token Ring phổ biến, chiều dài đường cáp và loại đầu nối được mô tả?",
    opts: [
      "Tốc độ 10 Mbps, đầu nối RJ-45, khoảng cách tối đa 500 m",
      "16 Mbps, dưới 100 m, đầu nối D-sub 9 chân (thường gọi là DB-9)",
      "Tốc độ 2 Gbps, khoảng cách 2.000 m, đầu nối BNC",
      "Không có vỏ bọc kim loại, dùng chuẩn 10BaseT với khoảng cách 185 m"
    ],
    a: 1, calc: false, tag: "Thông số cáp STP",
    exp: "Bài giảng nêu 16 Mbps là tốc độ phổ biến của Token Ring trong ví dụ cáp STP, với chiều dài dưới 100 m. Đầu nối 9 chân thường gọi là DB-9 (chính xác theo kích thước vỏ là DE-9), thuộc họ D-sub. Các trị số trong ví dụ này không đại diện cho mọi hệ thống dùng cáp STP."
  },
  {
    q: "Với các cổng Ethernet 10/100 Mbps trong ví dụ ở slide 18–20, giả sử thiết bị không có Auto MDI-X. Những cặp thiết bị nào dùng dây bấm thẳng và những cặp nào dùng dây bấm chéo?",
    opts: [
      "Thẳng: PC–PC, Switch–Switch; Chéo: PC–Switch, Switch–Router",
      "Thẳng: PC–Switch, Switch–Router; Chéo: PC–PC, Switch–Switch, Router–Router, PC–Router",
      "Thẳng: PC–Router, Switch–Router; Chéo: PC–Switch, Hub–PC",
      "Tất cả mọi cặp kết nối có Switch đều phải dùng cáp chéo"
    ],
    a: 1, calc: false, tag: "Bấm cáp thẳng vs chéo",
    exp: "Bẫy rất hay nằm ở cặp PC–Router!\nSlide 18 Chương 3 liệt kê rõ:\n- Bấm chéo (A–B): PC–PC, Switch–Switch, Router–Router, PC–Router (vì PC và Router cùng dùng chân 1–2 để phát TX, 3–6 để thu RX!).\n- Bấm thẳng (A–A hoặc B–B): PC–Switch, Switch–Router."
  },
  {
    q: "Khi nối trực tiếp hai PC bằng Ethernet 10/100 Mbps theo sơ đồ ở slide 20, không dùng Auto MDI-X, cáp bấm chéo hoán đổi những cặp chân nào?",
    opts: [
      "Đổi cặp (1, 2) sang (4, 5) và (3, 6) sang (7, 8)",
      "Đổi cặp phát TX (chân 1, 2) ở đầu này sang cặp thu RX (chân 3, 6) ở đầu kia",
      "Đổi đảo tất cả 8 chân từ 1..8 thành 8..1",
      "Chỉ đổi duy nhất chân số 1 sang chân số 8"
    ],
    a: 1, calc: false, tag: "Sơ đồ chân Crossover",
    exp: "Sơ đồ slide 20 Chương 3: Chân 1 (TX+) nối sang 3 (RX+), chân 2 (TX-) nối sang 6 (RX-), chân 3 (RX+) nối sang 1 (TX+), chân 6 (RX-) nối sang 2 (TX-); các chân 4, 5, 7, 8 đi thẳng."
  },
  {
    q: "Loại cáp xoắn đôi nào có thêm 'lõi chữ thập (cross filler)' dọc theo chiều dài dây để giảm nhiễu, băng thông 250 MHz và hỗ trợ ứng dụng 10 Gigabit Ethernet ở khoảng cách 37 m (slide 23 Chương 3)?",
    opts: [
      "CAT. 5",
      "CAT. 5e",
      "CAT. 6",
      "CAT. 6a"
    ],
    a: 2, calc: false, tag: "Phân loại cáp CAT",
    exp: "Slide 22–23 Chương 3:\n- CAT. 5: 100 MHz, 10/100 Mbps.\n- CAT. 5e: hỗ trợ GigaEthernet.\n- CAT. 6: có lõi chữ thập (cross filler), 250 MHz, hỗ trợ 10 Gigabit Ethernet khoảng cách 37 m.\n- CAT. 6a: vỏ dày hơn, 500 MHz."
  },
  {
    q: "Trong cấu tạo 5 lớp của cáp quang (slide 25 Chương 3), lớp nào có nhiệm vụ 'bao bọc lõi, bảo vệ và phản xạ ánh sáng giữ tia sáng đi trong lõi', và lớp 'Thành phần tăng cường' làm từ chất liệu gì?",
    opts: [
      "Lớp Coating; thành phần tăng cường làm bằng đồng xoắn đôi",
      "Lớp Cladding; thành phần tăng cường làm bằng sợi Aramid (slide ghi Aramit)",
      "Lớp Outer Jacket; thành phần tăng cường bằng nhựa PVC",
      "Lớp Core; thành phần tăng cường bằng thủy tinh lỏng"
    ],
    a: 1, calc: false, tag: "Cấu tạo cáp quang",
    exp: "Slide 25 Chương 3 liệt kê từ trong ra ngoài:\n1. Lõi (Core): thủy tinh hoặc plastic truyền ánh sáng.\n2. Lớp phản xạ ánh sáng (Cladding): bao bọc lõi, phản xạ ánh sáng trong lõi.\n3. Lớp phủ (Coating): nhựa PVC chống bụi, ẩm, xước, giảm uốn cong.\n4. Thành phần tăng cường: sợi Aramid (slide ghi Aramit).\n5. Lớp vỏ ngoài (Outer Jacket)."
  },
  {
    q: "So sánh giữa cáp quang Single Mode (SM) và Multimode (MM) ở slide 26–27 Chương 3, phát biểu nào sau đây ĐÚNG?",
    opts: [
      "SM có đường kính lõi lớn hơn MM (50–62 micromet) và hoạt động ở bước sóng 850 nm, 1300 nm",
      "SM có lõi nhỏ (9 micromet), tia truyền song song trục, ít suy hao, hoạt động ở 1310 nm và 1550 nm; MM có lõi 50–62 micromet, hoạt động ở 850 nm và 1300 nm, khoảng cách < 5 km",
      "MM truyền được xa hơn SM nhờ dùng nguồn sáng LED công suất lớn",
      "Cả SM và MM đều chỉ hoạt động ở bước sóng 1550 nm"
    ],
    a: 1, calc: false, tag: "Single Mode vs Multimode",
    exp: "Slide 26–27 Chương 3:\n- Single Mode (SM): đường kính lõi nhỏ (9 µm), tia truyền song song trục, ít suy hao, bước sóng 1310 nm và 1550 nm.\n- Multimode (MM): lõi 50–62 µm, dùng LED/laser, bước sóng 850 nm và 1300 nm, khoảng cách truyền nhỏ hơn SM (< 5 km)."
  },
  {
    q: "Theo bảng 'Thống kê phương tiện hữu tuyến' tại slide 29 Chương 3, tiêu chí đánh giá nào là ĐÚNG?",
    opts: [
      "UTP: chiều dài tối đa 100 m, tốc độ 10–100 Mbps, lắp đặt Dễ, nhiễu Cao, giá thành Thấp nhất",
      "STP: chiều dài tối đa 185 m, nhiễu Cao, giá thành Cao nhất",
      "Thinnet: chiều dài tối đa 500 m, tốc độ 100 Mbps",
      "Fiber optics: chiều dài tối đa 2.000 m, lắp đặt Dễ, nhiễu Thấp"
    ],
    a: 0, calc: false, tag: "Bảng thống kê cáp (slide 29)",
    exp: "Bảng slide 29 Chương 3 ghi chính xác:\n- UTP: 100 m | 10–100 Mbps | Dễ | Nhiễu Cao | Giá Thấp nhất.\n- STP: 100 m | 16–500 Mbps | Khá dễ | Nhiễu Thấp | Giá Vừa phải.\n- Thinnet: 185 m | 10 Mbps | Dễ | Nhiễu Thấp | Giá Thấp.\n- Thicknet: 500 m | 10 Mbps | Khó | Nhiễu Thấp | Giá Cao.\n- Fiber optics: 2000 m | 2 Gbps | Khó | Nhiễu Không | Giá Đắt."
  },
  {
    q: "Chuẩn Wi-Fi nào ra mắt năm 2009, hỗ trợ MIMO trên băng tần 2,4 GHz hoặc 5 GHz và có tốc độ lớp vật lý lý thuyết tối đa 600 Mbps?",
    opts: [
      "802.11a",
      "802.11g",
      "802.11n",
      "802.11ac"
    ],
    a: 2, calc: false, tag: "Chuẩn Wi-Fi 802.11",
    exp: "802.11n hỗ trợ MIMO, nhiều luồng không gian và kênh rộng đến 40 MHz. Mốc 600 Mbps là tốc độ PHY lý thuyết với bốn luồng không gian, không phải thông lượng ứng dụng. Thiết bị có thể hỗ trợ một hoặc cả hai băng tần. Việc dùng đồng thời hai băng tần tùy thiết bị."
  },
  {
    q: "Trong phần Bluetooth của Chương 3, phiên bản Bluetooth Core nào giới thiệu LE 2M cho tốc độ lớp vật lý 2 Mb/s và LE Coded cho phạm vi xa hơn?",
    opts: [
      "Bluetooth Core 4.0",
      "Bluetooth Core 5.0",
      "Bluetooth Core 4.1",
      "Bluetooth Core 4.2"
    ],
    a: 1, calc: false, tag: "Các thế hệ Bluetooth",
    exp: "Bluetooth Core 5.0 giới thiệu LE 2M (2 Mb/s ở lớp vật lý) và LE Coded. LE Coded dùng mã sửa lỗi để tăng tầm hoạt động với tốc độ dữ liệu thấp hơn. Đây là hai chế độ khác nhau. Số liệu 50 Mbps ở slide 34–35 không phải tốc độ PHY của Bluetooth LE 5.0. Đối chiếu Bluetooth SIG, Exploring Bluetooth Core 5.0: Going the Distance."
  },
  {
    q: "Địa chỉ MAC trên mỗi card mạng NIC (slide 37 Chương 3) có độ dài bao nhiêu byte/bit và cấu trúc chia phần như thế nào?",
    opts: [
      "4 byte (32 bit): 2 byte mã mạng, 2 byte mã máy",
      "6 byte (48 bit): 3 byte đầu là mã số nhà sản xuất, 3 byte sau là số serial của card",
      "8 byte (64 bit): 4 byte nhà sản xuất, 4 byte serial",
      "6 byte (48 bit): thay đổi ngẫu nhiên mỗi lần khởi động máy"
    ],
    a: 1, calc: false, tag: "NIC & Địa chỉ MAC",
    exp: "Slide 37 Chương 3: Mỗi NIC có một mã duy nhất gọi là địa chỉ MAC dài 6 byte (48 bit), trong đó 3 byte đầu là mã số nhà sản xuất, 3 byte sau là số serial của card."
  },
  {
    q: "Điều kiện bắt buộc để sử dụng Bộ khuếch đại Repeater nối hai đoạn mạng (slide 40 Chương 3) là gì?",
    opts: [
      "Hai đoạn mạng phải có kiểu tô-pô hình học và loại cáp giống hệt nhau, giao thức có thể khác nhau",
      "Hai đoạn mạng chỉ cần có cùng giao thức mạng (giống nhau về kiểu frame dữ liệu), còn tô-pô mạng và kiểu kết nối cáp có thể khác nhau",
      "Hai đoạn mạng phải dùng khác giao thức để Repeater thực hiện chuyển đổi",
      "Repeater chỉ hoạt động ở tầng 3 (Network) để định tuyến giữa hai LAN"
    ],
    a: 1, calc: false, tag: "Repeater (Bẫy điều kiện)",
    exp: "Slide 40 Chương 3 ghi rất rõ: Repeater hoạt động tầng 1 OSI; 'Chỉ được dùng nối hai mạng có cùng giao thức mạng: các mạng giống nhau về kiểu frame dữ liệu nhưng có thể khác nhau về tô-pô mạng, kiểu kết nối cáp mạng'."
  },
  {
    q: "Tại sao việc dùng Hub (tầng 1) để kết nối các máy tính theo dạng hình sao vật lý vẫn dẫn đến 'khả năng xung đột' cao (slide 41–44 Chương 3)?",
    opts: [
      "Vì Hub hoạt động ở tầng 3 nên tra bảng định tuyến quá chậm",
      "Vì Hub không đọc dữ liệu/địa chỉ đích; nó nhận gói tin đến và khuếch đại phát tới TẤT CẢ các cổng khác (bản chất vẫn dùng chung một bus nội bộ)",
      "Vì Hub lưu toàn bộ frame vào bộ nhớ đệm và chỉ gửi 1 ngày 1 lần",
      "Vì Hub tự động chặn tất cả gói tin broadcast"
    ],
    a: 1, calc: false, tag: "Hoạt động & xung đột Hub",
    exp: "Slide 41–44 Chương 3: Hub hoạt động ở tầng 1, không đọc dữ liệu, không nhận biết nguồn/đích; khi nhận gói tin đến sẽ phát tới tất cả các thiết bị trên mạng (kể cả sơ đồ bus nội bộ ở slide 42, 44), khiến tất cả cổng dùng chung một miền xung đột."
  },
  {
    q: "Trong phân loại Hub theo khả năng (slide 46 Chương 3), loại Hub nào là Hub chủ động có thêm khả năng tạo gói tin thông báo hoạt động và quản lý từ xa qua SNMP, VLAN?",
    opts: [
      "Passive Hub (Hub thụ động)",
      "Active Hub thông thường",
      "Intelligent Hub (Hub thông minh)",
      "Stand alone Hub"
    ],
    a: 2, calc: false, tag: "Phân loại Hub",
    exp: "Slide 45–46 Chương 3:\n- Theo phần cứng: Hub đơn (Stand alone), Hub mô-đun (Modular, 4–14 khe/mô-đun), Hub phân tầng (Stackable).\n- Theo khả năng: Passive (chỉ kết nối, không khuếch đại), Active (khuếch đại & xử lý), Intelligent Hub (Active có thêm thông báo hoạt động và quản lý từ xa qua SNMP và VLAN)."
  },
  {
    q: "Phát biểu nào sau đây SAI khi nói về chức năng của Bridge (tầng 2) tại slide 47–49 Chương 3?",
    opts: [
      "Nằm ở tầng Data Link, dùng bảng Bridge Table ánh xạ địa chỉ MAC với Port",
      "Làm giảm lưu lượng truy cập trên các phân đoạn vì không gửi tất cả các gói tin sang phân đoạn khác",
      "Có thể đọc được địa chỉ IP của các thiết bị mạng để định tuyến",
      "Chuyển tất cả các tin nhắn broadcast trên mạng"
    ],
    a: 2, calc: false, tag: "Chức năng Bridge",
    exp: "Slide 48 Chương 3 liệt kê: Bridge nằm ở tầng Data Link, đọc được địa chỉ phần cứng (MAC), có thể từ chối gói từ mạng đặc biệt, chuyển tất cả broadcast, và KHÔNG THỂ đọc địa chỉ IP từ các thiết bị mạng!"
  },
  {
    q: "Một Switch đang có bảng CAM gồm: (MAC_A -> Port 1), (MAC_B -> Port 2), (MAC_C -> Port 3). Switch nhận được một frame từ Port 1 có địa chỉ MAC nguồn là MAC_A và MAC đích là MAC_D (chưa có trong bảng CAM). Theo giải thuật ở slide 54 Chương 3, Switch sẽ làm gì?",
    opts: [
      "Hủy bỏ frame vì không tìm thấy MAC_D trong bảng CAM",
      "Chỉ gửi frame ra Port 2",
      "Flood khung unicast chưa biết đích ra các cổng chuyển tiếp khác trong cùng VLAN, trừ cổng vào",
      "Gửi thông báo lỗi ICMP về cho MAC_A"
    ],
    a: 2, calc: false, tag: "Cơ chế chuyển tiếp Switch",
    exp: "Switch cập nhật hoặc làm mới mục MAC nguồn trên cổng vào. Khi MAC đích chưa có trong bảng CAM, switch flood khung ra các cổng chuyển tiếp còn lại trong cùng VLAN. Địa chỉ đích trong khung vẫn là địa chỉ unicast ban đầu."
  },
  {
    q: "Nếu trong tình huống trên, bảng CAM đã có (MAC_E -> Port 1) cùng trên một Hub nối vào Port 1 của Switch, và MAC_A (cũng ở Port 1) gửi frame tới MAC_E. Khi Switch nhận frame từ Port 1, Switch xử lý thế nào (slide 54)?",
    opts: [
      "Chuyển tiếp ngược frame trở lại Port 1",
      "Hủy bỏ (Drop) frame vì cổng ra == cổng vào",
      "Quảng bá frame ra tất cả các cổng Port 2, Port 3",
      "Xóa mục MAC_A khỏi bảng CAM"
    ],
    a: 1, calc: false, tag: "Lọc frame trên Switch",
    exp: "Theo đúng đoạn mã giả slide 54 Chương 3: Khi tìm thấy cổng ra == cổng vào (cả MAC nguồn và MAC đích đều cùng phía Port 1), Switch HỦY BỎ (drop) frame đó vì frame đã tự truyền đến đích trên nhánh Port 1 rồi, không cần đẩy qua Switch."
  },
  {
    q: "So sánh hai chế độ hoạt động của Switch tại slide 55 Chương 3: Khi nào BẮT BUỘC phải dùng 'Store and Forward Mode' thay vì 'Cut-through Mode'?",
    opts: [
      "Khi cần độ trễ nhỏ nhất có thể và không quan tâm lỗi frame",
      "Khi cần truyền dữ liệu tin cậy (kiểm tra lỗi toàn bộ frame) hoặc truyền giữa các port KHÁC tốc độ và khác chuẩn",
      "Khi tất cả các port đều chạy cùng tốc độ 100 Mbps và muốn bỏ qua kiểm tra lỗi",
      "Khi Switch muốn chuyển đổi sang làm việc ở tầng 1 như Hub"
    ],
    a: 1, calc: false, tag: "Cut-through vs Store & Forward",
    exp: "Slide 55 Chương 3:\n- Cut-through: chỉ đọc MAC đích rồi chuyển ngay → nhanh, trễ nhỏ; nhược điểm: không kiểm soát lỗi/lưu lượng, chỉ dùng cho Ethernet CÙNG tốc độ các port.\n- Store and Forward: đọc toàn bộ frame, kiểm tra lỗi rồi mới truyền → tin cậy hơn, truyền được giữa các port KHÁC tốc độ và khác chuẩn (nhưng trễ lớn hơn)."
  },
  {
    q: "Trong sơ đồ hoạt động của Modem trên đường dây điện thoại (slide 58 & 62 Chương 3), chức năng của khối DAC và ADC lần lượt là gì?",
    opts: [
      "DAC chuyển Analog -> Digital tại bên gửi; ADC chuyển Digital -> Analog tại bên nhận",
      "DAC chuyển Digital -> Analog để gửi qua đường dây điện thoại; ADC chuyển Analog -> Digital khi tín hiệu tới máy đích",
      "Cả DAC và ADC đều dùng để khuếch đại tín hiệu số nguyên bản lên đường dây điện thoại",
      "Modem chỉ dùng kỹ thuật biến đổi giao thức IP sang IPX"
    ],
    a: 1, calc: false, tag: "Nguyên lý Modem (DAC/ADC)",
    exp: "Slide 58 & 62 Chương 3: Đường dây điện thoại chỉ truyền tín hiệu tương tự (Analog), không truyền trực tiếp dữ liệu số (Digital). Do đó Modem tích hợp DAC (Digital-to-Analog Converter) ở chiều phát và ADC (Analog-to-Digital Converter) ở chiều thu."
  },
  {
    q: "Một Modem ADSL (router ADSL) có 2 chế độ hoạt động là 'Bridge' và 'Route' (slide 59 Chương 3). Sự khác nhau giữa chúng là:",
    opts: [
      "Ở chế độ Bridge, Modem ADSL thực hiện định tuyến động theo RIP; ở chế độ Route thì không định tuyến",
      "Ở chế độ Bridge, Modem ADSL không còn chức năng định tuyến mà chỉ kết thúc đường truyền ADSL; ở chế độ Route thì có hỗ trợ định tuyến tĩnh hoặc động (RIP)",
      "Ở chế độ Bridge dùng sóng vô tuyến, ở chế độ Route dùng cáp đồng trục",
      "Cả hai chế độ đều tắt chức năng điều chế/giải điều chế"
    ],
    a: 1, calc: false, tag: "Chế độ Modem ADSL",
    exp: "Slide 59 Chương 3: Modem ADSL có 2 chế độ:\n- Chế độ bridge: không còn chức năng định tuyến nữa, chỉ thực hiện chức năng kết thúc đường truyền ADSL.\n- Chế độ route: có hỗ trợ định tuyến (tĩnh hoặc động theo RIP)."
  },
  {
    q: "Trong các giao thức định tuyến động của Router được liệt kê tại slide 63 Chương 3, giao thức nào sử dụng thuật toán 'Trạng thái đường liên kết' (Link-State) thay vì 'Vectơ khoảng cách' (Distance-Vector)?",
    opts: [
      "RIP",
      "IGRP và EIGRP",
      "BGP",
      "OSPF"
    ],
    a: 3, calc: false, tag: "Định tuyến động Router",
    exp: "Slide 63 Chương 3 phân chia giao thức định tuyến động:\n- Vectơ khoảng cách: RIP, IGRP, EIGRP, BGP.\n- Trạng thái đường liên kết: OSPF."
  },
  {
    q: "Theo slide 66 Chương 3, hai chức năng chính (Routing, Forwarding) và các chức năng mở rộng của Router bao gồm yếu tố nào dưới đây? (Chọn phương án ĐÚNG nhất)",
    opts: [
      "Chuyển tiếp tất cả gói tin broadcast giữa các LAN để giữ đồng bộ",
      "Kiểm soát tắc nghẽn, QoS (độ tin cậy, độ trễ, jitter, băng thông), phân mảnh theo MTU, quản lý địa chỉ (NAT, DHCP, ACL, cấm broadcast, Firewall)",
      "Chỉ làm việc tại tầng 2 dựa trên địa chỉ MAC",
      "Chuyển đổi giao thức tầng 7 giữa TCP/IP và AppleTalk như Gateway"
    ],
    a: 1, calc: false, tag: "Chức năng Router",
    exp: "Slide 63–66 Chương 3: Router làm việc ở tầng 3 (dựa vào IP), thực hiện Routing & Forwarding, kiểm soát tắc nghẽn, QoS (độ tin cậy, độ trễ, jitter, băng thông), tách & ghép dữ liệu theo MTU, NAT, DHCP, ACL, CẤM broadcast (ngược với Switch/Bridge!)."
  },
  {
    q: "So sánh Gateway với Router theo slide 68 Chương 3, điểm khác biệt lớn nhất của Gateway là gì?",
    opts: [
      "Gateway hoạt động ở tầng 1 và 2 nên xử lý nhanh hơn Router",
      "Gateway hoạt động từ tầng 4 đến tầng 7, phức tạp và chậm hơn Router, dùng kết nối mạng không thuần nhất (vd chuyển TCP/IP sang IPX hay AppleTalk sang DECnet)",
      "Gateway chỉ dùng để nối hai mạng LAN cùng chuẩn Ethernet trong một phòng",
      "Gateway không thể kiểm soát luồng dữ liệu ra vào mạng"
    ],
    a: 1, calc: false, tag: "Gateway (slide 68)",
    exp: "Slide 68 Chương 3: Gateway thường dùng kết nối mạng không thuần nhất (chủ yếu LAN với mạng lớn bên ngoài chứ không dùng nối LAN–LAN), hoạt động từ tầng 4 -> 7, phức tạp và chậm hơn Router, chuyển gói tin giữa các giao thức khác nhau (TCP/IP <-> IPX, AppleTalk <-> DECnet)."
  },
  {
    q: "Một tường lửa chỉ lọc theo IP, cổng và trạng thái kết nối. Vì sao thư có tệp đính kèm độc hại vẫn có thể đi qua?",
    opts: [
      "Firewall chỉ chạy trên hệ điều hành Windows",
      "Một kết nối thư được phép có thể mang nội dung độc hại vì tường lửa này không phân tích tệp đính kèm.",
      "Firewall chỉ hoạt động ở tầng 1 nên không đọc được địa chỉ IP",
      "Firewall tự động cho phép tất cả kết nối từ bên ngoài đi vào"
    ],
    a: 1, calc: false, tag: "Hạn chế Firewall",
    exp: "Lọc IP, cổng và trạng thái kết nối quyết định luồng nào được đi qua. Để kiểm tra tệp đính kèm cần thêm chức năng phân tích nội dung, chẳng hạn cổng lọc thư hoặc hệ thống phát hiện mã độc. Câu hỏi xét đúng loại tường lửa được mô tả."
  },
  {
    q: "Xét phương pháp kiểm soát lỗi 'Kiểm tra chẵn lẻ' (Parity check - slide 74 Chương 3) theo quy ước bit chẵn lẻ = 0 nếu số lượng bit 1 là chẵn. Một ký tự 7 bit là 1011001 được gắn thêm bit chẵn lẻ thành chuỗi 8 bit nào? Và trường hợp nào ở nơi nhận KHÔNG phát hiện được lỗi?",
    opts: [
      "Thêm bit 0 thành 10110010; không phát hiện được khi tổng số bit bị đảo ngược là SỐ CHẴN (2, 4, 6...)",
      "Thêm bit 1 thành 10110011; không phát hiện được khi có đúng 1 bit bị đảo ngược",
      "Thêm bit 0 thành 10110010; không phát hiện được khi tổng số bit bị đảo ngược là SỐ LẺ",
      "Thêm bit 1 thành 10110011; phát hiện được mọi lỗi bất kể số lượng bit lỗi"
    ],
    a: 0, calc: true, tag: "Parity check",
    exp: "- Chuỗi 1011001 có 4 bit 1 (số lượng CHẴN) → theo quy tắc slide 74, bit chẵn lẻ thêm vào có giá trị 0 (để tổng số bit 1 giữ nguyên là chẵn) → 10110010.\n- Nếu trong khi truyền có tổng số bit bị đảo ngược là LẺ (1, 3, 5...) thì tính chẵn/lẻ đổi → phát hiện được lỗi.\n- Nếu tổng số bit bị đảo ngược là CHẴN (2, 4...) thì tính chẵn/lẻ KHÔNG đổi → KHÔNG phát hiện được lỗi!"
  },
  {
    q: "Áp dụng phương pháp kiểm tra dư thừa theo chiều dọc LRC / Checksum kết hợp VRC (mô tả ở slide 75 Chương 3, dùng quy ước parity chẵn: số bit 1 trong mỗi hàng/cột sau khi thêm bit kiểm tra phải là CHẴN). Cho khối 4 ký tự 4-bit truyền đi lần lượt là: 1010, 1100, 0110, 1001. Ký tự kiểm tra dọc LRC (4 bit theo từng vị trí bit 1..4) là:",
    opts: [
      "1001",
      "1101",
      "0110",
      "1011"
    ],
    a: 0, calc: true, tag: "Tính LRC / Checksum",
    exp: "Kiểm tra theo từng vị trí bit (cột 1 đến cột 4) của 4 ký tự (1010, 1100, 0110, 1001) theo bảng slide 75 (quy ước số bit 1 theo cột kể cả LRC là chẵn, tức XOR các ký tự):\n- Vị trí 1: 1, 1, 0, 1 -> có 3 bit 1 (lẻ) → LRC bit 1 = 1.\n- Vị trí 2: 0, 1, 1, 0 -> có 2 bit 1 (chẵn) → LRC bit 2 = 0.\n- Vị trí 3: 1, 0, 1, 0 -> có 2 bit 1 (chẵn) → LRC bit 3 = 0.\n- Vị trí 4: 0, 0, 0, 1 -> có 1 bit 1 (lẻ) → LRC bit 4 = 1.\n→ Ký tự kiểm tra dọc LRC là 1001! (Bạn có thể kiểm tra lại bằng cột: tổng bit 1 của mỗi vị trí giờ đều là 4, 2, 2, 2 — toàn số chẵn!)."
  },
  {
    q: "Trong bảng ví dụ VRC/LRC ở slide 75 Chương 3 (dòng các vị trí bit từ 1 đến 7 cho chuỗi ký tự A S C I I), bit VRC ở cuối mỗi cột được tính dựa trên điều gì?",
    opts: [
      "VRC tính parity cho từng ký tự. LRC tính parity cho từng vị trí bit trên toàn bộ khối ký tự.",
      "VRC kiểm tra theo chiều dọc, còn LRC chỉ kiểm tra ký tự đầu tiên",
      "Cả VRC và LRC đều sử dụng phép chia đa thức CRC-32",
      "VRC là địa chỉ IP, LRC là địa chỉ MAC"
    ],
    a: 0, calc: false, tag: "VRC vs LRC (slide 75)",
    exp: "Trên bảng slide 75, mỗi cột trình bày các bit của một ký tự. Hàng VRC ở cuối bảng ghi bit parity của từng ký tự. Cột LRC ghi kết quả theo từng hàng vị trí bit, tức cùng vị trí bit trên mọi ký tự."
  },
  {
    q: "Trong kỹ thuật tạo mã CRC (slide 76–78 Chương 3), nếu khung dữ liệu gốc M có độ dài k bit và phần kiểm tra FCS (R) có độ dài n bit, thì số chia P chọn trước phải có độ dài bao nhiêu bit (tương ứng đa thức sinh P(x) bậc mấy)?",
    opts: [
      "P có n bit (đa thức bậc n)",
      "P có n + 1 bit (đa thức bậc n)",
      "P có n - 1 bit (đa thức bậc n - 1)",
      "P có k + n bit (đa thức bậc k)"
    ],
    a: 1, calc: true, tag: "Độ dài số chia CRC",
    exp: "Slide 76, 78, 80, 81 Chương 3 nêu chính xác:\n- Khung kiểm tra F (hay R) dài n bit.\n- Số chia P có (n + 1) bit — tương ứng đa thức sinh bậc cao nhất là (n + 1) - 1 = n!\n(Ví dụ slide 79: R dài 5 bit → P dài 6 bit = 110101, bậc 5!)."
  },
  {
    q: "Thực hiện phép tính Modulo-2 theo quy tắc tại slide 77 Chương 3: Kết quả của phép tính (101101 + 110011) - 011010 trong hệ nhị phân Modulo-2 là:",
    opts: [
      "000100",
      "100100",
      "110100",
      "001100"
    ],
    a: 0, calc: true, tag: "Phép toán Modulo-2 (XOR)",
    exp: "Slide 77 & 82 Chương 3: Trong Modulo-2, phép cộng (+) và phép trừ (-) giống hệt nhau và đều là phép XOR không nhớ trên từng bit!\n- Bước 1: 101101 XOR 110011 = 011110.\n- Bước 2: 011110 XOR 011010 = 000100.\n(Không hề có nhớ bit sang trái như cộng/trừ số học thông thường!)."
  },
  {
    q: "Biểu diễn đa thức của dãy nhị phân 6 bit 110101 theo slide 80 Chương 3 là:",
    opts: [
      "x^6 + x^5 + x^3 + x",
      "x^5 + x^4 + x^2 + 1",
      "x^5 + x^3 + x^2 + 1",
      "x^5 + x^4 + x^3 + 1"
    ],
    a: 1, calc: true, tag: "Biểu diễn đa thức CRC",
    exp: "Slide 80 Chương 3: Số n bit có bậc cao nhất là n - 1.\nVới 110101 (6 bit, bậc từ 5 xuống 0):\n1*x^5 + 1*x^4 + 0*x^3 + 1*x^2 + 0*x^1 + 1*x^0 = x^5 + x^4 + x^2 + 1 (đây cũng chính là P(x) trong ví dụ slide 82!)."
  },
  {
    q: "Cho bản tin gốc M = 1101 (4 bit) và số chia P = 1011 (tương ứng đa thức sinh P(x) = x^3 + x + 1, n = 3). Hãy tính mã kiểm tra CRC (R gồm 3 bit) và khung tin phát đi T = 2^3 * M + R:",
    opts: [
      "R = 001; T = 1101001",
      "R = 101; T = 1101101",
      "R = 011; T = 1101011",
      "R = 000; T = 1101000"
    ],
    a: 0, calc: true, tag: "Tính mã CRC (R & T)",
    exp: "Giải chi tiết từng bước:\n1. P có 4 bit → n = 3 bit kiểm tra → dịch trái M thêm 3 số 0: 2^3 * M = 1101000.\n2. Chia Mod-2 (XOR) 1101000 cho 1011:\n   - 1101 XOR 1011 = 0110, hạ 0 -> 1100\n   - 1100 XOR 1011 = 0111, hạ 0 -> 1110\n   - 1110 XOR 1011 = 0101, hạ 0 -> 1010\n   - 1010 XOR 1011 = 0001.\n3. Vậy số dư 3 bit R = 001 → khung truyền T = 1101001.\n(Thử chia lại 1101001 cho 1011 ta được dư đúng bằng 0!)."
  },
  {
    q: "Cho dữ liệu M = 101011 và đa thức sinh P(x) = x^3 + x^2 + 1. Tìm số bit 0 cần thêm vào sau M trước khi chia và kết quả phần dư CRC (R):",
    opts: [
      "Thêm 4 bit 0; R = 0101",
      "Thêm 3 bit 0; R = 010",
      "Thêm 3 bit 0; R = 110",
      "Thêm 2 bit 0; R = 01"
    ],
    a: 2, calc: true, tag: "Tính CRC từ đa thức",
    exp: "- Đa thức P(x) = x^3 + x^2 + 1 có bậc cao nhất n = 3 → số chia P = 1101 (4 bit) và thêm đúng n = 3 bit 0 vào sau M để thành 101011000.\n- Chia Mod-2 (XOR) 101011000 cho 1101:\n  + 1010 XOR 1101 = 0111, hạ 1 -> 1111 XOR 1101 = 0010\n  + Hạ 1 -> 0101, hạ 0 -> 1010 XOR 1101 = 0111\n  + Hạ 0 -> 1110 XOR 1101 = 0011, hạ 0 -> 0110.\n→ Vậy phần dư 3 bit là R = 110.\n(Bẫy R = 010 là do nhầm P(x) sang x^3 + x + 1, tức 1011!)."
  },
  {
    q: "Máy thu nhận khung T = 101011110 và dùng đa thức sinh P(x) = x^3 + x^2 + 1, biểu diễn bằng 1101. Khi chia T cho 1101 theo modulo 2, số dư và kết luận là gì?",
    opts: [
      "110",
      "001",
      "000 (CRC không phát hiện lỗi)",
      "101"
    ],
    a: 2, calc: true, tag: "Kiểm tra CRC tại nơi thu",
    exp: "Kiểm tra phép chia 101011110 cho 1101:\n- 1010 XOR 1101 = 0111, hạ 1 -> 1111 XOR 1101 = 0010\n- Hạ 1 -> 0101, hạ 1 -> 1011 XOR 1101 = 0110\n- Hạ 1 -> 1101 XOR 1101 = 0000\n- Hạ 0 -> 0000 → Số dư bằng 000 (bằng 0).\nTheo slide 78 & 81: T(x)/P(x) = Q(x) + (1+1)R(x)/P(x) = Q(x), dư bằng 0 chứng tỏ không phát hiện lỗi!"
  },
  {
    q: "Một máy thu sử dụng đa thức sinh P = 1101 (n = 3) và nhận được khung dữ liệu T' = 1011011. Sau khi thực hiện phép chia Modulo-2 T' cho P, kết luận nào ĐÚNG?",
    opts: [
      "Số dư bằng 000 → khung dữ liệu hoàn toàn đúng",
      "Số dư bằng 111 (khác 0) → khung dữ liệu ĐÃ BỊ LỖI khi truyền",
      "Số dư bằng 010 (khác 0) → khung dữ liệu bị lỗi ở bit đầu tiên",
      "Không thể chia vì độ dài T' không chia hết cho 4"
    ],
    a: 1, calc: true, tag: "Phát hiện lỗi bằng CRC",
    exp: "Thực hiện phép chia Mod-2 1011011 cho 1101:\n- 1011 XOR 1101 = 0110\n- Hạ 0 -> 1100 XOR 1101 = 0001\n- Hạ 1 -> 0011, hạ 1 -> 0111 (không đủ bit bậc 3 để chia tiếp!).\n→ Số dư còn lại R = 111 khác 0 → máy thu kết luận khung dữ liệu có lỗi!"
  },
  {
    q: "Trong ví dụ giải sẵn ở slide 79 & 82 Chương 3: Với M = 1010001101 (10 bit) và P = 110101 (6 bit), giá trị phần dư R và khung phát đi T lần lượt là gì?",
    opts: [
      "R = 01110; T = 101000110101110",
      "R = 11010; T = 101000110111010",
      "R = 011101; T = 1010001101011101",
      "R = 00110; T = 101000110100110"
    ],
    a: 0, calc: true, tag: "Ví dụ CRC (slide 79 & 82)",
    exp: "Theo đúng slide 79 & 82 Chương 3:\n- P = 110101 (6 bit → bậc n = 5, ứng với P(x) = x^5 + x^4 + x^2 + 1).\n- Nhân M với 2^5 được 101000110100000, chia Mod-2 cho 110101 được thương Q = 1101010110 và dư 5 bit R = 01110 (ứng với đa thức R(x) = x^3 + x^2 + x).\n- Khung phát T = 101000110101110."
  },
  {
    q: "Một bạn sinh viên nhầm lẫn rằng để tạo mã CRC từ M = 1100 với đa thức P(x) = x^3 + x + 1 (P = 1011), cần thêm 4 số 0 vào sau M vì P có 4 bit. Nhận xét nào đúng?",
    opts: [
      "Đúng, số bit 0 thêm vào luôn bằng tổng số bit của P",
      "Sai, số bit 0 thêm vào bằng bậc cao nhất của P(x), tức là (số bit của P) - 1 = 3 bit 0",
      "Sai, phải thêm số bit 0 bằng số bit của M",
      "Sai, không thêm bit 0 nào mà chia trực tiếp M cho P"
    ],
    a: 1, calc: false, tag: "Bẫy số bit 0 trong CRC",
    exp: "Slide 76, 78 & 81 Chương 3: P có (n + 1) bit tương ứng đa thức bậc n, và số bit 0 dịch trái (cũng là độ dài khung kiểm tra R) bằng n = (độ dài P) - 1!"
  },
  {
    q: "Nối lần lượt PC-1 với switch-1, switch-1 với switch-2, switch-2 với router-1, và router-1 với PC-2. Mọi cổng đều là Ethernet 10/100 Mbps và không hỗ trợ Auto MDI-X. Theo quy tắc ở slide 18, cần bao nhiêu dây bấm thẳng và bao nhiêu dây bấm chéo?",
    opts: [
      "4 dây bấm thẳng, 0 dây bấm chéo",
      "2 dây bấm thẳng (PC1–Sw1, Sw2–R1) và 2 dây bấm chéo (Sw1–Sw2, R1–PC2)",
      "3 dây bấm thẳng và 1 dây bấm chéo (Sw1–Sw2)",
      "1 dây bấm thẳng và 3 dây bấm chéo"
    ],
    a: 1, calc: true, tag: "Bài toán chọn cáp mạng",
    exp: "Áp dụng đúng quy tắc slide 18 Chương 3:\n1. PC-1 <-> Switch-1: Cáp THẲNG.\n2. Switch-1 <-> Switch-2: Cáp CHÉO.\n3. Switch-2 <-> Router-1: Cáp THẲNG.\n4. Router-1 <-> PC-2: Cáp CHÉO.\n→ Tổng cộng: 2 dây bấm thẳng và 2 dây bấm chéo!"
  },
  {
    q: "So sánh hai loại cáp quang theo khoảng cách và bước sóng hoạt động (slide 26–27 Chương 3): Phát biểu nào sau đây SAI?",
    opts: [
      "Single Mode hoạt động ở bước sóng 1310 nm và 1550 nm",
      "Multimode hoạt động ở bước sóng 850 nm và 1300 nm",
      "Khoảng cách truyền của Multimode lớn hơn Single Mode (vượt xa 5 km)",
      "Multimode sử dụng nguồn sáng LED hoặc laser, dùng nhiều trong doanh nghiệp/cơ quan với khoảng cách < 5 km"
    ],
    a: 2, calc: false, tag: "Bẫy cáp quang SM vs MM",
    exp: "Slide 27 Chương 3 nêu rõ: Cáp quang Multimode có khoảng cách kết nối và truyền dẫn NHỎ HƠN Single Mode (khoảng cách truyền < 5 km)."
  },
  {
    q: "Xét câu hỏi so sánh thiết bị kết nối mạng: Thiết bị nào có thể hoạt động ở cả tầng 3, 4 hoặc 7 tùy loại (slide 70), và thiết bị nào hoạt động từ tầng 4 đến tầng 7 (slide 68)?",
    opts: [
      "Switch (tầng 3, 4, 7) và Router (tầng 4–7)",
      "Firewall (tầng 3, 4, 7 tùy loại) và Gateway (tầng 4–7)",
      "Bridge (tầng 3, 4, 7) và Repeater (tầng 4–7)",
      "Hub (tầng 3, 4, 7) và Modem (tầng 4–7)"
    ],
    a: 1, calc: false, tag: "Phân tầng thiết bị OSI",
    exp: "Tổng hợp phân tầng thiết bị trong Chương 3:\n- Tầng 1: Repeater, Hub\n- Tầng 2: Bridge, Switch (lớp 2)\n- Tầng 3: Router\n- Tầng 3, 4, 7 (tùy loại): Firewall (slide 70)\n- Tầng 4 -> 7: Gateway (slide 68)."
  },
  {
    q: "Tại sao Bridge làm giảm lưu lượng truy cập trên các đoạn mạng (slide 47–48) nhưng lại KHÔNG thể thay thế Router để cô lập bão broadcast giữa hai mạng lớn?",
    opts: [
      "Vì Bridge không thể học địa chỉ MAC",
      "Vì Bridge chuyển tất cả các tin nhắn broadcast trên mạng (trong khi Router cấm broadcast đi qua giữa các mạng)",
      "Vì Bridge chỉ hoạt động ở tầng 1 như Repeater",
      "Vì Bridge xóa mọi gói tin ngay khi đi qua"
    ],
    a: 1, calc: false, tag: "Bridge vs Router",
    exp: "Slide 48 Chương 3 ghi rõ về Bridge: 'Chuyển tất cả các tin nhắn broadcast trên mạng', trong khi slide 66 ghi Router có chức năng 'cấm broadcast'."
  },
  {
    q: "Theo sơ đồ mạng doanh nghiệp/Internet ở slide 72 Chương 3, để kết nối an toàn qua Internet giữa các chi nhánh (Branch), trung tâm dữ liệu (DC site) và trung tâm dự phòng (DR site), mô hình nào được ghi trực tiếp trên các liên kết trong sơ đồ?",
    opts: [
      "Kết nối trực tiếp bằng Hub thụ động",
      "VPN Site to Site (và VPN Remote user), đi qua Modem, WAN Router và Firewall",
      "Chỉ dùng Bluetooth 5.0",
      "Chỉ dùng cáp đồng trục Thinnet RG-58"
    ],
    a: 1, calc: false, tag: "Kiến trúc liên mạng (slide 72)",
    exp: "Sơ đồ slide 72 Chương 3 minh họa hệ thống liên mạng gồm DC site, DR site, Branch, SOHO kết nối qua Internet/WAN sử dụng Modem, WAN Router, Firewall, IPS, Core Switch với các đường hầm VPN Site to Site và VPN Remote user."
  },
  {
    q: "Một Switch có 8 cổng 100 Mbps và đang có 4 cặp máy tính truyền dữ liệu cho nhau đồng thời qua Switch (cặp 1–2, cặp 3–4, cặp 5–6, cặp 7–8). Theo sơ đồ slide 51 & 52 Chương 3 (Matrix-Switch), tốc độ mỗi luồng đạt được là bao nhiêu so với dùng Hub 100 Mbps?",
    opts: [
      "Switch: mỗi nút có băng thông riêng 100 Mbps; Hub: 8 máy dùng chung 100 Mbps và dễ xung đột",
      "Switch: 100/8 = 12,5 Mbps; Hub: 100 Mbps",
      "Cả Switch và Hub đều cho mỗi cặp 100 Mbps đồng thời",
      "Switch không cho phép 2 cặp truyền cùng lúc"
    ],
    a: 0, calc: false, tag: "Switch vs Hub (slide 51–52)",
    exp: "Slide 50–52 Chương 3 minh họa: Switch (Matrix-Switch) tạo các đường ghép cổng song song, cho phép nhiều thiết bị gửi cùng lúc với băng thông riêng ('Each node has 10/100 Mbps') và giảm thiểu va chạm; còn Hub phát tán ra tất cả cổng nên dùng chung miền xung đột và băng thông."
  },
  {
    q: "Trong các kỹ thuật điều chế cơ bản của Modem được nêu ở slide 58 Chương 3, cặp nào dưới đây liệt kê ĐẦY ĐỦ 3 kỹ thuật được nêu?",
    opts: [
      "Điều chế xung (PAM), Điều chế mã (PCM), Điều chế lượng tử",
      "Điều chế biến đổi biên độ (Amplitude Modulation), Điều chế pha (Phase Modulation), Điều chế tần số (Frequency Modulation)",
      "Điều chế 4B/5B, Điều chế 8B/6T, Điều chế Manchester",
      "Điều chế không đồng bộ, Điều chế đồng bộ, Điều chế trực tiếp"
    ],
    a: 1, calc: false, tag: "Kỹ thuật điều chế Modem",
    exp: "Slide 58 Chương 3 liệt kê 3 kỹ thuật điều chế cơ bản của Modem: Amplitude Modulation (biên độ), Phase Modulation (pha), Frequency Modulation (tần số)."
  },
  {
    q: "Tại slide 31–32 Chương 3 về các chuẩn Wi-Fi 802.11, lý do khiến chuẩn 802.11a (54 Mbps) tuy ra đời song song với 802.11b (11 Mbps) nhưng phạm vi ngắn hơn (40–100 m) và bị hạn chế trong nhà là gì?",
    opts: [
      "Vì 802.11a sử dụng băng tần 2,4 GHz quá đông đúc",
      "Vì 802.11a hoạt động ở băng tần 5 GHz, tín hiệu khó xuyên qua vách tường hơn",
      "Vì 802.11a không hỗ trợ mã hóa dữ liệu",
      "Vì 802.11a chỉ dùng cho Bluetooth"
    ],
    a: 1, calc: false, tag: "802.11a vs 802.11b/g",
    exp: "Slide 31 Chương 3 nêu rõ: Chuẩn 802.11a tốc độ 54 Mbps, băng tần 5 GHz, phạm vi 40–100 m và 'khó xuyên qua vách tường'; còn 802.11b và 802.11g dùng băng tần 2,4 GHz dễ bị nhiễu."
  },
  {
    q: "Mục 'Chất lượng dịch vụ trên mạng (QoS)' mà Router có thể kiểm soát (slide 66 Chương 3) bao gồm 4 thông số nào sau đây?",
    opts: [
      "MAC address, VLAN ID, checksum và Token",
      "Độ tin cậy, độ trễ, jitter và băng thông",
      "Chiều dài cáp, bước sóng quang, số khe cắm và chuẩn bấm dây",
      "Cú pháp, ngữ nghĩa, tốc độ xung nhịp CPU và dung lượng ổ cứng"
    ],
    a: 1, calc: false, tag: "QoS trên Router",
    exp: "Slide 66 Chương 3 ghi rõ: 'Kiểm soát chất lượng dịch vụ trên mạng (QoS), bao gồm: Độ tin cậy, độ trễ, jitter và băng thông'."
  },
  {
    q: "Đối với cáp xoắn đôi CAT. 6 và CAT. 6a (slide 23 Chương 3), phát biểu nào sau đây đúng?",
    opts: [
      "CAT. 6 chỉ có 2 cặp dây và băng thông 100 MHz",
      "CAT. 6 có 4 cặp dây với lõi chữ thập, băng thông 250 MHz (hỗ trợ 10 Gigabit Ethernet, 37 m); CAT. 6a có vỏ dày hơn, băng thông 500 MHz nhưng chưa phổ dụng do chi phí cao",
      "CAT. 6a có băng thông thấp hơn CAT. 6 nhưng rẻ hơn nhiều",
      "Cả CAT. 6 và CAT. 6a đều chỉ đạt tối đa 10 Mbps"
    ],
    a: 1, calc: false, tag: "CAT. 6 vs CAT. 6a",
    exp: "Slide 23 Chương 3 nêu đúng các thông số của CAT. 6 (250 MHz, lõi chữ thập cross filler, 10 Gigabit Ethernet khoảng cách 37 m) và CAT. 6a (500 MHz, vỏ bọc giáp hoặc nhựa dày hơn, chi phí cao)."
  },
  {
    q: "Trong phân loại cáp UTP từ Loại 1 đến Loại 5 (slide 17 Chương 3), cáp UTP loại nào được dùng cho tốc độ truyền dữ liệu 10 Mbps và loại nào cho 100 Mbps?",
    opts: [
      "Loại 1: 10 Mbps; Loại 3: 100 Mbps",
      "Loại 3: 10 Mbps; Loại 5: 100 Mbps",
      "Loại 2: 10 Mbps; Loại 4: 100 Mbps",
      "Loại 3: 16 Mbps; Loại 4: 100 Mbps"
    ],
    a: 1, calc: false, tag: "Phân loại UTP 1–5",
    exp: "Slide 17 Chương 3:\n- Loại 1: truyền âm thanh, < 4 Mbps.\n- Loại 2: 4 dây xoắn đôi, 4 Mbps.\n- Loại 3: truyền dữ liệu 10 Mbps.\n- Loại 4: truyền dữ liệu 16 Mbps.\n- Loại 5: truyền tốc độ 100 Mbps."
  },
  {
    q: "Trong mạng nội bộ LAN (slide 84 Chương 3), phạm vi hoạt động và tầng làm việc của các thiết bị kết nối mạng LAN được xác định như thế nào?",
    opts: [
      "Phạm vi hàng trăm km; hoạt động ở tầng Vận chuyển của OSI",
      "Bán kính dưới vài km; làm việc từ tầng liên kết dữ liệu xuống tầng vật lý (OSI) — tức tầng truy nhập mạng (TCP/IP)",
      "Bán kính không giới hạn; làm việc từ tầng 4 đến tầng 7 của OSI",
      "Chỉ kết nối bằng vệ tinh; làm việc ở tầng Ứng dụng"
    ],
    a: 1, calc: false, tag: "Đặc điểm cơ bản LAN",
    exp: "Slide 84 Chương 3: Mạng nội bộ hoạt động trong khu vực nhỏ bán kính dưới vài km; thiết bị kết nối mạng làm việc từ tầng liên kết dữ liệu xuống tầng vật lý (OSI), tương ứng tầng truy nhập mạng (TCP/IP)."
  },
  {
    q: "Trong tô-pô tuyến tính (BUS - slide 86–89 Chương 3), thiết bị 'Terminator' đặt ở hai đầu đường truyền chính có tác dụng gì?",
    opts: [
      "Khuếch đại tín hiệu để truyền xa hơn 5.000 m",
      "Thu tín hiệu ở hai đầu cuối, tránh hiện tượng phản xạ/dội tín hiệu ngược lại trên Bus",
      "Phân chia mạng LAN thành nhiều VLAN độc lập",
      "Cấp phát địa chỉ IP động cho các trạm trên Bus"
    ],
    a: 1, calc: false, tag: "Tô-pô Bus & Terminator",
    exp: "Slide 86 Chương 3: Đường truyền chính (Bus) được giới hạn bởi hai đầu nối (terminator). Terminator có tác dụng thu tín hiệu, tránh dội lại trên Bus (nếu thiếu terminator hoặc đứt cáp backbone sẽ gây ảnh hưởng toàn mạng)."
  },
  {
    q: "Nhược điểm nào sau đây thuộc về Tô-pô vòng (RING) mà KHÔNG phải của Tô-pô Bus (slide 89–91 Chương 3)?",
    opts: [
      "Chi phí thực hiện thấp nhất trong cả 3 kiểu tô-pô",
      "Đòi hỏi giao thức truy nhập mạng phức tạp hơn mạng hình sao và chi phí thực hiện cao hơn hình trạng Bus thậm chí cả Star",
      "Hiệu năng giảm mạnh ngay lập tức chỉ vì dùng cáp đồng trục không có repeater",
      "Mỗi máy có quyền truy cập khác nhau tùy vị trí gần đầu nối"
    ],
    a: 1, calc: false, tag: "Tô-pô Ring vs Bus/Star",
    exp: "Slide 90–91 Chương 3: Tô-pô Ring có ưu điểm là phát triển hệ thống không tác động đáng kể đến hiệu năng và tất cả máy có quyền truy cập như nhau; hạn chế là chi phí thực hiện cao hơn Bus và cả Star, đòi hỏi giao thức truy nhập phức tạp hơn Star, và khi một máy sự cố có thể ảnh hưởng máy khác."
  },
  {
    q: "Trong Tô-pô hình sao (STAR - slide 92 Chương 3), vai trò của thiết bị trung tâm (Hub, Switch, Router) là gì?",
    opts: [
      "Chuyển tiếp tín hiệu theo một vòng tròn đơn chiều cố định",
      "Thực hiện việc 'bắt tay' giữa các trạm cần trao đổi thông tin với nhau, thiết lập các liên kết điểm–điểm",
      "Chỉ cho phép 1 trạm duy nhất cắm vào mạng tại một thời điểm",
      "Bắt buộc dùng đầu nối BNC chữ T và hai terminator ở hai đầu"
    ],
    a: 1, calc: false, tag: "Tô-pô Star",
    exp: "Slide 92 Chương 3: Trong tô-pô hình sao, tất cả trạm nối vào thiết bị trung tâm (Hub, Switch, Router); vai trò của thiết bị trung tâm là thực hiện việc 'bắt tay' giữa các trạm cần trao đổi thông tin, thiết lập các liên kết điểm–điểm."
  },
  {
    q: "Tại sao cơ chế lắng nghe đường truyền cơ bản của CSMA (Carrier Sense Multiple Access) vẫn KHÔNG ngăn chặn được hoàn toàn việc hai NIC truyền tải cùng một lúc (slide 95 Chương 3)?",
    opts: [
      "Vì NIC không bao giờ kiểm tra đường truyền trước khi gửi",
      "Vì do độ trễ lan truyền, hai NIC có thể cùng lắng nghe thấy môi trường đang nhàn rỗi tại cùng thời điểm, cùng kết luận không ai dùng và cùng truyền dẫn đến xung đột",
      "Vì CSMA chỉ cho phép truyền vào khung giờ cố định",
      "Vì thẻ bài (token) bị mất trên đường truyền"
    ],
    a: 1, calc: false, tag: "Xung đột trong CSMA",
    exp: "Slide 95 Chương 3: Nếu hai NIC đồng thời chuẩn bị truyền, cả hai cùng thấy môi trường truyền nhàn rỗi → kết luận không có NIC nào đang sử dụng → cả hai cùng truyền và xảy ra xung đột!"
  },
  {
    q: "Sự khác biệt giữa 3 giải thuật lắng nghe đường truyền của CSMA tại slide 98 Chương 3 là gì?",
    opts: [
      "Non-persistent: rút lui đợi thời gian ngẫu nhiên rồi nghe lại; 1-persistent: nghe liên tục đến khi rỗi thì truyền với xác suất 1; p-persistent: nghe đến khi rỗi thì truyền với xác suất p (0 < p < 1)",
      "Non-persistent: truyền ngay lập tức dù đường truyền đang bận; 1-persistent: chỉ truyền 1 bit rồi dừng",
      "p-persistent: truyền với xác suất luôn lớn hơn 1",
      "Cả 3 giải thuật đều hoàn toàn giống hệt nhau về xác suất truyền"
    ],
    a: 0, calc: false, tag: "Các biến thể CSMA",
    exp: "Slide 98 Chương 3 định nghĩa chính xác cả 3 giải thuật:\n- Non-persistent (không kiên trì): tạm rút lui chờ thời gian ngẫu nhiên rồi mới nghe lại.\n- 1-persistent (1-kiên trì): tiếp tục nghe đến khi rỗi thì truyền với xác suất = 1.\n- p-persistent (p-kiên trì): tiếp tục nghe đến khi rỗi thì truyền với xác suất p xác định trước (0 < p < 1)."
  },
  {
    q: "Trong cải tiến CSMA/CD — LWT (Listen While Talk - nghe trong khi nói, slide 99 Chương 3), khi một trạm đang truyền mà phát hiện thấy xung đột thì hành động tiếp theo của nó là gì?",
    opts: [
      "Cố truyền nốt toàn bộ phần dữ liệu còn lại của frame rồi mới dừng",
      "Ngừng ngay việc truyền dữ liệu, nhưng vẫn tiếp tục gửi sóng mang thêm một thời gian nữa để đảm bảo tất cả các trạm trên mạng đều nghe được sự kiện xung đột, rồi chờ ngẫu nhiên để thử lại",
      "Ngắt nguồn điện card mạng và xóa bảng MAC",
      "Phát thẻ bài (Token) ra toàn bộ mạng"
    ],
    a: 1, calc: false, tag: "CSMA/CD (LWT)",
    exp: "Slide 99 Chương 3: Trong LWT (Listen While Talk), khi phát hiện xung đột, trạm ngừng ngay việc truyền dữ liệu, tiếp tục gửi sóng mang (tín hiệu jam) thêm một khoảng thời gian để mọi trạm khác đều nhận biết xung đột, sau đó đợi thời gian ngẫu nhiên rồi thử truyền lại."
  },
  {
    q: "Điểm khác biệt cốt lõi giữa phương thức 'Token Bus' (slide 100–101) và 'Token Ring' (slide 102) là gì?",
    opts: [
      "Token Bus dùng vòng logic thiết lập trên đường truyền vật lý dạng Bus; Token Ring để thẻ bài lưu chuyển trực tiếp theo vòng vật lý (hoặc vòng logic trong MAU)",
      "Token Bus không sử dụng thẻ bài (Token)",
      "Token Ring cho phép hai trạm truyền đồng thời không cần chờ thẻ bài",
      "Token Bus chỉ chạy trên cáp quang"
    ],
    a: 0, calc: false, tag: "Token Bus vs Token Ring",
    exp: "Slide 100–102 Chương 3: Token Bus lưu chuyển thẻ bài trên một vòng logic thiết lập bởi các trạm nối vào đường truyền Bus vật lý (slide 101); còn Token Ring cho thẻ bài lưu chuyển theo vòng vật lý (không cần thiết lập vòng logic giữa các trạm bus)."
  },
  {
    q: "Theo sơ đồ truyền tin Token Ring ở slide 102–103 Chương 3, khi trạm nguồn A gửi dữ liệu cho trạm đích C trên vòng A -> B -> C -> D -> A, trạm nào có quyền giải phóng thẻ bài (đổi thẻ bài từ 'bận' về 'rỗi' và xóa dữ liệu)?",
    opts: [
      "Trạm đích C giải phóng ngay sau khi đọc xong dữ liệu",
      "Trạm trung gian B giải phóng sau khi chuyển tiếp",
      "Trạm nguồn A giải phóng sau khi nhận lại dữ liệu cùng báo nhận từ C quay về hết một vòng",
      "Trạm Active Monitor tự động xóa ngay khi C vừa nhận"
    ],
    a: 2, calc: false, tag: "Cơ chế Token Ring (slide 103)",
    exp: "Slide 102–103 Chương 3 nêu rất rõ: A lấy free token -> đổi thành busy token + data -> C sao dữ liệu dành cho nó và chuyển tiếp dữ liệu cùng thẻ bài kèm thông tin báo nhận hướng về trạm nguồn A -> A nhận lại dữ liệu cùng thẻ bài quay về, đổi trạng thái thẻ bài thành 'rỗi' (free) và xóa dữ liệu đã truyền!"
  },
  {
    q: "Trong cơ chế bảo trì tự động của mạng Token Ring (slide 105 Chương 3), máy nào được bầu làm 'Active Monitor' để giám sát vòng và thiết lập lại vòng khi bị đứt/lỗi?",
    opts: [
      "Máy tính khởi động muộn nhất trên vòng",
      "Máy có địa chỉ MAC thấp nhất",
      "Máy có địa chỉ MAC cao nhất",
      "Máy có dung lượng RAM lớn nhất"
    ],
    a: 2, calc: false, tag: "Active Monitor Token Ring",
    exp: "Slide 105 Chương 3: 'Bắt đầu token ring, các máy sẽ quyết định máy nào được giữ thẻ bài (trở thành Active Monitor) → địa chỉ MAC cao nhất sẽ được giữ'. Mỗi máy cũng biết địa chỉ máy hàng xóm gần nhất đang hoạt động để phát hiện và cô lập sự cố."
  },
  {
    q: "Khi so sánh giao thức CSMA/CD với các phương pháp dùng thẻ bài (Token Bus / Token Ring) tại slide 106 Chương 3, nhận định nào sau đây ĐÚNG?",
    opts: [
      "CSMA/CD phức tạp hơn nhiều so với dùng thẻ bài",
      "Độ phức tạp của phương pháp dùng thẻ bài lớn hơn nhiều so với CSMA/CD, và khi tải thấp/bình thường một trạm có thể phải đợi lâu mới đến lượt nhận thẻ bài",
      "Phương pháp dùng thẻ bài không cần bất kỳ thông tin điều khiển nào",
      "CSMA/CD hoàn toàn không bao giờ xảy ra xung đột"
    ],
    a: 1, calc: false, tag: "So sánh CSMA/CD vs Token",
    exp: "Slide 106 Chương 3: Độ phức tạp của phương pháp dùng thẻ bài lớn hơn nhiều so với CSMA/CD (những việc trạm phải làm trong CSMA/CD đơn giản hơn), và hiệu quả dùng thẻ bài không cao trong điều kiện tải do một trạm phải đợi khá lâu mới đến lượt."
  },
  {
    q: "Trong họ chuẩn IEEE 802 (slide 108 Chương 3), bộ ba chuẩn nào lần lượt đặc tả cho: (1) Mạng LAN Ethernet, (2) LAN Token Bus và (3) LAN Token Ring?",
    opts: [
      "802.2, 802.3, 802.4",
      "802.3, 802.4, 802.5",
      "802.3, 802.5, 802.6",
      "802.1, 802.4, 802.11"
    ],
    a: 1, calc: false, tag: "Họ chuẩn IEEE 802",
    exp: "Slide 108 Chương 3:\n- IEEE 802.1: Kiến trúc, kết nối, quản trị LAN.\n- IEEE 802.2: Tầng dịch vụ giao thức (LLC).\n- IEEE 802.3: Ethernet.\n- IEEE 802.4: Token Bus.\n- IEEE 802.5: Token Ring.\n- IEEE 802.6: MAN.\n- IEEE 802.11: Wireless LAN."
  },
  {
    q: "Chuẩn IEEE 802.6 và IEEE 802.10 trong danh sách họ chuẩn 802 (slide 108 Chương 3) lần lượt đặc tả về vấn đề gì?",
    opts: [
      "802.6: Mạng không dây WLAN; 802.10: Cáp TV",
      "802.6: Mạng tốc độ cao kết nối nhiều LAN trong một đô thị (Mạng MAN); 802.10: An toàn thông tin trong các mạng LAN có khả năng liên tác",
      "802.6: Token Ring; 802.10: 100VG-AnyLAN",
      "802.6: Tích hợp dữ liệu và tiếng nói; 802.10: Quản trị mạng"
    ],
    a: 1, calc: false, tag: "Chuẩn 802.6 & 802.10",
    exp: "Slide 108 Chương 3:\n- 802.6: Mạng MAN (kết nối nhiều LAN ở đô thị).\n- 802.9: Tích hợp dữ liệu và tiếng nói.\n- 802.10: An toàn thông tin trong các mạng LAN có khả năng liên tác.\n- 802.12: 100VG-AnyLAN (100BASE-VG).\n- 802.14: Truyền dữ liệu qua cáp TV."
  },
  {
    q: "Theo 'Quy tắc 5-4-3' trong thiết kế mạng Ethernet (slide 109 Chương 3), phát biểu nào sau đây DIỄN GIẢI ĐÚNG ý nghĩa của các con số 5, 4 và 3?",
    opts: [
      "Tối đa 5 trạm làm việc, 4 Switch và 3 Router",
      "Không quá 5 đoạn mạng (segment), không quá 4 Repeater giữa 2 trạm bất kỳ, và không quá 3 đoạn mạng có trạm làm việc (2 đoạn còn lại là đoạn liên kết)",
      "Tối đa 5 Router, 4 đoạn liên kết và 3 Repeater",
      "Tối đa 5 Repeater, 4 đoạn mạng có trạm làm việc và 3 đoạn liên kết"
    ],
    a: 1, calc: false, tag: "Quy tắc 5-4-3",
    exp: "Slide 109 Chương 3 nêu đúng Quy tắc 5-4-3:\n- 5: Không được có quá 5 đoạn mạng.\n- 4: Không được có quá 4 repeater giữa hai trạm làm việc bất kỳ.\n- 3: Không được có quá 3 đoạn mạng có trạm làm việc (các đoạn không có trạm gọi là các đoạn liên kết)."
  },
  {
    q: "Một kỹ sư nối 4 đoạn cáp đồng trục có gắn máy tính làm việc theo chuỗi liên tiếp bằng 3 bộ Repeater để truyền Ethernet 10 Mbps. Thiết kế này có hợp lệ theo Quy tắc 5-4-3 không?",
    opts: [
      "Hợp lệ, vì tổng số đoạn mạng là 4 (≤ 5) và số repeater là 3 (≤ 4)",
      "VI PHẠM quy tắc 5-4-3, vì có tới 4 đoạn mạng có trạm làm việc (vượt quá giới hạn tối đa 3 đoạn mạng có trạm làm việc)",
      "Hợp lệ nếu thay Repeater bằng Hub thụ động",
      "Chỉ vi phạm nếu số trạm trên mỗi đoạn lớn hơn 10"
    ],
    a: 1, calc: true, tag: "Áp dụng quy tắc 5-4-3",
    exp: "Bẫy rất hay khi kiểm tra quy tắc 5-4-3!\nNhiều bạn chỉ nhìn thấy 4 đoạn (≤ 5) và 3 repeater (≤ 4) nên tưởng hợp lệ, nhưng quên mất điều kiện thứ 3: 'Không được có quá 3 đoạn mạng CÓ TRẠM LÀM VIỆC'! Cả 4 đoạn đều gắn máy tính → 4 > 3 → VI PHẠM!"
  },
  {
    q: "Áp dụng chuẩn 10BASE-5 (slide 111–112 Chương 3), hãy chọn thông số CHÍNH XÁC nhất cho chuẩn này:",
    opts: [
      "Cáp đồng trục mỏng 50 Ohm, max 185 m/đoạn, max 30 trạm/đoạn, chiều dài mạng tối đa 1.555 m",
      "Cáp đồng trục béo 50 Ohm, terminator 50 Ohm, max 500 m/đoạn, max 100 trạm/đoạn, khoảng cách giữa các trạm ≥ 2,5 m, cáp AUI max 50 m, chiều dài mạng tối đa 2.500 m",
      "Cáp xoắn đôi UTP, RJ45, max 100 m/đoạn",
      "Cáp đồng trục béo 75 Ohm, max 500 m/đoạn, khoảng cách giữa các trạm ≥ 0,5 m"
    ],
    a: 1, calc: false, tag: "Chuẩn 10BASE-5",
    exp: "Bảng thông số slide 111–112 Chương 3 cho 10BASE-5:\n- Cáp đồng trục béo 50 Ohm, hai đầu có Terminator 50 Ohm.\n- Tốc độ 10 Mbps, chiều dài đoạn 500 m, tối đa 100 trạm/đoạn, khoảng cách giữa các trạm ≥ 2,5 m.\n- Cáp AUI từ trạm đến trục chung tối đa 50 m.\n- Tổng đoạn kết nối 1.000 m, tổng trạm + repeater ≤ 1.024.\n- Chiều dài tối đa mạng = 3 * 500 + 1.000 = 2.500 m."
  },
  {
    q: "Dùng mô hình ở slide 111 cho tuyến 10BASE-5: ba đoạn có trạm, mỗi đoạn dài tối đa 500 m và cho phép 100 trạm theo giả định của bài, cùng hai đoạn liên kết tổng cộng 1.000 m. Theo các giới hạn này, chiều dài tuyến và tổng số trạm tối đa là bao nhiêu?",
    opts: [
      "Chiều dài 1.555 m; tối đa 90 trạm",
      "2.500 m và 300 trạm",
      "Chiều dài 3.500 m; tối đa 1.024 trạm",
      "Chiều dài 2.500 m; tối đa 100 trạm"
    ],
    a: 1, calc: true, tag: "Tính toán mạng 10BASE-5",
    exp: "Ba đoạn có trạm đóng góp tối đa 3 × 500 = 1.500 m. Cộng hai đoạn liên kết dài tổng cộng 1.000 m được 2.500 m. Theo giả định 100 trạm trên mỗi đoạn có trạm, số trạm là 3 × 100 = 300."
  },
  {
    q: "Một đoạn mạng 10BASE-2 (slide 113–114 Chương 3) dài 185 m cần gắn các máy tính cách đều nhau dọc theo cáp đồng trục mỏng 50 Ohm. Theo quy định khoảng cách tối thiểu giữa hai trạm và giới hạn số trạm trên 1 segment, tối đa gắn được bao nhiêu trạm trên đoạn cáp này?",
    opts: [
      "370 trạm (vì 185 / 0,5 = 370)",
      "30 trạm (bị giới hạn tối đa 30 trạm/segment)",
      "100 trạm",
      "37 trạm (vì truyền thông tốt cách tối thiểu 5 m)"
    ],
    a: 1, calc: true, tag: "Bẫy giới hạn 10BASE-2",
    exp: "Bẫy lấy chiều dài chia khoảng cách tối thiểu!\nSlide 113–114 nêu 2 điều kiện ĐỒNG THỜI cho 10BASE-2:\n1. Khoảng cách giữa hai trạm ≥ 0,5 m (truyền thông tốt cách tối thiểu 5 m).\n2. Số trạm tối đa trên mỗi segment CHỈ LÀ 30 trạm!\n(Dù 185 / 0,5 = 370 khoảng nhưng không được phép vượt quá 30 trạm/segment; ngay cả đặt cách 5 m thì 185/5 + 1 = 38 vị trí vẫn bị chặn ở mức 30 trạm)."
  },
  {
    q: "Trong mô hình ở slide 114, một tuyến Ethernet dùng ba đoạn 10BASE-2 có trạm, mỗi đoạn dài 185 m, và hai đoạn liên kết có tổng chiều dài 1.000 m. Tổng chiều dài tuyến là bao nhiêu?",
    opts: [
      "555 m",
      "1.555 m",
      "2.500 m",
      "1.370 m"
    ],
    a: 1, calc: true, tag: "Tính chiều dài 10BASE-2",
    exp: "Ba đoạn 10BASE-2 có trạm dài 3 × 185 = 555 m. Cộng 1.000 m của hai đoạn liên kết cho 1.555 m. Bài dùng 1.000 m làm dữ kiện tổng của các đoạn liên kết. Giới hạn của từng đoạn 10BASE-2 là 185 m."
  },
  {
    q: "Một mạng LAN theo chuẩn 10BASE-T sử dụng cáp UTP bấm đầu RJ-45 nối 24 máy tính về một thiết bị trung tâm là Hub 24 cổng (slide 115–116 Chương 3). Về mặt vật lý và mặt logic, tô-pô của mạng này lần lượt là:",
    opts: [
      "Vật lý: Bus; Logic: Sao (Star)",
      "Vật lý: Sao (Star); Logic: vẫn là Bus (vì bản chất Hub là Repeater nhiều cổng)",
      "Vật lý: Vòng (Ring); Logic: Vòng (Ring)",
      "Cả vật lý và logic đều hoàn toàn là điểm-điểm không dùng chung môi trường"
    ],
    a: 1, calc: false, tag: "Bẫy tô-pô 10BASE-T",
    exp: "Slide 115 Chương 3 nhấn mạnh điểm rất hay bị nhầm này: 'Về mặt vật lý (hình thức) tô-pô của mạng có dạng hình sao; Tuy nhiên về bản chất HUB là một loại Repeater nhiều cổng vì vậy về mặt logic, mạng theo chuẩn 10BASE-T vẫn là mạng dạng BUS'."
  },
  {
    q: "Theo bảng so sánh 3 chuẩn Ethernet 10 Mbps (IEEE 802.3) ở slide 116 Chương 3, thông số nào sau đây ĐÚNG với 10BASE-T?",
    opts: [
      "Độ dài cáp tối đa 185 m/segment; số thực thể = 30 host",
      "Độ dài cáp tối đa 100 m kể từ HUB; số các thực thể truyền thông phụ thuộc vào số cổng của HUB",
      "Độ dài cáp tối đa 500 m kể từ HUB; dùng cáp đồng trục",
      "Tốc độ 100 Mb/s"
    ],
    a: 1, calc: false, tag: "Bảng Ethernet 802.3 (slide 116)",
    exp: "Bảng slide 116 Chương 3: 10BASE-T dùng cáp UTP, tốc độ 10 Mb/s, độ dài cáp tối đa 100 m kể từ HUB, số các thực thể truyền thông = số cổng của HUB."
  },
  {
    q: "Trong nhóm chuẩn Fast Ethernet (100 Mbps - slide 117 Chương 3), chuẩn nào sử dụng 4 đôi dây UTP Cat-3 hoặc Cat-5, dùng kỹ thuật mã hóa 8B/6T và CHỈ hoạt động bán song công?",
    opts: [
      "100BASE-TX",
      "100BASE-FX",
      "100BASE-T4",
      "1000BASE-T"
    ],
    a: 2, calc: false, tag: "Fast Ethernet (slide 117)",
    exp: "Slide 117 Chương 3 phân biệt 3 chuẩn Fast Ethernet:\n- 100BASE-T4: 4 đôi UTP Cat-3/Cat-5, mã hóa 8B/6T, bán song công.\n- 100BASE-TX: 2 đôi UTP Cat-5 hoặc STP, mã hóa 4B/5B, song công.\n- 100BASE-FX: đôi cáp quang đa mode, mã hóa 4B/5B, cả song công và bán song công."
  },
  {
    q: "Ghép đúng tốc độ và môi trường truyền của ba nhóm chuẩn Ethernet IEEE 802.3z, 802.3ae và 802.3ab.",
    opts: [
      "802.3z (1000BASE-LX, SX, CX) tốc độ 10 Gbps; 802.3ae tốc độ 1 Gbps",
      "802.3z (1 Gbps: LX, SX cáp quang và CX đồng bọc kim); 802.3ae (lên đến 10 Gbps qua sợi quang); 802.3ab (1 Gbps trên cáp đồng 1000BASE-T)",
      "802.3ab là Gigabit Ethernet qua cáp sợi quang 10 Gbps",
      "1000BASE-CX sử dụng cáp quang đơn mode"
    ],
    a: 1, calc: false, tag: "Gigabit Ethernet (slide 118)",
    exp: "IEEE 802.3z quy định các biến thể 1 Gbps như 1000BASE-LX/SX (cáp quang) và 1000BASE-CX (cáp đồng có che chắn). IEEE 802.3ae định nghĩa 10 Gigabit Ethernet với các giao diện quang. IEEE 802.3ab định nghĩa 1000BASE-T, 1 Gbps trên cáp xoắn đôi."
  },
  {
    q: "Trong mạng Token Ring (IEEE 802.5) sử dụng thiết bị tập trung nhiều cổng MAU (Multistation Access Unit - slide 119–122 Chương 3), kiến trúc vật lý và logic bên trong MAU như thế nào?",
    opts: [
      "Vật lý hình Bus, logic hình Sao",
      "Vật lý hình Sao (Physical Star nối về MAU), Logic hình Vòng (Logical Ring bên trong MAU qua các cổng Ring-in/Ring-out)",
      "Cả vật lý và logic đều dùng cáp đồng trục Thicknet",
      "Mỗi MAU chỉ nối được 1 máy tính duy nhất"
    ],
    a: 1, calc: false, tag: "MAU trong Token Ring",
    exp: "Hình minh họa slide 120–121 Chương 3 chỉ rõ: Bên ngoài các trạm nối vào MAU tạo thành Physical Star Topology, nhưng bên trong MAU (và giữa các MAU qua cổng Ring-in / Ring-out) tạo thành Logical Ring Topology!"
  },
  {
    q: "Theo hình slide 122 Chương 3, mạng Token Ring thường sử dụng hai loại đầu nối nào?",
    opts: [
      "Đầu nối BNC và đầu nối AUI",
      "Type 1 IBM connector hoặc Type 3 RJ-45 connector",
      "Đầu nối DB-25 và đầu nối SC quang",
      "Đầu nối USB và HDMI"
    ],
    a: 1, calc: false, tag: "Đầu nối Token Ring",
    exp: "Slide 122 Chương 3 ghi rõ trên hình: 'Token Ring networks use two types of connectors: Type 1 IBM connectors or Type 3 RJ-45 connectors'."
  },
  {
    q: "Trong cấu trúc khung Token Ring Frame (slide 123–124 Chương 3), trường kiểm soát lỗi FCS (Frame Check Sequence, 4 byte = 32 bit CRC) bảo vệ cho NHỮNG TRƯỜNG NÀO trong khung?",
    opts: [
      "Tất cả mọi trường từ SD, AC đến ED và FS",
      "Chỉ bảo vệ 4 trường: FC, DA, SA và Data",
      "Chỉ bảo vệ trường Data, bỏ qua địa chỉ DA và SA",
      "Chỉ bảo vệ SD và AC"
    ],
    a: 1, calc: false, tag: "Token Ring Frame (slide 124)",
    exp: "Bẫy chi tiết rất hay từ slide 124 Chương 3!\nSlide 124 ghi nguyên văn: 'FCS = Frame Check Sequence (4 bytes): kiểm soát lỗi CRC 32 bit cho các vùng FC, DA, SA, và Data'. (Không bao gồm SD, AC, ED và FS!)."
  },
  {
    q: "Tính tổng kích thước phần tiêu đề và kết thúc (không tính Data Field) của một Token Ring Frame khi dùng địa chỉ MAC chuẩn 48 bit (6 byte) cho cả DA và SA theo slide 123–124 Chương 3 (bao gồm cả FS 1 byte ở slide 124):",
    opts: [
      "18 byte",
      "21 byte",
      "14 byte",
      "26 byte"
    ],
    a: 1, calc: true, tag: "Kích thước Token Ring Frame",
    exp: "Cộng từng trường từ slide 124 Chương 3:\n- SD (1 B) + AC (1 B) + FC (1 B) = 3 B\n- DA (48 bit = 6 B) + SA (48 bit = 6 B) = 12 B\n- FCS (4 B) + ED (1 B) + FS (1 B) = 6 B\n→ Tổng overhead = 3 + 12 + 6 = 21 byte! (Lưu ý trên hình slide 123 có thể lược FS còn 20 B; đáp án 21 B khớp bảng liệt kê đầy đủ tại slide 124 gồm cả FS 1 byte)."
  },
  {
    q: "Trong kỹ thuật FDDI (Fiber Distributed Data Interface - slide 125–129 Chương 3), phát biểu nào sau đây SAI?",
    opts: [
      "Dùng tô-pô dạng vòng kép với đôi cáp sợi quang",
      "Chiều dài tối đa của vòng là 100 km (hoặc 200 km khi vòng kép chuyển thành vòng đơn — wrapped)",
      "Đưa ra 4 kiểu kết nối gồm SAS, DAS, SAC và DAC",
      "Sử dụng phương thức truy nhập ngẫu nhiên CSMA/CD không dùng thẻ bài"
    ],
    a: 3, calc: false, tag: "Kỹ thuật FDDI",
    exp: "Slide 125–126 Chương 3: FDDI dùng tô-pô vòng kép sợi quang, dài tối đa 100 km (200 km wrapped), 4 kiểu kết nối (SAS, DAS, SAC, DAC), và sử dụng cơ chế thẻ bài (Token) với 2 vòng mạng chứ KHÔNG dùng CSMA/CD!"
  },
  {
    q: "Trong bảng so sánh FDDI, Ethernet và Token Ring 802.5 tại slide 128 Chương 3, hàng nào sau đây khớp ĐÚNG các thông số trên slide?",
    opts: [
      "Tốc độ tối đa: FDDI 100 Mbps | Ethernet 10 Mbps | Token Ring 4 hoặc 16 Mbps",
      "Kích thước gói tin tối đa: FDDI 1.518 bytes | Ethernet 4.500 bytes | Token Ring 1.500 bytes",
      "Số node mạng tối đa: FDDI 1.024 | Ethernet 500 | Token Ring 255",
      "Khoảng cách tối đa giữa hai node: FDDI 500 m | Ethernet 2 km | Token Ring 300 m"
    ],
    a: 0, calc: false, tag: "Bảng so sánh slide 128",
    exp: "Bảng slide 128 Chương 3:\n- Tốc độ max: FDDI 100 Mbps | Ethernet 10 Mbps | Token Ring 4 hoặc 16 Mbps.\n- Gói tin max: FDDI 4.500 B | Ethernet 1.518 B | Token Ring 4.500 B (4M) hoặc 18.000 B (16M).\n- Chiều dài max: FDDI 100 km (200 km wrapped) | Ethernet < 2,5 km | Token Ring < 42 km.\n- K/c giữa 2 node: FDDI 2 km | Ethernet 500 m | Token Ring 300 m.\n- Số node max: FDDI 500 | Ethernet 1.024 | Token Ring 255."
  },
  {
    q: "Cần truyền 90.000 byte dữ liệu. Giả sử trong bài này mỗi khung mang tối đa 4.500 byte dữ liệu trên FDDI hoặc 1.500 byte trên Ethernet. Số khung tối thiểu theo từng trường hợp là bao nhiêu?",
    opts: [
      "FDDI: 20 khung. Ethernet: 60 khung.",
      "FDDI: 20 khung. Ethernet: 59 khung.",
      "FDDI: 21 khung. Ethernet: 60 khung.",
      "FDDI: 60 khung. Ethernet: 20 khung."
    ],
    a: 0, calc: true, tag: "So sánh kích thước gói FDDI/Ethernet",
    exp: "Chia tổng dữ liệu cho dung lượng dữ liệu mỗi khung và làm tròn lên nếu còn dư. FDDI: 90.000/4.500 = 20 khung. Ethernet: 90.000/1.500 = 60 khung. Với Ethernet, 1.518 byte là kích thước cả khung khi có 1.500 byte dữ liệu và 18 byte tiêu đề/đuôi. Giới hạn FDDI 4.500 byte dữ liệu là giả định của bài."
  },
  {
    q: "Theo định nghĩa ở slide 132 Chương 3, Mạng LAN ảo (VLAN - Virtual Local Area Network) là gì và thiết bị nào trực tiếp đóng vai trò tạo ra các miền quảng bá của VLAN?",
    opts: [
      "Là một kết nối WAN qua vệ tinh do Modem tạo ra",
      "Là một miền quảng bá (Broadcast domain) được tạo bởi Switch, cho phép tạo nhiều mạng LAN độc lập trên cùng một hạ tầng vật lý",
      "Là một miền xung đột (Collision domain) do Hub tạo ra",
      "Là một phương thức mã hóa không dây của Wi-Fi 802.11ac"
    ],
    a: 1, calc: false, tag: "Khái niệm VLAN",
    exp: "Slide 132 Chương 3: VLAN là một miền quảng bá được tạo bởi Switch. VLAN cho phép tạo ra các mạng LAN độc lập trên cùng một kiến trúc hạ tầng, giúp giảm thiểu vùng quảng bá và thuận lợi quản lý LAN lớn."
  },
  {
    q: "Slide 133 Chương 3 chỉ ra 4 vấn đề xảy ra trong một mạng LAN phẳng (chưa chia VLAN). Vấn đề nào KHÔNG nằm trong 4 vấn đề đó?",
    opts: [
      "Miền quảng bá lớn (nhiều gói quảng bá làm giảm hiệu suất)",
      "Vấn đề bảo mật (người dùng thấy người dùng khác trong mạng phẳng)",
      "Vấn đề băng thông và cân bằng tải (mạng phẳng lớp 2 không thực hiện định tuyến trên nhiều đường đi)",
      "Mất hoàn toàn khả năng kết nối Internet nếu thiếu cáp đồng trục"
    ],
    a: 3, calc: false, tag: "Vấn đề mạng phẳng (slide 133)",
    exp: "Slide 133 Chương 3 liệt kê 4 vấn đề của mạng phẳng: (1) Miền quảng bá lớn, (2) Vấn đề bảo mật, (3) Vấn đề băng thông (mở rộng Campus lớp 2), (4) Vấn đề cân bằng tải (Load Balancing — mạng phẳng không định tuyến trên nhiều đường đi)."
  },
  {
    q: "Trong một Switch mặc định chưa cấu hình chia VLAN (slide 136 Chương 3), tất cả các cổng của Switch được gắn vào VLAN mặc định số hiệu nào?",
    opts: [
      "VLAN 0",
      "VLAN 1",
      "VLAN 10",
      "VLAN 255"
    ],
    a: 1, calc: false, tag: "Phân loại VLAN",
    exp: "Slide 136 Chương 3 (mục Port-based VLAN): 'Mỗi cổng của Switch được gắn với một VLAN xác định (mặc định là VLAN 1), do vậy bất cứ thiết bị host nào gắn vào cổng đó đều thuộc một VLAN nào đó'."
  },
  {
    q: "So sánh 3 cách cấu hình phân loại VLAN tại slide 136 Chương 3: Tại sao 'MAC address based VLAN' ít được sử dụng trong thực tế hơn so với 'Port-based VLAN'?",
    opts: [
      "Vì MAC address based VLAN không cho phép cắm dây cáp vào Switch",
      "Vì có nhiều bất tiện trong việc quản lý khi phải gán/đánh dấu từng địa chỉ MAC với một VLAN xác định",
      "Vì địa chỉ MAC không tồn tại trên card mạng",
      "Vì Port-based VLAN chạy ở tầng 7"
    ],
    a: 1, calc: false, tag: "Port-based vs MAC-based VLAN",
    exp: "Slide 136 Chương 3: Port-based VLAN là cách cấu hình đơn giản và phổ biến; MAC address based VLAN ít được sử dụng do có nhiều bất tiện trong việc quản lý (mỗi địa chỉ MAC phải đánh dấu với một VLAN xác định); còn Protocol-based VLAN dùng địa chỉ logic/IP thay thế cho MAC."
  },
  {
    q: "Theo sơ đồ slide 134 Chương 3, một tòa nhà 3 tầng có các phòng IT (VLAN 2: 10.0.2.0/24), HR (VLAN 3: 10.0.3.0/24) và Sales (VLAN 4: 10.0.4.0/24). Một máy phòng IT ở tầng 1 muốn gửi dữ liệu sang một máy phòng Sales ở tầng 3. Dữ liệu bắt buộc phải đi qua thiết bị loại nào để giao tiếp được giữa VLAN 2 và VLAN 4?",
    opts: [
      "Chỉ cần đi qua Hub tầng 1",
      "Chỉ cần đi qua Switch tầng 2 thông thường (lớp 2)",
      "Phải đi qua thiết bị định tuyến lớp 3 (Router hoặc Multilayer Switch)",
      "Không thể giao tiếp được bằng bất kỳ thiết bị nào"
    ],
    a: 2, calc: false, tag: "Định tuyến giữa các VLAN",
    exp: "Slide 135 & 137 Chương 3: Các thiết bị ở các VLAN khác nhau không thể truy nhập trực tiếp vào nhau ở lớp 2. Để vận chuyển dữ liệu giữa các VLAN, PHẢI sử dụng thiết bị định tuyến lớp 3 (hình slide 134 cũng vẽ Router ở đáy và slide 137 nêu 3 giải pháp lớp 3)."
  },
  {
    q: "Theo slide 137 Chương 3, ba giải pháp (A, B, C) dùng để định tuyến giữa các VLAN (Inter-VLAN Routing) bao gồm những mô hình nào?",
    opts: [
      "A: Hub nối nối tiếp; B: Bridge; C: Repeater",
      "A: inter-VLAN Router (nhiều đường kết nối riêng cho từng VLAN); B: 'router-on-a-stick' (qua đường Trunk); C: Multilayer Switch",
      "A: Token Ring; B: Token Bus; C: FDDI",
      "A: Modem ADSL; B: Firewall; C: Gateway"
    ],
    a: 1, calc: false, tag: "3 giải pháp Inter-VLAN",
    exp: "Hình 3.55a, 3.55b, 3.55c tại slide 137 Chương 3 trình bày 3 giải pháp lớp 3 định tuyến giữa các VLAN:\n- A: inter-VLAN Router (mỗi VLAN một cổng/link riêng tới Router).\n- B: 'router-on-a-stick' (các VLAN 1, 2, 3 đi chung một đường Trunk tới Router).\n- C: Multilayer Switch (Switch lớp 3 tích hợp định tuyến)."
  },
  {
    q: "Nếu dùng giải pháp B ('router-on-a-stick' trên slide 137) cho 5 VLAN trên một Switch nối lên Router qua 1 đường Trunk 100 Mbps song công, so với giải pháp A (5 đường kết nối 100 Mbps riêng biệt từ Switch lên Router), nhược điểm băng thông tiềm ẩn của 'router-on-a-stick' là gì?",
    opts: [
      "Không có đường Trunk nào truyền được VLAN 1",
      "Lưu lượng liên VLAN giữa tất cả 5 VLAN đều phải đi qua đi lại trên cùng một liên kết Trunk vật lý duy nhất nên dễ nghẽn cổ chai hơn so với dùng nhiều link riêng hoặc Multilayer Switch",
      "router-on-a-stick chỉ hoạt động với địa chỉ MAC, không dùng IP",
      "Phải dùng 5 Router vật lý rời nhau"
    ],
    a: 1, calc: false, tag: "Phân tích router-on-a-stick",
    exp: "Trên sơ đồ slide 137, giải pháp B gom tất cả VLANs 1, 2, 3 qua duy nhất 1 liên kết Trunk lên Router (lưu lượng từ VLAN này sang VLAN kia phải đi lên Router rồi quay ngược xuống trên cùng 1 đường Trunk), trong khi giải pháp A tách từng cổng/đường riêng và C dùng Multilayer Switch chuyển mạch/định tuyến nội bộ tốc độ cao."
  },
  {
    q: "Trong quy trình 5 bước thiết kế và xây dựng mạng LAN ở slide 139 Chương 3, thứ tự đúng từ đầu đến cuối là:",
    opts: [
      "Xây dựng giải pháp -> Khảo sát & phân tích yêu cầu -> Triển khai -> Kiểm thử -> Bảo trì",
      "Khảo sát và phân tích yêu cầu hệ thống -> Xây dựng giải pháp -> Triển khai mạng -> Kiểm thử mạng -> Bảo trì hệ thống",
      "Triển khai mạng -> Khảo sát -> Xây dựng giải pháp -> Bảo trì -> Kiểm thử",
      "Kiểm thử -> Khảo sát -> Triển khai -> Xây dựng giải pháp -> Bảo trì"
    ],
    a: 1, calc: false, tag: "Quy trình thiết kế LAN",
    exp: "Slide 139 Chương 3 liệt kê đúng trình tự 5 giai đoạn: (1) Khảo sát và phân tích yêu cầu hệ thống -> (2) Xây dựng giải pháp -> (3) Triển khai mạng -> (4) Kiểm thử mạng -> (5) Bảo trì hệ thống."
  },
  {
    q: "Theo slide 140 Chương 3, câu hỏi nào thuộc 'Bước 2: Phân tích yêu cầu' chứ KHÔNG phải 'Bước 1: Thu thập yêu cầu của khách hàng'?",
    opts: [
      "Thiết lập mạng để làm gì? Sử dụng nó cho mục đích gì?",
      "Các máy tính nào sẽ được nối mạng? Nhu cầu mở rộng là gì?",
      "Những người nào sẽ được sử dụng mạng, mức độ sử dụng ra sao?",
      "Mô hình mạng là gì (Workgroup hay Client/Server), mức độ yêu cầu an toàn mạng, các dịch vụ mạng cần có và ràng buộc băng thông tối thiểu?"
    ],
    a: 3, calc: false, tag: "Bước 1 vs Bước 2 thiết kế LAN",
    exp: "Slide 140 Chương 3 phân rạch ròi:\n- Bước 1 (Thu thập yêu cầu khách hàng): mục đích thiết lập mạng, các máy tính nối mạng, người sử dụng & mức độ sử dụng, nhu cầu mở rộng.\n- Bước 2 (Phân tích yêu cầu): dịch vụ mạng cần có (file, máy in, web, mail, Internet), mô hình mạng (Workgroup hay Client/Server), mức độ an toàn mạng, ràng buộc băng thông tối thiểu."
  },
  {
    q: "Một mạng Ethernet 10BASE-5 có 3 phân đoạn có trạm (dài lần lượt 400 m, 450 m, 500 m) được nối với nhau bằng 2 đoạn liên kết không có trạm (dài lần lượt 400 m và 450 m) thông qua các Repeater. Thiết kế này có hợp lệ theo chuẩn 10BASE-5 và Quy tắc 5-4-3 không?",
    opts: [
      "Không hợp lệ vì tổng chiều dài toàn mạng là 2.200 m vượt quá 1.555 m",
      "Hợp lệ: có 5 đoạn (≤ 5), 4 repeater (≤ 4), 3 đoạn có trạm (≤ 3), mỗi đoạn ≤ 500 m, tổng đoạn liên kết = 850 m (≤ 1.000 m), tổng mạng = 2.200 m (≤ 2.500 m)",
      "Không hợp lệ vì mỗi đoạn liên kết chỉ được tối đa 185 m",
      "Không hợp lệ vì thiếu Switch lớp 3"
    ],
    a: 1, calc: true, tag: "Kiểm tra thiết kế 10BASE-5",
    exp: "Kiểm tra từng điều kiện từ slide 109 & 111:\n- Tổng số đoạn: 3 + 2 = 5 đoạn (đạt ≤ 5).\n- Số Repeater để nối 5 đoạn thẳng hàng: 4 Repeater (đạt ≤ 4).\n- Số đoạn có trạm: 3 (đạt ≤ 3).\n- Chiều dài từng đoạn có trạm: 400, 450, 500 m (đạt ≤ 500 m).\n- Tổng đoạn liên kết: 400 + 450 = 850 m (đạt ≤ 1.000 m).\n- Tổng toàn mạng: 400 + 450 + 500 + 850 = 2.200 m (đạt ≤ 2.500 m).\n→ Thiết kế hoàn toàn HỢP LỆ!"
  },
  {
    q: "Trong 10BASE-5, một cáp AUI nối NIC với bộ thu phát (transceiver) gắn trên cáp đồng trục. Cáp AUI dài tối đa bao nhiêu và hai vị trí gắn transceiver trên cáp trục phải cách nhau ít nhất bao nhiêu?",
    opts: [
      "Cáp AUI tối đa 50 m. Hai transceiver cách nhau ít nhất 2,5 m.",
      "Cáp AUI tối đa 100 m. Hai transceiver cách nhau ít nhất 0,5 m.",
      "Cáp AUI tối đa 185 m. Hai transceiver cách nhau ít nhất 5 m.",
      "Cáp AUI tối đa 10 m. Hai transceiver cách nhau ít nhất 1 m."
    ],
    a: 0, calc: true, tag: "Thông số AUI của 10BASE-5",
    exp: "Giới hạn 50 m áp dụng cho cáp AUI từ NIC đến transceiver. Mốc 2,5 m là khoảng cách tối thiểu giữa hai vị trí gắn transceiver trên cáp đồng trục 10BASE-5, theo slide 111–112."
  },
  {
    q: "Để phân biệt nhanh: Kỹ thuật mã hóa đường truyền nào được sử dụng bởi 100BASE-TX và 100BASE-FX so với 100BASE-T4 (slide 117 Chương 3)?",
    opts: [
      "100BASE-TX và 100BASE-FX dùng 8B/6T; 100BASE-T4 dùng 4B/5B",
      "100BASE-TX và 100BASE-FX dùng 4B/5B; 100BASE-T4 dùng 8B/6T",
      "Cả ba đều dùng mã hóa Manchester",
      "100BASE-FX không sử dụng kỹ thuật mã hóa vì truyền bằng ánh sáng"
    ],
    a: 1, calc: false, tag: "Mã hóa Fast Ethernet",
    exp: "Slide 117 Chương 3:\n- 100BASE-TX và 100BASE-FX: kỹ thuật mã hóa 4B/5B.\n- 100BASE-T4: kỹ thuật mã hóa 8B/6T."
  },
  {
    q: "Trong các kiểu kết nối của mạng FDDI (slide 125 Chương 3), thiết bị nào được trang bị HAI cổng (port) và kết nối vào CẢ HAI vòng mạng (vòng kép)?",
    opts: [
      "SAS (Single Attachment Station)",
      "SAC (Single Attachment Concentrator)",
      "DAS (Dual Attachment Station) và DAC (Dual Attachment Concentrator)",
      "Chỉ có SAS mới nối vào cả hai vòng"
    ],
    a: 2, calc: false, tag: "Kết nối SAS/DAS/SAC/DAC",
    exp: "Slide 125 Chương 3: FDDI có 4 kiểu kết nối: SAS (trạm kết nối đơn — 1 vòng qua bộ tập trung), DAS (trạm kết nối kép — 2 port nối cả 2 vòng), SAC (bộ tập trung kết nối đơn), DAC (bộ tập trung kết nối kép)."
  },
  {
    q: "Nếu một mạng vòng kép FDDI có tổng chu vi vòng chính là 80 km bị đứt cả hai sợi quang tại một vị trí giữa hai node kế tiếp nhau, khi cơ chế tự phục hồi quấn vòng (wrapping) biến vòng kép thành vòng đơn nối tiếp nhau, tổng chiều dài vòng đơn tạo thành xấp xỉ bao nhiêu và có vượt giới hạn 200 km ở slide 125 không?",
    opts: [
      "40 km — hợp lệ",
      "160 km — vẫn hợp lệ (≤ 200 km khi vòng kép chuyển thành vòng đơn)",
      "240 km — vi phạm giới hạn 200 km",
      "80 km — không đổi"
    ],
    a: 1, calc: true, tag: "Cơ chế Wrap của FDDI",
    exp: "Slide 125 & 128 Chương 3: Chiều dài tối đa của vòng kép là 100 km, và khi vòng kép chuyển thành vòng đơn (wrapped) chiều dài tối đa là 200 km!\nKhi một vòng kép 80 km phải gập đôi 2 vòng thành 1 vòng đơn liên hoàn: 2 * 80 = 160 km ≤ 200 km → hoàn toàn hợp lệ!"
  },
  {
    q: "Trong mạng Token Bus (ví dụ sơ đồ slide 101 Chương 3): Các trạm A, B, C, D, E, F, G, H cùng gắn vật lý lên một đường Bus, nhưng vòng logic thẻ bài chỉ kết nối tuần tự A -> B -> C -> D -> F -> G -> H -> A (bỏ qua trạm E). Điều gì xảy ra với trạm E?",
    opts: [
      "Trạm E vẫn gửi dữ liệu bất cứ lúc nào mà không cần thẻ bài",
      "Trạm E không nằm trong vòng logic nên không nhận được thẻ bài để giành quyền phát lên Bus (chỉ nghe hoặc không tham gia vòng)",
      "Trạm E tự động trở thành Active Monitor",
      "Đường truyền vật lý Bus bị đứt tại E"
    ],
    a: 1, calc: false, tag: "Vòng logic Token Bus (slide 101)",
    exp: "Sơ đồ slide 101 Chương 3 minh họa rất rõ: Đường truyền vật lý nối tất cả các trạm (A..H), nhưng Vòng logic (đường nét đứt có mũi tên) đi từ H -> B -> C -> D -> F -> G -> H (bỏ qua trạm không tham gia vòng logic — ví dụ trạm không có nhu cầu hoặc chưa gia nhập vòng logic)."
  },
  {
    q: "Trong cách nhóm trường của khung Token Ring ở slide 124, SFS ở đầu khung và EFS ở cuối khung lần lượt bao gồm những trường nào?",
    opts: [
      "SFS gồm DA và SA; EFS gồm FCS và Data",
      "SFS gồm SD (Starting Delimiter) và AC (Access Control); EFS gồm ED (Ending Delimiter) và FS (Frame Status)",
      "SFS gồm FC và SD; EFS gồm AC và FS",
      "SFS chỉ có 1 bit; EFS chỉ có 1 bit"
    ],
    a: 1, calc: false, tag: "SFS & EFS Token Ring",
    exp: "Slide 124 Chương 3:\n- SFS (Start Frame Sequence) bao gồm SD (1 byte) và AC (1 byte).\n- EFS (End-of-Frame Sequence) bao gồm ED (1 byte) và FS (1 byte)."
  },
  {
    q: "Chuẩn nào trong họ IEEE 802 (slide 108 Chương 3) đặc tả mạng cục bộ tốc độ 100 Mbps bởi AT&T, IBM và HP còn gọi là 100 VG-AnyLAN hay 100BASE-VG?",
    opts: [
      "IEEE 802.9",
      "IEEE 802.11",
      "IEEE 802.12",
      "IEEE 802.14"
    ],
    a: 2, calc: false, tag: "Chuẩn IEEE 802.12",
    exp: "Slide 108 Chương 3: IEEE 802.12 là chuẩn đặc tả mạng cục bộ bởi AT&T, IBM và HP, gọi là 100 VG - AnyLAN hay 100BASE-VG."
  },
  {
    q: "Nếu so sánh một Switch 24 cổng chia thành 3 VLAN độc lập (mỗi VLAN gồm 8 cổng) với một Switch 24 cổng mặc định (cả 24 cổng nằm trong VLAN 1), số lượng miền quảng bá (Broadcast Domain) của hai trường hợp lần lượt là:",
    opts: [
      "1 miền quảng bá và 24 miền quảng bá",
      "3 miền quảng bá và 1 miền quảng bá",
      "24 miền quảng bá và 3 miền quảng bá",
      "Cả hai trường hợp đều chỉ có 1 miền quảng bá"
    ],
    a: 1, calc: true, tag: "Đếm miền quảng bá VLAN",
    exp: "Slide 132 & 135 Chương 3: 'VLAN là một miền quảng bá được tạo bởi switch'.\n- Khi chia 3 VLAN trên Switch → có 3 miền quảng bá độc lập (gói broadcast chỉ lan trong 8 cổng của VLAN đó).\n- Khi để mặc định tất cả 24 cổng ở VLAN 1 → chỉ có 1 miền quảng bá chung (toàn bộ 24 cổng)."
  },
  {
    q: "Một quản trị viên gán các máy tính vào VLAN dựa trên địa chỉ IP/giao thức lớp mạng thay vì số cổng Switch hoặc địa chỉ MAC. Theo slide 136 Chương 3, đây là loại cấu hình VLAN nào?",
    opts: [
      "Port-based VLAN",
      "MAC address based VLAN",
      "Protocol-based VLAN",
      "Cable-based VLAN"
    ],
    a: 2, calc: false, tag: "Protocol-based VLAN",
    exp: "Slide 136 Chương 3 định nghĩa 3 loại VLAN:\n- Port-based VLAN: gắn theo cổng Switch.\n- MAC address based VLAN: gắn theo địa chỉ MAC.\n- Protocol-based VLAN: gần giống MAC-based nhưng sử dụng địa chỉ logic hay địa chỉ IP thay thế cho địa chỉ MAC."
  },
  {
    q: "Một gói dữ liệu ứng dụng có kích thước đúng 16 bit là 1101100101110010 được truyền qua kênh có sử dụng kiểm tra chẵn lẻ từng byte (Parity chẵn: thêm 1 bit sao cho tổng bit 1 của mỗi đơn vị 8 bit + bit parity là chẵn). Hai bit parity lần lượt cho byte đầu (11011001) và byte sau (01110010) là:",
    opts: [
      "byte đầu: 1; byte sau: 0",
      "byte đầu: 0; byte sau: 1",
      "Cả hai byte đều là 0",
      "Cả hai byte đều là 1"
    ],
    a: 0, calc: true, tag: "Tính bit Parity",
    exp: "- byte 1 = 11011001: đếm số bit 1 = 5 bit (lẻ) → thêm bit parity = 1 để tổng là 6 (chẵn).\n- byte 2 = 01110010: đếm số bit 1 = 4 bit (chẵn) → thêm bit parity = 0 để tổng giữ nguyên là 4 (chẵn).\n(Đúng theo quy tắc slide 74 Chương 3: 'Có giá trị là 0 nếu số lượng các bit 1 trong chuỗi là chẵn, và ngược lại')."
  }
];

const CHAPTERS = [
  { id: "ch1", label: "Chương 1", items: Q_CH1 },
  { id: "ch2", label: "Chương 2", items: Q_CH2 },
  { id: "ch3", label: "Chương 3", items: Q_CH3 }
];

const PINNED_UIDS = new Set([
  "ch1_0", "ch1_1", "ch1_4", "ch1_7",
  "ch2_17", "ch2_24", "ch2_26", "ch2_37", "ch2_38", "ch2_43", "ch2_82", "ch2_88"
]);

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const ALL_ITEMS = [];
CHAPTERS.forEach((ch, ci) => {
  const rng = makeRng(20261127 + ci * 9973);
  const counts = [0, 0, 0, 0];
  ch.items.forEach((item, qi) => {
    const uid = `${ch.id}_${qi}`;
    if (PINNED_UIDS.has(uid)) counts[item.a]++;
  });
  const targetPool = [];
  for (let k = 0; k < 4; k++) {
    const need = Math.max(0, 25 - counts[k]);
    for (let m = 0; m < need; m++) targetPool.push(k);
  }
  for (let i = targetPool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [targetPool[i], targetPool[j]] = [targetPool[j], targetPool[i]];
  }
  let poolPos = 0;

  ch.items.forEach((item, qi) => {
    const uid = `${ch.id}_${qi}`;
    let opts = [...item.opts];
    let ans = item.a;
    if (!PINNED_UIDS.has(uid)) {
      const correctText = opts[ans];
      const distractors = opts.filter((_, idx) => idx !== ans);
      for (let i = distractors.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
      }
      const targetSlot = targetPool[poolPos++] ?? Math.floor(rng() * 4);
      opts = new Array(4);
      opts[targetSlot] = correctText;
      let dIdx = 0;
      for (let k = 0; k < 4; k++) {
        if (k !== targetSlot) opts[k] = distractors[dIdx++];
      }
      ans = targetSlot;
    }
    ALL_ITEMS.push({
      ...item,
      opts,
      a: ans,
      uid,
      chIdx: ci,
      chLabel: ch.label,
      localNum: qi + 1,
      globalNum: ALL_ITEMS.length + 1
    });
  });
});

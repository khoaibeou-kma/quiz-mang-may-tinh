// Nội dung diễn giải từ tám tài liệu bài giảng, kèm nguồn theo từng mục.
const THEORY_TOPICS = [
  {
    "id": "intro",
    "label": "Giới thiệu",
    "title": "Giới thiệu học phần Mạng máy tính",
    "summary": "Đề cương giới thiệu mục tiêu, phân bổ thời lượng, chuẩn đầu ra, học liệu, phương pháp và đánh giá của học phần gồm sáu chương.",
    "source": "Giới thiệu học phần, slide 1–10.",
    "sections": [
      {
        "title": "Thông tin học phần",
        "source": "Giới thiệu học phần, slide 1–3.",
        "points": [
          "Học phần Mạng máy tính do Bộ môn Kỹ thuật máy tính, Khoa Công nghệ thông tin, Học viện Kỹ thuật Mật mã phụ trách. Đề cương ghi mã CT.KT2, thời lượng 2 tín chỉ và thời điểm học là học kỳ thứ ba.",
          "Kiến thức tiên quyết trong đề cương gồm Tin học đại cương và Lập trình căn bản. Đây là nền tảng để nhận diện tài nguyên của máy, đọc cấu trúc dữ liệu và mô phỏng luồng truyền giữa các thiết bị."
        ]
      },
      {
        "title": "Mục tiêu lý thuyết và thực hành",
        "source": "Giới thiệu học phần, slide 4.",
        "points": [
          "Lý thuyết bắt đầu từ mô hình kiến trúc, giao thức và thiết bị mạng. Các chương sau đi vào dịch vụ từng tầng, phân chia địa chỉ và định tuyến giữa các mạng.",
          "Thực hành gồm phân chia mạng, thiết kế mạng theo một bài toán có yêu cầu cụ thể, chạy mô phỏng và đánh giá phương án bằng Packet Tracer."
        ]
      },
      {
        "title": "Phân bổ và lịch trình sáu chương",
        "source": "Giới thiệu học phần, slide 5 (bảng ở trang PDF 1).",
        "points": [
          "Chương 1 — Tổng quan về mạng máy tính: 3 tiết lý thuyết. Chương 2 — Các mô hình kiến trúc mạng máy tính: 6 tiết lý thuyết và 3 tiết thí nghiệm/thực hành.",
          "Chương 3 — Tầng truy nhập mạng và mạng cục bộ: 9 tiết lý thuyết và 6 tiết thí nghiệm/thực hành. Chương 4 — Tầng liên mạng và vấn đề kết nối liên mạng: 9 tiết lý thuyết và 3 tiết thí nghiệm/thực hành.",
          "Chương 5 — Tầng giao vận: 3 tiết lý thuyết. Chương 6 — Tầng ứng dụng: 4 tiết lý thuyết và 3 tiết thí nghiệm/thực hành. Theo bảng, tổng thời lượng là 34 tiết lý thuyết và 15 tiết thí nghiệm/thực hành, tức 49 tiết."
        ]
      },
      {
        "title": "Chuẩn đầu ra theo chương",
        "source": "Giới thiệu học phần, slide 6–7.",
        "points": [
          "Chương 1: giải thích khái niệm, nhận diện thành phần, phân biệt các đặc trưng kỹ thuật và phân loại mạng. Chương 2: mô tả quy tắc phân tầng, truyền thông đồng tầng, OSI, TCP/IP và quá trình đóng gói dữ liệu.",
          "Chương 3: giải thích chức năng và giao thức tầng truy nhập, kiến thức LAN và quy trình thiết kế LAN. Chương 4: mô tả hoạt động của các giao thức tầng liên mạng, kỹ thuật kết nối WAN và kiến trúc liên mạng Internet.",
          "Chương 5: giải thích chức năng và nhiệm vụ của TCP, UDP. Chương 6: trình bày nguyên lý, dịch vụ và giao thức của tầng ứng dụng."
        ]
      },
      {
        "title": "Công cụ và học liệu",
        "source": "Giới thiệu học phần, slide 8.",
        "points": [
          "Visio hỗ trợ vẽ sơ đồ và trình bày thiết kế. Packet Tracer hỗ trợ dựng mô hình, cấu hình, mô phỏng và đánh giá hành vi mạng.",
          "Các nguồn chính được giới thiệu gồm giáo trình Mạng máy tính của ThS. Lê Thị Hồng Vân, Khoa CNTT, Học viện Kỹ thuật Mật mã, các slide bài giảng và tài liệu tham khảo mở rộng."
        ]
      },
      {
        "title": "Phương pháp học và đánh giá",
        "source": "Giới thiệu học phần, slide 9.",
        "points": [
          "Trình tự học trong đề cương là đọc trước, tự làm thử, nghe giảng, thảo luận, thực hành và vận dụng qua bài tập lớn. Khi đọc một mô hình, có thể thử tự vẽ đường đi của dữ liệu rồi dùng mô phỏng để kiểm tra.",
          "Theo slide đề cương, điểm kiểm tra giữa học phần dựa trên trung bình bài tập thực hành. Hình thức thi có thể là tự luận hoặc trắc nghiệm và điểm tính theo thang 10."
        ]
      },
      {
        "title": "Quy định lớp học trong đề cương",
        "source": "Giới thiệu học phần, slide 10.",
        "points": [
          "Slide đề cương năm 2016 mô tả việc điểm danh từng buổi, tính đến muộn hoặc về sớm là vắng và quy định cấm thi khi vắng quá 25% số buổi.",
          "Slide cũng nêu yêu cầu giữ trật tự, tránh đàm thoại riêng và làm việc riêng, đồng thời khuyến khích trao đổi về bài học. Mục quy định của slide ghi mức xử lý cấm thi khi bị nhắc nhở vì mất trật tự ít nhất ba lần trong giờ."
        ]
      }
    ]
  },
  {
    "id": "ch1",
    "label": "Chương 1",
    "title": "Tổng quan về mạng máy tính",
    "summary": "Tìm hiểu mục đích nối mạng, thiết bị đầu cuối, đường truyền và giao thức, sau đó tính thông lượng, độ trễ, mất gói, độ sẵn sàng và phân loại mạng theo bốn tiêu chí.",
    "source": "Chương 1, Bài 1 – Tổng quan về mạng máy tính, slide 1–34.",
    "sections": [
      {
        "title": "Khái niệm mạng máy tính và mục tiêu kết nối",
        "source": "Chương 1, Bài 1, slide 3–4.",
        "points": [
          "Mạng máy tính là tập hợp các hệ thống tính toán độc lập liên kết bằng môi trường truyền dẫn và tuân theo một kiến trúc xác định. Tính độc lập nói đến việc từng hệ thống là một nút riêng có khả năng xử lý. Một nút có thể là máy bàn, máy chủ, điện thoại IP, máy in hoặc thiết bị đầu cuối tương tự.",
          "Kiến trúc của mạng gồm tô-pô, tức cách các thực thể được bố trí và liên kết, cùng giao thức, tức các quy tắc để các thực thể hiểu và xử lý dữ liệu trao đổi.",
          "Kết nối mạng giúp chia sẻ phần cứng, phần mềm và dữ liệu ở nhiều vị trí, hỗ trợ giao tiếp và phối hợp xử lý trong hệ phân tán. Thiết kế có đường hoặc nút dự phòng còn có thể duy trì dịch vụ khi một thành phần gặp sự cố."
        ],
        "example": "Nhiều máy trạm dùng chung một máy in qua mạng. Nếu máy in hỏng, các dịch vụ khác vẫn có thể chạy. Nếu mạng có hai đường tới máy chủ và một đường đứt, giao thức định tuyến có thể chuyển lưu lượng sang đường còn lại."
      },
      {
        "title": "Thành phần mạng và phương tiện truyền dẫn",
        "source": "Chương 1, Bài 1, slide 5–7.",
        "points": [
          "Ba thành phần cơ bản là thiết bị đầu cuối, phương tiện truyền dẫn và giao thức mạng. Thiết bị đầu cuối hay host là nguồn tạo dữ liệu hoặc đích cuối của dữ liệu. Các nút trung gian như switch và router giúp chuyển tiếp giữa những host.",
          "Phương tiện hữu tuyến dẫn tín hiệu qua cáp, thường gặp cáp xoắn đôi, cáp đồng trục và cáp quang. Cáp đồng truyền tín hiệu điện, cáp quang truyền ánh sáng bên trong sợi.",
          "Phương tiện vô tuyến truyền qua không gian bằng sóng radio, vi ba, hồng ngoại hoặc ánh sáng tự do. Khoảng cách, nhiễu, tốc độ yêu cầu và chi phí là các tiêu chí để chọn phương tiện."
        ]
      },
      {
        "title": "Cú pháp, ngữ nghĩa và chức năng giao thức",
        "source": "Chương 1, Bài 1, slide 8–9.",
        "points": [
          "Giao thức mạng là tập quy tắc điều khiển trao đổi thông tin. Cú pháp quy định hình thức như thứ tự các trường, cách mã hóa, độ dài và mức tín hiệu. Ngữ nghĩa quy định ý nghĩa của các trường, cách phản hồi và hành động khi có lỗi hoặc quá tải.",
          "Các chức năng điển hình gồm đóng và bóc gói, phân đoạn và ghép dữ liệu, địa chỉ hóa, điều khiển liên kết, đồng bộ trạng thái kết nối, giám sát, điều khiển lưu lượng và xử lý lỗi. Một giao thức cụ thể có thể đảm nhiệm một phần các chức năng này."
        ],
        "example": "Trong một khung, vị trí và độ dài trường địa chỉ là cú pháp. Việc thiết bị đọc trường đó rồi nhận, chuyển tiếp hoặc bỏ khung là ngữ nghĩa."
      },
      {
        "title": "Đặc trưng của mạng và hệ điều hành mạng",
        "source": "Chương 1, Bài 1, slide 10–13.",
        "points": [
          "Băng thông theo nghĩa vật lý là độ rộng dải tần, bằng tần số trên trừ tần số dưới và đo bằng Hz. Trong bài tính mạng, băng thông đường truyền thường chỉ tốc độ tối đa R tính theo bit/s, kbit/s, Mbit/s hoặc Gbit/s. Hai cách dùng có đơn vị khác nhau.",
          "Kỹ thuật chuyển mạch mô tả cách đưa tín hiệu hoặc dữ liệu qua các nút trung gian. Tô-pô điểm–điểm nối hai đầu một liên kết, còn điểm–đa điểm nối một đầu với nhiều đầu, thường chia sẻ môi trường truyền.",
          "Hệ điều hành nói chung quản lý phần cứng và tài nguyên phần mềm của máy. Hệ điều hành mạng mở rộng phạm vi sang quản lý tài nguyên dùng chung, người dùng, thiết bị, công việc, tiện ích truy cập và công cụ giám sát hoạt động."
        ]
      },
      {
        "title": "Thông lượng tức thời, thông lượng trung bình và nút cổ chai",
        "source": "Chương 1, Bài 1, slide 14–17.",
        "points": [
          "Thông lượng là lượng dữ liệu nhận hoặc đi qua liên kết trong một đơn vị thời gian. Thông lượng tức thời xét tại một thời điểm hoặc cửa sổ thời gian rất ngắn. Thông lượng trung bình trong khoảng T giây là Rtb = F/T, với F là số bit và kết quả tính theo bit/s.",
          "Thông lượng thực tế bị giới hạn bởi năng lực liên kết. Trên một đường truyền nối tiếp lý tưởng có các tốc độ R1, R2, …, Rn, tốc độ tối đa cho một luồng là min(R1, R2, …, Rn). Lưu lượng cạnh tranh, khoảng cách, môi trường, lỗi truyền và dạng dữ liệu có thể làm thông lượng thực thấp hơn.",
          "Một byte bằng 8 bit. Ký hiệu MB theo hệ thập phân tương ứng 10⁶ byte, còn MiB là 2²⁰ byte. Hãy đổi về cùng hệ đơn vị trước khi tính."
        ],
        "example": "Máy A gửi đủ 15 MB trong 6 giây. F = 15 × 10⁶ × 8 = 120 × 10⁶ bit, nên Rtb = 20 Mbit/s. Nếu các chặng có năng lực 100, 25 và 50 Mbit/s, chặng 25 Mbit/s là nút cổ chai."
      },
      {
        "title": "Độ trễ xử lý, xếp hàng, truyền và lan truyền",
        "source": "Chương 1, Bài 1, slide 18.",
        "points": [
          "Độ trễ xử lý dproc gồm các bước như kiểm tra lỗi bit và xác định liên kết ra. Độ trễ xếp hàng dqueue là thời gian chờ trước khi được phát và thay đổi theo mức tải.",
          "Độ trễ truyền dtrans = L/R là thời gian đẩy toàn bộ L bit lên liên kết tốc độ R bit/s. Độ trễ lan truyền dprop = d/s là thời gian tín hiệu đi quãng đường d mét với vận tốc s mét/giây. Gói dài hơn làm tăng dtrans, đường dẫn dài hơn làm tăng dprop.",
          "Độ trễ một chặng theo slide là dproc + dqueue + dtrans + dprop. Nếu đường đi có N chặng giống nhau, nhân tổng này với N. Nếu từng chặng khác nhau, cộng các thành phần của từng chặng."
        ],
        "example": "Gói 1.500 byte qua đường 10 Mbit/s mất 1,2 ms để phát lên dây. Với dây dài 100 km và vận tốc tín hiệu 2 × 10⁸ m/s, trễ lan truyền là 0,5 ms. Thêm 0,1 ms xử lý và 0,3 ms chờ, tổng một chặng là 2,1 ms."
      },
      {
        "title": "Mất gói, độ sẵn sàng, khả năng mở rộng và độ tin cậy",
        "source": "Chương 1, Bài 1, slide 19–22.",
        "points": [
          "Bộ đệm ở router hoặc đầu cuối có kích thước hữu hạn. Gói vừa đến có thể bị bỏ nếu hàng đợi đã đầy. Tỷ lệ mất gói trong một phép đo là số gói mất chia số gói đã gửi, nhân 100%. Kích thước bộ đệm, mức tải và thông lượng ảnh hưởng đến số gói mất.",
          "Độ sẵn sàng là phần thời gian hệ thống có thể phục vụ khi được yêu cầu. Tính theo A = (T − thời gian gián đoạn)/T × 100%. Với một năm 365 ngày, T = 525.600 phút.",
          "Khả năng mở rộng là khả năng đáp ứng thêm người dùng, thiết bị và lưu lượng mà vẫn đạt mục tiêu vận hành. Các quyết định về địa chỉ, cổng dự phòng, năng lực uplink và đường mở rộng ảnh hưởng trực tiếp đến chi phí sau này.",
          "Độ tin cậy phản ánh khả năng thành phần như router, switch, máy chủ, đường truyền và giao thức tiếp tục hoạt động đúng. Có thể theo dõi tần suất hỏng và thời gian khôi phục. Thiết bị dự phòng và khả năng phục hồi nhanh giúp tăng độ sẵn sàng."
        ],
        "example": "Gửi 2.500 gói, mất 25 gói: tỷ lệ mất là 1%. Gián đoạn 315 phút trong năm 365 ngày: A = (525.600 − 315)/525.600 × 100% ≈ 99,9401%."
      },
      {
        "title": "Phân loại theo phạm vi địa lý",
        "source": "Chương 1, Bài 1, slide 23–25.",
        "points": [
          "PAN kết nối thiết bị cá nhân trong phạm vi nhỏ, chẳng hạn điện thoại và tai nghe Bluetooth. LAN phủ một không gian cục bộ như phòng, tòa nhà hoặc khuôn viên, thường sử dụng switch và các giao thức tầng liên kết.",
          "MAN nối các hệ thống ở quy mô đô thị và có thể mang dịch vụ thoại, dữ liệu hoặc truyền hình cáp. WAN nối nhiều LAN qua vùng rộng, ví dụ các chi nhánh ở các tỉnh hoặc quốc gia khác nhau. GAN là cách slide gọi hệ thống kết nối ở quy mô toàn cầu qua hạ tầng viễn thông hoặc vệ tinh.",
          "Slide mô tả các vai trò Internet gồm người dùng, ISP cung cấp truy cập, IAP cung cấp cổng truy cập và ICP cung cấp nội dung. Các thuật ngữ phản ánh cách phân loại của bài giảng năm 2016. IXP theo cách dùng mạng hiện nay là điểm trao đổi lưu lượng giữa các mạng."
        ]
      },
      {
        "title": "Chuyển mạch kênh và chuyển mạch thông báo",
        "source": "Chương 1, Bài 1, slide 26–29.",
        "points": [
          "Chuyển mạch kênh thiết lập một đường truyền hoặc phần tài nguyên dành riêng trước khi gửi dữ liệu. Kênh được giữ trong phiên và giải phóng khi kết thúc. Tốc độ phục vụ dễ dự đoán, nhưng tài nguyên dành riêng có thể bị bỏ trống khi hai đầu chưa gửi.",
          "Chuyển mạch thông báo truyền cả thông báo như một đơn vị gồm thông tin điều khiển và nội dung. Nút nhận tạm lưu toàn bộ, đọc địa chỉ đích và chọn đường chuyển tiếp. Các thông báo có thể đi những đường khác nhau.",
          "Thông báo lớn hoặc có độ dài rất khác nhau làm tăng yêu cầu bộ đệm và thời gian chờ. Đây là lý do slide mô tả kỹ thuật chuyển mạch thông báo ít được dùng."
        ]
      },
      {
        "title": "Chuyển mạch gói và chuyển mạch gói kênh ảo",
        "source": "Chương 1, Bài 1, slide 30–31.",
        "points": [
          "Chuyển mạch gói chia thông báo thành các gói theo khuôn dạng đã quy định. Mỗi gói có thông tin điều khiển như địa chỉ, số thứ tự nếu giao thức sử dụng, và phần nội dung. Mô tả của slide dùng các gói kích thước đồng đều để minh họa. Trong thực tế kích thước gói thay đổi tùy giao thức và dữ liệu.",
          "Trong mạng gói kiểu datagram, mỗi gói được chuyển tiếp độc lập và có thể đi theo tuyến khác. Các gói có thể đến lệch thứ tự, vì vậy những giao thức cần thứ tự phải có cơ chế sắp xếp lại.",
          "Trong chuyển mạch gói kênh ảo, tuyến logic được chọn khi thiết lập kết nối và các gói thuộc kết nối đó được chuyển qua cùng tuyến. Việc dùng một tuyến logic giúp quản lý luồng, còn tài nguyên vật lý có thể được chia sẻ."
        ]
      },
      {
        "title": "Phân loại theo tô-pô, phương thức truy cập và công nghệ",
        "source": "Chương 1, Bài 1, slide 12 và 32.",
        "points": [
          "Ngoài kiểu điểm–điểm và điểm–đa điểm, LAN có các tô-pô điển hình: bus dùng một đường trục, sao nối các nhánh về một thiết bị trung tâm, vòng cho các nút đứng thành chuỗi khép kín. Tô-pô vật lý mô tả dây hoặc liên kết, còn tô-pô logic mô tả cách lưu lượng thực sự đi qua mạng.",
          "Slide phân loại LAN theo công nghệ Ethernet, Token Ring và FDDI. Ví dụ WAN gồm ISDN, Frame Relay, ATM và MPLS. ISDN, Frame Relay, ATM, Token Ring và FDDI giúp giải thích tiến trình lịch sử của mạng. Ethernet và MPLS được dùng trong các vai trò khác nhau."
        ],
        "example": "LAN dây nối từng máy về hub có tô-pô vật lý hình sao, nhưng các máy vẫn dùng chung miền va chạm. Thay bằng switch song công toàn phần làm mỗi cổng trở thành một liên kết riêng."
      },
      {
        "title": "Phân loại theo quan hệ giữa các máy tính và tổng kết",
        "source": "Chương 1, Bài 1, slide 33–34.",
        "points": [
          "Trong mạng ngang hàng, mỗi máy có thể vừa yêu cầu vừa cung cấp dịch vụ và tài nguyên được phân tán. Trong mạng khách–chủ, máy khách chủ động yêu cầu, máy chủ cung cấp dịch vụ hoặc dữ liệu và có thể tập trung việc quản lý.",
          "Các tiêu chí phân loại độc lập với nhau. Cùng một mạng có thể là LAN về phạm vi, Ethernet về công nghệ, vật lý hình sao về tô-pô, chuyển mạch gói về cách truyền và khách–chủ về quan hệ ứng dụng."
        ],
        "example": "Khi trình duyệt gửi yêu cầu tới máy chủ web nội bộ qua switch Ethernet, mô hình ứng dụng là khách–chủ. Việc các máy được nối vật lý theo hình sao là một mô tả khác của cùng hệ thống."
      }
    ]
  },
  {
    "id": "ch2",
    "label": "Chương 2",
    "title": "Các mô hình kiến trúc mạng máy tính",
    "summary": "Đọc kiến trúc phân tầng từ OSI đến TCP/IP, theo dõi vòng đời của dữ liệu qua các tầng, rồi giải bài tập IPv4 về phân lớp, subnetting và VLSM.",
    "source": "Chương 2, Bài 1 – Chuẩn hóa, kiến trúc đa tầng và OSI, slide 1–28. Bài 2 – TCP/IP và một số kiến trúc mở rộng, slide 1–27.",
    "sections": [
      {
        "title": "Vấn đề chuẩn hóa và các tổ chức tiêu chuẩn",
        "source": "Chương 2, Bài 1, slide 3–4.",
        "points": [
          "Các mạng do những nhà cung cấp khác nhau thiết kế có thể khác định dạng dữ liệu, giao thức và cách truy cập môi trường. Kiến trúc chuẩn tạo cơ sở chung để nghiên cứu, triển khai và kết nối liên mạng giữa các thiết bị tương thích.",
          "ISO là tổ chức tiêu chuẩn quốc tế gắn với mô hình OSI. ITU là Liên minh Viễn thông Quốc tế. IEEE là Viện Kỹ sư Điện và Điện tử, có họ tiêu chuẩn IEEE 802 dành cho mạng cục bộ và đô thị, gồm Ethernet 802.3 và WLAN 802.11."
        ]
      },
      {
        "title": "Quy tắc phân tầng và luồng dữ liệu",
        "source": "Chương 2, Bài 1, slide 5–9.",
        "points": [
          "Quan hệ ngang là giao tiếp logic giữa hai thực thể cùng tầng trên hai hệ thống, theo giao thức của tầng đó. Nếu giao thức yêu cầu, hai bên trao đổi để thống nhất tham số trước khi chuyển dữ liệu. Quan hệ dọc là cách hai tầng kề nhau trong một hệ thống cung cấp và yêu cầu dịch vụ qua giao diện.",
          "Đường đi vật lý ở máy gửi là từ tầng trên xuống tầng dưới, qua phương tiện truyền, rồi từ tầng dưới lên tầng trên ở máy nhận. Các mũi tên ngang trong sơ đồ biểu diễn quan hệ logic.",
          "Sơ đồ năm tầng của bài giảng cho thấy một tầng có thể chia thông điệp thành các phần nhỏ, thêm header riêng cho từng phần rồi chuyển xuống. Tầng dưới có thể thêm cả phần đầu và phần cuối. Tại máy nhận, từng tầng bỏ thông tin điều khiển của mình và ghép dữ liệu khi cần."
        ]
      },
      {
        "title": "PCI, SDU, PDU và điểm truy cập dịch vụ SAP",
        "source": "Chương 2, Bài 1, slide 9–12.",
        "points": [
          "SDU là dữ liệu dịch vụ được trao giữa hai tầng kề nhau. PCI là thông tin điều khiển do giao thức tầng đó thêm vào. PDU là đơn vị mà tầng đó dùng để trao đổi logic, nên có thể nhớ bằng công thức PDU = PCI + SDU.",
          "PDU của tầng trên trở thành SDU của tầng dưới khi xuống tầng. Tầng N phục vụ tầng N+1 qua các điểm truy cập dịch vụ SAP ở giao diện giữa hai tầng. Theo mô hình, mỗi SAP có một định danh để tầng trên gọi đúng dịch vụ."
        ],
        "example": "Một tầng nhận SDU 1.000 byte rồi thêm header 20 byte. Nếu không thêm trailer, PDU của tầng đó dài 1.020 byte. Tầng dưới nhận 1.020 byte làm phần dữ liệu rồi đóng gói theo giao thức riêng."
      },
      {
        "title": "Mô hình kết nối các hệ thống mở OSI",
        "source": "Chương 2, Bài 1, slide 13–17.",
        "points": [
          "OSI mô tả bảy tầng. Từ cao xuống thấp gồm Ứng dụng, Trình bày, Phiên, Giao vận, Mạng, Liên kết dữ liệu và Vật lý. Mô hình chia nhiệm vụ và giao diện để những hệ thống thực hiện tiêu chuẩn tương thích có thể kết nối.",
          "Giao thức hướng kết nối có giai đoạn thiết lập, trao đổi rồi giải phóng kết nối logic. Hai bên có thể thỏa thuận tham số. Các chức năng kiểm tra lỗi, điều khiển luồng và ghép dữ liệu phụ thuộc giao thức cụ thể.",
          "Giao thức không kết nối gửi đơn vị dữ liệu mà không lập phiên logic trước đó. Khi vẽ quá trình truyền OSI, dữ liệu ứng dụng được đóng gói lần lượt, tầng giao vận dùng segment hoặc datagram, tầng mạng dùng packet, tầng liên kết dùng frame và tầng vật lý chuyển chuỗi bit thành tín hiệu."
        ]
      },
      {
        "title": "Chức năng của từng tầng OSI",
        "source": "Chương 2, Bài 1, slide 18–20.",
        "points": [
          "Tầng 7, Ứng dụng, cung cấp dịch vụ mạng cho các tiến trình như web, thư và trao đổi tệp. Tầng 6, Trình bày, xử lý cách biểu diễn, chuyển đổi định dạng hoặc mã hóa. Tầng 5, Phiên, thiết lập, duy trì, đồng bộ và kết thúc phiên làm việc giữa các thực thể.",
          "Tầng 4, Giao vận, chuyển dữ liệu đầu cuối, có thể phân đoạn, đánh số, kiểm soát luồng, phát hiện lỗi và phục hồi theo giao thức. Tầng 3, Mạng, dùng địa chỉ logic để định tuyến gói trong hoặc giữa các mạng. Cơ chế quản lý tắc nghẽn có thể liên quan nhiều tầng.",
          "Tầng 2, Liên kết dữ liệu, tạo và nhận khung trên liên kết, dùng địa chỉ hoặc thông tin điều khiển ở liên kết. Một số giao thức tầng này duy trì kết nối, xác nhận khung hoặc kiểm soát lỗi và luồng. Tầng 1, Vật lý, quy định tín hiệu, môi trường, đầu nối và thủ tục kích hoạt, duy trì, kết thúc liên kết vật lý."
        ],
        "example": "Đọc tên một trang web là hoạt động ứng dụng. Đưa dữ liệu giao vận đến đúng tiến trình là chức năng tầng 4. Chọn chặng IP tiếp theo là tầng 3. Đóng khung Ethernet để đưa gói đến thiết bị kế bên là tầng 2. Phát tín hiệu lên cáp là tầng 1."
      },
      {
        "title": "Bốn tầng TCP/IP và đối chiếu với OSI",
        "source": "Chương 2, Bài 1, slide 21–25.",
        "points": [
          "Tầng Ứng dụng của TCP/IP gom các nhiệm vụ liên quan đến Ứng dụng, Trình bày và Phiên của OSI. Ví dụ trong sơ đồ slide gồm Telnet, FTP, SMTP, DNS và SNMP.",
          "Tầng Giao vận cung cấp giao tiếp đầu cuối giữa các tiến trình, với TCP và UDP. Tầng Liên mạng có IP, ICMP và các cơ chế liên hệ đến giao diện như ARP, RARP trong bài giảng. IP cung cấp địa chỉ logic và chuyển dữ liệu qua các kiểu mạng bên dưới khác nhau.",
          "Tầng Truy nhập mạng bao phủ nhiệm vụ của Liên kết dữ liệu và Vật lý trong OSI. Sơ đồ nêu Ethernet 802.3, Token Bus 802.4, Token Ring 802.5 và FDDI ANSI X3T9, cùng các phần cứng như cáp, bộ chuyển đổi và card mạng. Giao thức định tuyến RIP cũng được nêu trong sơ đồ chồng giao thức."
        ]
      },
      {
        "title": "Đóng gói TCP/IP qua host, switch và router",
        "source": "Chương 2, Bài 1, slide 26.",
        "points": [
          "Ở nguồn, thông điệp ứng dụng được đưa xuống giao vận. Giao vận gắn thông tin như cổng, IP gắn địa chỉ logic, rồi tầng liên kết tạo khung để chuyển qua liên kết hiện tại. Ở máy đích, thứ tự xử lý được đảo lại để giao đúng dữ liệu cho tiến trình.",
          "Sơ đồ cho thấy switch tầng liên kết xét khung. Router nhận khung, bóc lớp liên kết, xét địa chỉ đích IP để chọn chặng tiếp theo và bọc gói IP trong khung mới phù hợp với liên kết ra. Địa chỉ MAC có thể đổi theo chặng, còn địa chỉ IP nguồn/đích thường được giữ nếu không có cơ chế như NAT."
        ],
        "example": "Máy A muốn gửi tới máy B ở mạng khác. Khung rời A có MAC đích của router mặc định, còn gói IP bên trong vẫn mang IP đích của B. Trên liên kết cuối, router dùng MAC của B làm MAC đích của khung mới."
      },
      {
        "title": "MTU và phân mảnh IPv4",
        "source": "Chương 2, Bài 1, slide 27. Bài 2, slide 7.",
        "points": [
          "MTU là kích thước gói tối đa mà một liên kết có thể mang theo cơ chế đang xét. Khi gói IPv4 lớn hơn MTU liên kết ra và không bật cờ DF, IPv4 có thể chia dữ liệu thành các mảnh. Mỗi mảnh có header IP. Máy đích dùng thông tin nhận dạng, độ lệch Fragment Offset và cờ MF để ráp lại.",
          "Độ lệch mảnh IPv4 tính theo khối 8 byte, vì vậy lượng dữ liệu ở các mảnh chưa phải mảnh cuối là bội của 8. Nếu bật DF, router không phân mảnh và có thể báo lỗi qua ICMP. Trong IPv6, router không phân mảnh gói khi chuyển tiếp."
        ],
        "example": "Gói IPv4 4.000 byte với header 20 byte gặp MTU 1.500 byte. Dữ liệu 3.980 byte được chia thành 1.480, 1.480 và 1.020 byte. Kích thước cả ba mảnh lần lượt là 1.500, 1.500 và 1.040 byte. Fragment Offset lần lượt là 0, 185, 370. Hai mảnh đầu đặt MF = 1."
      },
      {
        "title": "TCP và UDP trong chồng giao thức",
        "source": "Chương 2, Bài 2, slide 3–6.",
        "points": [
          "UDP là giao thức giao vận không kết nối. UDP có cổng nguồn và đích để phân phối datagram cho tiến trình. UDP không cung cấp ACK, truyền lại, sắp thứ tự hoặc loại dữ liệu trùng. Nếu cần một cơ chế như vậy, ứng dụng phải xử lý hoặc dùng một giao thức khác.",
          "TCP hướng kết nối và cung cấp luồng byte tin cậy, theo thứ tự. TCP thiết lập, duy trì, giải phóng kết nối, dùng số thứ tự và ACK để theo dõi dữ liệu, truyền lại phần chưa được xác nhận khi cần và dùng điều khiển luồng để tránh vượt dung lượng nhận. Đơn vị truyền là segment. Các cổng cho phép nhiều kết nối đồng thời.",
          "SNMP và luồng thoại thời gian thực là ví dụ slide dùng để minh họa UDP. TCP phù hợp với dịch vụ cần đủ dữ liệu và đúng thứ tự, chẳng hạn nhiều chế độ truyền tệp. Lựa chọn giao thức phụ thuộc yêu cầu ứng dụng."
        ]
      },
      {
        "title": "IP, ICMP, ARP và RARP",
        "source": "Chương 2, Bài 2, slide 7–9.",
        "points": [
          "IP nối nhiều mạng vật lý thành một liên mạng chuyển mạch gói. Router xét bảng định tuyến ở mỗi hop. Bảng có thể được tạo từ mạng kết nối trực tiếp, tuyến tĩnh hoặc giao thức định tuyến động. Checksum của IPv4 kiểm tra header IPv4, còn độ tin cậy dữ liệu đầu cuối thuộc cơ chế khác.",
          "ICMP gửi thông tin điều khiển và trạng thái tầng liên mạng, chẳng hạn đích không tới được, hết thời gian sống hoặc thông điệp Echo dùng trong ping. ICMP giúp chẩn đoán, còn IP chuyển gói theo cơ chế nỗ lực tối đa.",
          "ARP tìm địa chỉ MAC tương ứng với một IPv4 trên liên kết cục bộ, thường bằng yêu cầu quảng bá rồi bên có IP trả lời. Máy lưu kết quả trong bộ đệm ARP. Nếu đích ở mạng khác, máy phân giải MAC của bước nhảy kế tiếp. RARP làm chiều ngược, từ MAC tìm IP, và là cơ chế lịch sử."
        ]
      },
      {
        "title": "Biểu diễn IPv4 và mô hình phân lớp A–E",
        "source": "Chương 2, Bài 2, slide 10–13 và 15–16.",
        "points": [
          "IPv4 gồm 32 bit chia thành bốn octet. Cách viết thập phân chấm biểu diễn mỗi octet bằng số 0–255. Chẳng hạn 172.16.30.56 tương ứng 10101100.00010000.00011110.00111000 trong nhị phân và AC.10.1E.38 trong hệ 16.",
          "Theo phân lớp lịch sử, lớp A có tiền tố bit 0 và mặt nạ mặc định /8, với octet đầu 1–126 cho địa chỉ lớp A thông thường. Lớp B có tiền tố 10, octet đầu 128–191 và mặt nạ /16. Lớp C có tiền tố 110, octet đầu 192–223 và mặt nạ /24.",
          "Lớp D có tiền tố 1110, octet đầu 224–239, dành cho multicast. Lớp E có tiền tố 1111, octet đầu 240–255, dành riêng hoặc thử nghiệm tùy địa chỉ. Trong lớp A, khối 0 và 127 có ý nghĩa đặc biệt. Khi địa chỉ có tiền tố CIDR đi kèm, dùng tiền tố đó để xác định mạng.",
          "Trong cách đếm phân lớp, số mạng danh nghĩa là 2^(N1 − N0), trong đó N1 là số bit phần mạng và N0 là số bit đã cố định để nhận diện lớp. Lớp A có 2⁷ − 2 = 126 mạng thông thường. Lớp B có 2¹⁴ = 16.384 mạng danh nghĩa, lớp C có 2²¹ = 2.097.152. Số địa chỉ host dùng được trong mỗi mạng cổ điển là 2^h − 2, tương ứng 16.777.214, 65.534 và 254."
        ],
        "example": "Địa chỉ 172.16.30.56 thuộc lớp B theo cách nhận diện cũ. Với mặt nạ mặc định /16, địa chỉ mạng là 172.16.0.0, quảng bá là 172.16.255.255 và dải host là 172.16.0.1 đến 172.16.255.254."
      },
      {
        "title": "Địa chỉ mạng, quảng bá và dải IPv4 đặc biệt",
        "source": "Chương 2, Bài 2, slide 12–17.",
        "points": [
          "Địa chỉ mạng có mọi bit host bằng 0. Địa chỉ quảng bá hướng đích có mọi bit host bằng 1 và biểu diễn toàn bộ các host của mạng đích. Địa chỉ quảng bá giới hạn 255.255.255.255 có phạm vi liên kết cục bộ. Router hiện nay thường chặn chuyển tiếp quảng bá hướng đích theo mặc định.",
          "Ba dải riêng trong bảng RFC 1918 là 10.0.0.0/8, 172.16.0.0/12 và 192.168.0.0/16. Các khoảng đầy đủ lần lượt là 10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255 và 192.168.0.0–192.168.255.255. Chúng dùng nội bộ và không được quảng bá định tuyến trên Internet công cộng.",
          "Khối 127.0.0.0/8 dùng cho loopback. 0.0.0.0 có thể biểu diễn địa chỉ chưa xác định trong một số ngữ cảnh. Với một subnet IPv4 thông thường, không cấp địa chỉ mạng hoặc quảng bá cho host. Đường điểm–điểm /31 là một ngoại lệ có quy tắc riêng."
        ],
        "example": "Với 192.168.20.0/24, địa chỉ quảng bá hướng đích là 192.168.20.255. 192.168.20.0 nhận diện mạng và dải host thông thường là 192.168.20.1–192.168.20.254."
      },
      {
        "title": "CIDR, mặt nạ mạng và cách tính ranh giới",
        "source": "Chương 2, Bài 2, slide 18–20.",
        "points": [
          "Phân lớp cố định dễ lãng phí không gian và khó điều chỉnh theo quy mô thực tế. Ký hiệu a.b.c.d/p quy định p bit đầu thuộc tiền tố mạng. Mặt nạ 32 bit có p bit 1 liên tiếp ở đầu, theo sau là 32 − p bit 0.",
          "Địa chỉ mạng = địa chỉ IP AND mặt nạ. Địa chỉ quảng bá = địa chỉ mạng OR mặt nạ đảo. Khối có 2^(32 − p) địa chỉ và thường có 2^(32 − p) − 2 địa chỉ host. Trong ngữ cảnh chia một mạng cha, sau tiền tố gốc là bit mạng con mượn từ phần host, rồi đến các bit host còn lại.",
          "Với bài tính nhanh theo octet, bước nhảy của octet chứa ranh giới là 256 trừ giá trị octet mặt nạ. Bắt đầu khối ở bội gần nhất của bước nhảy không lớn hơn octet đang xét. Mọi octet phía sau ranh giới về 0 cho địa chỉ mạng và về 255 cho địa chỉ quảng bá."
        ],
        "example": "Với 192.168.10.70/26, mặt nạ là 255.255.255.192, bước nhảy là 64. Octet 70 thuộc khối 64–127, nên mạng là 192.168.10.64, quảng bá là 192.168.10.127 và có 62 host từ .65 đến .126."
      },
      {
        "title": "Subnetting với mặt nạ bằng nhau",
        "source": "Chương 2, Bài 2, slide 20–22.",
        "points": [
          "Để có ít nhất N mạng con cùng kích thước, mượn m = ⌈log₂(N)⌉ bit host của mạng cha. Tiền tố mới bằng tiền tố cũ cộng m. Kiểm tra số bit host còn lại có đáp ứng yêu cầu lớn nhất của từng mạng hay không.",
          "Mỗi tổ hợp m bit mượn tạo một mạng con. Giữ tiền tố cha, thay đổi các bit mượn theo thứ tự và đặt phần host còn lại bằng 0 để tìm địa chỉ mạng. Xác định dải host và quảng bá cho từng khối theo tiền tố mới."
        ],
        "example": "Chia 205.131.175.0/24 thành ít nhất 7 mạng. Mượn 3 bit vì 2² < 7 ≤ 2³. Tiền tố mới /27, mặt nạ 255.255.255.224, bước nhảy 32. Tám địa chỉ mạng kết thúc bằng .0, .32, .64, .96, .128, .160, .192 và .224. Mỗi mạng có 30 địa chỉ host thông thường. Với mạng .32/27, dải host là .33–.62 và quảng bá là .63."
      },
      {
        "title": "VLSM và phân bổ theo nhu cầu host",
        "source": "Chương 2, Bài 2, slide 23–25.",
        "points": [
          "VLSM cho phép các mạng con dùng mặt nạ có độ dài khác nhau. Xếp nhu cầu host giảm dần và cấp cho từng nhu cầu một khối chưa dùng ở đúng ranh giới. Chọn số bit host nhỏ nhất h thỏa 2^h − 2 ≥ M cho M host trong một mạng con IPv4 thông thường. Có thể tính trực tiếp h = ⌈log₂(M + 2)⌉.",
          "Xác định tiền tố 32 − h, kiểm tra khối mới nằm trong mạng cha và không giao nhau với các khối đã cấp. Sau khi hoàn tất, liệt kê các khối còn dư. Quy tắc M + 2 tính đến địa chỉ mạng và quảng bá, đặc biệt quan trọng khi M gần một lũy thừa của 2."
        ],
        "example": "Chia 200.38.4.0/24 cho 60, 30 và 10 host. Cấp .0/26 cho 60 host (host .1–.62, quảng bá .63), .64/27 cho 30 host (host .65–.94, quảng bá .95), .96/28 cho 10 host (host .97–.110, quảng bá .111). Khối còn lại là .112/28, .128/26 và .192/26."
      },
      {
        "title": "Kiến trúc mở rộng và câu hỏi tổng kết",
        "source": "Chương 2, Bài 1, slide 28. Bài 2, slide 26–27.",
        "points": [
          "Các tên mở rộng được slide liệt kê gồm SNA của IBM, AppleTalk của Apple, DNA của Digital Equipment Corporation và IPX/SPX gắn với mạng Novell NetWare. Chúng là ví dụ lịch sử cho thấy các hệ thống có thể phân tầng và tổ chức dịch vụ theo những cách khác nhau.",
          "Để tự kiểm tra, hãy vẽ luồng đóng gói và bóc gói qua OSI hoặc TCP/IP, chỉ ra trường nào giúp phân phối đến tiến trình, chặng tiếp theo và mạng đích. Với IPv4, luyện nhận diện lớp khi bài cho lược đồ cũ, tính miền địa chỉ theo tiền tố và đối chiếu subnetting bằng nhau với VLSM."
        ]
      }
    ]
  },
  {
    "id": "ch3",
    "label": "Chương 3",
    "title": "Tầng truy nhập mạng và mạng cục bộ",
    "summary": "Tìm hiểu khung, môi trường truyền, thiết bị và cách phát hiện lỗi. So sánh các kiến trúc LAN, các chuẩn Ethernet, Token Ring, FDDI và VLAN, rồi áp dụng quy trình thiết kế mạng.",
    "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 1–147.",
    "sections": [
      {
        "title": "1. Chức năng của tầng truy nhập mạng",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 1–4.",
        "points": [
          "Tầng truy nhập mạng xử lý việc đưa dữ liệu qua một liên kết cụ thể. Nó giao tiếp với phần cứng, đóng gói gói IP vào khung, sử dụng địa chỉ vật lý trên liên kết và tổ chức việc phát tín hiệu qua môi trường truyền.",
          "Bốn vấn đề của tầng này gồm giao tiếp với tầng trên bằng LLC, định danh ngang hàng bằng địa chỉ vật lý, đóng khung để nhóm dữ liệu và điều khiển quyền truy nhập môi trường bằng MAC.",
          "Trong Ethernet IPv4, ARP tra địa chỉ MAC của bước nhảy kế tiếp. Khi đích cùng mạng, bước nhảy kế tiếp là chính đích. Khi đích ở mạng khác, đó thường là bộ định tuyến mặc định. Gói IP mang đích cuối, còn tiêu đề Ethernet mang MAC cần dùng trên liên kết hiện tại.",
          "Trong cách phân chia của IEEE 802, LLC (Logical Link Control) phục vụ tầng trên. MAC (Media Access Control) xử lý định danh vật lý, khung và quy tắc truy nhập, chẳng hạn cách các trạm chia sẻ môi trường truyền."
        ],
        "example": "Máy A gửi ra ngoài mạng LAN. Khung đầu tiên có MAC đích là MAC của cổng router, trong khi gói IP bên trong mang IP đích của máy ở xa. Sau khi router chuyển tiếp qua một liên kết Ethernet khác, gói IP được bọc trong khung mới."
      },
      {
        "title": "1.1. Điều khiển truy nhập môi trường MAC và điều khiển liên kết LLC",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 4–6.",
        "points": [
          "Với dành quyền truyền bằng điều khiển tập trung, một bộ điều khiển đến lượt sẽ trao quyền phát cho từng trạm. Bài giảng phân biệt hỏi vòng tập trung (Roll Call Polling) với hỏi vòng bán tập trung (Hub Polling). Hỏi vòng tránh việc hai trạm cùng được cấp quyền, nhưng trao đổi hỏi và chờ lượt tạo chi phí.",
          "Với dành quyền truyền phân tán, quyền có thể được biểu diễn bằng thẻ bài. Trong Token Ring, thẻ đi quanh vòng. Trong Token Bus, các trạm nối trên đường trục nhưng chuyền thẻ theo thứ tự vòng logic. Trạm giữ thẻ được quyền truyền rồi chuyển quyền cho trạm sau.",
          "Với truy nhập ngẫu nhiên, các trạm tự quyết định lúc thử phát theo giao thức. Khi nhiều trạm cạnh tranh cùng môi trường, giao thức cần quy tắc xử lý xung đột hoặc giảm xác suất xung đột. Ethernet bán song công và Wi‑Fi là hai bối cảnh sẽ gặp lại ở phần mạng cục bộ.",
          "LLC tạo giao diện chung để các giao thức tầng mạng dùng những công nghệ đường truyền khác nhau. Theo IEEE 802.2, DSAP (Destination Service Access Point) xác định điểm truy xuất dịch vụ đích, còn SSAP (Source Service Access Point) xác định điểm truy xuất dịch vụ nguồn. Địa chỉ MAC chỉ giao diện mạng, trong khi DSAP và SSAP nhận diện dịch vụ logic.",
          "Các dịch vụ LLC được chọn tùy cách vận hành. Một số chế độ có xác nhận, kiểm soát luồng hoặc lỗi. Ethernet II thường nhận diện giao thức được đóng gói bằng trường EtherType."
        ]
      },
      {
        "title": "2.1. Phương tiện hữu tuyến, vô tuyến và cáp đồng trục",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 7–13 và bảng slide 29. Đối chiếu Ethernet đồng trục theo tài liệu Ethernet của Cisco và Oracle.",
        "points": [
          "Phương tiện hữu tuyến trong bài gồm cáp đồng trục, cáp xoắn đôi và cáp quang. Ví dụ vô tuyến là Wi‑Fi và Bluetooth. Khi so sánh, xét khoảng cách mỗi đoạn, tốc độ và độ trễ, nhiễu, công lắp đặt, chi phí và cách bố trí thiết bị.",
          "Cáp đồng trục có lõi dẫn điện, lớp điện môi cách điện, lớp kim loại che chắn và vỏ nhựa bảo vệ. Lớp che chắn giảm ảnh hưởng nhiễu điện từ. ARCnet là ví dụ lịch sử ở mức 2,5 Mb/s hay dùng sơ đồ hình sao. Ethernet đồng trục 10 Mb/s dùng đường trục kiểu bus.",
          "Các mã cáp nêu trong bài tương ứng họ RG-8 hoặc loại cáp đồng trục dày cho Thicknet, RG-58 cho Thinnet, RG-59 cho truyền hình cáp và RG-62 trong một số mạng ARCnet. Khi thay cáp, cần đối chiếu cả trở kháng và chuẩn hệ thống.",
          "Thinnet (10BASE2) dùng cáp đồng trục mảnh, khớp BNC chữ T ở trạm và đầu kết cuối ở hai đầu bus. Thicknet (10BASE5) dùng cáp đồng trục dày, bộ thu phát gắn vào trục và cáp AUI 15 chân nối bộ thu phát với trạm. Đọc slide 12–13 và sơ đồ nối đúng theo hai biến thể này.",
          "Mốc lịch sử của một đoạn là 185 m cho 10BASE2 và 500 m cho 10BASE5, cùng tốc độ 10 Mb/s. Đầu kết cuối khớp trở kháng hạn chế phản xạ tín hiệu ở điểm cuối đường trục."
        ],
        "example": "Trong một đoạn 10BASE2 có ba PC, mỗi PC nối vào nhánh của một đầu chữ T, còn cả hai đầu trục gắn terminator. Một đoạn cáp bị tháo mà bỏ đầu trục hở có thể làm cả đoạn bus liên lạc chập chờn."
      },
      {
        "title": "2.1. Cáp xoắn đôi, chống nhiễu và cách bấm T568A/T568B",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 14–21. Đối chiếu tài liệu cáp 10/100/1000 Ethernet của Cisco.",
        "points": [
          "Một cặp xoắn gồm hai dây đồng quấn với nhau. Sự cân bằng điện và cách xoắn giúp giảm nhiễu thu vào, nhiễu phát ra và xuyên âm giữa các cặp. UTP dùng cặp xoắn không có lớp chắn kim loại. STP là cách gọi nhóm cáp có chắn nhiễu. FTP thường chỉ cáp có lá kim loại bao quanh nhóm cặp dây, ví dụ F/UTP.",
          "UTP là lựa chọn phổ biến trong Ethernet 10BASE‑T và 100BASE‑TX. Các cổng Ethernet đồng thường dùng đầu modular 8P8C, thường gọi RJ45. Bài giảng cũng minh họa đầu DB‑9 và các mốc 16, 155, 500 Mb/s cho các hệ cáp STP lịch sử. Với Ethernet, tốc độ và chiều dài cho phép phụ thuộc chuẩn truyền, loại cáp và chất lượng kênh. Mốc 100 m là chiều dài kênh thường gặp của Ethernet xoắn đôi.",
          "Bảng phân hạng lịch sử của bài đi từ loại 1 dùng thoại, loại 2 gắn với 4 Mb/s, loại 3 với Ethernet 10 Mb/s, loại 4 với Token Ring 16 Mb/s đến loại 5 với Ethernet 100 Mb/s. Đây là cách đọc bảng tương ứng ứng dụng trong bài.",
          "Theo ANSI/TIA/EIA‑568, thứ tự chân 1–8 ở đầu T568A là trắng-lục, lục, trắng-cam, lam, trắng-lam, cam, trắng-nâu, nâu. Ở T568B là trắng-cam, cam, trắng-lục, lam, trắng-lam, lục, trắng-nâu, nâu. Lam và nâu giữ nguyên vị trí giữa hai cách.",
          "Cáp thẳng bấm A–A hoặc B–B. Cáp chéo kiểu 10/100 bấm A–B, đổi hai cặp dùng ở chân 1–2 và 3–6. Với cổng đời cũ, PC–switch hoặc switch–router thường dùng cáp thẳng. PC–PC, switch–switch, router–router và PC–router thường dùng cáp chéo. Auto‑MDI/MDIX ở thiết bị hỗ trợ sẽ tự xử lý việc đảo cặp."
        ],
        "example": "Để nối PC với switch không có Auto‑MDI/MDIX, bấm cả hai đầu theo T568B và dùng máy kiểm tra để thấy 1→1, 2→2, …, 8→8. Khi thử cáp chéo 10/100, máy kiểm tra sẽ thấy 1→3, 2→6, 3→1 và 6→2."
      },
      {
        "title": "2.1. Phân hạng cáp mạng Cat 5, Cat 5e, Cat 6 và Cat 6A",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 22–23. Đối chiếu hướng dẫn 10GBASE‑T của Cisco.",
        "points": [
          "Cat 5 được đặc tả đến 100 MHz. Bài giảng gắn loại cáp này với Ethernet 10/100 Mb/s. Dây lõi đặc thường đi cố định trong trục hoặc tường. Dây lõi bện mềm, phù hợp làm dây nhảy. Cat 5e siết chỉ tiêu xuyên âm và thường dùng cho Gigabit Ethernet, với giới hạn chiều dài kênh của chuẩn Ethernet tương ứng.",
          "Cat 6 được đặc tả đến 250 MHz. Một số cấu trúc dùng lõi ngăn hình chữ thập để tách bốn cặp và giảm xuyên âm. 10GBASE‑T trên Cat 6 có điều kiện về khoảng cách và nhiễu giữa các cáp. Bài giảng dùng mốc 37 m trong ví dụ. Một số hệ thống đạt tới 55 m với điều kiện triển khai phù hợp.",
          "Cat 6A được đặc tả đến 500 MHz, hướng tới 10GBASE‑T trên kênh phù hợp dài tới 100 m. Kích thước và giá có thể cao hơn. Phân hạng theo MHz mô tả đặc tính tần số của cáp. Mb/s hoặc Gb/s mô tả tốc độ bit của đường truyền."
        ],
        "example": "Nếu cần thiết kế tuyến 10 Gb/s bằng cáp xoắn đôi dài 95 m, chọn một kênh Cat 6A đạt chuẩn, gồm cả dây nhảy, ổ cắm và đầu nối. Khi kiểm tra, xác nhận kết quả đo của cả kênh thay vì chỉ đọc nhãn dây."
      },
      {
        "title": "2.1. Cáp quang và đối chiếu môi trường hữu tuyến",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 24–29, gồm sơ đồ cấu tạo, đầu ST/SC và bảng so sánh.",
        "points": [
          "Cáp quang truyền tín hiệu bằng ánh sáng qua sợi thủy tinh hoặc nhựa. Chiết suất của lõi cao hơn lớp cladding để giữ ánh sáng trong sợi. Lớp phủ bảo vệ sợi khỏi ẩm và trầy xước, sợi gia cường aramid chịu lực kéo, vỏ ngoài chịu các tác động cơ học và môi trường.",
          "Single-mode (SM) có lõi khoảng 9 µm, giới hạn số mode truyền và phù hợp liên kết xa. Hai bước sóng thường gặp trong bài là 1.310 nm và 1.550 nm. Multimode (MM) thường có lõi 50 hoặc 62,5 µm, dùng LED hay laser tùy ứng dụng và thường gặp ở 850 nm hoặc 1.300 nm. MM hay dùng cho liên kết nội bộ ngắn hơn. Cự ly thực tế phụ thuộc loại sợi, bộ thu phát và ngân sách công suất quang.",
          "Hình trong bài phân biệt lõi, cladding, vỏ bảo vệ và minh họa đầu quang ST và SC. Khi chọn linh kiện, cần khớp loại sợi, bước sóng, đầu nối, loại bộ thu phát và mức suy hao cho phép.",
          "Bảng so sánh minh họa của bài dùng các mốc UTP 100 m ở 10–100 Mb/s, STP 100 m ở 16–500 Mb/s, Thinnet 185 m ở 10 Mb/s, Thicknet 500 m ở 10 Mb/s và quang 2.000 m ở 2 Gb/s. Đây là các thông số của những cấu hình được chọn để so sánh. Khả năng thực tế của mỗi tuyến phải xét theo chuẩn cụ thể.",
          "Theo bảng, UTP dễ lắp và chi phí thấp nhưng nhạy nhiễu hơn STP. Thinnet ít nhiễu và dễ xử lý hơn Thicknet. Quang miễn nhiễu điện từ, thường có lợi cho tuyến dài và đòi hỏi thi công hoặc đo kiểm chuyên biệt."
        ],
        "example": "Một tuyến nối hai tòa nhà đi qua khu vực có động cơ lớn thường phù hợp cáp quang. Sau khi chọn tốc độ chuẩn, đối chiếu số km cho phép và cộng suy hao ở đầu nối, mối hàn và chiều dài sợi."
      },
      {
        "title": "2.1. Wi‑Fi và các biến thể IEEE 802.11 trong bài",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 30–32.",
        "points": [
          "Wi‑Fi cung cấp kết nối mạng cục bộ không dây qua sóng vô tuyến theo họ chuẩn IEEE 802.11. Điểm truy nhập có thể nối WLAN vào mạng có dây để truy cập máy chủ nội bộ hoặc Internet. Chất lượng liên kết phụ thuộc cường độ tín hiệu, nhiễu, kênh, băng thông kênh, ăng-ten và vật cản.",
          "802.11 đời đầu (1997) được bài nêu ở 2,4 GHz tới 2 Mb/s. 802.11b (1999) dùng 2,4 GHz tối đa 11 Mb/s. 802.11a cùng thời kỳ dùng 5 GHz tới 54 Mb/s. 802.11g (2003) đưa tốc độ 54 Mb/s về băng 2,4 GHz.",
          "802.11n (2009) có thể dùng 2,4 hoặc 5 GHz và đưa MIMO vào để truyền qua nhiều luồng không gian và nhiều ăng-ten. Tốc độ PHY có thể đạt 600 Mb/s khi cấu hình đủ điều kiện. 802.11ac (2013) dùng 5 GHz, tận dụng kênh rộng và nhiều luồng. Mức khoảng 1,73 Gb/s trong slide là ví dụ cấu hình, còn lưu lượng ứng dụng thấp hơn tốc độ PHY do phần điều khiển và môi trường chung.",
          "Slide minh họa các khoảng 70–150 m với b, 40–100 m với a, 80–200 m với g và 100–250 m với n. Các khoảng này phụ thuộc bối cảnh đo. Trong không gian nhiều vách, 2,4 GHz thường xuyên vật cản tốt hơn, còn 5 GHz có thể thuận lợi khi cần giảm cạnh tranh ở băng 2,4 GHz."
        ]
      },
      {
        "title": "2.1. Bluetooth và các mốc từ 1.0 đến 5.0",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 33–35. Đối chiếu Bluetooth SIG, Bluetooth Core 5.0.",
        "points": [
          "Bluetooth dùng băng ISM 2,4 GHz để nối các thiết bị ở khoảng cách ngắn, chẳng hạn bàn phím, tai nghe hoặc cảm biến. Một nhóm thiết bị cá nhân có thể hình thành PAN. Sự khác biệt giữa Bluetooth Classic (BR/EDR), Bluetooth High Speed và Bluetooth Low Energy (LE) quyết định cách hiểu số liệu tốc độ.",
          "Nhóm 1.0, 1.1 và 1.2 là các thế hệ đầu. Tốc độ Basic Rate ở PHY là 1 Mb/s. Ứng dụng có thể nhận ít hơn do overhead. Bản 1.1 cải thiện tính tương thích. Bản 1.2 có các cải tiến về ổn định liên kết và chất lượng truyền âm thanh.",
          "Các bản 2.0 + EDR và 2.1 + EDR tăng tốc độ và cải thiện trải nghiệm kết nối. EDR có tốc độ PHY tới 3 Mb/s, còn thông lượng dữ liệu thực thấp hơn. Bản 3.0 + HS đưa ra khả năng chuyển dữ liệu nhanh hơn qua cơ chế High Speed, với mốc khoảng 24 Mb/s trong bài.",
          "Core 4.0 đưa Bluetooth Low Energy vào để các thiết bị cần pin lâu có thể trao đổi gói ngắn. Core 4.2 cải thiện bảo mật dữ liệu LE và hỗ trợ kết nối IP qua đặc tả phù hợp. Core 5.0 thêm LE 2M ở mức PHY 2 Mb/s và LE Coded tăng tầm bằng mã sửa lỗi, với tốc độ dữ liệu thấp hơn tùy chế độ mã hóa.",
          "Để đọc biểu đồ slide 35, đối chiếu số liệu với công nghệ PHY hoặc chế độ HS tương ứng. Mốc khoảng bốn lần tầm hoạt động gắn với LE Coded khi so với LE 1M trong điều kiện tương đương. Mốc tốc độ của LE 2M là 2 Mb/s ở PHY."
        ],
        "example": "Cảm biến dùng pin gửi gói nhỏ ở xa có thể ưu tiên LE Coded nếu cả hai đầu hỗ trợ. Thiết bị cần gửi nhiều dữ liệu trong phạm vi gần có thể ưu tiên LE 2M và kiểm tra thông lượng ứng dụng thực tế."
      },
      {
        "title": "2.2. Card mạng NIC, repeater và hub",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 36–46.",
        "points": [
          "NIC (Network Interface Controller hoặc Network Interface Card) là giao diện giúp máy vào mạng. NIC Ethernet có dây nhận cáp, còn NIC Wi‑Fi dùng vô tuyến. Hình slide 38–39 minh họa máy trạm vào WLAN qua giao diện không dây và vào LAN có dây qua switch hoặc hub.",
          "Địa chỉ Ethernet MAC thường dài 48 bit (6 byte). Với cách cấp địa chỉ phổ biến, ba byte đầu thuộc tiền tố tổ chức đăng ký (OUI) và phần sau do tổ chức cấp. Địa chỉ quản trị cục bộ hoặc địa chỉ Wi‑Fi ngẫu nhiên dùng quy tắc khác. Một máy có nhiều giao diện có thể mang nhiều MAC.",
          "Repeater ở tầng vật lý nhận và tái tạo tín hiệu suy yếu để vượt giới hạn từng đoạn truyền. Hai đoạn phải tương thích về cách mã hóa và công nghệ liên kết. Repeater xử lý mức tín hiệu hoặc bit. Việc quyết định chuyển khung theo địa chỉ thuộc thiết bị tầng liên kết.",
          "Hub là repeater nhiều cổng. Dây nhìn như hình sao, nhưng các trạm chia sẻ cùng một miền va chạm như bus. Hub lặp tín hiệu nhận được sang các cổng còn lại, các trạm có thể đồng thời thấy đường truyền bận và va chạm nếu phát cùng lúc.",
          "Phân theo phần cứng: hub đơn có số cổng cố định, hub mô-đun nhận thêm mô-đun cổng hoặc chuẩn kết nối để mở rộng, hub phân tầng (stackable) hỗ trợ ghép các thiết bị theo thiết kế của hãng. Ghép nhiều hub vẫn cần tuân thủ giới hạn độ trễ và số tầng của Ethernet bán song công.",
          "Phân theo khả năng: hub thụ động chỉ cung cấp kết nối, hub chủ động tái tạo tín hiệu, hub thông minh thêm giám sát như thông báo trạng thái và SNMP. Một số thiết bị quản trị đời cũ có tính năng riêng của hãng. Phân đoạn VLAN là chức năng điển hình của switch quản trị."
        ],
        "example": "Năm PC cắm vào hub có năm nhánh cáp nhưng chỉ một miền va chạm. Đổi sang switch với các liên kết song công toàn phần cho phép các cặp truyền độc lập khi tài nguyên bên trong và cổng đích còn đủ."
      },
      {
        "title": "2.2. Bridge, switch, bảng CAM và ma trận ghép cổng",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 47–54 và hình minh họa slide 56–57.",
        "points": [
          "Bridge hoạt động ở tầng 2 để nối hai hoặc nhiều phân đoạn LAN tương thích ở mức liên kết. Nó đọc MAC trong tiêu đề khung để chọn chuyển tiếp hay lọc. Nhờ giữ lại lưu lượng unicast nội bộ của một phân đoạn, bridge giúp giảm tải cho phân đoạn kia. Broadcast vẫn đi qua các cổng phù hợp trong cùng miền quảng bá.",
          "Switch Ethernet tầng 2 về nguyên lý là bridge nhiều cổng. Mỗi cổng tạo một phân đoạn vật lý riêng và có thể thương lượng 10/100/1000 Mb/s hay mức khác tùy phần cứng. Liên kết song công toàn phần cho phép gửi và nhận đồng thời. Một cổng uplink vẫn có thể là điểm nghẽn nếu nhiều cổng cùng dồn dữ liệu.",
          "Switch học bằng MAC nguồn của khung đến và gắn nó với cổng vào, thường lưu trong bảng MAC hay CAM. Các mục động có thời gian hết hạn. Switch tra MAC đích để quyết định cổng ra. Đích đã biết khác cổng vào thì chuyển đúng cổng. Đích cùng cổng vào thì lọc. Đích chưa biết hoặc broadcast được phát ra các cổng đủ điều kiện trong cùng VLAN, trừ cổng nhận.",
          "Sơ đồ ma trận ghép cổng ở slide 52 minh họa mạng chuyển mạch bên trong nối cổng vào với cổng ra, có bộ đệm tại cổng. Các kết nối 1→5 và 3→6 có thể chạy đồng thời khi đích khác nhau. Khi nhiều luồng tranh chấp cùng một cổng ra, bộ đệm và chính sách xếp hàng quyết định thứ tự phát.",
          "Địa chỉ MAC là thông tin quyết định của bridge và switch lớp 2. Router chọn bước nhảy theo IP và bảng định tuyến. Đây là cách phân biệt phạm vi xử lý, kể cả khi một thiết bị phần cứng tích hợp nhiều chức năng."
        ],
        "example": "A (cổng 1) gửi unicast tới B (cổng 2) lúc bảng CAM trống. Switch học A→1 rồi phát khung qua các cổng còn lại trong VLAN. B đáp lại, switch học B→2. Khung A→B kế tiếp được chuyển thẳng cổng 2."
      },
      {
        "title": "2.2. Chế độ chuyển khung cut-through và store-and-forward",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 55–57.",
        "points": [
          "Cut-through có thể bắt đầu gửi sau khi đọc đủ thông tin để xác định cổng ra, thường dựa vào MAC đích. Độ trễ tại switch giảm, đặc biệt khi các liên kết có tốc độ tương thích. Khung hỏng có thể đã được gửi một phần trước khi FCS ở cuối khung được nhận.",
          "Store-and-forward đệm toàn bộ khung rồi kiểm tra kích thước và FCS trước khi chuyển. Khung lỗi có thể bị giữ lại và bỏ. Bộ đệm cũng giúp nối các cổng khác tốc độ, đổi lại là thời gian chờ nhận trọn khung.",
          "Phần cứng thực tế có thể đổi chế độ theo tốc độ cổng hoặc tình trạng lỗi. Khi làm bài, xác định rõ đề cho phép phát lúc đã đọc địa chỉ đích hay yêu cầu đọc và kiểm tra đủ cả khung."
        ],
        "example": "Với khung 1.500 byte vào cổng 100 Mb/s, thời gian nhận phần 1.500 byte là 1.500 × 8 ÷ 100.000.000 ≈ 120 µs. Store-and-forward cần đợi phần này vào xong trước khi chuyển, còn cut-through có thể bắt đầu sớm hơn khi cổng ra sẵn sàng."
      },
      {
        "title": "2.2. Modem, các họ đường truyền và chế độ bridge/route",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 58–62.",
        "points": [
          "Modem là modulator–demodulator. Điều chế biến dữ liệu số thành dạng tín hiệu phù hợp với môi trường. Giải điều chế phục hồi dữ liệu từ tín hiệu nhận. Ba đại lượng cơ bản của sóng mang có thể được thay đổi theo dữ liệu là biên độ, pha và tần số.",
          "Bài liệt kê modem quay số tương tự qua đường thoại, modem ADSL/xDSL trên dây điện thoại, modem cáp trên mạng truyền hình, thiết bị truyền thông qua lưới điện và modem vệ tinh. Thiết bị kết cuối thuê bao quang thường được gọi là ONT hoặc ONU trong mạng quang thụ động.",
          "Sơ đồ cho thấy dữ liệu số đi từ máy vào modem, tín hiệu phù hợp chạy trên đường, rồi modem đầu kia phục hồi dữ liệu số. Sơ đồ xDSL minh họa một cổng nối đường điện thoại và một cổng Ethernet nối thiết bị nội bộ.",
          "Ở chế độ bridge, modem/router ADSL kết cuối đường DSL và chuyển lưu lượng lớp 2 về thiết bị phía trong, nơi có thể thực hiện xác thực, định tuyến hoặc NAT. Ở chế độ route, thiết bị tích hợp thực hiện định tuyến và có thể thêm NAT hoặc DHCP. Bài nêu định tuyến tĩnh và RIP như các khả năng tùy thiết bị."
        ],
        "example": "Một doanh nghiệp có router riêng muốn thiết bị đó tự thiết lập kết nối và kiểm soát chính sách mạng. Modem chạy bridge, còn router đảm nhiệm kết nối phía WAN, định tuyến giữa các mạng và NAT nếu cấu hình yêu cầu."
      },
      {
        "title": "2.2. Router, định tuyến, chuyển tiếp và dịch vụ biên",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 63–67. Đối chiếu phân mảnh theo RFC 791 và RFC 8200.",
        "points": [
          "Router hoạt động chủ yếu ở tầng mạng và dùng địa chỉ logic để nối nhiều mạng hoặc nhiều công nghệ liên kết. Routing là quá trình chọn và cài đường đi. Forwarding tra bảng theo từng gói để chọn giao diện ra và bước nhảy kế tiếp. Router có thể nối các LAN, MAN, WAN có tốc độ và môi trường khác nhau.",
          "Định tuyến tĩnh do người quản trị đặt tuyến. Định tuyến động dùng giao thức trao đổi thông tin. RIP và IGRP là ví dụ vectơ khoảng cách. EIGRP dùng cơ chế vectơ khoảng cách nâng cao. OSPF là giao thức trạng thái liên kết. BGP thuộc nhóm vectơ đường đi (path vector), dùng thuộc tính như AS_PATH giữa các hệ tự trị. Slide 63 gom BGP cùng nhóm vectơ theo cách phân loại rộng trong bài.",
          "Các cổng trong hình gồm giao diện nối mạng như Fast Ethernet hoặc serial, và cổng quản trị console/AUX. Hình ứng dụng có hai LAN phòng ban dùng router để liên lạc liên mạng và dùng chung kết nối Internet.",
          "Một router có thể quản lý xếp hàng và tắc nghẽn, ưu tiên theo chất lượng dịch vụ (QoS), gửi thông báo ICMP, giám sát và thống kê. Những đại lượng QoS cần nhớ là độ tin cậy hay mất gói, độ trễ, độ biến thiên trễ (jitter) và băng thông. NAT, DHCP, ACL và firewall là các chức năng có thể được tích hợp ở thiết bị biên.",
          "MTU giới hạn kích thước gói qua một liên kết. Trong IPv4, khi điều kiện cho phép và cờ DF chưa đặt, router có thể chia gói vượt MTU thành các mảnh, còn phía đích lắp lại. Trong IPv6, router báo Packet Too Big để nguồn xử lý theo MTU đường đi. Broadcast cục bộ nhìn chung dừng tại router."
        ],
        "example": "Máy 192.168.10.18/24 gửi cho 192.168.20.42/24. Nó chuyển khung tới default gateway. Router đối chiếu IP đích với tuyến 192.168.20.0/24 rồi chuyển gói qua giao diện bên mạng 20 với khung lớp 2 mới."
      },
      {
        "title": "2.2. Gateway và firewall",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, slide 68–70.",
        "points": [
          "Gateway có nhiều nghĩa tùy ngữ cảnh. Default gateway trong IP là bước nhảy đầu tiên thường do router tầng 3 đảm nhiệm. Gateway chuyển đổi giao thức làm trung gian giữa các kiến trúc hoặc dịch vụ không đồng nhất. Theo bài giảng, dạng thứ hai có thể xử lý từ tầng giao vận đến tầng ứng dụng, với các hệ lịch sử như TCP/IP, IPX, AppleTalk và DECnet.",
          "Gateway chuyển đổi có thể phải phiên dịch nội dung, phiên hay định dạng và kiểm soát luồng qua biên. Khối lượng xử lý tùy yêu cầu dịch. Gateway ứng dụng cũng có thể xuất hiện trong một mạng nội bộ miễn có hai hệ thống cần trung gian.",
          "Firewall kiểm soát lưu lượng vào và ra theo chính sách. Thiết bị chuyên dụng có thể đặt giữa LAN và Internet hoặc giữa các vùng nội bộ. Firewall phần mềm có thể bảo vệ một máy. Tùy loại, việc lọc xét địa chỉ IP ở tầng 3, cổng và trạng thái kết nối ở tầng 4, hoặc thuộc tính ứng dụng ở tầng 7.",
          "Firewall quyết định dựa trên lưu lượng đi qua nó và thông tin mà nó có thể quan sát. Một luồng đã được cho phép có thể mang tệp độc. Chính sách lọc cần đi cùng bảo vệ thiết bị đầu cuối, vá lỗi và kiểm tra thích hợp tại ứng dụng. Các luồng vòng qua firewall cần được kiểm soát tại điểm khác."
        ],
        "example": "Firewall biên có thể cho phép người dùng nội bộ truy cập một dịch vụ web và chặn kết nối từ Internet đến máy trạm. Một mail gateway có thể áp dụng thêm chính sách xử lý tệp đính kèm ở tầng ứng dụng."
      },
      {
        "title": "2.2. Toàn cảnh Internet và kết nối nhiều cơ sở",
        "source": "Chương 3 – Tầng truy nhập mạng và mạng cục bộ, hai sơ đồ slide 71–72.",
        "points": [
          "Sơ đồ Internet thứ nhất đặt các mạng LAN ở nhiều tổ chức như văn phòng, cơ sở lưu trú và nhà máy. Mỗi LAN tập hợp tài nguyên cục bộ. Các cụm Internet/WAN minh họa kết nối giữa nhiều mạng khác nhau.",
          "Sơ đồ doanh nghiệp thứ hai phân biệt trung tâm dữ liệu (DC), địa điểm dự phòng (DR), chi nhánh, điểm SOHO và nhà máy. Switch lõi gom kết nối phía máy chủ hoặc máy người dùng, router WAN chọn đường giữa các cơ sở, modem kết cuối một loại đường thuê bao và firewall kiểm soát biên. Hình còn chú thích các tuyến quang, VPN site-to-site, liên kết Internet/WAN, máy chủ ứng dụng và mạng điện thoại IP.",
          "Khi đọc sơ đồ, lần theo đường đi theo từng lớp: máy truy cập vào switch hoặc Wi‑Fi, gói rời LAN qua cổng router, firewall kiểm tra lưu lượng theo chính sách, rồi tuyến WAN hoặc đường hầm đưa dữ liệu tới liên kết phía xa."
        ],
        "example": "Một máy ở chi nhánh gửi dữ liệu đến máy chủ ở trung tâm. Đường đi minh họa là máy trạm → switch chi nhánh → router và firewall biên → liên kết WAN hoặc VPN → firewall và switch tại trung tâm → máy chủ."
      },
      {
        "title": "2.3.1. Kiểm tra chẵn lẻ (parity)",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 73–74.",
        "points": [
          "Bên gửi ghép dữ liệu với các bit kiểm tra để bên nhận phát hiện lỗi đảo bit. Bài giảng phân biệt parity, kiểm tra dư thừa theo hàng và cột, và CRC.",
          "Với parity chẵn, thêm bit 0 nếu dữ liệu có số bit 1 chẵn và bit 1 nếu số bit 1 lẻ. Bên nhận đếm lại bit 1 của cả nhóm, gồm cả bit kiểm tra. Parity lẻ dùng quy tắc ngược lại.",
          "Một bit parity phát hiện mọi số lần đảo bit lẻ. Nếu số bit bị đảo là chẵn, phép kiểm tra có thể qua vì tổng giữ nguyên tính chẵn lẻ. Một bit parity cũng không xác định được vị trí lỗi."
        ],
        "example": "11011001 có 5 bit 1 nên parity chẵn là 1. 01110010 có 4 bit 1 nên parity chẵn là 0."
      },
      {
        "title": "2.3.2. VRC và LRC: kiểm tra theo ký tự và theo khối",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 75.",
        "points": [
          "VRC (Vertical Redundancy Check) gắn một bit parity cho từng ký tự. LRC (Longitudinal Redundancy Check) tạo một ký tự kiểm tra cho cả khối. Bit thứ i của LRC là parity của các bit ở vị trí i của mọi ký tự trong khối.",
          "Trong bảng slide, các ký tự nằm theo cột và các vị trí bit nằm theo hàng. VRC kiểm tra từng cột, LRC kiểm tra từng hàng. Một lỗi đơn cho vị trí tại giao điểm hàng và cột sai. Bốn lỗi ở bốn góc một hình chữ nhật có thể lọt qua cả hai phép kiểm tra.",
          "Bài giảng dùng checksum như một tên gọi rộng cho dữ liệu kiểm tra. Trong TCP/IP, checksum Internet dùng phép cộng bù một trên các từ 16 bit, khác với cách lấy parity từng vị trí của LRC."
        ],
        "example": "Với ba nhóm 1011, 0110 và 0011, LRC chẵn là 1011 XOR 0110 XOR 0011 = 1110. XOR của cả bốn nhóm bằng 0000."
      },
      {
        "title": "2.3.3. CRC và phép chia modulo 2",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 76–79.",
        "points": [
          "Gọi M là dữ liệu k bit, P là số chia n + 1 bit đã thống nhất, R là phần dư n bit và T là khung k + n bit. Bên gửi nối n bit 0 vào M, chia modulo 2 cho P rồi thay n bit 0 bằng R. Khi đó T chia hết cho P.",
          "Phép cộng và trừ modulo 2 đều là XOR, không nhớ và không mượn. Trong phép chia, nếu bit đầu cửa sổ là 1 thì XOR với P đã căn chỉnh. Nếu là 0 thì bỏ qua vị trí đó và lấy tiếp bit.",
          "Bên nhận chia T cho cùng P. Phần dư khác 0 báo có lỗi. Phần dư bằng 0 nghĩa là phép kiểm tra không phát hiện lỗi. Khả năng phát hiện từng mẫu lỗi tùy vào đa thức sinh."
        ],
        "example": "Theo slide 79, M = 1010001101, P = 110101, n = 5. Chia 101000110100000 cho P được R = 01110. Khung phát là 101000110101110. Khi chia lại cho P, phần dư là 00000."
      },
      {
        "title": "2.3.4. CRC dưới dạng đa thức",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 80–82.",
        "points": [
          "Diễn giải chuỗi bit thành đa thức trong GF(2), với bit phải nhất là hệ số của x⁰. Chẳng hạn 110101 là x⁵ + x⁴ + x² + 1. Nhân với xⁿ tương đương dịch trái n bit.",
          "R(x) là phần dư của xⁿM(x) khi chia P(x). Khung phát T(x) = xⁿM(x) + R(x). Vì R(x) + R(x) = 0 trong GF(2), T(x) chia hết cho P(x).",
          "Với bài toán ở slide 79–82, M(x) = x⁹ + x⁷ + x³ + x² + 1 và R(x) = x³ + x² + x. Viết R với đủ năm bit thành 01110."
        ]
      },
      {
        "title": "3.1. Mạng cục bộ và kiến trúc LAN",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 83–85.",
        "points": [
          "LAN nối các máy tính, máy chủ, máy in và thiết bị mạng trong phạm vi cục bộ như phòng, tòa nhà hoặc khuôn viên. Slide mô tả phạm vi thông thường ở mức vài kilômét. Cách tổ chức và quản trị cục bộ cũng phân biệt LAN với WAN.",
          "Các chức năng LAN cơ bản thuộc tầng Vật lý và Liên kết dữ liệu trong OSI, tương ứng phần Truy nhập mạng của TCP/IP. Chức năng kết nối hai mạng IP thuộc lớp định tuyến.",
          "Mô tả LAN cần nêu topo vật lý (dây nối ra sao), topo logic (tín hiệu đi thế nào) và phương thức truy nhập. Bài giảng xét topo bus, vòng, sao và các phương thức CSMA/CD, Token Bus, Token Ring."
        ]
      },
      {
        "title": "3.2.1. Topo tuyến tính, vòng và hình sao",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 86–93.",
        "points": [
          "Bus dùng chung đường trục. Trạm nối qua đầu chữ T kiểu BNC hoặc transceiver. Tín hiệu lan theo hai hướng, còn terminator hai đầu hấp thụ tín hiệu để tránh phản xạ. Bus ít cáp và rẻ, nhưng có giới hạn chiều dài, số trạm và khó khoanh vùng khi cáp trục bị hở hoặc đứt.",
          "Vòng cổ điển chuyển tín hiệu theo một chiều từ trạm này sang trạm kế tiếp. Các trạm có thể được cấp quyền phát theo lượt. Một mắt xích lỗi có thể làm đứt vòng, nên có thể dùng vòng dự phòng hoặc cơ chế bỏ qua nút lỗi. Việc nối và quản trị vòng thường phức tạp hơn.",
          "Hình sao nối từng máy đến thiết bị trung tâm bằng liên kết riêng. Hub lặp tín hiệu, switch chuyển khung theo MAC và router làm điểm định tuyến. Hỏng một nhánh thường chỉ ảnh hưởng thiết bị tại nhánh đó, còn hỏng thiết bị trung tâm có thể ảnh hưởng cả cụm."
        ],
        "example": "Hai mạng có dây hình sao. Khi dùng hub, các trạm chia một miền va chạm. Khi dùng switch và liên kết song công, từng cổng có liên kết riêng."
      },
      {
        "title": "3.2.2. CSMA/CD và các quy tắc kiên trì",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 94–99.",
        "points": [
          "Trong CSMA, trạm kiểm tra môi trường trước khi phát. Hai trạm vẫn có thể cùng phát vì tín hiệu của trạm kia chưa kịp tới. Trạm nghe môi trường đang bận thì hoãn phát.",
          "Non-persistent chọn thời gian chờ ngẫu nhiên rồi nghe lại. 1-persistent nghe liên tục và phát ngay khi đường truyền rỗi. p-persistent phát với xác suất p tại khe rỗi, hoặc đợi khe kế tiếp với xác suất 1 − p.",
          "CD là phát hiện va chạm. Trạm nghe trong khi phát (Listen While Talk). Khi có va chạm, trạm dừng gửi khung, phát tín hiệu jam, chờ backoff ngẫu nhiên rồi thử lại. CSMA/CD gắn với Ethernet chia sẻ bán song công. Ethernet chuyển mạch song công không cần cơ chế này."
        ],
        "example": "Nếu A và B cùng gặp va chạm, A có thể chọn chờ ít khe hơn B. Khoảng chờ ngẫu nhiên giúp hai trạm tránh phát lại đồng thời."
      },
      {
        "title": "3.2.3. Token Bus, Token Ring và bảo trì vòng",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 100–106.",
        "points": [
          "Token Bus có đường truyền vật lý dạng bus nhưng thẻ bài đi theo vòng logic, có thể bỏ qua các trạm không tham gia vòng. Trạm giữ thẻ được phát trong thời gian giới hạn rồi chuyển thẻ đến trạm kế tiếp.",
          "Trong Token Ring, trạm nguồn lấy thẻ rỗi và phát khung dọc vòng. Trạm đích sao chép dữ liệu và cập nhật trạng thái. Khung tiếp tục quay về trạm nguồn để được gỡ khỏi vòng và thẻ tiếp tục lưu chuyển. MAU có thể làm cáp có dạng sao trong khi tín hiệu đi theo vòng logic.",
          "Trong quy trình bầu Active Monitor được minh họa, trạm ứng cử có địa chỉ MAC cao nhất thắng. Trạm giám sát hỗ trợ tái tạo thẻ và dọn khung quay vòng. Các trạm theo dõi láng giềng và MAU có thể bỏ qua nhánh lỗi.",
          "Truy nhập theo thẻ thường dễ dự đoán thời gian chờ khi tải lớn nhưng cần duy trì vòng. Khi tải nhẹ, trạm có thể phải chờ thẻ dù đường truyền đang rảnh. CSMA/CD đơn giản hơn trên môi trường chia sẻ cổ điển."
        ]
      },
      {
        "title": "4.1. Họ IEEE 802 và quy tắc 5-4-3",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 107–110.",
        "points": [
          "Các mục chính trong slide gồm IEEE 802.1 (kiến trúc, liên kết và quản trị mạng, gồm 802.1Q về VLAN), 802.2 (LLC), 802.3 (Ethernet) và 802.11 (mạng cục bộ không dây).",
          "Các mục lịch sử gồm 802.4 (Token Bus), 802.5 (Token Ring), 802.6 (MAN), 802.9 (thoại và dữ liệu tích hợp), 802.10 (an toàn LAN), 802.12 (100VG-AnyLAN) và dự án 802.14 cho truyền dữ liệu qua mạng cáp truyền hình.",
          "Quy tắc 5-4-3 dành cho Ethernet chia sẻ cổ điển dùng repeater. Giữa hai trạm có tối đa 5 đoạn mạng, 4 bộ lặp và 3 đoạn có trạm. Các đoạn còn lại chỉ nối bộ lặp. Quy tắc này giới hạn trễ để cơ chế phát hiện va chạm còn hoạt động trong cấu hình cổ điển."
        ]
      },
      {
        "title": "4.1.1. 10BASE5, 10BASE2 và 10BASE-T",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 110–116.",
        "points": [
          "10BASE5 dùng đồng trục dày 50 Ω trên bus, có terminator 50 Ω ở hai đầu. Mỗi đoạn tối đa 500 m, 100 điểm gắn, cách ít nhất 2,5 m. Transceiver nối với NIC bằng cáp AUI tối đa 50 m. Sơ đồ cho thấy các nhóm chân phát, thu, báo va chạm, cấp nguồn và chống nhiễu.",
          "10BASE2 dùng đồng trục mỏng 50 Ω, đầu BNC và đầu nối chữ T. Mỗi đoạn tối đa 185 m, 30 trạm và khoảng cách giữa trạm ít nhất 0,5 m. Bảng slide nêu giới hạn lịch sử 1.024 trạm và repeater cộng lại trong cấu hình được xét.",
          "10BASE-T dùng cáp xoắn đôi UTP và đầu 8P8C thường gọi là RJ45, tối đa 100 m từ trạm đến hub hoặc switch. Số trạm nối trực tiếp phụ thuộc số cổng. Hub tạo sao vật lý, bus logic. Switch tách từng liên kết. Cả ba biến thể có tốc độ danh định 10 Mb/s."
        ],
        "example": "Nếu ba đoạn có máy và hai đoạn nối có tổng 1.000 m, mô hình bài giảng cho 3 × 500 + 1.000 = 2.500 m với 10BASE5, hoặc 3 × 185 + 1.000 = 1.555 m với 10BASE2. Đây là chiều dài nhiều đoạn, khác giới hạn mỗi đoạn."
      },
      {
        "title": "4.1.2. Fast, Gigabit và 10 Gigabit Ethernet",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 117–118.",
        "points": [
          "Fast Ethernet đạt 100 Mb/s. 100BASE-TX dùng hai đôi UTP Cat 5 hoặc cáp STP phù hợp. 100BASE-FX dùng hai sợi quang đa mode. TX và FX dùng mã 4B/5B. 100BASE-T4 dùng bốn đôi UTP Cat 3 hoặc Cat 5 và mã 8B/6T.",
          "100BASE-T4 hoạt động bán song công. 100BASE-TX và FX có thể chạy song công với thiết bị hỗ trợ. CSMA/CD chỉ có vai trò ở chế độ bán song công.",
          "IEEE 802.3z cho tốc độ 1 Gb/s, gồm 1000BASE-SX và LX qua sợi quang, CX qua cáp đồng bọc chống nhiễu. IEEE 802.3ab đưa 1000BASE-T lên cáp xoắn đôi đồng. IEEE 802.3ae đặc tả các biến thể 10 Gigabit Ethernet trên sợi quang, 10 Gb/s."
        ]
      },
      {
        "title": "4.2. MAU và định dạng khung Token Ring",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 119–124.",
        "points": [
          "MAU (Multistation Access Unit) đưa các trạm vào một vòng tín hiệu qua các cáp nhánh. Cổng RI (Ring In) nối từ MAU trước, RO (Ring Out) nối sang MAU kế tiếp. Hình lịch sử minh họa đầu IBM Type 1 và đầu kiểu RJ45 trên cáp Type 3.",
          "SD (Starting Delimiter, 1 byte) báo bắt đầu token hoặc khung. AC (Access Control, 1 byte) điều khiển quyền truy nhập. FC (Frame Control, 1 byte) phân biệt dữ liệu LLC với thông tin điều khiển MAC.",
          "DA và SA là địa chỉ đích và nguồn (16 hoặc 48 bit theo sơ đồ). Data chứa thông tin truyền. FCS dài 4 byte áp dụng CRC-32 lên FC, DA, SA và Data. ED (Ending Delimiter, 1 byte) kết thúc khung, FS (Frame Status, 1 byte) báo trạng thái nhận.",
          "Trình tự khung dữ liệu là SD → AC → FC → DA → SA → Data → FCS → ED → FS. Token rỗi có ít trường hơn khung dữ liệu."
        ]
      },
      {
        "title": "4.3. FDDI và vòng quang kép",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 125–131.",
        "points": [
          "FDDI (Fiber Distributed Data Interface) dùng hai vòng quang ngược chiều và thẻ bài. Vòng chính thường mang dữ liệu. Thiết bị nối kép có thể nối vòng chính và vòng phụ quanh điểm đứt (wrap) để duy trì đường truyền.",
          "SAS là trạm nối một vòng qua bộ tập trung, DAS là trạm nối cả hai vòng. SAC là bộ tập trung nối đơn, DAC là bộ tập trung nối kép.",
          "Bảng lịch sử so sánh FDDI 100 Mb/s với Ethernet 10 Mb/s và Token Ring 4 hoặc 16 Mb/s. Giới hạn khung trong bảng là 4.500 byte, 1.518 byte, và 4.500 hoặc 18.000 byte tương ứng với tốc độ Token Ring.",
          "Cũng theo bảng, FDDI có tối đa 500 nút, khoảng 2 km giữa nút, vòng dài 100 km hoặc đường đi dài 200 km khi wrap. Ethernet cổ điển trong cấu hình đối chiếu có 1.024 nút, 500 m giữa nút, dưới 2,5 km. Token Ring có 255 nút, 300 m, dưới 42 km. Đây là số liệu của các cấu hình lịch sử trong slide.",
          "FDDI được tiêu chuẩn hóa trong hệ ANSI và ISO. Đây từng là lựa chọn mạng trục cho khuôn viên cần tốc độ cao và khả năng chịu một điểm hỏng."
        ]
      },
      {
        "title": "4.4.1. VLAN, miền quảng bá và cách phân nhóm",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 132–136.",
        "points": [
          "VLAN tạo một miền quảng bá lớp 2 logic trên hạ tầng switch dùng chung. Thiết bị cùng VLAN có thể nằm trên nhiều switch, tầng hoặc tòa nhà nếu các liên kết giữa switch mang VLAN đó.",
          "Ở mạng phẳng lớn, lưu lượng quảng bá và số người dùng tăng làm giảm phần băng thông hữu ích và khó cách ly nhóm. VLAN giảm phạm vi quảng bá và đơn giản hóa di chuyển thiết bị. Chính sách bảo mật và cân bằng lưu lượng giữa nhiều tuyến còn phụ thuộc cấu hình lớp 3.",
          "Port-based VLAN dựa vào cổng switch. MAC-based VLAN dựa vào địa chỉ MAC, có thêm chi phí quản lý địa chỉ. Protocol-based VLAN dựa vào giao thức hay thông tin logic như mạng IP, tùy cơ chế. VLAN 1 là VLAN mặc định trong tình huống của bài.",
          "Cổng access phục vụ VLAN của thiết bị đầu cuối. Trunk chở nhiều VLAN, thông thường phân biệt bằng thẻ IEEE 802.1Q. Mỗi VLAN người dùng thường được gán một subnet IP riêng."
        ],
        "example": "Slide 134 minh họa IT dùng VLAN 2 (10.0.2.0/24), HR dùng VLAN 3 (10.0.3.0/24) và Sales dùng VLAN 4 (10.0.4.0/24). Ba nhóm dùng hạ tầng chung nhưng có ba miền quảng bá."
      },
      {
        "title": "4.4.2. Định tuyến giữa các VLAN",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 137–138.",
        "points": [
          "Khi đích IP thuộc VLAN khác, máy gửi chuyển gói cho default gateway của VLAN mình. Thiết bị lớp 3 chọn đường, áp chính sách nếu có rồi đóng gói gói IP vào khung của VLAN đích.",
          "Phương án A trong hình dành một cổng router vật lý cho mỗi VLAN. Phương án B (router-on-a-stick) dùng một trunk và một subinterface cho mỗi VLAN. Phương án C dùng switch đa lớp với một giao diện logic SVI làm gateway cho từng VLAN.",
          "Phương án A dễ hiểu nhưng tốn cổng. Phương án B tiết kiệm cổng nhưng các VLAN dùng chung một liên kết đến router. Phương án C chuyển mạch và định tuyến trên cùng thiết bị hỗ trợ lớp 3."
        ],
        "example": "Máy 10.0.2.10/24 gửi đến 10.0.3.20/24. Nó tìm MAC của gateway VLAN 2, giao gói cho gateway. Gateway chọn VLAN 3 và tìm MAC đích trên VLAN đó."
      },
      {
        "title": "5.1. Khảo sát, thu thập và phân tích yêu cầu LAN",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 139–140.",
        "points": [
          "Bước 1 là thu thập yêu cầu. Ghi mục đích sử dụng, số và loại điểm cuối, vị trí, nhóm người dùng, mức sử dụng và nhu cầu mở rộng. Khảo sát mặt bằng, tuyến cáp, nguồn điện, tủ mạng, đường Internet và thiết bị hiện có.",
          "Bước 2 là phân tích dịch vụ cần có (tệp, máy in, web, thư điện tử, Internet), mô hình workgroup hay client–server, yêu cầu an toàn và băng thông tối thiểu.",
          "Chuyển yêu cầu thành tiêu chí đo được như số điểm mạng, tốc độ theo nhóm, luồng cần cách ly và điều kiện nghiệm thu. Đầu ra là phạm vi, hiện trạng và tiêu chí thiết kế."
        ],
        "example": "Một phòng 30 máy cần máy chủ nội bộ và Internet. Hãy đếm thêm uplink, máy in, cổng quản trị và chỗ mở rộng. Nêu rõ mạng sinh viên được dùng dịch vụ nào trên mạng quản trị."
      },
      {
        "title": "5.2. Giải pháp, dự toán, triển khai, kiểm thử và bảo trì LAN",
        "source": "Chuong 3 - tang truy nhap mang new.pdf · Slide 139–140.",
        "points": [
          "Thiết kế logic gồm VLAN, subnet, gateway, định tuyến, dịch vụ DHCP/DNS. Thiết kế vật lý gồm vị trí switch, uplink, điểm Wi-Fi, tuyến cáp và tủ mạng. Mạng nhỏ có thể gộp các vai trò, còn mạng khuôn viên thường tách lớp truy nhập, phân phối và lõi.",
          "Dự toán theo số ổ cắm và cổng gồm phần dự phòng. Tính chiều dài cáp theo tuyến thực tế, thiết bị, mô-đun quang, patch panel, tủ, UPS, lắp đặt và bảo trì. Chọn phương án đáp ứng băng thông, chi phí và khả năng mở rộng.",
          "Triển khai bằng đánh số, đi cáp, lắp đặt, cấu hình và ghi sơ đồ hoàn công. Kiểm thử từ lớp vật lý đến ứng dụng: đo cáp, link, VLAN, DHCP, DNS, định tuyến, băng thông, quyền truy cập và khôi phục khi ngắt dự phòng.",
          "Bảo trì gồm sao lưu cấu hình, theo dõi cổng và tải uplink, ghi nhận thay đổi, xử lý sự cố và kiểm thử lại. Phần thiết kế này diễn giải các bước trong slide 139–140. Trong tệp PDF, các slide 141–147 chỉ có tiêu đề tiếp nối."
        ],
        "example": "Hai tầng có 40 ổ cắm cần đủ cổng cho 40 điểm, uplink và dự phòng. Lập bảng vật tư theo tầng, rồi nghiệm thu sai số hoặc lỗi cáp, VLAN đúng, tốc độ và các luồng được phép."
      }
    ]
  },
  {
    "id": "ch4",
    "label": "Chương 4",
    "title": "Tầng liên mạng",
    "summary": "Theo dõi một gói IP qua nhiều mạng, đọc bảng định tuyến và tiêu đề IPv4, sử dụng ICMP để chẩn đoán rồi đối chiếu ARP và các cách kết nối WAN.",
    "source": "Chương 4 - Tầng liên mạng.pdf, 17 trang PDF, slide 1–98.",
    "sections": [
      {
        "title": "1. Liên mạng và hai mô hình dịch vụ",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 1, slide 2–6.",
        "points": [
          "Một mạng ở tầng truy nhập bị giới hạn bởi công nghệ vật lý, phạm vi môi trường truyền và miền chuyển tiếp khung. Liên mạng ghép nhiều mạng riêng qua thiết bị trung gian, theo dạng LAN–LAN, LAN–WAN hoặc WAN–WAN. Các đoạn vật lý có thể dùng chuẩn khác nhau, miễn là cùng chuyển được gói ở tầng liên mạng.",
          "Tầng liên mạng dùng sơ đồ địa chỉ logic nhất quán để mở rộng phạm vi kết nối. Ứng dụng và tầng giao vận có thể trao đổi mà không phải quản lý số lượng, loại hay bố trí router nằm giữa hai máy.",
          "Dịch vụ phi kết nối đưa từng datagram vào mạng độc lập. Hai gói cùng luồng có thể đi khác đường, về sai thứ tự hoặc bị mất. Dịch vụ hướng kết nối thiết lập đường logic trước, thường gọi là mạch ảo, rồi các thiết bị chuyển gói theo trạng thái gắn với mạch. IP cung cấp dịch vụ datagram. Một kết nối TCP chạy phía trên IP không làm IP trở thành mạng mạch ảo."
        ]
      },
      {
        "title": "2.1–2.3. Khái niệm, nguyên tắc và bảng định tuyến IP",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 2, slide 7–10.",
        "points": [
          "Định tuyến chọn hướng đi dựa trên mạng đích và metric của giao thức. Chuyển tiếp là thao tác áp dụng bảng sẵn có cho từng gói, chọn cổng ra và chặng kế tiếp. Máy đầu cuối cũng có bảng tuyến, thường gồm tuyến mạng trực tiếp và một tuyến mặc định.",
          "Gửi trực tiếp xảy ra khi đích có mặt trên cùng liên kết IP. Máy gửi chỉ cần địa chỉ lớp 2 của đích. Gửi gián tiếp đưa khung đến gateway trên liên kết cục bộ, rồi mỗi router tìm chặng tiếp. Switch lớp 2 trung chuyển khung trong LAN, còn router quyết định hướng đi của gói IP giữa các mạng.",
          "Một mục định tuyến thường có tiền tố mạng đích, cổng ra, chặng tiếp nếu cần và thông tin nguồn hoặc chi phí. Bảng có thể chứa tuyến kết nối trực tiếp, tuyến tĩnh và tuyến học động. Với các tiền tố bao phủ cùng một IP đích, tra tuyến ưu tiên tiền tố khớp dài nhất. Tiền tố mặc định 0.0.0.0/0 chỉ khớp khi không có tuyến cụ thể hơn."
        ],
        "example": "Router có tuyến 10.0.0.0/8 qua R1 và 10.2.0.0/16 qua R2. Gói đến 10.2.3.4 đi qua R2 vì /16 cụ thể hơn /8."
      },
      {
        "title": "2.4. Tuyến tĩnh, vector khoảng cách, trạng thái liên kết và metric",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 2–3, slide 11–18.",
        "points": [
          "Tuyến tĩnh do quản trị viên cấu hình, dễ dự đoán và không trao đổi bảng định tuyến. Khi sơ đồ đổi, người quản trị phải cập nhật hoặc dự liệu tuyến dự phòng. Định tuyến động tự học và điều chỉnh khi mạng thay đổi, đổi lại tiêu tốn tài nguyên tính toán và lưu lượng điều khiển.",
          "Vector khoảng cách trao đổi với láng giềng các đích đã biết và chi phí tới từng đích. Mỗi router chọn chặng kế tiếp qua láng giềng cho tổng chi phí thấp. Phương thức này không cần lưu toàn bộ sơ đồ liên kết, nhưng giao thức trao đổi cả bảng theo chu kỳ có thể tốn băng thông và hội tụ chậm khi mất tuyến.",
          "Trạng thái liên kết phổ biến thông báo LSP về láng giềng, liên kết và chi phí. Các router trong cùng phạm vi tạo cơ sở dữ liệu sơ đồ, rồi mỗi router chạy SPF từ chính mình để xây cây đường ngắn nhất và rút ra bảng định tuyến. Khi liên kết đổi, thông tin mới được lan truyền để hội tụ lại.",
          "Khi đánh giá thiết kế định tuyến, đối chiếu tính đơn giản, khả năng thích ứng, tốc độ hội tụ và khả năng tìm đường tối ưu. Metric có thể dựa vào số chặng, băng thông, độ trễ, tải hoặc độ tin cậy. MTU là giới hạn kích thước gói trên liên kết và có thể là dữ liệu bổ sung của giao thức. Giao thức quyết định đại lượng nào góp vào chi phí, theo trọng số nào."
        ],
        "example": "Đường A–B–D có chi phí 2 + 3 = 5, còn A–C–D có chi phí 1 + 8 = 9. Theo SPF với chi phí cộng dồn, chọn qua B. Nếu giao thức chỉ đếm chặng thì hai đường cùng 2 chặng."
      },
      {
        "title": "2.5. RIP, IGRP, OSPF và EIGRP",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 4, slide 19–24. Đối chiếu EIGRP theo RFC 7868.",
        "points": [
          "RIP dùng vector khoảng cách và đếm hop. Số hop lớn nhất còn đến được là 15, còn metric 16 biểu thị không đến được. RIP thường quảng bá định kỳ khoảng 30 giây. Bài giảng minh họa RIPv2 giữa hai router có hai LAN khác nhau và một mạng nối chung.",
          "IGRP là giao thức vector khoảng cách đời cũ của Cisco, dùng metric tổng hợp. Theo cấu hình mặc định, thành phần chính là băng thông và độ trễ. Tải và độ tin cậy có thể tham gia nếu chọn hệ số tương ứng. Chu kỳ quảng bá IGRP cổ điển được bài giảng nêu là 90 giây.",
          "OSPF là giao thức trạng thái liên kết. Router chạy SPF trên cơ sở dữ liệu liên kết, có thể chia mạng thành các vùng, và công bố trạng thái mới khi có thay đổi. Dù không gửi toàn bộ bảng theo chu kỳ như RIP, OSPF vẫn có bản tin Hello và làm mới thông tin trạng thái theo cơ chế riêng.",
          "EIGRP là vector khoảng cách nâng cao. Thuật toán DUAL phối hợp cập nhật để chọn đường không vòng lặp, tìm đường dự phòng khả thi khi có và hỗ trợ chia tải. EIGRP định kỳ gửi Hello để duy trì láng giềng và gửi cập nhật tuyến theo sự kiện. Mốc 90 giây trong bài giảng không nên hiểu là lịch quảng bá toàn bộ bảng của EIGRP."
        ],
        "example": "Trong sơ đồ slide, R1 nối LAN 192.168.1.0/24, R2 nối LAN 192.168.2.0/24 và hai router gặp nhau ở 192.168.3.0/24. Khi cấu hình RIPv2, mỗi router khai báo hai mạng trực tiếp của mình bằng các lệnh network trong tiến trình router rip, rồi có thể học LAN bên kia qua liên kết chung."
      },
      {
        "title": "3.1. IP, tiêu đề IPv4 và phân mảnh",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 5–7, slide 25–38.",
        "points": [
          "IPv4 đóng gói dữ liệu tầng trên thành datagram và chuyển theo địa chỉ IP đích theo cơ chế best effort. Các trường đầu gồm Version 4 bit, IHL 4 bit tính theo từ 32 bit, trường dịch vụ 8 bit và Total Length 16 bit tính cả tiêu đề. IHL 5 tương ứng 20 byte và IHL 15 là 60 byte. Datagram IPv4 có tổng độ dài tối đa 65.535 byte. Trường dịch vụ từng mang thông tin ưu tiên và kiểu dịch vụ, còn cách dùng hiện nay thường diễn giải thành DSCP và ECN.",
          "Identification 16 bit giúp nhận biết các mảnh cùng datagram. Flags có bit dành riêng, DF để cấm phân mảnh và MF báo còn mảnh phía sau. Fragment Offset 13 bit đo vị trí bắt đầu phần dữ liệu của mảnh theo đơn vị 8 byte. Trừ mảnh cuối, dữ liệu của mỗi mảnh phải là bội số của 8. Máy đích tập hợp lại các mảnh.",
          "TTL 8 bit giảm ít nhất một đơn vị tại mỗi router để gói không luẩn quẩn. Protocol 8 bit cho biết dữ liệu thuộc giao thức gì, chẳng hạn ICMP 1, TCP 6 hoặc UDP 17. Header Checksum 16 bit chỉ kiểm tra tiêu đề IPv4 và cần được tính lại khi tiêu đề thay đổi, ví dụ khi giảm TTL.",
          "Địa chỉ IPv4 nguồn và đích dài 32 bit mỗi trường. Options dùng cho thông tin tùy chọn. Padding đệm tiêu đề đến biên 32 bit. Nếu gói lớn hơn MTU ở cổng ra và DF bật, router phải bỏ gói và có thể trả ICMP báo cần phân mảnh."
        ],
        "example": "Datagram 4.000 byte gồm 20 byte tiêu đề và 3.980 byte dữ liệu qua MTU 1.500 byte, DF tắt, không có tùy chọn. Dữ liệu các mảnh là 1.480, 1.480 và 1.020 byte. Tổng độ dài tương ứng là 1.500, 1.500 và 1.040 byte. Offset là 0, 185 và 370, còn MF lần lượt là 1, 1 và 0."
      },
      {
        "title": "3.2. ICMPv4 và cách đọc kết quả Ping",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 7–9, slide 39–53.",
        "points": [
          "ICMPv4 gửi thông tin điều khiển, lỗi và chẩn đoán bên trong datagram IP, với số giao thức 1. Vì bản tin vẫn đi trong IP, nó cũng có thể bị mất. ICMP không sinh một thông báo lỗi để trả lời cho một thông báo lỗi ICMP khác. Tiêu đề chung có Type 8 bit, Code 8 bit và Checksum 16 bit bao phủ bản tin ICMP.",
          "Theo khung kinh điển của slide, bản tin lỗi trích tiêu đề IPv4 và ít nhất 8 byte đầu phần dữ liệu gói gây lỗi để bên gửi ghép thông báo với luồng tương ứng. Trường sau checksum tùy loại bản tin, chẳng hạn bộ nhận dạng, số thứ tự hoặc dữ liệu kiểm tra.",
          "Ping gửi Echo Request type 8, code 0 và đợi Echo Reply type 0, code 0. Identifier và Sequence Number ghép phản hồi với yêu cầu. Bytes là kích thước dữ liệu theo cách công cụ hiển thị, time là RTT hai chiều và TTL hiển thị thuộc gói trả lời. Request timed out nghĩa là không có phản hồi trong cửa sổ chờ, còn Destination Unreachable là đã nhận thông báo không thể đến đích.",
          "Các nhóm trong bảng bài giảng gồm truy vấn Echo, Timestamp, Address Mask, tìm router và thông báo lỗi Destination Unreachable, Source Quench, Redirect, Time Exceeded, Parameter Problem. Alternate Host Address type 6 và Information Request/Reply type 15/16 là các mục lịch sử đã được RFC 6918 đánh dấu đã loại bỏ."
        ],
        "example": "Nếu nhận reply với time=21 ms, thời gian đi và về đo được là 21 ms. Chỉ từ một giá trị TTL trên dòng reply chưa thể suy ra số router đã qua vì máy đích có thể khởi tạo TTL khác máy nguồn."
      },
      {
        "title": "3.2. ICMP báo lỗi và thay đổi hướng",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 9–11, slide 54–63. Đối chiếu Source Quench theo RFC 6633.",
        "points": [
          "Destination Unreachable type 3 sử dụng Code để phân biệt nguyên nhân, ví dụ không tới mạng, host, giao thức hoặc cổng đích, hay cần phân mảnh trong khi DF bật. Một router có thể báo không tìm được đường, còn máy đích có thể báo một cổng UDP không có ứng dụng nhận.",
          "Source Quench type 4 từng đề nghị máy gửi giảm cường độ phát khi router hoặc host không xử lý kịp. Bản tin lịch sử chứa phần đầu datagram gây ra sự kiện. RFC 6633 đã loại bỏ cơ chế này khỏi vận hành hiện hành.",
          "Redirect type 5 có thể báo cho host dùng một gateway tốt hơn trên cùng liên kết. Thông điệp mang địa chỉ IPv4 của gateway thay thế và phần đầu gói gốc để xác định đích liên quan.",
          "Time Exceeded type 11 code 0 phát sinh khi TTL hết trên đường đi, ví dụ tuyến lặp vòng. Code 1 cho biết hết thời gian chờ tập hợp mảnh. Traceroute gửi gói thăm dò với TTL tăng dần để thu phản hồi của các router trung gian. Parameter Problem type 12 báo lỗi tiêu đề nghiêm trọng và có thể chỉ vị trí byte có vấn đề bằng trường Pointer."
        ]
      },
      {
        "title": "3.2. ICMP Timestamp, tìm mặt nạ và phát hiện router",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 11–12, slide 64–71. Đối chiếu RFC 1256 và RFC 6918.",
        "points": [
          "Timestamp Request type 13 và Timestamp Reply type 14 dùng Code 0, Identifier và Sequence Number. Ba dấu thời gian là lúc gửi yêu cầu, lúc nhận yêu cầu và lúc gửi lời đáp. Đây là cơ chế lịch sử để trao đổi thông tin thời gian và ước lượng trễ. Đồng bộ đồng hồ hiện nay thường dựa vào các giao thức chuyên dụng như NTP.",
          "Address Mask Request/Reply type 17/18 từng cho phép host hỏi mặt nạ mạng con và ghép kết quả với yêu cầu qua Identifier, Sequence Number. Đây là kiểu bản tin đã loại bỏ. Cấu hình hiện nay thường cung cấp mặt nạ qua cấu hình địa chỉ hoặc DHCP.",
          "Router Advertisement type 9 quảng bá các gateway cục bộ, kích thước và số mục, thời hạn hiệu lực, địa chỉ router và mức ưu tiên. Host giữ thông tin bằng bộ đếm thời gian, tức trạng thái mềm. Router Solicitation type 10 cho phép host mới lên mạng hỏi ngay thay vì đợi lần quảng bá định kỳ. Router trả Advertisement và yêu cầu có thể đi đến nhóm multicast thích hợp hoặc địa chỉ quảng bá cục bộ."
        ]
      },
      {
        "title": "4.1. ARP và quan hệ giữa IP với MAC qua từng chặng",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 12–14, slide 72–80.",
        "points": [
          "ARP ánh xạ IPv4 sang địa chỉ lớp 2 của chặng cần gửi trên liên kết cục bộ. Nếu đích cùng subnet, host phân giải IP đích. Nếu đích khác subnet, host tra tuyến rồi phân giải IP của gateway. Địa chỉ IP đích trong gói vẫn chỉ máy nhận, còn địa chỉ MAC đích trong khung chỉ thiết bị nhận ngay trên đoạn mạng.",
          "Thông điệp ARP có Hardware Type, Protocol Type, độ dài địa chỉ phần cứng và giao thức tính theo byte, Operation và bốn địa chỉ Sender Hardware, Sender Protocol, Target Hardware, Target Protocol. Ethernet dùng Hardware Type 1 và độ dài MAC 6 byte. IPv4 dùng Protocol Type 0x0800 và địa chỉ dài 4 byte. Operation 1/2 là ARP Request/Reply, còn 3/4 là RARP Request/Reply.",
          "Bên gửi kiểm tra cache trước. Nếu chưa biết ánh xạ, nó phát ARP Request quảng bá cùng mạng, ghi Target Protocol Address là IP cần hỏi. Các thiết bị kiểm tra địa chỉ đó, thiết bị khớp trả ARP Reply thường bằng unicast, và hai bên có thể ghi ánh xạ vào cache để giảm lần quảng bá tiếp theo.",
          "Router kết thúc khung cũ và tạo khung lớp 2 mới ở cổng ra. Sơ đồ tiếp theo trong slide có NAT, một chức năng khác ARP. NAT có thể dịch một địa chỉ IP hoặc cổng khi đi qua biên mạng, còn ARP chỉ tìm địa chỉ lớp 2 trên một liên kết."
        ],
        "example": "A 10.0.0.11/24 gửi B 10.0.4.66/24 qua gateway 10.0.0.99. A hỏi MAC của 10.0.0.99 và đặt MAC đó vào khung chặng đầu. Gateway tra tuyến tới 10.0.4.66, tìm MAC của B trên mạng đích rồi đóng khung lại."
      },
      {
        "title": "4.2–4.3. RARP, BOOTP, DHCP và cách gán IP",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 14, slide 81–82.",
        "points": [
          "RARP làm theo chiều ngược với ARP. Máy trạm biết MAC của mình, phát RARP Request và đợi máy chủ RARP tìm IP tương ứng trong bảng đã cấu hình rồi trả RARP Reply. Đây là phương pháp khởi động từ lịch sử. Vì hoạt động trên lớp liên kết, truy vấn RARP thông thường không tự đi qua router.",
          "Gán tĩnh cấu hình IP, mặt nạ, gateway và các tham số cần thiết trên từng thiết bị. Dễ dự đoán địa chỉ nhưng phải quản lý tránh trùng và khó mở rộng. BOOTP hỗ trợ máy khởi động lấy địa chỉ và thông tin khởi động từ server. DHCP phát địa chỉ theo thời hạn thuê và có thể cấp mặt nạ, gateway và DNS. Trình tự cấp IPv4 thường là Discover, Offer, Request, ACK.",
          "DHCP có thể dùng reservation để một thiết bị nhận địa chỉ quen thuộc mà cấu hình vẫn quản lý tập trung. DHCP relay cho phép client ở subnet khác với server. ARP tiếp tục phục vụ ánh xạ MAC sau khi máy đã có cấu hình IP."
        ]
      },
      {
        "title": "5. Kiến trúc Internet, ISP, POP, backbone và NAP",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 14–15, slide 83–88.",
        "points": [
          "Internet là mạng của các mạng. Các router dọc đường chuyển tiếp gói giữa thiết bị nguồn và đích. Các nhà cung cấp ISP kết nối gia đình, tổ chức hoặc mạng nhỏ với hạ tầng rộng hơn thông qua đường truy nhập, và cũng có thể cung cấp đường riêng.",
          "POP trong ngữ cảnh này là Point of Presence, điểm hiện diện của nhà mạng. Backbone nối các POP hoặc vùng địa lý. NAP trong mô hình lịch sử là điểm gặp của nhiều mạng để trao đổi lưu lượng. Internet ngày nay có các điểm trao đổi Internet và thỏa thuận kết nối trực tiếp giữa mạng, ngoài việc mua kết nối transit.",
          "Các sơ đồ slide minh họa ISP địa phương, vùng, quốc gia và transit, cùng mối quan hệ nhà cung cấp–khách hàng. Đây là cách hình dung để theo dõi luồng gói. Gói có thể lên backbone hoặc qua điểm trao đổi mà không nhất thiết đi đủ mọi cấp trong hình."
        ]
      },
      {
        "title": "6.1. Các cách kết nối WAN và vị trí trong mô hình phân tầng",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 15–16, slide 89–93.",
        "points": [
          "WAN nối LAN hoặc mạng ở nhiều địa điểm. Ba nhóm lựa chọn trong sơ đồ là dedicated, switched và qua Internet. Dedicated dùng tuyến thuê riêng như đường T1/E1 trong ví dụ lịch sử. Circuit-switched tạo đường nối khi cần, ví dụ PSTN hoặc ISDN. Packet-switched chia sẻ tài nguyên nhà cung cấp theo gói hoặc tế bào, ví dụ X.25, Frame Relay và ATM.",
          "Ở tầng vật lý, bài giảng minh họa các giao diện truyền dẫn như EIA/TIA-232, EIA/TIA-449, V.24, V.35, HSSI, G.703 và EIA-530. Ở tầng liên kết, các ví dụ gồm LAPB, Frame Relay, HDLC, PPP, SDLC hoặc Ethernet. Sơ đồ đặt X.25 ở nhiều tầng và nhắc đến SMDS như một dịch vụ WAN lịch sử.",
          "Các phương án tầng liên kết trong sơ đồ gồm PPP hoặc HDLC trên đường thuê riêng hay đường chuyển mạch kênh, Frame Relay hoặc ATM trên mạng chuyển mạch, Ethernet của nhà cung cấp, và PPPoE hoặc PPPoA trên một số kết nối băng rộng. Thiết kế WAN xét độ trễ, băng thông, chi phí, độ sẵn sàng và mức quản trị cần thiết."
        ]
      },
      {
        "title": "6.2. Công nghệ PPP",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 16–17, slide 93–98. Phần giải thích bổ sung theo RFC 1661.",
        "points": [
          "PPP đóng gói datagram trên liên kết điểm–điểm. Trường Protocol phân loại gói đi kèm, chẳng hạn dữ liệu IPv4, gói điều khiển liên kết hoặc điều khiển giao thức mạng.",
          "LCP đàm phán và giám sát liên kết. Sau bước mở liên kết có thể diễn ra xác thực nếu được yêu cầu, chẳng hạn PAP hoặc CHAP trong các triển khai kinh điển. Tiếp theo các NCP cấu hình giao thức tầng mạng, ví dụ IPCP cho IPv4, rồi hai bên mới trao đổi datagram và có thể đóng liên kết bằng LCP.",
          "Cách dùng PPP tùy môi trường. PPPoE mang PPP qua Ethernet, còn PPPoA mang qua ATM. PPP tạo lớp phiên điểm–điểm và cung cấp cơ chế đàm phán, trong khi mã hóa dữ liệu là chức năng chỉ có nếu triển khai cơ chế riêng."
        ]
      },
      {
        "title": "6.3–6.5. ISDN, X.25, Frame Relay, ATM và VPN",
        "source": "Chương 4 - Tầng liên mạng.pdf, tr. 15–16, slide 89–93. Giải thích bổ sung cho các mục nêu tên trong dàn ý.",
        "points": [
          "ISDN truyền dịch vụ số trên mạng điện thoại. Kênh B chở dữ liệu người dùng, kênh D phục vụ báo hiệu trong cách dùng điển hình. Thiết lập cuộc gọi ISDN là chuyển mạch kênh, còn leased line là tuyến thuê riêng thường hoạt động liên tục.",
          "X.25 là mạng chuyển mạch gói dùng mạch ảo và có cơ chế phục hồi lỗi trên các đoạn thích hợp với đường truyền đời cũ. Frame Relay đơn giản hóa xử lý trong mạng, dùng DLCI để nhận diện mạch ảo cục bộ. ATM mang dữ liệu bằng tế bào 53 byte, gồm 5 byte tiêu đề và 48 byte tải, sử dụng VPI/VCI để nhận diện đường và kênh ảo.",
          "VPN nối thiết bị hoặc mạng qua hạ tầng IP dùng chung. VPN site-to-site có thể tạo đường hầm giữa hai gateway của tổ chức. Đường truy nhập vật lý vẫn có thể là DSL, cáp, cáp quang hoặc không dây. Khi cần bảo mật nội dung trên Internet, có thể dùng một đường hầm được xác thực và mã hóa, chẳng hạn IPsec."
        ],
        "example": "Hai chi nhánh có LAN riêng và mỗi nơi đã có Internet băng rộng. Một VPN site-to-site dùng gateway hai đầu để mang lưu lượng giữa hai LAN. Thuê đường riêng sẽ đặt yêu cầu kết nối vào dịch vụ WAN của nhà cung cấp."
      }
    ]
  },
  {
    "id": "ch5",
    "label": "Chương 5",
    "title": "Tầng giao vận",
    "summary": "Phân biệt cổng với địa chỉ IP, đọc tiêu đề TCP và UDP, theo dõi một kết nối TCP từ bắt tay đến đóng rồi tính giới hạn cửa sổ gửi.",
    "source": "Chuong5-Bai1_Tang giao van.pdf, 5 trang PDF, slide 1–30.",
    "sections": [
      {
        "title": "1. Kênh logic, ghép kênh, phân kênh và socket",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 1, slide 2–6.",
        "points": [
          "Tầng giao vận tạo kênh logic giữa tiến trình ứng dụng ở các thiết bị đầu cuối. IP xác định máy nguồn và đích theo địa chỉ mạng. Cổng giao vận giúp xác định ứng dụng hoặc phiên dùng dịch vụ trên mỗi máy.",
          "Bên gửi ghép dữ liệu đi từ nhiều tiến trình bằng cách gắn cổng. Bên nhận phân kênh dựa trên thông tin tiêu đề để giao dữ liệu vào đúng socket. Cổng TCP và cổng UDP là hai không gian riêng, dù cùng là số 16 bit từ 0 đến 65.535.",
          "Trong bài giảng, endpoint socket được mô tả bởi IP + cổng. Một kết nối TCP được nhận diện bằng cặp endpoint, tức IP nguồn, cổng nguồn, IP đích và cổng đích trong ngữ cảnh TCP. Vì vậy nhiều client có thể cùng dùng một cổng dịch vụ ở server."
        ],
        "example": "Hai phiên dùng 192.0.2.10:51000 và 192.0.2.10:51001 cùng truy cập server 198.51.100.20:80. Server phục vụ cả hai qua cổng 80 nhưng phân biệt theo bộ bốn địa chỉ và cổng."
      },
      {
        "title": "2.1. TCP và luồng byte tin cậy",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 2, slide 7–9.",
        "points": [
          "TCP cung cấp một luồng byte hai chiều, có kết nối, tin cậy và giữ thứ tự. TCP không giữ ranh giới của từng lần ghi ứng dụng. Ứng dụng phải tự xác định ranh giới thông điệp nếu cần.",
          "TCP cắt luồng byte thành các segment và chuyển xuống IP. MSS giới hạn lượng dữ liệu TCP trong một segment, còn MTU tính kích thước tối đa của gói đi trên một liên kết. Số thứ tự gắn với vị trí byte trong luồng. ACK, kiểm tra lỗi và truyền lại giúp giao đúng thứ tự, bỏ trùng và phục hồi dữ liệu mất.",
          "IP chuyển datagram theo lượt, còn TCP ở hai đầu duy trì trạng thái, số thứ tự, cửa sổ và bộ định thời. Bên nhận thường dùng ACK tích lũy để báo byte tiếp theo đang chờ, nên một ACK không nhất thiết tương ứng với đúng một segment."
        ],
        "example": "Trên IPv4 với MTU 1.500 byte và tiêu đề IPv4, TCP đều 20 byte, MSS điển hình là 1.500 − 20 − 20 = 1.460 byte."
      },
      {
        "title": "2.2. Các trường trong tiêu đề TCP",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 2, slide 10–12. Đối chiếu RFC 9293.",
        "points": [
          "Cổng nguồn và cổng đích dài 16 bit mỗi trường. Sequence Number dài 32 bit, chỉ số của byte dữ liệu đầu tiên nếu segment mang dữ liệu. SYN mang số khởi tạo và tiêu thụ một vị trí. Acknowledgment Number dài 32 bit, có nghĩa khi ACK bật và chỉ số byte tiếp theo bên nhận mong đợi.",
          "Data Offset dài 4 bit, tính độ dài tiêu đề theo từ 32 bit. Tiêu đề tối thiểu 20 byte và tối đa 60 byte. Trường dành riêng không mang dữ liệu ứng dụng. Options có thể gồm MSS, Window Scale hoặc Timestamp. Padding làm tiêu đề kết thúc theo biên 32 bit.",
          "Sáu cờ trong sơ đồ bài giảng là URG báo Urgent Pointer có nghĩa, ACK báo trường báo nhận có nghĩa, PSH yêu cầu chuyển dữ liệu kịp thời lên ứng dụng, RST hủy hoặc đặt lại kết nối, SYN đồng bộ số thứ tự, FIN báo bên gửi không còn dữ liệu. Tiêu đề hiện hành còn có các cờ phục vụ ECN.",
          "Window Size quảng bá số byte bên nhận còn có thể nhận, bắt đầu từ số ACK. Checksum TCP 16 bit bao phủ tiêu đề, tải và một pseudo-header lấy từ IP. Urgent Pointer là độ lệch từ Sequence Number khi URG bật. Phần tải mang byte của ứng dụng và có thể rỗng."
        ]
      },
      {
        "title": "2.3a. Bắt tay ba bước và kết thúc kết nối TCP",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 3, slide 13–14, 17.",
        "points": [
          "Khi thiết lập, A gửi SYN với SEQ=x. B trả SYN+ACK với SEQ=y và ACK=x+1. A xác nhận bằng ACK=y+1, thường có SEQ=x+1. Hai bên biết số bắt đầu cho mỗi chiều trước khi truyền dữ liệu thông thường.",
          "FIN đóng riêng chiều gửi của một đầu và chiếm một vị trí số thứ tự. Bên kia xác nhận FIN nhưng vẫn có thể gửi phần dữ liệu còn lại theo chiều ngược. Khi hoàn tất, bên kia gửi FIN của mình và nhận ACK. Vì vậy đóng kết nối bình thường thường thấy chuỗi FIN, ACK, FIN, ACK, dù các cờ có thể gộp hợp lệ.",
          "RST kết thúc đột ngột hoặc từ chối một kết nối khi trạng thái không phù hợp. Sau FIN, tùy vai trò mỗi đầu có thể trải qua các trạng thái như FIN-WAIT, CLOSE-WAIT và TIME-WAIT."
        ],
        "example": "A dùng SEQ=100, B dùng SEQ=500. Ba thông điệp lần lượt là SYN 100, SYN+ACK 500/101 và ACK 101/501. Nếu A gửi tiếp 200 byte từ SEQ=101 và B nhận đủ, số báo nhận của B là 301."
      },
      {
        "title": "2.3b. Truyền dữ liệu, cửa sổ trượt và điều khiển lỗi",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 3, slide 15–18.",
        "points": [
          "Cửa sổ trượt cho phép nhiều byte đang trên đường cùng lúc. Khi ACK đi tới và xác nhận dữ liệu trước đó, biên cửa sổ trượt về phía byte chưa gửi. Một ACK tích lũy xác nhận mọi byte liên tục đứng trước số báo nhận.",
          "Checksum phát hiện nhiều trường hợp hỏng dữ liệu. Số thứ tự giúp nhận ra trùng lặp, sai thứ tự và lỗ hổng. TCP có thể giữ dữ liệu ngoài thứ tự, vẫn chỉ giao luồng liền mạch cho ứng dụng. Hết thời gian chờ hoặc tín hiệu từ nhiều ACK lặp có thể kích hoạt truyền lại, tùy thuật toán.",
          "Slide minh họa từ cửa sổ một đơn vị đến cửa sổ ba đơn vị để thấy sự khác nhau về lượng dữ liệu đang truyền. Mô hình tính theo đơn vị minh họa giúp dễ đọc. TCP thực tế đánh số theo byte."
        ],
        "example": "Các segment bắt đầu tại byte 100, 200, 300 và mỗi đoạn dài 100 byte. Nếu đoạn 200 mất nhưng đoạn 300 tới, ACK tích lũy vẫn là 200. Khi đoạn 200 được nhận và đoạn 300 còn trong bộ đệm, ACK có thể tiến thẳng tới 400."
      },
      {
        "title": "2.3c. Điều khiển luồng và điều khiển tắc nghẽn",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 4, slide 19–22.",
        "points": [
          "Điều khiển luồng bảo vệ bộ đệm máy nhận bằng cửa sổ quảng bá rwnd. Điều khiển tắc nghẽn bảo vệ đường đi bằng cửa sổ cwnd do bên gửi điều chỉnh. Tổng lượng dữ liệu chưa được nhận ACK bị giới hạn bởi min(rwnd, cwnd), trừ phần đã đang trên đường khi tính số byte có thể gửi thêm.",
          "Trong mô hình bài giảng, slow start khởi đầu với cwnd nhỏ và tăng gần gấp đôi mỗi RTT có đủ ACK. Khi tới ngưỡng ssthresh, chế độ tránh tắc nghẽn kinh điển tăng gần tuyến tính. Đường cong này mô tả xu hướng theo RTT, không phải quy tắc nhân đôi tại từng ACK.",
          "Khi quá nhiều luồng hoặc dữ liệu dồn vào bottleneck, hàng đợi dài làm tăng trễ, gói có thể bị bỏ và thông lượng hữu ích giảm. Sau timeout, mô hình TCP cổ điển hạ ngưỡng và quay lại slow start. Khi có nhiều ACK lặp, fast retransmit có thể gửi lại sớm và một số biến thể dùng fast recovery. Cửa sổ khởi đầu và phản ứng chính xác phụ thuộc biến thể TCP."
        ],
        "example": "Nếu rwnd=12 KB, cwnd=8 KB và còn 3 KB chưa được ACK, giới hạn là 8 KB nên có thể gửi thêm tối đa khoảng 5 KB trong điều kiện các cửa sổ giữ nguyên."
      },
      {
        "title": "2.4. Cổng TCP và cách đọc bảng cổng dịch vụ",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 4, slide 23.",
        "points": [
          "Số cổng là số 16 bit. Dải 0–1023 là nhóm cổng hệ thống hoặc well-known, trong đó cổng 0 được dành riêng. Nhìn cổng chỉ là một dấu hiệu về dịch vụ. Dịch vụ có thể chạy ở cổng cấu hình khác và TCP, UDP tách riêng.",
          "Các ví dụ điển hình trong bảng gồm FTP data 20 và control 21, Telnet 23, SMTP 25, DNS 53 khi dùng TCP, Gopher 70, HTTP 80, Kerberos 88, POP3 110, IMAP 143 và BGP 179. Cổng 49 gắn với TACACS trong đăng ký thông dụng. Các ví dụ cũ như SQL*NET, NetBIOS, SNMP hoặc IPX cần đối chiếu giao thức triển khai. Chẳng hạn NetBIOS Name Service và truy vấn SNMP điển hình dùng UDP 137 và UDP 161."
        ]
      },
      {
        "title": "3.1–3.3. Nhu cầu UDP, định dạng datagram và chức năng",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 4–5, slide 24–28, RFC 768.",
        "points": [
          "UDP chuyển datagram phi kết nối. Nó không bắt tay hoặc duy trì trạng thái liên kết như TCP và giữ ranh giới bản tin. Điều này có ích cho trao đổi ngắn hoặc ứng dụng ưu tiên độ trễ, ví dụ thoại IP hay một số kiểu truyền đa phương tiện.",
          "Tiêu đề UDP có đúng bốn trường 16 bit gồm Source Port, Destination Port, Length và Checksum. Tiêu đề dài 8 byte. Length tính cả tiêu đề và tải. Checksum khi dùng bao phủ tiêu đề, tải và pseudo-header IP. Với IPv4, giá trị checksum bằng 0 có thể biểu thị không sử dụng checksum UDP. Với IPv6, checksum nhìn chung bắt buộc.",
          "UDP làm nhiệm vụ ghép kênh, phân kênh và phát hiện lỗi. Nó không tự truyền lại, sắp xếp, chống trùng, điều khiển luồng hay tắc nghẽn như TCP. Nếu ứng dụng cần những chức năng ấy, chúng thuộc giao thức phía trên. Vì vậy hai ứng dụng chọn UDP có thể có hành vi truyền rất khác nhau."
        ],
        "example": "Ứng dụng giao cho UDP 72 byte. Length trong tiêu đề là 8 + 72 = 80 byte. Nếu IPv4 không tùy chọn thì gói IP dài 20 + 80 = 100 byte."
      },
      {
        "title": "3.4. Cổng UDP và chọn TCP hay UDP",
        "source": "Chuong5-Bai1_Tang giao van.pdf, tr. 5, slide 25–30.",
        "points": [
          "Các ví dụ UDP quen thuộc gồm DNS 53, DHCP 67/68, TFTP 69, NTP 123 và SNMP 161/162. Một số giao thức như DNS và Kerberos có thể dùng cả TCP lẫn UDP. Với DNS, truy vấn thường dùng UDP, còn TCP cũng được dùng khi cần và cho nhiều tác vụ như chuyển vùng.",
          "Bảng slide 29 lặp lại nhiều số ở bảng TCP. Xem cổng đăng ký và cách triển khai thực tế trước khi suy ra giao vận. FTP cổ điển, phiên Telnet, SMTP, POP3, IMAP và BGP thông thường hoạt động qua TCP. Web HTTP/1.1 và HTTP/2 thường dùng TCP, còn HTTP/3 chạy trên QUIC qua UDP.",
          "Chọn dịch vụ theo yêu cầu. Tải file hoặc mail cần đủ và đúng dữ liệu nên TCP phù hợp. Thoại tương tác có thể bỏ một âm tiết đến muộn thay vì chờ, nên có thể chọn UDP kèm cơ chế thích hợp ở ứng dụng. Video có bộ đệm hoặc tải theo các đoạn HTTP cũng có thể chạy qua TCP hoặc QUIC."
        ]
      }
    ]
  },
  {
    "id": "ch6",
    "label": "Chương 6",
    "title": "Tầng ứng dụng",
    "summary": "Nắm cách tiến trình trao đổi thông điệp, chọn dịch vụ giao vận và đọc các luồng HTTP, FTP, thư điện tử trong các sơ đồ bài giảng.",
    "source": "Chuong6-Bai1_Tang ung dung.pdf, 7 trang PDF, slide 1–41.",
    "sections": [
      {
        "title": "1. Ứng dụng mạng, tiến trình, giao thức và User Agent",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 1, slide 2–6.",
        "points": [
          "Một ứng dụng mạng gồm các tiến trình trên thiết bị đầu cuối trao đổi thông điệp. Tiến trình là một chương trình đang chạy. Hai tiến trình cùng máy có thể dùng cơ chế liên lạc của hệ điều hành, còn tiến trình ở hai máy cần tuân thủ giao thức và dùng dịch vụ truyền thông.",
          "Giao thức ứng dụng đặc tả các loại thông điệp, cấu trúc trường, ý nghĩa và thời điểm gửi hoặc nhận. Trình ứng dụng còn có giao diện, xử lý dữ liệu và các chức năng khác. User Agent là phần mềm đại diện người dùng, ví dụ trình duyệt web hoặc ứng dụng đọc thư.",
          "Sơ đồ bài giảng minh họa các tầng ứng dụng, giao vận, mạng, liên kết và vật lý. HTTP, FTP, SMTP thuộc tầng ứng dụng. TCP và UDP thuộc giao vận. IP, ICMP thuộc tầng liên mạng. Ứng dụng và giao thức của nó trao đổi thông điệp nhờ dịch vụ của tầng dưới."
        ]
      },
      {
        "title": "2. Client–server, ngang hàng, API và lập trình socket",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 1–2, slide 2, 7–8. Bổ sung giải thích các mục P2P và socket trong mục tiêu bài.",
        "points": [
          "Trong mô hình client–server, client khởi tạo yêu cầu và server cung cấp dịch vụ. Trình duyệt gửi yêu cầu, nhận và hiển thị nội dung. Web server chờ và trả tài nguyên. Mail server có thể đóng vai server khi nhận, rồi đóng vai client khi đẩy thư sang server khác.",
          "Trong mô hình peer-to-peer, một peer có thể đồng thời yêu cầu và cung cấp dữ liệu. Tệp lớn có thể được chia thành mảnh lấy từ nhiều peer, trong khi khả năng phục vụ thay đổi khi peer tham gia hoặc rời hệ thống. Kiến trúc lai có thể dùng server để tìm peer và trao đổi dữ liệu trực tiếp giữa các peer.",
          "API socket là giao diện để tiến trình dùng các chức năng giao vận của hệ điều hành. Về mặt địa chỉ, một endpoint thường được xác định bởi IP và cổng trong ngữ cảnh giao thức. Với TCP, quy trình khái niệm phía server là tạo socket, bind, listen, accept rồi gửi và nhận dữ liệu. Client tạo socket, connect rồi gửi/nhận. UDP thường dùng gửi/nhận datagram với địa chỉ, cổng đích hoặc nguồn."
        ]
      },
      {
        "title": "3. Độ tin cậy, độ trễ, băng thông và lựa chọn giao vận",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 2, slide 9–11.",
        "points": [
          "Ứng dụng được phân theo mức chấp nhận mất dữ liệu, yêu cầu thời gian và băng thông. Truyền tệp, thư hay dữ liệu tài chính cần độ chính xác. Hội thoại, trò chơi và một số loại phát đa phương tiện có thể chấp nhận mất một phần dữ liệu để giữ trễ thấp. Thời gian thực thường nhạy với cả độ trễ và độ dao động trễ.",
          "Ứng dụng co dãn như tải file có thể dùng lượng băng thông hiện có, dù tốc độ thấp làm tăng thời gian chờ. Âm thanh và video thường cần tốc độ tối thiểu phụ thuộc codec và chất lượng. Nội dung phát từ bộ đệm chịu được trễ khởi đầu lớn hơn hội thoại tương tác.",
          "Bảng bài giảng ghép mail SMTP, truyền tệp FTP, đăng nhập từ xa Telnet và web HTTP đời đầu với TCP. Với streaming, truy cập máy chủ tệp hoặc thoại Internet, giao vận có thể thay đổi theo giao thức cụ thể. Các số kb/s và ms trong bảng là ví dụ, không phải ngưỡng cho mọi ứng dụng."
        ]
      },
      {
        "title": "4.1. Web, HTTP và các bước tải tài nguyên",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 2–3, slide 12–15.",
        "points": [
          "HTTP là giao thức web theo mô hình client–server. Trình duyệt yêu cầu đối tượng qua URL, web server trả nội dung. HTML có thể chứa tham chiếu đến ảnh, kiểu trình bày, script hoặc tài nguyên khác. Trình duyệt đọc HTML rồi yêu cầu các đối tượng cần thiết.",
          "Ví dụ HTTP/1.0 trong slide dùng TCP cổng 80, gửi request, nhận response và đóng kết nối. Với kết nối không bền, nhiều đối tượng gây thêm các lần thiết lập. Kết nối bền cho phép dùng lại một kết nối cho nhiều yêu cầu. HTTPS là HTTP qua kênh bảo mật. HTTP/3 dùng QUIC qua UDP thay cho TCP.",
          "HTTP là giao thức không trạng thái ở mức trao đổi yêu cầu. Việc dùng lại kết nối và lưu tình trạng người dùng là những cơ chế riêng. Cookie hoặc thông tin xác thực cho phép ứng dụng ghép nhiều yêu cầu tại server."
        ],
        "example": "Với HTML chứa 10 ảnh và mô hình hình vẽ, trình duyệt cần lấy 1 đối tượng HTML rồi 10 ảnh. Số yêu cầu là 11 nếu chưa có cache. Số kết nối phụ thuộc phiên bản HTTP, khả năng giữ kết nối và cách tải song song."
      },
      {
        "title": "4.2. Dòng yêu cầu, dòng trạng thái, headers và mã HTTP",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 3–4, slide 16–19.",
        "points": [
          "Trong biểu diễn dạng văn bản HTTP/1.x, request có dòng phương thức, đích và phiên bản, tiếp theo các trường tiêu đề, một dòng trống và thân tùy yêu cầu. CRLF kết thúc mỗi dòng. GET lấy một biểu diễn tài nguyên, HEAD yêu cầu metadata tương ứng mà không nhận phần thân thông thường, POST gửi nội dung để server xử lý theo ngữ nghĩa tài nguyên.",
          "Các headers minh họa là User-Agent, Accept và Accept-Language. Response có dòng phiên bản, mã trạng thái và phần diễn giải tùy phiên bản, rồi các trường như Date, Last-Modified, Content-Length, Content-Type, tiếp đến dòng trống và phần thân nếu có.",
          "200 OK biểu thị xử lý thành công. 301 Moved Permanently báo tài nguyên đã chuyển lâu dài và cung cấp vị trí mới qua Location khi có. 400 Bad Request báo yêu cầu có lỗi, 404 Not Found báo không tìm thấy tài nguyên, 505 HTTP Version Not Supported báo phiên bản HTTP không được hỗ trợ. Ví dụ xác thực dùng 401 và ví dụ cache dùng 304."
        ]
      },
      {
        "title": "4.3. Xác thực HTTP và cookie",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 4, slide 20–22.",
        "points": [
          "Xác thực nhằm kiểm soát quyền truy cập tài nguyên. Luồng trong bài giảng bắt đầu bằng yêu cầu chưa có thông tin xác thực. Server gửi 401 và WWW-Authenticate để mô tả thử thách. Client gửi lại với Authorization. Trình duyệt có thể ghi nhớ thông tin để gửi cho các yêu cầu phù hợp tiếp theo.",
          "Cơ chế được minh họa dựa vào việc kèm bằng chứng trong từng yêu cầu cần xác thực. Với Basic Authentication, thông tin được mã hóa biểu diễn bằng Base64, không thay cho bảo mật kênh. Khi dùng cơ chế này, HTTPS bảo vệ thông tin trên đường truyền.",
          "Server có thể gửi Set-Cookie trong response. Client lưu cookie theo phạm vi và gửi lại qua Cookie ở yêu cầu phù hợp, giúp ứng dụng nhận ra phiên, giỏ hàng hoặc tùy chọn. Cookie thường mang mã tham chiếu, dữ liệu phiên có thể nằm trên server. Cookie dùng cho phiên có thể được giới hạn bằng Secure, HttpOnly và SameSite theo nhu cầu."
        ],
        "example": "Lần đầu server gửi Set-Cookie với mã phiên. Khi client đến trang giỏ hàng cùng phạm vi, trình duyệt gửi Cookie chứa mã đó. Server đọc mã để lấy giỏ hàng tương ứng."
      },
      {
        "title": "4.4. GET có điều kiện, cache trình duyệt và proxy cache",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 4–5, slide 23–25.",
        "points": [
          "GET có điều kiện giúp kiểm tra đối tượng cache còn dùng được. Client có thể gửi If-Modified-Since với thời điểm đã biết. Nếu biểu diễn còn mới, server có thể trả 304 Not Modified không kèm nội dung đối tượng. Nếu thay đổi, server thường trả 200 và nội dung mới. ETag kết hợp If-None-Match là một cách kiểm tra phiên bản khác.",
          "Proxy cache nhận yêu cầu thay client. Khi cache hit và bản sao còn hợp lệ, proxy trả từ cache. Khi cache miss hoặc cần làm mới, proxy hỏi origin, chuyển kết quả cho client và có thể lưu bản sao theo chính sách. Cache gần client có thể giảm độ trễ và tải đường ra vì các yêu cầu lặp lại không phải đi qua bottleneck.",
          "Cache trình duyệt phục vụ một client, còn proxy cache có thể phục vụ nhiều client. Những tài nguyên cá nhân hoặc yêu cầu có hạn chế cache cần được xử lý theo chỉ dẫn phù hợp. Cache dùng để tái sử dụng phản hồi hợp lệ, còn cơ chế xác thực và cookie phục vụ nhận diện và phân quyền."
        ],
        "example": "Mười người cùng tải một ảnh 2 MB qua một proxy chung. Nếu cache hợp lệ sau lần đầu, đường ra phía origin chỉ cần kéo khoảng 2 MB tải hữu ích, trong khi proxy phục vụ 20 MB tổng cộng cho các client trong LAN, bỏ qua chi phí tiêu đề."
      },
      {
        "title": "5. FTP, hai kết nối TCP, lệnh và mã trả lời",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 5, slide 26–28.",
        "points": [
          "FTP truyền tệp giữa client và server. Kết nối điều khiển TCP tới cổng 21 dùng cho lệnh và phản hồi. Một kết nối TCP khác chở dữ liệu như tệp hoặc danh sách thư mục. Sơ đồ minh họa chế độ active với cổng 20 phía server cho dữ liệu. Ở passive mode, server chỉ định cổng dữ liệu và client mở kết nối tới đó.",
          "FTP có trạng thái trên kết nối điều khiển, chẳng hạn người dùng đã xác thực và thư mục hiện hành. Các lệnh điển hình dạng văn bản gồm USER, PASS, LIST, RETR để tải về và STOR để tải lên. Trạng thái được giữ trong phiên. FTP cơ bản không mã hóa thông tin đăng nhập hoặc dữ liệu, còn FTPS và SFTP là các phương án có cơ chế bảo mật khác nhau.",
          "Mã 331 yêu cầu mật khẩu sau khi chấp nhận tên, 125 báo đã mở kết nối dữ liệu và bắt đầu truyền, 425 không mở được kết nối dữ liệu, 452 báo không thực hiện được hành động do thiếu không gian hoặc tài nguyên lưu trữ. Đọc mã giúp tách lỗi điều khiển với lỗi tạo kênh dữ liệu."
        ]
      },
      {
        "title": "6.1. Kiến trúc thư điện tử và phiên SMTP",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 5–6, slide 29–33.",
        "points": [
          "Hệ thống mail trong bài gồm User Agent để soạn và đọc thư, mail server chứa mailbox người nhận và hàng đợi thư gửi, cùng SMTP để chuyển thư. Mail server gửi là SMTP client trong phiên chuyển thư, còn server nhận là SMTP server. Server chuyển thư có thể xếp hàng và thử lại khi đích tạm thời chưa nhận.",
          "SMTP cổ điển dùng TCP, cổng 25 cho chuyển thư giữa server. Nó là cơ chế đẩy và có thể dùng một kết nối bền cho nhiều thư. Trình tự mẫu gồm server chào 220, client HELO hoặc EHLO, MAIL FROM chọn người gửi envelope, RCPT TO chọn người nhận, DATA xin gửi nội dung, rồi QUIT. 250 thường báo chấp nhận, 354 yêu cầu gửi thân và 221 đóng phiên.",
          "SMTP truyền lệnh văn bản, server trả mã trạng thái số. Khi gửi DATA theo cách cổ điển, một dòng chỉ có dấu chấm đánh dấu kết thúc và nội dung phải xử lý dấu chấm đầu dòng đúng quy tắc. Bài giảng so sánh HTTP kéo tài nguyên và SMTP đẩy thư. SMTP hiện đại còn có ESMTP, và RFC 5321 thay thế RFC 821 trong vai trò đặc tả hiện hành."
        ]
      },
      {
        "title": "6.2. Thông điệp mail, MIME và nhiều phần",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 6–7, slide 34–37.",
        "points": [
          "Thông điệp mail có các dòng tiêu đề như From, To, Subject, dòng trống phân cách và phần thân. Các trường From/To hiển thị thuộc thông điệp. MAIL FROM và RCPT TO thuộc envelope SMTP phục vụ vận chuyển, nên giá trị giữa hai nhóm có thể khác. Bài giảng dùng RFC 822 lịch sử, hiện dạng chuẩn này được mô tả bởi RFC 5322.",
          "MIME mở rộng mail cho văn bản nhiều bộ ký tự, ảnh, âm thanh, video và tệp. Các trường thường gặp gồm MIME-Version, Content-Type và Content-Transfer-Encoding. Content-Type có dạng type/subtype và có thể kèm tham số. Base64 đóng gói dữ liệu nhị phân thành dạng chữ để truyền, còn quoted-printable thích hợp cho một số nội dung văn bản.",
          "Các ví dụ loại nội dung gồm text/plain, text/html, image/jpeg, image/gif, audio/basic, video/mpeg, video/quicktime và application/octet-stream. Với multipart/mixed, tham số boundary phân cách các phần. Mỗi phần có tiêu đề và kiểu riêng. Phần cuối đóng bằng dấu phân cách kết thúc."
        ],
        "example": "Một thư gồm lời nhắn và ảnh JPEG có thể dùng multipart/mixed. Phần đầu là text/plain với UTF-8. Phần ảnh khai báo image/jpeg và Content-Transfer-Encoding: base64 để ứng dụng nhận giải mã thành tệp."
      },
      {
        "title": "6.3. POP3, IMAP và webmail",
        "source": "Chuong6-Bai1_Tang ung dung.pdf, tr. 7, slide 38–41.",
        "points": [
          "SMTP dùng để gửi và chuyển thư. POP3 hoặc IMAP tạo đường để User Agent truy cập thư trên server đã nhận. Với webmail, trình duyệt dùng HTTP hoặc HTTPS đến ứng dụng web, còn hạ tầng phía sau vẫn có thể chuyển thư bằng SMTP.",
          "POP3 theo RFC 1939 có giai đoạn xác thực, giao dịch và cập nhật. Ví dụ trong slide dùng USER, PASS, LIST, RETR, DELE và QUIT. Server trả +OK hoặc -ERR. Lệnh DELE đánh dấu thư trong phiên. Việc xóa được thực hiện khi phiên đi vào giai đoạn cập nhật sau QUIT bình thường. Tùy ứng dụng, thư có thể được tải về mà vẫn giữ bản trên server.",
          "IMAP cho phép đọc và thao tác mailbox trên server như duyệt thư mục, đồng bộ cờ đã đọc, tìm hoặc tải một phần thư. Thích hợp khi truy cập cùng hộp thư từ nhiều thiết bị. Slide dẫn RFC 1730 lịch sử. Điểm cần phân biệt là IMAP quản lý trạng thái hộp thư trên server, còn cách dùng POP3 điển hình thiên về tải thư."
        ],
        "example": "Khi gửi mail, thư đi từ người gửi đến server gửi rồi đến server nhận qua SMTP. Người nhận mở hộp thư bằng IMAP hoặc POP3 trong ứng dụng mail, hoặc HTTPS qua trình duyệt nếu dùng webmail."
      }
    ]
  }
];

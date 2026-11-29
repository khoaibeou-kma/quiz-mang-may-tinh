const THEORY_TOPICS = [
  {
    id: 'ch1',
    title: 'Tổng quan về mạng máy tính',
    summary: 'Nhận diện các thành phần của mạng, cách phân loại và những đại lượng dùng để đánh giá hiệu năng.',
    sections: [
      {
        title: 'Thành phần và kiến trúc mạng',
        points: [
          'Host là thiết bị đầu cuối tạo hoặc nhận dữ liệu. Môi trường truyền dẫn chuyên chở tín hiệu. Giao thức quy định cách các thiết bị trao đổi dữ liệu.',
          'Tô-pô mô tả cách các thiết bị nối với nhau. Giao thức quy định định dạng dữ liệu, ý nghĩa thông tin điều khiển và cách xử lý lưu lượng hoặc lỗi.',
          'Mạng giúp chia sẻ tài nguyên, cộng tác từ xa và có thể duy trì dịch vụ khi một thành phần gặp sự cố.'
        ]
      },
      {
        title: 'Thông lượng, độ trễ và tính sẵn sàng',
        points: [
          'Thông lượng trung bình = số bit nhận được ÷ số giây truyền. Trên đường đi nối tiếp, liên kết có năng lực thấp nhất giới hạn thông lượng tối đa.',
          'Độ trễ tại một nút gồm xử lý, xếp hàng, truyền và lan truyền. Trễ truyền = kích thước gói (bit) ÷ tốc độ đường truyền (bit/s). Trễ lan truyền = chiều dài liên kết ÷ tốc độ tín hiệu.',
          'Khi hàng đợi đầy, gói đến có thể bị loại. Tính sẵn sàng (%) = thời gian hoạt động ÷ tổng thời gian quan sát × 100.'
        ]
      },
      {
        title: 'Phạm vi, chuyển mạch và vai trò máy',
        points: [
          'PAN kết nối thiết bị cá nhân. LAN bao phủ khu vực cục bộ. MAN bao phủ đô thị. WAN nối các mạng qua khu vực địa lý rộng hơn.',
          'Chuyển mạch kênh giữ một kênh dành riêng. Chuyển mạch thông báo lưu và chuyển toàn bộ thông báo. Chuyển mạch gói chia thông báo thành các gói. Với kênh ảo, các gói thuộc cùng kết nối đi theo một tuyến đã thiết lập.',
          'Ở mô hình ngang hàng, một máy có thể vừa yêu cầu vừa cung cấp tài nguyên. Ở mô hình khách–chủ, máy khách yêu cầu và máy chủ cung cấp dịch vụ.'
        ]
      }
    ],
    source: 'Chương 1, Bài 1 – Tổng quan về mạng máy tính (slide 3–33).'
  },
  {
    id: 'ch2',
    title: 'Các mô hình kiến trúc mạng',
    summary: 'Theo dõi dữ liệu qua các tầng OSI và TCP/IP, rồi thực hành đọc địa chỉ và chia mạng con IPv4.',
    sections: [
      {
        title: 'Phân tầng và đóng gói',
        points: [
          'Trong một thiết bị, tầng dưới cung cấp dịch vụ cho tầng trên qua giao diện. Hai thực thể cùng tầng trên hai thiết bị trao đổi theo giao thức của tầng đó.',
          'Bên gửi thêm thông tin điều khiển khi dữ liệu đi xuống các tầng. Bên nhận bóc thông tin đó khi dữ liệu đi lên. Có thể nhớ PDU = PCI + SDU, trong đó PCI là thông tin điều khiển và SDU là dữ liệu từ tầng trên.',
          'Từ thấp lên cao, OSI có 7 tầng gồm Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình bày và Ứng dụng. Bốn tầng TCP/IP gồm Truy nhập mạng, Liên mạng, Giao vận và Ứng dụng.'
        ]
      },
      {
        title: 'Giao thức và đơn vị dữ liệu',
        points: [
          'TCP cung cấp luồng dữ liệu tin cậy, theo thứ tự, có xác nhận và truyền lại. UDP chuyển datagram theo cổng, với cơ chế gửi không kết nối.',
          'IP cung cấp địa chỉ logic và chuyển gói qua các mạng. ICMP truyền thông báo lỗi và trạng thái. Trên Ethernet, ARP tra MAC của đích hoặc của bước nhảy kế tiếp trên liên kết cục bộ.',
          'Dữ liệu tầng giao vận được đặt trong gói IP, rồi gói IP được đặt trong khung. MTU giới hạn kích thước gói có thể mang trên liên kết. Gói IPv4 vượt MTU có thể bị phân mảnh nếu cờ DF cho phép.'
        ]
      },
      {
        title: 'IPv4, mặt nạ mạng và VLSM',
        points: [
          'IPv4 dài 32 bit. Tiền tố /n cho biết n bit đầu dành cho mạng. Địa chỉ mạng = IP AND mặt nạ. Địa chỉ quảng bá có toàn bộ bit host bằng 1.',
          'Một mạng con thông thường với h = 32 − n bit host có 2^h − 2 địa chỉ cấp cho thiết bị. Chẳng hạn 192.168.10.70/26 thuộc mạng 192.168.10.64, quảng bá ở .127 và có 62 địa chỉ host từ .65 đến .126.',
          'Để tạo ít nhất N mạng con cùng kích thước, mượn ⌈log₂ N⌉ bit host. Với VLSM, xếp yêu cầu theo số host giảm dần, chọn khối nhỏ nhất đủ chỗ và cấp phát trên đúng ranh giới khối.'
        ]
      }
    ],
    source: 'Chương 2, Bài 1 – Chuẩn hóa, kiến trúc đa tầng và OSI (slide 3–27). Bài 2 – TCP/IP và các kiến trúc mở rộng (slide 3–25).'
  },
  {
    id: 'ch3',
    title: 'Tầng truy nhập mạng và mạng cục bộ',
    summary: 'Ôn cách thiết bị đóng khung, chia sẻ đường truyền, phát hiện lỗi và chuyển tiếp dữ liệu trong LAN.',
    sections: [
      {
        title: 'Khung, địa chỉ MAC và thiết bị',
        points: [
          'LLC làm giao diện với tầng mạng và có thể định danh dịch vụ nguồn, đích bằng SSAP, DSAP. MAC điều phối quyền sử dụng môi trường truyền và dùng địa chỉ vật lý cho khung.',
          'Địa chỉ MAC Ethernet dài 48 bit. Repeater và hub xử lý tín hiệu ở tầng vật lý. Bridge và switch tầng 2 chuyển khung theo MAC. Router chuyển gói giữa các mạng theo địa chỉ IP.',
          'Cáp đồng trục, cáp xoắn đôi và cáp quang là các môi trường hữu tuyến. Cáp quang đơn mode phù hợp đường xa. Wi-Fi và Bluetooth dùng sóng vô tuyến.'
        ]
      },
      {
        title: 'Switch và truy nhập môi trường',
        points: [
          'Switch học MAC nguồn theo cổng vào. Với MAC đích đã biết, nó chuyển ra cổng tương ứng hoặc bỏ khung nếu hai cổng trùng nhau. Khung unicast chưa biết đích được phát trong VLAN, trừ cổng vào.',
          'Store-and-forward nhận cả khung rồi kiểm tra lỗi trước khi gửi. Cut-through có thể chuyển sớm sau khi đọc MAC đích, nhờ đó giảm độ trễ.',
          'Ethernet bán song công dùng CSMA/CD để nghe đường truyền, phát hiện va chạm và chờ ngẫu nhiên trước khi gửi lại. Với Token Bus và Token Ring, trạm giữ thẻ bài được quyền gửi.'
        ]
      },
      {
        title: 'Phát hiện lỗi truyền',
        points: [
          'Parity chẵn thêm một bit để tổng số bit 1 là chẵn. Cơ chế này phát hiện số bit bị đảo lẻ, còn một số lỗi nhiều bit có thể lọt qua.',
          'Với CRC bậc r, thêm r bit 0 vào dữ liệu rồi chia modulo 2 bằng đa thức sinh. Gắn r bit phần dư vào khung. Bên nhận chia lại và phát hiện lỗi khi phần dư khác 0.'
        ]
      },
      {
        title: 'Ethernet, VLAN và thiết kế LAN',
        points: [
          'IEEE 802.3 đặc tả Ethernet. 10BASE-T dùng cáp xoắn đôi. Với hub, sơ đồ cáp là hình sao nhưng các trạm vẫn dùng chung một môi trường truyền.',
          'Mỗi VLAN là một miền quảng bá riêng. Để trao đổi dữ liệu giữa hai VLAN cần thiết bị định tuyến tầng 3, chẳng hạn router hoặc switch lớp 3.',
          'Thiết kế LAN đi từ khảo sát nhu cầu và lập phương án đến triển khai, kiểm thử và bảo trì. Khi chọn thiết bị và cáp, xét khoảng cách, tốc độ, chi phí và khả năng mở rộng.'
        ]
      }
    ],
    source: 'Chương 3 – Tầng truy nhập mạng và mạng cục bộ (slide 3–37, 40–66, 73–80, 83–117 và 132–147).'
  }
];

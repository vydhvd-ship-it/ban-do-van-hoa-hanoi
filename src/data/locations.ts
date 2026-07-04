import templeImg from "@/assets/location-temple.jpg";

export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
  category: "heritage" | "museum" | "temple" | "park";
  address?: string;
  hours?: string;
  fee?: string;
  details?: string;
  images?: string[];
  featured?: boolean;
}

export interface DisplayLocation extends Location {
  image: string;
  images: string[];
  displayCategory: string;
  featured: boolean;
}

export const locations: Location[] = [
  {
    id: "ho-chi-minh-mausoleum",
    name: "Lăng Chủ tịch Hồ Chí Minh",
    lat: 21.03667,
    lng: 105.83472,
    category: "heritage",
    description: "Nơi an nghỉ của Bác Hồ - quốc hiệu thân thương Việt Nam",
    address: "Số 2 Hùng Vương, phường Điện Biên, quận Ba Đình",
    fee: "Miễn phí",
    hours: "Thứ Ba - Thứ Năm: 7h30 - 10h30 | Thứ Bảy, Chủ Nhật + Lễ: 7h30 - 11h",
    details: "Lăng Chủ tịch Hồ Chí Minh hay Lăng Hồ Chủ tịch còn được gọi với tên thân thương là lăng Bác tọa lạc tại địa chỉ số 2 Hùng Vương, thuộc phường Ba Đình, TP. Hà Nội. Công trình là nơi gìn giữ di hài của Bác theo nguyện vọng, tình cảm của Ban chấp hành trung ương Đảng và nhân dân. Lăng Bác được khởi công vào ngày 02/9/1973 và khánh thành vào ngày 29/8/1975.\n\nCông trình lăng Bác được xây dựng gồm 3 lớp, cao 21,6 mét và rộng 41,2 mét. Bên dưới là bậc thềm tam cấp dẫn lên kết cấu trung tâm với phòng di hài và những hành lang, cầu thang. Phần trên cùng là mái lăng được thiết kế theo hình tam cấp.\n\nBên ngoài lăng được ốp đá granite xám, quanh bốn mặt là những hàng cột đá hoa cương vuông vức và ở giữa nổi bật dòng chữ \"CHỦ TỊCH HỒ-CHÍ-MINH\" bằng đá hồng có màu mận chín. Khu vực bên trong được làm bằng chất liệu đá xám và đỏ được đánh bóng. Khuôn viên quanh lăng trồng nhiều loài cây, hoa đặc trưng của các vùng miền trên cả nước. Đây là điểm tham quan nổi tiếng của Thủ đô, nơi bất kỳ người dân Việt Nam nào cũng muốn được đặt chân đến một lần.",
    images: [
      "https://i2-vnexpress.vnecdn.net/2025/08/15/2-9-1755246285-1755246306-9821-1755246310.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=yEUxWdu6idRwOFOyNIog4Q",
      "https://dulichnewtour.vn/ckfinder/images/Tours/langbac/lang-bac%20(2).jpg",
      "https://cdn.thuvienphapluat.vn/uploads/tintuc/2025/05/17/le-vieng-chu-tich-ho-chi-minh-19-5.jpg",
      "https://cly.1cdn.vn/2025/06/01/img_7551.png",
      "https://dulichnewtour.vn/ckfinder/images/Tours/langbac/lang-bac%20(2).jpg"
    ]
  },
  {
    id: "ba-dinh-square",
    name: "Quảng trường Ba Đình",
    lat: 21.037446,
    lng: 105.836002,
    category: "heritage",
    description: "Quảng trường lịch sử nơi tuyên bố độc lập Việt Nam năm 1945",
    address: "Đường Hùng Vương, Phường Điện Biên, Quận Ba Đình, Hà Nội",
    fee: "Miễn phí",
    hours: "5h - 22h | Lễ Thượng cờ: 6h, Lễ Hạ cờ: 21h",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/3/35/L%C4%83ng_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh%2C_H%C3%A0_N%E1%BB%99i.jpeg",
      "https://upload.wikimedia.org/wikipedia/commons/3/35/L%C4%83ng_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh%2C_H%C3%A0_N%E1%BB%99i.jpeg",
      "https://hdv.travel.blog/wp-content/uploads/2019/02/quang-truong-ba-dinh.jpg?w=640",
      "https://file3.qdnd.vn/data/images/0/2025/05/13/upload_2301/le%20thuong%20co.jpg"
    ],
    details: "Quảng trường Ba Đình (còn gọi là Quảng trường Ba Đình lịch sử) là quảng trường quan trọng nhất ở Việt Nam, nằm trên đường Hùng Vương, phường Ba Đình Và là nơi Lăng Chủ tịch Hồ Chí Minh được xây dựng. Quảng trường này còn là nơi ghi nhận nhiều dấu ấn quan trọng trong lịch sử Việt Nam, đặc biệt, vào ngày 2 tháng 9 năm 1945, Chủ tịch Chính phủ Cách mạng lâm thời Việt Nam Dân chủ Cộng hòa Hồ Chí Minh đã đọc bản Tuyên ngôn độc lập khai sinh ra nước Việt Nam Dân chủ Cộng hòa.\n\nQuảng trường Ba Đình ngày nay có khuôn viên với chiều dài 320m và rộng 100m, có 210 ô cỏ (7 hàng dọc x 30 hàng ngang) trước đây là 240 ô nhưng sau cắt 1 hàng ngang nhằm phục vụ xây dựng tòa nhà Quốc hội, xen giữa là lối đi rộng 1,4 m. Giữa quảng trường là cột cờ cao 25m. Đây là nơi diễn ra các cuộc diễu hành nhân dịp các ngày lễ lớn của Việt Nam, và cũng là một địa điểm tham quan, vui chơi, dạo mát của du khách và người dân Hà Nội."
  },
  {
    id: "presidential-palace",
    name: "Khu di tích Phủ Chủ tịch",
    lat: 21.039303,
    lng: 105.834439,
    category: "heritage",
    description: "Di tích lịch sử nơi Bác Hồ sống và làm việc 15 năm cuối đời",
    address: "Số 1 Hoàng Hoa Thám, Ngọc Hà, Ba Đình, Hà Nội",
    hours: "Mở cửa mỗi ngày trong tuần (trừ chiều thứ Hai) | Mùa Hè: 7h30-11h, 13h30-16h | Mùa Đông: 8h-11h, 13h30-16h",
    images: [
      "https://visitbadinh.com.vn/DataFiles/2023/12/Places/20231213-201118-P4u53VR4.webp",
      "https://visitbadinh.com.vn/DataFiles/2023/12/Places/20231213-201118-P4u53VR4.webp",
      "https://cdn.baophapluat.vn/uploaded/xuanhoa/2024_06_18/khu-di-tich-chu-tich-ho-chi-minh-tai-phu-chu-tich-noi-hoi-tu-tinh-cam-cua-nhan-dan-viet-nam-va-ban-be-quoc-te-nguon-bql-lang-chu-tich-hcm-8869.jpg",
      "https://sovhtt.hanoi.gov.vn/wp-content/uploads/2017/11/1-3.jpg"
    ],
    details: "Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch là Khu di tích lịch sử, văn hóa đặc biệt quan trọng của quốc gia – Nơi Chủ tịch Hồ Chí Minh sống và làm việc 15 năm cuối cùng của cuộc đời (từ tháng 12 1954 đến ngày 02/09/1969).\n\nĐây cũng là nơi gắn bó lâu nhất với Người trong cuộc đời và sự nghiệp. Trong thời gian sống và làm việc tại đây, Người đã cùng Trung ương Đảng và Chính phủ đề ra đường lối chiến lược, sách lược đúng đắn cho cách mạng Việt Nam và lãnh đạo nhân dân tiến hành đồng thời hai nhiệm vụ quan trọng xây dựng chủ nghĩa xã hội ở miền Bắc; giải phóng miền Nam, thống nhất đất nước; góp phần tích cực vào cuộc đấu tranh vì độc lập tự do vì hòa bình và tiến bộ xã hội trên thế giới.\n\nKhu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch hiện nay có tổng diện tích rộng hơn 14 ha, trong đó diện tích được xếp hạng là 22.000 m2. Quần thể này bao gồm 16 hạng mục công trình với những công trình đã tồn tại hơn 100 năm và gần nhất là hơn 40 năm. Tại 10 điểm di tích bất động sản này, hơn 1.000 tài liệu và hiện vật đang được trưng bày chính là những bằng chứng sống động, chân thực nhất, toát lên toàn bộ tư tưởng, đạo đức và phong cách của Chủ tịch Hồ Chí Minh.\n\nDưới đây là một số công trình có giá trị lớn trong khu di tích:\n- \"Nhà sàn Bác Hồ\": phục chế theo nhà sàn theo kiểu nhà đồng bào dân tộc ở Việt Bắc, nơi Chủ tịch Hồ Chí Minh đã ở từ ngày 18 tháng 5 năm 1958 đến ngày 17 tháng 8 năm 1969. Ngôi nhà sàn này được dựng lại theo nguyên mẫu năm 1969, sau khi Chủ tịch Hồ Chí Minh qua đời. Năm 1969, Bảo tàng Hồ Chí Minh đã mua gỗ về làm một ngôi nhà sàn đồng dạng dựng trên nền cũ tại Hà Nội, còn nhà sàn gốc được cất giữ bảo quản trong kho.\n- Nhà 54, nơi Chủ tịch Hồ Chí Minh đã ở và làm việc từ ngày 19 tháng 12 năm 1954 đến ngày 18 tháng 5 năm 1958. Sau khi chuyển về sống ở Nhà sàn, hàng ngày ông vẫn đến đây ăn cơm và sử dụng các phương tiện vệ sinh cá nhân.\n- Phòng họp Bộ Chính trị, nơi quyết định cuộc Tấn công và nổi dậy Xuân 1968.\n- Nhà 67, nơi họp Bộ Chính trị, cũng là nơi Chủ tịch Hồ Chí Minh dưỡng bệnh và qua đời.\n- Giàn hoa Phủ Chủ tịch, nơi Chủ tịch Hồ Chí Minh thường tiếp khách.\n- Nhà bếp A và nhà bếp B.\n- Nhà Thủ tướng.\n- Nhà ký sắc lệnh.\n- Đường Xoài: con đường mà Chủ tịch Hồ Chí Minh thường đi bách bộ sau giờ làm việc và tập thể dục buổi sáng.\n- \"Đường mòn Bác Hồ\": con đường mà Chủ tịch Hồ Chí Minh luyện tập với mong muốn có đủ sức vào thăm người dân miền Nam Việt Nam trong những năm cuối đời.\n- \"Ao cá Bác Hồ\" với diện tích 3.320 m², sâu 3 m, có nhiều loài cá được thả tại đây.\n\nNgoài ra, khu vườn tại đây có 161 loài thực vật thuộc 54 họ thực vật, trong đó có 58 loài có nguồn gốc nước ngoài."
  },
  {
    id: "one-pillar-pagoda",
    name: "Chùa Một Cột",
    lat: 21.035836,
    lng: 105.83358,
    category: "heritage",
    description: "Ngôi chùa với kiến trúc độc đáo nhất Châu Á, mô phỏng hình ảnh đóa sen",
    address: "Phố Chùa Một Cột, Phường Đội Cấn, Quận Ba Đình, Hà Nội",
    fee: "Miễn phí",
    hours: "7h - 18h",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/9/90/One_Pillar_Pagoda_Hanoi.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/9/90/One_Pillar_Pagoda_Hanoi.jpg",
      "https://kimlientravel.com.vn/upload/image/Chua-Mot-Cot-1.jpg",
      "https://media.urbanistnetwork.com/saigoneer/article-images/2025/06/18/chua-mot-cot/01b.jpg"
    ],
    details: "Trong số những di tích lịch sử ở Hà Nội, Chùa Một Cột là công trình mang kiến trúc độc đáo bậc nhất. Ngôi chùa được xây dựng từ thời vua Lý Thái Tông (1028 – 1054) và còn được biết đến với nhiều tên gọi khác như Chùa Mật, Liên Hoa Đài hay Diên Hựu Tự. Điểm đặc biệt của chùa chính là thiết kế mô phỏng hình ảnh đóa sen, biểu trưng cho sự thanh cao, lòng nhân ái và tinh thần vươn lên mạnh mẽ của người Việt.\n\nĐến tham quan Chùa Một Cột, du khách không chỉ được chiêm ngưỡng kiến trúc cổ kính mà còn cảm nhận không gian tâm linh trang nghiêm, thanh tịnh ngay giữa lòng Thủ đô. Kiến trúc chùa Một Cột vô cùng độc đáo. Ngày nay, khi tới tham quan chùa Một Cột, du khách có thể dễ dàng nhìn thấy cổng Tam quan với bức hoành phi khắc 3 chữ \"Diên Hựu Tự\". Kết cấu ban đầu của chùa Một Cột được nâng đỡ bởi các tấm gỗ bám chắc vào cột đá. Cấu trúc chùa bao gồm đài Liên Hoa, mái chùa và cột trụ.\n- Cột trụ là một khối tròn dựng bằng 2 cột đá chồng lên nhau. Một phần chìm dưới hồ và phần nổi trên mặt nước cao tới 4m. Cột có đường kính rộng 1,2m vô cùng vững chắc.\n- Đài Liên Hoa là một khối vuông có song chắn xung quanh, được nâng đỡ bằng cột trụ và cột quân vững chãi. Bên trong được bài trí lộng lẫy với tượng Phật Bà Quan Âm nghìn mắt nghìn tay mạ vàng. Xung quanh là rất nhiều các loại đồ thờ khác nhau như bình cắm hoa sen, đôi lục bình gốm sứ, lư hương bằng đồng, bộ ấm chén thờ… Ban thờ được trang trí nhiều hoạ tiết vân mây và sơn son thiếp vàng. Phía trên là tấm hoành phi nhỏ trên nền sơn đỏ khắc 3 chữ vàng \"Liên Hoa đài\".\n- Mái chùa được lợp bằng ngói màu đỏ gạch đã rêu phong theo thời gian tạo nên nét cổ kính của ngôi chùa. Mỗi viên ngói đều thể hiện sự kỳ công, tỉ mỉ của người thợ. Trên đỉnh mái chùa là hình \"lưỡng long chầu mặt nguyệt\" - nét kiến trúc đặc trưng của các ngôi đình, chùa, miếu. Nét kiến trúc này là biểu trưng của sự sinh sôi nảy nở, âm dương hòa hợp. Đây là hình ảnh đặc trưng mang đậm tính nhân văn trong lối kiến trúc nghệ thuật tâm linh của dân tộc Việt Nam.\n\nNgày mùng 1 và ngày Rằm hàng tháng là ngày ban quản lý chùa tổ chức khánh tiết lau dọn và thi hành lễ cúng trong chùa.\n\nNăm 1962, quần thể Chùa Một Cột vinh dự được công nhận là Di tích lịch sử kiến trúc nghệ thuật Quốc gia. Năm 2012, Chùa một lần nữa được Tổ chức Kỷ lục Châu Á xác lập là \"Ngôi chùa có kiến trúc độc đáo nhất Châu Á\"."
  },
  {
    id: "thang-long-citadel",
    name: "Hoàng thành Thăng Long",
    lat: 21.03944,
    lng: 105.83722,
    category: "heritage",
    description: "Di sản Văn hóa Thế giới - Quần thể di tích lịch sử kinh thành Thăng Long Hà Nội",
    address: "19C Hoàng Diệu, Phường Ba Đình, Hà Nội",
    fee: " Từ 100.000 VND/người/lượt",
    hours: "8h - 17h hàng ngày",
    images: [
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/5/7/1189286/Anh-Hoang-Thanh-Than-11.jpg",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/5/7/1189286/Anh-Hoang-Thanh-Than-11.jpg",
      "https://hoangthanhthanglong.vn/wp-content/uploads/2023/05/hoangthanh.jpg",
      "https://statics.vinpearl.com/hoang-thanh-thang-long-ha-noi-2_1678613550.jpg"
    ],
    details: "Hoàng thành Thăng Long là quần thể di tích gắn với lịch sử kinh thành Thăng Long Hà Nội. Công trình kiến trúc đồ sộ này được các triều vua xây dựng trong nhiều giai đoạn lịch sử và trở thành di tích quan trọng bậc nhất trong hệ thống các di tích Việt Nam.\n\nTháng 12/2002, các chuyên gia đã tiến hành khai quật trên tổng diện tích 19.000m2 tại trung tâm chính trị Ba Đình – Hà Nội. Cuộc khai quật khảo cổ học lớn nhất Việt Nam và của cả Đông Nam Á này đã phát lộ những dấu vết của Hoàng thành Thăng Long trong tiến trình lịch sử trải dài 13 thế kỷ với các di tích và tầng văn hóa chồng xếp lên nhau.\n\nNhững dấu vết kiến trúc độc đáo cùng hàng triệu hiện vật quý giá đã phần nào tái hiện lại quá trình lịch sử trải dài từ thời kỳ Bắc thuộc dưới ách đô hộ của nhà Tùy và nhà Đường (thế kỷ VII đến thế kỷ IX), xuyên suốt các triều đại: Lý, Trần, Lê, Mạc và Nguyễn (1010-1945).\n\nVào lúc 20 giờ 30 ngày 31/7/2010 theo giờ địa phương tại Brazil, tức 6 giờ 30 ngày 1/8/2010 theo giờ Việt Nam, Ủy ban di sản thế giới đã thông qua Nghị quyết công nhận khu Trung tâm Hoàng thành Thăng Long – Hà Nội là Di sản Văn hóa thế giới. Đây là niềm tự hào của không chỉ của riêng Hà Nội mà còn của cả đất nước Việt Nam.\n\nTour đêm Hoàng Thành Thăng Long:\nThời gian khởi hành tour: 19h ngày thứ Sáu, Thứ Bảy hàng tuần. Chương trình tour kéo dài khoảng 1,5 giờ.\nGiá tour: 300k/người lớn.Trẻ em dưới 12 tuổi giảm 50%. Trẻ em dưới 5 tuổi miễn phí.\nLiên hệ đặt tour: 0913012021/ 0902115698\nLộ trình tham quan: Đón khách tại cổng Hoàng thành 19c Hoàng Diệu – Chụp ảnh check in tại Đoan Môn – Xem biểu diễn nghệ thuật trên sàn kính khảo cổ Đoan Môn –  Tham quan phòng trưng bày hiện vật –  Dâng hương tưởng nhớ các bậc tiên đế tại Điện Kính Thiên – Tham quan các dấu tích khảo cổ tại 18 Hoàng Diệu – Trải nghiệm nước giếng hoàng cung – Giải mã hiện vật bằng ánh sáng laze – Thư giãn, thưởng thức trà sen, mứt sen cung đình dưới bóng cây bồ đề."
  },
  {
    id: "hanoi-flag-tower",
    name: "Cột cờ Hà Nội",
    lat: 21.0325,
    lng: 105.83972,
    category: "heritage",
    description: "Công trình kiến trúc lâu đời nhất còn nguyên vẹn của Hoàng thành Thăng Long",
    address: "28A Điện Biên Phủ, Điện Biên, Ba Đình, Hà Nội",
    fee: "Từ 50.000 VND/người lớn",
    hours: "8h - 17h các ngày trong tuần (trừ ngày lễ hoặc sự kiện đặc biệt)",
    images: [
      "https://ik.imagekit.io/tvlk/blog/2022/08/cot-co-ha-noi-cover.jpeg",
      "https://ik.imagekit.io/tvlk/blog/2022/08/cot-co-ha-noi-cover.jpeg",
      "https://cdn3.ivivu.com/2022/09/cotco-150.jpg",
      "https://visitbadinh.com.vn/DataFiles/2024/01/Places/20240108-093154-3GNcmKpE.webp"
    ],
    details: "Kỳ đài “Cột cờ Hà Nội” nằm trên đường Điện Biên Phủ, thuộc quận Ba Đình, Hà Nội, được xây dựng năm 1812, dưới thời Vua Gia Long triều Nguyễn trên phần đất phía nam của Hoàng thành Thăng Long, nơi xây tòa thành Tam Môn của Hoàng thành Thăng Long thời Lê. Đây là điểm chuẩn, đánh dấu sự khởi nguyên ở đầu phía nam trục chính tâm của tòa thành, từ đây theo đường “ngư đạo”, qua Đoan Môn rồi tới điểm quan trọng nhất, điểm trung tâm của Hoàng thành là điện Kính Thiên.\n\nCột cờ Hà Nội nay là công trình còn nguyên vẹn và hoành tráng nhất trong quần thể di tích Hoàng thành Thăng Long.\n\nCột Cờ được xây dựng bao gồm ba tầng đế và một thân cột. Các tầng đế hình chóp vuông cụt, nhỏ dần, chồng lên nhau, xung quanh xây ốp gạch. Tầng một mỗi chiều dài 42,5m; cao 3,1m có hai thang gạch dẫn lên.\n\nTầng hai, mỗi chiều dài 27m; cao 3,7m có 4 cửa, cửa hướng Đông trên có đắp hai chữ “Nghênh Húc” (đón ánh sáng ban mai), cửa Tây với hai chữ “Hồi Quang” (ánh sáng phản chiếu), cửa Nam với hai chữ “Hướng Minh” (hướng về ánh sáng), cửa Bắc không có chữ đề.\n\nTầng ba, mỗi chiều dài 12,8m; cao 5,1m có cửa lên cầu thanh trông về hướng Bắc. Trên tầng này là thân Cột Cờ, cao 18,2m; hình trụ tám cạnh, thon dần lên trên, mỗi cạnh đáy chừng 2m. Trong thân có cầu thang 54 bậc xây xoáy trôn ốc lên tới đỉnh. Toàn thể được soi sáng (và thông hơi) bằng 39 lỗ hình dẻ quạt. Đỉnh Cột Cờ được cấu tạo thành một cái lầu hình bát giác, cao 3,3m có 8 cửa sổ tương ứng với tám cạnh. Giữa lầu là một hình trụ tròn, đường kính 40cm cao đến đỉnh lầu, là chỗ để cắm cán cờ (cán cờ cao 8m). Toàn bộ Cột Cờ cao 33,4m, nếu kể cả cán cờ thì là 41,4m.\n\n“Cột cờ Hà Nội” là một trong số ít những công trình kiến trúc thuộc khu vực thành Hà Nội có may mắn thoát khỏi sự phá hủy do chính quyền đô hộ Pháp tiến hành trong ba năm 1894-1897."
  },
  {
    id: "quan-thanh-temple",
    name: "Đền Quán Thánh",
    lat: 21.043114,
    lng: 105.836508,
    category: "temple",
    description: "Một trong Thăng Long Tứ Trấn - thờ Huyền Thiên Trấn Vũ phía Bắc kinh thành",
    address: "190 phố Quán Thánh, Phường Ba Đình, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 17h",
    images: [
      "https://nhn.1cdn.vn/2023/02/15/untitled-design.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/67/Hanoi_-_Quan-Thanh-Tempel_0001.JPG",
      "https://ik.imagekit.io/tvlk/blog/2022/09/den-quan-thanh-1.jpg?tr=q-70,c-at_max,w-1000,h-600",
      "https://bizweb.dktcdn.net/100/500/453/files/den-quan-thanh-01.jpg?v=1699174449333"
    ],
    details: "Đền Quán Thánh có tên chữ là Trấn Vũ Quán - là một trong bốn ngôi đền thuộc Thăng Long tứ trấn – biểu tượng văn hóa tâm linh đặc sắc của kinh thành Thăng Long. Được xây dựng dưới thời vua Lý Thái Tổ (1010 – 1028), ngôi đền thờ Huyền Thiên Trấn Vũ – một trong 4 vị thần trấn giữ cửa ngõ kinh thành Thăng Long xưa. Thăng Long tứ trấn gồm có 4 ngôi đền: Đền Bạch Mã phía đông, Đền Voi Phục phía tây, Đền Kim Liên phía Nam và Quán Thánh là ngôi đền trấn giữ phía bắc kinh thành.\n\nĐền Quán Thánh nằm bên ngã ba đường Thanh Niên – Quán Thánh – một trong những điểm tham quan nổi tiếng Hà Nội. Ngôi đền này thờ Huyền Thiên Trấn Vũ. Ban đầu, ngôi đền này nằm ở phía Nam sông Tô Lịch. Sau khi dời đô về Thăng Long, vua Lý Công Uẩn cho dời đền về vị trí như ngày nay, với hy vọng Huyền Thiên Trấn Vũ sẽ giúp việc trị thủy quái Hồ Tây và trấn giữ mặt Bắc thành Thăng Long. Đền được gắn biển là Công trình 1000 năm Thăng Long – Hà Nội. Đền không chỉ là nơi sinh hoạt tín ngưỡng của người dân Thủ đô mà còn thu hút đông đảo du khách bởi giá trị lịch sử, kiến trúc độc đáo và những pho tượng đồng có ý nghĩa nghệ thuật. Năm 1962, đền Quán Thánh được công nhận là Di tích lịch sử Hà Nội cấp Quốc gia, trở thành một địa điểm không thể bỏ qua khi du lịch Hà Nội."
  },
  {
    id: "voi-phuc-temple",
    name: "Đền Voi Phục",
    lat: 21.030637,
    lng: 105.8042283,
    category: "temple",
    description: "Một trong Thăng Long Tứ Trấn - trấn giữ phía Tây kinh thành xưa",
    address: "Số 306B Kim Mã, Giảng Võ, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 17h",
    images: [
      "https://cdn3.ivivu.com/2022/08/den-voi-phuc.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/8/10/1378700/Den-Voi-Phuc-2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/10/%C4%90%E1%BB%81n_Voi_Ph%E1%BB%A5c.JPG",
      "https://cdn3.ivivu.com/2022/08/den-voi-phuc1-2105.jpg"
    ],
    details: "Tham quan đền Voi Phục, du khách sẽ có cơ hội được chiêm ngưỡng, khám phá kiến trúc cổ kính của đền. Ngay lối vào đền là 12 bậc đá rộng dành cho việc rước kiệu trong ngày lễ, lối hai bên dành cho ngày thường. Trước sân giữa lối chính là một giếng nước hình bán nguyệt, được xây dựng với ý nghĩa cầu nước và ước mong no đủ được thể hiện qua đôi rồng mây chạm tròn từ đá.\n\nĐi sâu vào bên trong, du khách sẽ thấy nét đẹp cổ kính của mái đền được chạm khắc phượng, lân, rồng, long châu và hổ. Ngoài ra, khu vực chính điện được đặt bài vị, ngai vàng và bức tượng của thần Linh Lang uy nghiêm. Hậu đường của đền cũng được xây dựng bằng gỗ lim và đặt một đôi linh vật bằng đá trước hiên.\n\nLễ hội của đền là một cuộc sinh hoạt văn hoá thường niên, mang tính chất mở, với sự tham gia của thập phương, vượt ra ngoài không gian đất Thủ Lệ, ít nhất là vùng Thuỵ Khuê, Thủ Lệ, Vạn Phúc rồi vùng Thập tam trại và cả Bồng Lai (Đan Phượng - Hà Tây) - lễ hội chính của đền Voi Phục diễn ra vào ngày 9 và 10 tháng hai âm lịch, từng năm có thể kéo dài từ 3 tới 10 ngày tuỳ theo sự đóng góp của dân, đáng kể nhất là việc rước kiệu và một vài tục lệ khác.\n\nTrong lịch sử, đền Voi Phục như một trấn thiêng ở phía Tây của thành Thăng Long, đền không chỉ liên quan trực tiếp với Kinh đô mà nó đã hội vào bản thân rất nhiều dòng chảy của tín ngưỡng dân gian để tồn tại với thời gian, hiện nay khó ai có thể nắm bắt được hết những ý nghĩa thiêng liêng của kiến trúc mang vẻ đẹp thánh thiện này, chỉ biết rằng, đền Voi Phục, từ nay sẽ luôn được tôn tạo xứng đáng, vì đó là một điểm sáng trong tinh thần bảo tồn bản sắc văn hoá dân tộc."
  },
    {
    id: "thuy-trung-tien-temple",
    name: "Đền Thủy Trung Tiên",
    lat: 21.048878,
    lng: 105.83878,
    category: "temple",
    description: "Di tích tín ngưỡng dân gian độc đáo trên đảo giữa hồ Trúc Bạch",
    address: "Hồ Trúc Bạch, đường Thanh Niên, phường Ba Đình, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 11h30 và 13h30 - 17h",
    images: [
      "https://imagevietnam.vnanet.vn/Upload/2021/5/27/27052021103721754-22_resize.JPG",
      "https://imagevietnam.vnanet.vn/Upload/2021/5/27/27052021103721754-22_resize.JPG",
      "https://suckhoedoisong.qltns.mediacdn.vn/Images/thanhloan/2020/12/06/Den-thuy-trung-tien-den-cau-nhi-net-doc-dao-giua-long-thu-do-5.jpg",
      "https://imagevietnam.vnanet.vn/upload/Thumnail/2021/5/27/27052021103634692CV_resize.jpg"
    ],
    details: "Đền Thủy Trung Tiên là một di tích tín ngưỡng dân gian độc đáo của Thăng Long – Hà Nội, gắn liền với tín ngưỡng thờ Thần Chó của người Việt cổ. Ngôi đền tọa lạc trên một hòn đảo nhỏ giữa hồ Trúc Bạch, mang dáng vẻ tĩnh lặng, linh thiêng, phản ánh mối quan hệ mật thiết giữa con người, thiên nhiên và đời sống tâm linh trong lịch sử cư dân vùng Hồ Tây.\n\nKhông chỉ là nơi sinh hoạt tín ngưỡng, đền còn là chứng tích hiếm hoi của một loại hình thờ tự dân gian đặc thù, ít gặp trong hệ thống di tích truyền thống Việt Nam.\n\nĐền Thủy Trung Tiên được xây dựng theo mặt bằng hình chữ nhật, kiến trúc nhỏ gọn, hài hòa với cảnh quan đảo hồ. Mái đền uốn cong mềm mại. Ngói lợp là ngói vẩy cá, đặc trưng của kiến trúc đền chùa truyền thống Việt Nam. Không gian đền tuy không lớn nhưng tạo cảm giác tĩnh tại, linh thiêng, phù hợp với tính chất thờ tự dân gian và vị trí biệt lập giữa mặt nước. Đặc biệt, toàn bộ tượng thờ, chông, chân nến trong đền đều do các nghệ nhân làng đúc đồng Ngũ Xã chế tác – làng nghề truyền thống nổi tiếng nằm ngay ven hồ Trúc Bạch, góp phần làm tăng giá trị nghệ thuật và tính bản địa của di tích.\n\nĐền là một điểm nhấn tâm linh đặc sắc trong quần thể thắng cảnh Hồ Tây – hồ Trúc Bạch, góp phần làm phong phú bức tranh văn hóa – tín ngưỡng của Hà Nội. Dù quy mô không lớn, di tích vẫn giữ vai trò quan trọng trong đời sống tinh thần của người dân địa phương và là điểm đến mang tính khám phá đối với du khách yêu thích lịch sử, tín ngưỡng dân gian và không gian văn hóa cổ truyền."
  },
  {
    id: "ngoc-ha-flower-village",
    name: "Làng hoa Ngọc Hà",
    lat: 21.03841,
    lng: 105.82263,
    category: "park",
    description: "Làng trồng hoa truyền thống cung cấp hoa tươi cho kinh thành Hà Nội",
    address: "Phường Ngọc Hà, quận Ba Đình, Hà Nội, Việt Nam",
    fee: "Miễn phí",
    hours: "Mở cửa cả ngày",
    images: [
      "https://static.vinwonders.com/production/lang-hoa-ngoc-ha-thumb.jpg",
      "https://dntt.mediacdn.vn/197608888129458176/2023/5/9/hh-1485793529-16836177307641070607530.jpg",
      "https://static.vinwonders.com/production/lang-hoa-ngoc-ha-banner.jpg",
      "https://statics.vinpearl.com/lang-hoa-ngoc-ha_1687334941.JPG"
    ],
    details: "Làng hoa Ngọc Hà tọa lạc ngay giữa lòng Hà Nội, gần với nhiều địa điểm du lịch nổi tiếng như: Lăng Chủ tịch Hồ Chí Minh, đền Quán Thánh, chùa Trấn Quốc… Vì vậy, đây là một trong những địa điểm vui chơi được những tín đồ yêu hoa lựa chọn khi đến với Thủ đô.\n\nLàng Ngọc Hà trước đây còn được biết đến với một tên gọi khác đó là Trại Hàng Hoa. Đây là địa điểm cung cấp hoa chính cho kinh thành Thăng Long. Vào đầu thế kỷ XIX, ngôi làng này nằm ở phía Đông Tổng Nội, thuộc địa phận của huyện Vĩnh Thuận, phủ Hoài Đức. Tuy nhiên, đến cuối thế kỷ XIX, thực dân Pháp đánh chiếm một phần của ngôi làng để xây Phủ Toàn quyền và vườn Bách Thảo.\n\nThời kỳ phong kiến, làng Ngọc Hà là một trong 13 làng bao quanh Hồ Tây, chuyên sản xuất các nhu yếu phẩm cung cấp cho kinh thành Thăng Long. Làng Ngọc Hà cũ có 5 xóm, cư dân trong làng phần lớn có 3 họ lớn là: Trần Nguyễn, Trần Lê, Trần Văn.\n\nTheo lịch sử kể lại, làng hoa Ngọc Hà gắn liền với nhiều giai đoạn lịch sử như: thời kỳ kháng chiến chống Mỹ, thời kỳ sau năm 1975… Vì vậy, ngôi làng được xem là nhân chứng cho nhiều chiến tích lịch sử, đặc biệt là chứng kiến máy bay B-52 của Mỹ rơi trong trận đánh Điện Biên Phủ trên không trên bầu trời Hà Nội.\n\nNghề trồng hoa tại làng Ngọc Hà có từ rất lâu đời. Trước đây, làng có rất nhiều ruộng đất bị bỏ hoang. Khi các quan lại về hưu, họ mua lại đất để trồng hoa, ngắm cảnh, dưỡng lão, từ đó hình thành nên nghề trồng hoa. Vào những giai đoạn đầu, dân làng chủ yếu trồng một vài loại hoa như: cúc, huệ, thiên lý… Về sau, người Pháp nhập thêm các loại hoa như lay ơn, cẩm chướng… đến Ngọc Hà để trồng. Dần dần, người dân địa phương học hỏi kỹ thuật trồng hoa, đến năm 1970, địa điểm này trở thành làng trồng hoa, cung cấp nguồn hoa tươi chính cho nội thành Hà Nội."
  },
  {
    id: "huu-tiep-lake",
    name: "Hồ Hữu Tiệp (Hồ B52 Ngọc Hà)",
    lat: 21.037908,
    lng: 105.827103,
    category: "heritage",
    description: "Di tích lịch sử - Xác máy bay B52 chiến thắng 'Điện Biên Phủ trên không' 1972",
    address: "Ngõ 135 Đội Cấn, Ngọc Hà, Ba Đình, Hà Nội, Việt Nam",
    fee: "Miễn phí",
    hours: "Theo thời gian quy định của địa phương",
    images: [
      "https://static.cand.com.vn/Files/Image/chienthang/2017/04/27/a1749921-157f-4f53-8c91-49ac49e7fae0.JPG",
      "https://static.cand.com.vn/Files/Image/chienthang/2017/04/27/a1749921-157f-4f53-8c91-49ac49e7fae0.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/9/99/H%E1%BB%93_H%E1%BB%AFu_Ti%E1%BB%87p.jpg",
      "https://vnn-imgs-f.vgcloud.vn/2020/07/24/18/chuyen-chua-ke-ve-chiec-may-bay-nam-48-nam-giua-long-ho-o-ha-noi-1.jpg?width=260&s=axv43F0yXfJNg7T7dq2FFA"
    ],
    details: "Hồ Hữu Tiệp hay còn được biết đến với tên gọi hồ B52 Ngọc Hà, là một di tích lịch sử độc đáo nằm giữa làng hoa thuộc phường Ngọc Hà, quận Ba Đình, Hà Nội. Nơi đây lưu giữ xác máy bay B52 – một trong những bằng chứng hùng hồn về chiến thắng của quân dân Thủ đô trong trận “Điện Biên Phủ trên không” tháng 12 năm 1972.\n\nMáy bay B52 rơi ở Hồ Hữu Tiệp là chiếc cuối cùng bị bắn hạ tại Hà Nội, đánh dấu thời khắc lịch sử khi “pháo đài bay bất khả chiến bại” của không lực Hoa Kỳ bị đánh bại thảm hại. Xác máy bay nằm theo hướng Đông Nam – Tây Bắc, chính là hướng bay của nó khi xâm phạm bầu trời Thủ đô và bị bắn rơi trước khi kịp thả bom.\n\nĐây không chỉ là chứng tích của chiến thắng vang dội một thời, mà còn là biểu tượng cho khả năng chiến đấu phi thường, tinh thần bất khuất của người dân Việt Nam trước những thách thức tưởng chừng không thể vượt qua."
  },
  {
    id: "ho-chi-minh-museum",
    name: "Bảo tàng Hồ Chí Minh",
    lat: 21.035691,
    category: "museum",
    lng: 105.832625,
    description: "Bảo tàng lịch sử - văn hóa quan trọng bậc nhất thủ đô, quà tặng nhân dân Liên Xô",
    address: "Số 19 phố Ngọc Hà, Ba Đình, Hà Nội",
    fee: "Từ 40.000 VND/vé",
    hours: "8h - 11h30 và 14h - 16h00 (Mở cửa tất cả các ngày trong tuần trừ thứ Hai và chiều thứ Sáu)",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Ho_Chi_Minh_Museum_-_Hanoi%2C_Vietnam_-_DSC03496.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Ho_Chi_Minh_Museum_-_Hanoi%2C_Vietnam_-_DSC03496.JPG",
      "https://buulong.com.vn/wp-content/uploads/2026/03/ben-trong-bao-tang-ho-chi-minh-5.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/bao-tang-ho-chi-minh-03-1699763490.jpg"
    ],
    details: "Bảo tàng Hồ Chí Minh là một di tích lịch sử - văn hóa quan trọng bậc nhất thủ đô và cả nước, thu hút đông đảo du khách trong và ngoài nước đến tham quan, tìm hiểu. Nằm trên mảnh đất Ba Đình lịch sử, nơi Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa (nước Cộng hòa xã hội chủ nghĩa Việt Nam ngày nay), Bảo tàng Hồ Chí Minh cùng với Lăng và khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch tạo thành một quần thể kiến trúc, văn hoá tưởng niệm Chủ tịch Hồ Chí Minh “Anh hùng giải phóng dân tộc, nhà văn hoá kiệt xuất của Việt Nam” như tổ chức UNESCO đã tôn vinh. Bảo tàng Hồ Chí Minh là món quà của nhân dân Liên Xô tặng nhân dân Việt Nam và cũng là tấm lòng của cả dân tộc Việt Nam đối với Chủ tịch Hồ Chí Minh.\n\nCông trình được khởi công xây dựng ngày 31/8/1985 và khánh thành vào đúng dịp kỷ niệm 100 năm ngày sinh Chủ tịch Hồ Chí Minh, 19/5/1990.\n\nBảo tàng Hồ Chí Minh được thiết kế mang biểu tượng bông sen màu trắng, cao gần 20 m tượng trưng cho cuộc đời giản dị, thanh tao của Chủ tịch Hồ Chí Minh, đồng thời thể hiện lòng kính trọng và biết ơn sâu sắc của nhân dân Việt Nam đối với vị lãnh tụ kính yêu, quyết tâm đi theo con đường cách mạng mà Người đã vạch ra.\n\nNội dung trưng bày Bảo tàng Hồ Chí Minh được xây dựng trên cơ sở kết quả nghiên cứu của nhiều nhà sử học, kiến trúc, mỹ thuật của Việt Nam về cuộc đời của Chủ tịch Hồ Chí Minh, về lịch sử Việt Nam và lịch sử thế giới trong thời đại Hồ Chí Minh đã sống và hoạt động. Đồng thời, đó cũng là kết quả của quá trình học tập kinh nghiệm của các bảo tàng ở Việt Nam và một số bảo tàng nước ngoài, chủ yếu là các bảo tàng lưu niệm danh nhân.\n\nPhương châm xây dựng Bảo tàng Hồ Chí Minh đòi hỏi sự kết hợp hài hòa giữa kiến trúc ngôi nhà Bảo tàng với cảnh quan xung quanh khu vực Quảng trường Ba Đình, bảo đảm tính hiện đại, dân tộc, trang nghiêm, giản dị, trong đó các tài liệu, hiện vật, tác phẩm nghệ thuật được kết hợp thống nhất tạo thành một hệ thống tác động đến tư tưởng nghệ thuật của người xem, giúp cho họ cảm nhận được cuộc sống sinh động mà Hồ Chí Minh đã trải qua."
  },
  {
    id: "vietnam-fine-arts-museum",
    name: "Bảo tàng Mỹ Thuật Việt Nam",
    lat: 21.0307156,
    category: "museum",
    lng: 105.8370699,
    description: "Bảo tàng Quốc gia - Nơi sưu tập, bảo quản, trưng bày tinh hoa mỹ thuật Việt Nam",
    address: "66 P. Nguyễn Thái Học, Điện Biên, Ba Đình, Hà Nội",
    fee: "Từ 20.000 VND/vé",
    hours: "8h30 - 17h00 (Đóng cửa Thứ 2)",
    images: [
      "https://statics.vinpearl.com/bao-tang-my-thuat-viet-nam-1_1675066238.jpg",
      "https://statics.vinpearl.com/bao-tang-my-thuat-viet-nam-1_1675066238.jpg",
      "https://kimlientravel.com.vn/upload/image/Bao-tang-My-thuat-Viet-Nam-2.jpg",
      "https://kimlientravel.com.vn/upload/image/Bao-tang-My-thuat-Viet-Nam-1.jpgg"
    ],
    details: "Nằm trong hệ thống Bảo tàng Quốc gia Việt Nam, Bảo tàng mỹ thuật Việt Nam thành lập vào năm 1966 với sứ mệnh là nơi nghiên cứu, sưu tập, bảo quản, trưng bày các tài liệu, hiện vật, tác phẩm mỹ thuật tiêu biểu và giới thiệu tinh hoa văn hóa, nghệ thuật của Việt Nam.\n\nBảo tàng Mỹ thuật Việt Nam là một tòa nhà mang kiến trúc Pháp nằm tại trung tâm quận Ba Đình. Vì thế, đây là nơi thu hút được rất nhiều người bởi không chỉ các công trình mỹ thuật có giá trị, mà còn vì kiến trúc và cảnh quan xung quanh bảo tàng.\n\nGiống như nhiều công trình kiến trúc Pháp tại Hà Nội xuất hiện vào cuối thế kỷ XIX, đầu thế kỷ XX, căn nhà này được xây dựng và khánh thành vào năm 1937 với tên gọi “Famille de Jeanne d’Arc”, nguyên là nơi lưu trú của con gái các quan chức người Pháp từ khắp Đông Dương về học tại Hà Nội. Trong khoảng thời gian 1957 – 1960, nơi đây được sử dụng làm trụ sở phái đoàn Ba Lan trong Ủy ban Giám sát đình chiến ở Việt Nam. Từ năm 1960 đến năm 1962, đây là nơi làm việc của các chuyên gia Liên Xô.\n\nĐến năm 1962, công trình mới được cải tạo thành bảo tàng mỹ thuật, trở thành nơi trưng bày các tác phẩm hội họa của Việt Nam. Từ một tòa nhà mang kiến trúc thuần châu Âu, giờ đây Bảo tàng mỹ thuật Việt Nam đã có sự kết hợp với kiến trúc truyền thống Việt Nam để phù hợp hơn với chức năng là một bảo tàng mỹ thuật của Việt Nam.\n\nVào năm 1966, Bảo tàng mỹ thuật Việt Nam chính thức mở cửa với diện tích khuôn viên khoảng 4.200 m2 và diện tích trưng bày là 1.200 m2. Sau đợt mở rộng giai đoạn năm 1997 – 1999, diện tích khuôn viên của bảo tàng đã lên đến 4.737 m2 và diện tích trưng bày trưng bày hơn 3.000 m2.\n\nKhi đến Bảo tàng mỹ thuật Việt Nam, bạn sẽ không lo buồn chán bởi bên cạnh không gian trưng bày thường xuyên. Tại bảo tàng còn có không gian trưng bày chuyên đề, không gian sáng tạo cho trẻ em và không gian ẩm thực… hứa hẹn mang đến cho bạn những trải nghiệm vô cùng thú vị."
  },
  {
    id: "b52-victory-museum",
    name: "Bảo tàng Chiến thắng B-52",
    lat: 21.03556,
    lng: 105.82611,
    category: "museum",
    description: "Bảo tàng quân sự lịch sử 'Điện Biên Phủ trên không' tháng 12/1972",
    address: "157 Đội Cấn, Ngọc Hà, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 11h và 13h30 - 16h30 (Trừ Thứ Hai và thứ Sáu)",
    images: [
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2022/12/26/1131081/Anh-2.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2022/12/26/1131081/Anh-2.jpg",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/12/26/1131081/Anh-3.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtwHsdMEYuCVDSWC-quwyl4ISf4BJREAujSg&s"
    ],
    details: "Bảo tàng Chiến thắng B-52 - Bảo tàng của lực lượng vũ trang Thủ đô Hà Nội, khánh thành ngày 22 tháng 12 năm 1997 nhân kỷ niệm 25 năm chiến thắng \"Điện Biên Phủ trên không\". Bảo tàng thuộc loại hình lịch sử quân sự, nằm trong hệ thống các bảo tàng của lực lượng vũ trang nhân dân. Bảo tàng trưng bày, giới thiệu quá trình xây dựng, chiến đấu và trưởng thành của lực lượng vũ trang Thủ đô Hà Nội qua các thời kỳ lịch sử, mà đỉnh cao là chiến thắng \"Điện Biên Phủ trên không\": Đập tan cuộc tập kích đường không chiến lược bằng máy bay B-52 của Đễ quốc Mỹ vào Thủ đô Hà Nội.\n\nNgôi nhà của bảo tàng được xây dựng theo kiểu kiến trúc hiện đại, mang biểu tượng của của đài chiến thắng vinh quang. Bảo tàng là trung tâm văn hóa lịch sử tiêu biểu của Thủ đô Hà Nội, nằm trong tổng thể không gian văn hóa di tích lịch sử \"Hồ Hữu Tiệp, xác máy bay B-52\" và làng hoa cổ truyền Ngọc Hà.\n\nKhu trưng bày trong nhà có diện tích khoảng 1.500 m2, được xây dựng theo phong cách kiến trúc hiện đại, mang biểu tượng của đài chiến thắng vinh quang. Nội dung trưng bày gồm giới thiệu truyền thống “Quyết tử để Tổ quốc quyết sinh” của lực lượng vũ trang Thủ đô Hà Nội qua các thời kỳ lịch sử.\n\nKhu trưng bày về Chiến dịch “Hà Nội - Điện Biên Phủ trên không” với nhiều hình ảnh và hiện vật thể hiện khái quát được âm mưu thâm độc, dã man của đế quốc Mỹ, sự tàn khốc của chiến tranh với con phố Khâm Thiên, bệnh viện Bạch Mai, ga Hà Nội,... Cùng với đó là những hình ảnh đầy cảm động về tình đoàn kết quân dân ta vượt lên mất mát, chiến đấu bảo vệ Thủ đô, hạ gục máy bay,...\n\nVề diễn biến Chiến dịch, bảo tàng trưng bày bản đồ cùng với một sa bàn tổng hợp diễn biến trận đánh kết hợp với hệ thống âm thanh, ánh sáng, hiệu ứng khói và phim video chiếu màn ảnh lớn đã tái hiện một cách đầy ấn tượng những khoảnh khắc lịch sử huy hoàng của Hà Nội trong suốt 12 ngày đêm.\n\nKhu trưng bày ngoài trời của bảo tàng có diện tích khoảng 4.000m2 là nơi trưng bày các vũ khí, khí tài, mà quân và dân ta đã sử dụng, cùng một số mảnh xác máy bay B52 - bằng chứng của sự thất bại thảm hại của đế quốc Mỹ trong cuộc đánh phá miền Bắc Việt Nam và Thủ đô Hà Nội.\n\nDu khách sẽ không khỏi ngạc nhiên khi được chiêm ngưỡng tận mắt trên mặt sân khuôn viên trước bảo tàng là một xác “Pháo đài bay B-52” với thân dài 59,05m, sải cánh dài đến 56,39m. Từ đó, càng thấm thía và cảm phục trước sức chịu đựng và tinh thần đoàn kết của dân ta dưới mưa bom, bão đạn của chiến tranh.\n\nNgoài ra, bảo tàng còn thu thập hồ sơ các di tích chiến thắng tiêu biểu ở Hà Nội như: điểm máy bay B52 rơi đầu tiên ở xã Phù Lỗ, đài tưởng niệm Khâm Thiên, các trận địa tên lửa bảo vệ trong 12 ngày đêm năm 1972,... Những hình ảnh và hiện vật tại bảo tàng Chiến thắng B52 đều gắn liền với những câu chuyện hào hùng trong 12 ngày đêm lịch sử và tái hiện đầy sinh động về một thế trận phòng không nhân dân rộng khắp của quân dân ta."
  },
  {
    id: "hang-dau-water-tower",
    name: "Tháp nước Hàng Đậu",
    lat: 21.04525,
    lng: 105.84672,
    category: "heritage",
    description: "Di tích hạ tầng đô thị thời Pháp thuộc, dấu ấn gần 130 năm giữa lòng Hà Nội",
    address: "Khu vực Hàng Đậu - Quán Thánh, Quận Ba Đình, Hà Nội",
    fee: "Miễn phí (tham quan bên ngoài)",
    hours: "Theo thời gian mở cửa tham quan/triển lãm",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8cLM2Xo_biX2F8s_1oL63HTqQAl1fF9ZrmA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8cLM2Xo_biX2F8s_1oL63HTqQAl1fF9ZrmA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAnHRAYdbp0a6WTx85l8WwL1SUjpTUCE7CRg&s",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Hanoi_-_Le_Ch%C3%A2teau_d%27Eau_%28Rue_des_Graines%29.jpg/250px-Hanoi_-_Le_Ch%C3%A2teau_d%27Eau_%28Rue_des_Graines%29.jpg"
    ],
    details: "Bốt Hàng Đậu không chỉ là một công trình kiến trúc đơn thuần, mà còn là một phần ký ức của Hà Nội, gắn liền với những thăng trầm của lịch sử. Có tuổi đời gần 130 năm, Tháp nước Hàng Đậu (hay còn gọi là két nước Hàng Đậu, bốt Hàng Đậu, nhà tròn Quán Thánh) là một trong những di tích lịch sử ở Hà Nội ghi dấu ấn rõ nét về sự phát triển hạ tầng đô thị thời Pháp thuộc. Đây là một trong hai tháp nước chính của Hà Nội thời Pháp thuộc, có vai trò cung cấp nước sạch cho người dân.\n\nBốt Hàng Đậu mang đậm phong cách kiến trúc Pháp, với hình dáng tháp canh hình trụ, mái vòm cong và những ô cửa sổ nhỏ. Công trình được xây dựng bằng gạch đỏ, tạo nên vẻ đẹp cổ kính, vững chãi. Trải qua hơn một thế kỷ, bốt Hàng Đậu vẫn đứng vững giữa lòng Hà Nội. Hiện nay, di tích này đã được xếp hạng và đang được bảo tồn, gìn giữ như một phần di sản văn hóa của thủ đô.\n\nNgày nay, Tháp nước Hàng Đậu không chỉ là chứng tích lịch sử mà còn được cải tạo thành điểm tham quan kết hợp nghệ thuật đương đại. Khi đến đây, du khách có thể di chuyển theo lối vòng tròn trong tháp và khám phá không gian trưng bày độc đáo qua mỗi ô vòm cửa."
  },
  {
    id: "vietnam-ethnology-museum",
    name: "Bảo tàng Dân tộc học Việt Nam",
    lat: 21.0403467,
    lng: 105.7986835,
    category: "museum",
    description: "Bảo tàng văn hóa 54 dân tộc Việt Nam với hệ trưng bày trong nhà và ngoài trời",
    address: "Số 1 đường Nguyễn Văn Huyên, phường Nghĩa Đô, TP. Hà Nội",
    fee: "40,000 đồng/người/lượt",
    hours: "8h30 - 17h30 (đóng cửa thứ Hai)",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLz6h9-hxMaRVW_SuInB9kC3EbdOskEKOP-g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLz6h9-hxMaRVW_SuInB9kC3EbdOskEKOP-g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-NrEpCeEasKOPm1mxUzM-o8i2hUcv9MRGA&s",
      "https://cdn3.ivivu.com/2023/10/bao-tang-dan-toc-hoc-viet-nam-ivivu-18.jpg"
    ],
    details: "Bảo tàng Dân tộc học là một trong những bảo tàng ở Hà Nội nhất định nên ghé thăm một lần. Nơi đây có ý nghĩa văn hóa và lịch sử to lớn, rất phù hợp với những du khách đam mê tìm hiểu, khám phá Việt Nam.\n\nBảo tàng rộng 4,5ha, gồm nhiều công trình kiến trúc mới lạ và được ví như một bức tranh thu nhỏ về đồng bào 54 dân tộc tại Việt Nam. Cực nhiều hiện vật được trưng bày tại đây như trang sức, y phục, vũ khí, tôn giáo, nhạc cụ, tín ngưỡng…\n\nBảo tàng lưu giữ và trưng bày nhiều hiện vật văn hoá của 54 dân tộc Việt Nam với khoảng 15.000 hiện vật cùng nhiều tư liệu như phim, ảnh màu, phim dương bản, băng ghi âm, video và CD-Rom. Các hiện vật được phân loại theo nhiều tiêu chí như dân tộc, công dụng, trang phục, trang sức, nông cụ, vũ khí, đồ gia dụng, nhạc cụ, tôn giáo – tín ngưỡng và các hoạt động xã hội.\n\nKhu trưng bày thường xuyên trong tòa Trống Đồng giới thiệu đời sống và văn hoá của các dân tộc thông qua nhiều hiện vật quen thuộc như trang phục truyền thống, đồ đan lát, nhạc cụ bằng tre và vỏ bầu, cùng các hiện vật nghi lễ. Bên cạnh hiện vật còn có ảnh và phim tư liệu giúp phản ánh rõ nét văn hoá vật thể và phi vật thể của các dân tộc.\n\nĐể phục vụ khách tham quan, các thông tin trưng bày được trình bày bằng tiếng Việt, Anh và Pháp, đồng thời bảo tàng phát miễn phí các tờ gập giới thiệu bằng nhiều ngôn ngữ khác nhau. Ở khu ngoài trời có 10 công trình kiến trúc dân gian tiêu biểu của nhiều dân tộc, cùng một số hiện vật đặc trưng như ghe ngo của người Khơme và cối giã gạo bằng sức nước của người Dao. Ngoài ra, vào thứ Bảy và Chủ nhật còn có biểu diễn múa rối nước phục vụ du khách."
  },
  {
    id: "lang-vong",
    name: "Làng Vòng",
    lat: 21.03612,
    lng: 105.79473,
    category: "park",
    description: "Làng nghề cốm nổi tiếng lâu đời, nét văn hóa mùa thu đặc trưng của Hà Nội",
    address: "Thuộc phường Dịch Vọng, quận Cầu Giấy, cách trung tâm thành phố Hà Nội khoảng 8km về phía tây bắc.",
    images: [
      "https://ik.imagekit.io/tvlk/blog/2024/02/go-and-share-com-lang-vong-8.webp",
      "https://mms.img.susercontent.com/vn-11134513-7r98o-lsv6cehts3b87f@resize_ss1242x600!@crop_w1242_h600_cT",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/12/23/1630054/Anh-2.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/lang-vong-2-1752545436.jpg"
    ],
    details: "Dưới tiết trời mùa thu, món cốm xanh được bày bán khắp đường phố Hà Nội, tạo nên nét đẹp đặc trưng mà không phải nơi đâu cũng có. Nhưng ít ai biết rằng, món ăn nổi tiếng này lại đến từ làng Vòng – ngôi làng nổi tiếng với lịch sử làm cốm lâu đời của Hà Nội.\n\nBước đến cổng, bạn sẽ bắt gặp một ngôi làng khá hiện đại với những dãy nhà cao tầng mọc san sát nhau, nằm sau chiếc cổng lớn được sơn vàng đặc trưng. Đi sâu vào bên trong là hình ảnh những chiếc mẹt nhỏ bán cốm của người dân trải dài theo lối dẫn vào làng.\n\nCứ độ tháng 7 âm lịch và kéo dài suốt 3 tháng sau đó, làng Vòng lúc nào cũng bận rộn với tiếng chày đập cốm bởi chỉ trong khoảng thời gian này, hạt cốm mới đạt độ ngon và thơm hơn vụ chiêm (tháng 4 – tháng 5 âm lịch). Cốm sau khi được chế biến sẽ có mùi thơm rất đặc trưng, hương vị dẻo dai không lẫn vào đâu được, khiến bất kỳ ai thưởng thức cũng phải nhớ nhung hương vị cốm làng Vòng."
  },
  {
    id: "ba-hai-nha-house-relic",
    name: "Di tích Nhà bà Hai Nhã",
    lat: 21.034687, 
    lng: 105.804438,
    category: "heritage",
    description: "Nơi họp hội nghị mở rộng Thành ủy Hà Nội tối 17/8/1945, góp phần mở màn Cách mạng Tháng Tám",
    address: "Phường Quan Hoa, quận Cầu Giấy, Thành phố Hà Nội",
    images: [
      "https://ik.imagekit.io/tvlk/blog/2024/02/go-and-share-com-lang-vong-8.webp",
      "https://mms.img.susercontent.com/vn-11134513-7r98o-lsv6cehts3b87f@resize_ss1242x600!@crop_w1242_h600_cT",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/12/23/1630054/Anh-2.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/lang-vong-2-1752545436.jpg"
    ],
    details: "Trong lòng phường Nghĩa Đô sầm uất, có một căn nhà vẫn được gìn giữ gần như nguyên vẹn suốt trăm năm qua. Đó là ngôi nhà của bà Hai Nhã, nơi họp bàn ra quyết định cho một sự kiện mang tính bước ngoặt trong lịch sử dân tộc.\n\nSách Lịch sử Đảng bộ Thành phố Hà Nội (1930 - 2000) của Nhà xuất bản Hà Nội (2004) ghi lại: Tối 17/8/1945, tại nhà bà Hai Nhã thôn Dịch Vọng Tiền, xã Dịch Vọng, huyện Từ Liêm (nay là phường Quan Hoa, quận Cầu Giấy), Thành uỷ và Uỷ ban khởi nghĩa đã họp hội nghị mở rộng.\n\nHội nghị mở rộng của Thành ủy và Ủy ban quân sự cách mạng Hà Nội tối 17/8/1945 tại nhà bà Hai Nhã đã đưa ra những quyết định vô cùng quan trọng, trực tiếp dẫn tới thắng lợi cuộc khởi nghĩa ở Hà Nội, mở màn cho Cách mạng Tháng Tám thành công, không tốn một viên đạn, không đổ một giọt máu. Nhờ đó, đây là một địa điểm hoạt động bí mật an toàn của Thành ủy Hà Nội cho đến ngày Thủ đô được giải phóng. Sau năm 1954, bà Hai Nhã được Nhà nước tặng Huy chương kháng chiến hạng Nhất.\n\nNgôi nhà được xây dựng vào khoảng những năm đầu thế kỷ XX theo kiểu tường hồi bít đốc. Bộ khung nhà được làm bằng gỗ, phân cách thành 5 gian, có 6 bộ vì kèo trong đó 4 bộ vì kết cấu theo kiểu giá chiêng, hai vì gian hồi theo kiểu vì \"ván mê\". Lòng nhà, ba gian giữa để thông nhau còn hai gian hồi xây tường ngăn tạo thành hai buồng. Gian buồng bên trái là nơi tổ chức cuộc họp, chính giữa của gian buồng này vẫn còn dấu vết của căn hầm bí mật trước kia.\n\nCăn hầm này được ông bà và 7 người con chung tay với cán bộ hoạt động bí mật kiên trì đào trong nhiều ngày tránh sự dò la của mật thám giăng khắp nơi. Căn hầm được đào thông ra khu vườn rộng phía trước và cửa phía bể nước ở sát hồi bên trái của ngôi nhà, dẫn ra bờ ao. Cuối sân, sát đường làng có một cửa nhỏ (cửa hậu) mà trước đây thường dùng làm lối thoát của các cán bộ khi bị lộ.\n\nVượt qua bao khó khăn, không đổi lấy sự tiện nghi hiện đại, các con cháu cụ Hai Nhã kiên trì gìn giữ ngôi nhà nguyên trạng giữa phố thị. Sau nhiều năm bền bỉ chung sức, đồng lòng tôn tạo di tích, chống xuống cấp, ngôi nhà ngày càng trở nên khang trang hơn trên khuôn viên 700m2, là địa chỉ đỏ cho nhiều thế hệ trẻ lui tới tìm hiểu truyền thống cách mạng của Thủ đô."
  },
  {
    id: "ba-hai-ve-house-relic",
    name: "Di tích nhà Bà Hai Vẽ",
    lat: 21.0786,
    lng: 105.8175,
    category: "heritage",
    description: "Cơ sở hoạt động bí mật quan trọng của Trung ương Đảng giai đoạn 1941 - 1945",
    address: "141 An Dương Vương, Phú Xá, Phú Thượng, Hà Nội",
    images: [
      "https://nhn.1cdn.vn/2023/09/25/di-tich-nha-ba-hai-nha.jpg",
      "https://nhn.1cdn.vn/thumbs/540x360/2023/09/20/chua-yen-my-gia-lam.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDv1IWN8ldYw8XD16MvdYA-MAdlL9PkxwdeQ&s",
      "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/6/25/anh2-1750862796164611200394.jpg"
    ],
    details: "Nhà bà Hai Vẽ ở Phú Gia là một cơ sở cách mạng quan trọng của Trung ương Đảng Cộng sản Đông Dương trong giai đoạn 1941–1945. Tại đây, các đồng chí Trường Chinh, Hoàng Văn Thụ và nhiều cán bộ cách mạng đã từng ở và làm việc, đồng thời tổ chức nhiều cuộc họp bí mật và soạn thảo các tài liệu quan trọng của Đảng, trong đó có Đề cương Văn hóa Việt Nam năm 1943 do đồng chí Trường Chinh soạn thảo.\n\nNgôi nhà nằm gần đê sông Hồng, nơi bà Hai Vẽ sinh sống và làm nghề trồng dâu nuôi tằm. Do đặc thù nghề nghiệp khiến ít người lui tới, địa điểm này được lựa chọn làm nơi hoạt động cách mạng bí mật, đảm bảo an toàn cho các lãnh đạo Đảng. Ngôi nhà gồm 5 gian lợp lá, trong đó ba gian ngoài dùng để tiếp khách và nghỉ ngơi, hai gian trong dùng nuôi tằm và cũng là nơi làm việc, cất giấu tài liệu quan trọng.\n\nHiện nay, di tích vẫn còn lưu giữ một số hiện vật gắn với thời kỳ hoạt động cách mạng như giường tre, ghế đẩu, hương án dùng để giấu tài liệu và các nong tằm. Nhà bà Hai Vẽ trở thành một di tích lịch sử có ý nghĩa, góp phần ghi dấu một giai đoạn hoạt động bí mật quan trọng của Đảng và là địa điểm tham quan, giáo dục truyền thống cho thế hệ sau."
  },

  {
    id: "chua-ha",
    name: "Chùa Hà",
    lat: 21.03448,
    lng: 105.79353,
    category: "temple",
    description: "Ngôi chùa nổi tiếng linh thiêng trong cầu duyên, điểm đến tâm linh quen thuộc của Hà Nội",
    address: "86 Phố P. Chùa Hà, Dịch Vọng, Cầu Giấy, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 18h",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbmjzIppZZT5eE2Hkpc7Mt6LeFFgmxpZl7AA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrPG09_PZpfjd5C4At-DxqxXyR81jRF1zYrA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrMIPOhzg6-x1PD3-x_z8jIaIIBOorXrxXpw&s",
      "https://static.vinwonders.com/production/chua-ha-banner.jpg"
    ],
    details: "Chùa Hà là một trong những ngôi chùa nổi tiếng với những lời cầu duyên linh nghiệm, chùa Hà Hà Nội thu hút đông đảo phật tử, người dân và du khách ghé thăm hàng năm.\n\nĐược xây dựng từ thời phong kiến, chùa Hà gắn liền với hai truyền thuyết dân gian xưa.\n\nTruyền thuyết đầu tiên kể rằng, dưới thời vua Lý Thánh Tông, nhà vua đã ghé qua một ngôi chùa để cầu tự, mong muốn có người nối dõi. Ước nguyện thành hiện thực khi hoàng hậu sinh hạ Thái tử Càn Đức. Để tỏ lòng biết ơn, vua đã trùng tu ngôi chùa và đặt tên là Thánh Đức tự, chính là chùa Hà ở Hà Nội ngày nay.\n\nTruyền thuyết thứ hai gắn với thời vua Lê Thánh Tông. Chùa được xây dựng để tưởng nhớ công lao của các đại thần như Nguyễn Trãi, Nguyễn Xí, Đinh Liệt, những người đã phế bỏ Lê Nghi Dân để đưa ngài lên ngôi vua vào năm 1460.\n\nTrải qua nhiều biến cố lịch sử, ngôi chùa từng bị phá hủy cũng như được tu bổ nhiều lần, từ một ngôi chùa khiêm nhường lợp lá gồi, chùa Hà đã được xây dựng lại khang trang và trở thành biểu tượng tâm linh quan trọng của vùng đất thủ đô Hà Nội.\n\nNhắc đến chùa Hà, không thể không nói đến câu truyền miệng “Khi đi lẻ bóng, khi về có đôi”. Lời truyền ấy xuất phát từ niềm tin mãnh liệt rằng chùa Hà là nơi linh thiêng nhất để cầu tình duyên. Những ai mang trái tim cô đơn tìm đến đây đều gửi gắm niềm hy vọng sẽ gặp được mối nhân duyên trọn vẹn cả đời."
  },
  {
    id: "chua-cot",
    name: "Chùa Cót",
    lat: 21.02319,
    lng: 105.79822,
    category: "temple",
    description: "Ngôi chùa gần 400 năm tuổi, di tích lịch sử văn hóa và điểm sinh hoạt tâm linh ở Cầu Giấy",
    address: "188 phố Yên Hòa, quận Cầu Giấy, Hà Nội",
    fee: "Miễn phí",
    hours: "7h - 18h",
    images: [
      "https://danviet.ex-cdn.com/files/f1/296231569849192448/2021/10/15/dvm06653-1634273078428994125630.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT83-NOpmAtqonC3XkHn2T4NL6o7MOPhVa74Q&s",
      "https://vov2.vov.vn/sites/default/files/styles/large/public/2021-04/66249136.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwC8aGedVIpM7pXhRaumV1rEnZ0UGTR5pNJQ&s"
    ],
    details: "Giữa thủ đô Hà Nội hiện đại, chùa Cót Cầu Giấy nằm bình yên, lưu giữ nét đẹp bình yên với nhiều dấu tích lịch sử. Chùa gần 400 năm tuổi và là điểm sinh hoạt tâm linh với người dân trong quận và được nhiều du khách ghé thăm khi du lịch tại Hà Nội.\n\nTên chính thức của chùa là Ngọc Quán Tự nhưng dân gian đã quen gọi là chùa Cót. Sở dĩ có cái tên này là do chùa gắn liền với lịch sử làng Cót – Tên chữ Nôm của thôn Hạ Yên Quyết, nổi tiếng với nghề làm giấy ngày xưa.\n\nChùa Cót thờ Phật, gồm các tượng như Tam thế, Niêm hoa, Thích Ca sơ sinh, Quan Âm, A nan, Hộ pháp, Đức, ông, Thánh hiền, Ca diếp, Tổ Đạt Ma,… và các vị trụ trì quá cố. Mẫu thờ trong điện bố trí khám thờ, tượng Mẫu cùng ngũ vị tôn ông, đức thánh Trần, quan hoàng,…\n\nDọc dãy hành lang phía Tây còn có các bàn thờ nhỏ hơn. Chùa còn có các di vật giá trị lịch sử như cửa võng, khánh đồng, đồ gốm, bộ tam sự,…\n\nChùa Cót Cầu Giấy được được công nhận là di tích lịch sử – văn hóa năm 1994 bởi sự khác biệt về lịch sử và vai trò văn hóa, tâm linh. Lịch sử phát triển của chùa Quán Tự trải qua gần 400 năm thăng trầm với biết bao thiên biến lịch sử. Mỗi viên gạch, mái ngói, vật dụng trong chùa đều lưu lại dấu vết thời gian, đưa du khách ghé thăm trở lại những ký ức lịch sử của ngôi làng cổ kính nơi đất Thăng Long xưa.\n\nChùa Cót vừa là nơi thờ tự, vừa là trung tâm sinh hoạt văn hóa – tâm linh với người dân xung quanh, vừa là nơi du khách ghé thăm vào các dịp lễ hội truyền thống. Đặc biệt, trong thời kỳ kháng chiến, chùa còn là nơi hoạt động bí mật của Đảng, góp phần vào cuộc đấu tranh bảo vệ tổ quốc."
  },
  {
    id: "vietnam-natural-museum",
    name: "Bảo tàng Thiên nhiên Việt Nam",
    lat: 21.04703,
    lng: 105.80064,
    category: "museum",
    description: "Bảo tàng cấp quốc gia về đa dạng sinh học, lưu giữ và trưng bày mẫu vật thiên nhiên Việt Nam",
    address: "Cổng số 2 Viện Hàn Lâm Khoa học và Công nghệ Việt Nam, 18 Hoàng Quốc Việt, Nghĩa Đô, Hà Nội",
    fee: "Miễn phí",
    hours: "Sáng: 8h30 - 11h30; Chiều: 13h30 - 16h30. Đóng cửa Thứ 2, Thứ 7, Chủ nhật hằng tuần và ngày lễ.",
    images: [
      "https://static-images.vnncdn.net/files/publish/2022/8/6/dsc-5829-931.jpg?width=0&s=rYLVZD-Hu-0Xbg-cZW5t_w",
      "https://static-images.vnncdn.net/files/publish/2022/8/6/dsc-5829-931.jpg?width=0&s=rYLVZD-Hu-0Xbg-cZW5t_w",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqvlV8whoebvIkABAFtqcbob6pj3lvNYKbCQ&s",
      "https://media.urbanistnetwork.com/saigoneer/article-images/2023/05/25/natural-museum/43b.jpg"
    ],
    details: "Bảo tàng Thiên nhiên Việt Nam (Vietnam National Museum of Nature) thuộc Viện Khoa học và Công nghệ Việt Nam, được thành lập năm 2004 theo Nghị định 27/NĐ-CP. Bảo tàng tập trung lưu giữ, trưng bày và giới thiệu toàn diện về đa dạng sinh học, các đặc trưng và giá trị thiên nhiên Việt Nam. Là bảo tàng cấp Quốc gia, bảo tàng Thiên nhiên Việt Nam có nhiệm vụ bảo tồn và giới thiệu về đa dạng sinh học của Việt Nam. Với hơn 1.400 mẫu vật được trưng bày, bảo tàng mang đến cho du khách cái nhìn sinh động về sự độc đáo và phong phú của hệ sinh thái Việt.\n\nTrong những năm qua, bảo tàng Thiên nhiên Việt Nam đã không ngừng phát triển và đạt được nhiều thành tựu đáng kể. Nơi đây đã sưu tầm, bảo quản và trưng bày một lượng lớn mẫu vật quý hiếm, tái hiện sinh động quá trình hình thành và phát triển của sự sống trên Trái đất, đặc biệt là tại Việt Nam.\n\nTham quan bảo tàng, du khách sẽ có cơ hội chiêm ngưỡng những hóa thạch cổ đại, tìm hiểu về quá trình hình thành và phát triển của sự sống trên Trái đất, đồng thời hiểu rõ hơn về sự phong phú và đa dạng của thiên nhiên nước ta."
  },
  {
    id: "van-mieu-quoc-tu-giam",
    name: "Văn Miếu - Quốc Tử Giám",
    lat: 21.0287,
    lng: 105.8355,
    category: "heritage",
    description: "Di tích quốc gia đặc biệt và biểu tượng truyền thống hiếu học của Việt Nam",
    address: "58 Quốc Tử Giám, phường Văn Miếu - Quốc Tử Giám, Hà Nội",
    fee: "70,000đ đối với người lớn | 35,000đ đối với học sinh, sinh viên Việt Nam, người khuyết tật nặng, người cao tuổi | Miễn phí đối với trẻ em dưới 16 tuổi",
    hours: "8h - 17h",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
      "https://www.vietourist.com.vn/public/frontend/uploads/kceditor/images/vdrthy.jpg",
      "https://hoidisanvanhoa.vn/wp-content/uploads/2025/02/van-mieu-quoc-tu-giam-9.webp"
    ],
    details: "Văn Miếu – Quốc Tử Giám là một khu di tích lịch sử mang ý nghĩa biểu trưng cho tiến trình phát triển văn hóa của Việt Nam, là một bằng chứng về sự đóng góp của Việt Nam vào nền văn minh Nho giáo trong khu vực và nền văn hóa mang ý nghĩa nhân văn của Tòan Thế giới.\n\nVăn Miếu và Quốc Tử Giám là quần thể di tích đa dạng và phong phú hàng đầu của thủ đô Hà Nội. Thời Nhà Lý Văn Miếu – Quốc Tử Giám, nằm ở phía Nam kinh thành Thăng Long là tổ hợp gồm hai di tích: Văn Miếu thờ Khổng Tử, các bậc hiền triết Nho giáo và Tư nghiệp Quốc Tử Giám Chu Văn An – người thầy tiêu biểu đạo cao, đức trọng của nền giáo dục Việt Nam; Quốc Tử Giám – Trường Đại học đầu tiên của Việt Nam.\n\nVăn Miếu – Quốc Tử Giám được xây dựng năm 1070 dưới thời Lý Thánh Tông để thờ Khổng Tử cùng các bậc hiền triết Nho giáo. Năm 1076, Lý Nhân Tông cho xây dựng Quốc Tử Giám phía sau Văn Miếu, ban đầu là nơi học tập dành cho con vua và quý tộc, sau đó được mở rộng để tuyển cả học sinh xuất sắc trong dân. Thời nhà Trần, Chu Văn An được bổ nhiệm làm Tư nghiệp Quốc Tử Giám và sau khi qua đời được thờ tại Văn Miếu.\n\nĐến thời Lê Thánh Tông (1484), triều đình cho dựng bia Tiến sĩ ghi danh những người đỗ đạt từ năm 1442, hiện còn lại 82 bia đá và đã được UNESCO công nhận là Di sản tư liệu thế giới năm 2010. Về sau, Quốc Tử Giám tiếp tục được sửa chữa và đổi tên thành nhà Thái Học. Đến đầu triều Nguyễn, vua Gia Long bãi bỏ Quốc Tử Giám ở Hà Nội, chuyển thành nơi thờ cha mẹ Khổng Tử và xây dựng Khuê Văn Các trước Văn Miếu. Năm 1947, công trình nhà Thái Học bị phá hủy do chiến tranh với Pháp.\n\nVăn Miếu – Quốc Tử Giám đã được Thủ tướng Chính phủ quyết định công nhận là di tích quốc gia đặc biệt\n\nNgày nay, Văn Miếu-Quốc Tử Giám là nơi tham quan của du khách trong và ngoài nước đồng thời cũng là nơi khen tặng cho học sinh xuất sắc và còn là nơi tổ chức hội thơ hàng năm vào ngày rằm tháng giêng. Đặc biệt, đây còn là nơi các sĩ tử ngày nay đến “cầu may” trước mỗi kỳ thi."
  },
  {
    id: "go-dong-da-park",
    name: "Gò Đống Đa (Công viên văn hóa Đống Đa)",
    lat: 21.0137,
    lng: 105.8266,
    category: "heritage",
    description: "Di tích lịch sử gắn với chiến thắng Kỷ Dậu 1789 của vua Quang Trung",
    address: "Số 4 Đặng Tiến Đông, phường Quang Trung, quận Đống Đa, thành phố Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 18h",
    images: [
      "https://file3.qdnd.vn/data/images/0/2025/03/03/upload_2130/a1.jpg?dpi=150&quality=100&w=870",
      "https://file3.qdnd.vn/data/images/0/2025/03/03/upload_2130/a2.jpg?dpi=150&quality=100&w=870",
      "https://cdn.xanhsm.com/2024/12/9a4666b7-go-dong-da-6.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/2/2/1457462/Lehoi_Godongda-7.jpg"
    ],
    details: "Gò Đống Đa là di tích lịch sử gắn liền với chiến thắng Kỷ Dậu năm 1789 của Quang Trung trước 29 vạn quân Thanh, một chiến thắng vang dội trong lịch sử chống ngoại xâm của dân tộc Việt Nam. Trải qua hàng trăm năm, Gò Đống Đa vẫn tồn tại như một chứng tích lịch sử hào hùng, nhắc nhớ về tinh thần chiến đấu kiên cường của nghĩa quân Tây Sơn. Ngày nay, nơi đây trở thành một trong những điểm tham quan tiêu biểu khi khám phá thủ đô Hà Nội, đồng thời gắn liền với nhiều hoạt động văn hóa và sự kiện truyền thống của người dân thủ đô.\n\nVới diện tích khoảng 6.000 m², khu di tích có đền thờ vua Quang Trung nhằm tôn vinh công lao to lớn của ông trong chiến thắng trận Gò Đống Đa vào mùa xuân năm Kỷ Dậu. Bên cạnh đó, nơi đây còn có đền thờ tưởng niệm các anh hùng, liệt sĩ đã có nhiều đóng góp trong sự nghiệp bảo vệ đất nước qua các thời kỳ lịch sử. Trong đó có những nhân vật tiêu biểu như Nguyễn Tri Phương – vị danh tướng triều Nguyễn từng chỉ huy quân đội chống Pháp tại các mặt trận Đà Nẵng, Gia Định và Hà Nội; Hoàng Diệu – người đã quyết tử bảo vệ thành Hà Nội khi quân Pháp tấn công năm 1882; Trương Quốc Dụng – danh thần và nhà văn có đóng góp cho việc chấn hưng lịch pháp Việt Nam; Đoàn Thọ – võ quan có nhiều công lao trong việc bảo vệ đất nước; và Nguyễn Cao – danh tướng đồng thời là nhà thơ Việt Nam thế kỷ XIX.\n\nKhông chỉ mang giá trị lịch sử, Gò Đống Đa còn là không gian văn hóa quan trọng của Hà Nội, nơi diễn ra nhiều hoạt động tưởng niệm và lễ hội truyền thống, tiêu biểu là lễ hội kỷ niệm chiến thắng Ngọc Hồi – Đống Đa vào dịp đầu xuân hằng năm. Nhờ những giá trị lịch sử và văn hóa đặc biệt, Gò Đống Đa ngày nay trở thành địa chỉ đỏ giáo dục truyền thống yêu nước và là điểm đến thu hút đông đảo du khách khi tìm hiểu về lịch sử Thăng Long – Hà Nội."
  },
  {
    id: "chua-lang",
    name: "Chùa Láng",
    lat: 21.0236,
    lng: 105.8086,
    category: "temple",
    description: "Ngôi chùa cổ gần 900 năm tuổi, còn gọi là Chiêu Thiền tự",
    address: "116 P. Chùa Láng, Láng, Hà Nội",
    fee: "Miễn phí",
    hours: "8h30 - 20h",
    images: [
      "https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2019/11/hinh2-chualang-e1574993036955.jpg",
      "https://statics.vinpearl.com/chua-lang-2_1682322995.jpg",
      "https://hnm.1cdn.vn/2022/08/07/nhipsonghanoi.hanoimoi.com.vn-uploads-images-phananh-2022-08-05-_chua_lang.jpg",
      "https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/depositphotos367165872xl-1715229204520.jpg"
    ],
    details: "Chùa Láng, còn gọi là Chiêu Thiền tự, là một địa điểm tâm linh nổi tiếng của Hà Nội và được xem là một trong những ngôi chùa cổ nhất của Thủ đô với lịch sử gần 900 năm. Chùa nằm cách trung tâm thành phố khoảng 5 km và được xây dựng vào thời Lý Anh Tông để thờ Từ Đạo Hạnh – vị thiền sư nổi tiếng trong lịch sử Phật giáo Việt Nam. Theo truyền thuyết dân gian, thiền sư Từ Đạo Hạnh sau này được cho là đầu thai thành con trai của Sùng Hiền Hầu và trở thành vua Lý Thần Tông. Vì vậy, vua Lý Anh Tông – con của Lý Thần Tông – đã cho xây dựng chùa Láng để thờ phụ vương và tiền thân của ông là thiền sư Từ Đạo Hạnh.\n\nTrải qua nhiều thế kỷ cùng những biến động của lịch sử, chùa đã được tu sửa nhiều lần, trong đó đáng chú ý là các lần trùng tu vào các năm 1656, 1901 và 1989. Theo các tài liệu xưa, chùa từng có khoảng 100 gian và được xây dựng theo kiểu kiến trúc truyền thống “nội công ngoại quốc”, với hai hành lang dài nối liền tiền đường và hậu đường tạo thành một tổng thể khép kín hình chữ nhật, ở giữa là các công trình thờ tự quan trọng. Kiến trúc của chùa được đánh giá là hài hòa, bề thế và mang nhiều giá trị nghệ thuật đặc sắc.\n\nNgày nay, chùa Láng vẫn giữ được vẻ cổ kính, uy nghi với quần thể kiến trúc hòa hợp với thiên nhiên, sân vườn và nhiều cây cổ thụ, tạo nên không gian thanh tịnh và yên bình giữa lòng thành phố. Trong quá khứ, nơi đây từng được mệnh danh là “Đệ Nhất Tùng Lâm”, nghĩa là khu rừng thông đẹp bậc nhất ở phía Tây kinh thành Thăng Long. Không chỉ có giá trị lịch sử và kiến trúc, chùa Láng còn là điểm đến văn hóa – tâm linh quan trọng, đồng thời nằm gần nhiều di tích nổi tiếng khác của Hà Nội như Gò Đống Đa và Văn Miếu – Quốc Tử Giám, thu hút đông đảo du khách và Phật tử đến tham quan, chiêm bái."
  },
  {
    id: "chua-boc",
    name: "Chùa Bộc",
    lat: 21.0068,
    lng: 105.8293,
    category: "temple",
    description: "Di tích lịch sử văn hóa quốc gia gắn với chiến công Tây Sơn năm Kỷ Dậu 1789",
    address: "Số 14 Phố Chùa Bộc, phường Kim Liên, thành phố Hà Nội",
    fee: "Miễn phí",
    hours: "6h - 19h",
    images: [
      "https://vietnamtourism.vn//imguploads/tourist/Diemden/HaNoi/ChuaBoc/Chuaboc01.jpg",
      "https://vietnamtourism.vn//imguploads/tourist/Diemden/HaNoi/ChuaBoc/Chuaboc01.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv5VvkiQmH67ZEpG1p4OMVr3PmUCwrgOUJPA&s",
      "https://nhn.1cdn.vn/2023/08/16/chua-boc.jpg"
    ],
    details: "Chùa Bộc Hà Nội hiện nay là điểm đến tâm linh quen thuộc không chỉ với cư dân Thủ Đô mà còn với cả du khách thập phương trong và ngoài nước. Chùa là nơi ghi dấu chiến công hiển hách của nghĩa quân Tây Sơn trong cuộc chiến chống quân Thanh vào Tết Kỷ Dậu năm 1789.\n\nChùa Bộc được xây dựng ngay trên vùng chiến trận của Nghĩa quân Tây Sơn trong cuộc chiến chống quân Thanh vào năm Kỷ Dậu. Chùa Bộc cùng với gò Đống Đa, Đống Thiêng, Đầu Lâu, Trung Liệt, Thanh Miếu, núi Cây Cờ, chùa Đồng Quang là những gò chôn xác quân Thanh nổi tiếng nhất ở miền Bắc hiện nay.\n\nBan đầu, chùa Bộc chỉ thờ Phật. Sau này, để tỏ lòng thành kính với những người đã có công cứu nước, chùa thờ thêm cả vua Quang Trung và các vị anh hùng. Ngoài ra, sau lưng chùa còn có một ngôi miếu nhỏ tên Thanh Miếu, được vua Quang Trung xây nên để thờ vong linh của những tướng sĩ nhà Thanh đã tử trận.\n\nHiện tại Chùa Bộc Hà Nội đã được các cơ quan nhà nước công nhận là Di tích Lịch sử - Văn hóa Quốc gia. Nơi đây vẫn còn lưu giữ những hiện vật có niên đại lịch sử từ thời Tây Sơn. Bên trong chùa còn có cơ sở chữa bệnh bằng thuốc Nam nổi tiếng lâu đời được nhiều người biết đến."
  },
  {
    id: "air-defense-air-force-museum",
    name: "Bảo tàng Phòng không - Không quân",
    lat: 20.9982,
    lng: 105.8397,
    category: "museum",
    description: "Bảo tàng quân sự lưu giữ lịch sử hình thành, chiến đấu của lực lượng Phòng không - Không quân Việt Nam",
    address: "Số 173C đường Trường Chinh, P. Phương Liệt, TP. Hà Nội",
    fee: "Trẻ em dưới 6 tuổi: 2.000 đồng/vé | Trẻ em từ 6 tuổi trở lên: 5.000 đồng/vé | Người lớn (người Việt Nam): 10.000 đồng/vé | Người lớn (khách nước ngoài): 30.000 đồng/vé",
    hours: "8h - 11h và 13h - 16h",
    images: [
      "https://ik.imagekit.io/tvlk/blog/2023/08/bao-tang-phong-khong-khong-quan-1.jpeg?tr=q-70,c-at_max,w-1000,h-600",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9eeb8edd38e08e6c542bbeae0975d97e769564b4.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/c6ed3b4feaa94ef88d3636b916673fd3f8ede53e.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/efc82f4fb6cf88d024545648b38bc291e1732e44.jpg"
    ],
    details: "Bảo tàng Phòng không – Không quân nằm giữa lòng Hà Nội, là nơi lưu giữ và trưng bày nhiều hiện vật lịch sử quý giá gắn liền với quá trình hình thành, chiến đấu và phát triển của lực lượng Phòng không – Không quân Việt Nam. Không chỉ giới thiệu các hiện vật quân sự, bảo tàng còn tái hiện sinh động những trận không chiến oanh liệt, thể hiện tinh thần chiến đấu dũng cảm và ý chí kiên cường của quân và dân Việt Nam trong sự nghiệp bảo vệ bầu trời Tổ quốc.\n\nBảo tàng trực thuộc Quân chủng Phòng không – Không quân, tiền thân là Phòng Truyền thống Bộ đội Phòng không được thành lập từ năm 1958. Đến năm 1999, bảo tàng được thành lập trên cơ sở sáp nhập Bảo tàng Phòng không và Bảo tàng Không quân. Công trình được xây dựng lại vào năm 2004 và chính thức mở cửa đón khách tham quan từ ngày 28/8/2007.\n\nHiện nay, bảo tàng đang lưu giữ hàng nghìn hiện vật và tư liệu quý như máy bay từng tham chiến, hệ thống radar, tên lửa, pháo phòng không, cùng nhiều bức thư, nhật ký và huân chương của các anh hùng liệt sĩ. Những hiện vật này giúp tái hiện rõ nét quá trình chiến đấu, trưởng thành và phát triển của lực lượng Phòng không – Không quân Việt Nam qua các thời kỳ lịch sử.\n\nKhông chỉ là địa điểm tham quan, bảo tàng còn là nơi giáo dục truyền thống yêu nước cho các thế hệ, đặc biệt là học sinh và sinh viên. Thông qua các hoạt động trưng bày và tìm hiểu lịch sử, nơi đây góp phần khơi dậy niềm tự hào dân tộc, đồng thời tôn vinh những chiến công và sự hy sinh của các chiến sĩ đã góp phần bảo vệ bầu trời Tổ quốc."
  },
  {
    id: "van-phuc-silk-village",
    name: "Làng lụa Vạn Phúc",
    lat: 20.9994956,
    lng: 105.8292506,
    category: "park",
    description: "Làng nghề dệt lụa tơ tằm truyền thống nổi tiếng hơn 1.000 năm của Việt Nam",
    address: "Phường Vạn Phúc, quận Hà Đông, cách trung tâm Hà Nội khoảng 10km.",
    images: [
      "https://image.vietgoing.com/destination/large/vietgoing_wpp2106119383.webp",
      "https://image.vietgoing.com/destination/large/vietgoing_wpp2106119383.webp",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/24647cb660a7c5f8f235f1cffc781a92d15532b3.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/14e13c95f63b05058dc56587155edc154cf7bcb3.jpg"
    ],
    details: "Làng lụa Vạn Phúc là một trong những làng nghề dệt lụa truyền thống nổi tiếng và lâu đời nhất của Việt Nam, với lịch sử hơn 1.000 năm. Trước đây, làng có tên là Vạn Bảo, nhưng do kỵ húy dưới thời Nhà Nguyễn nên được đổi tên thành Vạn Phúc. Đây được xem là cái nôi của nghề dệt lụa Việt Nam, hiện có gần 800 hộ gia đình vẫn duy trì và phát triển nghề dệt lụa truyền thống. Làng cũng được Trung tâm Sách Kỷ lục Việt Nam công nhận là “làng nghề dệt lụa tơ tằm lâu đời nhất vẫn còn duy trì hoạt động cho đến ngày nay”.\n\nTrải qua hàng nghìn năm phát triển, lụa Vạn Phúc vẫn giữ được nét đẹp truyền thống nhưng đồng thời không ngừng được cải tiến để trở nên đa dạng và hiện đại hơn. Sản phẩm lụa được dệt từ tơ tằm tự nhiên nên có độ mềm mại, bền đẹp và dẻo dai đặc trưng. Những hoa văn trên lụa như long phượng, vân thọ, tứ quý hay mây bay được thể hiện tinh tế qua bàn tay khéo léo của các nghệ nhân, tạo nên những sản phẩm có giá trị thẩm mỹ và chất lượng cao.\n\nNgày nay, làng lụa Vạn Phúc không chỉ là nơi sản xuất lụa nổi tiếng mà còn là điểm du lịch hấp dẫn của Hà Nội. Không gian làng nghề mang vẻ đẹp giao thoa giữa truyền thống và hiện đại, nổi bật với con đường ô rực rỡ sắc màu ngay cổng làng – nơi thu hút nhiều du khách đến tham quan, chụp ảnh và trải nghiệm văn hóa làng nghề. Dọc theo các con đường trong làng là nhiều cửa hàng trưng bày các sản phẩm lụa đặc trưng, giúp du khách vừa tham quan vừa tìm hiểu về một trong những nghề thủ công lâu đời và tinh tế nhất của Việt Nam."
  },
  {
    id: "an-dinh-communal-house",
    name: "Đình An Định",
    lat: 20.9468,
    lng: 105.7394,
    category: "temple",
    description: "Di tích kiến trúc nghệ thuật mang giá trị lịch sử và văn hóa cộng đồng",
    address: "Thôn Nghĩa Lộ, phường Yên Nghĩa, quận Hà Đông, Hà Nội",
    fee: "Miễn phí",
    images: [
      "https://baotonditich.cenit.vn/Portals/0/uploads/2019/09/IMG_7532-1.jpg",
      "https://baotonditich.cenit.vn/Portals/0/uploads/2019/09/IMG_7532-1.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/8ca1004cc36c763153f4d40d485294afb46361d2.jpg",
      "https://yootek.vn/wp-content/uploads/2025/01/dinh-an-dinh.jpg"
    ],
    details: "Di tích kiến trúc nghệ thuật đình An Định ở thôn An Định, xã Hành Dũng, huyện Nghĩa Hành, tỉnh Quảng Ngãi là công trình đã được công nhận là di tích kiến trúc nghệ thuật cấp quốc gia vào năm 2018.\n\nMang vẻ đẹp mộc mạc nhưng lại toát lên sự tinh tế, cổ kính, không gian đình làng xưa không chỉ là công trình kiến trúc biểu tượng của cả làng, mà còn ẩn chứa trong đó những câu chuyện lịch sử, những ước vọng của người dân gửi gắm qua kiến trúc và từng đường nét chạm khắc.\n\nĐình An Định là một ngôi đình lớn có giá trị cả về mặt lịch sử văn hóa lẫn kiến trúc nghệ thuật. Đình này được xây dựng vào khoảng cuối thế kỷ XVI và đầu thế kỷ XVII, tọa lạc trên khu đồi bằng phẳng rộng hơn 5.000 m2. Đình An Định là một tổng thể kiến trúc bao gồm các công trình như cổng, trụ đình, sân đình, đình ngoài, hậu đình, nghĩa từ, miếu thờ thổ thần và sơn thần...\n\nĐình An Định thờ Thành hoàng - vị thần bảo hộ của làng và các vị tiền hiền, hậu hiền có công khẩn hoang, mở đất lập làng. Trải qua bao thăng trầm của lịch sử, nhất là trong hai cuộc kháng chiến chống Pháp và Mỹ, Đình làng An Định nói riêng và thôn An Định nói chung là căn cứ địa vững chắc của cách mạng. Nơi đây còn là cơ sở của ngành quân y của Liên khu V.\n\nNgoài ra, việc trùng tu nơi đây cũng được địa phương tạo điều kiện để phát triển du lịch, giới thiệu cho du khách biết về lịch sử và quá trình hình thành của đì tạo tiền đề cho việc phát triển du lịch tại địa phương. Hơn thế nữa, trong những dịp lễ lớn, người dân các địa phương đến viếng hương, dâng lễ vật vào các dịp lễ như Thanh minh, Tết Nguyên đán,…"
  },
  {
    id: "ho-chi-minh-van-phuc-relic",
    name: "Di tích Nhà Chủ tịch Hồ Chí Minh (Vạn Phúc)",
    lat: 20.9803,
    lng: 105.7766,
    category: "heritage",
    description: "Nơi Chủ tịch Hồ Chí Minh viết Lời kêu gọi Toàn quốc kháng chiến tháng 12/1946",
    address: "Phố Lụa, phường Vạn Phúc, quận Hà Đông, TP. Hà Nội",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_fuIG0wJpov_tloQ_mXHX7NyOSFFJ2qmhNA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_fuIG0wJpov_tloQ_mXHX7NyOSFFJ2qmhNA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqC2w7EG5R0sq5hev4xRlZsnqAuukLviLT1A&s",
      "https://nhn.1cdn.vn/2023/09/26/761c018c-b702-42eb-be67-f7756ae65517.jpeg"
    ],
    details: "Di tích lưu niệm Chủ tịch Hồ Chí Minh viết Lời kêu gọi Toàn quốc kháng chiến là ngôi nhà của gia đình cụ Nguyễn Văn Dương tại làng Vạn Phúc. Từ ngày 3/12 đến 19/12/1946, Hồ Chí Minh đã ở và làm việc tại đây để cùng Trung ương Đảng chuẩn bị cho cuộc kháng chiến chống thực dân Pháp.\n\nTrong những ngày ở Vạn Phúc, trước tình hình căng thẳng khi thực dân Pháp liên tục gây sức ép và đe dọa chiến tranh, Chủ tịch Hồ Chí Minh cùng Trung ương Đảng đã họp bàn, chuẩn bị cho khả năng toàn quốc kháng chiến. Tại căn gác nhỏ của ngôi nhà, Người đã soạn thảo văn kiện lịch sử Lời kêu gọi Toàn quốc kháng chiến, kêu gọi toàn thể nhân dân Việt Nam đứng lên bảo vệ độc lập và tự do của đất nước. Nội dung lời kêu gọi khẳng định quyết tâm của dân tộc Việt Nam: dù phải hy sinh và chiến đấu lâu dài, nhân dân ta vẫn kiên quyết chống lại sự xâm lược để giành và giữ độc lập.\n\nTối ngày 19/12/1946, Đài Tiếng nói Việt Nam phát tín hiệu phát động toàn quốc kháng chiến, chính thức mở đầu cuộc kháng chiến chống Pháp kéo dài 9 năm của dân tộc Việt Nam.\n\nNgày nay, ngôi nhà lưu giữ nhiều hiện vật và tư liệu gắn với thời gian Bác Hồ ở và làm việc tại đây, giúp các thế hệ sau hiểu rõ hơn về một sự kiện quan trọng trong lịch sử dân tộc.\n\nNgôi nhà vẫn được giữ nguyên kết cấu kiến trúc và đã được Bộ Văn hoá và Thông tin công nhận là Di tích lưu niệm Chủ tịch Hồ Chí Minh cấp quốc gia năm 1975."
  },
  {
    id: "ho-chi-minh-trail-museum",
    name: "Bảo tàng Đường Hồ Chí Minh",
    lat: 20.9497,
    lng: 105.7467,
    category: "museum",
    description: "Bảo tàng chuyên đề duy nhất về tuyến đường Trường Sơn huyền thoại trong kháng chiến",
    address: "Km15 - Quốc lộ 6, phường Yên Nghĩa, quận Hà Đông, Hà Nội",
    fee: "Miễn phí",
    hours: "7h30 - 11h30 và 13h30 - 16h30 (đóng cửa vào chủ nhật)",
    images: [
      "https://binhdoan12.vn/wp-content/uploads/2022/06/bao_tang_duong_hcm__ha_dong_hn_1.jpg",
      "https://binhdoan12.vn/wp-content/uploads/2022/06/bao_tang_duong_hcm__ha_dong_hn_1.jpg",
      "https://dsvh.gov.vn/ckfinder/userfiles/images/Bao%20tang%20duong%20Ho%20Chi%20Minh%201.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNh382ScxV7GNzCnWQ0vMwwVEDAoajNhxgjg&s"
    ],
    details: "Bảo tàng Đường Hồ Chí Minh không chỉ là một công trình lưu giữ hiện vật, mà còn là một bảo tàng đặc thù, duy nhất ở Việt Nam lấy chính con đường huyền thoại làm chủ đề trưng bày. Được ví như “Trường Sơn thu nhỏ” giữa lòng thủ đô, bảo tàng này mang đến cho du khách một cái nhìn chân thực, sống động về một thời “xẻ dọc Trường Sơn đi cứu nước”. Bài viết này sẽ cung cấp cho bạn cái nhìn toàn diện nhất về lịch sử, kiến trúc, giá trị và những thông tin thực tế cần biết trước khi tham quan bảo tàng mang ý nghĩa đặc biệt này.\n\nBảo tàng Đường Hồ Chí Minh là một phần quan trọng của hệ thống Bảo tàng lực lượng vũ trang Việt Nam. Nơi đây trưng bày hơn 15.000 hiện vật gốc trên diện tích 2.700m2 trong nhà, với khuôn viên rộng trên 20.000m2. Bảo tàng phản ánh hành trình trưởng thành, chiến đấu anh dũng của Bộ đội Trường Sơn và tình đoàn kết giữa ba dân tộc Đông Dương, góp phần vào thắng lợi năm 1975. Đây là địa chỉ giáo dục truyền thống lịch sử hấp dẫn, mở cửa cho công chúng với lịch trình cụ thể và đội ngũ nhân viên tâm huyết.\n\nBảo tàng Đường Hồ Chí Minh chính thức được thành lập vào ngày 13 tháng 7 năm 1995. Sự ra đời của bảo tàng này bắt nguồn từ nhu cầu bảo tồn và tôn vinh di sản vô giá của Đường Hồ Chí Minh – tuyến đường chiến lược xuyên qua dãy Trường Sơn trong thời kỳ kháng chiến chống Mỹ.\n\nBảo tàng là minh chứng sống động cho sự cống hiến, hy sinh không mệt mỏi của hàng trăm nghìn cán bộ, chiến sĩ Bộ đội Trường Sơn. Họ đã dùng sức khỏe, máu xương và cả mạng sống để mở đường, vận chuyển vũ khí, lương thực cho tiền tuyến, góp phần quyết định vào thắng lợi chung. Câu chuyện tại bảo tàng là lời nhắc nhở về sức mạnh phi thường của ý chí, tinh thần đoàn kết và trí tuệ dân tộc.\n\nĐường Hồ Chí Minh đã được UNESCO và Nhà nước Việt Nam công nhận là Di sản Văn hóa thế giới và Di sản Quốc gia. Bảo tàng chính là trung tâm lưu giữ, nghiên cứu và truyền thông về di sản này, góp phần vào việc bảo tồn di sản cho muôn đời sau."
  },
  {
    id: "vietnamese-womens-museum",
    name: "Bảo tàng Phụ nữ Việt Nam",
    lat: 21.0228,
    lng: 105.8539,
    category: "museum",
    description: "Bảo tàng lưu giữ câu chuyện về vai trò và đóng góp của phụ nữ Việt Nam trong lịch sử và văn hóa",
    address: "36 P. Lý Thường Kiệt, Trần Hưng Đạo, Cửa Nam, Hà Nội",
    fee: "40.000 VNĐ/lượt",
    hours: "8h - 17h",
    images: [
      "https://static.vinwonders.com/production/bao-tang-phu-nu-viet-nam-1.jpg",
      "https://static.vinwonders.com/production/bao-tang-phu-nu-viet-nam-1.jpg/assets/MapsHanoi-Vy/88.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdAMObwh3r3W9LHV06d5MJdkC2pyBeVuQ78A&s",
      "https://cdn.thuvienphapluat.vn/uploads/tintuc/2024/01/17/bao-tang-phu-nu-viet-nam.jpg"
    ],
    details: "Bảo tàng Phụ nữ Việt Nam nằm trên phố Lý Thường Kiệt, ở trung tâm thủ đô Hà Nội, cách hồ Hoàn Kiếm và khu phố cổ khoảng 500m. Đây là nơi lưu giữ và giới thiệu những câu chuyện về cuộc sống, vai trò và đóng góp của phụ nữ Việt Nam trong lịch sử và văn hóa dân tộc. Thông qua các hiện vật, tài liệu và hình ảnh trưng bày sinh động, bảo tàng tái hiện những câu chuyện giản dị nhưng sâu sắc về tình yêu, sự hi sinh và những đóng góp thầm lặng của phụ nữ Việt Nam trong quá khứ, hiện tại và tương lai, qua đó giúp công chúng thêm hiểu, trân trọng và tự hào về họ.\n\nBảo tàng được thành lập năm 1987, thuộc Hội Liên hiệp Phụ nữ Việt Nam, với người đặt nền móng là bà Nguyễn Thị Định. Công trình được khởi công xây dựng năm 1991 và chính thức mở cửa đón khách vào năm 1995, sau đó được cải tạo và mở cửa trở lại vào năm 2010 với diện mạo mới. Hiện nay, bảo tàng lưu giữ hàng chục nghìn tài liệu và hiện vật liên quan đến phụ nữ Việt Nam, với hệ thống trưng bày thường xuyên gồm ba chủ đề chính: Phụ nữ trong gia đình, Phụ nữ trong lịch sử và Thời trang nữ, cùng các trưng bày chuyên đề như Tín ngưỡng thờ Mẫu.\n\nTrải qua quá trình phát triển và đổi mới, Bảo tàng Phụ nữ Việt Nam đã trở thành điểm tham quan văn hóa hấp dẫn đối với du khách trong và ngoài nước. Bảo tàng nhiều năm được bình chọn trên website TripAdvisor là điểm đến hấp dẫn tại Hà Nội và lọt vào Top 25 bảo tàng hấp dẫn nhất châu Á, đồng thời nhận các giải thưởng như “Phụ nữ Việt Nam năm 2015” và “Điểm tham quan du lịch hàng đầu Việt Nam” trong giai đoạn 2015–2016."
  },
  {
    id: "ho-chi-minh-memorial-house-ham-long",
    name: "Nhà tưởng niệm Chủ tịch Hồ Chí Minh",
    lat: 21.0218,
    lng: 105.8567,
    category: "heritage",
    description: "Di tích 5D Hàm Long - nơi thành lập Chi bộ Cộng sản đầu tiên của Việt Nam năm 1929",
    address: "Số 5D phố Hàm Long, phường Phan Chu Trinh, quận Hoàn Kiếm, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 18h",
    images: [
      "https://mia.vn/media/uploads/blog-du-lich/den-khu-tuong-niem-chu-tich-ho-chi-minh-bay-to-long-thanh-kinh-01-1663529168.jpeg",
      "https://mia.vn/media/uploads/blog-du-lich/den-khu-tuong-niem-chu-tich-ho-chi-minh-bay-to-long-thanh-kinh-01-1663529168.jpeg",
      "https://i2-vnexpress.vnecdn.net/2025/05/18/bacho-11-1747568974.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=fp4cPM_FUf1PofPj-djQfQ",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjK1X4eXESybjGyiHvOnTqJ1sNMhu0ha5k2g&s"
    ],
    details: "Di tích nhà số 5D Hàm Long nằm tại phường Phan Chu Trinh, quận Hoàn Kiếm, Hà Nội. Đây là nơi thành lập Chi bộ Cộng sản đầu tiên của Việt Nam vào tháng 3 năm 1929, đánh dấu bước phát triển quan trọng của phong trào cách mạng Việt Nam theo con đường cách mạng vô sản. Sự ra đời của chi bộ đã mở đường cho quá trình thành lập các tổ chức cộng sản và tiến tới sự ra đời của Đảng Cộng sản Việt Nam.\n\nChi bộ được thành lập trong một cuộc họp bí mật của các hội viên tiên tiến thuộc Hội Việt Nam Thanh niên Cách mạng đồng chí hội. Những người tham gia gồm các đồng chí Ngô Gia Tự, Nguyễn Đức Cảnh, Trần Văn Cung, Trịnh Đình Cửu, Đỗ Ngọc Du, Nguyễn Phong Sắc, Dương Hạc Đính và Nguyễn Tuân, trong đó Trần Văn Cung được cử làm Bí thư chi bộ. Tại cuộc họp, các đồng chí đã xác định nhiệm vụ truyền bá chủ nghĩa Mác – Lênin, phát triển các tổ chức công nhân và chuẩn bị tiến tới thành lập Đảng Cộng sản.\n\nNgôi nhà 5D Hàm Long là một căn nhà nhỏ trong dãy nhà một tầng cho thuê của một gia đình tư sản, có diện tích khoảng 24m². Cuối năm 1928, nơi đây được Kỳ bộ Bắc Kỳ của Hội Việt Nam Thanh niên Cách mạng đồng chí hội thuê làm trụ sở hoạt động bí mật, do Trần Văn Cung cùng vợ là Nguyễn Thị Liên trông coi. Tại đây, nhiều cuộc họp quan trọng đã diễn ra, góp phần thúc đẩy sự ra đời của Đông Dương Cộng sản Đảng vào ngày 17/6/1929.\n\nSau này, ngôi nhà được phục hồi và trở thành địa điểm lưu niệm lịch sử. Ngày 25/11/1959, nhà 5D Hàm Long được khôi phục để trưng bày các tài liệu và hiện vật liên quan đến hoạt động của Chi bộ Cộng sản đầu tiên. Đến năm 1964, nơi đây chính thức được công nhận là di tích cách mạng của Hà Nội, trở thành địa chỉ đỏ giáo dục truyền thống cách mạng cho các thế hệ hôm nay và mai sau."
  },
  {
    id: "viet-xo-friendship-cultural-palace",
    name: "Cung Văn hoá Hữu nghị Việt Xô",
    lat: 21.0215,
    lng: 105.8437,
    category: "park",
    description: "Trung tâm văn hóa lớn của thủ đô, công trình hữu nghị Việt - Xô khánh thành năm 1985",
    address: "91 Trần Hưng Đạo, Cửa Nam, Hà Nội",
    fee: "20.000.000 đến 40.000.000 VNĐ",
    hours: "9h - 17h",
    images: [
      "https://static.vinwonders.com/production/cung-van-hoa-huu-nghi-viet-xo-1.jpg",
      "https://xuanhoa.net.vn/Images/Cung_Viet_Xo_1408131.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Cung_v%C4%83n_h%C3%B3a_H%E1%BB%AFu_ngh%E1%BB%8B_Vi%E1%BB%87t-X%C3%B4.jpg",
      "https://cungvanhoalaodonghuunghivietxo.vn/wp-content/uploads/2020/10/MG_4350a-compressed-4-1230x800.jpg"
    ],
    details: "Cung Văn Hóa lao động hữu nghị Việt Xô – Hà Nội, là quà tặng của Hội đồng Trung ương các công đoàn Liên xô (cũ) tặng cho giai cấp nhân và tổ chức Công đoàn Việt Nam. Khởi công xây dựng ngày 7 tháng 11 năm 1978 trên nền đất cũ nhà Đấu Xảo Hà Nội và khánh thành đưa vào hoạt động ngày 1 tháng 9 năm 1985. Cung văn hóa là một trung tâm hoạt động văn hóa lớn của công nhân viên chức lao động và tổ chức Công đoàn Việt Nam.\n\nCông trình được xây dựng trên diện tích rộng 3,2ha. Tổ hợp công trình gồm tòa nhà chính cao 4 tầng, dài 96m, rộng 60m chiều cao từ mặt đường đến đỉnh cao nhất 33m. Một tòa nhà 3 tầng song song với tòa nhà chính, được nối liền bởi nhà mái bằng có sân thượng. Cung Văn Hóa có nhiều phòng hoạt động lớn nhỏ khác nhau phù hợp với các dạng hoạt động và quy mô hoạt động như: biểu diễn nghệ thuật, tổ chức hội nghị, hội thảo, triển lãm, có các phòng sinh hoạt Câu lạc bộ và các phòng học năng khiếu… Các hoạt động có thể diễn ra đồng thời mà không ảnh hưởng đến nhau.\n\nPhòng lớn nhất gọi là Hội trường lớn có 1111 chỗ ngồi, có sân khấu quay, hệ thống kỹ thuật hiện đại phục vụ các loại hình nghệ thuật biểu diễn trong nước và Quốc tế: ca nhạc, balê, kịch, hội nghị, hội thảo…\n\nTrong thời gian qua tại Cung văn hóa đã diễn ra nhiều hoạt động văn hóa xã hội, các cuộc sinh hoạt chính trị lớn của Đảng, Nhà nước và của bộ, ban, ngành TW, thành phố cũng như các tổ chức Công đoàn Việt Nam. Nhiều cuộc triển lãm trưng bày nghệ thuật Triển lãm công nghệ khoa học kỹ thuật, nhiều cuộc hội thảo của Nhà nước và Quốc tế thu hút sự tham gia của nhiều ngành, địa phương và nhiều nước ở các châu lục.\n\nTrong những năm gần đây thực hiện sự chỉ đạo của Tổng Liên đoàn Lao động Việt Nam, Thành ủy, Ủy ban Nhân dân Thành phố và Thường trực Liên đoàn Lao động Hà Nội về tăng cường công tác hoạt động hướng về cơ sở. Cung văn hóa đã phối hợp với các LĐLĐ quận, huyện, ngành trên địa bàn thành phố Hà Nội tổ chức được nhiều chương trình giao lưu văn nghệ “Hát cho công nhân nghe và nghe công nhân hát” nhằm nâng cao đời sống văn hóa, tinh thần cho công nhân lao động trực tiếp tại các khu công nghiệp và khu chế xuất… Tổ chức mở các lớp đào tạo hạt nhân văn hóa, văn nghệ cho cán bộ và hạt nhân văn hóa, văn nghệ trong tổ chức Công đoàn Thủ Đô hướng dẫn các hoạt động văn hóa văn nghệ, thể dục thể thao và hỗ trợ cho các cụm VHTT trên địa bàn Thành phố nhằm đẩy mạnh các hoạt động phong trào quần chúng tại cơ sở ngày càng phát triển sâu rộng hơn."
  },
  {
    id: "hai-ba-trung-temple-pagoda-communal-complex",
    name: "Di tích kiến trúc - nghệ thuật Đền, Chùa, Đình Hai Bà Trưng",
    lat: 21.0138,
    lng: 105.8622,
    category: "temple",
    description: "Quần thể di tích quốc gia đặc biệt gồm đền Hai Bà Trưng, đình Đồng Nhân và chùa Viên Minh",
    address: "Số 12 phố Hương Viên, phường Đồng Nhân, quận Hai Bà Trưng, Hà Nội",
    fee: "Miễn phí",
    hours: "7h - 18h",
    images: [
      "https://360ditich.haibatrung.hanoi.gov.vn/DataFiles/2024/03/Places/20240309-204009-vel42Chv.webp",
      "https://360ditich.haibatrung.hanoi.gov.vn/DataFiles/2024/03/Places/20240309-204009-vel42Chv.webp",
      "https://static.vinwonders.com/production/den-hai-ba-trung-1.jpg",
      "https://static.vinwonders.com/production/den-hai-ba-trung-4.jpg"
    ],
    details: "Đền Hai Bà Trưng (hay còn gọi là đền Hai Bà, đền Đồng Nhân) là nơi thờ Hai Bà Trưng và 6 vị nữ tướng thân tín. Đền được xây dựng từ triều Lý Anh Tông, năm Đại Định thứ 3 (1141), nổi bật với lối kiến trúc theo kiểu “nội công, ngoại quốc”. Trong đền bảo lưu nhiều di vật quý như: 2 pho tượng Trưng Trắc và Trưng Nhị; 28 đạo sắc phong (trong đó có 19 đạo sắc thời Lê Trung Hưng, Tây Sơn và 9 sắc thời Nguyễn); tượng thờ; bia đá cổ, tượng 2 ông voi, bộ kiệu thời Nguyễn cùng nhiều cửa võng, hoành phi, câu đối sơn son thếp vàng tạo nên sự lộng lẫy, trang trọng nơi điện thờ. Hàng năm, Lễ hội đền Hai Bà Trưng được tổ chức từ mùng 5 - 7/2 âm lịch. Ngày mùng 5 tháng 2 âm lịch diễn ra lễ cấp thủy, 5 năm một lần sẽ diễn ra lễ rước nước vào ngày này (tổ chức rước nước từ miếu Hai Bà Trưng - phường Bạch Đằng về đền Hai Bà Trưng - phường Đồng Nhân để thực hiện nghi lễ Mộc dục (lễ tắm tượng).\n\nNằm sát bên phải đền Hai Bà Trưng là đình Đồng Nhân – nơi thờ thần Cao Sơn Đại Vương, Quốc Vương Thiên Tử, thần Đô Hồ Đại Vương và các vị thủy thần có công phù trợ cho cư dân sống ở ven sông. Năm Canh Thìn niên hiệu Bảo Đại (1940), đình được trùng tu lại với bố cục mặt bằng kiến trúc chính kiểu chữ “đinh” gồm: Tiền tế, hậu cung và các hạng mục nhà tạo soạn. Đình hiện đang lưu giữ 17 đạo sắc phong (trong đó có 4 đạo sắc thời Lê Trung Hưng, 1 sắc thời Tây Sơn và 12 sắc thời Nguyễn); 2 tấm bia đá ghi việc tu bổ đình. Ngoài ra còn có các di vật bằng gỗ như: 2 pho tượng phỗng mang phong cách nghệ thuật thời Nguyễn; hạc thờ, khám, cửa võng, hoành phi, câu đối chạm khắc đề tài “tứ linh”, “tứ quý” tất cả đều được sơn son thếp vàng tạo nên sự trang nghiêm, lộng lẫy nơi điện thờ Thần.\n\nNằm bên trái đền là chùa Viên Minh (hay còn gọi là chùa Đồng Nhân, chùa Hai Bà), tên chữ Hán là “Viên Minh Tự”, tục truyền là tên gọi theo pháp hiệu của Hai Bà Trưng khi được triều đình nhà Lê tôn lên thành Phật.\n\nTheo bia “Viên Minh thiền tự kỷ niệm bi ký” có niên hiệu Bảo Đại thứ 7 (1932) ghi lại lịch sử xây dựng chùa và việc trùng tu, sửa chữa qua 6 đời các vị sư Tổ trụ trì ở chùa. Chùa được khởi dựng vào khoảng thế kỷ XIX với bố cục hình kiểu chữ “công” gồm: Tiền đường; Thiêu hương; Thượng điện; Nhà bia lưu niệm sự kiện lịch sử cách mạng; Cổng phụ; Gác chuông; Nhà Tổ; Nhà Mẫu và khu vườn tháp. Hiện tại, chùa còn lưu giữ được nhiều di vật quý bao gồm: Chuông đồng niên hiệu Gia Long 11 (1812); Hệ thống tượng Phật thế kỷ XIX, XX và hệ thống câu đối, hoành phi, cửa võng, y môn, cuốn thư... Đặc biệt, chùa Viên Minh còn là cơ sở hoạt động cách mạng, Sư tổ Thích Đàm Thu (thế danh Nguyễn Thị Khói) là người yêu nước đã có nhiều công lao nuôi giấu, bảo vệ giúp đỡ cách mạng từ năm 1946 - 1954”. Chùa Viên Minh đã được thành phố gắn biển di tích cách mạng kháng chiến năm 2005.\n\nVới những giá trị đặc biệt như vậy, ngày 31/12/2019, quần thể di tích Kiến trúc - Nghệ thuật Đền - Chùa - Đình Hai Bà Trưng được công nhận là di tích Quốc gia đặc biệt."
  },
  {
    id: "hoan-kiem-lake-turtle-tower",
    name: "Hồ Hoàn Kiếm - Tháp Rùa",
    lat: 21.02835,
    lng: 105.85206,
    category: "heritage",
    description: "Biểu tượng văn hóa - lịch sử của Thủ đô Hà Nội, gắn với truyền thuyết trả gươm",
    address: "Trung tâm quận Hoàn Kiếm, Hà Nội, Việt Nam",
    fee: "Miễn phí",
    images: [
      "https://i2.ex-cdn.com/crystalbay.com/files/content/2025/02/04/thap-rua-ho-guom-tho-ai-1-1531.jpg",
      "https://i2.ex-cdn.com/crystalbay.com/files/content/2025/02/04/thap-rua-ho-guom-tho-ai-1-1531.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/ve-tham-thap-rua-bieu-tuong-du-lich-tam-linh-giua-long-ha-noi-03-1640113393.jpg",
      "https://cloudcdnvod.tek4tv.vn/MAM/attach/upload/28092024123725/123728_thapruahoguomhuyenthoaivedisanvanhoavalichsucuathudo_12.jpg"
    ],
    details: "Hồ Gươm Hà Nội địa chỉ nằm ngay trung tâm quận Hoàn Kiếm, là trái tim văn hóa – lịch sử của Thủ đô. Xa xưa, hồ này có tên là hồ Lục Thủy, hồ Tả Vọng, sau đó được đổi tên theo truyền thuyết vua Lê Thái Tổ trả gươm, nên gọi là hồ Hoàn Kiếm/hồ Gươm. Diện tích của hồ là 115.511m2. Hồ Gươm Hà Nội là một hồ nước ngọt hình bầu dục, diện tích khoảng 12 ha, sâu trung bình 1,5 mét. Xung quanh Hồ được bó vỉa bằng đá, bao quanh là hệ thống vườn hoa, cây xanh. Hồ nằm ở trung tâm thành phố, bao quanh bởi khu phố cổ với những ngôi nhà ống truyền thống, các công trình kiến trúc Pháp cổ kính, và những công trình hiện đại. Đây là không gian sinh hoạt công cộng, là nơi tổ chức các sự kiện văn hóa, chính trị quan trọng, và là điểm đến yêu thích của cả du khách trong nước và quốc tế. Hồ không chỉ đẹp về cảnh quan mà còn mang giá trị lịch sử, văn hóa sâu sắc, là biểu tượng của tinh thần yêu nước, độc lập dân tộc.\n\nTrên gò đất nổi trong lòng hồ có một ngọn tháp, nơi rùa thường bò lên đẻ trứng nên được gọi là tháp Rùa (Quy Sơn tháp). Tháp xây bằng gạch, có mặt bằng hình chữ nhật, gồm 4 tầng, có 5 cửa dạng vòm. Tầng chóp có mái dạng phương đình 4 mái. Sự giao thoa giữa nghệ thuật kiến trúc Pháp và phong cách truyền thống đã tạo nên một Tháp Rùa với vẻ đẹp độc đáo và thu hút riêng biệt. Cộng với vị trí đẹp giữa Hồ Gươm, tòa tháp đã trở thành biểu tượng đặc biệt và thân quen của Thủ đô Hà Nội."
  },
  {
    id: "ngoc-son-temple-the-huc-bridge",
    name: "Đền Ngọc Sơn - Cầu Thê Húc",
    lat: 21.03098,
    lng: 105.85303,
    category: "heritage",
    description: "Quần thể tâm linh - kiến trúc tiêu biểu trên đảo Ngọc giữa hồ Hoàn Kiếm",
    address: "Phố Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội (trên đảo Ngọc, thuộc hồ Hoàn Kiếm)",
    fee: "Người lớn: 50.000 VNĐ | Học sinh/sinh viên: 15.000 VNĐ | Trẻ em: Miễn phí",
    hours: "7h - 19h30 (Thứ Hai - Thứ Năm) | 7h - 22h (Thứ Sáu & Cuối Tuần)",
    details: "Đền Ngọc Sơn nằm trên đảo Ngọc Sơn ở phía đông bắc Hồ Hoàn Kiếm, cổng đền ở phố Đinh Tiên Hoàng. Đền được xây dựng vào thế kỷ XIX để thờ Quan Vũ. Trước đó, khi Lý Thái Tổ dời đô ra Thăng Long, nơi đây từng có đền Ngọc Tượng; đến thời Trần đổi tên thành Ngọc Sơn và thờ các binh tướng hy sinh trong kháng chiến chống quân Nguyên – Mông. Thời Trịnh Giang, cung Khánh Thụy được xây dựng trên nền đền cũ, sau đó bị phá hủy và được thay bằng chùa Ngọc Sơn thờ Phật và Văn Xương Đế Quân.\n\nNăm 1865, nhà nho Nguyễn Văn Siêu đã đại tu lại toàn bộ khu đền và xây thêm Cầu Thê Húc, Tháp Bút, Đài Nghiên và đình Trấn Ba, tạo nên quần thể kiến trúc văn hóa đặc trưng của Hà Nội. Năm 2013, đền được công nhận là di tích quốc gia đặc biệt và trở thành điểm đến tâm linh nổi tiếng, nơi người dân và sĩ tử thường đến cầu may trước các kỳ thi.\n\nĐền có kiến trúc hình chữ Tam gồm bái đường, trung đường và hậu cung. Bái đường là nơi hành lễ, trung đường thờ Văn Xương Đế Quân, Quan Vũ và Lã Động Tân, còn hậu cung thờ Trần Hưng Đạo. Hai bên khu đền chính có hai gian chái, gian bên phải là nơi trưng bày hai tiêu bản rùa Hồ Gươm. Tiêu bản bên ngoài là của “cụ” rùa chết năm 1967, nặng 250kg, dài 2,1m. Tiêu bản bên trong của “cụ” rùa chết năm 2016, nặng 169kg, dài 2,08mt, ngang 1,08m. Hai tiêu bản đều được xử lý theo phương pháp nhựa hóa.\n\nĐể đến được với đền Ngọc Sơn thì phải đi qua con cầu Thê Húc. Cầu Thê Húc tọa lạc tại tại hồ Hoàn Kiếm và nối từ bờ hồ đến đền Ngọc Sơn. Cầu được Nguyễn Văn Siêu xây dựng vào năm 1865, tên gọi Thê Húc có nghĩa là “Ngưng tụ hào quang” hay “nơi lưu lại ánh sáng Mặt trời”. Cầu Thê Húc có màu đỏ với tất cả 15 nhịp và 32 chân cột gỗ tròn xếp thành 16 đôi. Phần mặt cầu được lát ván, còn chữ Thê Húc thì được thếp vàng. Đứng trên cầu, bạn có thể chiêm ngưỡng toàn cảnh hồ Hoàn Kiếm xa xa, ngắm nhìn mặt nước phẳng lặng, cảm nhận những cơn gió trong lành mát mẻ thổi qua chắc hẳn sẽ là điều tuyệt vời."
  },
  {
    id: "hoa-lo-prison",
    name: "Nhà tù Hỏa Lò",
    lat: 21.02549,
    lng: 105.84885,
    category: "heritage",
    description: "Di tích lịch sử đặc biệt phản ánh tinh thần bất khuất của các chiến sĩ cách mạng Việt Nam",
    address: "1 P. Hoả Lò, Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
    fee: "50.000 VNĐ / người",
    hours: "8h - 17h",
    details: "Nhà tù Hỏa Lò được xây dựng vào năm 1896, ban đầu có tên là Prison Centrale (Nhà tù trung ương), song để tránh sự tò mò và kích động của dân chúng nên đổi thành Maison Centrale (Ngôi nhà Trung ương) và hiện tên vẫn còn trên cánh cổng chính dẫn vào di tích.\n\nNhà tù này được Pháp xây dựng năm 1896 ở khu vực ngoại ô thành phố với mục đích làm ngục thất trung ương cho cả hai xứ Trung cũng như là Bắc Kỳ. Nơi đây giam giữ chủ yếu là các tù nhân chính trị và các nhà ái quốc chống chính quyền thực dân. Giữa lòng thủ đô ồn ào, tấp nập vẫn có một nhà tù Hỏa Lò luôn ở đó và lưu giữ những thăng trầm lịch sử theo thời gian.\n\nĐược mệnh danh là địa ngục trần gian, trong suốt thời gian hoạt động của mình, nhà tù Hỏa Lò đã trở thành nơi giam giữ của biết bao thế hệ chiến sĩ, nhà hoạt động cách mạng Việt Nam với kiến trúc trại giam được thiết kế với các hình thức tra tấn, ép cung vô cùng dã man, tàn nhẫn. Điển hình nhất là cỗ máy chém đã đưa nhà tù ghi danh vào top 10 nhà tù khét tiếng nhất thế giới.\n\nTổng diện tích của cả khu nhà tù trước kia rộng lên đến hơn 12.000m2. Tuy nhiên, ngày nay chỉ còn 2.434m2 là được giữ lại nhằm bảo tồn để trở thành khu di tích, phục vụ cho mục đích tham quan du lịch của những ai muốn đến và tận mắt chứng kiến khung cảnh của nhà tù thực dân trông như thế nào khi đến khám phá Hà Nội.\n\nCũng do được xây trên đất của làng Phụ Khánh, tổng Vĩnh Xương (cũ) là làng nghề chuyên sản xuất đồ gốm, ngày đêm rực lửa lò nung vì thế làng còn có tên là Hỏa Lò. Dưới thời Pháp thuộc, ngục Hỏa Lò được thiết kế xây dựng với cấu trúc bao gồm những bức tường đá cao 4m, dày 0,5m được gia cố thêm dây thép điện. Cả khu vực ngục tù được chia thành 4 khu A, B, C, D.\n\nNhà tù Hỏa Lò là một là một minh chứng rõ nét cho cả một thời kì lịch sử khổ cực mà gian lao, biểu tượng cho tinh thần bất khuất, kiên cường của những người con Việt Nam yêu nước. Khu di tích vẫn còn trường tồn với thời gian cho đến tận ngày nay tại Hà Nội thu hút đông đảo du khách đến tham quan."
  },
  {
    id: "hanoi-opera-house",
    name: "Nhà hát Lớn Hà Nội",
    lat: 21.0245,
    lng: 105.8574,
    category: "park",
    description: "Công trình kiến trúc Pháp cổ tiêu biểu hơn 100 năm tuổi của Thủ đô",
    address: "1 Tràng Tiền, Phan Chu Trinh, Cửa Nam, Hà Nội",
    fee: "Miễn phí",
    details: "Nhà hát Lớn Hà Nội là công trình lớn của Thủ đô, mang nhiều ý nghĩa về lịch sử và kiến trúc. Công trình có tuổi đời hơn 100 năm này gây ấn tượng với nghệ thuật - kiến trúc và nội thất độc đáo, cuốn hút. Nhà hát Lớn Hà Nội là công trình kiến trúc nguy nga, tráng lệ, được xếp hạng Di tích cấp Quốc gia. Nơi đây gắn liền với nhiều sự kiện quan trọng của Thủ đô. Nhà hát Lớn là một trong những nhà hát lớn bật nhất nước ta, nổi tiếng với nhiều chương trình biểu diễn nghệ thuật hàn lâm.\n\nNgay từ khi đặt chân đến Hà Nội năm 1883, chính quyền thực dân Pháp đã có ý định xây dựng 1 khu trung tâm văn hóa - nghệ thuật. Năm 1901, Nhà hát Lớn Hà Nội được khởi công xây dựng và khánh thành năm 1911.\n\nTuyệt tác nghệ thuật này được thiết kế theo mô hình nhà hát Opéra Garnier ở Paris. Vì thế, Nhà hát Lớn thành phố Hà Nội mang đậm dấu ấn kiến trúc châu Âu cổ điển với sự hoàn hảo đến từng chi tiết, đem lại một không gian nghệ thuật hàn lâm, sang trọng bậc nhất Đông Dương thời bấy giờ.\n\nSau năm 1945, Nhà hát Lớn Hà Nội trở thành địa điểm hội họp của Quốc hội, Chính phủ, là nơi diễn ra những cuộc duyệt binh của Quân đội... Nhiều đoàn kịch nói của Việt Nam cũng có thể thuê nhà hát để biểu diễn. Cùng với sự hình thành của tầng lớp thị dân Hà thành và trí thức mới, nhà hát đã trở thành nơi sinh hoạt nghệ thuật sôi nổi của giới văn nghệ sĩ Việt Nam thời bấy giờ.\n\nĐến cuối thế kỷ 20, Nhà hát Lớn Hà Nội rơi vào tình trạng xuống cấp trầm trọng. Khi đó, Chính phủ Việt Nam đã quyết định cho trùng tu công trình. Dự án bắt đầu năm 1995, hoàn công năm 1997. Đây là lần trùng tu nhà hát đầu tiên và duy nhất từ trước tới nay.\n\nNgày nay, Nhà hát Lớn Hà Nội là một trong những nhà hát có quy mô lớn nhất Việt Nam. Nơi đây thường xuyên diễn ra những chương trình biểu diễn nghệ thuật hàn lâm và cũng là địa điểm hút khách du lịch khi đặt chân đến Hà Nội."
  },
  {
    id: "hanoi-st-joseph-cathedral",
    name: "Nhà thờ Lớn Hà Nội",
    lat: 21.02945,
    lng: 105.84893,
    category: "heritage",
    description: "Công trình kiến trúc Gothic tiêu biểu của Hà Nội được xây dựng từ thời Pháp thuộc",
    address: "Số 40 Nhà Chung, quận Hoàn Kiếm, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 11h và 14h - 20h",
    details: "Nhà thờ Lớn được mệnh danh là nhà thờ có thiết kế kiến trúc đẹp nhất tại Hà Nội. Nhà thờ được xây dựng từ thời Pháp thuộc, là công trình tiêu biểu cho phong cách Gothic Châu Âu, mô phỏng theo kiến trúc nhà thờ Đức Bà Paris. Chiều rộng 21m, chiều dài 65m, có 2 tháp chuông cao gần 32m và được cố định bằng những trụ đá lớn.\n\nNhà thờ Lớn Hà Nội có kiến trúc Gothic với cửa vòm nhọn, mái vòm cao và cửa sổ tròn hình hoa. Bên trong, sàn lát gạch đất nung, tường phủ rêu tạo không gian cổ kính; nổi bật là cây thánh giá đá chạm khắc tinh xảo. Thánh đường gồm sảnh, khu hành lễ và Cung thánh; bên trong có mộ các Hồng y Trịnh Văn Căn, Trịnh Như Khuê, Phạm Đình Tụng và tượng Thánh Giuse bế Chúa Giêsu ở trung tâm.\n\nVị trí hiện tại của Nhà thờ Lớn trước đây là chùa Báo Thiên – một ngôi chùa có từ thời nhà Lý. Thế kỷ thứ 18, chùa Báo Thiên bị phá hủy và trở thành nơi họp chợ của người dân Đại Việt. Tiếp đó, Giáo hội Công giáo được chính quyền cho phép để xây dựng nhà thờ.\n\nNăm 1884, Nhà thờ Lớn được thiết kế và khởi công xây dựng bởi giám mục Puginier. Đến năm 1887 thì hoàn thiện và làm lễ khánh thành vào đúng dịp Giáng sinh. Đến nay, Nhà thờ Lớn đã gắn bó người người dân Thủ đô trong gần 2 thế kỷ, chứng kiến không biết bao nhiêu thăng trầm của mảnh đất này."
  },
  {
    id: "o-quan-chuong-gate",
    name: "Ô Quan Chưởng",
    lat: 21.0368,
    lng: 105.8525,
    category: "heritage",
    description: "Cửa ô duy nhất còn lại của kinh thành Thăng Long xưa",
    address: "4 P. Hàng Chiếu, Đồng Xuân, Hoàn Kiếm, Hà Nội",
    hours: "Mở cửa cả ngày",
    details: "Ô Quan Chưởng là cửa ô duy nhất còn lại của kinh thành Thăng Long xưa. Đây không chỉ là một công trình kiến trúc cổ mà còn là di tích lịch sử quan trọng, gắn liền với nhiều giai đoạn phát triển của Thủ đô Hà Nội.\n\nCửa ô được xây dựng năm 1749 dưới triều Lê Hiển Tông, sau đó được trùng tu năm 1785 và xây dựng lại, mở rộng quy mô vào năm 1804 dưới thời Gia Long. Ban đầu công trình có tên Đông Hà Môn, nhưng sau này người dân quen gọi là Ô Quan Chưởng để tưởng nhớ một vị Chưởng cơ cùng các binh lính đã anh dũng chiến đấu chống quân Pháp bảo vệ thành Hà Nội.\n\nSau khi chiếm Hà Nội, thực dân Pháp đã phá bỏ hầu hết các cửa ô của Thăng Long để mở rộng thành phố. Tuy nhiên, Ô Quan Chưởng vẫn được giữ lại nhờ sự đấu tranh và gìn giữ của người dân địa phương.\n\nCông trình mang kiến trúc kiểu vọng lâu hai tầng. Tầng dưới có ba cửa vòm cuốn, trong đó cửa chính lớn ở giữa và hai cửa phụ hai bên. Tầng trên là vọng lâu bốn mái – nơi lính canh gác ngày xưa, bên trong có ban thờ tưởng niệm vị Chưởng cơ và những binh lính đã hy sinh khi bảo vệ thành Hà Nội năm 1873.\n\nTrải qua hơn 200 năm cùng nhiều biến động lịch sử, kể cả những dấu tích chiến tranh trong năm 1946, Ô Quan Chưởng vẫn sừng sững giữa lòng Hà Nội, trở thành biểu tượng lịch sử và điểm tham quan nổi tiếng của Thủ đô."
  },
  {
    id: "vietnam-national-history-museum",
    name: "Bảo tàng Lịch sử Quốc gia",
    lat: 21.0242,
    lng: 105.8578,
    category: "museum",
    description: "Bảo tàng lưu giữ khoảng 200.000 tư liệu, hiện vật lịch sử văn hóa Việt Nam từ Tiền sử đến nay",
    address: "Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội (trưng bày Tiền sử đến 1945) | 216 Trần Quang Khải, Hoàn Kiếm, Hà Nội (trưng bày từ giữa thế kỷ 19 đến nay)",
    fee: "Người lớn: 40.000đ/lượt/người | Sinh viên: 20.000đ/người/vé | Học sinh: 10.000đ/người/vé | Miễn vé: Trẻ em dưới 6 tuổi, người khuyết tật đặc biệt nặng",
    hours: "8h00 - 12h00 và 13h30 - 17h (trừ thứ Hai)",
    details: "Bảo tàng Lịch sử Quốc gia được thành lập sau khi sáp nhập Bảo tàng Lịch sử Việt Nam (thành lập năm 1958) và Viện Bảo tàng Cách mạng Việt Nam (thành lập năm 1959). Tiền thân của Bảo tàng Lịch sử Quốc gia là Bảo tàng Louis Finot. Đây là bảo tàng được xây dựng vào năm 1932, mang phong cách kiến trúc đậm chất Đông Dương.\n\nBảo tàng Lịch sử quốc gia là công trình văn hóa tọa lạc ở khu vực trung tâm của Thủ đô Hà Nội, gần với nhiều di tích linh thiêng của Thủ đô như Tháp Rùa - Hồ Gươm; Cầu Thê Húc - Đền Ngọc Sơn - Bút tháp… Bảo tàng lưu giữ, trưng bày, giới thiệu lịch sử Việt Nam từ thời Tiền sử đến ngày nay thông qua hệ thống tài liệu, hiện vật vô cùng đồ sộ, quý giá, trong đó có nhiều hiện vật là Bảo vật quốc gia. Bảo tàng Lịch sử quốc gia hiện đang lưu giữ và bảo quản khoảng 200.000 hiện vật, tư liệu lịch sử văn hóa Việt Nam, trong đó giai đoạn lịch sử Việt Nam từ thời Tiền sử đến năm 1945 có gần 110.000 tài liệu, hiện vật là di vật, cổ vật và 30 Bảo vật quốc gia; trong đó có nhiều sưu tập quý hiếm vào bậc nhất so với các bảo tàng cùng loại hình ở trong nước và khu vực.\n\nBảo tàng Lịch sử quốc gia là thành viên của Hiệp hội Bảo tàng quốc tế (ICOM), thành viên sáng lập Hiệp hội các bảo tàng quốc gia châu Á (ANMA), thường xuyên trao đổi kinh nghiệm hoạt động chuyên môn, thực hiện các chương trình hợp tác, mở rộng giao lưu với gần 30 bảo tàng trong khu vực và quốc tế.\n\nBảo tàng Lịch sử quốc gia đã vinh dự được nhận nhiều phần thưởng cao quý của Đảng và Nhà nước trao tặng, trong đó có: 1 Huân chương Hồ Chí Minh, 3 Huân chương Độc lập, 5 Huân chương Lao động…\n\nĐến với Bảo tàng Lịch sử quốc gia, quý khách sẽ có nhiều trải nghiệm thú vị, hiểu biết thêm về lịch sử văn hóa lâu đời và truyền thống đấu tranh anh dũng, kiên cường trong quá trình dựng nước và giữ nước của dân tộc Việt Nam."
  },
  {
    id: "thang-long-water-puppet-theatre",
    name: "Nhà hát Múa rối nước Thăng Long",
    lat: 21.032,
    lng: 105.8528,
    category: "park",
    description: "Nhà hát múa rối nước biểu diễn quanh năm, giữ gìn nghệ thuật truyền thống đặc sắc của Việt Nam",
    address: "57B Đinh Tiên Hoàng, Hàng Bạc, Hoàn Kiếm, Hà Nội",
    fee: "100.000 - 200.000 VNĐ / vé",
    hours: "8h - 20h",
    details: "Nhà hát múa rối Thăng Long là đơn vị nghệ thuật biểu diễn truyền thống múa rối nước duy nhất ở Việt Nam được diễn ra liên tục 365 ngày trong năm. Đến đây, du khách không chỉ được chiêm ngưỡng nghệ thuật biểu diễn múa rối nước truyền thống đặc sắc mà bạn còn được hòa mình vào không gian sâu lắng của lịch sử văn hóa dân tộc.\n\nMúa rối nước là loại hình nghệ thuật truyền thống ra đời khoảng thế kỷ XI ở vùng đồng bằng Sông Hồng. Nghệ thuật này thường được biểu diễn trong các dịp lễ hội, hội làng hoặc ngày Tết. Các nghệ nhân điều khiển con rối biểu diễn trên mặt nước để tái hiện những câu chuyện đời sống dân gian. Mặc dù múa rối có ở nhiều nước, nhưng múa rối nước chỉ có tại Việt Nam, nên được xem là nét văn hóa phi vật thể độc đáo của dân tộc.\n\nNhà hát Múa rối Thăng Long được xây dựng năm 1969 và là nơi gìn giữ, biểu diễn nghệ thuật múa rối nước truyền thống của Việt Nam. Trải qua nhiều khó khăn trước sự phát triển của xã hội hiện đại, các nghệ nhân tại đây vẫn nỗ lực bảo tồn và phát huy loại hình nghệ thuật dân gian đặc sắc này.\n\nNăm 1990, nhà hát đầu tư khôi phục nghệ thuật múa rối nước và biểu diễn phục vụ du khách trong và ngoài nước. Ban đầu số buổi diễn còn ít, nhưng nhờ sự độc đáo của loại hình nghệ thuật này, lượng khán giả ngày càng tăng và hiện nay nhà hát biểu diễn liên tục 365 ngày mỗi năm.\n\nSau hơn nhiều năm phát triển, nhà hát đã trở thành thương hiệu tiêu biểu của nghệ thuật múa rối nước Việt Nam, giành nhiều giải thưởng quốc tế và giới thiệu nghệ thuật truyền thống này tới hơn 40 quốc gia trên thế giới."
  },
  {
    id: "hoan-kiem-weekend-pedestrian-zone",
    name: "Phố đi bộ Hồ Gươm",
    lat: 21.0291,
    lng: 105.8523,
    category: "park",
    description: "Không gian đi bộ cuối tuần với hoạt động cộng đồng và nghệ thuật đường phố sôi động",
    hours: "Thứ 6 - Chủ nhật hàng tuần",
    details: "Phố đi bộ Hồ Gươm là một trong những điểm hẹn quen thuộc của các bạn trẻ thủ đô vào mỗi dịp cuối tuần, đồng thời cũng là toạ độ tham quan mới lạ dành cho du khách. Đến với nơi đây, bạn sẽ có cơ hội trải nghiệm rất nhiều hoạt động vui chơi và sinh hoạt cộng đồng thú vị, được hoà mình vào bầu không khí tưng bừng, náo nhiệt của các bữa tiệc âm nhạc đường phố.\n\nPhố đi bộ Hồ Gươm Hà Nội chính thức đi vào hoạt động từ tháng 9/2016. Tuyến phố bao quanh Hồ Gươm, đi qua Đinh Lễ, Tràng Tiền, kết hợp cùng khu ẩm thực, chợ đêm ở các tuyến phố cổ lân cận như: Hàng Ngang, Hàng Đường, Hàng Đào, Mã Mây…\n\nĐến cuối năm 2020, phố đi bộ mở rộng về phía nam phố cổ, kết nối với khu vực phía bắc Hồ Gươm, mở ra các điểm đến thú vị khác như: Đinh Liệt, Gia Ngư, Cầu Gỗ… Sau hơn 8 năm hoạt động, phố đi bộ Hồ Gươm đã trở thành điểm hẹn quen thuộc của người dân thủ đô và khách du lịch. Không chỉ là toạ độ lý tưởng để thưởng ngoạn cảnh đẹp Hà Thành, nơi đây còn là điểm đến cho những ai muốn trải nghiệm các hoạt động văn hoá và nghệ thuật đường phố.\n\nCó thể nói phố đi bộ đã trở thành một phần không thể thiếu trong cuộc sống văn hóa của người dân Hà Nội và là điểm dừng chân không thể bỏ qua đối với du khách thập phương. Nếu nhiều người đã quá quen thuộc với hình ảnh Hà Nội chật hẹp, ồn ào và đông đúc, thì khi đặt chân đến đây, bạn sẽ có thêm những cảm nhận mới mẻ, khác biệt về Thủ đô trầm lắng, yên bình."
  },
  {
    id: "dong-xuan-market",
    name: "Chợ Đồng Xuân",
    lat: 21.0382,
    lng: 105.8508,
    category: "park",
    description: "Khu chợ lịch sử lâu đời và trung tâm giao thương sầm uất của Hà Nội",
    address: "Phường Đồng Xuân, quận Hoàn Kiếm, cách Hồ Hoàn Kiếm khoảng 800m",
    hours: "6h - 18h, cuối tuần mở đến 22h30",
    details: "Chợ Đồng Xuân là khu chợ có quy mô lớn đã có tuổi đời hàng trăm năm nay. Nơi này đã cùng thời gian chứng kiến biết bao đổi thay của Hà Nội và được biết đến với tên gọi khác là Chợ Lớn. Sử sách ghi lại, vào năm 1804, triều đình nhà Nguyễn đã cho xây dựng một khu chợ ở phía Nam sông Tô Lịch để tiện cho việc giao thương buôn bán của tàu thuyền. Đến năm 1889, sau khi sông Tô Lịch và hồ Thái Cực bị lấp, chính quyền Pháp đã quy hoạch và dồn hàng quán vào một khu đất trống ở phường Đồng Xuân (phường Hoàn Kiếm ngày nay). Năm 1890, người Pháp xây chợ với tổng diện tích 6.500 m2 theo kiến trúc Pháp với 5 nhà cầu, 5 phần tam giác trổ lỗ tổ ong và 5 vòm cửa.\n\nĐến năm 1990, chợ được sửa chữa lại chỉ còn 3 dãy giữa và xây 3 tầng. Năm 1995, chợ Đồng Xuân được xây sửa lại với đầy đủ hệ thống cứu hỏa, thông khí và thoát hiểm. Lúc đó, chợ đã có diện tích lên đến 14.000m2 với khoảng 2000 gian hàng. Nơi đây trở thành khu chợ hiện đại và sầm uất nhất Thủ đô Hà Nội.\n\nKhông chỉ là địa điểm mua bán trao đổi hàng hóa sầm uất, nhộn nhịp bậc nhất Hà thành, chợ Đồng Xuân còn là “thiên đường ẩm thực” của Thủ đô. Đến tham quan chợ Đồng Xuân, du khách sẽ có cơ hội thưởng thức vô vàn món ăn ngon, từ món mặn cho tới món ngọt đều mang những hương vị đặc trưng riêng."
  },
  {
    id: "quan-su-pagoda",
    name: "Chùa Quán Sứ",
    lat: 21.0263,
    lng: 105.848,
    category: "temple",
    description: "Ngôi chùa cổ linh thiêng, trụ sở trung tâm của Giáo hội Phật giáo Việt Nam",
    address: "Số 73 phố Quán Sứ, phường Cửa Nam, thành phố Hà Nội",
    fee: "Miễn phí",
    hours: "7h30 - 11h30 và 13h30 - 17h30",
    details: "Chùa Quán Sứ là một trong những ngôi chùa cổ kính và linh thiêng, thu hút du khách bởi không gian thanh tịnh và giá trị lịch sử sâu sắc. Nơi đây không chỉ là điểm đến tâm linh nổi tiếng mà còn là minh chứng cho văn hóa Phật giáo Việt Nam. Với lịch sử lâu đời, chùa Quán Sứ không chỉ là nơi để mọi người đến cầu bình an, may mắn mà còn là trụ sở trung tâm của Giáo hội Phật giáo Việt Nam.\n\nChùa được xây dựng để tiếp đãi sứ thần từ các nước Chiêm Thành, Vạn Tượng, Ai Lao sang Thăng Long triều cống. Vì các sứ thần đều sùng đạo Phật, vua đã cho xây một ngôi chùa ngay trong khuôn viên công quán để họ hành lễ. Từ đây, cái tên Quán Sứ ra đời - nghĩa là nhà nghỉ của sứ thần.\n\nChùa Quán Sứ là nơi thờ Bồ Tát, Phật và các vị quốc sư thời nhà Lý. Ngoài ra, gian Quan Âm của Chùa Quán Sứ có trưng bày bức tượng sáp của Hòa thượng Thích Thanh Tứ với tạo hình và kích cỡ như người thật. Ông là nguyên Phó chủ tịch Hội đồng trị sự Giáo hội Phật giáo Việt Nam.\n\nChùa Quán Sứ là một trong những ngôi chùa quan trọng của Phật giáo Việt Nam. Năm 1934, chùa được chọn làm trụ sở của Bắc Kỳ Phật giáo Hội, tiền thân của Giáo hội Phật giáo Việt Nam ngày nay. Năm 1942, chùa được trùng tu theo thiết kế của hai kiến trúc sư Nguyễn Xuân Tùng và Nguyễn Ngọc Ngoạn, dưới sự xét duyệt của Hòa thượng Tổ Vĩnh Nghiêm, tạo nên diện mạo như hiện nay. Từ đó, chùa trở thành nơi tổ chức nhiều sự kiện quan trọng của Phật giáo, đón tiếp các đoàn Phật giáo và lãnh đạo trong nước, quốc tế; đặc biệt năm 1963, Hồ Chí Minh cùng vua Lào đã đến lễ Phật tại chính điện. Ngày nay, chùa Quán Sứ là một trong những ngôi cổ tự linh thiêng và đẹp của Hà Nội, thu hút đông đảo Phật tử và du khách đến tham quan, chiêm bái."
  },
  {
    id: "bach-ma-temple",
    name: "Đền Bạch Mã",
    lat: 21.0356,
    lng: 105.8519,
    category: "temple",
    description: "Một trong Thăng Long Tứ Trấn, di tích linh thiêng gắn với thần Long Đỗ",
    address: "76 P. Hàng Buồm, Hàng Buồm, Hoàn Kiếm, Hà Nội",
    fee: "Miễn phí",
    hours: "9h - 17h30 (đóng cửa Thứ Hai)",
    details: "Đền Bạch Mã là biểu tượng văn hóa – lịch sử gắn với hơn 1.000 năm hình thành và phát triển của Thủ đô Hà Nội. Ngôi đền được xem là nơi linh thiêng, nơi người dân đến cầu mong may mắn, bình an cho gia đình và đất nước, đồng thời cũng là một chứng tích lịch sử quan trọng phản ánh bề dày truyền thống của dân tộc.\n\nĐền Bạch Mã được xây dựng từ thế kỷ IX để thờ thần Long Đỗ. Theo truyền thuyết, khi đi dẹp loạn, Đinh Bộ Lĩnh đã đến đền cầu nguyện và hứa sẽ phong sắc cho thần nếu chiến thắng. Sau khi thống nhất đất nước và trở thành Đinh Tiên Hoàng, nhà vua mơ thấy thần Bạch Mã nhắc nhở việc tôn vinh chưa đúng nghi thức. Vì vậy, vua đã sắc phong thần là Thành hoàng và cho xây thêm đền thờ để tôn vinh.\n\nKiến trúc của ngôi đền kết hợp nhiều phong cách từ thế kỷ 19, với cấu trúc dọc theo trục, tráng lệ. Bao gồm các phần như Nghi Môn, Phương Đình (sân trước), Đại Bái (đình bên ngoài), Thiên hương, cung cấm (nơi tôn thờ tượng thần Bạch Mã) và nhà hội đồng.\n\nHiện tại, trong đền vẫn còn giữ được nhiều di vật cổ có giá trị, bao gồm bia đá, sắc phong, kiệu thờ, hạc thờ, đôi phỗng và nhiều hơn nữa. Khi tham quan đền có thấy 15 tấm bia đá được khắc lại để ghi nhớ những lần tu sửa đền, các quy định của chúa Trịnh về miễn thuế, sưu dịch và quản lý đền... Ngoài ra, còn có những đồ thờ tự quý hiếm và sắc phong của các vị vua trong triều đại Lê, Tây Sơn và triều đại Nguyễn. Đền cũng lưu giữ 13 hoành phi và văn bia liên quan đến thần Long Đỗ và Bạch Mã."
  },
  {
    id: "hoang-van-thu-memorial-site",
    name: "Khu tưởng niệm đồng chí Hoàng Văn Thụ",
    lat: 20.9819,
    lng: 105.8527,
    category: "heritage",
    description: "Di tích tưởng niệm nhà cách mạng Hoàng Văn Thụ tại khu vực Trường bắn Tương Mai lịch sử",
    address: "17 P. Lương Khánh Thiện, Tân Mai, Tương Mai, Hà Nội",
    fee: "Miễn phí",
    details: "Hoàng Văn Thụ (1909–1944) là một nhà cách mạng tiêu biểu của Đảng Cộng sản Việt Nam, sinh tại Lạng Sơn trong một gia đình dân tộc Tày. Ngay từ khi còn trẻ, ông đã tham gia các phong trào yêu nước, gia nhập Việt Nam Thanh niên Cách mạng Đồng chí Hội năm 1928 và sau đó trở thành đảng viên của Đông Dương Cộng sản Đảng năm 1929. Ông có nhiều đóng góp trong việc xây dựng và phát triển tổ chức Đảng, đặc biệt ở khu vực Cao Bằng và Bắc Kỳ, đồng thời là một trong những người sáng lập báo Cờ Giải phóng.\n\nNăm 1943, trên đường đi công tác tại Hà Nội, ông bị thực dân Pháp bắt và giam tại Nhà tù Hỏa Lò. Dù bị tra tấn dã man và xét xử, ông vẫn giữ vững khí tiết của người chiến sĩ cách mạng. Ngày 24/5/1944, ông bị xử bắn tại Trường bắn Tương Mai ngày 24-5-1944, khi mới 35 tuổi.\n\nĐể ghi nhớ công lao của Hoàng Văn Thụ, năm 1994 quận Hai Bà Trưng đã xây dựng Nhà bia tưởng niệm tại đường Lương Khánh Thiện, phường Tương Mai. Đến năm 2008, Ủy ban nhân dân thành phố Hà Nội đã đầu tư tu bổ và nâng cấp nơi đây thành Khu tưởng niệm đồng chí Hoàng Văn Thụ với diện tích khoảng 2.430m², gồm vườn hoa, cây xanh, hệ thống chiếu sáng và các hạng mục cảnh quan. Điểm nổi bật của khu tưởng niệm là tượng đài Hoàng Văn Thụ được tạc bằng đá quý cao 8,55m (riêng tượng cao 6,03m), nặng hơn 80 tấn."
  },
  {
    id: "dinh-cong-goldsmith-village",
    name: "Làng nghề kim hoàn Định Công",
    lat: 20.9876,
    lng: 105.8194,
    category: "park",
    description: "Làng nghề kim hoàn nổi tiếng với kỹ thuật đậu bạc tinh xảo của Thăng Long xưa",
    address: "Làng Định Công, quận Hoàng Mai, Hà Nội",
    details: "Làng Định Công nằm bên bờ Sông Tô Lịch từ lâu nổi tiếng với nghề kim hoàn, đặc biệt là kỹ thuật đậu bạc tinh xảo, trở thành niềm tự hào của người dân Hà Nội. Theo truyền thuyết, vào thời Lý Nam Đế (thế kỷ VI), ba anh em họ Trần gồm Trần Điền, Trần Điện và Trần Hòa đã học được nghề làm vàng bạc, mở cửa hàng kim hoàn và truyền dạy nghề cho dân làng. Nhờ bàn tay khéo léo và sự cần cù, các sản phẩm vàng bạc của họ nổi tiếng khắp nơi, từ đó nghề kim hoàn ở Định Công được lưu truyền qua nhiều thế hệ.\n\nTrong dân gian từng có câu: “Lĩnh hoa Yên Thái, đồ gốm Bát Tràng, thợ vàng Định Công, thợ đồng Ngũ Xã”, cho thấy nghề đậu bạc Định Công là một trong bốn nghề tinh hoa của kinh thành Thăng Long xưa. Với lịch sử khoảng 1.500 năm, nghề đậu bạc nơi đây mang những nét độc đáo riêng so với các làng nghề khác như Châu Khê hay Đồng Xâm.\n\nThời kỳ trước năm 1945 và giai đoạn 1945–1954 được xem là thời hoàng kim của nghề kim hoàn Định Công, khi hầu như gia đình nào trong làng cũng có người làm nghề. Những món trang sức vàng bạc tinh xảo không chỉ là niềm tự hào của người dân làng nghề mà còn là sản phẩm thẩm mỹ đặc trưng của người Tràng An. Tuy nhiên sau năm 1954, do Nhà nước quản lý chặt việc mua bán vàng bạc, nghề đậu bạc gặp nhiều khó khăn và đến năm 1972, khi hợp tác xã giải thể, nghề gần như mai một.\n\nĐến những năm 1980, nghệ nhân Quách Văn Trường – người sinh ra trong gia đình có truyền thống làm nghề – đã quyết tâm khôi phục lại nghề đậu bạc. Năm 1983, khi một festival quốc tế tại Nga đặt hàng sản phẩm hoa bướm đậu bằng đồng để làm quà lưu niệm, ông cùng nhiều thợ giỏi trong làng bắt tay sản xuất và truyền dạy nghề. Nhờ sự nỗ lực đó, chỉ sau vài năm, nhiều gia đình ở Định Công đã quay trở lại với nghề kim hoàn truyền thống, góp phần hồi sinh một làng nghề lâu đời của Thăng Long – Hà Nội."
  },
  {
    id: "mai-dong-ancient-village",
    name: "Làng cổ Mai Động",
    lat: 20.9948,
    lng: 105.8674,
    category: "park",
    description: "Vùng đất cổ còn lưu giữ hệ thống đình, nghè, chùa và nhiều dấu tích lịch sử - tín ngưỡng lâu đời",
    address: "Ngõ 254 phố Tam Trinh, thuộc phường Mai Động, quận Hoàng Mai, Hà Nội",
    details: "Khu vực làng cổ Mai Động là một làng ven đô có lịch sử hình thành lâu đời, còn lưu giữ nhiều di tích văn hóa – tín ngưỡng quan trọng gắn với đời sống của cư dân địa phương như đình, nghè và chùa. Tiêu biểu là Đình Mai Động thờ Đức Thánh Tam Trinh – vị tướng của Hai Bà Trưng, người có công đánh giặc và truyền dạy chữ nghĩa, nghề làm đậu phụ cho dân làng nên được tôn làm Thành hoàng. Đình hiện còn lưu giữ nhiều bia đá cổ và 42 đạo sắc phong từ thế kỷ XVII đến thời Nhà Nguyễn, phản ánh lịch sử lâu đời của vùng đất này.\n\nBên cạnh đình là Nghè Mai Động, được xây dựng lại năm 1916 và gắn với truyền thuyết về giếng Ngọc liên quan đến Đức Thánh Tam Trinh. Ngoài ra còn có Chùa Mai Động (Thiện Khánh tự) – ngôi chùa lớn của làng, lưu giữ bia đá từ thế kỷ XVII và gắn với công lao của Quận chúa Trịnh Thị Ngọc Sanh.\n\nTrong khu vực còn có các di tích khác như Đình Mơ Táo – nơi thờ vọng Đức Thánh Tam Trinh, Đền Mơ Táo (Đền Ba Cây) gắn với nhiều truyền thuyết linh thiêng, và Chùa Mơ Táo (Phúc Khánh tự) với nhiều bia đá thời Nguyễn và chuông cổ thời Nhà Tây Sơn. Những di tích này góp phần phản ánh rõ nét đời sống văn hóa, tín ngưỡng và lịch sử lâu đời của vùng đất Mai Động.\n\nMai Động là vùng đất cổ có lịch sử lâu đời, nơi từng sinh sống của cư dân từ hơn 3.000 năm trước. Tại đây đã phát hiện nhiều công cụ và đồ trang sức bằng đá thuộc Văn hóa Phùng Nguyên, cho thấy khu vực này đã có cư dân sinh sống từ rất sớm.\n\nĐầu thế kỷ XV, Mai Động tiếp tục ghi dấu trong lịch sử khi trở thành nơi diễn ra các trận chiến của nghĩa quân Lê Lợi trong cuộc khởi nghĩa Lam Sơn chống quân Minh tại thành Đông Quan. Trải qua nhiều giai đoạn lịch sử, Mai Động từng thuộc các đơn vị hành chính của huyện Thanh Trì và ngày nay đã trở thành một phường của quận Hoàng Mai, Hà Nội.\n\nHiện nay, vùng đất này vẫn lưu giữ nhiều di tích, truyền thuyết dân gian và công trình lịch sử gắn với Đức Thánh Tam Trinh, các tướng lĩnh khởi nghĩa Lam Sơn và nhiều nhân vật lịch sử thời Lê – Trịnh, phản ánh truyền thống lịch sử và văn hóa lâu đời của địa phương."
  },
  {
    id: "cau-voi-relic",
    name: "Di tích Cầu Voi",
    lat: 20.9937,
    lng: 105.8685,
    category: "heritage",
    description: "Di tích gắn với trận truy kích quân Minh của nghĩa quân Lam Sơn tại khu vực Mai Động",
    address: "Nằm trên con đường Tam Trinh hiện nay (ở phía trước chợ Mai Động)",
    details: "Đây là vị trí đã được dân gian và các nhà nghiên cứu xác nhận là di tích gắn liền với hai vị tướng của Lê Lợi là Nguyễn Xí và Đinh Lễ trong trận truy kích giặc Minh do Vương Thông chỉ huy. Trong trận này, voi của hai vị dũng tướng đã bị sa lầy, vì vậy mà cả hai vị đều bị bắt, sau đó Đinh Lễ bị giết, còn Nguyễn Xí đã trốn thoát. Người Mai Động kể rằng, khi trận chiến kết thúc, dân trong ấp đã mai táng và đắp mồ cho voi. Đất ấy được dân gọi là Đống Voi.\n\nKhi xưa đây là vùng đất có nhiều gò đống, liên quan đến cuộc khởi nghĩa Lam Sơn. Quá trình đô thị hoá đã làm cảnh quan thay đổi nhiều, song vẫn in đậm nét trong tâm thức của người dân nơi đây qua những địa danh: đống Cờ Voi, đống Cơm, đống Vật, đống Cái Cua, đống Lăng…"
  },
  {
    id: "yen-duyen-communal-house",
    name: "Đình Yên Duyên",
    lat: 20.9687,
    lng: 105.8717,
    category: "temple",
    description: "Ngôi đình cổ thờ tướng Trần Khát Chân, không gian sinh hoạt văn hóa cộng đồng tiêu biểu của Yên Sở",
    address: "885 Đ. Tam Trinh, khu đô thị Vĩnh Hoàng, Hoàng Mai, Hà Nội",
    fee: "Miễn phí",
    details: "Đình Yên Duyên được xây dựng từ khoảng thế kỷ XVII, thờ Thành hoàng tướng Trần Khát Chân, (1370–1399) là một tướng lĩnh Đại Việt cuối thời Trần, được vua phong là Long Tiệp Phụng Thần Nội vệ Thượng tướng quân, tước Vũ Tiết Quan Nội hầu do có công đánh đuổi quân Chiêm Thành.\n\nĐiểm nhấn đặc biệt của đình Yên Duyên là không gian linh thiêng, hài hòa với cảnh quan cổ kính. Sân đình rộng rãi là nơi thường xuyên tổ chức các sinh hoạt văn hóa cộng đồng, đặc biệt vào mùa lễ hội. Lễ hội đình hàng năm trở thành nét đẹp truyền thống, thu hút đông đảo người dân và du khách thập phương với các nghi lễ trang trọng như rước kiệu, dâng hương, cùng các hoạt động văn nghệ dân gian như hát chèo, dân ca, diễn xướng truyền thống... tạo nên một không gian văn hóa sống động, gắn kết cộng đồng.\n\nNgày 20-3, UBND quận Hoàng Mai tổ chức công bố quyết định công nhận Đình Yên Duyên (phường Yên Sở) là di tích Lịch sử văn hóa cấp thành phố. Đình Yên Duyên không chỉ là chốn linh thiêng của người dân Yên Sở mà còn là chứng tích sống động của lịch sử, văn hóa, kiến trúc cổ truyền - một phần không thể thiếu trong bản sắc của Thủ đô Hà Nội ngàn năm văn hiến."
  },
  {
    id: "giap-tu-communal-house",
    name: "Đình Giáp Tứ",
    lat: 20.9716,
    lng: 105.8418,
    category: "temple",
    description: "Ngôi đình cổ của làng Giáp Tứ xưa, di tích lịch sử - kiến trúc nghệ thuật cấp thành phố",
    address: "Phường Thịnh Liệt, quận Hoàng Mai, thành phố Hà Nội",
    fee: "Miễn phí",
    details: "Đình Giáp Tứ là ngôi đình cổ nằm tại phường Thịnh Liệt, quận Hoàng Mai, Hà Nội, trước đây thuộc làng Giáp Tứ của xã Thịnh Liệt xưa – vùng đất có bề dày lịch sử ở phía nam kinh thành Thăng Long. Theo truyền thuyết, nơi đây từng là địa điểm Phùng Hưng chiêu mộ và luyện quân vào thế kỷ VIII để chống lại ách đô hộ của Nhà Đường.\n\nĐình thờ chính Tam Lang Thông Đạt đại vương – Thành hoàng chung của vùng Thịnh Liệt xưa, cùng Ngũ vị đại vương là những vị thần được nhân dân tôn kính vì có công giúp dân và bảo vệ đất nước. Tương truyền, khi Lý Thái Tổ còn chưa lên ngôi, ông từng dừng chân nghỉ tại miếu thờ ở đây và được thần báo mộng phù trợ. Sau khi lên ngôi, nhà vua đã cho tu sửa và mở mang nơi thờ tự. Hằng năm, vào ngày 16 tháng 2 âm lịch, người dân địa phương tổ chức lễ hội đình để tưởng nhớ công lao của các vị thần.\n\nTrải qua nhiều lần tu sửa, đình vẫn lưu giữ nhiều hiện vật, câu đối và giá trị kiến trúc – nghệ thuật truyền thống. Ngoài ý nghĩa tín ngưỡng, đình còn gắn với lịch sử cách mạng khi từng là nơi ẩn náu và hoạt động của cán bộ trong thời kỳ kháng chiến chống Pháp (1948–1949). Năm 2005, đình Giáp Tứ được xếp hạng là di tích lịch sử – kiến trúc nghệ thuật của thành phố Hà Nội."
  },
  {
    id: "tran-quoc-pagoda",
    name: "Chùa Trấn Quốc",
    lat: 21.0479,
    lng: 105.8364,
    category: "temple",
    description: "Ngôi chùa cổ gần 1.500 năm tuổi, điểm đến tâm linh và kiến trúc nổi bật bên Hồ Tây",
    address: "46 Thanh Niên, phường Tây Hồ, Hà Nội",
    fee: "Miễn phí",
    hours: "8h - 16h",
    details: "Chùa Trấn Quốc là một điểm dừng chân có giá trị về tâm linh, lịch sử, lẫn kiến trúc, đã tồn tại gần 1.500 năm. Hiện nay, Chùa Trấn Quốc không chỉ là nơi dâng lễ, cầu an của các Phật tử mà còn là chốn vãn cảnh lý tưởng cho du khách.\n\nChùa Trấn Quốc nằm trên bán đảo nhỏ ven Hồ Tây, thuộc quận Tây Hồ, Hà Nội. Đây là một trong những ngôi chùa cổ kính và linh thiêng bậc nhất Thủ đô, được xây dựng từ thế kỷ VI dưới triều vua Lý Nam Đế. Với vị trí đắc địa bên mặt nước trong xanh, chùa Trấn Quốc không chỉ là điểm đến tâm linh mà còn là biểu tượng văn hóa, kiến trúc đặc sắc thu hút đông đảo du khách và Phật tử gần xa.\n\nChùa Trấn Quốc là một ngôi chùa cổ kính, vẹn nguyên dáng hình như thuở tạo dựng ban đầu. Ngôi chùa này nguyên là Chùa Khai Quốc, từng là trung tâm hành hương Phật giáo của cả kinh thành Thăng Long vào thời Lý, Trần.\n\nNgày nay, Chùa Trấn Quốc nổi tiếng với kiến trúc vô cùng đặc sắc, tựa như một đài sen đang nở rộ, sang trọng mà cổ kính giữa hồ nước mênh mang, tĩnh lặng, tạo cảm giác thư giãn, an yên tuyệt đối cho người hành hương."
  },
  {
    id: "west-lake-hanoi",
    name: "Hồ Tây",
    lat: 21.0547,
    lng: 105.8263,
    category: "park",
    description: "Hồ tự nhiên lớn nhất Hà Nội, thắng cảnh nổi tiếng gắn với nhiều lớp lịch sử Thăng Long",
    address: "Thuộc phường Tây Hồ, thành phố Hà Nội",
    details: "Hồ Tây là hồ tự nhiên lớn nhất tại Hà Nội với diện tích lên đến 500ha, chu vi khoảng 20km. Quanh Hồ Tây là tuyến đường xanh mát, có chiều dài khoảng 18km. Trước đây, nơi này là một phần của sông Hồng, nhưng sau khi đổi dòng, đã ngưng đọng và trở thành một hồ nước ngọt rộng lớn như ngày nay.\n\nHồ Tây đã có từ thời Hùng Vương, lúc bấy giờ nơi đây được gọi là bến Lâm Ấp - một bến nằm giáp sông Hồng. Đến thời Lý -Trần, Hồ Tây đã trở thành một thắng cảnh chỉ dành cho các vị vua, chúa đến nghỉ mát. Xung quanh hồ, có nhiều cung điện và công trình kiến trúc như cung Thuý Hoa thời Lý (nay trở thành khu vực của chùa Trấn Quốc), Cung Từ Hoa thời Lý (nay là chùa Kim Liên) và điện Thụy Chương thời Lê (hiện là trường Chu Văn An). Hiện nay, Hồ Tây là một trong những điểm du lịch nổi tiếng và được ưa chuộng tại Hà Nội.\n\nTrải qua nhiều thời kỳ và giai đoạn lịch sử, Hồ Tây có nhiều tên gọi khác nhau, liên quan đến những sự tích, câu chuyện dân gian. Một số tên gọi khác của Hồ Tây có thể kể đến như: đầm Xác Cáo, hồ Kim Ngưu, Lãng Bạc, Dâm Đàm, Tây Hồ, Đoài Hồ…"
  },
  {
    id: "phu-tay-ho",
    name: "Phủ Tây Hồ",
    lat: 21.0648,
    lng: 105.8235,
    category: "temple",
    description: "Di tích tâm linh quan trọng thờ Thánh Mẫu Liễu Hạnh trên bán đảo Nghi Tàm",
    address: "52 P. Đặng Thai Mai, Hà Nội",
    fee: "Miễn phí",
    hours: "5h - 18h",
    details: "Phủ Tây Hồ nằm trên bán đảo làng Nghi Tàm, nhô ra giữa Hồ Tây, cách trung tâm Hà Nội khoảng 4 km. Đây là một di tích tâm linh quan trọng gắn với lịch sử và văn hóa Thăng Long. Phủ là nơi thờ chính Thánh Mẫu Liễu Hạnh, một trong Tứ Bất Tử của tín ngưỡng dân gian Việt Nam. Theo truyền thuyết, Liễu Hạnh là công chúa Quỳnh Hoa – con gái Ngọc Hoàng – bị đày xuống trần gian. Khi giáng trần, bà chu du nhiều nơi, dừng chân ở Hồ Tây, giúp đỡ dân lành và trừ diệt điều ác nên được nhân dân tôn kính và triều Nguyễn phong là “Mẫu nghi thiên hạ”.\n\nTương truyền, tại đây từng diễn ra cuộc gặp gỡ giữa Liễu Hạnh và trạng nguyên Phùng Khắc Khoan; sau khi bà biến mất, ông đã lập đền thờ để tưởng nhớ, từ đó hình thành Phủ Tây Hồ. Trải qua thời gian, nơi đây trở thành điểm hành hương linh thiêng của người dân. Năm 1996, Phủ Tây Hồ được công nhận là di tích lịch sử – văn hóa.\n\nQuần thể kiến trúc của phủ mang đậm nét truyền thống với các hạng mục như cổng Tam Quan, phủ chính thờ Tam tòa Thánh Mẫu (Mẫu Thượng Ngàn, Mẫu Liễu Hạnh, Mẫu Thoải), điện Sơn Trang thờ Mẫu Thượng Ngàn và Ngũ Hổ, cùng lầu Cô và lầu Cậu trong khuôn viên. Với không gian linh thiêng và kiến trúc đặc sắc, Phủ Tây Hồ là điểm đến văn hóa – tâm linh nổi tiếng của Hà Nội."
  },
  {
    id: "quang-an-flower-market",
    name: "Chợ hoa Quảng An",
    lat: 21.06665992,
    lng: 105.8279102,
    category: "park",
    description: "Chợ hoa đầu mối lớn nhất miền Bắc, nhịp sống hoa đêm đặc trưng của Hà Nội",
    address: "236 Âu Cơ, phường Quảng An, quận Tây Hồ, Hà Nội",
    hours: "Hoạt động từ 23h đến khoảng trưa hôm sau, nhộn nhịp nhất từ 2h - 4h sáng",
    details: "Chợ hoa Quảng An là chợ hoa đầu mối lớn nhất miền Bắc, nằm gần Hồ Tây và gắn liền với nghề trồng hoa lâu đời của các làng hoa như Nhật Tân, Tứ Liên, Quảng Bá. Không chỉ là điểm giao thương hoa tươi lớn nhất miền Bắc, nơi đây còn là một bảo tàng sống về văn hóa. Sẽ chẳng quá lời khi nói rằng chợ chính là nơi lưu giữ nhịp thở lao động hăng say và vẻ đẹp rực rỡ của hàng trăm loài hoa dưới ánh đèn đêm huyền ảo.\n\nBan đầu chỉ là nơi trao đổi hoa của người dân địa phương, nhưng theo thời gian chợ đã phát triển thành trung tâm buôn bán và trung chuyển hoa lớn của Hà Nội, chợ đã mở rộng quy mô một cách chóng mặt, dần trở thành một thực thể không thể thiếu trong đời sống kinh tế của quận Tây Hồ.\n\nChợ hoạt động chủ yếu vào ban đêm, bắt đầu nhộn nhịp từ khoảng 23h và sôi động nhất từ 2h đến 5h sáng khi các tiểu thương đến mua bán. Không chỉ là nơi giao thương, chợ hoa Quảng An còn phản ánh nhịp sống lao động đặc trưng và vẻ đẹp rực rỡ của Hà Nội về đêm."
  },

  {
    id: "nhat-tan-peach-village",
    name: "Làng đào Nhật Tân",
    lat: 21.0792166,
    lng: 105.8149246,
    category: "park",
    description: "Làng hoa nổi tiếng của Hà Nội, biểu tượng sắc xuân với những vườn đào rực rỡ",
    address: "Nằm tại phường Nhật Tân, quận Tây Hồ, ven sông Hồng, Hà Nội",
    fee: "30.000 - 50.000 VNĐ",
    details: "Làng đào Nhật Tân từ lâu đã trở thành biểu tượng của sắc xuân Hà Nội, khi những gốc đào cổ thụ và những vườn hoa rực rỡ vẽ nên bức tranh mùa Tết đầy sức sống. Giữa tiết trời se lạnh, sắc hồng tươi thắm của hoa đào mang một vẻ đẹp thanh tao, tinh khôi riêng biệt, đậm chất Hà thành. Dù trải qua nhiều biến cố, đào Nhật Tân vẫn giữ được sức sống mạnh mẽ của chính mình, trở thành biểu tượng không thể thiếu trong mỗi mùa xuân Hà Nội.\n\nVườn hoa có tất cả 3 địa điểm để tham quan đó là 1 bãi đá cùng 2 vườn hoa tuyệt đẹp. Bất kỳ du khách nào đến với nơi đây cũng không thể bỏ qua khu vườn hoa, đặc biệt vườn hoa Phương Linh được du khách yêu thích hơn cả. Vườn hoa Phương Linh nằm trong khuôn viên của vườn hoa Nhật Tân rộng đến hàng nghìn mét vuông, được trồng đa dạng các loại hoa, do đó, mỗi mùa sẽ có 1 số loài hoa đua nhau khoe sắc, nở quanh năm.\n\nVào mỗi độ xuân về hay lúc vào hè trời xanh mây trắng hoặc mùa đông lạnh giá, du khách khi đến với vườn hoa Nhật Tân vẫn có thể chiêm ngưỡng sắc hoa tươi nở rộ quanh năm theo từng mùa. Cũng vì thế mà nơi đây đều đón khách quanh năm đến tham quan và các tín đồ mê chụp ảnh.\n\nĐược mệnh danh là làng hoa nổi tiếng ở Hà Nội, vườn hoa Nhật Tân là nơi muôn hoa đua nở khoe sắc, tạo khung cảnh hết sức nên thơ khiến du khách đến đây say đắm vẻ đẹp tinh khôi và rực rỡ ấy."
  },
  {
    id: "go-dong-thay",
    name: "Gò Đống Thây",
    lat: 21.0012,
    lng: 105.8038,
    category: "heritage",
    description: "Di tích lịch sử gắn với chiến thắng của nghĩa quân Lam Sơn tại cầu Nhân Mục năm 1426",
    address: "63 Ngõ 12 Khuất Duy Tiến, Thanh Xuân Trung, Thanh Xuân, Hà Nội",
    fee: "Miễn phí",
    hours: "Mở cửa cả ngày",
    details: "Tên gọi “Gò Đống Thây” bắt nguồn từ những trận đánh ác liệt năm 1426, khi nghĩa quân Lam Sơn tấn công quân Minh tại cầu Nhân Mục.\n\nSau chiến thắng vang dội, số lượng lớn binh lính đối phương bỏ mạng tại chiến trường, người dân địa phương thu lượm xác giặc và đắp thành những gò cao, từ đó hình thành tên gọi mang ý nghĩa trực quan “Đống Thây” – ám chỉ thây giặc chất thành đống.\n\nTrước khi có tên gọi này, khu vực từng được biết đến với nhiều cái tên khác nhau. Trong dân gian, địa danh này từng được gọi là “Gò Thất Tinh” hoặc “Khu mả Thất Tinh”, gắn với truyền thuyết về bảy gò đất lớn được đắp từ xác quân Minh.\n\nKhu di tích đã được Bộ Văn hoá, Thể thao và Du lịch (trước đây là Bộ Văn hoá - Thông tin - Thể thao và Du lịch) công nhận di tích lịch sử tại Quyết định số 993-QĐ ngày 28/9/1990. Nhiều năm qua, di tích đã được các ủy đảng, chính quyền và Nhân dân địa phương gìn giữ, bảo tồn và phát huy giá trị của di tích."
  },
  {
    id: "dinh-quan-nhan",
    name: "Đình Quan Nhân",
    lat: 21.0069,
    lng: 105.8028,
    category: "temple",
    description: "Di tích đình làng lâu đời của Kẻ Mọc, trung tâm tín ngưỡng và sinh hoạt văn hóa cộng đồng",
    address: "Ngõ 144 phố Quan Nhân, phường Nhân Chính, quận Thanh Xuân, TP. Hà Nội",
    fee: "Miễn phí",
    hours: "9h - 17h30",
    details: "Đình Quan Nhân, còn gọi là “đình Trong”, là di tích lâu đời của làng Quan Nhân xưa, nằm cạnh chùa Quan Nhân và tạo thành quần thể tín ngưỡng quan trọng của vùng Kẻ Mọc. Đây là nơi thờ Trung Nghĩa Đại Vương Hùng Lãng Công và Thánh Bà Trương Mỵ Nương người con gái ưu tú của làng Quan Nhân, đồng thời là trung tâm sinh hoạt văn hóa cộng đồng với lễ hội truyền thống được tổ chức hằng năm.\n\nNgôi đình nổi bật với kiến trúc bề thế theo kiểu “nội công ngoại quốc”, gồm cổng đình, Đại bái, Thiêu hương, Hậu cung cùng sân vườn rộng rãi, thoáng đãng. Bên trong đình còn lưu giữ nhiều mảng chạm khắc gỗ tinh xảo với hình rồng, mây, hoa lá và các họa tiết dân gian đặc sắc, thể hiện giá trị nghệ thuật tiêu biểu của đình làng Bắc Bộ xưa.\n\nKhông chỉ mang giá trị tín ngưỡng, đình Quan Nhân còn gắn với lịch sử cách mạng khi từng là nơi phá kho thóc Nhật cứu đói năm 1945 và tổ chức lực lượng bảo vệ Thủ đô năm 1946. Với những giá trị nổi bật về lịch sử, kiến trúc và văn hóa, đình đã được xếp hạng Di tích lịch sử và kiến trúc nghệ thuật năm 1989."
  },
  {
    id: "hanoi-museum",
    name: "Bảo tàng Hà Nội",
    lat: 21.0087103,
    lng: 105.7556705,
    category: "museum",
    description: "Bảo tàng hiện đại lưu giữ hơn 70.000 hiện vật, tái hiện lịch sử và văn hóa Thủ đô",
    address: "Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, TP. Hà Nội",
    fee: "Miễn phí",
    hours: "8:00 - 11:30 và 13:30 - 17:00, đóng cửa thứ Hai",
    details: "Bảo tàng Hà Nội được thành lập theo quyết định của Ủy ban Nhân dân Thành phố Hà Nội vào năm 1982, với mục tiêu bảo tồn và giới thiệu những giá trị văn hóa, lịch sử của Thủ đô nghìn năm văn hiến. Công trình này được khởi công xây dựng vào năm 2008 và chính thức mở cửa đón khách tham quan vào ngày 06/10/2010 nhân dịp kỷ niệm 1000 năm Thăng Long - Hà Nội.\n\nBảo tàng Hà Nội hiện đang bảo tồn hơn 70.000 hiện vật và tài liệu, cùng nhiều di sản văn hóa vô giá của Hà Nội cổ xưa. Đây là cầu nối giúp du khách khám phá lịch sử hình thành và phát triển của Hà Nội qua từng thời kỳ. Nơi đây cũng thường xuyên tổ chức các triển lãm, hoạt động nghiên cứu và giáo dục thế hệ trẻ về lịch sử và truyền thống của dân tộc. Với tổng diện tích lên đến gần 54.000m², đây là một trong những bảo tàng lớn và hiện đại nhất cả nước.\n\nBảo tàng Hà Nội gây ấn tượng mạnh ngay từ cái nhìn đầu tiên với kiến trúc tòa nhà có hình dáng giống như một khối kim tự tháp ngược. Thiết kế này lấy cảm hứng từ ngôi chùa Một Cột với phần mái nhô rộng, từng lớp xếp chồng lên nhau tạo cảm giác như những cánh hoa sen đang nở rộ, biểu tượng cho sự thanh tao và thuần khiết của văn hóa Việt. Không gian bên ngoài được bao quanh bởi khuôn viên cây xanh yên bình và hồ nước, là điểm dừng chân lý tưởng giữa nhịp sống sôi động của thủ đô.\n\nBảo tàng từng được tạp chí ArtNet (Mỹ) bình chọn là một trong 36 bảo tàng đẹp nhất thế giới nhờ sự kết hợp độc đáo giữa phong cách phương Đông và xu hướng kiến trúc đương đại."
  },
  {
    id: "vietnam-military-history-museum",
    name: "Bảo tàng Lịch sử Quân sự Việt Nam",
    lat: 21.0019,
    lng: 105.7469,
    category: "museum",
    description: "Bảo tàng quân sự quy mô lớn tại Tây Mỗ - Đại Mỗ, lưu giữ hơn 150.000 hiện vật",
    address: "Phường Tây Mỗ, Đại Mỗ, Quận Nam Từ Liêm, Hà Nội",
    fee: "40.000 đồng/người/lượt",
    hours: "Sáng 8h - 11h30, chiều 13h - 16h30, đóng cửa thứ 2 và thứ 6 hàng tuần",
    details: "Bảo tàng Lịch sử Quân sự Việt Nam mới tọa lạc tại khu vực Tây Mỗ – Đại Mỗ, quận Nam Từ Liêm, Hà Nội, được Bộ Quốc phòng đầu tư xây dựng từ năm 2019 với quy mô lớn và kiến trúc hiện đại. Trên diện tích 386.600m², bảo tàng hiện lưu giữ hơn 150.000 hiện vật, trong đó có 4 bảo vật quốc gia quý giá, tái hiện toàn diện chặng đường đấu tranh dựng nước và giữ nước của dân tộc qua nhiều thời kỳ. Đây không chỉ là nơi trưng bày lịch sử mà còn là không gian giáo dục truyền thống và tìm hiểu sâu sắc về Quân đội Nhân dân Việt Nam.\n\nKhuôn viên bảo tàng gây ấn tượng với tháp Chiến thắng cao 45m cùng khu trưng bày ngoài trời rộng lớn. Tại đây, khách tham quan có thể chiêm ngưỡng nhiều loại khí tài quân sự như xe tăng, pháo cao xạ, pháo tự hành, máy bay MiG-17, MiG-21, SU-22 cùng nhiều phương tiện từng được sử dụng trong các cuộc chiến tranh. Các hiện vật được sắp xếp khoa học, giúp tái hiện rõ nét những trận chiến quan trọng và tinh thần quật cường của quân dân Việt Nam.\n\nBên trong tòa nhà chính, không gian trưng bày được chia thành 6 chủ đề lịch sử theo trình tự thời gian, từ thời kỳ dựng nước, giữ nước đến các cuộc kháng chiến hiện đại. Hệ thống trưng bày kết hợp giữa hiện vật gốc, hình ảnh tư liệu, màn hình thông tin và công nghệ thuyết minh tự động, mang đến trải nghiệm trực quan, sinh động cho người xem. Nổi bật là chiếc MiG-21 mang số hiệu 4324 được treo trên trần, tái hiện hình ảnh xuất kích bảo vệ bầu trời Tổ quốc. Với quy mô lớn, nội dung phong phú và thiết kế ấn tượng, bảo tàng là điểm đến ý nghĩa dành cho những ai muốn tìm hiểu lịch sử dân tộc và tri ân các thế hệ đi trước."
  }
];

const locationMediaById: Record<string, { images: string[]; featured?: boolean }> = {
  "ho-chi-minh-mausoleum": {
    images: [
      "https://i2-vnexpress.vnecdn.net/2025/08/15/2-9-1755246285-1755246306-9821-1755246310.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=yEUxWdu6idRwOFOyNIog4Q",
      "https://dulichnewtour.vn/ckfinder/images/Tours/langbac/lang-bac%20(2).jpg",
      "https://cdn.thuvienphapluat.vn/uploads/tintuc/2025/05/17/le-vieng-chu-tich-ho-chi-minh-19-5.jpg",
      "https://cly.1cdn.vn/2025/06/01/img_7551.png",
      "https://dulichnewtour.vn/ckfinder/images/Tours/langbac/lang-bac%20(2).jpg"
    ],
    featured: true,
  },
  "ba-dinh-square": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/3/35/L%C4%83ng_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh%2C_H%C3%A0_N%E1%BB%99i.jpeg",
      "https://upload.wikimedia.org/wikipedia/commons/3/35/L%C4%83ng_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh%2C_H%C3%A0_N%E1%BB%99i.jpeg",
      "https://hdv.travel.blog/wp-content/uploads/2019/02/quang-truong-ba-dinh.jpg?w=640",
      "https://file3.qdnd.vn/data/images/0/2025/05/13/upload_2301/le%20thuong%20co.jpg"
    ],
  },
  "presidential-palace": {
    images: [
      "https://visitbadinh.com.vn/DataFiles/2023/12/Places/20231213-201118-P4u53VR4.webp",
      "https://visitbadinh.com.vn/DataFiles/2023/12/Places/20231213-201118-P4u53VR4.webp",
      "https://cdn.baophapluat.vn/uploaded/xuanhoa/2024_06_18/khu-di-tich-chu-tich-ho-chi-minh-tai-phu-chu-tich-noi-hoi-tu-tinh-cam-cua-nhan-dan-viet-nam-va-ban-be-quoc-te-nguon-bql-lang-chu-tich-hcm-8869.jpg",
      "https://sovhtt.hanoi.gov.vn/wp-content/uploads/2017/11/1-3.jpg"
    ],
  },
  "one-pillar-pagoda": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/9/90/One_Pillar_Pagoda_Hanoi.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/9/90/One_Pillar_Pagoda_Hanoi.jpg",
      "https://kimlientravel.com.vn/upload/image/Chua-Mot-Cot-1.jpg",
      "https://media.urbanistnetwork.com/saigoneer/article-images/2025/06/18/chua-mot-cot/01b.jpg"
    ],
  },
  "thang-long-citadel": {
    images: [
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/5/7/1189286/Anh-Hoang-Thanh-Than-11.jpg",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/5/7/1189286/Anh-Hoang-Thanh-Than-11.jpg",
      "https://hoangthanhthanglong.vn/wp-content/uploads/2023/05/hoangthanh.jpg",
      "https://statics.vinpearl.com/hoang-thanh-thang-long-ha-noi-2_1678613550.jpg"
    ],
  },
  "hanoi-flag-tower": {
    images: [
      "https://ik.imagekit.io/tvlk/blog/2022/08/cot-co-ha-noi-cover.jpeg",
      "https://ik.imagekit.io/tvlk/blog/2022/08/cot-co-ha-noi-cover.jpeg",
      "https://cdn3.ivivu.com/2022/09/cotco-150.jpg",
      "https://visitbadinh.com.vn/DataFiles/2024/01/Places/20240108-093154-3GNcmKpE.webp"
    ],
  },
  "quan-thanh-temple": {
    images: [
      "https://nhn.1cdn.vn/2023/02/15/untitled-design.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/67/Hanoi_-_Quan-Thanh-Tempel_0001.JPG",
      "https://ik.imagekit.io/tvlk/blog/2022/09/den-quan-thanh-1.jpg?tr=q-70,c-at_max,w-1000,h-600",
      "https://bizweb.dktcdn.net/100/500/453/files/den-quan-thanh-01.jpg?v=1699174449333"
    ],
  },
  "voi-phuc-temple": {
    images: [
      "https://cdn3.ivivu.com/2022/08/den-voi-phuc.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/8/10/1378700/Den-Voi-Phuc-2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/10/%C4%90%E1%BB%81n_Voi_Ph%E1%BB%A5c.JPG",
      "https://cdn3.ivivu.com/2022/08/den-voi-phuc1-2105.jpg"
    ],
  },
  "thuy-trung-tien-temple": {
    images: [
      "https://imagevietnam.vnanet.vn/Upload/2021/5/27/27052021103721754-22_resize.JPG",
      "https://imagevietnam.vnanet.vn/Upload/2021/5/27/27052021103721754-22_resize.JPG",
      "https://suckhoedoisong.qltns.mediacdn.vn/Images/thanhloan/2020/12/06/Den-thuy-trung-tien-den-cau-nhi-net-doc-dao-giua-long-thu-do-5.jpg",
      "https://imagevietnam.vnanet.vn/upload/Thumnail/2021/5/27/27052021103634692CV_resize.jpg"
    ],
  },
  "ngoc-ha-flower-village": {
    images: [
      "https://static.vinwonders.com/production/lang-hoa-ngoc-ha-thumb.jpg",
      "https://dntt.mediacdn.vn/197608888129458176/2023/5/9/hh-1485793529-16836177307641070607530.jpg",
      "https://static.vinwonders.com/production/lang-hoa-ngoc-ha-banner.jpg",
      "https://statics.vinpearl.com/lang-hoa-ngoc-ha_1687334941.JPG"
    ],
  },
  "huu-tiep-lake": {
    images: [
      "https://static.cand.com.vn/Files/Image/chienthang/2017/04/27/a1749921-157f-4f53-8c91-49ac49e7fae0.JPG",
      "https://static.cand.com.vn/Files/Image/chienthang/2017/04/27/a1749921-157f-4f53-8c91-49ac49e7fae0.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/9/99/H%E1%BB%93_H%E1%BB%AFu_Ti%E1%BB%87p.jpg",
      "https://vnn-imgs-f.vgcloud.vn/2020/07/24/18/chuyen-chua-ke-ve-chiec-may-bay-nam-48-nam-giua-long-ho-o-ha-noi-1.jpg?width=260&s=axv43F0yXfJNg7T7dq2FFA"
    ],
  },
  "ho-chi-minh-museum": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Ho_Chi_Minh_Museum_-_Hanoi%2C_Vietnam_-_DSC03496.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/1/11/Ho_Chi_Minh_Museum_-_Hanoi%2C_Vietnam_-_DSC03496.JPG",
      "https://buulong.com.vn/wp-content/uploads/2026/03/ben-trong-bao-tang-ho-chi-minh-5.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/bao-tang-ho-chi-minh-03-1699763490.jpg"
    ],
  },
  "vietnam-fine-arts-museum": {
    images: [
      "https://statics.vinpearl.com/bao-tang-my-thuat-viet-nam-1_1675066238.jpg",
      "https://statics.vinpearl.com/bao-tang-my-thuat-viet-nam-1_1675066238.jpg",
      "https://kimlientravel.com.vn/upload/image/Bao-tang-My-thuat-Viet-Nam-2.jpg",
      "https://kimlientravel.com.vn/upload/image/Bao-tang-My-thuat-Viet-Nam-1.jpgg"
    ],
  },
  "b52-victory-museum": {
    images: [
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2022/12/26/1131081/Anh-2.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2022/12/26/1131081/Anh-2.jpg",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/12/26/1131081/Anh-3.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtwHsdMEYuCVDSWC-quwyl4ISf4BJREAujSg&s"
    ],
  },
  "hang-dau-water-tower": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8cLM2Xo_biX2F8s_1oL63HTqQAl1fF9ZrmA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8cLM2Xo_biX2F8s_1oL63HTqQAl1fF9ZrmA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAnHRAYdbp0a6WTx85l8WwL1SUjpTUCE7CRg&s",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Hanoi_-_Le_Ch%C3%A2teau_d%27Eau_%28Rue_des_Graines%29.jpg/250px-Hanoi_-_Le_Ch%C3%A2teau_d%27Eau_%28Rue_des_Graines%29.jpg"
    ],
  },
  "vietnam-ethnology-museum": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLz6h9-hxMaRVW_SuInB9kC3EbdOskEKOP-g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLz6h9-hxMaRVW_SuInB9kC3EbdOskEKOP-g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-NrEpCeEasKOPm1mxUzM-o8i2hUcv9MRGA&s",
      "https://cdn3.ivivu.com/2023/10/bao-tang-dan-toc-hoc-viet-nam-ivivu-18.jpg"
    ],
  },
  "lang-vong": {
    images: [
      "https://ik.imagekit.io/tvlk/blog/2024/02/go-and-share-com-lang-vong-8.webp",
      "https://mms.img.susercontent.com/vn-11134513-7r98o-lsv6cehts3b87f@resize_ss1242x600!@crop_w1242_h600_cT",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/12/23/1630054/Anh-2.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/lang-vong-2-1752545436.jpg"
    ],
  },
  "ba-hai-ve-house-relic": {
    images: [
      "https://nhn.1cdn.vn/2023/09/25/di-tich-nha-ba-hai-nha.jpg",
      "https://nhn.1cdn.vn/thumbs/540x360/2023/09/20/chua-yen-my-gia-lam.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDv1IWN8ldYw8XD16MvdYA-MAdlL9PkxwdeQ&s",
      "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/6/25/anh2-1750862796164611200394.jpg"
    ],
  },
  "chua-ha": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbmjzIppZZT5eE2Hkpc7Mt6LeFFgmxpZl7AA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrPG09_PZpfjd5C4At-DxqxXyR81jRF1zYrA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrMIPOhzg6-x1PD3-x_z8jIaIIBOorXrxXpw&s",
      "https://static.vinwonders.com/production/chua-ha-banner.jpg"
    ],
  },
  "chua-cot": {
    images: [
      "https://danviet.ex-cdn.com/files/f1/296231569849192448/2021/10/15/dvm06653-1634273078428994125630.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT83-NOpmAtqonC3XkHn2T4NL6o7MOPhVa74Q&s",
      "https://vov2.vov.vn/sites/default/files/styles/large/public/2021-04/66249136.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwC8aGedVIpM7pXhRaumV1rEnZ0UGTR5pNJQ&s"
    ],
  },
  "vietnam-natural-museum": {
    images: [
      "https://static-images.vnncdn.net/files/publish/2022/8/6/dsc-5829-931.jpg?width=0&s=rYLVZD-Hu-0Xbg-cZW5t_w",
      "https://static-images.vnncdn.net/files/publish/2022/8/6/dsc-5829-931.jpg?width=0&s=rYLVZD-Hu-0Xbg-cZW5t_w",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqvlV8whoebvIkABAFtqcbob6pj3lvNYKbCQ&s",
      "https://media.urbanistnetwork.com/saigoneer/article-images/2023/05/25/natural-museum/43b.jpg"
    ],
  },
  "van-mieu-quoc-tu-giam": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Hanoi_Temple_of_Literature_%28cropped%29.jpg/1280px-Hanoi_Temple_of_Literature_%28cropped%29.jpg",
      "https://www.vietourist.com.vn/public/frontend/uploads/kceditor/images/vdrthy.jpg",
      "https://hoidisanvanhoa.vn/wp-content/uploads/2025/02/van-mieu-quoc-tu-giam-9.webp"
    ],
  },
  "go-dong-da-park": {
    images: [
      "https://file3.qdnd.vn/data/images/0/2025/03/03/upload_2130/a1.jpg?dpi=150&quality=100&w=870",
      "https://file3.qdnd.vn/data/images/0/2025/03/03/upload_2130/a2.jpg?dpi=150&quality=100&w=870",
      "https://cdn.xanhsm.com/2024/12/9a4666b7-go-dong-da-6.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/2/2/1457462/Lehoi_Godongda-7.jpg"
    ],
  },
  "chua-lang": {
    images: [
      "https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2019/11/hinh2-chualang-e1574993036955.jpg",
      "https://statics.vinpearl.com/chua-lang-2_1682322995.jpg",
      "https://hnm.1cdn.vn/2022/08/07/nhipsonghanoi.hanoimoi.com.vn-uploads-images-phananh-2022-08-05-_chua_lang.jpg",
      "https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/depositphotos367165872xl-1715229204520.jpg"
    ],
  },
  "chua-boc": {
    images: [
      "https://vietnamtourism.vn//imguploads/tourist/Diemden/HaNoi/ChuaBoc/Chuaboc01.jpg",
      "https://vietnamtourism.vn//imguploads/tourist/Diemden/HaNoi/ChuaBoc/Chuaboc01.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv5VvkiQmH67ZEpG1p4OMVr3PmUCwrgOUJPA&s",
      "https://nhn.1cdn.vn/2023/08/16/chua-boc.jpg"
    ],
  },
  "air-defense-air-force-museum": {
    images: [
      "https://ik.imagekit.io/tvlk/blog/2023/08/bao-tang-phong-khong-khong-quan-1.jpeg?tr=q-70,c-at_max,w-1000,h-600",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/9eeb8edd38e08e6c542bbeae0975d97e769564b4.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/c6ed3b4feaa94ef88d3636b916673fd3f8ede53e.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/efc82f4fb6cf88d024545648b38bc291e1732e44.jpg"
    ],
  },
  "van-phuc-silk-village": {
    images: [
      "https://image.vietgoing.com/destination/large/vietgoing_wpp2106119383.webp",
      "https://image.vietgoing.com/destination/large/vietgoing_wpp2106119383.webp",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/24647cb660a7c5f8f235f1cffc781a92d15532b3.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/14e13c95f63b05058dc56587155edc154cf7bcb3.jpg"
    ],
  },
  "an-dinh-communal-house": {
    images: [
      "https://baotonditich.cenit.vn/Portals/0/uploads/2019/09/IMG_7532-1.jpg",
      "https://baotonditich.cenit.vn/Portals/0/uploads/2019/09/IMG_7532-1.jpg",
      "https://pplx-res.cloudinary.com/image/upload/pplx_search_images/8ca1004cc36c763153f4d40d485294afb46361d2.jpg",
      "https://yootek.vn/wp-content/uploads/2025/01/dinh-an-dinh.jpg"
    ],
  },
  "ho-chi-minh-van-phuc-relic": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_fuIG0wJpov_tloQ_mXHX7NyOSFFJ2qmhNA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_fuIG0wJpov_tloQ_mXHX7NyOSFFJ2qmhNA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqC2w7EG5R0sq5hev4xRlZsnqAuukLviLT1A&s",
      "https://nhn.1cdn.vn/2023/09/26/761c018c-b702-42eb-be67-f7756ae65517.jpeg"
    ],
  },
  "ho-chi-minh-trail-museum": {
    images: [
      "https://binhdoan12.vn/wp-content/uploads/2022/06/bao_tang_duong_hcm__ha_dong_hn_1.jpg",
      "https://binhdoan12.vn/wp-content/uploads/2022/06/bao_tang_duong_hcm__ha_dong_hn_1.jpg",
      "https://dsvh.gov.vn/ckfinder/userfiles/images/Bao%20tang%20duong%20Ho%20Chi%20Minh%201.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNh382ScxV7GNzCnWQ0vMwwVEDAoajNhxgjg&s"
    ],
  },
  "vietnamese-womens-museum": {
    images: [
      "https://static.vinwonders.com/production/bao-tang-phu-nu-viet-nam-1.jpg",
      "https://static.vinwonders.com/production/bao-tang-phu-nu-viet-nam-1.jpg/assets/MapsHanoi-Vy/88.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdAMObwh3r3W9LHV06d5MJdkC2pyBeVuQ78A&s",
      "https://cdn.thuvienphapluat.vn/uploads/tintuc/2024/01/17/bao-tang-phu-nu-viet-nam.jpg"
    ],
  },
  "ho-chi-minh-memorial-house-ham-long": {
    images: [
      "https://mia.vn/media/uploads/blog-du-lich/den-khu-tuong-niem-chu-tich-ho-chi-minh-bay-to-long-thanh-kinh-01-1663529168.jpeg",
      "https://mia.vn/media/uploads/blog-du-lich/den-khu-tuong-niem-chu-tich-ho-chi-minh-bay-to-long-thanh-kinh-01-1663529168.jpeg",
      "https://i2-vnexpress.vnecdn.net/2025/05/18/bacho-11-1747568974.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=fp4cPM_FUf1PofPj-djQfQ",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjK1X4eXESybjGyiHvOnTqJ1sNMhu0ha5k2g&s"
    ],
  },
  "viet-xo-friendship-cultural-palace": {
    images: [
      "https://static.vinwonders.com/production/cung-van-hoa-huu-nghi-viet-xo-1.jpg",
      "https://xuanhoa.net.vn/Images/Cung_Viet_Xo_1408131.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Cung_v%C4%83n_h%C3%B3a_H%E1%BB%AFu_ngh%E1%BB%8B_Vi%E1%BB%87t-X%C3%B4.jpg",
      "https://cungvanhoalaodonghuunghivietxo.vn/wp-content/uploads/2020/10/MG_4350a-compressed-4-1230x800.jpg"
    ],
  },
  "hai-ba-trung-temple-pagoda-communal-complex": {
    images: [
      "https://360ditich.haibatrung.hanoi.gov.vn/DataFiles/2024/03/Places/20240309-204009-vel42Chv.webp",
      "https://360ditich.haibatrung.hanoi.gov.vn/DataFiles/2024/03/Places/20240309-204009-vel42Chv.webp",
      "https://static.vinwonders.com/production/den-hai-ba-trung-1.jpg",
      "https://static.vinwonders.com/production/den-hai-ba-trung-4.jpg"
    ],
  },
  "hoan-kiem-lake-turtle-tower": {
    images: [
      "https://i2.ex-cdn.com/crystalbay.com/files/content/2025/02/04/thap-rua-ho-guom-tho-ai-1-1531.jpg",
      "https://i2.ex-cdn.com/crystalbay.com/files/content/2025/02/04/thap-rua-ho-guom-tho-ai-1-1531.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/ve-tham-thap-rua-bieu-tuong-du-lich-tam-linh-giua-long-ha-noi-03-1640113393.jpg",
      "https://cloudcdnvod.tek4tv.vn/MAM/attach/upload/28092024123725/123728_thapruahoguomhuyenthoaivedisanvanhoavalichsucuathudo_12.jpg"
    ],
  },
  "ngoc-son-temple-the-huc-bridge": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/C%E1%BB%95ng_%C4%91%E1%BB%81n_Ng%E1%BB%8Dc_S%C6%A1n.jpg/1280px-C%E1%BB%95ng_%C4%91%E1%BB%81n_Ng%E1%BB%8Dc_S%C6%A1n.jpg",
      "https://static.vinwonders.com/production/den-ngoc-son-banner-min.jpg",
      "https://afamilycdn.com/150157425591193600/2023/3/26/492859664019161128508247955448622875398207817n1-16798095139501294640597-1679814738067-16798147381891792881064.jpeg",
      "https://divui.com/Content/Images/uploaded/HA%20NOI/Cau%20The%20Huc/Cau%20The%20Huc%20(4).jpg"
    ],
  },
  "hoa-lo-prison": {
    images: [
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/4/19/1182123/B39baaeb3aa5e5fbbcb4.jpg",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/4/19/1182123/B39baaeb3aa5e5fbbcb4.jpg",
      "https://library.hust.edu.vn/sites/default/files/Picture06012023.jpg",
      "https://cdnmedia.baotintuc.vn/2014/07/25/19/23/hoalo7%20(2).JPG"
    ],
  },
  "hanoi-opera-house": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXEenClnVL3TMLvomnUeZ_CfCB_UNkoIXDRQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXEenClnVL3TMLvomnUeZ_CfCB_UNkoIXDRQ&s",
      "https://statics.vinpearl.com/nha-hat-lon-ha-noi-1_1676039125.JPG",
      "https://cdn.xanhsm.com/2024/11/ffef22ee-nha-hat-lon-ha-noi-8.jpg"
    ],
  },
  "hanoi-st-joseph-cathedral": {
    images: [
      "https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/07/nha-tho-lon-ha-noi-1-1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/7/75/St._Joseph%27s_Cathedral_-_50128557123.jpg",
      "https://photo.znews.vn/w660/Uploaded/uqvpvpiv/2025_08_04/Nha_Tho_Lon_Ha_Noi9.jpg",
      "https://giaoxuchinhtoahanoi.org/CT/wp-content/uploads/2024/09/7-0009-TOAN-CANH-NGOAI-2048x1440-1.jpg"
    ],
  },
  "o-quan-chuong-gate": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/4/44/Hanoi%2C_Vietnam_%2812036443176%29.jpg",
      "https://cdn-i.vtcnews.vn/resize/ma/upload/2024/02/01/o-quan-chuong-4-13402772.jpg",
      "https://static.vinwonders.com/production/vJJZOnLH-o-quan-chuong-ha-noi-1.jpg",
      "https://hanoicreativecity.com/wp-content/uploads/2020/04/A%CC%89nh-1_-O%CC%82-Quan-Chu%CC%9Bo%CC%9B%CC%89ng-thuo%CC%9B%CC%89-xu%CC%9Ba-Su%CC%9Bu-ta%CC%82%CC%80m.png"
    ],
  },
  "vietnam-national-history-museum": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/4/47/4G4A7248A_HDR.jpg",
      "https://ticotravel.com.vn/wp-content/uploads/2024/05/bao-tang-lich-su-quoc-gia-1.jpg",
      "https://zazatour.vn/wp-content/uploads/2025/06/bao-tang-lich-su-quoc-gia-viet-nam.jpg",
      "https://cdn.justfly.vn/400x300/media/202312/02/1701489891-justfly-bao-tang-lich-su-quoc-gia-hanoi22.jpg"
    ],
  },
  "thang-long-water-puppet-theatre": {
    images: [
      "https://nhahatmuaroithanglong.vn/wp-content/uploads/2025/07/Recoverd_nef_file183.jpg",
      "https://mia.vn/media/uploads/blog-du-lich/nha-hat-mua-roi-thang-long-truyen-thong-mua-roi-nuoc-doc-dao-01-1640114189.jpg",
      "https://dulichnewtour.vn/ckfinder/images/Tours/nhahatmuaroithanglong/nha-hat-mua-roi-thang-long%20(3).jpg",
      "https://dulichnewtour.vn/ckfinder/images/Tours/nhahatmuaroithanglong/nha-hat-mua-roi-thang-long%20(4).jpg"
    ],
  },
  "hoan-kiem-weekend-pedestrian-zone": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEFzsDIcIYygiJN75W8h5ZYqe-ZjIQXo8kHw&s",
      "https://media.thuonghieucongluan.vn/uploads/2026/03/25/img-0538-1774427634.jpg                                     ",
      "https://upload.wikimedia.org/wikipedia/commons/e/e1/Ph%E1%BB%91_%C4%90inh_Ti%C3%AAn_Ho%C3%A0ng_-_2022-09-02_02.jpg",
      "https://image.bnews.vn/MediaUpload/Org/2024/04/29/150022-ha-noi-pho-di-bo-ho-guom-van-dong-duc-trong-ngay-nong-buc.jpg"
    ],
  },
  "dong-xuan-market": {
    images: [
      "https://ik.imagekit.io/tvlk/blog/2022/09/cho-dong-xuan-1.jpg",
      "https://motogo.vn/wp-content/uploads/2023/10/mon-ngon-cho-dong-xuan-2.jpg",
      "https://cly.1cdn.vn/2025/06/06/z6677389792838_8203654ee65b9e693be881f4a5c4fac5.jpg",
      "https://cafefcdn.com/203337114487263232/2025/5/22/cho-dong-xuan-4-1747880087412842523525-1747880651973-17478806521471671146473-1747904333582-17479043336831341907557.jpg"
    ],
  },
  "quan-su-pagoda": {
    images: [
      "https://suckhoedoisong.qltns.mediacdn.vn/324455921873985536/2025/5/10/chua-quan-su-trang-nghiem-don-xa-loi-dip-dai-le-vesak-2025-1-17468437825071271141503.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pagode_Qu%C3%A1n_S%E1%BB%A9_%281%29.jpg",
      "https://ik.imagekit.io/tvlk/blog/2023/01/chua-quan-su-3.jpg?tr=q-70,c-at_max,w-1000,h-600",
      "https://cdn.xanhsm.com/2024/11/5e5f492c-chua-quan-su-3.jpg"
    ],
  },
  "bach-ma-temple": {
    images: [
      "https://ik.imagekit.io/tvlk/blog/2023/06/den-bach-ma-5-1024x499.png?tr=q-70,c-at_max,w-1000,h-600",
      "https://vietnamtourism.vn/imguploads/tourist/24Bachma01JPG.jpg",
      "https://cly.1cdn.vn/2021/11/02/dantoctongiao.congly.vn-upload-content_img-2021-1102-_ban-tho-ben-trong-den-bach-ma-anh-internet_anh_3.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2026/3/28/1676244/Den-Bach-Ma-2.jpg"
    ],
  },
  "hoang-van-thu-memorial-site": {
    images: [
      "https://thegioidisan.vn/assets/media/2016/Thang%204/25042016/Hoang-van-thu2.jpg",
      "https://file.thanhuyhanoi.vn/thanhuy/public/Uploads/TinTucThumbNail/2020/5/24/10005116/528420cd-0c5e-421e-9447-3801b5f190ad.jpg",
      "https://luhanhvietnam.com.vn/du-lich/vnt_upload/news/08_2021/khu-tuong-niem-hoang-van-thu.jpg",
      "https://danviet.ex-cdn.com/files/f1/upload/4-2019/images/2019-11-01/3-1572577242-width600height387.jpg"
    ],
  },
  "dinh-cong-goldsmith-village": {
    images: [
      "https://vietnamtourism.vn/imguploads/tourist/24KimhoanDC01JPG.jpg",
      "https://cdn-i2.congthuong.vn/stores/news_dataimages/2023/122023/31/04/z5024237732081-15d9aaca403968e937e0b7d6927507ac20231231044119.jpg?rt=20231231045545",
      "https://imagevietnam.vnanet.vn//MediaUpload/Org/2023/12/07/17-15-35-40.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaGW4c4LEvI_q4UR8Tts0YxCneZJRUMgKjtg&s"
    ],
  },
  "mai-dong-ancient-village": {
    images: [
      "https://hnm.1cdn.vn/2020/05/21/nhipsonghanoi.hanoimoi.com.vn-uploads-images-phananh-2020-05-21-_lang-mai-dong.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX-dEI8Byep7k8rr1bjJW4IstPri_N-zQ53Q&s",
      "https://laodongthudo.vn/stores/news_dataimages/2025/022025/20/17/lang-co-cu-da-620250220172140.jpg?rt=20250220172206?250220081059",
      "https://suckhoedoisong.qltns.mediacdn.vn/DGLcjEtCi7V4PUO35EGZceYAXCoe9f/Image/2012/08/P1040301_29583.JPG"
    ],
  },
  "cau-voi-relic": {
    images: [
      "/assets/MapsHanoi-Vy/145.jpg",
      "/assets/MapsHanoi-Vy/145.jpg",
      "/assets/MapsHanoi-Vy/146.jpg",
      "/assets/MapsHanoi-Vy/147.jpg"
    ],
  },
  "yen-duyen-communal-house": {
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKMS4rnqB7H8PglAJ_JY9QokxWTPFkBPFpJw&s",
      "https://photos.wikimapia.org/p/00/03/24/90/31_big.jpg",
      "https://cdnmedia.baotintuc.vn/Upload/CCcQv1fjdlI5Hob1jh0mA/files/2023/03/11/yenduyen/5Q9A9369.jpg",
      "https://hnm.1cdn.vn/thumbs/720x480/2026/04/08/6236a4800b/5-dai-dien-dang-le.jpg"
    ],
  },
  "giap-tu-communal-house": {
    images: [
      "https://nhn.1cdn.vn/thumbs/540x360/2022/12/07/dinhdam.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfb8ayrvdegC2-XqMmJ0F4TTHtrKfdrWoMTQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYSK8ZlBfE1sNxNKevGVGjQpUy_mZrFT9Nxw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlksPWP6pe0ldrWQF2aNGUGANzuluZoxwD9g&s"
    ],
  },
  "tran-quoc-pagoda": {
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/e/e5/Ch%C3%B9a_Tr%E1%BA%A5n_Qu%E1%BB%91c%2C_H%C3%A0_N%E1%BB%99i.jpg",
      "https://images.vietnamtourism.gov.vn/vn/images/2016/anhTITC/Anhdanglai/ChuaTranQuoc.jpg",
      "https://www.vietnamairlines.com/content/dam/legacy-site-assets/SEO-images/2025%20SEO/Traffic%20TA/MB/Tran%20Quoc%20Pagoda/step-into-the-spiritual-heart-of-hanoi-with-tran-quoc-pagoda-a-site-of-deep-devotion.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQInP455yJIn_sYkDfXt2Gl3g1ju--psM9B-w&s"
    ],
  },
  "west-lake-hanoi": {
    images: [
      "https://ezcloud.vn/wp-content/uploads/2023/07/dia-diem-check-in-ho-tay.webp",
      "https://file3.qdnd.vn/data/images/0/2026/01/27/upload_2176/screenshot_148%201.png?dpi=150&quality=100&w=870",
      "https://ik.imagekit.io/tvlk/blog/2022/09/dia-diem-check-in-ho-tay-1.jpg?tr=q-70,c-at_max,w-1000,h-600",
      "https://moitruongxaydungvn.vn/uploads/images/ho-tay-1_1687018394.jpg"
    ],
  },
  "phu-tay-ho": {
    images: [
      "https://36pho.com/upload/2023/02/26/phu-tay-ho-4-1.jpg",
      "https://owa.bestprice.vn/images/destinations/uploads/phu-tay-ho-601bb69ba4a72.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYZmAqBC8RZ7FJv-L8OAACHjjeg1B9dQnUMA&s",
      "https://tayho360.vn/upload/admin/files/phutayho.png.png"
    ],
  },
  "quang-an-flower-market": {
    images: [
      "https://mia.vn/media/uploads/blog-du-lich/cho-hoa-quang-an-ve-dep-ruc-ro-khoe-sac-sang-bung-thu-do-1-1662969551.jpg",
      "https://cdn.xanhsm.com/2025/02/53ececcb-cho-hoa-quang-an-3.jpg",
      "https://media.baoquangninh.vn/upload/image/202311/medium/2148187_7e6fd1981abcd38f262261acd24f7a61.jpg",
      "https://cafefcdn.com/2019/1/17/photo-3-1547692764709252950460.jpg"
    ],
  },
  "nhat-tan-peach-village": {
    images: [
      "https://statics.vinpearl.com/lang-hoa-nhat-tan-1_1682347526.jpeg",
      "https://bcp.cdnchinhphu.vn/334894974524682240/2024/2/9/3-17074136891201253470947.jpg",
      "https://bcp.cdnchinhphu.vn/334894974524682240/2024/2/9/nam6053-17074147426242017044882.jpg",
      "https://hoidisanvanhoa.vn/wp-content/uploads/2024/12/3-dao-som-lang-nt.jpg"
    ],
  },
  "go-dong-thay": {
    images: [
      "https://cdn.xanhsm.com/2025/02/85d21ee8-go-dong-thay-4.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/2/24/1307701/Go-Dong-Thay-13-01.jpg",
      "https://images2.thanhnien.vn/528068263637045248/2024/1/14/z50703027329397048c4494c4f3993b4c04a0668a3bbfb-1705230311469553135722.jpg",
      "https://media-cdn-v2.laodong.vn/storage/newsportal/2024/2/24/1307701/Go-Dong-Thay-24.jpg?w=526&h=314&crop=auto&scale=both"
    ],
  },
  "dinh-quan-nhan": {
    images: [
      "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/24/dinh-quan-nhan-17612733460121769437587-24-0-1353-2126-crop-17612733580991219395749.jpg",
      "https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/24/edit-img20201109135337403-1761272987546549986369.jpeg",
      "https://nhn.1cdn.vn/2023/05/17/dinh-quan-nhan.jpg",
      "https://sovhtt.hanoi.gov.vn/wp-content/uploads/2024/09/qn-600x396.jpg"
    ],
  },
  "hanoi-museum": {
    images: [
      "https://hanoicreativecity.com/wp-content/uploads/2019/07/bao_tang_ha_noi_2.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTffO3-6Q6h_s6jJGIw7YcrEoOanfPydiXAjA&s",
      "https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2023/10/12/1253376/Bao-Tang-Ha-Noi-2.jpeg",
      "https://baotanghanoi.com.vn/wp-content/uploads/2025/01/z5907973172919_1d1512d311a87d1dcefae918033dfba0.jpg"
    ],
  },
  "vietnam-military-history-museum": {
    images: [
      "https://cdn-i.vtcnews.vn/resize/th/upload/2024/10/11/bao-tang-lich-su-quan-su-viet-nam-21-20434770.jpg",
      "https://mediafile.qdnd.vn//images/2024/10/4/btlsqsvn_4.jpg",
      "https://xdcs.cdnchinhphu.vn/446259493575335936/2024/11/6/bt-17308704367321003201191.jpg",
      "https://xdcs.cdnchinhphu.vn/446259493575335936/2024/10/4/btlsqsvn26-1728040438129-1728040438209720595132.jpg"
    ],
  },
};

// So dia diem mac dinh hien thi tren trang chu va duoi ban do
export const DEFAULT_SHOW_COUNT = 6;

const categoryLabels: Record<Location["category"], string> = {
  heritage: "Di tích lịch sử",
  museum: "Bảo tàng",
  temple: "Đền chùa",
  park: "Không gian văn hoá",
};

export const getCategoryLabel = (category: Location["category"]) =>
  categoryLabels[category];

// Dua cac dia diem featured len truoc, con lai giu thu tu goc
export const orderedLocations = (allLocations: Location[]) => {
  const isFeatured = (loc: Location) =>
    Boolean(locationMediaById[loc.id]?.featured ?? loc.featured);
  const featured = allLocations.filter(isFeatured);
  const rest = allLocations.filter((loc) => !isFeatured(loc));
  return [...featured, ...rest];
};

// Bo sung thong tin hien thi tu du lieu goc
export const enrichDisplayLocation = (loc: Location): DisplayLocation => {
  const media = locationMediaById[loc.id];
  const images =
    media?.images && media.images.length > 0
      ? media.images
      : loc.images && loc.images.length > 0
        ? loc.images
        : [templeImg];

  return {
    ...loc,
    image: images[0],
    images,
    displayCategory: getCategoryLabel(loc.category),
    featured: Boolean(media?.featured ?? loc.featured),
  };
};

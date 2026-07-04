import { ArrowRight } from "lucide-react";
import { useState } from "react";
import storyAlleyImg from "@/assets/story-alley.jpg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CulturalStory {
  id: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  lead: string;
  paragraphs: string[];
  highlights: string[];
}

const stories: CulturalStory[] = [
  {
    title: "36 phố phường và những nghề đã mất",
    excerpt: "Từ phố Hàng Bạc rèn bạc đến phố Hàng Thiếc gò thiếc – hành trình tìm lại những nghề thủ công đang dần mai một giữa lòng phố cổ.",
    tag: "Phố cổ",
    readTime: "8 phút đọc",
    id: "pho-nghe-cu",
    lead: "Phố cổ Hà Nội từng được định danh bằng nghề: tên phố chính là tên sản phẩm, và mặt tiền cửa hàng là nơi lao động diễn ra suốt ngày đêm.",
    paragraphs: [
      "Buổi sớm ở khu Hàng Bạc, tiếng xe máy lẫn vào tiếng búa nhỏ gõ trên mặt kim loại. Người thợ bạc già bảo rằng trước đây cả dãy phố có thể nghe thấy âm thanh ấy như một bản nhạc nền đều đặn. Nay số nhà còn giữ nghề không nhiều, nhưng từng khuôn dập, từng chiếc kìm cũ vẫn được cất trong ngăn tủ như một phần ký ức nghề nghiệp.",
      "Ở Hàng Thiếc, nghề gò thùng và sửa vật dụng kim khí từng nuôi sống nhiều gia đình. Khi đồ gia dụng công nghiệp rẻ hơn và tiện hơn, nhiều lò thủ công đóng cửa. Tuy vậy, vẫn có những người thợ chọn ở lại, chuyển từ sản xuất đại trà sang làm đồ đặt riêng: hộp trà, đèn treo, biển hiệu mang hơi thở xưa.",
      "Điều còn lại sau biến động không chỉ là một vài cửa hàng hiếm hoi, mà là triết lý sống của phố nghề: làm chậm, làm kỹ, giữ uy tín bằng tay nghề. Đó là thứ tạo nên linh hồn phố cổ, nơi khách không chỉ mua món đồ mà còn mua cả câu chuyện phía sau món đồ ấy.",
      "Nếu đi bộ thật chậm qua các ngõ nhỏ, bạn sẽ thấy tấm biển cũ bạc màu, bức tường vôi loang và khung cửa gỗ thấp. Những chi tiết ấy nói rằng Hà Nội chưa bao giờ mất hoàn toàn ký ức nghề, chỉ là ký ức đang chờ người kiên nhẫn lắng nghe."
    ],
    highlights: [
      "Tên phố gắn với nghề truyền thống là hệ thống nhận diện đô thị độc đáo của Hà Nội.",
      "Nghề thủ công chuyển dần sang mô hình đặt riêng, chất lượng cao, quy mô nhỏ.",
      "Giá trị lớn nhất còn lại là tri thức nghề và đạo đức nghề của các gia đình thợ."
    ],
  },
  {
    title: "Hồ Gươm qua bốn mùa",
    excerpt: "Hồ Hoàn Kiếm không chỉ là một thắng cảnh – nó là nhịp đập của Hà Nội, nơi mỗi mùa mang một sắc thái riêng.",
    tag: "Thiên nhiên",
    readTime: "6 phút đọc",
    id: "ho-guom-bon-mua",
    lead: "Có những nơi không cần lịch hẹn, cứ đến là gặp Hà Nội. Hồ Gươm là một nơi như thế.",
    paragraphs: [
      "Mùa xuân, mặt hồ mỏng sương, hàng cây chuyển lá non và người đi bộ nói chuyện khe khẽ như sợ làm động mặt nước. Tháp Rùa hiện lên như một dấu chấm lặng giữa nhịp sống bắt đầu tăng tốc sau Tết. Những quán cà phê quanh bờ hồ mở cửa sớm hơn, đón nhóm bạn trẻ ra chụp ảnh đầu năm.",
      "Sang hè, hồ chuyển sắc xanh sâu hơn, nắng phản chiếu thành những vệt sáng dài. Buổi chiều, các gia đình đưa con ra quảng trường Đông Kinh Nghĩa Thục, người già tập thể dục, nghệ sĩ đường phố đàn hát. Hồ Gươm lúc này giống một sân khấu mở, nơi mọi người đều có vai trong đời sống đô thị.",
      "Thu về, gió mát và ánh sáng dịu khiến khu vực quanh đền Ngọc Sơn trở thành đường dạo lý tưởng. Lá cây rơi thành lớp mỏng bên vỉa hè, khách du lịch chậm lại để chụp một góc cầu Thê Húc đỏ nổi trên nền trời trong. Không gian bỗng mang cảm giác vừa cổ kính vừa rất riêng tư.",
      "Mùa đông, sương dày và nhiệt độ thấp làm phố xá trầm hẳn. Hồ Gươm không còn rực rỡ nhưng lại rõ nét tính biểu tượng: một tâm điểm kết nối lịch sử, tín ngưỡng và đời sống hiện đại. Đi một vòng hồ trong sáng sớm mùa đông, người ta hiểu vì sao nơi này luôn được gọi là trái tim Hà Nội."
    ],
    highlights: [
      "Hồ Gươm là không gian công cộng hiếm có, dung hòa du lịch và sinh hoạt thường nhật.",
      "Mỗi mùa tạo một lớp trải nghiệm khác nhau về màu sắc, nhịp độ và cảm xúc.",
      "Giá trị của Hồ Gươm nằm ở khả năng kết nối cộng đồng qua nhiều thế hệ."
    ],
  },
  {
    title: "Kiến trúc Pháp còn sót lại",
    excerpt: "Những biệt thự cổ kính trên phố Phan Đình Phùng, Trần Hưng Đạo kể câu chuyện về một thời kỳ giao thoa văn hoá đặc biệt.",
    tag: "Kiến trúc",
    readTime: "10 phút đọc",
    id: "kien-truc-phap",
    lead: "Những công trình Pháp ở Hà Nội không chỉ là dấu tích thuộc địa, mà còn là lớp nền định hình diện mạo đô thị hiện đại.",
    paragraphs: [
      "Tại các tuyến phố như Trần Hưng Đạo, Lý Thường Kiệt hay Phan Đình Phùng, biệt thự cổ thường có trần cao, cửa chớp lớn và mái ngói dốc để thích nghi với khí hậu nhiệt đới. Cấu trúc này cho thấy quá trình bản địa hóa kiến trúc châu Âu khi đến Hà Nội, nơi thời tiết và nếp sống buộc công trình phải thay đổi.",
      "Nhiều tòa nhà công vụ cũ được chuyển đổi công năng qua nhiều giai đoạn: từ dinh thự, trường học, cơ quan hành chính đến không gian văn hóa. Sự chuyển đổi liên tục giúp công trình không bị bỏ quên, đồng thời tạo ra một lớp lịch sử chồng lên nhau trong cùng một địa điểm.",
      "Thách thức lớn nhất hiện nay là bảo tồn đi đôi với sử dụng hiệu quả. Một ngôi nhà cổ chỉ thực sự sống khi có người ở, có hoạt động, có nguồn lực bảo trì. Vì vậy, mô hình cải tạo thích ứng, giữ mặt đứng và tỷ lệ không gian nhưng nâng cấp hạ tầng bên trong, đang được xem là hướng đi phù hợp.",
      "Đọc kiến trúc Hà Nội cũng là đọc lịch sử thành phố: mỗi ban công sắt uốn, mỗi ô cửa vòm, mỗi hàng cây trước nhà đều nói về cách đô thị này hấp thụ cái mới mà vẫn giữ tinh thần riêng."
    ],
    highlights: [
      "Kiến trúc Pháp tại Hà Nội đã được điều chỉnh để phù hợp khí hậu và đời sống bản địa.",
      "Giá trị bảo tồn nằm ở cả công trình vật thể lẫn ký ức sử dụng của cộng đồng.",
      "Cải tạo thích ứng là phương án cân bằng giữa gìn giữ di sản và nhu cầu hiện đại."
    ],
  },
  {
    id: "ba-dinh-ky-uc",
    title: "Một buổi sáng ở Ba Đình",
    excerpt: "Từ lễ thượng cờ đến hàng cây quanh lăng Bác, khu vực Ba Đình lưu giữ nhiều tầng ký ức của Hà Nội hiện đại.",
    tag: "Lịch sử",
    readTime: "9 phút đọc",
    lead: "Ba Đình là nơi người Hà Nội cảm nhận rõ nhất mối liên hệ giữa nghi lễ quốc gia và nhịp sống thường ngày.",
    paragraphs: [
      "Rạng sáng, quảng trường còn vắng, chỉ có vài nhóm người đi bộ và khách thập phương đứng chờ lễ thượng cờ. Khi nhạc cất lên, không gian trở nên trang nghiêm theo một cách rất tự nhiên. Nghi thức ngắn gọn nhưng tạo cảm giác cộng đồng mạnh mẽ, như một lời nhắc về lịch sử được lặp lại mỗi ngày.",
      "Rời quảng trường, con đường quanh khu di tích Phủ Chủ tịch có tán cây dày và nhịp đi chậm. Nhà sàn, ao cá, những hiện vật sinh hoạt giản dị khiến câu chuyện về lãnh tụ trở nên gần hơn với đời thường. Người xem không chỉ tiếp nhận thông tin lịch sử, mà còn cảm nhận một lối sống tiết chế và kỷ luật.",
      "Khu vực này đồng thời là điểm giao giữa các lớp di sản khác nhau: từ Hoàng thành Thăng Long, Chùa Một Cột đến các bảo tàng lân cận. Chỉ trong vài kilomet, người tham quan có thể đi qua nhiều thời kỳ, từ dấu tích kinh đô xưa đến các cột mốc của thế kỷ XX.",
      "Ba Đình vì thế không chỉ là địa danh chính trị. Đây là một hành trình học lịch sử bằng không gian thật, nơi mỗi bước chân giúp kiến thức trong sách trở thành trải nghiệm cụ thể và có cảm xúc."
    ],
    highlights: [
      "Ba Đình cho thấy cách nghi lễ quốc gia hiện diện trong đời sống đô thị hằng ngày.",
      "Cụm di tích quanh khu vực giúp kết nối nhiều giai đoạn lịch sử chỉ trong một hành trình ngắn.",
      "Trải nghiệm tại chỗ tạo hiệu quả giáo dục lịch sử tốt hơn việc tiếp nhận thông tin rời rạc."
    ],
  },
];

const CulturalStories = () => {
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const activeStory = stories.find((story) => story.id === activeStoryId) ?? null;

  return (
    <section id="stories" className="py-16 md:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-card">
            <img
              src={storyAlleyImg}
              alt="Ngõ nhỏ Hà Nội"
              loading="lazy"
              className="w-full h-64 sm:h-80 lg:h-[480px] object-cover"
              width={1200}
              height={800}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
              <span className="text-accent text-xs font-semibold tracking-widest uppercase">Câu chuyện nổi bật</span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-primary-foreground mt-2">
                Đi tìm Hà Nội trong những con ngõ nhỏ
              </h3>
            </div>
          </div>

          {/* Story list */}
          <div>
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">Câu chuyện văn hoá</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 sm:mb-8">
              Lắng nghe Hà Nội kể chuyện
            </h2>

            <div className="space-y-4 sm:space-y-6">
              {stories.map((story) => (
                <button
                  type="button"
                  onClick={() => setActiveStoryId(story.id)}
                  key={story.id}
                  className="group w-full text-left p-4 sm:p-5 rounded-xl bg-background hover:shadow-card transition-all duration-300 cursor-pointer border border-transparent hover:border-border"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                      {story.tag}
                    </span>
                    <span className="text-xs text-muted-foreground">{story.readTime}</span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1.5">
                    {story.title}
                  </h4>
                  <p className="text-muted-foreground text-sm line-clamp-3">{story.excerpt}</p>
                  <div className="flex items-center gap-1.5 mt-3 text-primary text-sm font-medium opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    Đọc tiếp <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={Boolean(activeStory)} onOpenChange={(open) => !open && setActiveStoryId(null)}>
        <DialogContent className="w-[calc(100vw-1rem)] sm:w-full sm:max-w-3xl max-h-[85vh] overflow-y-auto p-0">
          {activeStory && (
            <article className="p-5 sm:p-6 md:p-8">
              <DialogHeader className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {activeStory.tag}
                  </span>
                  <span className="text-muted-foreground">{activeStory.readTime}</span>
                </div>
                <DialogTitle className="font-display text-xl sm:text-2xl md:text-3xl leading-tight">
                  {activeStory.title}
                </DialogTitle>
                <DialogDescription className="text-base leading-7 text-foreground/80">
                  {activeStory.lead}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm md:text-base leading-7 text-foreground/90">
                {activeStory.paragraphs.map((paragraph, index) => (
                  <p key={`${activeStory.id}-paragraph-${index}`}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border bg-card p-4 sm:p-5">
                <p className="text-primary font-medium text-xs tracking-widest uppercase mb-3">Điểm nhấn câu chuyện</p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                  {activeStory.highlights.map((item, index) => (
                    <li key={`${activeStory.id}-highlight-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CulturalStories;

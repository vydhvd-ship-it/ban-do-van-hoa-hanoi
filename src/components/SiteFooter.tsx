import { Compass, Mail, Phone } from "lucide-react";

const SiteFooter = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/70 py-12 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-6 h-6 text-accent" />
            <span className="font-display text-lg font-semibold text-primary-foreground">Bản đồ văn hoá Hà Nội</span>
          </div>
          <p className="text-sm leading-relaxed">
            Nền tảng bản đồ văn hoá số, giúp bạn khám phá di sản nghìn năm của thủ đô qua trải nghiệm tương tác.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Khám phá</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">Di tích lịch sử</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Bảo tàng</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Đền chùa</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Không gian văn hoá</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Về chúng tôi</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">Giới thiệu</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Đóng góp nội dung</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Điều khoản</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Liên hệ</h4>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@hanoikyuc.vn</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 024 1234 5678</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-primary-foreground/10 mt-10 sm:mt-12 pt-6 text-center sm:text-left text-xs text-primary-foreground/40">
        © 2026 Bản Đồ Văn Hoá Hà Nội. Bản đồ văn hoá số.
      </div>
    </footer>
  );
};

export default SiteFooter;

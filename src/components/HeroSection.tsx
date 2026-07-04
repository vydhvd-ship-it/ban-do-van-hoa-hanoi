import { useNavigate } from "react-router-dom";
import { MapPin, Compass } from "lucide-react";
import heroImage from "@/assets/hero-hanoi.jpg";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative h-screen min-h-[560px] sm:min-h-[620px] flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="Phố cổ Hà Nội lúc hoàng hôn"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsla(20,25%,10%,0.3) 0%, hsla(20,25%,10%,0.65) 100%)" }} />

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 sm:py-5">
        <div className="flex items-center gap-2">
          <Compass className="w-7 h-7 text-accent" />
          <span className="font-display text-lg sm:text-xl font-semibold text-primary-foreground tracking-wide">Bản đồ văn hoá Hà Nội</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-primary-foreground/80">
          <a href="#locations" className="hover:text-accent transition-colors">Khám phá</a>
          <a href="#stories" className="hover:text-accent transition-colors">Câu chuyện</a>
          <a href="#map" className="hover:text-accent transition-colors">Bản đồ</a>
          <button
            onClick={() => navigate("/map")}
            className="bg-gradient-warm px-5 py-2 rounded-full text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Bắt đầu
          </button>
        </div>
        <button
          onClick={() => navigate("/map")}
          className="md:hidden bg-background/15 backdrop-blur px-3.5 py-2 rounded-full text-primary-foreground text-xs font-semibold border border-primary-foreground/25"
        >
          Xem bản đồ
        </button>
      </nav>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl animate-fade-in pt-14 sm:pt-20">
        <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">Bản đồ văn hoá số</p>
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-5 sm:mb-6">
          Khám phá Hà Nội
          <br />
          <span className="text-gradient-warm">qua từng câu chuyện</span>
        </h1>
        <p className="text-primary-foreground/70 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-8 sm:mb-10 font-light">
          Trải nghiệm di sản văn hoá nghìn năm qua bản đồ tương tác, storytelling trực quan và hành trình khám phá cá nhân hoá.
        </p>

        {/* Button */}
        <button 
          onClick={() => navigate("/map")}
          className="w-full sm:w-auto px-7 sm:px-8 py-3 rounded-full bg-gradient-warm text-primary-foreground font-semibold text-base sm:text-lg hover:opacity-90 transition-opacity shadow-lg"
        >
          Khám phá ngay
        </button>

        {/* Highlight */}
        <div className="mt-6 sm:mt-8 mb-6 sm:mb-8">
          <p className="text-accent font-semibold text-sm tracking-wide">✨ Dự án được thực hiện bởi Diệu Vy</p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-8 md:gap-12 mt-8 sm:mt-10 text-primary-foreground/60 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent" />
            <span>120+ địa điểm</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>36 phố cổ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>1000+ năm lịch sử</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center pt-2">
          <div className="w-1 h-2.5 rounded-full bg-primary-foreground/50" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

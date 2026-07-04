import { Landmark, Building2, Church, TreePine } from "lucide-react";

const categories = [
  { id: "all", label: "Tất cả", icon: null },
  { id: "heritage", label: "Di tích lịch sử", icon: Landmark },
  { id: "museum", label: "Bảo tàng", icon: Building2 },
  { id: "temple", label: "Đền chùa", icon: Church },
  { id: "park", label: "Không gian văn hoá", icon: TreePine },
];

interface CategoryFilterProps {
  active: string;
  onChange: (id: string) => void;
}

const CategoryFilter = ({ active, onChange }: CategoryFilterProps) => {

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`category-chip flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm ${active === cat.id ? "active" : ""}`}
        >
          {cat.icon && <cat.icon className="w-4 h-4" />}
          {cat.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

# Hanoi Story Map

> 💡 **Xem thêm:** Hướng dẫn chi tiết cài đặt, cấu hình và chạy thử nghiệm dự án tại tệp [BUILD_GUIDE.md](BUILD_GUIDE.md).

## Tong quan
Ung dung la SPA React + TypeScript, tap trung trinh bay ban do tuong tac va bo suu tap dia diem van hoa/lich su tai Ha Noi. Du lieu hien tai duoc nhung tinh, khong co API backend.

🌐 **Website thực tế:** [bandovanhoahanoi.site](https://bandovanhoahanoi.site)

## Nguon du lieu
- Danh sach dia diem goc va thong tin hien thi duoc khai bao tai [src/data/locations.ts](src/data/locations.ts).
- Hinh anh su dung hon hop: URL tu ben thu ba va tai nguyen noi bo trong thu muc [public/assets](public/assets).
- Ban do su dung Mapbox GL JS voi access token khai bao truc tiep trong [src/pages/Map.tsx](src/pages/Map.tsx) va [src/components/MapPreview.tsx](src/components/MapPreview.tsx).

## Luong du lieu (Data Flow)
1. Du lieu goc trong `locations` duoc lay vao trang chu va trang ban do.
2. Danh sach uu tien duoc tinh boi `orderedLocations`, sau do moi item duoc bo sung truong hien thi qua `enrichDisplayLocation` (anh, nhan danh muc, featured) tai [src/data/locations.ts](src/data/locations.ts).
3. Trang chu ([src/pages/Index.tsx](src/pages/Index.tsx)) gom cac khoi:
	 - Diem den noi bat: [src/components/FeaturedLocations.tsx](src/components/FeaturedLocations.tsx) su dung `DEFAULT_SHOW_COUNT` de gioi han danh sach.
	 - Ban do preview: [src/components/MapPreview.tsx](src/components/MapPreview.tsx) hien thi marker va popup thong tin.
	 - Cau chuyen van hoa: [src/components/CulturalStories.tsx](src/components/CulturalStories.tsx).
4. Trang chi tiet dia diem ([src/pages/LocationDetail.tsx](src/pages/LocationDetail.tsx)) lay `id` tu route, tim trong `locations`, sau do hien thi anh, thong tin co ban va noi dung chi tiet.
5. Trang ban do day du ([src/pages/Map.tsx](src/pages/Map.tsx)) dung `locations` lam du lieu nguon cho marker, danh sach ben trai va popup chi tiet.

## Hien thi va tuong tac
- **The danh sach**: [src/components/LocationCard.tsx](src/components/LocationCard.tsx) hien thi anh, ten, mo ta ngan, gio mo cua va gia ve (neu co). Click de di toi trang chi tiet.
- **Ban do preview**: [src/components/MapPreview.tsx](src/components/MapPreview.tsx) tao marker tu toan bo `locations`, click marker mo popup thong tin nhanh.
- **Ban do day du**: [src/pages/Map.tsx](src/pages/Map.tsx) co sidebar tim kiem, loc theo danh muc, va popup chi tiet co thu vien anh.
- **Trang chi tiet**: [src/pages/LocationDetail.tsx](src/pages/LocationDetail.tsx) tach doan theo blank line, hien thi thong tin, anh cuon, va nut "Chi duong".

## Tim kiem va loc
- Tren trang ban do, bo loc theo danh muc va o tim kiem dang lam viec voi `locations` (loc theo `name`, `description`, `address`). Logic nam trong [src/pages/Map.tsx](src/pages/Map.tsx).
- Bo chip danh muc tren trang chu la UI hien tai chua ket noi logic loc (chi doi trang thai local) trong [src/components/CategoryFilter.tsx](src/components/CategoryFilter.tsx).

## Dieu huong
- Cac route chinh duoc khai bao trong [src/App.tsx](src/App.tsx):
	- `/` trang chu
	- `/map` va `/maps` trang ban do
	- `/location/:id` trang chi tiet
- Tu trang chi tiet, nut "Chi duong" dieu huong ve `/maps?location={id}` de focus vao dia diem tren ban do.

## Ghi chu ky thuat
- Du lieu hien tai la static; neu can tuong lai co the thay bang API hoac file JSON ngoai.
- Mapbox token dang hard-code; neu deploy cong khai nen chuyen sang bien moi truong.

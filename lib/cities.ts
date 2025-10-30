// Mapping giữa tên tiếng Việt và tiếng Anh cho các thành phố
export const CITY_MAPPING = {
  Hanoi: "Hà Nội",
  "Ho Chi Minh City": "TP. Hồ Chí Minh",
  "Da Nang": "Đà Nẵng",
  "Hai Phong": "Hải Phòng",
  "Can Tho": "Cần Thơ",
  Hue: "Huế",
  "Nha Trang": "Nha Trang",
  "Quang Ninh": "Quảng Ninh",
  "Bac Ninh": "Bắc Ninh",
  "Hai Duong": "Hải Dương",
  "Thai Nguyen": "Thái Nguyên",
  "Bac Giang": "Bắc Giang",
  "Vinh Phuc": "Vĩnh Phúc",
  "Phu Tho": "Phú Thọ",
  "Hoa Binh": "Hòa Bình",
  "Ha Nam": "Hà Nam",
  "Nam Dinh": "Nam Định",
  "Ninh Binh": "Ninh Bình",
  "Thanh Hoa": "Thanh Hóa",
  "Nghe An": "Nghệ An",
  "Ha Tinh": "Hà Tĩnh",
  "Quang Binh": "Quảng Bình",
  "Quang Tri": "Quảng Trị",
  "Thua Thien Hue": "Thừa Thiên Huế",
  "Quang Nam": "Quảng Nam",
  "Quang Ngai": "Quảng Ngãi",
  "Binh Dinh": "Bình Định",
  "Phu Yen": "Phú Yên",
  "Khanh Hoa": "Khánh Hòa",
  "Ninh Thuan": "Ninh Thuận",
  "Binh Thuan": "Bình Thuận",
  "Dong Nai": "Đồng Nai",
  "Ba Ria Vung Tau": "Bà Rịa - Vũng Tàu",
  "Long An": "Long An",
  "Tien Giang": "Tiền Giang",
  "Ben Tre": "Bến Tre",
  "Tra Vinh": "Trà Vinh",
  "Vinh Long": "Vĩnh Long",
  "Dong Thap": "Đồng Tháp",
  "An Giang": "An Giang",
  "Kien Giang": "Kiên Giang",
  "Ca Mau": "Cà Mau",
  "Soc Trang": "Sóc Trăng",
  "Bac Lieu": "Bạc Liêu",
  "Lam Dong": "Lâm Đồng",
  "Dak Lak": "Đắk Lắk",
  "Dak Nong": "Đắk Nông",
  "Gia Lai": "Gia Lai",
  "Kon Tum": "Kon Tum",
};

// Danh sách các thành phố Việt Nam mặc định
export const DEFAULT_CITIES_EN = [
  "Hanoi",
  "Da Nang",
  "Can Tho",
  "Thuong Hai",
  "Quang Binh",
];

// Hàm để lấy tên tiếng Việt từ tên tiếng Anh
export const getVietnameseName = (englishName: string): string => {
  return CITY_MAPPING[englishName as keyof typeof CITY_MAPPING] || englishName;
};

// Hàm để lấy tên tiếng Anh từ tên tiếng Việt
export const getEnglishName = (vietnameseName: string): string => {
  const entry = Object.entries(CITY_MAPPING).find(
    ([_, vi]) => vi === vietnameseName
  );
  return entry ? entry[0] : vietnameseName;
};

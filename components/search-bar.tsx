"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getEnglishName } from "@/lib/cities";

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

// Danh sách các thành phố Việt Nam với tên tiếng Anh
const VIETNAM_CITIES = [
  { name: "Hà Nội", en: "Hanoi" },
  { name: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" },
  { name: "Đà Nẵng", en: "Da Nang" },
  { name: "Hải Phòng", en: "Hai Phong" },
  { name: "Cần Thơ", en: "Can Tho" },
  { name: "Huế", en: "Hue" },
  { name: "Nha Trang", en: "Nha Trang" },
  { name: "Quảng Ninh", en: "Quang Ninh" },
  { name: "Bắc Ninh", en: "Bac Ninh" },
  { name: "Hải Dương", en: "Hai Duong" },
  { name: "Thái Nguyên", en: "Thai Nguyen" },
  { name: "Bắc Giang", en: "Bac Giang" },
  { name: "Vĩnh Phúc", en: "Vinh Phuc" },
  { name: "Phú Thọ", en: "Phu Tho" },
  { name: "Hòa Bình", en: "Hoa Binh" },
  { name: "Hà Nam", en: "Ha Nam" },
  { name: "Nam Định", en: "Nam Dinh" },
  { name: "Ninh Bình", en: "Ninh Binh" },
  { name: "Thanh Hóa", en: "Thanh Hoa" },
  { name: "Nghệ An", en: "Nghe An" },
  { name: "Hà Tĩnh", en: "Ha Tinh" },
  { name: "Quảng Bình", en: "Quang Binh" },
  { name: "Quảng Trị", en: "Quang Tri" },
  { name: "Thừa Thiên Huế", en: "Thua Thien Hue" },
  { name: "Quảng Nam", en: "Quang Nam" },
  { name: "Quảng Ngãi", en: "Quang Ngai" },
  { name: "Bình Định", en: "Binh Dinh" },
  { name: "Phú Yên", en: "Phu Yen" },
  { name: "Khánh Hòa", en: "Khanh Hoa" },
  { name: "Ninh Thuận", en: "Ninh Thuan" },
  { name: "Bình Thuận", en: "Binh Thuan" },
  { name: "Đồng Nai", en: "Dong Nai" },
  { name: "Bà Rịa - Vũng Tàu", en: "Ba Ria Vung Tau" },
  { name: "Long An", en: "Long An" },
  { name: "Tiền Giang", en: "Tien Giang" },
  { name: "Bến Tre", en: "Ben Tre" },
  { name: "Trà Vinh", en: "Tra Vinh" },
  { name: "Vĩnh Long", en: "Vinh Long" },
  { name: "Đồng Tháp", en: "Dong Thap" },
  { name: "An Giang", en: "An Giang" },
  { name: "Kiên Giang", en: "Kien Giang" },
  { name: "Cà Mau", en: "Ca Mau" },
  { name: "Sóc Trăng", en: "Soc Trang" },
  { name: "Bạc Liêu", en: "Bac Lieu" },
  { name: "Lâm Đồng", en: "Lam Dong" },
  { name: "Đắk Lắk", en: "Dak Lak" },
  { name: "Đắk Nông", en: "Dak Nong" },
  { name: "Gia Lai", en: "Gia Lai" },
  { name: "Kon Tum", en: "Kon Tum" },
];

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<typeof VIETNAM_CITIES>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (input.trim().length > 0) {
      const filtered = VIETNAM_CITIES.filter(
        (city) =>
          city.name.toLowerCase().includes(input.toLowerCase()) ||
          city.en.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [input]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      const englishCityName = getEnglishName(input.trim());
      onSearch(englishCityName);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (city: (typeof VIETNAM_CITIES)[0]) => {
    setInput(city.en);
    onSearch(city.en);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setInput("");
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-2 max-w-md mx-auto">
        <div className="flex-1 relative" ref={suggestionsRef}>
          <div className="relative">
            <Input
              type="text"
              placeholder="Nhập tên thành phố..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() =>
                input.trim().length > 0 && setShowSuggestions(true)
              }
              className="w-full px-4 py-3 pr-10 rounded-lg bg-white/90 backdrop-blur border-0 focus:ring-2 focus:ring-blue-300"
              disabled={loading}
              autoComplete="off"
            />
            {input && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 -translate-y-1/3">
                <X size={20} />
              </button>
            )}
            {!input && (
              <Search
                className="absolute right-3 top-3.5 text-gray-400 -translate-y-1/3"
                size={20}
              />
            )}
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white/95 backdrop-blur border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
              {suggestions.map((city) => (
                <button
                  key={city.en}
                  type="button"
                  onClick={() => handleSelectSuggestion(city)}
                  className="w-full text-left px-4 py-2 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0">
                  <div className="font-medium text-gray-900">{city.name}</div>
                  <div className="text-sm text-gray-500">{city.en}</div>
                </button>
              ))}
            </div>
          )}

          {showSuggestions &&
            input.trim().length > 0 &&
            suggestions.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white/95 backdrop-blur border border-gray-200 rounded-lg shadow-lg z-50 p-4 text-center text-gray-500">
                Không tìm thấy thành phố
              </div>
            )}
        </div>
        <Button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-lg disabled:opacity-50">
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
}

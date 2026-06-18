// DESTINATION DATA (13 STUNNING KOREAN DESTINATIONS WITH VIETNAMESE & KOREAN LOCALIZATION)
const destinations = [
  {
    id: 1,
    region: "history",
    image: "assets/gyeongbokgung.png",
    badge: {
      vi: "Lịch sử",
      ko: "역사"
    },
    title: {
      vi: "Cung điện Gyeongbokgung",
      ko: "경복궁"
    },
    imageCaption: {
      vi: "Hoàng điện cổ kính Gyeongbokgung rực rỡ sắc thu",
      ko: "단풍으로 물든 고풍스러운 경복궁의 가을 풍경"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Cung điện lớn và đẹp nhất Seoul, nơi bạn có thể thuê đồ Hanbok để chụp ảnh.",
      ko: "서울에서 가장 크고 아름다운 궁전으로, 한복을 대여해 추억을 남길 수 있습니다."
    },
    description: {
      vi: "Cung điện Gyeongbokgung (Cảnh Phúc Cung) là biểu tượng lịch sử và văn hóa vĩ đại của Hàn Quốc. Được xây dựng lần đầu tiên vào năm 1395, đây là cung điện lớn nhất trong năm đại cung điện của vương triều Joseon. Nổi bật với lối kiến trúc truyền thống hài hòa với thiên nhiên xung quanh, nơi đây sở hữu những khu vườn thượng uyển tuyệt đẹp, hồ sen tĩnh lặng phản chiếu hình bóng các gian điện cổ kính. Du khách đến đây thường thuê trang phục Hanbok truyền thống để được miễn phí vé vào cổng và ghi lại những bức hình lưu niệm tuyệt đẹp giữa không gian cổ kính.",
      ko: "경복궁은 한국의 가장 위대하고 역사적인 상징 중 하나입니다. 1395년에 창건된 조선 왕조의 법궁(으뜸 궁궐)으로, 자연 경관과 조화를 이루는 한국 전통 건축의 미를 보여줍니다. 아름다운 후원과 경회루 등 정자와 연못이 대표적인 볼거리입니다. 많은 관광객이 한복을 대여해 무료입장 혜택을 누리며 옛 정취 가득한 궁궐에서 인생 사진을 남깁니다."
    },
    season: {
      vi: "Quanh năm (Đẹp nhất vào mùa xuân và mùa thu)",
      ko: "사계절 내내 (봄과 가을이 가장 아름다움)"
    },
    entryFee: {
      vi: "3,000 KRW (Miễn phí nếu mặc Hanbok)",
      ko: "3,000원 (한복 착용 시 무료)"
    },
    hours: {
      vi: "09:00 - 17:00 (Đóng cửa vào thứ Ba hàng tuần)",
      ko: "09:00 - 17:00 (매주 화요일 휴무)"
    },
    subLocations: [
      {
        name: {
          vi: "Điện Cần Chính (Geonjeongjeon)",
          ko: "근정전 (Geonjeongjeon)"
        },
        desc: {
          vi: "Điện chính nơi nhà vua thiết triều và tiếp đón các sứ thần ngoại giao.",
          ko: "왕이 공식 조회를 주재하고 외국 사신을 맞이하던 정전."
        }
      },
      {
        name: {
          vi: "Lầu Khánh Hội (Gyeonghoeru)",
          ko: "경회루 (Gyeonghoeru)"
        },
        desc: {
          vi: "Ngôi lầu hai tầng uy nghi nằm giữa hồ nước nhân tạo, nơi diễn ra các yến tiệc hoàng gia.",
          ko: "연못 위에 우뚝 솟은 누각으로 왕실 연회가 열리던 곳."
        }
      },
      {
        name: {
          vi: "Đình Hương Viễn (Hyangwonjeong)",
          ko: "향원정 (Hyangwonjeong)"
        },
        desc: {
          vi: "Gian đình lục giác thơ mộng nằm giữa hồ sen tĩnh lặng ở hậu cung.",
          ko: "후원의 아름다운 연못 위에 세워진 육각형 정자."
        }
      },
      {
        name: {
          vi: "Cổng Quảng Hòa (Gwanghwamun)",
          ko: "광화문 (Gwanghwamun)"
        },
        desc: {
          vi: "Cổng chính phía Nam của cung điện, biểu tượng uy nghi bảo vệ hoàng cung.",
          ko: "궁궐의 남쪽 정문이자 경복궁의 상징."
        }
      }
    ]
  },
  {
    id: 2,
    region: "history",
    image: "assets/bukchon.png",
    badge: {
      vi: "Truyền thống",
      ko: "전통"
    },
    title: {
      vi: "Làng Cổ Bukchon Hanok",
      ko: "북촌 한옥마을"
    },
    imageCaption: {
      vi: "Con ngõ nhỏ quanh co với nếp nhà Hanok cổ",
      ko: "전통 한옥 주택이 늘어선 고풍스러운 북촌 골목길"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Khu làng truyền thống được bảo tồn nguyên vẹn với những con hẻm nhỏ và kiến trúc nhà gỗ cổ.",
      ko: "전통 한옥들이 잘 보존되어 있는 아기자기한 골목길과 역사적인 목조 주택 지구입니다."
    },
    description: {
      vi: "Nằm kẹp giữa Cung điện Gyeongbokgung và Cung điện Changdeokgung, làng cổ Bukchon Hanok là nơi thời gian như ngừng lại giữa lòng thủ đô Seoul hiện đại. Ngôi làng lưu giữ hơn 900 ngôi nhà truyền thống (Hanok) bằng gỗ và đất sét đặc trưng của giới quý tộc thời Joseon. Đi dạo qua những con ngõ dốc nhỏ uốn lượn, bạn sẽ cảm nhận được hơi thở văn hóa cổ xưa, khám phá các trà quán truyền thống, xưởng thủ công mỹ nghệ và chụp những bức hình tuyệt đẹp trong trang phục Hanbok truyền thống.",
      ko: "경복궁과 Changdeokgung 사이에 위치한 북촌 한옥마을은 현대적인 서울 도심 속에서 시간이 멈춘 듯한 느낌을 줍니다. 조선 시대 양반들이 거주하던 900여 채의 전통 목조 주택(한옥)이 보존되어 있어 고풍스러운 분위기를 자아냅니다. 경사지 골목길을 걸으며 전통 찻집, 공방을 체험하고 전통 한복을 입고 추억을 남기기 좋습니다."
    },
    season: {
      vi: "Mùa xuân & Mùa thu",
      ko: "봄 & 가을"
    },
    entryFee: {
      vi: "Miễn phí (Yêu cầu đi nhẹ nói khẽ)",
      ko: "무료 (주민 거주 지역이므로 조용히 관람 요망)"
    },
    hours: {
      vi: "09:00 - 17:00",
      ko: "09:00 - 17:00"
    },
    subLocations: [
      {
        name: {
          vi: "Con dốc Bukchon",
          ko: "북촌로 골목길"
        },
        desc: {
          vi: "Đường dốc lát đá cổ kính nổi tiếng với góc chụp nhìn thẳng ra những tòa nhà cao tầng Seoul.",
          ko: "서울의 현대적 빌딩 숲과 대비되는 골목길 포토존."
        }
      },
      {
        name: {
          vi: "Trung tâm văn hóa Bukchon",
          ko: "북촌문화센터"
        },
        desc: {
          vi: "Nơi trải nghiệm trà đạo và làm đồ thủ công mỹ nghệ truyền thống.",
          ko: "다도 체험 및 전통 공예 체험을 할 수 있는 공간."
        }
      }
    ]
  },
  {
    id: 3,
    region: "history",
    image: "assets/gwanghwamun.png",
    badge: {
      vi: "Lịch sử",
      ko: "역사"
    },
    title: {
      vi: "Quảng trường Gwanghwamun",
      ko: "광화문 광장"
    },
    imageCaption: {
      vi: "Tượng đồng Vua Sejong tại trung tâm quảng trường",
      ko: "광장 중심에 서 있는 웅장한 세종대왕 동상"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Trái tim của thủ đô, nơi có bức tượng Vua Sejong vĩ đại và tầm nhìn tuyệt đẹp ra núi Bugaksan.",
      ko: "서울의 심장부로 세종대왕 동상과 북악산의 아름다운 조망을 감상할 수 있는 광장입니다."
    },
    description: {
      vi: "Quảng trường Gwanghwamun là không gian văn hóa cộng đồng và lịch sử lớn nhất ở trung tâm Seoul. Nơi đây nổi tiếng với bức tượng đồng khổng lồ của Vua Sejong Vĩ Đại - người sáng lập ra bảng chữ cái tiếng Hàn Hangeul, và tượng Tướng quan Yi Sun-shin anh hùng. Quảng trường hướng thẳng về phía cổng chính Gwanghwamun của cung điện Gyeongbokgung, phía sau là đỉnh núi Bukhansan/Bugaksan hùng vĩ, tạo nên một góc nhìn giao thoa độc đáo giữa lịch sử, thiên nhiên và đô thị hiện đại.",
      ko: "광화문 광장은 서울 중심부에 있는 역사와 문화가 살아 숨 쉬는 공간입니다. 한글을 창제하신 세종대왕의 거대한 청동 동상과 이순신 장군의 동상이 광장을 굳건히 지키고 있습니다. 경복궁의 남문인 광화문과 마주 보고 있으며, 뒤편으로는 웅장한 북악산이 한눈에 들어와 역사와 자연, 현대 도시가 어우러진 독특한 풍경을 자랑합니다."
    },
    season: {
      vi: "Quanh năm (Đẹp nhất lúc hoàng hôn và lên đèn buổi tối)",
      ko: "사계절 내내 (해 질 녘과 야경이 특히 아름다움)"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Tự do 24/7",
      ko: "24시간 개방"
    },
    subLocations: [
      {
        name: {
          vi: "Tượng Vua Sejong vĩ đại",
          ko: "세종대왕 동상"
        },
        desc: {
          vi: "Bức tượng đồng uy nghi của người sáng tạo ra chữ viết Hangeul.",
          ko: "한글을 만드신 왕의 위엄 있는 청동 동상."
        }
      },
      {
        name: {
          vi: "Tượng Tướng quan Yi Sun-shin",
          ko: "이순신 장군 동상"
        },
        desc: {
          vi: "Vị anh hùng hải quân cùng đài phun nước nhạc nước sinh động dưới chân tượng.",
          ko: "분수가 시원하게 뿜어져 나오는 이순신 장군 동상과 수변 공간."
        }
      },
      {
        name: {
          vi: "Triển lãm ngầm Câu chuyện Vua Sejong",
          ko: "세종이야기 전시관"
        },
        desc: {
          vi: "Không gian trưng bày lịch sử hiện đại nằm ngay dưới lòng đất của quảng trường.",
          ko: "광장 지하에 위치한 세종대왕 및 충무공 이순신 역사 전시관."
        }
      }
    ]
  },
  {
    id: 4,
    region: "nature",
    image: "assets/n_seoul_tower.png",
    badge: {
      vi: "Thắng cảnh",
      ko: "명소"
    },
    title: {
      vi: "Tháp Namsan (N Seoul Tower)",
      ko: "N서울타워 (남산타워)"
    },
    imageCaption: {
      vi: "Toàn cảnh tháp Namsan lung linh sắc màu về đêm",
      ko: "서울 시내 야경을 밝히는 형형색색의 N서울타워"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Điểm ngắm toàn cảnh thành phố đẹp nhất từ trên cao, đặc biệt lãng mạn vào ban đêm.",
      ko: "서울 시내를 한눈에 조망할 수 있는 가장 전망 좋은 곳으로, 밤에 đặc biệt 로맨틱합니다."
    },
    description: {
      vi: "Tháp N Seoul nằm trên đỉnh núi Namsan ở trung tâm thủ đô. Nơi đây là điểm đến lãng mạn bậc nhất dành cho các cặp đôi với hàng ngàn 'ổ khóa tình yêu' rực rỡ sắc màu được móc trên sân thượng. Từ đài quan sát của tháp, bạn có thể phóng tầm mắt ngắm nhìn toàn cảnh thành phố Seoul sầm uất lấp lánh dưới những ánh đèn neon huyền ảo khi đêm về. Đường lên tháp đi qua công viên Namsan với những cung đường rợp bóng cây xanh mát lành.",
      ko: "서울 중심부의 남산 꼭대기에 솟아 있는 N서울타워는 전 세계 연인들이 사랑의 자물쇠를 걸어두는 대표적인 로맨틱 명소입니다. 타워 전망대에서는 밤이 되면 화려한 네온사인으로 빛나는 서울의 역동적인 파노라마 야경을 감상할 수 있습니다. 타워로 올라가는 길은 사계절 아름다운 숲길인 남산공원을 지나며 산책하기에 아주 좋습니다."
    },
    season: {
      vi: "Mùa thu & Mùa đông (Đặc biệt có tuyết rơi)",
      ko: "가을 & 겨울 (특히 눈 내리는 날 추천)"
    },
    entryFee: {
      vi: "16,000 KRW (Vé đài quan sát)",
      ko: "16,000원 (전망대 입장권 기준)"
    },
    hours: {
      vi: "10:00 - 23:00",
      ko: "10:00 - 23:00"
    },
    subLocations: [
      {
        name: {
          vi: "Sân thượng khóa tình yêu",
          ko: "사랑의 열쇠 광장"
        },
        desc: {
          vi: "Nơi treo hàng vạn chiếc khóa rực rỡ sắc màu tượng trưng cho tình yêu vĩnh cửu.",
          ko: "영원한 사랑을 약속하며 수많은 자물쇠를 걸어두는 야외 테라스."
        }
      },
      {
        name: {
          vi: "Đài quan sát 360 độ",
          ko: "360도 전망대"
        },
        desc: {
          vi: "Nơi ngắm nhìn toàn cảnh thủ đô Seoul nhấp nhô ánh đèn từ trên cao.",
          ko: "도심 속 빌딩 숲과 남산의 자연을 한눈에 담을 수 있는 타워 꼭대기 전망 공간."
        }
      }
    ]
  },
  {
    id: 5,
    region: "nature",
    image: "assets/han_river.png",
    badge: {
      vi: "Thiên nhiên",
      ko: "자연"
    },
    title: {
      vi: "Sông Hàn (Hangang)",
      ko: "한강"
    },
    imageCaption: {
      vi: "Ánh hoàng hôn phản chiếu lãng mạn trên dòng sông Hàn",
      ko: "한강의 물결을 아름답게 물들이는 저녁 노을"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Trải nghiệm đạp xe dọc bờ sông hoặc thưởng ngoạn cảnh sắc trên du thuyền.",
      ko: "강변을 따라 자전거를 타거나 유람선에서 여유롭게 일몰을 즐기는 한강 코스입니다."
    },
    description: {
      vi: "Sông Hàn là dòng sông chảy qua trung tâm thủ đô Seoul và là huyết mạch tinh thần của người dân thành phố. Trọc dọc bờ sông là hàng loạt các công viên ven sông (Hangang Park) tuyệt đẹp, nơi người dân địa phương và du khách tụ tập để dã ngoại, ăn mì ăn liền nấu tại chỗ, đạp xe dọc các làn đường chuyên dụng. Trải nghiệm tuyệt vời nhất tại đây là lên du thuyền ngắm hoàng hôn và ngắm nhìn những cây cầu lung linh lên đèn khi thành phố chìm vào bóng tối.",
      ko: "한강은 서울의 도심을 관통하며 흐르는 강으로, 서울 시민들의 일상과 휴식을 책임지는 쉼터입니다. 강을 따라 잘 정비된 한강공원은 피크닉, 즉석 라면 끓여 먹기, 자전거 타기 등 도심 속 야외 활동을 즐기기에 완벽합니다. 특히 해 질 녘 유람선을 타거나 강변에서 맥주를 마시며 반짝이는 대교들의 야경을 구경하는 경험은 잊지 못할 추억을 선사합니다."
    },
    season: {
      vi: "Mùa xuân & Mùa thu (Thời tiết mát mẻ thích hợp dã ngoại)",
      ko: "봄 & 가을 (피크닉하기 가장 좋은 시원한 날씨)"
    },
    entryFee: {
      vi: "Miễn phí (Vé du thuyền từ 15,000 KRW)",
      ko: "무료 (유람선 요금은 15,000원부터)"
    },
    hours: {
      vi: "Mở cửa quanh năm 24/7",
      ko: "24시간 상시 개방"
    },
    subLocations: [
      {
        name: {
          vi: "Công viên sông Hàn Yeouido",
          ko: "여의도 한강공원"
        },
        desc: {
          vi: "Điểm dã ngoại hot nhất, có hồ bơi ngoài trời và lễ hội hoa anh đào mùa xuân.",
          ko: "피크닉의 성지이자 봄철 벚꽃 축제가 열리는 가장 인기 있는 한강공원."
        }
      },
      {
        name: {
          vi: "Du thuyền Hangang E-Land Cruise",
          ko: "이랜드 크루즈"
        },
        desc: {
          vi: "Thưởng ngoạn cảnh quan sông nước lung linh cùng âm nhạc lãng mạn.",
          ko: "감미로운 음악과 함께 아름다운 서울 야경을 감상하는 한강 유람선 체험."
        }
      }
    ]
  },
  {
    id: 6,
    region: "nature",
    image: "assets/seoul_forest.png",
    badge: {
      vi: "Thiên nhiên",
      ko: "자연"
    },
    title: {
      vi: "Rừng Seoul (Seoul Forest)",
      ko: "서울숲"
    },
    imageCaption: {
      vi: "Con đường ngập tràn sắc vàng của lá bạch quả",
      ko: "황금빛 은행나무 잎으로 덮인 아름다운 서울숲 산책길"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Mảng xanh rộng lớn với công viên sinh thái, điểm chụp ảnh tuyệt đẹp vào cả đóng vai trò chính.",
      ko: "자연 생태 숲과 조각 공원이 어우러진 넓은 녹지 공간으로 가을과 봄에 출사지로 유명합니다."
    },
    description: {
      vi: "Rừng Seoul trước đây từng là khu săn bắn của hoàng gia, sau đó được cải tạo thành một công viên sinh thái rộng lớn giống như Central Park của Seoul. Nơi đây gồm 5 khu công viên chủ đề riêng biệt bao gồm Công viên Nghệ thuật Văn hóa, Công viên Sinh thái Trải nghiệm (nơi bạn có thể ngắm và cho hươu ăn), và Vườn Thực vật. Đây là địa điểm check-in cực kỳ nổi tiếng vào mùa xuân với rừng hoa đào rực hồng và mùa thu với những hàng cây bạch quả rực sắc vàng kim óng ả.",
      ko: "서울숲은 과거 왕실의 사냥터였던 곳을 울창한 생태 공원으로 재조성한 서울의 센트럴 파크 같은 공간입니다. 문화예술공원, 생태숲(꽃사슴 방사장), 습지생태원 등 5개의 테마 공원으로 나뉘어 있습니다. 봄에는 분홍빛 벚꽃 터널, 가을에는 샛노랗게 물든 은행나무 길이 장관을 이루어 사진 촬영 명소로 아주 유명합니다."
    },
    season: {
      vi: "Mùa thu (Lá phong & bạch quả) & Mùa xuân (Hoa anh đào)",
      ko: "가을 (단풍 & 은행) 및 봄 (벚꽃 시즌)"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Mở cửa quanh năm (24/7)",
      ko: "24시간 연중무휴 (일부 시설 제외)"
    },
    subLocations: [
      {
        name: {
          vi: "Đường mòn rừng Ginkgo",
          ko: "은행나무 길"
        },
        desc: {
          vi: "Hàng cây bạch quả cao vút nhuộm vàng rực rỡ cả góc trời vào mùa thu.",
          ko: "가을이 되면 하늘을 향해 높이 솟은 은행나무들이 노란 양탄자를 까는 숲길."
        }
      },
      {
        name: {
          vi: "Khu nuôi dưỡng hươu sao",
          ko: "꽃사슴 방사장"
        },
        desc: {
          vi: "Nơi du khách có thể mua thức ăn và tương tác trực tiếp với những chú hươu sao hiền lành.",
          ko: "관람객이 먹이를 사서 꽃사슴들에게 직접 주며 교감할 수 있는 체험 공간."
        }
      }
    ]
  },
  {
    id: 7,
    region: "nature",
    image: "assets/banpo_bridge.png",
    badge: {
      vi: "Thắng cảnh",
      ko: "명소"
    },
    title: {
      vi: "Cầu Banpo (Cầu Bán Phố)",
      ko: "반포대교"
    },
    imageCaption: {
      vi: "Màn trình diễn nhạc nước cầu vồng trên cầu Banpo",
      ko: "형형색색의 오색 무지개 빛깔로 물을 뿜어내는 달빛무지개분수"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Nơi có màn trình diễn ánh sáng và đài phun nước cầu vồng dài nhất thế giới về đêm.",
      ko: "밤이 되면 화려한 무지개 빛깔로 물줄기를 뿜어내는 세계에서 가장 긴 분수 교량입니다."
    },
    description: {
      vi: "Cầu Banpo bắc qua sông Hàn nổi tiếng toàn cầu với Đài phun nước Cầu vồng Ánh trăng (Moonlight Rainbow Fountain). Đây là đài phun nước trên cầu dài nhất thế giới được ghi danh vào Sách Kỷ lục Guinness. Với 380 vòi phun nước dọc hai bên cầu phun nước trực tiếp từ sông Hàn ra xa 43 mét, kết hợp với hệ thống đèn LED đa sắc màu chuyển động theo giai điệu âm nhạc, màn trình diễn nhạc nước này mang đến một bữa tiệc thị giác và thính giác vô cùng sống động bên bờ sông Hàn về đêm.",
      ko: "한강을 가로지르는 반포대교는 밤이 되면 세계 최장 교량 분수로 기네스북에 등재된 '달빛무지개분수'로 변신합니다. 대교 양옆으로 설치된 380여 개의 노즐에서 한강 물을 뿜어내며, 화려한 LED 조명과 감미로운 음악이 조화를 이루어 밤하늘을 아름답게 수놓습니다. 시원한 강바람을 맞으며 야경과 분수 쇼를 감상하기에 최고의 명소입니다."
    },
    season: {
      vi: "Tháng 4 đến Tháng 10 hàng năm (Tạm ngưng vào mùa đông)",
      ko: "매년 4월 ~ 10월 운영 (겨울철 및 악천후 시 중단)"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Các khung giờ phun nước: 12:00, 19:30, 20:00, 20:30, 21:00 (mỗi lượt 20 phút)",
      ko: "분수 가동 시간: 12:00, 19:30, 20:00, 20:30, 21:00 (회당 20분씩 작동)"
    },
    subLocations: [
      {
        name: {
          vi: "Đài phun nước ánh trăng Moonlight Rainbow Fountain",
          ko: "달빛무지개분수"
        },
        desc: {
          vi: "Đài phun nước ánh sáng dài nhất thế giới với các sắc cầu vồng truyền động đẹp mắt.",
          ko: "감미로운 음악에 맞춰 춤추는 세계에서 가장 긴 조명 분수 쇼."
        }
      },
      {
        name: {
          vi: "Đảo nhân tạo Seavit Seom",
          ko: "세빛섬"
        },
        desc: {
          vi: "Cụm 3 đảo nhân tạo nổi phát sáng lộng lẫy ngay cạnh cầu, nơi có nhà hàng và khu giải trí.",
          ko: "물 위에 띄워진 세 개의 빛나는 인공섬으로 내부에는 카페, 레스토랑이 마련되어 있음."
        }
      }
    ]
  },
  {
    id: 8,
    region: "modern",
    image: "assets/ddp.png",
    badge: {
      vi: "Kiến trúc",
      ko: "건축"
    },
    title: {
      vi: "Dongdaemun Design Plaza (DDP)",
      ko: "동대문디자인플라자 (DDP)"
    },
    imageCaption: {
      vi: "Kiến trúc uốn lượn phong cách tương lai độc đáo của DDP",
      ko: "동대문의 밤을 수놓는 DDP의 유려한 미래형 곡선 건축 라인"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Công trình kiến trúc tương lai độc đáo, thường xuyên diễn ra các tuần lễ thời trang và triển lãm nghệ thuật.",
      ko: "패션 위크와 예술 전시가 열리는 혁신적인 미래형 곡선 비정형 건축물입니다."
    },
    description: {
      vi: "Dongdaemun Design Plaza (DDP) là một kiệt tác kiến trúc phi đối xứng theo phong cách tương lai (futuristic) được thiết kế bởi nữ kiến trúc sư huyền thoại Zaha Hadid. Tòa nhà trông tựa như một chiếc tàu vũ trụ khổng lồ bằng nhôm và bê tông uốn lượn mềm mại giữa lòng thủ đô. DDP là trung tâm sáng tạo nghệ thuật, văn hóa và thời trang hàng đầu Hàn Quốc, nơi thường niên tổ chức Seoul Fashion Week, các triển lãm nghệ thuật đẳng cấp thế giới và khu vườn hoa LED phát sáng lãng mạn ban đêm.",
      ko: "세계적인 건축가 자하 하디드가 설계한 DDP(동대문디자인플라자)는 미래지향적인 곡선미를 지닌 건축 걸작입니다. 알루미늄 패널과 콘크리트가 조화를 이루어 우주선이 내려앉은 듯한 신비로운 느낌을 줍니다. 서울 패션위크 등 대형 패션 행사, 세계적인 현대미술 전시가 연중 개최되며 밤이 되면 건물 외벽에 아름다운 LED 라이팅 쇼가 펼쳐집니다."
    },
    season: {
      vi: "Quanh năm",
      ko: "사계절 내내"
    },
    entryFee: {
      vi: "Miễn phí vào khu vực chung (Có phí khi xem một số triển lãm đặc biệt)",
      ko: "외부 구역 무료 (특정 기획 전시는 입장료 있음)"
    },
    hours: {
      vi: "10:00 - 19:00 (Không gian bên ngoài mở 24/7)",
      ko: "10:00 - 19:00 (외부 광장 구역은 24시간 연중무휴)"
    },
    subLocations: [
      {
        name: {
          vi: "Khu vườn hoa hồng LED",
          ko: "LED 장미정원"
        },
        desc: {
          vi: "Hàng ngàn đóa hoa hồng điện tử phát sáng lung linh huyền ảo trong đêm.",
          ko: "밤이 되면 수만 송이의 전자 장미가 하얗게 불을 밝히던 낭만적인 포토존."
        }
      },
      {
        name: {
          vi: "Bảo tàng Thiết kế DDP",
          ko: "DDP 디자인박물관"
        },
        desc: {
          vi: "Nơi trưng bày các xu hướng và ý tưởng nghệ thuật tương lai đột phá.",
          ko: "최신 글로벌 아트와 첨단 디자인 트렌드를 선보이는 전시관."
        }
      }
    ]
  },
  {
    id: 9,
    region: "modern",
    image: "assets/myeongdong.png",
    badge: {
      vi: "Sống động",
      ko: "활기찬"
    },
    title: {
      vi: "Khu phố Myeongdong & Hongdae",
      ko: "명동 & 홍대 거리"
    },
    imageCaption: {
      vi: "Đường phố nhộn nhịp ánh đèn neon mua sắm",
      ko: "네온사인 조명으로 불야성을 이루는 명동의 화려한 거리"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Trung tâm mua sắm, ẩm thực đường phố sầm uất và nhịp sống trẻ về đêm.",
      ko: "쇼핑과 다양한 길거리 음식, 활기찬 젊음 và 밤문화의 중심지입니다."
    },
    description: {
      vi: "Khu phố Myeongdong và Hongdae đại diện cho hai cá tính độc đáo của nhịp sống hiện đại Seoul. Myeongdong là 'thánh địa mua sắm' sầm uất hội tụ hàng trăm thương hiệu mỹ phẩm, thời trang quốc tế cùng con đường ẩm thực đường phố tấp nập với những món ăn hấp dẫn như thịt xiên nướng, bánh gạo cay. Trong khi đó, Hongdae là trung tâm văn hóa nghệ thuật của giới trẻ, nổi tiếng với các hoạt động biểu diễn đường phố (busking) sôi động, các quán cà phê indie đầy cá tính, câu lạc bộ đêm và nhịp sống không ngủ cuồng nhiệt.",
      ko: "명동과 홍대는 서울의 가장 대조적이면서도 트렌디한 문화를 보여주는 중심가입니다. 명동은 글로벌 화장품 브랜드와 로드숍, 그리고 닭꼬치, 떡볶이 등 다양한 길거리 음식을 파는 쇼핑의 천국입니다. 반면에 홍대는 대학가 특유의 낭만과 인디 밴드들의 버스킹(거리 공연), 감성적인 카페와 클럽 등 젊음의 열기가 밤낮없이 뿜어져 나오는 패션·문화의 메카입니다."
    },
    season: {
      vi: "Quanh năm",
      ko: "사계절 내내"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Mở cửa từ trưa đến đêm muộn (Nhộn nhịp nhất sau 18:00)",
      ko: "정오부터 밤늦게까지 (오후 6시 이후에 가장 활기참)"
    },
    subLocations: [
      {
        name: {
          vi: "Phố ẩm thực đường phố Myeongdong",
          ko: "명동 길거리 음식 골목"
        },
        desc: {
          vi: "Hàng chục quầy xe đẩy phục vụ đủ loại món ăn đường phố hấp dẫn đậm chất Hàn Quốc.",
          ko: "랍스터 구이, 씨앗호떡 등 다양한 K-푸드를 맛볼 수 있는 포장마차 거리."
        }
      },
      {
        name: {
          vi: "Con phố nghệ thuật Hongdae (Hongdae Walking Street)",
          ko: "홍대 걷고싶은거리"
        },
        desc: {
          vi: "Nơi tụ họp sôi động của các nhóm nhảy K-pop cover và các nghệ sĩ tự do trình diễn hàng đêm.",
          ko: "매일 저녁 청년 댄스 크루와 가수들이 멋진 버스킹 공연을 벌이는 젊음의 광장."
        }
      }
    ]
  },
  {
    id: 10,
    region: "modern",
    image: "assets/deoksugung.png",
    badge: {
      vi: "Sống động",
      ko: "활기찬"
    },
    title: {
      vi: "Đường tường đá Deoksugung Doldam-gil",
      ko: "덕수궁 돌담길"
    },
    imageCaption: {
      vi: "Lối đi bộ tường đá thơ mộng đầy lá vàng rơi",
      ko: "고궁 돌담 옆으로 노란 은행나무 낙엽이 흐트러진 정동길"
    },
    location: {
      vi: "Thủ đô Seoul, Hàn Quốc",
      ko: "대한민국 서울특별시"
    },
    brief: {
      vi: "Tuyến phố đi bộ thơ mộng nằm dọc theo bức tường đá của cung điện Deoksugung.",
      ko: "덕수궁 돌담을 따라 노란 은행잎이 흩날리는 서울의 대표적 산책길입니다."
    },
    description: {
      vi: "Đường tường đá cung điện Deoksugung (còn gọi là Deoksugung Doldam-gil) là một trong những con đường đi bộ đẹp nhất và lãng mạn nhất tại Seoul. Nằm dọc theo bức tường đá uốn lượn của cung điện Deoksugung cổ kính, con đường này rợp bóng những hàng cây bạch quả và cây phong cổ thụ. Vào mùa thu, những chiếc lá vàng rơi bao phủ lối đi lát đá tạo nên cảnh tượng vô cùng lãng mạn. Đây là địa điểm lý tưởng để đi dạo thong thả, thưởng thức cà phê và ngắm nhìn sự pha trộn hài hòa giữa cổ kính và hiện đại.",
      ko: "덕수궁 돌담길(정동길)은 서울에서 가장 낭만적이고 아름다운 도보 산책로 중 하나로 꼽힙니다. 고궁의 고풍스러운 돌담을 따라 곧게 뻗은 이 길은 가을이 되면 수령이 오래된 은행나무와 플라타너스가 노랗고 붉게 물들어 장관을 이룹니다. 도심 속 소음에서 벗어나 고즈넉함을 만끽하기에 매우 훌륭한 산책 코스입니다."
    },
    season: {
      vi: "Mùa thu (Khoảng cuối tháng 10 đến giữa tháng 11 là đẹp nhất)",
      ko: "가을 (10월 말부터 11월 중순이 단풍 절정)"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Mở cửa tự do 24/7",
      ko: "24시간 상시 개방"
    },
    subLocations: [
      {
        name: {
          vi: "Bức tường đá Deoksugung",
          ko: "덕수궁 돌담"
        },
        desc: {
          vi: "Địa điểm check-in lịch sử xuất hiện trong nhiều bộ phim truyền hình nổi tiếng.",
          ko: "드라마와 노래 가사에 자주 등장하는 유서 깊은 고궁 담장길."
        }
      },
      {
        name: {
          vi: "Đại lộ rợp bóng bạch quả",
          ko: "은행나무 가로수길"
        },
        desc: {
          vi: "Không gian đi bộ thơ mộng nhất của thủ đô vào những ngày thu.",
          ko: "가을 햇살 아래 산책을 더욱 특별하게 만들어 주는 샛노란 숲 터널."
        }
      }
    ]
  },
  {
    id: 11,
    region: "nature",
    image: "assets/jeju.png",
    badge: {
      vi: "Thiên nhiên",
      ko: "자연"
    },
    title: {
      vi: "Đảo Ngọc Jeju",
      ko: "제주도"
    },
    imageCaption: {
      vi: "Bình minh rực rỡ đón từ đỉnh Seongsan, đảo Jeju",
      ko: "제주 성산일출봉에서 바라보는 장엄하고 붉은 아침 일출"
    },
    location: {
      vi: "Tỉnh Jeju, Hàn Quốc",
      ko: "대한민국 Jeju특별자치도"
    },
    brief: {
      vi: "Kỳ quan thiên nhiên thế giới với vẻ đẹp hoang sơ kỳ vĩ.",
      ko: "세계 자연 유산으로 지정된 오염되지 않은 천혜의 자연을 품은 보물섬입니다."
    },
    description: {
      vi: "Đảo Jeju là hòn đảo lớn nhất Hàn Quốc, nổi tiếng với danh hiệu một trong bảy kỳ quan thiên nhiên mới của thế giới. Tâm điểm của đảo là đỉnh Seongsan Ilchulbong (Đỉnh Mặt Trời Mọc) - một miệng núi lửa hình lòng chảo vươn mình ra biển khơi. Vào mỗi sớm bình minh, ánh mặt trời từ từ ló rạng từ đường chân trời nhuộm vàng cả một vùng trời biển và thảm hoa cải vàng rực rỡ dưới chân núi. Jeju còn nổi tiếng với những bãi biển xanh ngọc, các hang động dung nham kỳ vĩ và những bức tượng đá Dol Hareubang bảo hộ đặc trưng.",
      ko: "제주도는 한국에서 가장 큰 섬이자 유네스코가 지정한 세계 자연 유산입니다. 제주 동쪽에 위치한 '성산일출봉'은 바다 위로 불쑥 솟아오른 거대한 왕관 모양의 화산 분화구입니다. 이른 아침 분화구 정상에 오르면 탁 트인 바다 수평선 위로 떠오르는 장엄한 일출을 볼 수 있으며, 봄철 노란 유채꽃 밭과 푸른 바다가 아름다운 조화를 이룹니다. 돌하르방, 에메랄드빛 해변 등으로 유명한 휴양지입니다."
    },
    season: {
      vi: "Quanh năm (Đẹp nhất vào mùa xuân và hè)",
      ko: "사계절 내내 (봄과 여름 추천)"
    },
    entryFee: {
      vi: "2,000 KRW (Đỉnh Seongsan)",
      ko: "2,000원 (성산일출봉 입장료 기준)"
    },
    hours: {
      vi: "Mở cửa quanh năm",
      ko: "연중무휴"
    },
    subLocations: [
      {
        name: {
          vi: "Đỉnh Seongsan Ilchulbong",
          ko: "성산일출봉"
        },
        desc: {
          vi: "Đỉnh núi lửa hình lòng chảo với tầm nhìn đón bình minh tuyệt đẹp.",
          ko: "정상에서 동해안의 아름다운 일출을 감상할 수 있는 유네스코 세계유산 분화구."
        }
      },
      {
        name: {
          vi: "Thác Cheonjiyeon",
          ko: "천지연폭포"
        },
        desc: {
          vi: "Thác nước hoang sơ chảy quanh năm giữa hẻm núi đá kỳ vĩ.",
          ko: "기암절벽 사이로 시원한 폭포수가 사계절 내내 쏟아지는 원시 숲 협곡."
        }
      },
      {
        name: {
          vi: "Bãi biển Hyeopjae",
          ko: "협재해수욕장"
        },
        desc: {
          vi: "Bãi biển cát trắng mịn màng với làn nước xanh ngọc trong vắt nhìn thấu đáy.",
          ko: "백사장과 대조되는 투명하고 에메랄드빛 바다가 끝없이 펼쳐진 제주의 대표 해변."
        }
      }
    ]
  },
  {
    id: 12,
    region: "modern",
    image: "assets/gamcheon.png",
    badge: {
      vi: "Nghệ thuật",
      ko: "예술"
    },
    title: {
      vi: "Làng Văn Hóa Gamcheon",
      ko: "감천문화마을"
    },
    imageCaption: {
      vi: "Các ngôi nhà rực rỡ sắc màu xếp tầng sát biển",
      ko: "부산 산자락을 따라 형형색색 계단식으로 늘어선 감천마을 주택 풍경"
    },
    location: {
      vi: "Thành phố Busan, Hàn Quốc",
      ko: "대한민국 부산광역시"
    },
    brief: {
      vi: "Ngôi làng sặc sỡ sắc màu được ví như 'Santorini của châu Á'.",
      ko: "파스텔톤 집들이 계단식으로 밀집해 있어 '아시아의 산토리니'라 불리는 마을입니다."
    },
    description: {
      vi: "Làng văn hóa Gamcheon là một điểm nhấn nghệ thuật độc đáo tại thành phố cảng Busan. Những ngôi nhà nhỏ nhiều màu sắc pastel rực rỡ được xếp tầng lớp như các bậc thang men theo sườn núi dốc, hướng ra biển cả bao la. Trước đây từng là một khu ổ chuột nghèo khó, Gamcheon đã được các nghệ sĩ địa phương và người dân cải tạo thành một bảo tàng nghệ thuật đường phố sống động với các tác phẩm điêu khắc độc đáo, những bức tranh tường rực rỡ và những quán cà phê xinh xắn ngắm hoàng hôn.",
      ko: "감천문화마을은 항구 도시 부산의 독창적이고 아름다운 예술 명소입니다. 파스텔 톤의 울긋불긋한 작은 집들이 산자락을 따라 계단식으로 질서정연하게 서 있어, 마치 블록을 쌓아 올린 듯 이국적인 분위기를 뿜어냅니다. 과거 전쟁 피란민들의 터전이었던 달동네를 지역 예술가들이 아기자기한 벽화와 조형물로 꾸미며 개성 넘치는 지붕 없는 미술관으로 재탄생시켰습니다."
    },
    season: {
      vi: "Quanh năm (Tuyệt nhất lúc hoàng hôn)",
      ko: "사계절 내내 (일몰 감상 추천)"
    },
    entryFee: {
      vi: "Miễn phí",
      ko: "무료"
    },
    hours: {
      vi: "Mở cửa quanh năm",
      ko: "연중 상시 개방 (일반 주민의 삶의 터전이므로 늦은 밤 방문은 지양)"
    },
    subLocations: [
      {
        name: {
          vi: "Tượng Hoàng tử bé và Cáo sa mạc",
          ko: "어린왕자와 사막여우 동상"
        },
        desc: {
          vi: "Điểm chụp ảnh nổi tiếng nhất ngắm nhìn toàn bộ ngôi làng từ trên cao.",
          ko: "마을 전체가 내려다보이는 난간에 앉아 조용히 사색을 즐기는 시그니처 포토존."
        }
      },
      {
        name: {
          vi: "Nhà sách bậc thang",
          ko: "도서 계단"
        },
        desc: {
          vi: "Cầu thang nghệ thuật vẽ hình những gáy sách cổ khổng lồ.",
          ko: "가파른 계단을 마치 거대한 고서들의 옆면처럼 그려 놓은 이색 미술 계단."
        }
      }
    ]
  },
  {
    id: 13,
    region: "nature",
    image: "assets/seoraksan.png",
    badge: {
      vi: "Kỳ vĩ",
      ko: "웅장함"
    },
    title: {
      vi: "Vườn Quốc Gia Seoraksan",
      ko: "설악산 국립공원"
    },
    imageCaption: {
      vi: "Mây mờ bao phủ đỉnh núi đá granite Seoraksan kỳ vĩ",
      ko: "안개에 싸인 웅장한 설악산의 기암괴석과 단풍"
    },
    location: {
      vi: "Tỉnh Gangwon, Hàn Quốc",
      ko: "대한민국 강원도"
    },
    brief: {
      vi: "Thiên đường leo núi với những vách đá hùng vĩ và thảm lá đỏ.",
      ko: "거대한 화강암 기암괴석과 붉은 단풍나무가 절경을 이루는 등산객들의 천국입니다."
    },
    description: {
      vi: "Vườn quốc gia Seoraksan là một trong những điểm đến thiên nhiên ngoạn mục nhất xứ sở Kim Chi. Nổi tiếng với đỉnh Daecheongbong cao ngất, Seoraksan mang vẻ đẹp tráng lệ với những rặng núi đá granite hiểm trở nhô cao khỏi biển mây mù, xen lẫn các dòng suối róc rách trong vắt và các ngôi đền Phật giáo linh thiêng cổ kính nằm ẩn hiện. Vào mùa thu, cả cánh rừng chuyển mình sang màu đỏ tươi và cam vàng rực rỡ của lá phong, tạo nên bức tranh sơn thủy hữu tình lay động lòng người.",
      ko: "설악산 국립공원은 한국에서 가장 경이롭고 웅장한 대자연을 품고 있는 국립공원입니다. 웅장한 화강암 기암절벽들이 솟아 있고, 그 사이를 흐르는 맑은 계곡과 구름에 싸인 대청봉 봉우리가 신비함을 선사합니다. 특히 가을철 설악산은 산 전체가 불타오르듯 붉은색과 주황색 단풍으로 뒤덮여 아름다운 한 폭의 동양화 같은 풍경을 자아냅니다."
    },
    season: {
      vi: "Mùa thu (Đặc biệt từ giữa tháng 10 đến đầu tháng 11)",
      ko: "가을 (10월 중순 ~ 11월 초 단풍철 추천)"
    },
    entryFee: {
      vi: "3,500 KRW",
      ko: "3,500원"
    },
    hours: {
      vi: "06:00 - 18:00",
      ko: "06:00 - 18:00"
    },
    subLocations: [
      {
        name: {
          vi: "Cáp treo Seoraksan",
          ko: "권금성 케이블카"
        },
        desc: {
          vi: "Tuyến cáp treo đưa du khách lên đỉnh Gwongeumseong ngắm toàn cảnh thung lũng đá.",
          ko: "험난한 기암괴석 계곡 전체를 편안하게 내려다보며 정상부로 향하는 공중 곤돌라."
        }
      },
      {
        name: {
          vi: "Chùa cổ Sinheungsa",
          ko: "신흥사"
        },
        desc: {
          vi: "Ngôi chùa thiền tông thanh tịnh với tượng Phật Thích Ca bằng đồng khổng lồ.",
          ko: "평화로운 계곡 품에 자리 잡은 고찰로 거대한 청동 통일대불 좌상이 유명함."
        }
      }
    ]
  }
];

// UI STATIC TRANSLATIONS
const UI_TRANSLATIONS = {
  vi: {
    // Page metadata
    "page-title": "Khám Phá Hàn Quốc | Trang Web Giới Thiệu Cảnh Đẹp Tuyệt Mỹ",
    "page-meta-desc": "Trang web giới thiệu các danh lam thắng cảnh, cung điện cổ kính, hòn đảo thơ mộng và những nét văn hóa du lịch độc đáo tại Hàn Quốc. Trải nghiệm giao diện cao cấp.",
    
    // Navbar
    "nav-home": "Trang Chủ",
    "nav-overview": "Tổng Quan",
    "nav-destinations": "Địa Điểm",
    "nav-gallery": "Thư Viện",
    "nav-tips": "Kinh Nghiệm",
    "nav-audio-title": "Phát nhạc nền thư giãn",
    
    // Hero
    "hero-tagline": "Hành trình chạm ngõ xứ sở Kim Chi",
    "hero-title": "Khám Phá Vẻ Đẹp<br>Tuyệt Mỹ Của <span class=\"text-gradient\">Hàn Quốc</span>",
    "hero-subtitle": "Nơi giao thoa hoàn hảo giữa những di sản cổ kính ngàn năm tuổi và nhịp sống hiện đại, năng động đầy sắc màu rực rỡ.",
    "hero-btn-explore": "Bắt đầu khám phá",
    "hero-btn-learn": "Tìm hiểu thêm",
    
    // About
    "about-subtitle": "Tổng quan",
    "about-title": "Vẻ Đẹp Bốn Mùa Quyến Rũ",
    "about-desc-1": "Hàn Quốc (Nam Triều Tiên) không chỉ nổi tiếng với những bộ phim tình cảm lãng mạn hay nền văn hóa K-Pop sôi động. Đằng sau đó là một vùng đất sở hữu thiên nhiên trác tuyệt với bốn mùa rõ rệt, mang đến những sắc thái hoàn toàn khác biệt trong năm.",
    "about-desc-2": "Từ những cánh hoa anh đào nở rộ đón xuân sang, bãi biển xanh ngọc ngày hè Jeju, thảm lá phong đỏ rực nhuộm màu mùa thu tại Seoraksan đến cảnh tượng tuyết trắng bao phủ những mái đình cổ kính dịp đông về. Tất cả tạo nên một bức tranh hoàn mỹ sẵn sàng đón chào du khách.",
    "about-stat-number-1": "4",
    "about-stat-label-1": "Mùa khí hậu đặc sắc",
    "about-stat-number-2": "15+",
    "about-stat-label-2": "Di sản văn hóa UNESCO",
    "about-img-caption": "Mùa thu lá phong nhuộm đỏ tại Cung điện Gyeongbokgung",
    
    // Themes
    "about-themes-header": "Hành Trình Khám Phá Theo Chủ Đề",
    "theme-title-1": "Dấu Ấn Cổ Kính & Lịch Sử",
    "theme-1-item": "<strong>Cung điện Gyeongbokgung:</strong> Cung điện lớn và đẹp nhất Seoul, nơi bạn có thể thuê đồ Hanbok để chụp ảnh.",
    "theme-1-item-2": "<strong>Làng cổ Bukchon Hanok:</strong> Khu làng truyền thống được bảo tồn nguyên vẹn với những con hẻm nhỏ và kiến trúc nhà gỗ cổ.",
    "theme-1-item-3": "<strong>Quảng trường Gwanghwamun:</strong> Trái tim của thủ đô, nơi có bức tượng Vua Sejong vĩ đại và tầm nhìn tuyệt đẹp ra núi Bugaksan.",
    
    "theme-title-2": "Thắng Cảnh & Thiên Nhiên",
    "theme-2-item-1": "<strong>Tháp Namsan (N Seoul Tower):</strong> Điểm ngắm toàn cảnh thành phố đẹp nhất từ trên cao, đặc biệt lãng mạn vào ban đêm.",
    "theme-2-item-2": "<strong>Sông Hàn:</strong> Trải nghiệm đạp xe dọc bờ sông hoặc thưởng ngoạn cảnh sắc trên du thuyền.",
    "theme-2-item-3": "<strong>Rừng Seoul (Seoul Forest):</strong> Mảng xanh rộng lớn với công viên sinh thái, điểm chụp ảnh tuyệt đẹp vào cả bốn mùa.",
    "theme-2-item-4": "<strong>Cầu Banpo:</strong> Nơi có màn trình diễn ánh sáng và đài phun nước cầu vồng dài nhất thế giới về đêm.",
    
    "theme-title-3": "Kiến Trúc Hiện Đại & Sống Động",
    "theme-3-item-1": "<strong>Dongdaemun Design Plaza (DDP):</strong> Công trình kiến trúc tương lai độc đáo, thường xuyên diễn ra các tuần lễ thời trang và triển lãm nghệ thuật.",
    "theme-3-item-2": "<strong>Khu phố Myeongdong & Hongdae:</strong> Trung tâm mua sắm, ẩm thực đường phố sầm uất và nhịp sống trẻ về đêm.",
    "theme-3-item-3": "<strong>Con đường Deoksugung Doldam-gil:</strong> Tuyến phố đi bộ thơ mộng nằm dọc theo bức tường đá của cung điện Deoksugung.",
    
    // Destinations
    "dest-subtitle": "Danh lam thắng cảnh",
    "dest-title-header": "Điểm Đến Không Thể Bỏ Lỡ",
    "dest-desc": "Lựa chọn khu vực dưới đây để lọc các điểm đến hấp dẫn và bắt đầu lên kế hoạch cho chuyến phiêu lưu tiếp theo của bạn.",
    "filter-all": "Tất Cả Địa Điểm",
    "filter-history": "Cổ Kính & Lịch Sử",
    "filter-nature": "Thắng Cảnh & Thiên Nhiên",
    "filter-modern": "Hiện Đại & Sống Động",
    "no-results": "Không tìm thấy địa điểm nào.",
    "explore-details": "Khám phá chi tiết <span>&rarr;</span>",
    
    // Gallery
    "gallery-subtitle": "Góc nhìn nghệ thuật",
    "gallery-title-header": "Thư Viện Ảnh Du Lịch",
    "gallery-desc": "Ghi lại những khoảnh khắc tuyệt đẹp từ ống kính nghệ thuật khắp mọi miền đất nước Hàn Quốc.",
    "badge-history": "Lịch sử",
    "badge-nature": "Thiên nhiên",
    "badge-landmark": "Thắng cảnh",
    "badge-modern": "Hiện đại",
    "badge-art": "Nghệ thuật",
    
    "gallery-title-gyeongbokgung": "Cung điện Gyeongbokgung",
    "gallery-title-bukchon": "Làng cổ Bukchon",
    "gallery-title-gwanghwamun": "Quảng trường Gwanghwamun",
    "gallery-title-seoul-forest": "Rừng Seoul Forest",
    "gallery-title-namsan": "Tháp Namsan",
    "gallery-title-ddp": "Kiến trúc DDP",
    "gallery-title-han-river": "Sông Hàn",
    "gallery-title-banpo": "Cầu Banpo",
    "gallery-title-jeju": "Đảo Ngọc Jeju",
    "gallery-title-myeongdong": "Phố Myeongdong",
    "gallery-title-deoksugung": "Đường Deoksugung",
    "gallery-title-seoraksan": "Vườn Quốc Gia Seoraksan",
    "gallery-title-gamcheon": "Làng Gamcheon",
    
    // Tips
    "tips-subtitle": "Thông tin hữu ích",
    "tips-title-header": "Kinh Nghiệm Du Lịch Bỏ Túi",
    "tips-desc": "Chuẩn bị hành trang tốt nhất cho một hành trình trọn vẹn và nhiều trải nghiệm tại xứ sở Kim Chi.",
    "tip-title-1": "Thời Điểm Lí Tưởng",
    "tip-text-1": "Mùa thu (tháng 9 - 11) khí hậu mát mẻ và lá vàng lá đỏ rực rỡ, hoặc mùa xuân (tháng 3 - 5) mùa hoa đào nở rộ là hai thời điểm lý tưởng nhất để du ngoạn Hàn Quốc.",
    "tip-title-2": "Giao Thông Công Cộng",
    "tip-text-2": "Tàu điện ngầm (Metro) và xe buýt tại Hàn cực kì phát triển. Bạn chỉ cần sở hữu một chiếc thẻ T-Money nạp tiền tiện lợi là có thể đi lại muôn nơi tại các đô thị lớn.",
    "tip-title-3": "Tập Quán Văn Hóa",
    "tip-text-3": "Hãy chào hỏi và nhận/đưa vật dụng bằng hai tay để thể hiện sự tôn trọng. Khi vào các đền chùa hoặc nhà của người bản xứ, hãy nhớ bỏ giày dép bên ngoài thềm cửa.",
    
    // Footer
    "footer-brand-desc": "Hành trình khám phá nét đẹp văn hóa và phong cảnh đầy chất thơ của Đại Hàn Dân Quốc. Cập nhật những cẩm nang tốt nhất cho kỳ nghỉ của bạn.",
    "footer-nav-1-title": "Liên Kết Nhanh",
    "footer-nav-2-title": "Liên Hệ Hỗ Trợ",
    "footer-kto": "Tổng cục Du lịch KTO",
    "footer-kmap": "Bản đồ K-Map du lịch",
    "footer-hotline": "Hotline du lịch 1330",
    "footer-privacy": "Chính sách & Bảo mật",
    "footer-rights": "&copy; 2026 Du lịch Hàn Quốc. All rights reserved. Designed with passion for beauty.",
    "footer-lang": "Ngôn ngữ: Tiếng Việt (Vietnamese)",
    
    // Modal
    "modal-sublocations-header": "Các điểm tham quan nổi bật:",
    "modal-season-label": "Thời điểm du lịch đẹp nhất",
    "modal-fee-label": "Giá vé tham khảo",
    "modal-hours-label": "Giờ mở cửa"
  },
  ko: {
    // Page metadata
    "page-title": "한국 탐험 | 아름다운 명소 소개 웹사이트",
    "page-meta-desc": "대한민국의 아름다운 명소, 전통 고궁, 로맨틱한 섬과 고유한 관광 문화를 소개하는 웹사이트입니다. 고품격 UI를 경험해 보세요.",
    
    // Navbar
    "nav-home": "홈",
    "nav-overview": "개요",
    "nav-destinations": "명소",
    "nav-gallery": "갤러리",
    "nav-tips": "여행 팁",
    "nav-audio-title": "릴랙싱 배경음악 재생",
    
    // Hero
    "hero-tagline": "한국으로 떠나는 특별한 여정",
    "hero-title": "아름다운 한국의<br>매력을 발견하다",
    "hero-subtitle": "천년의 고도와 활기찬 현대 도시가 완벽하게 조화를 이루는 곳. 다채로운 매력의 한국을 만나보세요.",
    "hero-btn-explore": "지금 탐험하기",
    "hero-btn-learn": "자세히 보기",
    
    // About
    "about-subtitle": "개요",
    "about-title": "사계절의 매혹적인 아름다움",
    "about-desc-1": "대한민국은 낭만적인 드라마나 역동적인 K-Pop 문화로만 정의되지 않습니다. 그 이면에는 뚜렷한 사계절과 함께 계절마다 완전히 다른 빛깔을 선사하는 웅장하고 아름다운 자연이 숨 쉬고 있습니다.",
    "about-desc-2": "봄날 흐드러지게 피어나는 벚꽃, 에메랄드빛 바다가 펼쳐지는 여름의 제주, 온 산을 붉게 물들이는 설악산의 가을 단풍, 그리고 전통 정자와 궁궐을 하얗게 덮는 겨울 설경까지. 사계절 내내 당신을 환영할 준비가 되어 있습니다.",
    "about-stat-number-1": "4",
    "about-stat-label-1": "사계절의 뚜렷한 기후",
    "about-stat-number-2": "15+",
    "about-stat-label-2": "유네스코 세계문화유산",
    "about-img-caption": "단풍으로 물든 고풍스러운 경복궁의 가을 풍경",
    
    // Themes
    "about-themes-header": "테마별 추천 여행 코스",
    "theme-title-1": "전통 & 역사 탐방",
    "theme-1-item": "<strong>경복궁:</strong> 서울에서 가장 크고 아름다운 궁전으로, 전통 한복을 대여해 특별한 사진을 남길 수 있습니다.",
    "theme-1-item-2": "<strong>북촌 한옥마을:</strong> 아기자기한 골목길과 역사적인 목조 가옥들이 고스란히 보존된 도심 속 한옥 보존 지구입니다.",
    "theme-1-item-3": "<strong>광화문 광장:</strong> 세종대왕 동상과 북악산이 한눈에 들어오는 서울의 역사적 상징이자 열린 광장입니다.",
    
    "theme-title-2": "명소 & 대자연",
    "theme-2-item-1": "<strong>N서울타워 (남산타워):</strong> 서울 시내를 한눈에 볼 수 있는 가장 좋은 전망대로, 밤에는 매우 로맨틱한 분위기를 자아냅니다.",
    "theme-2-item-2": "<strong>한강공원:</strong> 시원한 강바람을 맞으며 자전거를 타거나, 돗자리를 펴고 피크닉과 한강 라면을 즐길 수 있습니다.",
    "theme-2-item-3": "<strong>서울숲:</strong> 생태 공원과 사슴 방사장이 있는 넓은 녹지로 봄 벚꽃과 가을 은행나무가 아름답습니다.",
    "theme-2-item-4": "<strong>반포대교:</strong> 기네스북에 등재된 세계 최장 교량 분수로, 밤하늘을 무지개색으로 장식하는 분수 쇼가 열립니다.",
    
    "theme-title-3": "현대 건축 & 활기찬 거리",
    "theme-3-item-1": "<strong>동대문디자인플라자 (DDP):</strong> 자하 하디드가 설계한 우주선 모양의 독특한 비정형 곡선 건축물로 전시와 패션의 메카입니다.",
    "theme-3-item-2": "<strong>명동 & 홍대 거리:</strong> 화려한 로드숍 쇼핑과 수많은 길거리 음식, 그리고 청춘들의 활기찬 버스킹과 밤문화 중심지입니다.",
    "theme-3-item-3": "<strong>덕수궁 돌담길:</strong> 고풍스러운 궁궐 돌담을 따라 노란 은행나무 잎이 내려앉는 서울에서 가장 아름다운 산책로입니다.",
    
    // Destinations
    "dest-subtitle": "추천 명소",
    "dest-title-header": "꼭 가봐야 할 핵심 여행지",
    "dest-desc": "원하는 테마 카테고리를 선택하여 한국의 매력적인 명소들을 살펴보고 나만의 여행 계획을 세워보세요.",
    "filter-all": "전체 보기",
    "filter-history": "전통 & 역사",
    "filter-nature": "명소 & 자연",
    "filter-modern": "현대 & 예술",
    "no-results": "해당하는 명소가 없습니다.",
    "explore-details": "자세히 보기 <span>&rarr;</span>",
    
    // Gallery
    "gallery-subtitle": "사진으로 보는 한국",
    "gallery-title-header": "여행 갤러리",
    "gallery-desc": "렌즈를 통해 담아낸 한국의 다채롭고 아름다운 풍경과 낭만적인 순간들을 감상하세요.",
    "badge-history": "역사",
    "badge-nature": "자연",
    "badge-landmark": "명소",
    "badge-modern": "현대",
    "badge-art": "예술",
    
    "gallery-title-gyeongbokgung": "경복궁",
    "gallery-title-bukchon": "북촌 한옥마을",
    "gallery-title-gwanghwamun": "광화문 광장",
    "gallery-title-seoul-forest": "서울숲",
    "gallery-title-namsan": "N서울타워",
    "gallery-title-ddp": "동대문디자인플라자",
    "gallery-title-han-river": "한강",
    "gallery-title-banpo": "반포대교",
    "gallery-title-jeju": "제주도",
    "gallery-title-myeongdong": "명동 & 홍대",
    "gallery-title-deoksugung": "덕수궁 돌담길",
    "gallery-title-seoraksan": "설악산 국립공원",
    "gallery-title-gamcheon": "감천문화마을",
    
    // Tips
    "tips-subtitle": "유용한 정보",
    "tips-title-header": "알아두면 유용한 여행 팁",
    "tips-desc": "더욱 편안하고 다채로운 즐거움이 가득한 한국 여행을 위해 유용한 꿀팁을 미리 준비하세요.",
    "tip-title-1": "최적의 방문 시기",
    "tip-text-1": "날씨가 쾌적하고 붉은 단풍이 가득한 가을(9월~11월)이나, 분홍빛 벚꽃이 만개하는 봄(3월~5월)이 한국을 여행하기에 가장 아름답고 이상적인 시기입니다.",
    "tip-title-2": "대중교통 이용 팁",
    "tip-text-2": "지하철 and 버스 체계가 매우 훌륭합니다. 충전식 교통카드인 'T-money(티머니)' 카드 한 장이면 전국의 대중교통과 편의점을 편리하게 이용할 수 있습니다.",
    "tip-title-3": "한국의 문화와 예절",
    "tip-text-3": "상대방을 존중하는 뜻으로 물건을 주고받을 때는 두 손을 사용해 주세요. 전통 사찰이나 현지인의 집에 들어갈 때는 신발을 벗어두어야 합니다.",
    
    // Footer
    "footer-brand-desc": "대한민국의 아름다운 자연 경관과 유서 깊은 전통 문화를 소개하는 고품격 여행 가이드입니다. 완벽한 휴가를 위한 다양한 정보를 확인해 보세요.",
    "footer-nav-1-title": "빠른 링크",
    "footer-nav-2-title": "고객 지원 & 정보",
    "footer-kto": "한국관광공사 (KTO)",
    "footer-kmap": "관광 한국 지도",
    "footer-hotline": "관광안내전화 1330",
    "footer-privacy": "개인정보처리방침",
    "footer-rights": "&copy; 2026 한국 여행 가이드. All rights reserved. Designed with passion for beauty.",
    "footer-lang": "언어: 한국어 (Korean)",
    
    // Modal
    "modal-sublocations-header": "주요 추천 관람 포인트:",
    "modal-season-label": "추천 방문 시기",
    "modal-fee-label": "입장료 정보",
    "modal-hours-label": "운영 시간"
  }
};

// GLOBAL LANGUAGE VARIABLE
let currentLang = 'vi';

// DOM ELEMENTS
const destinationsGrid = document.getElementById('destinations-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalCloseBtn = document.getElementById('modal-close-btn');
const navbar = document.querySelector('.navbar');
const audioControlBtn = document.getElementById('audio-control-btn');
const bgAudio = document.getElementById('bg-audio');

// INITIALIZE APP
document.addEventListener('DOMContentLoaded', () => {
  // Load language preference
  const savedLang = localStorage.getItem('korea_travel_lang');
  if (savedLang === 'ko' || savedLang === 'vi') {
    currentLang = savedLang;
  }
  
  // Set up language switcher active state
  updateLangToggleUI(currentLang);
  
  // Apply translation initially
  switchLanguage(currentLang);
  
  setupFilters();
  setupModal();
  setupScrollReveal();
  setupAudio();
  setupLanguageSwitcherEvents();
  
  // Hero zoom active class triggering
  setTimeout(() => {
    document.querySelector('.hero').classList.add('active');
  }, 100);
});

// SCROLL HEADER EFFECT
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// RENDER DESTINATION CARDS BASED ON CURRENT LANG
function renderDestinations(data) {
  destinationsGrid.innerHTML = '';
  
  if (data.length === 0) {
    const noResultsText = UI_TRANSLATIONS[currentLang]["no-results"];
    destinationsGrid.innerHTML = `<div class="no-results">${noResultsText}</div>`;
    return;
  }
  
  data.forEach((dest, index) => {
    const card = document.createElement('div');
    card.className = 'dest-card reveal';
    card.setAttribute('data-id', dest.id);
    card.style.transitionDelay = `${index * 0.05}s`;
    
    const badgeText = dest.badge[currentLang];
    const titleText = dest.title[currentLang];
    const captionText = dest.imageCaption[currentLang];
    const locationText = dest.location[currentLang];
    const briefText = dest.brief[currentLang];
    const exploreBtnText = UI_TRANSLATIONS[currentLang]["explore-details"];
    
    card.innerHTML = `
      <div class="dest-img-container">
        <span class="dest-badge">${badgeText}</span>
        <img class="dest-img" src="${dest.image}" alt="${titleText}" loading="lazy">
        <div class="dest-img-caption">${captionText}</div>
      </div>
      <div class="dest-info">
        <h3 class="dest-title">${titleText}</h3>
        <div class="dest-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${locationText}
        </div>
        <p class="dest-desc">${briefText}</p>
        <div class="dest-footer">
          <button class="dest-btn btn" onclick="openDetails(${dest.id})">
            ${exploreBtnText}
          </button>
        </div>
      </div>
    `;
    
    destinationsGrid.appendChild(card);
  });
  
  // Re-observe newly created elements for scroll reveal
  observeElements();
}

// SETUP FILTERS
function setupFilters() {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked button
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      if (filterValue === 'all') {
        renderDestinations(destinations);
      } else {
        const filtered = destinations.filter(dest => dest.region === filterValue);
        renderDestinations(filtered);
      }
    });
  });
}

// SETUP MODAL DETAILS
function setupModal() {
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

// OPEN DETAILS MODAL (Bilingual support)
window.openDetails = function(id) {
  const dest = destinations.find(d => d.id === id);
  if (!dest) return;
  
  // Fill in modal details
  document.getElementById('modal-hero-img').src = dest.image;
  document.getElementById('modal-hero-img').alt = dest.title[currentLang];
  document.getElementById('modal-tag').textContent = dest.badge[currentLang];
  document.getElementById('modal-title').textContent = dest.title[currentLang];
  document.getElementById('modal-desc').textContent = dest.description[currentLang];
  document.getElementById('modal-season').textContent = dest.season[currentLang];
  document.getElementById('modal-fee').textContent = dest.entryFee[currentLang];
  document.getElementById('modal-hours').textContent = dest.hours[currentLang];
  
  // Render sub-locations if available
  const subSec = document.getElementById('modal-sublocations-section');
  const subGrid = document.getElementById('modal-sublocations');
  
  if (dest.subLocations && dest.subLocations.length > 0) {
    subGrid.innerHTML = '';
    dest.subLocations.forEach(sub => {
      const card = document.createElement('div');
      card.className = 'sublocation-card';
      card.innerHTML = `
        <h5 class="sublocation-name">${sub.name[currentLang]}</h5>
        <p class="sublocation-desc">${sub.desc[currentLang]}</p>
      `;
      subGrid.appendChild(card);
    });
    subSec.style.display = 'block';
  } else {
    subSec.style.display = 'none';
  }
  
  // Open modal
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Stop body scrolling
};

// CLOSE MODAL
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = ''; // Enable body scrolling
}

// SCROLL REVEAL UTILITY (Intersection Observer)
let revealObserver;
function setupScrollReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once loaded
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -30px 0px"
  });
  
  observeElements();
}

function observeElements() {
  if (!revealObserver) return;
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => revealObserver.observe(el));
}

// AUDIO CONTROL (K-Lo-Fi background ambient music)
function setupAudio() {
  // Use a nice lo-fi copyright-free track from Archive.org
  bgAudio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; // Stable backup track
  bgAudio.volume = 0.25; // Keep volume gentle
  bgAudio.loop = true;
  
  audioControlBtn.addEventListener('click', () => {
    if (bgAudio.paused) {
      bgAudio.play()
        .then(() => {
          audioControlBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
          `;
          audioControlBtn.style.color = "var(--accent-pink)";
          audioControlBtn.style.borderColor = "var(--accent-pink)";
        })
        .catch(err => console.log("Audio play blocked by browser autoplay settings:", err));
    } else {
      bgAudio.pause();
      audioControlBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      `;
      audioControlBtn.style.color = "";
      audioControlBtn.style.borderColor = "";
    }
  });
}

// LANGUAGE SWITCHER EVENTS
function setupLanguageSwitcherEvents() {
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang !== currentLang) {
        currentLang = selectedLang;
        updateLangToggleUI(currentLang);
        switchLanguage(currentLang);
      }
    });
  });
}

function updateLangToggleUI(lang) {
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// SWITCH LANGUAGE LOGIC
function switchLanguage(lang) {
  // Update HTML lang attribute
  document.documentElement.lang = lang;
  
  // Save preference
  localStorage.setItem('korea_travel_lang', lang);
  
  // Translate title and metadata
  document.title = UI_TRANSLATIONS[lang]["page-title"];
  
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', UI_TRANSLATIONS[lang]["page-meta-desc"]);
  }
  
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', UI_TRANSLATIONS[lang]["page-title"]);
  }
  
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', UI_TRANSLATIONS[lang]["page-meta-desc"]);
  }
  
  // Translate all static elements with [data-i18n]
  const transElements = document.querySelectorAll('[data-i18n]');
  transElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (UI_TRANSLATIONS[lang][key]) {
      el.innerHTML = UI_TRANSLATIONS[lang][key];
    }
  });
  
  // Translate all elements with [data-i18n-title]
  const titleElements = document.querySelectorAll('[data-i18n-title]');
  titleElements.forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (UI_TRANSLATIONS[lang][key]) {
      el.setAttribute('title', UI_TRANSLATIONS[lang][key]);
    }
  });
  
  // Re-render destinations with new language
  // Maintain current filter state
  const activeFilterBtn = document.querySelector('.filter-btn.active');
  const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
  
  if (currentFilter === 'all') {
    renderDestinations(destinations);
  } else {
    const filtered = destinations.filter(dest => dest.region === currentFilter);
    renderDestinations(filtered);
  }
  
  // If modal is active, update modal contents in real time
  if (modalOverlay.classList.contains('active')) {
    const currentModalTitle = document.getElementById('modal-title').textContent;
    // Find destination which has this title in EITHER vi or ko
    const activeDest = destinations.find(d => d.title.vi === currentModalTitle || d.title.ko === currentModalTitle);
    if (activeDest) {
      // Re-fill modal details with the correct language
      document.getElementById('modal-hero-img').src = activeDest.image;
      document.getElementById('modal-hero-img').alt = activeDest.title[currentLang];
      document.getElementById('modal-tag').textContent = activeDest.badge[currentLang];
      document.getElementById('modal-title').textContent = activeDest.title[currentLang];
      document.getElementById('modal-desc').textContent = activeDest.description[currentLang];
      document.getElementById('modal-season').textContent = activeDest.season[currentLang];
      document.getElementById('modal-fee').textContent = activeDest.entryFee[currentLang];
      document.getElementById('modal-hours').textContent = activeDest.hours[currentLang];
      
      const subSec = document.getElementById('modal-sublocations-section');
      const subGrid = document.getElementById('modal-sublocations');
      
      if (activeDest.subLocations && activeDest.subLocations.length > 0) {
        subGrid.innerHTML = '';
        activeDest.subLocations.forEach(sub => {
          const card = document.createElement('div');
          card.className = 'sublocation-card';
          card.innerHTML = `
            <h5 class="sublocation-name">${sub.name[currentLang]}</h5>
            <p class="sublocation-desc">${sub.desc[currentLang]}</p>
          `;
          subGrid.appendChild(card);
        });
        subSec.style.display = 'block';
      } else {
        subSec.style.display = 'none';
      }
    }
  }
}

// Public curriculum metadata. Playback sources are authorized by the backend.
export const solowCourse = {
  id: 'mo-hinh-solow',
  title: 'Mô Hình Solow',
  badge: 'KHÓA HỌC MỚI',
  tag: 'Chuyên đề tăng trưởng kinh tế',
  instructor: 'Phúc Lữ',
  image: '/images/courses/solow.webp',
  imageAlt: 'Khối kiến trúc bậc đá và điểm nhấn hổ phách trên nền xanh lam in hạt',
  coverStyle: 'artwork',
  originalPrice: '199.000đ',
  discountPrice: '19.000đ',
  priceNote: 'ƯU ĐÃI MỞ BÁN',
  isFree: false,
  isClosed: false,
  checkoutEnabled: true,
  lessonsCount: 2,
  sectionsCount: 1,
  studentsCount: null,
  duration: '2 giờ 05 phút',
  desc: 'Từ phương trình vi phân Bernoulli đến mô hình tăng trưởng Solow. Hai buổi học cùng Phúc Lữ, theo thứ tự từ công cụ toán đến mô hình kinh tế.',
  highlights: [
    '2 buổi học video, tổng thời lượng 2 giờ 05 phút',
    'Phương trình vi phân Bernoulli và giới thiệu mô hình Solow',
    '3 tài liệu PDF đi kèm bài giảng',
    'Mở cả hai bài sau khi kích hoạt quyền học'
  ],
  resources: [
    { id: 'phuong-trinh-vi-phan', title: 'Chương 7 · Phương trình vi phân', description: 'Tài liệu nền tảng · GV. Phan Ngô Tuấn Anh, UEH', pages: 66, size: '1,02 MB' },
    { id: 'mo-hinh-solow', title: 'Mô hình tăng trưởng Solow', description: 'Lý thuyết, phân dạng bài tập và lời giải · Lữ Võ Hoàng Phúc', pages: 71, size: '517 KB' },
    { id: 'giai-thich-tich-luy-von', title: 'Giải thích cơ chế tích lũy vốn', description: 'Đọc thêm về tiết kiệm, đầu tư và khấu hao', pages: 5, size: '193 KB' }
  ],
  chapters: [{
    id: 'solow-ch-1',
    sectionLabel: 'CHUYÊN ĐỀ SOLOW',
    title: 'Từ phương trình vi phân đến mô hình tăng trưởng',
    lessons: [
      {
        id: 'solow-1',
        title: 'Buổi 01 | Phương trình vi phân Bernoulli',
        subtitle: 'Video bài giảng · Phúc Lữ',
        type: 'video',
        duration: '49:54',
        isLocked: true,
        preview: false
      },
      {
        id: 'solow-2',
        title: 'Buổi 02 | Giới thiệu sơ lược mô hình Solow',
        subtitle: 'Video bài giảng · Phúc Lữ',
        type: 'video',
        duration: '1:15:09',
        isLocked: true,
        preview: false
      }
    ]
  }]
};

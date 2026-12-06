// User-facing instructions assembled from the screenshot source inventory.
export const categories = [
  {
    "id": "bat-dau",
    "title": "Bắt đầu & tài khoản",
    "description": "Chọn đúng tính năng, đăng nhập và quản lý hồ sơ.",
    "icon": "Compass",
    "screen": "account"
  },
  {
    "id": "khoa-hoc",
    "title": "Khóa học & thanh toán",
    "description": "Đăng ký, mở khóa và học tiếp bài giảng.",
    "icon": "Play",
    "screen": "course"
  },
  {
    "id": "on-tap",
    "title": "Lý thuyết & thẻ ôn tập",
    "description": "Hiểu kiến thức, ghi nhớ và tự kiểm tra.",
    "icon": "Layers",
    "screen": "study"
  },
  {
    "id": "luyen-de",
    "title": "Luyện đề trắc nghiệm",
    "description": "Làm đề tự do, xem kết quả, lịch sử và lời giải.",
    "icon": "ListChecks",
    "screen": "practice"
  },
  {
    "id": "tai-lieu",
    "title": "Tài liệu & góc đọc",
    "description": "Tìm học liệu, đọc PDF và trao đổi dưới bài viết.",
    "icon": "BookOpen",
    "screen": "library"
  },
  {
    "id": "cong-dong",
    "title": "Hỏi đáp cộng đồng",
    "description": "Đặt câu hỏi, viết công thức và cùng giải bài.",
    "icon": "MessagesSquare",
    "screen": "community"
  },
  {
    "id": "ho-tro",
    "title": "Thông báo & hỗ trợ",
    "description": "Nhận tin đúng lúc và xử lý khi gặp vướng mắc.",
    "icon": "LifeBuoy",
    "screen": "notifications"
  }
];
export const guides = [
  {
    "audience": "student",
    "category": "bat-dau",
    "slug": "chon-noi-de-hoc",
    "title": "Chọn đúng nơi để học",
    "summary": "Tìm bài giảng, phần ôn tập, đề luyện và học liệu phù hợp với việc bạn cần làm.",
    "href": "/courses",
    "action": "Khám phá M4A",
    "steps": [
      {
        "title": "Học theo bài giảng video",
        "body": "Chọn Khóa học trên menu. Mở một khóa để xem lộ trình, bài học thử và điều kiện nhận quyền học.",
        "image": "courses-catalog-user"
      },
      {
        "title": "Ôn kiến thức theo chuyên đề",
        "body": "Chọn Thẻ ôn tập. Khi có quyền Flashcard, bạn có thể đọc Lý thuyết, ôn Thẻ ghi nhớ và làm Tự kiểm tra trong cùng một chuyên đề.",
        "image": "study-topics"
      },
      {
        "title": "Luyện đề hoặc tìm học liệu",
        "body": "Mở Luyện đề để làm trắc nghiệm có thời gian. Mở Tài liệu để đọc slide, đề gốc và lời giải PDF; dùng Hỏi đáp khi cần trao đổi một bài toán.",
        "image": "exams-overview-user"
      }
    ],
    "related": [
      "kich-hoat-khoa-hoc",
      "doc-ly-thuyet",
      "lam-de-tu-do",
      "tim-tai-lieu"
    ]
  },
  {
    "audience": "student",
    "category": "bat-dau",
    "slug": "dang-nhap",
    "title": "Đăng nhập & tạo tài khoản",
    "summary": "Đăng nhập đúng tài khoản trước khi kích hoạt khóa học, lưu bài hoặc tham gia trao đổi.",
    "login": true,
    "action": "Mở đăng nhập",
    "aliases": [
      "Google",
      "GitHub",
      "đăng ký",
      "login"
    ],
    "steps": [
      {
        "title": "Mở Đăng nhập",
        "body": "Bấm Đăng nhập ở góc trên bên phải. Nhập email hoặc tài khoản và mật khẩu; nếu có bước xác minh chống bot, hoàn tất trước khi gửi biểu mẫu.",
        "image": "login-user"
      },
      {
        "title": "Hoặc dùng tài khoản liên kết",
        "body": "Bạn có thể chọn Google hoặc GitHub trong cửa sổ đăng nhập. Hoàn tất ở trang xác thực vừa mở rồi quay về M4A; không đóng tab xác thực giữa chừng.",
        "image": "login-user"
      },
      {
        "title": "Chưa có tài khoản? Chọn Đăng ký ngay",
        "body": "Điền các trường trong biểu mẫu và xác nhận mật khẩu. Đọc lỗi ngay dưới ô nhập nếu thông tin chưa hợp lệ, rồi đăng ký bằng email bạn đang sử dụng.",
        "image": "register-user"
      },
      {
        "title": "Kiểm tra tài khoản sau đăng nhập",
        "body": "Bấm tên hoặc ảnh đại diện trên menu. Kiểm tra đúng email nhận quyền học trước khi kích hoạt hoặc thanh toán một khóa.",
        "image": "navigation-user-menu"
      }
    ],
    "related": [
      "khoi-phuc-tai-khoan",
      "kich-hoat-khoa-hoc"
    ]
  },
  {
    "audience": "student",
    "category": "bat-dau",
    "slug": "khoi-phuc-tai-khoan",
    "title": "Hồ sơ, ảnh đại diện & quên mật khẩu",
    "summary": "Cập nhật thông tin cá nhân và biết cách khôi phục tài khoản khi không đăng nhập được.",
    "href": "/account?tab=profile",
    "action": "Mở thông tin tài khoản",
    "aliases": [
      "avatar",
      "OTP",
      "đổi tên",
      "reset"
    ],
    "steps": [
      {
        "title": "Mở Thông tin tài khoản",
        "body": "Mở menu ảnh đại diện rồi vào trang tài khoản. Chọn Thông tin tài khoản, sửa các trường được phép chỉnh và bấm Lưu thay đổi.",
        "image": "account-profile-user"
      },
      {
        "title": "Chọn và căn chỉnh ảnh đại diện",
        "body": "Bấm biểu tượng sửa ảnh. Chọn ảnh của bạn, kéo để căn vị trí và dùng thanh trượt phóng to hoặc thu nhỏ trước khi lưu.",
        "image": "account-avatar-editor-user"
      },
      {
        "title": "Dùng Quên mật khẩu khi cần",
        "body": "Ở cửa sổ đăng nhập, chọn Quên mật khẩu? và nhập email đăng ký. Nhập hoặc dán mã 6 chữ số từ email rồi bấm Xác nhận mã. Khi mã hợp lệ, đặt mật khẩu mới, nhập lại để xác nhận rồi bấm Đổi mật khẩu. Không chia sẻ mã OTP với người khác.",
        "image": "forgot-password-user"
      },
      {
        "title": "Đăng xuất trên máy dùng chung",
        "body": "Mở menu tài khoản và chọn Đăng xuất sau khi sử dụng. Nếu đăng nhập được nhưng chưa thấy khóa học, kiểm tra lại email thay vì tạo thêm tài khoản.",
        "image": "navigation-user-menu"
      }
    ],
    "issues": [
      {
        "question": "Không nhận được mã xác nhận?",
        "answer": "Kiểm tra email đã nhập và thư rác. Chỉ gửi lại khi biểu mẫu cho phép; nếu vẫn lỗi, liên hệ hỗ trợ kèm ảnh thông báo đã che dữ liệu riêng."
      }
    ],
    "related": [
      "dang-nhap",
      "khoa-hoc-cua-toi",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "kich-hoat-khoa-hoc",
    "title": "Học Toán cao cấp miễn phí",
    "summary": "Kích hoạt khóa Tự học Toán cao cấp cho tài khoản của bạn, rồi chọn bài để bắt đầu.",
    "href": "/course/tu-hoc-toan-cao-cap",
    "action": "Mở khóa miễn phí",
    "aliases": [
      "free",
      "kích hoạt miễn phí"
    ],
    "steps": [
      {
        "title": "Mở khóa có nhãn Học miễn phí",
        "body": "Vào Khóa học và chọn Tự học Toán cao cấp. Đọc lộ trình, đăng nhập đúng tài khoản rồi bấm Kích hoạt miễn phí.",
        "image": "course-free-activation-entry-user"
      },
      {
        "title": "Xác nhận kích hoạt 0đ",
        "body": "Nếu hiện cửa sổ Mở khóa bài giảng, chọn Tiếp tục thanh toán để đến biểu mẫu kích hoạt. Kiểm tra khóa học và tài khoản, sau đó bấm Kích hoạt học miễn phí; bước này không yêu cầu chuyển tiền hoặc quét QR.",
        "image": "course-free-activation-form-user"
      },
      {
        "title": "Thấy Khóa học đã kích hoạt thì vào học",
        "body": "Chờ hệ thống xác nhận quyền học. Khi xuất hiện Khóa học đã kích hoạt, bấm Vào học ngay hoặc chọn một bài trong lộ trình.",
        "image": "course-free-activation-success-user"
      }
    ],
    "notes": [
      "Miễn phí áp dụng cho khóa Tự học Toán cao cấp. Các khóa khác có học phí và trạng thái đăng ký riêng; hãy kiểm tra ngay trên trang khóa học."
    ],
    "related": [
      "hoc-video",
      "khoa-hoc-cua-toi",
      "dang-ky-thanh-toan"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "dang-ky-thanh-toan",
    "title": "Đăng ký khóa học & thanh toán QR",
    "summary": "Kiểm tra học phí, nhập mã giảm giá nếu có và thanh toán đúng đơn để nhận quyền học.",
    "href": "/courses",
    "action": "Xem khóa học",
    "aliases": [
      "mua khóa",
      "PayOS",
      "QR",
      "coupon",
      "chuyển khoản"
    ],
    "needs": [
      "Đăng nhập tài khoản muốn nhận quyền học. Khóa đang mở đăng ký."
    ],
    "notes": [
      "Ảnh thanh toán dùng dữ liệu mẫu để minh họa. Tên khóa, học phí, mã giảm giá và QR trong ảnh không phải một đề nghị bán hay mã để chuyển tiền."
    ],
    "steps": [
      {
        "title": "Kiểm tra khóa và học phí",
        "body": "Đọc chương trình và học phí trên trang khóa, rồi bấm Đăng ký khóa học. Trong cửa sổ mở khóa, chọn Tiếp tục thanh toán.",
        "image": "payment-demo-course-entry"
      },
      {
        "title": "Điền thông tin nhận quyền học",
        "body": "Điền họ tên và số điện thoại liên hệ. Kiểm tra Email tài khoản nhận quyền học; đây là tài khoản được mở khóa sau khi thanh toán được xác nhận.",
        "image": "payment-demo-details"
      },
      {
        "title": "Áp dụng mã giảm giá nếu được cấp",
        "body": "Nhập mã vào ô mã giảm giá rồi bấm Áp dụng. Chỉ tiếp tục khi tổng thanh toán đã cập nhật đúng; bỏ trống ô này nếu bạn không có mã.",
        "image": "payment-demo-coupon"
      },
      {
        "title": "Đọc và xác nhận điều khoản",
        "body": "Mở Điều khoản mua & chính sách hoàn tiền, đọc kỹ và đánh dấu đồng ý khi bạn chấp thuận. Nhập đúng cụm xác nhận đang hiển thị, rồi bấm Tiếp tục với PayOS.",
        "image": "payment-demo-consent"
      },
      {
        "title": "Thanh toán đúng QR của đơn đang mở",
        "body": "Dùng ứng dụng ngân hàng quét QR trên đơn hiện tại và kiểm tra thông tin trước khi xác nhận. Để ý thời gian còn lại; không dùng QR của đơn đã hết hạn hoặc đã hủy.",
        "image": "payment-demo-qr"
      },
      {
        "title": "Chờ xác nhận rồi mở bài học",
        "body": "Quay lại M4A và chờ đối soát, hoặc bấm Kiểm tra giao dịch. Chỉ khi có thông báo quyền học đã kích hoạt, bạn mới vào khóa; việc mở hoặc quét QR chưa tự tạo quyền học.",
        "image": "payment-demo-success-result"
      }
    ],
    "related": [
      "nhap-ma-khoa-hoc",
      "thanh-toan-chua-mo",
      "khoa-hoc-cua-toi"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "nhap-ma-khoa-hoc",
    "title": "Mở khóa học bằng mã kích hoạt",
    "summary": "Có mã được cấp riêng? Nhập mã ngay trên trang của đúng khóa học.",
    "href": "/courses",
    "action": "Chọn khóa học",
    "aliases": [
      "key",
      "code",
      "mã khóa học",
      "TCCK"
    ],
    "notes": [
      "Mã trong ảnh là mã minh họa, không dùng để nhận quyền học thật. Mã khóa học và mã Flashcard được nhập ở hai nơi khác nhau."
    ],
    "steps": [
      {
        "title": "Chọn Tôi có mã kích hoạt",
        "body": "Đăng nhập và mở đúng khóa bạn được cấp mã. Chọn Tôi có mã kích hoạt; trong cửa sổ mở khóa, chọn tab Nhập key nếu chưa được chọn.",
        "image": "course-activation-key-user"
      },
      {
        "title": "Nhập mã rồi kích hoạt",
        "body": "Dán nguyên mã được cấp, kiểm tra không thừa khoảng trắng rồi bấm Kích hoạt khóa học. Mỗi mã chỉ được dùng theo điều kiện cấp mã; không dùng mã minh họa trong hướng dẫn.",
        "image": "course-key-demo-input"
      },
      {
        "title": "Kiểm tra quyền học đã mở",
        "body": "Khi xuất hiện Khóa học đã kích hoạt, chọn bài trong lộ trình để học. Nếu mã báo lỗi, kiểm tra đúng khóa, tài khoản và thông báo lỗi trước khi liên hệ hỗ trợ.",
        "image": "course-key-demo-success"
      }
    ],
    "related": [
      "mo-quyen-on-tap",
      "hoc-video",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "khoa-hoc-cua-toi",
    "title": "Tìm khóa học đã kích hoạt",
    "summary": "Quay lại khóa đã nhận quyền học mà không phải tìm lại trong danh mục.",
    "href": "/account?tab=courses",
    "action": "Mở khóa học của tôi",
    "steps": [
      {
        "title": "Mở menu tài khoản",
        "body": "Bấm tên hoặc ảnh đại diện ở góc trên bên phải. Chọn lối vào Khóa học của tôi trong menu tài khoản.",
        "image": "navigation-user-menu"
      },
      {
        "title": "Chọn khóa trong danh sách",
        "body": "Ở tab Khóa học, tìm đúng khóa đã kích hoạt hoặc được xác nhận thanh toán. Bấm Vào học để trở lại trang lộ trình.",
        "image": "account-courses-user"
      },
      {
        "title": "Chưa thấy khóa? Kiểm tra tài khoản và đơn",
        "body": "Kiểm tra email đang đăng nhập trước. Nếu là đơn cũ cần đối soát, mở mục khôi phục giao dịch và cung cấp thông tin của chính bạn theo biểu mẫu; không chuyển thêm tiền chỉ để thử mở khóa.",
        "image": "account-payment-recovery-user"
      }
    ],
    "related": [
      "hoc-video",
      "thanh-toan-chua-mo",
      "khoi-phuc-tai-khoan"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "hoc-video",
    "title": "Xem video & học tiếp bài đang dở",
    "summary": "Dùng trình phát, danh sách bài và chế độ học tiếp trên M4A.",
    "href": "/account?tab=courses",
    "action": "Chọn khóa để học",
    "steps": [
      {
        "title": "Chọn bài trong lộ trình",
        "body": "Mở khóa và bấm tên bài muốn học. Bài có biểu tượng khóa chỉ mở khi tài khoản có quyền học của khóa đó; các bài xem thử được đánh dấu riêng.",
        "image": "course-curriculum-user"
      },
      {
        "title": "Điều chỉnh trình phát",
        "body": "Dùng phát hoặc tạm dừng, thanh thời gian và nút tua 10 giây. Mở Cài đặt trình phát để chọn tốc độ, tự chuyển bài hoặc tạm dừng khi đổi tab.",
        "image": "course-player-settings-user"
      },
      {
        "title": "Chuyển bài hoặc thu nhỏ cửa sổ",
        "body": "Mở Bài học để chọn bài khác, hoặc dùng Bài tiếp. Nút Thu nhỏ trình phát giữ video trong cửa sổ nhỏ; dùng nút mở rộng để quay lại khung học.",
        "image": "course-player-playlist-user"
      },
      {
        "title": "Mở lại và chọn Xem tiếp",
        "body": "Nếu trình duyệt còn lưu vị trí xem, màn hình sẽ đề nghị Xem tiếp hoặc Từ đầu. Tiến độ này có thể phụ thuộc thiết bị và tùy chọn lưu trên trình duyệt.",
        "image": "course-player-resume-user"
      }
    ],
    "related": [
      "khoa-hoc-cua-toi",
      "cookie-giao-dien"
    ]
  },
  {
    "audience": "student",
    "category": "khoa-hoc",
    "slug": "thanh-toan-chua-mo",
    "title": "Thanh toán xong nhưng chưa vào được?",
    "summary": "Đọc trạng thái đơn và kiểm tra đúng tài khoản trước khi thực hiện giao dịch khác.",
    "href": "/account?tab=courses",
    "action": "Kiểm tra khóa của tôi",
    "steps": [
      {
        "title": "Mở lại kết quả của đúng đơn",
        "body": "Quay lại trang kết quả thanh toán hoặc đơn đang chờ. Nếu hệ thống còn chờ xác nhận, giữ trang mở một lúc và dùng Kiểm tra giao dịch khi có nút này.",
        "image": "payment-demo-pending-result"
      },
      {
        "title": "Kiểm tra email nhận quyền học",
        "body": "Mở menu tài khoản và xem lại email. Nếu đăng nhập nhầm tài khoản, đăng xuất và vào đúng tài khoản đã tạo đơn, rồi kiểm tra tab Khóa học.",
        "image": "account-courses-user"
      },
      {
        "title": "Không dùng lại QR đã đóng",
        "body": "Nếu QR hết hạn hoặc đơn đã hủy, không chuyển theo mã cũ. Nếu đã có tiền chuyển đi, giữ biên nhận và nhờ hỗ trợ đối soát trước khi tạo hoặc thanh toán một đơn khác.",
        "image": "payment-demo-expired"
      },
      {
        "title": "Chuẩn bị thông tin để được đối soát",
        "body": "Giữ mã đơn, email tài khoản và biên nhận cần thiết. Với giao dịch cũ, dùng mục khôi phục trong trang tài khoản nếu được hướng dẫn; không gửi mật khẩu hoặc OTP.",
        "image": "account-payment-recovery-user"
      }
    ],
    "related": [
      "dang-ky-thanh-toan",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "mo-quyen-on-tap",
    "title": "Mở quyền Flashcard",
    "summary": "Đăng nhập, nhập mã Flashcard hoặc kiểm tra quyền đã được cấp cho tài khoản.",
    "href": "/flashcards",
    "action": "Mở Thẻ ôn tập",
    "aliases": [
      "mã flashcard",
      "TCC",
      "quyền hết hạn"
    ],
    "steps": [
      {
        "title": "Đăng nhập tài khoản nhận quyền",
        "body": "Chọn Thẻ ôn tập trên menu và đăng nhập khi được yêu cầu. Quyền Flashcard được kiểm tra theo tài khoản, không theo việc bạn từng mở trang trên máy này.",
        "image": "login-user"
      },
      {
        "title": "Nhập mã ở ô Mã kích hoạt",
        "body": "Nếu trang hiển thị ô Mã kích hoạt, nhập mã Flashcard được cấp và bấm Mở khóa Flashcard. Đây không phải ô nhập key trên trang khóa video.",
        "image": "study-access-demo-input"
      },
      {
        "title": "Nếu quyền đã bị thu hồi, liên hệ hỗ trợ",
        "body": "Khi trang báo Quyền truy cập đã thu hồi, dùng kênh liên hệ để được kiểm tra. Không mua lại hoặc thử nhiều mã chỉ để bỏ qua trạng thái này.",
        "image": "study-access-revoked-user"
      },
      {
        "title": "Chọn chuyên đề khi đã có quyền",
        "body": "Sau khi quyền hợp lệ, khu học hiển thị danh mục chuyên đề. Chọn nội dung bên trái rồi chuyển giữa Lý thuyết, Thẻ ghi nhớ và Tự kiểm tra.",
        "image": "study-topics"
      }
    ],
    "related": [
      "doc-ly-thuyet",
      "on-the-ghi-nho",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "doc-ly-thuyet",
    "title": "Đọc lý thuyết theo chuyên đề",
    "summary": "Chọn đúng mục, đọc điều kiện áp dụng và chuyển sang ôn ngay phần đang học.",
    "href": "/flashcards",
    "action": "Mở khu ôn tập",
    "steps": [
      {
        "title": "Chọn chuyên đề ở danh mục",
        "body": "Chọn một chuyên đề bên trái, hoặc tìm tên chuyên đề trong ô tìm kiếm. Danh mục giúp bạn biết mình đang học phần nào.",
        "image": "study-topics"
      },
      {
        "title": "Đọc công thức cùng điều kiện",
        "body": "Mở Lý thuyết và chọn mục cần đọc. Xem cả giải thích, điều kiện áp dụng và ví dụ thay vì chỉ ghi nhớ công thức.",
        "image": "study-theory"
      },
      {
        "title": "Xem ứng dụng khi chuyên đề có hỗ trợ",
        "body": "Nếu có tab Ứng dụng kinh tế, mở để đọc mô hình và ví dụ liên quan. Sau đó chuyển sang Thẻ ghi nhớ hoặc Tự kiểm tra để đối chiếu mức hiểu.",
        "image": "study-applications"
      },
      {
        "title": "Mở Sổ công thức để tra nhanh",
        "body": "Bấm Sổ công thức ở góc phải phần đầu chuyên đề. Sổ mở thành trang riêng; chọn chuyên đề bên trái hoặc dùng ô Tìm công thức. Bấm Về khu ôn tập để trở lại phần đang học.",
        "image": "cheatsheet-entry-button"
      }
    ],
    "related": [
      "mo-quyen-on-tap",
      "so-cong-thuc",
      "on-the-ghi-nho",
      "tu-kiem-tra"
    ]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "so-cong-thuc",
    "title": "Truy cập Sổ công thức · Cheatsheet",
    "summary": "Mở sổ công thức từ khu ôn tập, tra cứu theo chuyên đề và quay lại bài đang học.",
    "href": "/flashcards/cheatsheet",
    "action": "Mở Sổ công thức",
    "aliases": ["cheatsheet", "cheat sheet", "sổ công thức", "tra công thức"],
    "steps": [
      {
        "title": "Vào Thẻ ôn tập",
        "body": "Chọn Thẻ ôn tập trên thanh menu và đăng nhập tài khoản có quyền Flashcard. Nếu chưa có quyền, làm theo hướng dẫn Mở quyền Flashcard trước.",
        "image": "cheatsheet-open-study"
      },
      {
        "title": "Chọn Sổ công thức ở góc phải",
        "body": "Trong phần đầu chuyên đề, bấm Sổ công thức ở góc phải. Sổ dùng cùng quyền Flashcard và mở thành trang đọc riêng. Bạn cũng có thể dùng nút Mở Sổ công thức ở đầu hướng dẫn này.",
        "image": "cheatsheet-entry-button"
      },
      {
        "title": "Tra cứu và quay lại khu ôn tập",
        "body": "Chọn chuyên đề ở mục lục bên trái hoặc nhập từ khóa vào ô Tìm công thức. Đọc công thức cùng điều kiện áp dụng. Khi cần trở lại bài học, bấm Về khu ôn tập ở góc trên bên trái.",
        "image": "cheatsheet-lookup-return"
      }
    ],
    "related": ["doc-ly-thuyet", "mo-quyen-on-tap", "on-the-ghi-nho"]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "on-the-ghi-nho",
    "title": "Ôn bằng thẻ ghi nhớ",
    "summary": "Tự trả lời trước khi lật thẻ, rồi đánh giá để cập nhật lịch ôn.",
    "href": "/flashcards",
    "action": "Mở thẻ ghi nhớ",
    "steps": [
      {
        "title": "Đọc câu hỏi và tự trả lời",
        "body": "Chọn chuyên đề rồi mở Thẻ ghi nhớ. Thử nêu công thức hoặc lập luận trước khi bấm vào mặt thẻ để xem đáp án.",
        "image": "study-card-front"
      },
      {
        "title": "Đối chiếu và tự đánh giá",
        "body": "Sau khi lật, đọc đáp án và điều kiện. Chọn Cần học lại, Còn phân vân hoặc Đã hiểu và nhớ đúng với mức ghi nhớ của bạn; lựa chọn này cập nhật lịch ôn.",
        "image": "study-card-back"
      },
      {
        "title": "Lọc thẻ cần ôn lại",
        "body": "Mở Lọc & tìm thẻ để xem thẻ đến lịch ôn, thẻ đã đánh dấu hoặc tìm theo nội dung. Dùng biểu tượng đánh dấu để giữ lại những thẻ cần chú ý.",
        "image": "study-card-filters"
      }
    ],
    "notes": [
      "Lịch ôn và dữ liệu cá nhân được giữ trên thiết bị theo tùy chọn lưu. Hãy xuất thẻ cá nhân trước khi đổi máy hoặc xóa dữ liệu trình duyệt."
    ],
    "related": [
      "tu-kiem-tra",
      "the-ca-nhan",
      "cookie-giao-dien"
    ]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "tu-kiem-tra",
    "title": "Tự kiểm tra & xem tiến độ",
    "summary": "Làm các câu kiểm tra trong chuyên đề, đọc giải thích và luyện lại phần chưa đúng.",
    "href": "/flashcards",
    "action": "Mở tự kiểm tra",
    "steps": [
      {
        "title": "Chọn đáp án rồi kiểm tra",
        "body": "Mở tab Tự kiểm tra trong chuyên đề. Chọn một đáp án rồi bấm Kiểm tra đáp án; dùng các số câu để chuyển nhanh.",
        "image": "study-quiz-question"
      },
      {
        "title": "Đọc giải thích trước khi chuyển câu",
        "body": "Đối chiếu đáp án đúng và phần giải thích. Nếu cần, chọn Đọc lại lý thuyết để quay về đúng mục kiến thức liên quan.",
        "image": "study-quiz-explanation"
      },
      {
        "title": "Xem kết quả khi đã kiểm tra đủ câu",
        "body": "Kiểm tra đáp án ở tất cả câu rồi bấm Xem kết quả. Bạn có thể Làm lại toàn bộ hoặc Luyện các câu chưa đúng để tập trung vào phần cần ôn.",
        "image": "study-quiz-result"
      },
      {
        "title": "Theo dõi ở tab Tiến độ",
        "body": "Mở Tiến độ để nhìn lại lượt kiểm tra và hoạt động ôn của chuyên đề. Đây là dữ liệu hỗ trợ tự học trên thiết bị, không phải điểm đánh giá học phần.",
        "image": "study-progress"
      }
    ],
    "related": [
      "doc-ly-thuyet",
      "on-the-ghi-nho"
    ]
  },
  {
    "audience": "student",
    "category": "on-tap",
    "slug": "the-ca-nhan",
    "title": "Tạo, sửa & sao lưu thẻ của tôi",
    "summary": "Biên soạn một thẻ có câu hỏi, lời giải và điều kiện; xuất tệp để giữ bản sao.",
    "href": "/flashcards",
    "action": "Mở Thẻ của tôi",
    "steps": [
      {
        "title": "Tạo thẻ mới trong chuyên đề",
        "body": "Mở Thẻ của tôi rồi chọn Tạo thẻ mới. Chọn chuyên đề và loại thẻ, điền câu hỏi, lời giải và điều kiện áp dụng.",
        "image": "study-personal-editor"
      },
      {
        "title": "Xem trước công thức rồi lưu",
        "body": "Dùng Xem trước công thức để kiểm tra LaTeX và cách trình bày. Quay lại chỉnh sửa nếu cần, rồi bấm Thêm vào bộ thẻ.",
        "image": "study-personal-preview"
      },
      {
        "title": "Sửa hoặc xóa đúng thẻ",
        "body": "Trong danh sách, dùng nút Sửa thẻ để cập nhật. Nút Xóa thẻ hiện xác nhận cho thẻ đó; chọn Giữ lại nếu bạn chưa muốn xóa.",
        "image": "study-personal-delete-confirm"
      },
      {
        "title": "Xuất tệp và nhập khi đổi máy",
        "body": "Bấm Xuất toàn bộ thẻ cá nhân để giữ bản sao. Trên thiết bị cần dùng, chọn Nhập tệp thẻ và mở tệp đã xuất; kiểm tra thông báo nhập trước khi tiếp tục học.",
        "image": "study-personal-list"
      }
    ],
    "notes": [
      "Thẻ cá nhân chưa tự đồng bộ giữa các thiết bị. Tệp sao lưu có thể chứa nội dung bạn tự viết; chỉ chia sẻ khi bạn muốn."
    ],
    "related": [
      "on-the-ghi-nho",
      "cookie-giao-dien"
    ]
  },
  {
    "audience": "student",
    "category": "luyen-de",
    "slug": "lam-de-tu-do",
    "title": "Chọn đề & làm bài trắc nghiệm",
    "summary": "Lọc mã đề, đọc bản gốc và làm lượt luyện có thời gian.",
    "href": "/exams",
    "action": "Mở Luyện đề",
    "steps": [
      {
        "title": "Tìm mã đề và xem đề gốc",
        "body": "Chọn Luyện đề trên menu. Tìm khóa hoặc mã đề, dùng bộ lọc và bấm Xem đề gốc nếu muốn đọc PDF trước khi bắt đầu.",
        "image": "exams-search-user"
      },
      {
        "title": "Bấm Làm đề này và theo dõi thời gian",
        "body": "Thời gian bắt đầu khi bạn vào phòng luyện. Chọn đáp án từng câu; bảng số câu cho biết phần đã làm và giúp chuyển nhanh đến câu khác.",
        "image": "exam-practice-start-user"
      },
      {
        "title": "Đánh dấu câu cần quay lại",
        "body": "Dùng nút Đánh dấu ở câu đang làm nếu cần xem lại. Trước khi nộp, kiểm tra bảng câu hỏi và các câu còn bỏ trống.",
        "image": "exam-practice-answer-user"
      },
      {
        "title": "Xác nhận nộp bài",
        "body": "Bấm Nộp bài và đọc số câu chưa làm trong cửa sổ xác nhận. Chọn Quay lại để làm tiếp hoặc Nộp bài ngay để kết thúc lượt; hết giờ thì hệ thống tự nộp.",
        "image": "exam-practice-submit-user"
      }
    ],
    "notes": [
      "Nếu rời đề khi chưa nộp, hãy đọc cửa sổ cảnh báo. Tiến độ của lượt luyện không được giữ khi bạn chọn thoát không nộp."
    ],
    "related": [
      "ket-qua-luyen-de",
      "lich-su-lam-bai",
      "doc-ly-thuyet"
    ]
  },
  {
    "audience": "student",
    "category": "luyen-de",
    "slug": "ket-qua-luyen-de",
    "title": "Xem kết quả & lời giải bài luyện",
    "summary": "Đối chiếu đáp án và đọc cách giải sau khi hoàn tất lượt luyện.",
    "href": "/exams",
    "action": "Chọn đề luyện",
    "steps": [
      {
        "title": "Đọc tổng kết của lượt vừa làm",
        "body": "Sau khi nộp, xem điểm cùng số câu đúng, sai hoặc bỏ trống. Đọc thang điểm ghi ngay tại màn hình kết quả.",
        "image": "exam-practice-result-user"
      },
      {
        "title": "Chọn câu trong bảng xem lại",
        "body": "Ở phần xem lại, đối chiếu đáp án đã chọn với đáp án đúng. Bấm một dòng để mở lại nội dung câu đó.",
        "image": "exam-practice-review-user"
      },
      {
        "title": "Đọc lời giải và tìm chỗ chưa hiểu",
        "body": "Xem phần giải thích bên dưới câu hỏi. Đối chiếu lập luận với cách làm của bạn, rồi quay lại lý thuyết nếu còn vướng.",
        "image": "exam-practice-explanation-user"
      },
      {
        "title": "Làm lại bằng một lượt mới",
        "body": "Dùng nút làm lại trên màn hình tổng kết khi muốn luyện thêm. Lượt mới bắt đầu lại thời gian và các lựa chọn của bài.",
        "image": "exam-practice-result-user"
      }
    ],
    "related": [
      "lam-de-tu-do",
      "lich-su-lam-bai",
      "tu-kiem-tra"
    ]
  },
  {
    "audience": "student",
    "category": "luyen-de",
    "slug": "lich-su-lam-bai",
    "title": "Xem lịch sử làm bài",
    "summary": "Tìm lượt đã nộp, xem lại điểm số và đối chiếu đáp án của từng câu.",
    "href": "/exams#practice-history",
    "action": "Mở lịch sử luyện đề",
    "aliases": ["lượt làm gần đây", "điểm đã làm", "bài đã nộp", "lịch sử luyện đề"],
    "steps": [
      {
        "title": "Mở Lượt làm gần đây",
        "body": "Vào Luyện đề, kéo đến Lượt làm gần đây phía trên danh sách đề. Mỗi dòng là một lượt đã nộp, gồm tên bộ đề, thời điểm, điểm trên thang 100, số câu đúng và thời gian làm. Chọn Xem lại ở đúng dòng bạn cần.",
        "image": "exam-history-list"
      },
      {
        "title": "Xem lại điểm của lượt đã chọn",
        "body": "Trang Bài đã nộp mở lại kết quả và đáp án đã lưu. Kiểm tra thời điểm nộp bên dưới điểm để phân biệt các lần làm cùng một đề. Nút Lịch sử lượt làm ở góc trên đưa bạn về danh sách; Làm lại bài thi bắt đầu một lượt mới.",
        "image": "exam-history-result"
      },
      {
        "title": "Đối chiếu từng câu và đọc lời giải",
        "body": "Kéo đến Phân tích kết quả chi tiết từng câu. Bấm một dòng để mở câu hỏi, xem lựa chọn của bạn, đáp án đúng và lời giải. Bạn cũng có thể chuyển câu bằng bảng số câu bên phải.",
        "image": "exam-history-review"
      }
    ],
    "notes": [
      "Lịch sử chỉ có các lượt đã nộp; bài đang làm dở chưa xuất hiện ở đây.",
      "Đăng nhập trước khi làm để lưu lượt mới vào tài khoản. Khi chưa đăng nhập, lượt làm được giữ trong trình duyệt này; bật lưu trên thiết bị trong tùy chọn cookie để giữ sau khi đóng trang.",
      "Cột Lưu trữ cho biết lượt được lưu ở Tài khoản, Thiết bị, Phiên này hoặc đang Chờ đồng bộ. Nếu chưa thấy lượt vừa nộp, bấm nút cập nhật bên cạnh tiêu đề."
    ],
    "related": ["lam-de-tu-do", "ket-qua-luyen-de", "cookie-giao-dien"]
  },
  {
    "audience": "student",
    "category": "tai-lieu",
    "slug": "tim-tai-lieu",
    "title": "Tìm & tải học liệu",
    "summary": "Tìm slide, đề thi và tài liệu hỗ trợ theo từ khóa hoặc danh mục.",
    "href": "/resources",
    "action": "Mở Tài liệu",
    "aliases": [
      "slide",
      "Word",
      "download",
      "tải PDF"
    ],
    "steps": [
      {
        "title": "Lọc loại tài liệu cần tìm",
        "body": "Mở Tài liệu trên menu. Chọn tất cả học liệu, slide hoặc tài liệu hỗ trợ theo nhu cầu.",
        "image": "resources-grid-user"
      },
      {
        "title": "Tìm bằng từ khóa",
        "body": "Nhập tên hoặc nội dung liên quan vào ô tìm kiếm. Đổi kiểu lưới hoặc danh sách nếu muốn đọc tiêu đề và mô tả dễ hơn.",
        "image": "resources-search-user"
      },
      {
        "title": "Chọn đúng tệp trong bộ học liệu",
        "body": "Mở tài liệu và xem danh sách tệp nếu có. Kiểm tra tiêu đề tệp đang chọn để phân biệt đề, lời giải và bản đính chính.",
        "image": "document-collection-user"
      },
      {
        "title": "Tải PDF hoặc Word gốc",
        "body": "Dùng Tải PDF hoặc nút tải trong trình đọc. Nếu trang có Tải Word gốc, lựa chọn đó tải tệp Word của tài liệu đang chọn.",
        "image": "document-reader-user"
      }
    ],
    "related": [
      "doc-pdf",
      "tim-kiem-dieu-huong"
    ]
  },
  {
    "audience": "student",
    "category": "tai-lieu",
    "slug": "doc-pdf",
    "title": "Đọc PDF & chọn tệp lời giải",
    "summary": "Đổi trang, điều chỉnh cách hiển thị và tải đúng tài liệu đang đọc.",
    "href": "/resources",
    "action": "Chọn một PDF",
    "steps": [
      {
        "title": "Chọn tệp cần đọc",
        "body": "Với bộ nhiều tệp, chọn tệp trong danh sách đầu trang. Đọc tên và ghi chú đính chính trước khi đối chiếu lời giải.",
        "image": "document-collection-user"
      },
      {
        "title": "Đổi trang trong trình đọc",
        "body": "Dùng nút nhóm trang trước hoặc sau, hoặc nhập số trang vào ô số trang. Chờ trang được dựng xong trước khi tiếp tục thao tác.",
        "image": "document-reader-user"
      },
      {
        "title": "Chọn một hoặc nhiều trang cùng lúc",
        "body": "Đổi số trang hiển thị ở mục Hiển thị. Dùng các nút phóng to, thu nhỏ, vừa trang hoặc xoay để đọc công thức rõ hơn.",
        "image": "document-reader-layout-user"
      },
      {
        "title": "Mở bản gốc hoặc tải xuống",
        "body": "Dùng nút Mở bản gốc hoặc Tải tài liệu trên thanh công cụ. Nếu trình đọc lỗi, mở bản gốc là một cách kiểm tra tệp mà không phải tải lại cả trang.",
        "image": "document-reader-user"
      }
    ],
    "related": [
      "tim-tai-lieu",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "tai-lieu",
    "slug": "doc-bai-viet",
    "title": "Đọc bài viết & để lại phản hồi",
    "summary": "Tìm bài ở Góc đọc, dùng mục lục và trao đổi ngay dưới nội dung.",
    "href": "/blog",
    "action": "Mở Góc đọc",
    "steps": [
      {
        "title": "Tìm bài theo điều bạn muốn đọc",
        "body": "Mở Góc đọc, nhập từ khóa hoặc chọn một chủ đề. Bấm tiêu đề bài để mở nội dung đầy đủ.",
        "image": "blog-search-user"
      },
      {
        "title": "Đi thẳng tới phần cần đọc",
        "body": "Chọn đề mục trong Mục lục. Nếu đề mục có biểu tượng sao chép liên kết, dùng nút đó để chia sẻ đúng phần đang trao đổi.",
        "image": "blog-article-navigation-user"
      },
      {
        "title": "Phản hồi về nội dung bài",
        "body": "Ở bài có phần trao đổi, chọn phản hồi hoặc viết bình luận rõ ý. Sau khi gửi, chờ thông báo thành công; nếu có lỗi, giữ nội dung để thử lại.",
        "image": "blog-comment-user"
      },
      {
        "title": "Đọc tiếp bài liên quan",
        "body": "Cuối bài có các nội dung đọc tiếp. Nếu cần đặt một bài toán riêng có dữ kiện và lời giải, mở Hỏi đáp để cộng đồng dễ theo dõi.",
        "image": "blog-related-user"
      }
    ],
    "related": [
      "dat-cau-hoi",
      "thong-bao"
    ]
  },
  {
    "audience": "student",
    "category": "cong-dong",
    "slug": "dat-cau-hoi",
    "title": "Đặt câu hỏi kèm công thức & ảnh",
    "summary": "Viết đủ đề bài, nêu chỗ đang vướng và kiểm tra trước khi đăng.",
    "href": "/community",
    "action": "Mở Hỏi đáp",
    "aliases": [
      "hỏi bài",
      "LaTeX",
      "gắn thẻ",
      "đính kèm"
    ],
    "steps": [
      {
        "title": "Tìm trước khi hỏi",
        "body": "Dùng ô tìm kiếm, chủ đề và bộ lọc để xem đã có bài tương tự chưa. Đọc lời giải sẵn có trước khi tạo câu hỏi mới.",
        "image": "community-filters-user"
      },
      {
        "title": "Bấm Đặt câu hỏi",
        "body": "Đăng nhập rồi mở trình soạn. Viết tiêu đề cụ thể, chọn chuyên môn và độ khó phù hợp, sau đó đưa đầy đủ dữ kiện vào nội dung.",
        "image": "community-create-question-user"
      },
      {
        "title": "Thêm công thức và ảnh rõ nét",
        "body": "Dùng Công thức toán để chèn ký hiệu hoặc biểu thức. Nếu cần ảnh đề, thêm ảnh rõ nét và kiểm tra ảnh có đủ điều kiện của bài toán.",
        "image": "community-math-tools-user"
      },
      {
        "title": "Gắn chủ đề và xem trước rồi đăng",
        "body": "Thêm chủ đề phù hợp, nêu cách bạn đã thử và xem trước nội dung. Khi đã đủ thông tin, bấm Đăng câu hỏi rồi theo dõi phản hồi ở bài và chuông thông báo.",
        "image": "community-attachments-tags-user"
      }
    ],
    "related": [
      "tra-loi-luu-bai",
      "so-tay-bao-cao",
      "thong-bao"
    ]
  },
  {
    "audience": "student",
    "category": "cong-dong",
    "slug": "tra-loi-luu-bai",
    "title": "Đọc lời giải, trả lời & lưu bài",
    "summary": "Theo dõi lập luận trong một bài toán và lưu nội dung cần ôn lại.",
    "href": "/community",
    "action": "Mở Hỏi đáp",
    "steps": [
      {
        "title": "Đọc đề và lời giải đang có",
        "body": "Mở bài, đọc đầy đủ điều kiện rồi tới phần lời giải. Mục lục bài viết giúp bạn đến nhanh câu hỏi, lời giải hoặc khung viết lời giải.",
        "image": "community-question-detail-user"
      },
      {
        "title": "Trao đổi đúng chỗ",
        "body": "Dùng bình luận dưới lời giải khi chỉ muốn hỏi thêm về một bước. Dùng Viết lời giải khi bạn có cách giải đầy đủ, có thể thêm công thức và ảnh rồi xem trước trước khi gửi.",
        "image": "community-answer-composer-user"
      },
      {
        "title": "Lưu bài cần ôn lại",
        "body": "Dùng biểu tượng lưu ở câu hỏi hoặc trong menu tùy chọn. Bấm lại để bỏ lưu khi không còn cần giữ bài.",
        "image": "community-question-detail-user"
      },
      {
        "title": "Mở lại trong Bài đã lưu",
        "body": "Vào hồ sơ cộng đồng hoặc lối Bài đã lưu trong Hỏi đáp. Danh sách này giúp bạn tìm lại các bài đã lưu của tài khoản hiện tại.",
        "image": "community-saved-list-user"
      }
    ],
    "related": [
      "ho-so-cong-dong",
      "so-tay-bao-cao"
    ]
  },
  {
    "audience": "student",
    "category": "cong-dong",
    "slug": "so-tay-bao-cao",
    "title": "Tra công thức & báo cáo nội dung",
    "summary": "Tìm nhanh công thức hoặc gửi thông tin về một nội dung cần được xem xét.",
    "href": "/community",
    "action": "Mở công cụ Hỏi đáp",
    "steps": [
      {
        "title": "Mở Sổ tay của Phúc",
        "body": "Trong Hỏi đáp, chọn Sổ tay của Phúc. Bạn cũng có thể mở sổ tay từ trình soạn khi đang viết câu hỏi hoặc lời giải.",
        "image": "community-cheatsheet-user"
      },
      {
        "title": "Tìm công thức theo từ khóa",
        "body": "Nhập từ khóa vào ô Tìm công thức hoặc chọn mục kiến thức. Đọc điều kiện đi kèm trước khi dùng công thức trong bài giải.",
        "image": "community-cheatsheet-search-user"
      },
      {
        "title": "Báo cáo đúng nội dung có vấn đề",
        "body": "Tại câu hỏi, lời giải hoặc menu tùy chọn, chọn Báo cáo. Chọn lý do và mô tả ngắn vấn đề rồi gửi; thao tác này gửi yêu cầu xem xét, không tự xóa bài của người khác.",
        "image": "community-report-form-user"
      }
    ],
    "related": [
      "dat-cau-hoi",
      "tra-loi-luu-bai"
    ]
  },
  {
    "audience": "student",
    "category": "cong-dong",
    "slug": "ho-so-cong-dong",
    "title": "Hồ sơ cộng đồng & bảng vàng",
    "summary": "Xem bài đã đăng, bài đã lưu và các cột mốc đóng góp trong Hỏi đáp.",
    "href": "/community/saved",
    "action": "Mở hồ sơ cộng đồng",
    "steps": [
      {
        "title": "Xem hồ sơ và các bài của bạn",
        "body": "Mở hồ sơ cộng đồng từ menu tài khoản. Chuyển giữa Bài toán đã đăng và Bài đã lưu để quản lý nội dung của tài khoản đang dùng.",
        "image": "community-profile-user"
      },
      {
        "title": "Theo dõi danh hiệu và cột mốc",
        "body": "Mở tab Danh hiệu & Cột mốc để xem các mốc đóng góp. Thông tin này khác với điểm của một bài luyện hay một khóa học.",
        "image": "community-badges-user"
      },
      {
        "title": "Mở Bảng vàng tích cực",
        "body": "Ở Hỏi đáp, mở Khám phá rồi chọn Bảng vàng tích cực. Bảng vàng giúp bạn xem những thành viên có đóng góp cho cộng đồng.",
        "image": "community-leaderboard-user"
      }
    ],
    "related": [
      "tra-loi-luu-bai",
      "khoi-phuc-tai-khoan"
    ]
  },
  {
    "audience": "student",
    "category": "ho-tro",
    "slug": "tim-kiem-dieu-huong",
    "title": "Tìm nhanh học liệu trên thanh menu",
    "summary": "Dùng kính lúp để tìm tài liệu và phân biệt với tìm kiếm trong từng tính năng.",
    "href": "/resources",
    "action": "Mở kho học liệu",
    "steps": [
      {
        "title": "Mở kính lúp trên thanh menu",
        "body": "Bấm nút tìm kiếm trên thanh menu. Nhập từ khóa học liệu, chẳng hạn tên chương hoặc một khái niệm.",
        "image": "navigation-search-dialog"
      },
      {
        "title": "Gửi tìm kiếm để tới kho tài liệu",
        "body": "Nhấn Enter hoặc nút tìm trong cửa sổ. M4A chuyển tới kho Tài liệu với từ khóa bạn vừa nhập để bạn chọn kết quả phù hợp.",
        "image": "navigation-search-results"
      },
      {
        "title": "Tìm đúng phạm vi khi cần",
        "body": "Ô tìm trong Hỏi đáp tìm câu hỏi; ô tìm ở Góc đọc tìm bài viết; ô tìm trên trang Hướng dẫn tìm các thao tác sử dụng. Chọn đúng trang trước khi tìm sẽ cho kết quả sát nhu cầu hơn.",
        "image": "community-filters-user"
      }
    ],
    "related": [
      "tim-tai-lieu",
      "doc-bai-viet",
      "dat-cau-hoi"
    ]
  },
  {
    "audience": "student",
    "category": "ho-tro",
    "slug": "thong-bao",
    "title": "Xem & tùy chỉnh thông báo",
    "summary": "Mở nội dung liên quan từ chuông và chọn loại tin bạn muốn nhận.",
    "href": "/notifications/settings",
    "action": "Mở tùy chọn thông báo",
    "steps": [
      {
        "title": "Mở chuông và chọn thông báo",
        "body": "Bấm chuông trên thanh menu. Chọn một thông báo để mở bài viết, trao đổi hoặc cập nhật liên quan; xem các lựa chọn đọc và dọn danh sách ngay trong khung thông báo.",
        "image": "navigation-notifications-user"
      },
      {
        "title": "Chọn loại tin muốn nhận",
        "body": "Mở trang tùy chọn thông báo. Đọc từng nhóm để bật hoặc tắt những loại tin phù hợp với cách bạn sử dụng M4A.",
        "image": "notification-preferences-user"
      },
      {
        "title": "Lưu thay đổi",
        "body": "Sau khi kiểm tra các lựa chọn, bấm Lưu. Nếu trang báo lỗi, giữ nguyên lựa chọn và thử lại theo thông báo thay vì nhấn liên tục.",
        "image": "notification-preferences-save-user"
      }
    ],
    "related": [
      "tra-loi-luu-bai",
      "lien-he-ho-tro"
    ]
  },
  {
    "audience": "student",
    "category": "ho-tro",
    "slug": "cookie-giao-dien",
    "title": "Giao diện, ngôn ngữ & dữ liệu trên máy",
    "summary": "Chọn cách hiển thị và hiểu dữ liệu học tập nào phụ thuộc trình duyệt đang dùng.",
    "href": "/flashcards",
    "action": "Mở khu ôn tập",
    "aliases": [
      "dark mode",
      "sáng tối",
      "cookie",
      "mất tiến độ"
    ],
    "steps": [
      {
        "title": "Chọn giao diện",
        "body": "Mở nút giao diện trên thanh menu. Chọn sáng, tối hoặc theo hệ thống trong các lựa chọn đang hiển thị.",
        "image": "navigation-theme-menu"
      },
      {
        "title": "Đổi ngôn ngữ",
        "body": "Mở nút ngôn ngữ và chọn ngôn ngữ được hỗ trợ. Học liệu và nội dung do tác giả soạn có thể vẫn giữ ngôn ngữ gốc.",
        "image": "navigation-language-menu"
      },
      {
        "title": "Đọc lựa chọn lưu trên thiết bị trước khi xác nhận",
        "body": "Mở Cài đặt cookie ở chân trang. Tùy chọn lưu trên thiết bị ảnh hưởng thẻ cá nhân và tiến độ ôn; xuất thẻ trước khi tắt lưu hoặc xóa dữ liệu trình duyệt.",
        "image": "privacy-cookie-options"
      }
    ],
    "related": [
      "the-ca-nhan",
      "hoc-video"
    ]
  },
  {
    "audience": "student",
    "category": "ho-tro",
    "slug": "lien-he-ho-tro",
    "title": "Liên hệ hỗ trợ & tư vấn lộ trình",
    "summary": "Chọn đúng kênh và gửi đủ thông tin để vấn đề được kiểm tra nhanh hơn.",
    "href": "https://zalo.me/0833830322",
    "external": true,
    "action": "Mở Zalo hỗ trợ",
    "steps": [
      {
        "title": "Mở Hỗ trợ & Liên hệ",
        "body": "Bấm nút hỗ trợ ở góc dưới trang. Chọn Zalo, email hoặc kênh đang hiển thị phù hợp với yêu cầu của bạn.",
        "image": "support-launcher-user"
      },
      {
        "title": "Chuẩn bị nội dung rõ ràng",
        "body": "Gửi đường dẫn trang, tính năng, thao tác vừa làm và ảnh thông báo lỗi. Với thanh toán, thêm mã đơn và biên nhận cần thiết; che mật khẩu, OTP và dữ liệu ngân hàng không liên quan.",
        "image": "account-payment-recovery-user"
      },
      {
        "title": "Dùng Tư vấn lộ trình khi cần chọn cách học",
        "body": "Chọn Tư vấn lộ trình nếu muốn trao đổi về nhu cầu học. Điền thông tin và hoàn tất xác minh trong biểu mẫu trước khi gửi; đây không phải bước tự tạo quyền học.",
        "image": "support-consultation-user"
      }
    ],
    "related": [
      "thanh-toan-chua-mo",
      "khoi-phuc-tai-khoan"
    ]
  }
];
export const quickStarts = [];
export const commonQuestions = [];
export const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLocaleLowerCase('vi').replace(/\s+/g, ' ').trim();
export const guideBySlug = slug => guides.find(item => item.slug === slug);
export const categoryById = id => categories.find(item => item.id === id);
export const readingMinutes = item => Math.max(1, Math.ceil([item.summary,...item.steps.map(row=>row.title+' '+row.body)].join(' ').split(/\s+/).length/200));
export function searchGuides(query, category='', audience='all'){const words=fold(query).split(' ').filter(Boolean);return guides.map(item=>{if(category && item.category!==category || audience!=='all' && item.audience!==audience)return null;const title=fold(item.title+' '+(item.aliases||[]).join(' '));const body=fold([item.summary,categoryById(item.category)?.title,...item.steps.map(row=>row.title+' '+row.body)].join(' '));if(!words.every(word=>title.includes(word)||body.includes(word)))return null;return {item,score:words.reduce((score,word)=>score+(title.includes(word)?5:1),0)};}).filter(Boolean).sort((a,b)=>b.score-a.score).map(row=>row.item);}

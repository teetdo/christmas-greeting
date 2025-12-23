/**
 * ========================================
 * CHRISTMAS GREETING WEBSITE
 * JavaScript - Tương tác & Hiệu ứng
 * ========================================
 */

// ========== KHỞI TẠO BIẾN GLOBAL ==========

let isSnowing = false;
let isMusicPlaying = false;
const snowflakesContainer = document.querySelector('.snowflakes');
const musicBtn = document.getElementById('musicBtn');
const snowBtn = document.getElementById('snowBtn');
const christmasMusic = document.getElementById('christmasMusic');
const christmasVoice = document.getElementById('christmasVoice');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

// ========== SETUP ÂM THANH ==========

/**
 * Thiết lập URL nhạc Jingle Bells từ file cục bộ
 * Giảm volume để làm nổi bật câu chúc
 */
function setupAudio() {
    // Sử dụng file nhạc nền cục bộ - giảm volume
    christmasMusic.src = 'assets/audio/audio.mp3';
    christmasMusic.volume = 0.15; // Giảm xuống 0.15 để nhạc nền nhỏ hơn
    christmasMusic.loop = true;
    
    // Sử dụng file tiếng chúc cục bộ
    christmasVoice.src = 'assets/audio/thu hoai.mp3';
    christmasVoice.volume = 0.4; // Âm thanh chúc to hơn
    christmasVoice.loop = false; // Không lặp
    
    // Tự động phát nhạc khi trang tải
    try {
        christmasMusic.play().then(() => {
            isMusicPlaying = true;
            musicBtn.textContent = '🔇 Tắt nhạc Giáng Sinh';
            musicBtn.style.opacity = '1';
        }).catch(err => {
            console.log('Autoplay bị chặn. Nhấn nút để phát nhạc.');
            isMusicPlaying = false;
            musicBtn.textContent = '🎵 Bật nhạc Giáng Sinh';
            musicBtn.style.opacity = '0.7';
        });
        
        christmasVoice.play().catch(err => {
            console.log('Voice autoplay bị chặn.');
        });
    } catch (error) {
        console.error('Lỗi autoplay:', error);
        isMusicPlaying = false;
    }
}

// ========== MODAL ẢNH PHÓNG TO ==========

/**
 * Mở modal để hiển thị ảnh phóng to
 * @param {string} imageSrc - Đường dẫn tới ảnh
 */
function openImageModal(imageSrc) {
    modalImage.src = imageSrc;
    imageModal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Ngăn scroll
}

/**
 * Đóng modal
 */
function closeImageModal() {
    imageModal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Cho phép scroll
}

// Sự kiện đóng modal
closeModal.addEventListener('click', closeImageModal);

// Đóng modal khi click ngoài ảnh
imageModal.addEventListener('click', function(e) {
    if (e.target === imageModal) {
        closeImageModal();
    }
});

// Đóng modal khi nhấn phím Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && imageModal.classList.contains('show')) {
        closeImageModal();
    }
});

// ========== ĐIỀU KHIỂN NHẠC ==========

/**
 * Bật/Tắt nhạc Giáng Sinh
 * Thay đổi trạng thái của biến isMusicPlaying và cập nhật UI
 */
function toggleMusic() {
    if (isMusicPlaying) {
        // Nếu đang phát, dừng lại
        christmasMusic.pause();
        christmasVoice.pause();
        christmasMusic.currentTime = 0;
        christmasVoice.currentTime = 0;
        isMusicPlaying = false;
        musicBtn.textContent = '🎵 Bật nhạc Giáng Sinh';
        musicBtn.style.opacity = '0.7';
    } else {
        // Nếu không phát, bắt đầu phát
        try {
            christmasMusic.play().catch(err => {
                console.log('Không thể phát âm thanh. Chi tiết lỗi:', err.message);
            });
            christmasVoice.play().catch(err => {
                console.log('Không thể phát voice. Chi tiết lỗi:', err.message);
            });
            isMusicPlaying = true;
            musicBtn.textContent = '🔇 Tắt nhạc Giáng Sinh';
            musicBtn.style.opacity = '1';
        } catch (error) {
            console.error('Lỗi khi phát nhạc:', error);
        }
    }
}

// ========== TẠO TUYẾT & HÌNH ẢNH RƠI ==========

/**
 * Danh sách các hình ảnh có sẵn
 */
const images = [
    'assets/images/fuck.jpg',
    'assets/images/tym.jpg',
    'assets/images/tải xuống.jpg',
    'assets/images/tải xuống1.jpg'
];

/**
 * Tạo một bông tuyết hoặc hình ảnh rơi ngẫu nhiên
 * @returns {HTMLElement} - Phần tử tuyết hoặc hình ảnh
 */
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    // 60% là tuyết, 40% là hình ảnh
    const isImage = Math.random() < 0.4;
    
    if (isImage) {
        // Tạo hình ảnh
        const img = document.createElement('img');
        const randomImage = images[Math.floor(Math.random() * images.length)];
        img.src = randomImage;
        img.alt = 'Christmas image';
        img.style.width = '40px';
        img.style.height = '40px';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '5px';
        img.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
        
        // Thêm sự kiện click để phóng to ảnh
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            openImageModal(this.src);
        });
        
        img.onerror = function() {
            // Nếu hình ảnh không tải được, thay bằng tuyết
            this.style.display = 'none';
            snowflake.textContent = '❄️';
            snowflake.style.fontSize = '1em';
        };
        snowflake.appendChild(img);
        snowflake.style.width = '40px';
        snowflake.style.height = '40px';
    } else {
        // Tạo tuyết thông thường
        snowflake.textContent = '❄️';
        const size = Math.random() * 0.4 + 0.8;
        snowflake.style.fontSize = size + 'em';
    }

    // Vị trí X ngẫu nhiên
    const left = Math.random() * window.innerWidth;
    snowflake.style.left = left + 'px';

    // Thời gian rơi ngẫu nhiên (8 - 15 giây)
    const duration = Math.random() * 7 + 8;
    snowflake.style.animationDuration = duration + 's';

    // Độ trễ ngẫu nhiên
    const delay = Math.random() * 2;
    snowflake.style.animationDelay = delay + 's';

    return snowflake;
}

/**
 * Bắt đầu/Dừng hiệu ứng tuyết rơi
 */
function toggleSnow() {
    if (isSnowing) {
        // Dừng tuyết rơi
        snowflakesContainer.innerHTML = '';
        isSnowing = false;
        snowBtn.textContent = '❄️ Tạo tuyết rơi';
        snowBtn.style.opacity = '0.7';
    } else {
        // Bắt đầu tuyết rơi
        isSnowing = true;
        snowBtn.textContent = '🛑 Dừng tuyết rơi';
        snowBtn.style.opacity = '1';

        // Tạo tuyết rơi liên tục
        const snowInterval = setInterval(() => {
            if (!isSnowing) {
                clearInterval(snowInterval);
                return;
            }

            // Tạo từ 1-3 bông tuyết mỗi lần
            const snowflakeCount = Math.random() * 3 + 1;
            for (let i = 0; i < snowflakeCount; i++) {
                const snowflake = createSnowflake();
                snowflakesContainer.appendChild(snowflake);

                // Xóa bông tuyết sau khi rơi xong để tiết kiệm bộ nhớ
                setTimeout(() => {
                    snowflake.remove();
                }, 15000);
            }
        }, 300); // Tạo tuyết mỗi 300ms
    }
}

// ========== SỰ KIỆN CLICK NÚT ==========

/**
 * Gán sự kiện click cho các nút bấm
 */
musicBtn.addEventListener('click', toggleMusic);
snowBtn.addEventListener('click', toggleSnow);

// ========== HIỆU ỨNG CHỮ FADE-IN ==========

/**
 * Tạo hiệu ứng fade-in cho các phần tử khi trang tải
 */
function initFadeInAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
        }, (index + 1) * 200);
    });
}

// ========== HỖ TRỢ KEYBOARD ==========

/**
 * Hỗ trợ bàn phím:
 * - Space: Bật/tắt tuyết
 * - M: Bật/tắt nhạc
 */
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        toggleSnow();
    } else if (e.key.toLowerCase() === 'm') {
        toggleMusic();
    }
});

// ========== XỬ LÝ ÂM THANH KHÔNG HỖ TRỢ ==========

/**
 * Xử lý khi âm thanh không thể tải
 */
christmasMusic.addEventListener('error', (e) => {
    console.warn('Không thể tải file âm thanh. Chi tiết:', e);
    console.log('Lợi ích: Trang vẫn hoạt động bình thường mà không có nhạc.');
});

// ========== KHỞI TẠO TRANG ==========

/**
 * Hàm khởi tạo chính - gọi khi trang tải xong
 */
function initialize() {
    // Setup âm thanh
    setupAudio();

    // Khởi tạo fade-in animations
    initFadeInAnimations();

    // Log thông báo khởi tạo
    console.log('🎄 Christmas Greeting Website đã sẵn sàng!');
    console.log('Phím tắt:');
    console.log('- Space: Bật/tắt tuyết rơi');
    console.log('- M: Bật/tắt nhạc');
}

// ========== GỌI KHỞI TẠO KHI TRANG TẢI ==========

if (document.readyState === 'loading') {
    // Trang vẫn đang tải
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    // Trang đã tải xong
    initialize();
}

// ========== HIỆU ỨNG NHỎ THÊM ==========

/**
 * Thêm hiệu ứng click nhỏ khi bấm nút
 */
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Tạo hiệu ứng ripple
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== CONSOLE MESSAGE ==========

/**
 * Thông báo trong console khi mở devtools
 */
console.clear();
console.log('%c🎄 MERRY CHRISTMAS! 🎅', 'font-size: 20px; color: #FF0000; font-weight: bold; text-shadow: 0 0 10px gold;');
console.log('%cChúc bạn một mùa Giáng Sinh an lành! ❤️', 'font-size: 14px; color: #FFD700; font-weight: bold;');
console.log('%cWebsite được viết bằng HTML5, CSS3 & JavaScript thuần', 'font-size: 12px; color: #00FF00;');

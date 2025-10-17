// ==========================================================
// ✨✨ PHẦN CHỈNH SỬA CỦA BẠN BẮT ĐẦU TỪ ĐÂY ✨✨
// ==========================================================

// 1. DÁN CÁC CÂU HỎI DEEP TALK VÀO ĐÂY
const questions = [
    "Kỷ niệm nào về chúng ta khiến bạn mỉm cười mỗi khi nghĩ về?",
    "Điều gì ở bạn mà bạn nghĩ rằng tôi chưa khám phá hết?",
    "Nếu có một ngày hoàn hảo, ngày đó của chúng ta sẽ diễn ra như thế nào?",
    "Bạn cảm thấy được yêu thương nhất khi tôi làm điều gì?",
    "Nỗi sợ lớn nhất của bạn trong mối quan hệ này là gì?",
    "Mục tiêu lớn nhất trong 5 năm tới của bạn là gì, và tôi có thể giúp gì?",
    "Bạn định nghĩa 'hạnh phúc' như thế nào?",
    "Ký ức tuổi thơ nào ảnh hưởng đến con người bạn hôm nay?",
    "Điều gì bạn muốn chúng ta cùng nhau học hỏi hoặc trải nghiệm?",
    "Theo bạn, yếu tố quan trọng nhất để duy trì tình yêu là gì?",
    // Thêm 20 câu hỏi nữa vào đây...
    "Câu 11...",
    "Câu 12...",
    "Câu 13...",
    "Câu 14...",
    "Câu 15...",
    "Câu 16...",
    "Câu 17...",
    "Câu 18...",
    "Câu 19...",
    "Câu 20...",
    "Câu 21...",
    "Câu 22...",
    "Câu 23...",
    "Câu 24...",
    "Câu 25...",
    "Câu 26...",
    "Câu 27...",
    "Câu 28...",
    "Câu 29...",
    "Câu 30: Bạn yêu tôi vì điều gì nhất?"
];

// 2. DÁN ĐƯỜNG DẪN CÁC TẤM ẢNH SAU LÁ BÀI VÀO ĐÂY
// (Lưu ảnh trong thư mục 'images' cho dễ quản lý)
const cardBackImages = [
    'https://drive.google.com/file/d/1AHJc2bU0Dt27Jf95MK9MkrvfpYXwc7dA/view?usp=drive_link', 
'https://drive.google.com/file/d/1eI64OSklu9-Jv5rmmWQdPpqK6135sy5v/view?usp=drive_link',
'https://drive.google.com/file/d/1V_FoIptCQW2vsFmXV6SRxeq_hI76n3yw/view?usp=drive_link', 
'https://drive.google.com/file/d/1KOjMIiscjGwSSahks76Z2ouLoGk9HFnF/view?usp=drive_link', 
'https://drive.google.com/file/d/1iN8FY6PkbgJveKYUq_MXGX-I6gyniCkM/view?usp=drive_link', 
'https://drive.google.com/file/d/1tqvL-YiogRIWMm8VwJpGSimhAVIrh2Y8/view?usp=drive_link', 
'https://drive.google.com/file/d/1AZIuYrFRTFAEOFYZ2SogeolnzByFd9rJ/view?usp=drive_link', 
'https://drive.google.com/file/d/1DEOiBpdeLNri2sgd04sdPuOIr35zn70V/view?usp=drive_link', 
'https://drive.google.com/file/d/1aQtkr009_3PRxiwolyFTc8zoVKS6fwLe/view?usp=drive_link', 
'https://drive.google.com/file/d/1qkFjb2IwsbHNp-M6dbo9mBAyBPK5dSii/view?usp=drive_link', 
'https://drive.google.com/file/d/17DqL7uhAMrq63Ba4xZV9HVLorPrqVqDp/view?usp=drive_link', 
'https://drive.google.com/file/d/1bKuxkrlYEeZ1X7Scov-LZxh9cTQMiHqJ/view?usp=drive_link', 
'https://drive.google.com/file/d/1HY9Y1zmKy7FybKqeEvDTcqUA16P5GJcw/view?usp=drive_link', 
'https://drive.google.com/file/d/1oJmLBjcRJMecvTmsbqSTY66Ecnj_6vwF/view?usp=drive_link',
    // Thêm bao nhiêu ảnh tùy ý...
];

// 3. CHỈNH SỬA LỜI NHẮN CUỐI CÙNG VÀ ẢNH BÓ HOA
const finalMessage = "Cảm ơn em đã cùng anh đi qua những câu hỏi này. Mỗi câu trả lời đều khiến anh hiểu và yêu em nhiều hơn. Mãi yêu! ❤️";
const bouquetImagePath = 'images/bouquet.png'; // Đường dẫn đến ảnh bó hoa

// ==========================================================
// ✨✨ KẾT THÚC PHẦN CHỈNH SỬA CỦA BẠN ✨✨
// (Không cần chỉnh sửa code bên dưới nếu bạn không rành)
// ==========================================================

// --- PHẦN LOGIC CỦA TRANG WEB ---

const card = document.querySelector('.card');
const cardFront = document.querySelector('.card-front p');
const cardBackImage = document.getElementById('card-back-image');
const progressText = document.getElementById('progress-text');
const finalScreen = document.getElementById('final-message-screen');
const finalMessageText = document.getElementById('final-message-text');
const bouquetImage = document.getElementById('bouquet-image');

let currentQuestionIndex = -1;
let isFlipping = false;
let shuffledImages = [];

// Xáo trộn mảng hình ảnh
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Hàm bắt đầu trò chơi
function startGame() {
    shuffledImages = shuffleArray([...cardBackImages]);
    updateProgress();
}

// Hàm lật bài
function flipCard() {
    if (isFlipping) return;

    isFlipping = true;
    card.classList.toggle('flipped');

    if (!card.classList.contains('flipped')) {
        // Lật úp lại để chuẩn bị cho câu hỏi tiếp theo
        setTimeout(nextQuestion, 600);
    } else {
        // Vừa lật ra ảnh, không làm gì cả
        isFlipping = false;
    }
}

// Hàm chuyển sang câu hỏi tiếp theo
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex >= questions.length) {
        showFinalMessage();
        return;
    }

    // Cập nhật câu hỏi và hình ảnh mới
    cardFront.textContent = questions[currentQuestionIndex];
    const imageIndex = currentQuestionIndex % shuffledImages.length;
    cardBackImage.src = shuffledImages[imageIndex];

    updateProgress();
    isFlipping = false;
}

// Cập nhật tiến độ
function updateProgress() {
    progressText.textContent = `Câu hỏi ${currentQuestionIndex + 1} / ${questions.length}`;
}

// Hiển thị màn hình cuối cùng
function showFinalMessage() {
    finalMessageText.textContent = finalMessage;
    bouquetImage.src = bouquetImagePath;
    finalScreen.classList.remove('hidden');
    
    // Tạo hiệu ứng trái tim bay
    setInterval(createHeart, 200);
}

// Hàm tạo trái tim
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.innerHTML = '❤️'; // có thể đổi thành các sticker khác như '💖', '✨', '⭐'
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Khởi chạy
startGame();
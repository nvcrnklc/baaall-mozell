/* =====================================
   1. GENEL DEĞİŞKENLER
===================================== */

// Şu anda hangi sayfada olduğumuzu tutar.
let currentPage = 1;

// Toplam sayfa sayısı.
const totalPages = 6;

// Yazı animasyonunun hızı.
const typingSpeed = 45;

// Yazı animasyonunun çalışıp çalışmadığını kontrol eder.
let isTyping = false;

// Mevcut yazı animasyonunu saklar.
let typingTimeout;


/* =====================================
   2. HARF HARF YAZMA SİSTEMİ
===================================== */

// Verilen yazıyı harf harf ekrana yazdırır.
function typeText(element, callback) {

    if (!element) {
        if (callback) callback();
        return;
    }

    const text = element.dataset.text || "";

    let index = 0;

    // Önce eski yazı animasyonunu durdur.
    clearTimeout(typingTimeout);

    // Yazı alanını temizle.
    element.textContent = "";

    isTyping = true;

    // Yazının tamamını anında göstermek için tıklama.
    function showFullText() {

        clearTimeout(typingTimeout);

        element.textContent = text;

        isTyping = false;

        element.onclick = null;

        if (callback) callback();
    }

    element.onclick = showFullText;

    // Harfleri sırayla yazdır.
    function writeLetter() {

        if (index < text.length) {

            element.textContent += text.charAt(index);

            index++;

            typingTimeout = setTimeout(
                writeLetter,
                typingSpeed
            );

        } else {

            isTyping = false;

            element.onclick = null;

            if (callback) callback();

        }

    }

    writeLetter();
}


/* =====================================
   3. SAYFA YAZILARINI BAŞLATMA
===================================== */

// Sayfadaki yazıları sırayla çalıştırır.
function startPageTyping(pageNumber) {

    const page = document.getElementById(
        "page" + pageNumber
    );

    if (!page) return;

    // Bu sayfadaki bütün yazıları bul.
    const texts = page.querySelectorAll(".typing-text");

    let index = 0;

    // Her yazı bittikten sonra diğerine geç.
    function nextText() {

        if (index >= texts.length) {

            // Bütün yazılar bittikten sonra
            // sayfaya özel işlemleri başlat.
            pageReady(pageNumber);

            return;
        }

        const currentText = texts[index];

        index++;

        typeText(currentText, function () {

            // Yazılar arasında kısa bekleme.
            setTimeout(nextText, 450);

        });

    }

    nextText();

}


/* =====================================
   4. SAYFA HAZIRLIK İŞLEMLERİ
===================================== */

// Yazılar bittikten sonra çalışır.
function pageReady(pageNumber) {

    // İlk sayfanın devam butonu.
    if (pageNumber === 1) {

        showButton(
            document.querySelector("#page1 .continue-btn")
        );

    }

    // Oyun sayfası.
    if (pageNumber === 2) {

        startHeartGame();

    }

    // Soru sayfasında cevap bekle.
    if (pageNumber === 3) {

        document.querySelector(".answer-options").style.opacity = "1";

    }

    // Bulmaca sayfasında parçaları göster.
    if (pageNumber === 4) {

        document.getElementById("puzzleArea").style.opacity = "1";

    }

    // Mektup sayfasında zarfı göster.
    if (pageNumber === 5) {

        document.getElementById("letterContainer").style.opacity = "1";

    }

    // Final sayfasında butonları göster.
    if (pageNumber === 6) {

        document.querySelector(".final-buttons").style.opacity = "1";

    }

}


/* =====================================
   5. BUTON GÖSTERME ANİMASYONU
===================================== */

function showButton(button) {

    if (!button) return;

    button.classList.remove("hidden");

    button.style.animation = "pageEnter 0.6s ease";

}


/* =====================================
   6. SAYFA GEÇİŞLERİ
===================================== */

function nextPage() {

    // Yazı yazılırken sayfa değiştirilmesini önle.
    if (isTyping) return;

    if (currentPage >= totalPages) return;

    // Mevcut sayfayı kapat.
    document.getElementById(
        "page" + currentPage
    ).classList.remove("active");

    // Sonraki sayfaya geç.
    currentPage++;

    const next = document.getElementById(
        "page" + currentPage
    );

    next.classList.add("active");

    // Sayfa numarasını güncelle.
    document.getElementById("pageNumber").textContent =
        String(currentPage).padStart(2, "0");

    // Yeni sayfanın yazılarını başlat.
    startPageTyping(currentPage);

}


/* =====================================
   7. KALP YAKALAMA OYUNU
===================================== */

let heartScore = 0;

const requiredHearts = 5;


// Oyunu başlat.
function startHeartGame() {

    heartScore = 0;

    updateHeartScore();

    const playground = document.getElementById(
        "heartPlayground"
    );

    playground.innerHTML = "";

    // 5 tane kalp oluştur.
    for (let i = 0; i < requiredHearts; i++) {

        const heart = document.createElement("button");

        heart.className = "game-heart";

        heart.textContent = "♥";

        heart.style.left =
            Math.random() * 80 + "%";

        heart.style.top =
            Math.random() * 75 + "%";

        heart.style.animation =
            "heartbeat 1.2s infinite";

        heart.addEventListener("click", function () {

            // Kalp daha önce yakalanmışsa işlem yapma.
            if (heart.disabled) return;

            heart.disabled = true;

            heart.style.transform = "scale(0)";

            heart.style.opacity = "0";

            heartScore++;

            updateHeartScore();

            // Beş kalp tamamlandıysa.
            if (heartScore >= requiredHearts) {

                document.getElementById(
                    "heartScore"
                ).textContent = "5 / 5";

                setTimeout(function () {

                    showButton(
                        document.getElementById("gameContinue")
                    );

                }, 500);

            }

        });

        playground.appendChild(heart);

    }

}


// Skoru güncelle.
function updateHeartScore() {

    document.getElementById("heartScore").textContent =
        heartScore + " / " + requiredHearts;

}


/* =====================================
   8. SORU SEÇME SİSTEMİ
===================================== */

function selectAnswer(button) {

    const buttons = document.querySelectorAll(".answer-btn");

    // Önce bütün seçimleri temizle.
    buttons.forEach(function (item) {

        item.classList.remove("selected");

    });

    // Seçilen cevabı işaretle.
    button.classList.add("selected");

    // Cevaba göre mesaj göster.
    const message = document.getElementById(
        "answerMessage"
    );

    const answer = button.textContent.trim();

    const messages = {

        "biraz utangaç":
            "bunu nereden anladın ya...",

        "çok konuşkan":
            "senin yanında biraz öyle oluyorum galiba",

        "tatlı ama inatçı":
            "itiraz edemeyeceğim bir cevap oldu",

        "hepsi olabilir":
            "beni baya çözmüşsün sen"

    };

    message.textContent = "";

    typeText(message, null);

    // Seçilen cevaba özel yazıyı yazdır.
    message.dataset.text = messages[answer] || "güzel cevapmış";

    typeText(message, function () {

        setTimeout(function () {

            showButton(
                document.getElementById("questionContinue")
            );

        }, 500);

    });

}


/* =====================================
   9. KALP BULMACASI
===================================== */

// Bulmacanın doğru sıralaması.
const correctOrder = ["♥", "♡", "♡", "♥"];

// Başlangıçtaki parçalar.
let puzzleOrder = ["♡", "♥", "♡", "♥"];

// Kullanıcının seçtiği parçalar.
let selectedPieces = [];


// Bulmaca parçalarına tıklandığında çalışır.
function movePiece(button) {

    // Tamamlandıysa tekrar işlem yapma.
    if (document.getElementById("puzzleContinue").classList.contains("hidden") === false) {
        return;
    }

    // Aynı parçayı tekrar seçme.
    if (selectedPieces.includes(button)) return;

    selectedPieces.push(button);

    button.classList.add("correct");

    button.style.transform = "scale(0.9)";

    // Dört parça seçildiğinde kontrol et.
    if (selectedPieces.length === 4) {

        const result = selectedPieces.map(function (piece) {
            return piece.textContent;
        });

        const isCorrect = result.every(function (value, index) {
            return value === correctOrder[index];
        });

        const message = document.getElementById(
            "puzzleMessage"
        );

        if (isCorrect) {

            message.dataset.text = "işte böyle, sonunda tamamlandı!";

            typeText(message, function () {

                showButton(
                    document.getElementById("puzzleContinue")
                );

            });

        } else {

            message.dataset.text = "olmadı galiba, bi daha dene";

            typeText(message);

            setTimeout(function () {

                selectedPieces.forEach(function (piece) {

                    piece.classList.remove("correct");

                    piece.style.transform = "";

                });

                selectedPieces = [];

            }, 1200);

        }

    }

}


/* =====================================
   10. MEKTUP AÇMA SİSTEMİ
===================================== */

function openLetter() {

    const envelope = document.getElementById(
        "letterContainer"
    );

    const letter = document.getElementById(
        "letterContent"
    );

    // Zaten açılmışsa tekrar açma.
    if (!letter.classList.contains("hidden")) return;

    // Zarfı gizle.
    envelope.classList.add("hidden");

    // Mektubu göster.
    letter.classList.remove("hidden");

    // Mektup içeriği.
    letter.innerHTML = "";

    const letterText = document.createElement("p");

    letterText.textContent = "";

    letterText.dataset.text =
        "MEKTUP YERİ";

    letter.appendChild(letterText);

    // Mektubu harf harf yaz.
    typeText(letterText, function () {

        setTimeout(function () {

            showButton(
                document.getElementById("letterContinue")
            );

        }, 700);

    });

}


/* =====================================
   11. FİNAL BUTONLARI
===================================== */

// Evet butonuna basıldığında.
function sayYes() {

    const response = document.getElementById(
        "finalResponse"
    );

    response.dataset.text =
        "şu an dünyanın en mutlu insanı olabilirim... ♡";

    typeText(response);

    // Küçük kalp patlaması.
    createHeartExplosion();

}


// Biraz düşüneyim butonuna basıldığında.
function sayThink() {

    const response = document.getElementById(
        "finalResponse"
    );

    response.dataset.text =
        "tabii ki, acelemiz yok. yeter ki içinden geldiği gibi karar ver ♡";

    typeText(response);

}


/* =====================================
   12. KALP PATLAMASI
===================================== */

function createHeartExplosion() {

    const hearts = ["♥", "♡", "❤"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.top =
            Math.random() * 100 + "vh";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.color = "#ff82a5";

        heart.style.pointerEvents = "none";

        heart.style.zIndex = "999";

        heart.style.animation =
            "floatHeart 3s linear forwards";

        document.body.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 3000);

    }

}


/* =====================================
   13. ARKA PLANDA UÇUŞAN KALPLER
===================================== */

function createBackgroundHearts() {

    const background = document.getElementById(
        "heartsBackground"
    );

    const symbols = ["♡", "♥", "❤"];

    // 18 tane arka plan kalbi.
    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.animationDuration =
            Math.random() * 8 + 7 + "s";

        heart.style.animationDelay =
            Math.random() * 10 + "s";

        heart.style.fontSize =
            Math.random() * 18 + 12 + "px";

        background.appendChild(heart);

    }

}


/* =====================================
   14. SİTEYİ BAŞLAT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Arka plan kalplerini oluştur.
    createBackgroundHearts();

    // İlk sayfanın yazılarını başlat.
    startPageTyping(1);

});
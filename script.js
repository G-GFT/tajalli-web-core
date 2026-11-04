// === script.js : تأثيرات التمرير والشعارات وأزرار الصوت وجلب فيديوهات يوتيوب ===
document.addEventListener('DOMContentLoaded', () => {
    // 1. تأثير التمرير
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.feature-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(25px)';
        card.style.transition = `opacity 0.7s ease-out ${i * 0.12}s, transform 0.7s ease-out ${i * 0.12}s`;
        observer.observe(card);
    });

    // 2. الشعارات
    const taglines = [
        "نفكر في الله نعمل في الله الأمر كله لله",
        "كلما داقة حلقاتها فرجت",
        "انضم لساعة تجلي في ساعة تجلي ستجد باب الفرج فرج الله قريب",
        "انضم لساعة تجلي اكتشف الأمر بنفسك"
    ];
    let currentTaglineIndex = 0;
    const taglineElement = document.getElementById('rotatingTagline');
    if (taglineElement) {
        setInterval(() => {
            taglineElement.classList.add('fade-out');
            setTimeout(() => {
                currentTaglineIndex = (currentTaglineIndex + 1) % taglines.length;
                taglineElement.textContent = taglines[currentTaglineIndex];
                taglineElement.classList.remove('fade-out');
                taglineElement.classList.add('fade-in');
                setTimeout(() => taglineElement.classList.remove('fade-in'), 500);
            }, 500);
        }, 5000);
    }

    // 3. أزرار الصوت
    const audio = document.getElementById('welcomeSound');
    const muteBtn = document.getElementById('muteBtn');
    const volUpBtn = document.getElementById('volumeUpBtn');
    const volDownBtn = document.getElementById('volumeDownBtn');

    if (audio && muteBtn && volUpBtn && volDownBtn) {
        document.body.addEventListener('click', () => {
            if (audio.paused) {
                audio.volume = 0.5;
                audio.play().catch(e => console.log("Audio play blocked:", e));
            }
        }, { once: true });

        muteBtn.addEventListener('click', () => {
            audio.muted = !audio.muted;
            muteBtn.innerHTML = audio.muted ? '🔇' : '🔊';
        });
        volUpBtn.addEventListener('click', () => {
            if (audio.volume < 1) {
                audio.volume = Math.min(1, audio.volume + 0.1);
                audio.muted = false; muteBtn.innerHTML = '🔊';
            }
        });
        volDownBtn.addEventListener('click', () => {
            if (audio.volume > 0) {
                audio.volume = Math.max(0, audio.volume - 0.1);
                if (audio.volume === 0) { audio.muted = true; muteBtn.innerHTML = '🔇'; }
            }
        });
    }

    // 4. جلب فيديوهات اليوتيوب
    // المفتاح الصحيح (لاحظ حرف A الكبير)
    const API_KEY = 'AIzaSyDwA_SVIYtDMuia-rjSh9syWtkZuTQ2Sgg'; 
    // معرف القناة الصحيح (لاحظ حرف r)
    const CHANNEL_ID = 'UCgCTr6wH5xegSVk7HHcnh9A';
    const MAX_RESULTS = 6;

    async function fetchYouTubeVideos() {
        const gridContainer = document.getElementById('youtubeGrid');
        if (!gridContainer) return;

        // رابط جلب الفيديوهات
        const url = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=${MAX_RESULTS}&type=video`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            // إذا كانت هناك فيديوهات
            if (data.items && data.items.length > 0) {
                gridContainer.innerHTML = '';
                data.items.forEach(item => {
                    const videoId = item.id.videoId;
                    const title = item.snippet.title;
                    const thumbnail = item.snippet.thumbnails.medium.url;

                    const videoCard = document.createElement('a');
                    videoCard.href = `https://www.youtube.com/watch?v=${videoId}`;
                    videoCard.target = '_blank';
                    videoCard.rel = 'noopener';
                    videoCard.className = 'yt-video-item';
                    videoCard.innerHTML = `
                        <img src="${thumbnail}" alt="${title}" loading="lazy">
                        <div class="yt-title">${title}</div>
                    `;
                    gridContainer.appendChild(videoCard);
                });
            } else {
                // إذا لم توجد فيديوهات (أو كان المفتاح خاطئاً)
                gridContainer.innerHTML = '<p style="color: #ccc;">لا توجد فيديوهات متاحة حالياً.</p>';
                console.log("YouTube API Response:", data); // لطباعة الخطأ في الكونسول
            }
        } catch (error) {
            console.error("خطأ في جلب الفيديوهات:", error);
            gridContainer.innerHTML = '<p style="color: #ff6b6b;">حدث خطأ أثناء تحميل الفيديوهات.</p>';
        }
    }

    fetchYouTubeVideos();
});
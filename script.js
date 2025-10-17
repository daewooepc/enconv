// 영어 회화 문장 데이터베이스
const englishSentences = [
    { english: "How are you doing today?", korean: "오늘 어떻게 지내고 있나요?" },
    { english: "What's your favorite hobby?", korean: "당신의 취미는 무엇인가요?" },
    { english: "I'm really excited about this weekend.", korean: "이번 주말이 정말 기대돼요." },
    { english: "Could you please help me with this?", korean: "이것 좀 도와주실 수 있나요?" },
    { english: "That sounds like a great idea!", korean: "그것은 좋은 아이디어 같아요!" },
    { english: "I'm sorry, I didn't catch that.", korean: "죄송해요, 잘 못 들었어요." },
    { english: "What time is it?", korean: "지금 몇 시인가요?" },
    { english: "Have you been to Korea before?", korean: "한국에 가본 적이 있나요?" },
    { english: "I'd love to learn more about your culture.", korean: "당신의 문화에 대해 더 알고 싶어요." },
    { english: "This weather is perfect for a walk.", korean: "산책하기에 완벽한 날씨네요." },
    { english: "What do you recommend for dinner?", korean: "저녁 식사로 뭘 추천하시나요?" },
    { english: "I'm working on improving my English.", korean: "영어 실력 향상에 열심히 노력하고 있어요." },
    { english: "That's exactly what I was thinking.", korean: "정말 제가 생각한 것과 똑같아요." },
    { english: "Could you speak a little slower?", korean: "조금 더 천천히 말씀해 주실 수 있나요?" },
    { english: "I'm really grateful for your help.", korean: "도움 주셔서 정말 감사해요." },
    { english: "What's the best way to get there?", korean: "거기까지 가는 가장 좋은 방법은 무엇인가요?" },
    { english: "I've been practicing every day.", korean: "매일 연습하고 있어요." },
    { english: "That's a beautiful sunset!", korean: "정말 아름다운 석양이네요!" },
    { english: "I'm looking forward to meeting you.", korean: "만나뵐 수 있어서 기대돼요." },
    { english: "What's your favorite type of music?", korean: "좋아하는 음악 장르는 무엇인가요?" },
    { english: "I think we should try that restaurant.", korean: "그 레스토랑을 가보는 게 좋을 것 같아요." },
    { english: "Could you repeat that one more time?", korean: "한 번 더 말씀해 주실 수 있나요?" },
    { english: "I'm so happy to be here with you.", korean: "당신과 함께 여기에 있어서 정말 행복해요." },
    { english: "What's your dream for the future?", korean: "미래에 대한 꿈은 무엇인가요?" },
    { english: "This is much better than I expected.", korean: "예상했던 것보다 훨씬 좋네요." },
    { english: "I'd like to practice my pronunciation.", korean: "발음 연습을 하고 싶어요." },
    { english: "What's the most interesting thing about your job?", korean: "당신의 직업에서 가장 흥미로운 점은 무엇인가요?" },
    { english: "I'm trying to learn something new every day.", korean: "매일 새로운 것을 배우려고 노력하고 있어요." },
    { english: "That reminds me of a funny story.", korean: "그것을 보니 재미있는 이야기가 떠올라요." },
    { english: "I really appreciate your patience.", korean: "참아주셔서 정말 감사해요." },
    { english: "What would you like to do this evening?", korean: "오늘 저녁에 무엇을 하고 싶으세요?" },
    { english: "I'm getting better at understanding.", korean: "이해하는 실력이 점점 늘고 있어요." },
    { english: "That's a wonderful suggestion!", korean: "정말 훌륭한 제안이네요!" },
    { english: "I hope we can meet again soon.", korean: "곧 다시 만날 수 있으면 좋겠어요." },
    { english: "What's your favorite season of the year?", korean: "일 년 중 가장 좋아하는 계절은 무엇인가요?" },
    { english: "I'm so glad I met you today.", korean: "오늘 당신을 만나서 정말 기뻐요." },
    { english: "Could you explain that in a different way?", korean: "다른 방식으로 설명해 주실 수 있나요?" },
    { english: "I think this conversation is very helpful.", korean: "이 대화가 정말 도움이 되는 것 같아요." },
    { english: "What's the most challenging part for you?", korean: "당신에게 가장 어려운 부분은 무엇인가요?" },
    { english: "I'm excited to continue learning.", korean: "계속 배워나가는 것이 기대돼요." },
    { english: "That's exactly how I feel too.", korean: "저도 정말 그렇게 느껴요." },
    { english: "I'm grateful for this opportunity to practice.", korean: "연습할 기회를 주셔서 감사해요." },
    { english: "What advice would you give to someone learning English?", korean: "영어를 배우는 사람에게 어떤 조언을 하시겠어요?" },
    { english: "I'm proud of the progress I've made.", korean: "제가 이룬 발전이 자랑스러워요." },
    { english: "That's a great question to think about.", korean: "생각해볼 만한 좋은 질문이네요." },
    { english: "I'm looking forward to our next conversation.", korean: "다음 대화가 기대돼요." },
    { english: "What's something you're passionate about?", korean: "열정적으로 하는 일이 무엇인가요?" },
    { english: "I believe practice makes perfect.", korean: "연습이 완벽을 만든다고 믿어요." },
    { english: "That's a beautiful way to express it.", korean: "그것을 표현하는 아름다운 방법이네요." },
    { english: "I'm so motivated to keep improving.", korean: "계속 발전해 나가고 싶은 동기가 생겼어요." },
    { english: "What's your secret to staying positive?", korean: "긍정적으로 지내는 비결이 무엇인가요?" },
    { english: "I'm thankful for this wonderful experience.", korean: "이 훌륭한 경험에 감사해요." },
    { english: "That's the kind of attitude I admire.", korean: "그런 태도가 정말 존경스러워요." },
    { english: "I'm excited to see where this journey takes me.", korean: "이 여정이 나를 어디로 이끌지 기대돼요." },
    { english: "What's the most rewarding part of learning?", korean: "학습에서 가장 보람있는 부분은 무엇인가요?" },
    { english: "I'm so happy to be on this learning journey with you.", korean: "당신과 함께 이 학습 여정을 떠나게 되어 정말 행복해요." }
];

class DailyEnglishApp {
    constructor() {
        this.currentSentence = null;
        this.favorites = this.loadFavorites();
        this.init();
    }

    init() {
        this.displayCurrentDate();
        this.loadDailySentence();
        this.bindEvents();
        this.updateFavoritesDisplay();
    }

    displayCurrentDate() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        const dateString = now.toLocaleDateString('ko-KR', options);
        document.getElementById('current-date').textContent = dateString;
    }

    getTodayKey() {
        const today = new Date();
        return today.toISOString().split('T')[0]; // YYYY-MM-DD 형식
    }

    loadDailySentence() {
        const todayKey = this.getTodayKey();
        const savedSentence = localStorage.getItem(`sentence_${todayKey}`);
        
        if (savedSentence) {
            this.currentSentence = JSON.parse(savedSentence);
        } else {
            this.currentSentence = this.getRandomSentence();
            localStorage.setItem(`sentence_${todayKey}`, JSON.stringify(this.currentSentence));
        }
        
        this.displaySentence(this.currentSentence);
        this.updateProgressInfo();
    }

    getRandomSentence() {
        const usedToday = this.getUsedSentencesToday();
        const availableSentences = englishSentences.filter(sentence => 
            !usedToday.includes(sentence.english)
        );
        
        if (availableSentences.length === 0) {
            // 모든 문장을 사용했다면 다시 시작
            localStorage.removeItem('used_sentences_today');
            return englishSentences[Math.floor(Math.random() * englishSentences.length)];
        }
        
        return availableSentences[Math.floor(Math.random() * availableSentences.length)];
    }

    getUsedSentencesToday() {
        const todayKey = this.getTodayKey();
        const saved = localStorage.getItem('used_sentences_today');
        
        if (saved) {
            const data = JSON.parse(saved);
            if (data.date === todayKey) {
                return data.sentences;
            }
        }
        
        return [];
    }

    markSentenceAsUsed(sentence) {
        const todayKey = this.getTodayKey();
        const usedSentences = this.getUsedSentencesToday();
        
        if (!usedSentences.includes(sentence.english)) {
            usedSentences.push(sentence.english);
            localStorage.setItem('used_sentences_today', JSON.stringify({
                date: todayKey,
                sentences: usedSentences
            }));
        }
    }

    displaySentence(sentence) {
        document.getElementById('english-sentence').textContent = sentence.english;
        document.getElementById('korean-translation').textContent = sentence.korean;
        
        // 애니메이션 효과
        const sentenceBox = document.querySelector('.sentence-box');
        sentenceBox.style.animation = 'none';
        sentenceBox.offsetHeight; // 리플로우 트리거
        sentenceBox.style.animation = 'fadeInUp 0.6s ease-out';
    }

    updateProgressInfo() {
        const usedSentences = this.getUsedSentencesToday();
        const totalSentences = englishSentences.length;
        const progressText = `오늘 ${usedSentences.length}개의 문장을 학습했습니다. (전체 ${totalSentences}개 중)`;
        document.getElementById('progress-text').textContent = progressText;
    }

    loadFavorites() {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    }

    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    bindEvents() {
        document.getElementById('new-sentence-btn').addEventListener('click', () => {
            this.showNewSentence();
        });

        document.getElementById('favorite-btn').addEventListener('click', () => {
            this.toggleFavorite();
        });
    }

    showNewSentence() {
        const newSentence = this.getRandomSentence();
        this.currentSentence = newSentence;
        this.displaySentence(newSentence);
        this.markSentenceAsUsed(newSentence);
        this.updateProgressInfo();
        
        // 버튼 애니메이션
        const btn = document.getElementById('new-sentence-btn');
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
    }

    toggleFavorite() {
        if (!this.currentSentence) return;

        const favoriteIndex = this.favorites.findIndex(fav => 
            fav.english === this.currentSentence.english
        );

        const favoriteBtn = document.getElementById('favorite-btn');
        
        if (favoriteIndex === -1) {
            // 즐겨찾기에 추가
            this.favorites.push({
                ...this.currentSentence,
                dateAdded: new Date().toISOString()
            });
            favoriteBtn.innerHTML = '<span class="btn-icon">💖</span> 즐겨찾기 완료';
            favoriteBtn.style.background = '#ff6b6b';
            favoriteBtn.style.color = 'white';
            
            setTimeout(() => {
                favoriteBtn.innerHTML = '<span class="btn-icon">❤️</span> 즐겨찾기';
                favoriteBtn.style.background = '';
                favoriteBtn.style.color = '';
            }, 2000);
        } else {
            // 즐겨찾기에서 제거
            this.favorites.splice(favoriteIndex, 1);
            favoriteBtn.innerHTML = '<span class="btn-icon">🤍</span> 즐겨찾기 해제';
            favoriteBtn.style.background = '#ccc';
            favoriteBtn.style.color = 'white';
            
            setTimeout(() => {
                favoriteBtn.innerHTML = '<span class="btn-icon">❤️</span> 즐겨찾기';
                favoriteBtn.style.background = '';
                favoriteBtn.style.color = '';
            }, 2000);
        }

        this.saveFavorites();
        this.updateFavoritesDisplay();
    }

    updateFavoritesDisplay() {
        const favoritesList = document.getElementById('favorites-list');
        
        if (this.favorites.length === 0) {
            favoritesList.innerHTML = '<p style="text-align: center; color: #999; font-style: italic;">아직 즐겨찾기한 문장이 없습니다.</p>';
            return;
        }

        favoritesList.innerHTML = this.favorites.map(favorite => {
            const date = new Date(favorite.dateAdded).toLocaleDateString('ko-KR');
            return `
                <div class="favorite-item">
                    <div class="english">${favorite.english}</div>
                    <div class="korean">${favorite.korean}</div>
                    <div class="date">추가된 날짜: ${date}</div>
                </div>
            `;
        }).join('');
    }
}

// 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    new DailyEnglishApp();
});

// 매일 자정에 새로운 문장을 위한 타이머 (선택사항)
function checkForNewDay() {
    const todayKey = new Date().toISOString().split('T')[0];
    const lastCheck = localStorage.getItem('last_day_check');
    
    if (lastCheck !== todayKey) {
        // 새로운 날이 시작되었으므로 캐시 정리
        localStorage.removeItem('used_sentences_today');
        localStorage.setItem('last_day_check', todayKey);
        location.reload(); // 페이지 새로고침으로 새로운 문장 로드
    }
}

// 1분마다 날짜 체크
setInterval(checkForNewDay, 60000);

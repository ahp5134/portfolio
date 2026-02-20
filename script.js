// 로딩 제거 - 즉시 + 폴백으로 무한 로딩 방지
function hideLoading() {
    const el = document.getElementById('loading');
    if (el) el.remove();
}
document.addEventListener('DOMContentLoaded', hideLoading);
window.addEventListener('load', hideLoading);
setTimeout(hideLoading, 800);

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// 네비 스크롤 효과
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 다크모드 토글
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    document.getElementById('themeIcon').textContent = newTheme === 'dark' ? 'Light' : 'Dark';
    localStorage.setItem('theme', newTheme);
}

// 테마 로드
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? 'Light' : 'Dark';

// 언어 전환
const translations = {
    ko: {
        heroName: "박아현",
        heroSubtitle: "통합 커뮤니케이션 전략가 | 브랜드 메시지 & 콘텐츠 총괄 | 글로벌-로컬 마케팅",
        heroHighlight: "🚀 4M+ 커뮤니티 빌더",
        heroDesc: "7년간 글로벌 브랜드와 로컬 미디어를 잇는 콘텐츠 전략을 설계하고 실행해왔습니다.",
        ctaProjects: "주요 프로젝트",
        ctaWork: "경력 보기",
        ctaSkills: "보유 스킬",
        impact1Label: "콘텐츠 전략 경력",
        impact2Label: "YouTube 구독자 채널 운영",
        impact3Label: "Media · Tech/Mfg · Food & Lifestyle",
        impact4Label: "Norwegian Seafood Council · LG",
        projTitle: "주요 프로젝트",
        proj1Title: "Norwegian Seafood Council",
        proj1Sub: "통합 마케팅 캠페인",
        proj1Desc: "노르웨이 수산물 위원회의 한국 시장 진출을 위한 통합 마케팅 커뮤니케이션 프로그램 총괄. PR, 디지털 콘텐츠, 인플루언서 협업을 아우르는 전략 수립 및 실행.",
        proj2Title: "YTN 유튜브 성장",
        proj2Sub: "4M+ 구독자 채널 전략",
        proj2Desc: "YTN의 주요 유튜브 채널(구독자 4M+) 전략 기획 및 일일 운영. 소셜 우선 뉴스 콘텐츠 포맷을 개척하여 젊은 층 도달률 증대. 성과 데이터 분석을 통한 콘텐츠 최적화.",
        proj3Title: "LG 기업 콘텐츠",
        proj3Sub: "글로벌-로컬 브랜드 브릿지",
        proj3Desc: "LG Energy Solution, LG Display, DL E&C를 위한 기업 콘텐츠 전략. 복잡한 산업 내러티브를 대중이 이해하기 쉬운 콘텐츠로 변환. 글로벌-로컬 브랜드 일관성 확보.",
        proj4Title: "Blockchain Labs",
        proj4Sub: "마케팅 인프라 0→1",
        proj4Desc: "블록체인 스타트업의 마케팅 인프라를 처음부터 설계 및 구축. 소셜 미디어, 웹사이트, 콘텐츠 캘린더 전 채널을 기획·운영하고 투자자 커뮤니케이션을 지원.",
        expTitle: "경력",
        job1Title: "시니어 매니저",
        job1Date: "2024.11 - 2025.12",
        job1Client: "클라이언트: Norwegian Seafood Council (Korea PR)",
        job1Ach1: "통합 마케팅 커뮤니케이션(IMC) 프로그램 리드: PR, 디지털 콘텐츠, 인플루언서 협업",
        job1Ach2: "브랜드 목표와 시장 트렌드에 맞춘 전략적 콘텐츠 캘린더 개발",
        job1Ach3: "주요 인플루언서 및 미디어 파트너십 관리로 브랜드 인지도 확대",
        job2Title: "시니어 매니저 (산업 & 첨단 제조)",
        job2Date: "2023.03 - 2024.10",
        job2Client: "클라이언트: LG Energy Solution, LG Display, DL E&C",
        job2Ach1: "글로벌 브랜드 내러티브를 한국 시장에 맞게 로컬라이징한 콘텐츠 개발 주도",
        job2Ach2: "글로벌 팀과 협업하여 로컬-글로벌 브랜드 메시지 일관성 확보",
        job2Ach3: "콘텐츠 제작 전 과정 관리 (기획부터 최종 배포까지)",
        job3Title: "디지털 콘텐츠 기획자 & 소셜 미디어 매니저",
        job3Date: "2019.03 - 2022.03",
        job3Ach1: "🚀 4M+ 구독자 YouTube 채널 전략 수립 및 일일 운영",
        job3Ach2: "젊은 층을 타겟으로 한 소셜 우선 뉴스 콘텐츠 포맷 론칭",
        job3Ach3: "YTN 및 남산타워 공식 소셜 미디어 관리",
        job3Ach4: "웹사이트 콘텐츠 전략 개발 및 크로스 플랫폼 브랜드 메시징 일관성 유지",
        job4Title: "마케팅 매니저",
        job4Date: "2022.06 - 2023.02",
        job4Ach1: "블록체인 스타트업을 위한 마케팅 인프라 구축 (0→1)",
        job4Ach2: "소셜 미디어, 웹사이트, 콘텐츠 캘린더 전체 채널 기획 및 관리",
        job4Ach3: "투자자 관계 및 제품 런칭 커뮤니케이션 지원",
        job5Title: "소셜 미디어 프로듀서 | 뉴스 & 시사",
        job5Date: "2017.02 - 2019.01",
        job5Ach1: "뉴스 및 사회 이슈 관련 소셜 미디어 콘텐츠 제작 및 발행",
        job5Ach2: "소셜 플랫폼에 최적화된 스토리 컨셉 개발",
        skillsTitle: "보유 스킬",
        generalistQuote: "\"깊이보다 넓이가 먼저 — 다양한 경험이 연결될 때, 전략이 됩니다.\"",
        contactTitle: "연락하기",
        contactDesc: "새로운 기회와 협업을 환영합니다.",
        footerText: "© 2026 박아현. All rights reserved."
    },
    en: {
        heroName: "Ahyun Park",
        heroSubtitle: "Integrated Communications Strategist | Brand Messaging & Content Director | Global-Local Marketing",
        heroHighlight: "🚀 4M+ Community Builder",
        heroDesc: "7+ years designing and executing content strategies that bridge global brands with local audiences.",
        ctaProjects: "Featured Projects",
        ctaWork: "Work Experience",
        ctaSkills: "Skills",
        impact1Label: "Years in Content Strategy",
        impact2Label: "YouTube Subscribers Managed",
        impact3Label: "Media · Tech/Mfg · Food & Lifestyle",
        impact4Label: "Norwegian Seafood Council · LG",
        projTitle: "Featured Projects",
        proj1Title: "Norwegian Seafood Council",
        proj1Sub: "Integrated Marketing Campaign",
        proj1Desc: "Led comprehensive integrated marketing communications program for Norwegian Seafood Council's Korea market entry, encompassing PR, digital content, and influencer partnerships.",
        proj2Title: "YTN YouTube Growth",
        proj2Sub: "4M+ Subscriber Channel Strategy",
        proj2Desc: "Managed strategy and daily operations for YTN's primary YouTube channel (4M+ subscribers). Pioneered social-first news content format reaching younger demographics. Optimized content through performance data analysis.",
        proj3Title: "LG Corporate Content",
        proj3Sub: "Global-Local Brand Bridge",
        proj3Desc: "Developed corporate content strategy for LG Energy Solution, LG Display, and DL E&C. Translated complex industrial narratives into accessible content. Ensured global-local brand consistency.",
        proj4Title: "Blockchain Labs",
        proj4Sub: "Marketing Infrastructure 0→1",
        proj4Desc: "Designed and built marketing infrastructure from scratch for a blockchain startup. Planned and managed all channels including social media, website, and content calendar. Supported investor communications.",
        expTitle: "Work Experience",
        job1Title: "Senior Manager",
        job1Date: "Nov 2024 - Dec 2025",
        job1Client: "Client: Norwegian Seafood Council (Korea PR)",
        job1Ach1: "Led integrated marketing communications (IMC) programs spanning PR, digital content, and influencer collaborations",
        job1Ach2: "Developed strategic content calendars aligned with brand objectives and market trends",
        job1Ach3: "Managed key influencer and media partnerships to amplify brand awareness",
        job2Title: "Senior Manager (Industrial & Advanced Manufacturing)",
        job2Date: "Mar 2023 - Oct 2024",
        job2Client: "Clients: LG Energy Solution, LG Display, DL E&C",
        job2Ach1: "Drove owned content development and localized storytelling aligned with global brand narratives",
        job2Ach2: "Collaborated with global teams ensuring local-global brand message consistency",
        job2Ach3: "Managed end-to-end content production from concept to delivery",
        job3Title: "Digital Content Planner & Social Media Manager",
        job3Date: "Mar 2019 - Mar 2022",
        job3Ach1: "🚀 Managed YouTube strategy for 4M+ subscriber channel",
        job3Ach2: "Launched social-first news content format targeting younger audiences",
        job3Ach3: "Managed official social media for YTN and Namsan Tower",
        job3Ach4: "Developed website content strategy and maintained cross-platform brand messaging consistency",
        job4Title: "Marketing Manager",
        job4Date: "Jun 2022 - Feb 2023",
        job4Ach1: "Built marketing infrastructure from ground up for blockchain startup (0→1)",
        job4Ach2: "Planned and managed all channels: social media, website, content calendar",
        job4Ach3: "Supported investor relations and product launch communications",
        job5Title: "Social Media Producer | News & Current Affairs",
        job5Date: "Feb 2017 - Jan 2019",
        job5Ach1: "Created and published social media content covering news and social issues",
        job5Ach2: "Developed story concepts optimized for social platforms",
        skillsTitle: "Skills",
        generalistQuote: "\"Breadth before depth — diverse experiences become strategy when connected.\"",
        contactTitle: "Let's Connect",
        contactDesc: "Open to new opportunities and collaborations.",
        footerText: "© 2026 Ahyun Park. All rights reserved."
    }
};

let currentLang = 'en'; // 첫화면 항상 영문 고정

// 스킬 pill 언어 전환 (data-en / data-ko 속성 사용)
function applyPillLang(lang) {
    document.querySelectorAll('[data-en][data-ko]').forEach(el => {
        el.textContent = lang === 'ko' ? el.dataset.ko : el.dataset.en;
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'ko' ? 'en' : 'ko';
    document.getElementById('langText').textContent = currentLang === 'ko' ? 'EN' : '한';

    const t = translations[currentLang];
    Object.keys(t).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = t[key];
    });

    // impact3Unit 별도 처리
    const unitEl = document.getElementById('impact3Unit');
    if (unitEl) unitEl.textContent = currentLang === 'ko' ? ' 개' : ' Industries';

    applyPillLang(currentLang);
}

// 첫 로드: 항상 영문
document.getElementById('langText').textContent = '한';
applyPillLang('en');

// 스킬 검색 하이라이트
function highlightSkill(query) {
    const q = query.trim().toLowerCase();
    const clearBtn = document.getElementById('skillSearchClear');
    if (clearBtn) clearBtn.classList.toggle('visible', q.length > 0);

    const pills = document.querySelectorAll('.skill-pill');
    if (!q) {
        pills.forEach(p => { p.classList.remove('highlighted', 'dimmed'); });
        return;
    }
    pills.forEach(p => {
        const skillData = p.getAttribute('data-skill') || '';
        const skillText = p.textContent.toLowerCase();
        const match = skillData.includes(q) || skillText.includes(q);
        if (match) { p.classList.add('highlighted'); p.classList.remove('dimmed'); }
        else { p.classList.remove('highlighted'); p.classList.add('dimmed'); }
    });
}

function clearSkillSearch() {
    const input = document.getElementById('skillSearchInput');
    if (input) input.value = '';
    highlightSkill('');
}

// 이력서 페이지 열기
function downloadPDF() {
    window.open('Ahyun_Park_Resume.html', '_blank');
}

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Easter egg: Konami Code (↑↑↓↓←→←→BA)
const konamiCode = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            konamiIndex = 0;
            showEasterEgg();
        }
    } else {
        konamiIndex = e.key === konamiCode[0] ? 1 : 0;
    }
});

function showEasterEgg() {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:9998;display:flex;align-items:center;justify-content:center;animation:fadeIn 0.3s ease;';

    const card = document.createElement('div');
    card.style.cssText = 'background:linear-gradient(135deg,#6366f1,#ec4899);color:white;padding:2.5rem 2rem;border-radius:20px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.4);max-width:300px;width:90%;animation:fadeInUp 0.4s ease;';
    card.innerHTML = `
        <div style="font-size:2.2rem;margin-bottom:0.75rem">&#x1F389;</div>
        <div style="font-size:1.25rem;font-weight:800;margin-bottom:0.5rem">Easter egg found!</div>
        <div style="font-size:0.9rem;opacity:0.88;margin-bottom:1.5rem;line-height:1.6">You know the secret code.<br>Follow along for the unfiltered version.</div>
        <a href="https://www.instagram.com/hnnn.pp/" target="_blank" rel="noopener" style="display:inline-block;background:white;color:#6366f1;padding:0.6rem 1.5rem;border-radius:30px;text-decoration:none;font-weight:700;font-size:0.9rem;">@hnnn.pp</a>
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style.cssText = 'display:block;margin:1.1rem auto 0;background:transparent;border:none;color:rgba(255,255,255,0.6);cursor:pointer;font-size:0.8rem;';
    closeBtn.onclick = () => overlay.remove();
    card.appendChild(closeBtn);

    card.addEventListener('click', e => e.stopPropagation());
    overlay.addEventListener('click', () => overlay.remove());
    overlay.appendChild(card);
    document.body.appendChild(overlay);
}

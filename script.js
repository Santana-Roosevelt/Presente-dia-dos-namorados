// Inicializar os ícones Lucide
lucide.createIcons();

// Configurações e Datas Importantes
const startDate = new Date('2024-08-08T19:30:00'); // Data de Namoro: 08/08/2024 às 19:30
const audio = document.getElementById('bgMusic');

// Texto da Carta Digital (Modifica este texto livremente)
const letterText = "Muitas pessoas não dão tanta importância ao Dia dos Namorados, mas para mim ele representa um dos momentos mais marcantes da minha vida.\n\nFoi um dia repleto de sentimentos: ansiedade, nervosismo, expectativa e felicidade. Mas, acima de tudo, foi o dia em que eu tive a certeza de que queria você ao meu lado.\n\nE o mais incrível é que, mesmo depois de todo esse tempo, algumas coisas não mudaram. Ainda sinto aquele frio na barriga quando vou te encontrar. Ainda fico ansioso pelas tuas mensagens. Ainda conto os minutos para poder conversar contigo. E, a cada dia que passa, tenho ainda mais vontade de viver a vida ao teu lado.\n\nTenho amado cada momento que compartilhamos juntos: os filmes, as conversas no carro, os momentos na nossa igreja, os jantares, as risadas e até os instantes mais simples, que se tornam especiais só porque estou com você.\n\nE quero continuar vivendo tudo isso pelo resto da minha vida. Quero estar presente nos momentos felizes, quando você me enche de beijinhos, e também nos momentos mais difíceis 😬, quando o estresse e a fome resolvem aparecer. Porque amar também é escolher permanecer, cuidar e caminhar juntos em todas as fases.\n\nObrigado por cada momento, cada sorriso, cada abraço e por tudo o que você tem me proporcionado. Você tornou a minha vida mais bonita, mais leve e muito mais feliz.\n\nEu te amo muuuito! ❤️";

// 1. Entrada do Sistema (Botão Boas-Vindas)
function enterHistory() {
    const welcome = document.getElementById('welcomeScreen');
    const main = document.getElementById('mainContent');
    const musicBtn = document.getElementById('musicControl');
    const typedText = document.getElementById('typedText');

    // Reset da carta antes de começar a digitação
    charIndex = 0;
    if (typedText) {
        typedText.innerHTML = '';
        typedText.classList.add('typing-cursor');
    }

    // Fade-out do Splash
    welcome.classList.add('opacity-0');
    setTimeout(() => {
        welcome.style.display = 'none';
        main.classList.remove('hidden');
        setTimeout(() => {
            main.classList.add('opacity-100');
            musicBtn.classList.remove('hidden');
            // Iniciar Música com tratamento de erro
            audio.play().then(() => {
                updateMusicIcon(true);
            }).catch(err => {
                console.log("Autoplay bloqueado pelo browser. Usuário precisa interagir.");
                updateMusicIcon(false);
            });
            // Disparar o Typewriter
            startTypewriter();
            // Iniciar corações flutuantes no fundo
            startHeartsBackground();
            // Inicializar carrosséis da timeline
            try { initTimelineCarousels(); } catch (e) { console.warn('initTimelineCarousels falhou:', e); }
        }, 50);
    }, 1000);
}

// Controlo de Áudio do Site
function toggleMusic() {
    if (audio.paused) {
        audio.play();
        updateMusicIcon(true);
    } else {
        audio.pause();
        updateMusicIcon(false);
    }
}

function updateMusicIcon(isPlaying) {
    const icon = document.getElementById('musicIcon');
    if (isPlaying) {
        icon.setAttribute('data-lucide', 'volume-2');
        icon.parentNode.classList.add('pulse-heart');
    } else {
        icon.setAttribute('data-lucide', 'volume-x');
        icon.parentNode.classList.remove('pulse-heart');
    }
    lucide.createIcons();
}

// 2. Lógica do Contador de Relacionamento (Tempo Real)
function updateCounter() {
    const now = new Date();
    let diff = now - startDate;

    // Diferença em unidades exatas de calendário
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        // Ajustar mês e dias se o dia atual for menor que o dia de início
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Calcular horas, minutos e segundos restantes
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    if (seconds < 0) {
        minutes--;
        seconds += 60;
    }
    if (minutes < 0) {
        hours--;
        minutes += 60;
    }
    if (hours < 0) {
        days--;
        hours += 24;
        // Reajustar dias e meses se as horas reduzirem o dia para negativo
        if (days < 0) {
            months--;
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            if (months < 0) {
                years--;
                months += 12;
            }
        }
    }

    // Inserir nos elementos HTML
    document.getElementById('years').innerText = years;
    document.getElementById('months').innerText = months;
    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;

    // Calcular contagem regressiva para o próximo aniversário (Bodas de namoro)
    // Dia 08/08 do ano atual ou do próximo
    let nextAnniversary = new Date(now.getFullYear(), 7, 8, 19, 30, 0); // 7 é Agosto (0-indexed)
    if (now > nextAnniversary) {
        nextAnniversary.setFullYear(now.getFullYear() + 1);
    }
    let diffToNext = nextAnniversary - now;
    let daysToNext = Math.floor(diffToNext / (1000 * 60 * 60 * 24));
    
    const countdownEl = document.getElementById('nextAnniversaryCountdown');
    if (countdownEl) {
        countdownEl.innerText = `Faltam ${daysToNext} dias para o nosso próximo aniversário!`;
    }
}

setInterval(updateCounter, 1000);
updateCounter();

// 3. Efeito Typewriter da Carta Digital
let charIndex = 0;
function startTypewriter() {
    const container = document.getElementById('typedText');
    if (charIndex < letterText.length) {
        if (letterText.charAt(charIndex) === '\n') {
            container.innerHTML += '<br>';
        } else {
            container.innerHTML += letterText.charAt(charIndex);
        }
        charIndex++;
        setTimeout(startTypewriter, 45); // Velocidade da digitação (45ms por caractere)
    } else {
        container.classList.remove('typing-cursor'); // Remover o cursor ao finalizar
    }
}

// CARROSSEL DE FOTOS
let currentSlideIndex = 0;
let slides = Array.from(document.querySelectorAll('.carousel-slide'));

function showSlide(index) {
    if (!slides || slides.length === 0) return;
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.remove('opacity-0');
            slide.classList.add('opacity-100');
        } else {
            slide.classList.remove('opacity-100');
            slide.classList.add('opacity-0');
        }
    });
    currentSlideIndex = index;
    if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
}

function nextSlide() {
    if (!slides || slides.length === 0) return;
    showSlide((currentSlideIndex + 1) % slides.length);
}

function prevSlide() {
    if (!slides || slides.length === 0) return;
    showSlide((currentSlideIndex - 1 + slides.length) % slides.length);
}

// Inicializar carrossel se existirem slides
if (slides.length > 0) {
    showSlide(0);
    if (slides.length > 1) {
        setInterval(nextSlide, 6000);
    }
}

// Inicializar carrosséis dentro dos cartões da timeline
function initTimelineCarousels() {
    const carousels = Array.from(document.querySelectorAll('.timeline-carousel'));
    carousels.forEach(carousel => {
        const slides = Array.from(carousel.querySelectorAll('.tc-slide'));
        if (!slides || slides.length === 0) return;
        let idx = 0;
        // garantir estado inicial
        slides.forEach((s, i) => s.classList.toggle('opacity-visible', i === 0));

        function show(i) {
            slides.forEach((s, j) => s.classList.toggle('opacity-visible', j === i));
            idx = i;
        }

        const prev = carousel.querySelector('.tc-prev');
        const next = carousel.querySelector('.tc-next');
        if (prev) prev.addEventListener('click', () => show((idx - 1 + slides.length) % slides.length));
        if (next) next.addEventListener('click', () => show((idx + 1) % slides.length));

        // autoplay sutil se tiver mais de 1 slide
        if (slides.length > 1) {
            setInterval(() => { show((idx + 1) % slides.length); }, 4500 + Math.floor(Math.random() * 2000));
        }
    });
}

// 5. Modais de Informações e Cápsulas Bloqueadas
const capsuleInfo = {
    '10_anos': {
        title: 'Cápsula 10 Anos',
        description: 'Esta cápsula espera pelos nossos 10 anos juntos. Digita o ano secreto para abrir e ler a cartinha especial que escrevi para esta data.',
        successTitle: 'Cartinha 10 Anos',
        successText: 'Meu amor, se estás a abrir isto agora, significa que completámos uma década de histórias. Vais encontrar uma promessa minha para cada sorriso que compartilhámos.',
        password: '2034'
    },
    'casamento': {
        title: 'Cápsula Casamento',
        description: 'A torneira só se abrirá no nosso grande dia. Digita o ano secreto para ler o bilhete que preparei para a nossa união.',
        successTitle: 'Cartinha do Casamento',
        successText: 'No dia em que nos tornarmos um só, quero que saibas que escolho amar-te todos os dias. Guardei aqui palavras que vêm do coração.',
        password: '2028'
    },
    'casa': {
        title: 'Cápsula do Lar',
        description: 'Esta mensagem ficou guardada até termos o nosso cantinho. Digita o ano secreto para desbloquear a cartinha sobre o nosso novo lar.',
        successTitle: 'Cartinha do Nosso Lar',
        successText: 'Quando abrirmos a porta da nossa casa, quero que sintas que ela já estava pronta para nós desde o primeiro dia. Esta carta é um abraço para o nosso futuro.',
        password: '2027'
    },
    'gravidez': {
        title: 'Cápsula da Gravidez',
        description: 'Um momento mágico e cheio de esperança. Digita o ano secreto para descobrir a mensagem que deixei para quando a novidade chegar.',
        successTitle: 'Cartinha da Gravidez',
        successText: 'Se estás lendo isto, um novo coração já bate junto ao nosso. Escrevi cada palavra com amor, força e sonho pelo nosso bebé.',
        password: '2030'
    }
};
let activeCapsule = null;

function openCapsule(type) {
    activeCapsule = type;
    const modal = document.getElementById('infoModal');
    const iconContainer = document.getElementById('modalIconContainer');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    const input = document.getElementById('modalPasswordInput');
    const error = document.getElementById('modalError');
    const secret = document.getElementById('modalSecretContent');

    const capsule = capsuleInfo[type];
    iconContainer.innerHTML = '<i data-lucide="lock" class="w-8 h-8"></i>';
    iconContainer.className = 'w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-6 pulse-heart';
    title.innerText = `🔒 ${capsule.title}`;
    body.innerText = capsule.description;
    input.value = '';
    error.classList.add('hidden');
    secret.classList.add('hidden');
    document.getElementById('modalActionArea').classList.remove('hidden');

    lucide.createIcons();
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('opacity-100');
        modal.querySelector('div').classList.replace('scale-95', 'scale-100');
    }, 50);
}

function verifyCapsulePassword() {
    const code = document.getElementById('modalPasswordInput').value.trim();
    const error = document.getElementById('modalError');
    const secret = document.getElementById('modalSecretContent');
    const secretTitle = document.getElementById('secretTitle');
    const secretText = document.getElementById('secretText');
    const modal = document.getElementById('infoModal');

    if (!activeCapsule || !capsuleInfo[activeCapsule]) {
        return;
    }

    if (code === capsuleInfo[activeCapsule].password) {
        error.classList.add('hidden');
        const capsule = capsuleInfo[activeCapsule];
        secretTitle.innerText = capsule.successTitle;
        secretText.innerText = capsule.successText;
        secret.classList.remove('hidden');
        document.getElementById('modalActionArea').classList.add('hidden');

        const duration = 1500;
        const end = Date.now() + duration;
        const defaults = { startVelocity: 40, spread: 100, ticks: 60, zIndex: 120, colors: ['#7dd3fc', '#38bdf8', '#0ea5e9', '#93c5fd'] };

        const interval = setInterval(function() {
            if (Date.now() > end) {
                clearInterval(interval);
                return;
            }
            confetti(Object.assign({}, defaults, { particleCount: 30, origin: { x: Math.random(), y: Math.random() * 0.3 } }));
        }, 250);
    } else {
        error.classList.remove('hidden');
    }
}

function closeModal() {
    const modal = document.getElementById('infoModal');
    const secret = document.getElementById('modalSecretContent');
    const error = document.getElementById('modalError');
    const input = document.getElementById('modalPasswordInput');
    secret.classList.add('hidden');
    error.classList.add('hidden');
    input.value = '';
    activeCapsule = null;
    modal.classList.remove('opacity-100');
    modal.querySelector('div').classList.replace('scale-100', 'scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// 8. SURPRESA FINAL (Confetes e Modal Especial)
function triggerSurprise() {
    // Efeito de Confetes na tela inteira
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // Disparo de dois pontos diferentes
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // Exibir Modal da Surpresa Final
    const surpriseModal = document.getElementById('surpriseModal');
    surpriseModal.classList.remove('hidden');
    setTimeout(() => {
        surpriseModal.classList.add('opacity-100');
        surpriseModal.querySelector('div').classList.replace('scale-95', 'scale-100');
    }, 100);
}

function closeSurpriseModal() {
    const surpriseModal = document.getElementById('surpriseModal');
    surpriseModal.classList.remove('opacity-100');
    surpriseModal.querySelector('div').classList.replace('scale-100', 'scale-95');
    setTimeout(() => {
        surpriseModal.classList.add('hidden');
    }, 300);
}

// Geração de Corações Flutuantes em Background
function startHeartsBackground() {
    // Gera grupos de corações com características aleatórias para preencher o fundo
    const spawn = () => {
        const count = Math.floor(Math.random() * 3) + 1; // 1 a 3 corações por batelada
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-float');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            const dur = (Math.random() * 6) + 6; // entre 6s e 12s
            heart.style.animationDuration = dur + 's';
            heart.style.fontSize = (Math.random() * 18 + 10) + 'px'; // Tamanho variado
            heart.style.opacity = (Math.random() * 0.16 + 0.12).toFixed(2);
            // pequena rotação inicial
            heart.style.transform = `translateY(0) rotate(${Math.floor(Math.random() * 60 - 30)}deg)`;
            document.body.appendChild(heart);

            // Remover elemento após a animação acabar para poupar memória
            setTimeout(() => {
                heart.remove();
            }, (dur * 1000) + 500);
        }
    };

    // Spawn inicial mais generoso e depois intervalos mais rápidos
    spawn();
    const interval = setInterval(spawn, 700); // bateladas a cada 700ms
}

        // ============================================================
        // 1. 幻灯片导航
        // ============================================================
        const navTitle = document.getElementById('navTitle');
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;
        let currentIndex = 0;
        let isTransitioning = false;

        const navCounter = document.getElementById('navCounter');
        const dotsLeft = document.getElementById('dotsLeft');
        const dotsRight = document.getElementById('dotsRight');
        const topNav = document.getElementById('topNav');
        const courseName = document.querySelector('.nav-brand .course-name');

        function updateNavTitle() {
            const active = slides[currentIndex];
            const titleEl = active.querySelector('.slide-title');
            const title = titleEl ? titleEl.getAttribute('data-title') : '';
            if (navTitle) navTitle.textContent = title || 'AI 分享会第 49 场';
            if (topNav) topNav.classList.toggle('home-slide', currentIndex === 0);
            if (courseName) courseName.style.display = currentIndex === 0 ? 'none' : '';
        }

        function updateNav() {
            if (!dotsLeft || !dotsRight) return;
            dotsLeft.innerHTML = '';
            dotsRight.innerHTML = '';
            const leftCount = Math.ceil(totalSlides / 2);
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('button');
                dot.className = 'nav-dot' + (i === currentIndex ? ' active' : '');
                dot.setAttribute('data-index', i);
                dot.addEventListener('click', () => goToSlide(i));
                if (i < leftCount) {
                    dotsLeft.appendChild(dot);
                } else {
                    dotsRight.appendChild(dot);
                }
            }
            if (navCounter) navCounter.textContent = `${currentIndex + 1} / ${totalSlides}`;
            updateNavTitle();
        }

        function goToSlide(index) {
            if (isTransitioning || index === currentIndex) return;
            if (index < 0 || index >= totalSlides) return;
            isTransitioning = true;
            slides[currentIndex].classList.remove('active');
            currentIndex = index;
            slides[currentIndex].classList.add('active');
            updateNav();
            setTimeout(() => { isTransitioning = false; }, 500);
        }

        // Side navigation (3D geometric buttons)
        document.querySelectorAll('.side-nav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dir = btn.getAttribute('data-dir');
                if (dir === 'prev') goToSlide(currentIndex - 1);
                else goToSlide(currentIndex + 1);
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goToSlide(currentIndex - 1);
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goToSlide(currentIndex + 1);
        });

        // 触摸滑动
        let touchStartX = 0;
        let touchStartY = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        });
        document.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].screenX - touchStartX;
            const dy = e.changedTouches[0].screenY - touchStartY;
            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 30) {
                if (dx < 0) goToSlide(currentIndex + 1);
                else goToSlide(currentIndex - 1);
            }
        });

        updateNav();

        // Image border particle flow (Saturn ring around image, ~5s per circle)
        function initBorderParticles() {
            const canvases = document.querySelectorAll('.border-particles');
            canvases.forEach(canvas => {
                const ctx = canvas.getContext('2d');
                let W = 0, H = 0, imgW = 0, imgH = 0;
                const COUNT = 192;
                const particles = [];
                const img = canvas.parentElement.querySelector('img');

                function resize() {
                    const container = canvas.parentElement;
                    const rect = container.getBoundingClientRect();
                    W = canvas.width = rect.width + 200;
                    H = canvas.height = rect.height + 200;
                    // Image display size inside container
                    if (img && img.complete) {
                        imgW = img.clientWidth;
                        imgH = img.clientHeight;
                    } else if (img) {
                        imgW = rect.width * 0.9;
                        imgH = rect.height * 0.9;
                    }
                }
                resize();
                if (img && !img.complete) img.addEventListener('load', resize);
                window.addEventListener('resize', resize);
                if (typeof ResizeObserver !== 'undefined') {
                    const ro = new ResizeObserver(() => resize());
                    ro.observe(canvas.parentElement);
                }

                for (let i = 0; i < COUNT; i++) {
                    particles.push({
                        angle: (i / COUNT) * Math.PI * 2,
                        speed: (2 * Math.PI) / (5 * 60) + (Math.random() - 0.5) * 0.0003,
                        radiusVar: 0.85 + Math.random() * 0.25,
                        ringWidth: 15 + Math.random() * 25,
                        size: 1.5 + Math.random() * 3,
                        alpha: 0.4 + Math.random() * 0.4,
                        hue: 220 + Math.random() * 60,
                        sat: 70 + Math.random() * 20,
                        lig: 60 + Math.random() * 20,
                        trail: []
                    });
                }

                function animate() {
                    if (!canvas.isConnected) return;
                    ctx.clearRect(0, 0, W, H);
                    if (imgW <= 0 || imgH <= 0) {
                        requestAnimationFrame(animate);
                        return;
                    }
                    const cx = W / 2;
                    const cy = H / 2;
                    const baseRx = imgW / 2 + 80;
                    const baseRy = imgH / 2 + 80;

                    // Update positions
                    const positions = [];
                    for (const p of particles) {
                        p.angle += p.speed;
                        const rx = baseRx * p.radiusVar + (Math.random() - 0.5) * p.ringWidth;
                        const ry = baseRy * p.radiusVar + (Math.random() - 0.5) * p.ringWidth;
                        const x = cx + Math.cos(p.angle) * rx;
                        const y = cy + Math.sin(p.angle) * ry;
                        p.trail.push({ x, y, alpha: 1 });
                        if (p.trail.length > 5) p.trail.shift();
                        positions.push({ x, y, p });
                    }

                    // Draw connecting lines (like mouse trail)
                    ctx.lineWidth = 0.5;
                    for (let i = 0; i < positions.length; i++) {
                        const p1 = positions[i];
                        for (let j = i + 1; j < positions.length; j++) {
                            const p2 = positions[j];
                            const dx = p1.x - p2.x;
                            const dy = p1.y - p2.y;
                            const dist = Math.sqrt(dx * dx + dy * dy);
                            if (dist < 50) {
                                const a = (1 - dist / 50) * 0.15 * p1.p.alpha * p2.p.alpha;
                                ctx.beginPath();
                                ctx.moveTo(p1.x, p1.y);
                                ctx.lineTo(p2.x, p2.y);
                                ctx.strokeStyle = `hsla(${p1.p.hue}, ${p1.p.sat}%, ${p1.p.lig}%, ${a})`;
                                ctx.stroke();
                            }
                        }
                    }

                    // Draw trails
                    for (const p of particles) {
                        for (let i = 0; i < p.trail.length - 1; i++) {
                            const t1 = p.trail[i];
                            const t2 = p.trail[i + 1];
                            const a = (i / p.trail.length) * p.alpha * 0.5;
                            ctx.beginPath();
                            ctx.moveTo(t1.x, t1.y);
                            ctx.lineTo(t2.x, t2.y);
                            ctx.strokeStyle = `hsla(${p.hue}, ${p.sat}%, ${p.lig}%, ${a})`;
                            ctx.lineWidth = p.size * 0.6;
                            ctx.stroke();
                        }
                    }

                    // Draw particles
                    for (const pos of positions) {
                        ctx.beginPath();
                        ctx.arc(pos.x, pos.y, pos.p.size, 0, Math.PI * 2);
                        ctx.fillStyle = `hsla(${pos.p.hue}, ${pos.p.sat}%, ${pos.p.lig}%, ${pos.p.alpha})`;
                        ctx.shadowColor = `hsla(${pos.p.hue}, ${pos.p.sat}%, ${pos.p.lig}%, 0.9)`;
                        ctx.shadowBlur = 12;
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                    requestAnimationFrame(animate);
                }
                animate();
            });
        }
        initBorderParticles();

        // ============================================================
        // 2. 明暗模式切换
        // ============================================================
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
                let isDark = true;

        // 检测系统偏好
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            isDark = false;
            document.documentElement.setAttribute('data-theme', 'light');
            
        }

        themeToggle.addEventListener('click', () => {
            isDark = !isDark;
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
            
            // 更新图标
            if (isDark) {
                themeIcon.innerHTML =
                    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
            } else {
                themeIcon.innerHTML =
                    '<circle cx="12" cy="12" r="5"/><path d="M12 1 L12 3 M12 21 L12 23 M1 12 L3 12 M21 12 L23 12 M4.22 4.22 L5.64 5.64 M18.36 18.36 L19.78 19.78 M4.22 19.78 L5.64 18.36 M18.36 5.64 L19.78 4.22"/>';
            }
        });

        // ============================================================
        // 3. 星空背景 (Canvas)
        // ============================================================
        const starsCanvas = document.getElementById('stars-canvas');
        const sctx = starsCanvas.getContext('2d');
        let stars = [];
        const STAR_COUNT = 220;

        function resizeStars() {
            starsCanvas.width = window.innerWidth;
            starsCanvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeStars);
        resizeStars();

        // 生成星星
        function initStars() {
            stars = [];
            for (let i = 0; i < STAR_COUNT; i++) {
                stars.push({
                    x: Math.random() * starsCanvas.width,
                    y: Math.random() * starsCanvas.height,
                    r: Math.random() * 1.8 + 0.3,
                    speed: Math.random() * 0.008 + 0.003,
                    phase: Math.random() * Math.PI * 2,
                    baseAlpha: Math.random() * 0.6 + 0.2
                });
            }
        }
        initStars();

        function drawStars(time) {
            sctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const color = isLight ? 'rgba(40,30,80,' : 'rgba(200,195,255,';
            stars.forEach(s => {
                const alpha = s.baseAlpha * (0.7 + 0.3 * Math.sin(time * s.speed + s.phase));
                sctx.beginPath();
                sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                sctx.fillStyle = color + alpha + ')';
                sctx.fill();
                // 闪烁光晕
                if (s.r > 1.2) {
                    sctx.shadowColor = color + (alpha * 0.3) + ')';
                    sctx.shadowBlur = 6;
                    sctx.fill();
                    sctx.shadowBlur = 0;
                }
            });
            requestAnimationFrame(drawStars);
        }
        requestAnimationFrame(drawStars);

        // 窗口变化时重置星星位置
        window.addEventListener('resize', () => {
            resizeStars();
            initStars();
        });

        // ============================================================
        // 4. 粒子流特效 (鼠标互动)
        // ============================================================
        const particleCanvas = document.getElementById('particle-canvas');
        const pctx = particleCanvas.getContext('2d');
        let particles = [];
        const MAX_PARTICLES = 160;
        let mouseX = -1000,
            mouseY = -1000;
        let isMouseOnCanvas = false;

        function resizeParticles() {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeParticles);
        resizeParticles();

        // 跟踪鼠标
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMouseOnCanvas = true;
            // 生成新粒子
            for (let i = 0; i < 3; i++) {
                if (particles.length < MAX_PARTICLES) {
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 1.8 + 0.6;
                    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                    const hue = 220 + Math.random() * 30;
                    const sat = 70 + Math.random() * 20;
                    const lig = isLight ? 50 + Math.random() * 25 : 65 + Math.random() * 25;
                    particles.push({
                        x: mouseX + (Math.random() - 0.5) * 20,
                        y: mouseY + (Math.random() - 0.5) * 20,
                        vx: Math.cos(angle) * speed * (0.3 + Math.random() * 0.7),
                        vy: Math.sin(angle) * speed * (0.3 + Math.random() * 0.7),
                        life: 1.0,
                        decay: 0.008 + Math.random() * 0.012,
                        size: 2 + Math.random() * 5,
                        hue: hue,
                        sat: sat,
                        lig: lig
                    });
                }
            }
        });

        document.addEventListener('mouseleave', () => {
            isMouseOnCanvas = false;
        });

        // 触摸支持
        document.addEventListener('touchmove', (e) => {
            const t = e.touches[0];
            if (t) {
                mouseX = t.clientX;
                mouseY = t.clientY;
                isMouseOnCanvas = true;
                for (let i = 0; i < 2; i++) {
                    if (particles.length < MAX_PARTICLES) {
                        const angle = Math.random() * Math.PI * 2;
                        const speed = Math.random() * 1.6 + 0.4;
                        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                        const hue = 220 + Math.random() * 30;
                        const sat = 70 + Math.random() * 20;
                        const lig = isLight ? 50 + Math.random() * 25 : 65 + Math.random() * 25;
                        particles.push({
                            x: mouseX + (Math.random() - 0.5) * 20,
                            y: mouseY + (Math.random() - 0.5) * 20,
                            vx: Math.cos(angle) * speed * (0.3 + Math.random() * 0.7),
                            vy: Math.sin(angle) * speed * (0.3 + Math.random() * 0.7),
                            life: 1.0,
                            decay: 0.008 + Math.random() * 0.012,
                            size: 2 + Math.random() * 5,
                            hue: hue,
                            sat: sat,
                            lig: lig
                        });
                    }
                }
            }
        }, { passive: true });

        // 如果没有鼠标交互，偶尔自动生成粒子
        let autoParticleTimer = 0;

        function drawParticles(time) {
            pctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

            // 自动生成
            autoParticleTimer += 1;
            if (!isMouseOnCanvas && autoParticleTimer > 40 && particles.length < 40) {
                autoParticleTimer = 0;
                const x = Math.random() * particleCanvas.width;
                const y = Math.random() * particleCanvas.height;
                for (let i = 0; i < 2; i++) {
                    if (particles.length < MAX_PARTICLES) {
                        const angle = Math.random() * Math.PI * 2;
                        const speed = Math.random() * 1.2 + 0.3;
                        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                        const hue = 220 + Math.random() * 30;
                        const sat = 70 + Math.random() * 20;
                        const lig = isLight ? 50 + Math.random() * 25 : 65 + Math.random() * 25;
                        particles.push({
                            x: x + (Math.random() - 0.5) * 40,
                            y: y + (Math.random() - 0.5) * 40,
                            vx: Math.cos(angle) * speed * (0.3 + Math.random() * 0.7),
                            vy: Math.sin(angle) * speed * (0.3 + Math.random() * 0.7),
                            life: 1.0,
                            decay: 0.006 + Math.random() * 0.01,
                            size: 2 + Math.random() * 4,
                            hue: hue,
                            sat: sat,
                            lig: lig
                        });
                    }
                }
            }

            // 更新并绘制粒子
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= 0.99;
                p.vy *= 0.99;
                p.life -= p.decay;

                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }

                const alpha = p.life * 0.7;
                const hue = p.hue + (1 - p.life) * 10;
                const sat = p.sat;
                const lig = isLight ? Math.min(p.lig + 20, 80) : p.lig;

                pctx.beginPath();
                pctx.arc(p.x, p.y, p.size * p.life * 0.8 + 0.5, 0, Math.PI * 2);
                pctx.fillStyle = `hsla(${hue}, ${sat}%, ${lig}%, ${alpha})`;
                pctx.fill();

                // 发光
                if (p.size > 2.5 && p.life > 0.4) {
                    pctx.shadowColor = `hsla(${hue}, ${sat}%, ${lig}%, ${alpha * 0.3})`;
                    pctx.shadowBlur = 12;
                    pctx.fill();
                    pctx.shadowBlur = 0;
                }

                // 拖尾连线：粒子之间连线
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 60) {
                        const connectAlpha = (1 - dist / 60) * 0.25 * p.life * p2.life;
                        pctx.beginPath();
                        pctx.moveTo(p.x, p.y);
                        pctx.lineTo(p2.x, p2.y);
                        pctx.strokeStyle = `hsla(${hue}, ${sat}%, ${lig}%, ${connectAlpha})`;
                        pctx.lineWidth = 0.6;
                        pctx.stroke();
                    }
                }
            }

            requestAnimationFrame(drawParticles);
        }
        requestAnimationFrame(drawParticles);

        // ============================================================
        // 5. 窗口自适应 & 额外优化
        // ============================================================
        // 防抖处理resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeStars();
                initStars();
                resizeParticles();
            }, 200);
        });

        // 页面可见性变化时暂停/恢复粒子（优化性能）
        document.addEventListener('visibilitychange', () => {
            // 不需要特殊处理，动画会持续
        });

        console.log('✦ AI分享会第49场 · WorkBuddy 幻灯片已加载 ✦');
        console.log('✦ 共 ' + totalSlides + ' 页 · 使用键盘 ← → 或点击导航 ✦');
    

    // Stars
    function createStars() {
        const starsContainer = document.getElementById('stars');
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * 2 + 0.5;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 5 + 's';
            star.style.animationDuration = Math.random() * 3 + 2 + 's';
            starsContainer.appendChild(star);
        }
    }
    createStars();

    // Password System
    class PasswordSystem {
        constructor() {
            this.secret = 'bht.com';
            this.revealed = false;
            this.display = document.getElementById('passwordDisplay');
            this.card = document.getElementById('passwordCard');
            this.timeout = null;
            this.init();
        }

        init() {
            this.card.addEventListener('click', () => this.toggle());
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    this.toggle();
                }
                if (e.key === 'Escape' && this.revealed) this.hide();
            });
        }

        async toggle() {
            if (this.revealed) {
                this.hide();
            } else {
                await this.reveal();
            }
        }

        async reveal() {
            this.display.textContent = '';
            for (let i = 0; i < this.secret.length; i++) {
                await new Promise(r => setTimeout(r, 45));
                this.display.textContent += this.secret[i];
                if (Math.random() > 0.85) await new Promise(r => setTimeout(r, 25));
            }
            this.revealed = true;
            try {
                await navigator.clipboard.writeText(this.secret);
            } catch(e) {}
            this.timeout = setTimeout(() => this.hide(), 10000);
        }

        hide() {
            if (this.timeout) clearTimeout(this.timeout);
            this.display.textContent = '••••••';
            this.revealed = false;
        }
    }
    new PasswordSystem();

    // Download Manager
    class DownloadManager {
        constructor() {
            this.active = false;
            this.init();
        }

        init() {
            document.querySelectorAll('.btn-download').forEach(btn => {
                btn.addEventListener('click', (e) => this.start(e.currentTarget));
            });
        }

        async start(btn) {
            if (this.active) return;

            const fileId = btn.dataset.id;
            const fileName = btn.dataset.name;
            const originalHTML = btn.innerHTML;

            this.active = true;
            btn.disabled = true;

            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 12 + 5;
                if (progress >= 100) progress = 100;
                btn.innerHTML = `<i class="fas fa-spinner"></i> ${Math.floor(progress)}%`;
                if (progress === 100) clearInterval(interval);
            }, 100);

            setTimeout(() => {
                clearInterval(interval);
                const url = `https://drive.google.com/uc?export=download&id=${fileId}`;
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                link.style.display = 'none';
                document.body.appendChild(link);
                link.click();
                setTimeout(() => document.body.removeChild(link), 500);

                btn.innerHTML = '<i class="fas fa-check"></i> Hoàn tất';
                btn.style.background = '#4ade80';

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    btn.style.background = '';
                    this.active = false;
                }, 1500);
            }, 1200);
        }
    }
    new DownloadManager();

    // System Monitor
    class SysMonitor {
        constructor() {
            this.cpuEl = document.getElementById('cpuLoad');
            this.update();
            setInterval(() => this.update(), 3000);
        }
        update() {
            const cpu = Math.floor(12 + Math.random() * 25);
            this.cpuEl.textContent = cpu + '%';
        }
    }
    new SysMonitor();

    // Shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '3') {
            const btns = document.querySelectorAll('.btn-download');
            const idx = parseInt(e.key) - 1;
            if (btns[idx]) btns[idx].click();
        }
    });
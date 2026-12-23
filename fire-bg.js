(function () {
    var canvas = document.getElementById('fire-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    var MAX_EMBERS = 60;
    var embers = [];

    function spawnEmber(fromBottom) {
        return {
            x: Math.random() * canvas.width,
            y: fromBottom ? canvas.height + Math.random() * 40 : Math.random() * canvas.height,
            r: 1 + Math.random() * 2.4,
            speed: 0.35 + Math.random() * 1,
            drift: (Math.random() - 0.5) * 0.5,
            life: 0,
            maxLife: 260 + Math.random() * 260,
            hue: 16 + Math.random() * 28,
            flicker: Math.random() * Math.PI * 2
        };
    }

    for (var i = 0; i < MAX_EMBERS; i++) {
        embers.push(spawnEmber(false));
    }

    function drawGlow() {
        var g = ctx.createRadialGradient(
            canvas.width * 0.5, canvas.height * 1.05, canvas.height * 0.05,
            canvas.width * 0.5, canvas.height * 1.05, canvas.height * 0.9
        );
        g.addColorStop(0, 'rgba(255, 122, 61, 0.30)');
        g.addColorStop(0.35, 'rgba(180, 55, 20, 0.14)');
        g.addColorStop(1, 'rgba(11, 8, 7, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function drawEmbers() {
        for (var i = 0; i < embers.length; i++) {
            var e = embers[i];
            e.life++;
            e.flicker += 0.08;
            var fade = Math.max(0, 1 - e.life / e.maxLife);
            var alpha = fade * (0.5 + 0.35 * Math.sin(e.flicker));

            ctx.beginPath();
            ctx.fillStyle = 'hsla(' + e.hue + ', 95%, 58%, ' + alpha.toFixed(3) + ')';
            ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            ctx.fill();

            e.y -= e.speed;
            e.x += e.drift + Math.sin(e.flicker * 0.5) * 0.15;

            if (e.life > e.maxLife || e.y < -10) {
                embers[i] = spawnEmber(true);
            }
        }
    }

    function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGlow();
        drawEmbers();
        requestAnimationFrame(frame);
    }

    if (reduced) {
        drawGlow();
    } else {
        requestAnimationFrame(frame);
    }
})();

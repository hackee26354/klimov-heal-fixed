document.addEventListener('DOMContentLoaded', function () {
    makePoints();
    cursorLight();
    theme();
    activeLink();
    scrollBlocks();
    cardsMove();
    modal();
    toTop();
    buttons();
    clicks();
    counters();

    if (document.body.dataset.page === 'home') homePage();
    if (document.body.dataset.page === 'arsenal') arsenalPage();
    if (document.body.dataset.page === 'method') methodPage();
    if (document.body.dataset.page === 'contact') contactPage();

    document.addEventListener('keydown', keys);
});

function makePoints() {
    var box = document.createElement('div');
    box.className = 'bg-points';
    document.body.prepend(box);

    for (var i = 0; i < 36; i++) {
        var p = document.createElement('span');
        p.className = 'point';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = 9 + Math.random() * 15 + 's';
        p.style.animationDelay = Math.random() * 8 + 's';
        box.appendChild(p);
    }
}

function cursorLight() {
    var light = document.createElement('div');
    light.className = 'cursor-light';
    document.body.appendChild(light);

    document.addEventListener('mousemove', function (e) {
        light.style.left = e.clientX + 'px';
        light.style.top = e.clientY + 'px';

        var x = Math.round(e.clientX / window.innerWidth * 100);
        var y = Math.round(e.clientY / window.innerHeight * 100);

        document.body.style.setProperty('--mx', x + '%');
        document.body.style.setProperty('--my', y + '%');
    });
}

function activeLink() {
    var page = document.body.dataset.page;
    var links = document.querySelectorAll('[data-link]');

    links.forEach(function (link) {
        if (link.dataset.link === page) {
            link.classList.add('active');
        }
    });
}

function theme() {
    var btn = document.getElementById('themeBtn');

    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light');
    }

    if (btn) {
        btn.onclick = changeTheme;
    }
}

function changeTheme() {
    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
}

function keys(e) {
    if (e.key.toLowerCase() === 't') {
        changeTheme();
    }
}

function scrollBlocks() {
    var blocks = document.querySelectorAll('.show-item');

    var obs = new IntersectionObserver(function (items) {
        items.forEach(function (item) {
            if (item.isIntersecting) {
                item.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    blocks.forEach(function (block) {
        obs.observe(block);
    });
}

function cardsMove() {
    var cards = document.querySelectorAll('[data-move]');

    cards.forEach(function (card) {
        card.onmousemove = function (e) {
            var r = card.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - 0.5;
            var y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = 'rotateX(' + (y * -5) + 'deg) rotateY(' + (x * 5) + 'deg) translateY(-4px)';
        };

        card.onmouseleave = function () {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        };
    });
}

function modal() {
    var win = document.getElementById('modal');
    var close = document.getElementById('modalClose');

    if (close) {
        close.onclick = closeModal;
    }

    if (win) {
        win.onclick = function (e) {
            if (e.target === win) {
                closeModal();
            }
        };
    }
}

function openModal(title, text) {
    var win = document.getElementById('modal');
    var h = document.getElementById('modalTitle');
    var p = document.getElementById('modalText');

    if (!win || !h || !p) return;

    h.textContent = title;
    p.textContent = text;
    win.classList.add('open');
}

function closeModal() {
    var win = document.getElementById('modal');

    if (win) {
        win.classList.remove('open');
    }
}

function toTop() {
    var btn = document.getElementById('upBtn');

    if (!btn) return;

    window.onscroll = function () {
        if (window.scrollY > 500) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    };

    btn.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
}

function buttons() {
    var list = document.querySelectorAll('[data-modal]');

    list.forEach(function (btn) {
        btn.onclick = function () {
            openModal(btn.dataset.title, btn.dataset.text);
        };
    });
}

function clicks() {
    document.querySelectorAll('.btn, .filter-btn, .tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            var r = btn.getBoundingClientRect();

            btn.style.setProperty('--click-x', e.clientX - r.left + 'px');
            btn.style.setProperty('--click-y', e.clientY - r.top + 'px');
            btn.classList.add('clicked');

            setTimeout(function () {
                btn.classList.remove('clicked');
            }, 350);

            makeSpark(e.clientX, e.clientY);
        });
    });
}

function makeSpark(x, y) {
    for (var i = 0; i < 8; i++) {
        var s = document.createElement('span');
        s.className = 'spark';
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        s.style.setProperty('--sx', (Math.random() * 90 - 45) + 'px');
        s.style.setProperty('--sy', (Math.random() * 90 - 45) + 'px');

        document.body.appendChild(s);

        setTimeout(function () {
            s.remove();
        }, 750);
    }
}

function counters() {
    var nums = document.querySelectorAll('[data-count]');

    if (!nums.length) return;

    var started = false;

    var obs = new IntersectionObserver(function (items) {
        items.forEach(function (item) {
            if (item.isIntersecting && !started) {
                started = true;

                nums.forEach(function (num) {
                    var end = Number(num.dataset.count);
                    var now = 0;
                    var step = Math.max(1, Math.round(end / 45));

                    var timer = setInterval(function () {
                        now += step;

                        if (now >= end) {
                            now = end;
                            clearInterval(timer);
                        }

                        num.textContent = now;
                    }, 24);
                });
            }
        });
    });

    obs.observe(nums[0]);
}

var stepNow = 0;
var methodNow = 0;

function homePage() {
    var steps = document.querySelectorAll('.step');
    var prev = document.getElementById('prevStep');
    var next = document.getElementById('nextStep');
    var orb = document.querySelector('.orb');
    var words = ['Фокус', 'Защита', 'Ресурс', 'Тишина'];
    var type = document.getElementById('typeText');
    var wordNow = 0;
    var letterNow = 0;

    function setStep(n) {
        if (!steps.length) return;

        stepNow = (n + steps.length) % steps.length;

        steps.forEach(function (step, i) {
            step.classList.toggle('active', i === stepNow);
        });
    }

    function typing() {
        if (!type) return;

        var word = words[wordNow];
        type.textContent = word.slice(0, letterNow);
        letterNow++;

        if (letterNow > word.length + 8) {
            letterNow = 0;
            wordNow = (wordNow + 1) % words.length;
        }

        setTimeout(typing, letterNow > word.length ? 120 : 95);
    }

    steps.forEach(function (step, i) {
        step.onclick = function () {
            setStep(i);
        };
    });

    if (prev) {
        prev.onclick = function () {
            setStep(stepNow - 1);
        };
    }

    if (next) {
        next.onclick = function () {
            setStep(stepNow + 1);
        };
    }

    if (orb) {
        orb.onclick = function (e) {
            makeSpark(e.clientX, e.clientY);
            orb.style.filter = 'hue-rotate(' + Math.round(Math.random() * 160) + 'deg) saturate(1.4)';

            setTimeout(function () {
                orb.style.filter = '';
            }, 900);
        };
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
            setStep(stepNow - 1);
        }

        if (e.key === 'ArrowRight') {
            setStep(stepNow + 1);
        }
    });

    typing();
}

function arsenalPage() {
    var filters = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-category]');
    var bars = document.querySelectorAll('.progress span');

    function filter(type) {
        filters.forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.filter === type);
        });

        cards.forEach(function (card) {
            var ok = type === 'all' || card.dataset.category === type;
            card.classList.toggle('hide', !ok);

            if (ok) {
                card.classList.remove('visible');

                setTimeout(function () {
                    card.classList.add('visible');
                }, 30);
            }
        });
    }

    filters.forEach(function (btn) {
        btn.onclick = function () {
            filter(btn.dataset.filter);
        };
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === '1') filter('all');
        if (e.key === '2') filter('focus');
        if (e.key === '3') filter('protect');
        if (e.key === '4') filter('restore');
    });

    setTimeout(function () {
        bars.forEach(function (bar) {
            bar.style.width = bar.dataset.value + '%';
        });
    }, 250);
}

function methodPage() {
    var tabs = document.querySelectorAll('[data-tab]');
    var prev = document.getElementById('prevMethod');
    var next = document.getElementById('nextMethod');
    var symbol = document.getElementById('symbol');
    var title = document.getElementById('methodTitle');
    var text = document.getElementById('methodText');

    var data = [
        ['◐', 'Скан', 'заметить состояние'],
        ['✦', 'Фокус', 'выбрать главное'],
        ['☽', 'Вечер', 'мягко завершить день']
    ];

    function setMethod(n) {
        methodNow = (n + data.length) % data.length;

        tabs.forEach(function (tab, i) {
            tab.classList.toggle('active', i === methodNow);
        });

        symbol.textContent = data[methodNow][0];
        title.textContent = data[methodNow][1];
        text.textContent = data[methodNow][2];

        makeSpark(window.innerWidth / 2, window.innerHeight / 2);
    }

    tabs.forEach(function (tab, i) {
        tab.onclick = function () {
            setMethod(i);
        };
    });

    if (prev) {
        prev.onclick = function () {
            setMethod(methodNow - 1);
        };
    }

    if (next) {
        next.onclick = function () {
            setMethod(methodNow + 1);
        };
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') {
            setMethod(methodNow - 1);
        }

        if (e.key === 'ArrowDown') {
            setMethod(methodNow + 1);
        }
    });
}

function contactPage() {
    var form = document.getElementById('form');
    var name = document.getElementById('name');
    var status = document.getElementById('status');
    var copy = document.getElementById('copyBtn');
    var note = document.getElementById('copyNote');

    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();

            if (name.value.trim().length < 2) {
                form.classList.add('shake');

                setTimeout(function () {
                    form.classList.remove('shake');
                }, 400);

                return;
            }

            status.textContent = 'Заявка принята.';
            status.classList.add('show');
            form.reset();
        };
    }

    if (copy) {
        copy.onclick = function () {
            var mail = 'hello@klimov-heal.example';

            if (navigator.clipboard) {
                navigator.clipboard.writeText(mail);
            }

            note.textContent = 'Email скопирован.';
        };
    }

    document.addEventListener('keydown', function (e) {
        if (e.key.toLowerCase() === 'c' && name) {
            name.focus();
        }
    });
}
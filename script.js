document.addEventListener("DOMContentLoaded", () => {
    window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 2000); 
});
    const subtitle = document.querySelector(".subtitle");
    const phrases = ["Satu Cahaya, Satu Faskara!", "Ambon love rara", "Pandaan Pojok!", "Logic > Luck!"];
    let phraseIndex = 0;
    let charIndex = 0;

    function typeEffect() {
        if (charIndex < phrases[phraseIndex].length) {
            subtitle.textContent += phrases[phraseIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 100);
        } else {
            setTimeout(eraseEffect, 2000);
        }
    }

    function eraseEffect() {
        if (charIndex > 0) {
            subtitle.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(eraseEffect, 50);
        } else {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeEffect, 500);
        }
    }
    

    if (subtitle) {
        subtitle.textContent = ""; 
        typeEffect();
    }


    const cards = document.querySelectorAll('.member-card, .event-card, .day-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
    
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.transition = "transform 0.1s ease-out";
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = "transform 0.5s ease";
        });
    });


    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                entry.target.style.filter = "blur(0px)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .member-card, .event-card, .day-card').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.filter = "blur(10px)";
        el.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
        observer.observe(el);
    });

    document.addEventListener("DOMContentLoaded", () => {
    

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.gallery-img').forEach(img => {
        const frame = document.createElement('div');
        frame.className = 'reveal-frame';
        img.parentNode.insertBefore(frame, img);
        frame.appendChild(img);
        observer.observe(frame);
    });


    const title = document.querySelector('.title');
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) / 40;
        const y = (e.clientY - window.innerHeight / 2) / 40;
        title.style.transform = `translate(${x}px, ${y}px)`;
        title.style.textShadow = `${-x}px ${-y}px 20px rgba(212, 163, 115, 0.3)`;
    });

    const lightbox = document.getElementById('lightbox-overlay');
    const lightboxImg = lightbox.querySelector('img');
    
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.style.display = 'flex';
        });
    });

    document.querySelector('.close-lightbox').addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    let current = 0;
    let target = 0;
    const ease = 0.075;

    function smoothScroll() {
        target = window.scrollY;
        current += (target - current) * ease;
        document.querySelectorAll('section::before').forEach(bg => {
            bg.style.transform = `translateY(${current * 0.1}px)`;
        });
        requestAnimationFrame(smoothScroll);
    }
    smoothScroll();
});
const IP_VPS = "http://risshyt.asia:8080"; 


async function muatPesan() {
    try {
        const respon = await fetch(`${IP_VPS}/ambil-pesan`);
        const data = await respon.json();
        const wall = document.getElementById('wallPesan');
        
        if (!wall) return;

        wall.innerHTML = ""; 

        if (data.length === 0) {
            wall.innerHTML = "<p style='color:gray'>Belum ada pesan rahasia...</p>";
            return;
        }

        data.reverse().forEach(p => {
            const card = `
                <div class="pesan-card">
                    <p>"${p.isi}"</p>
                    <span>Sent: ${p.waktu}</span>
                </div>
            `;
            wall.innerHTML += card;
        });
        console.log("Pesan berhasil dimuat ke layar!");
    } catch (err) {
        console.error("Gagal konek ke VPS buat ambil pesan:", err);
    }
}

window.kirimKeVPS = async function() {
    const input = document.getElementById('pesanInput');
    const teks = input.value.trim();
    
    if (!teks) return alert("Isi dulu, Jir!");

    try {
        const res = await fetch(`${IP_VPS}/kirim-pesan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ isi: teks })
        });

        if (res.ok) {
            input.value = ""; 
            alert("Pesan Terkirim! 🔥");
            await muatPesan(); 
        }
    } catch (err) {
        alert("Gagal mengirim, kamu saat ini ada di https. gunakan http://risshyt.asia untuk mengirim");
    }
}

muatPesan();
});
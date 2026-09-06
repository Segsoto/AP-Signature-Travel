document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('#mobile-menu');
    const navMenu = document.querySelector('nav');
    
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navMenu.classList.toggle('active');
        });
    }

    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if(otherItem !== item) otherItem.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });

    document.querySelectorAll('.quote-form').forEach(form => {
        const submitButton = form.querySelector('.submit-btn');
        const fileInput = form.querySelector('input[type="file"]');
        const isEnglish = document.documentElement.lang === 'en';

        form.addEventListener('submit', event => {
            const errors = [];
            const destination = form.querySelector('input[name="Destino"], input[name="Destination"]');
            const dates = form.querySelector('input[name="Fechas"], input[name="Dates"]');
            const travelers = form.querySelector('input[name="Viajeros"], input[name="Travelers"]');
            const email = form.querySelector('input[type="email"]');

            if (!destination.value.trim() || destination.value.trim().length < 2) {
                errors.push(isEnglish ? 'Enter a valid destination.' : 'Ingresa un destino válido.');
            }
            if (!dates.value.trim() || dates.value.trim().length < 4) {
                errors.push(isEnglish ? 'Enter approximate travel dates.' : 'Ingresa las fechas aproximadas del viaje.');
            }
            if (!travelers.value || Number(travelers.value) < 1 || Number(travelers.value) > 30) {
                errors.push(isEnglish ? 'Travelers must be between 1 and 30.' : 'La cantidad de viajeros debe estar entre 1 y 30.');
            }
            if (!email.validity.valid) {
                errors.push(isEnglish ? 'Enter a valid email address.' : 'Ingresa un correo electrónico válido.');
            }
            if (fileInput.files[0] && fileInput.files[0].size > 10 * 1024 * 1024) {
                errors.push(isEnglish ? 'The attachment must be smaller than 10 MB.' : 'El archivo adjunto debe pesar menos de 10 MB.');
            }

            if (errors.length) {
                event.preventDefault();
                window.alert(errors.join('\n'));
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = isEnglish ? 'SENDING...' : 'ENVIANDO...';
        });
    });

    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});

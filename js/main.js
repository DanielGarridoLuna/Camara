// ==================== MENÚ HAMBURGUESA ====================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-list a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
    
    // ==================== CARRUSEL (SWIPER) ====================
    const heroSwiper = new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 800,
    });
    

    
     // ==================== CARGAR NOTICIAS (desde archivo separado) ====================
    function cargarNoticias() {
        const newsGrid = document.getElementById('newsGrid');
        if (!newsGrid) return;
        
        // Verificar que 'noticias' existe (viene de noticias.js)
        if (typeof noticias === 'undefined') {
            newsGrid.innerHTML = '<p>Error: No se pudieron cargar las noticias.</p>';
            return;
        }
        
        let html = '';
        noticias.forEach(noticia => {
            html += `
                <article class="news-card">
                    <img src="${noticia.imagen}" alt="${noticia.titulo}" class="news-img" onerror="this.src='https://placehold.co/600x400?text=Noticia'">
                    <div class="news-content">
                        <div class="news-date">📅 ${noticia.fecha}</div>
                        <h3 class="news-title">${noticia.titulo}</h3>
                        <p class="news-excerpt">${noticia.resumen}</p>
                        <a href="${noticia.link}" class="news-link">Leer más →</a>
                    </div>
                </article>
            `;
        });
        newsGrid.innerHTML = html;
    }
    
    cargarNoticias();
    

    
    // ==================== FORMULARIO CON ENVÍO A FORMSPREE ====================
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Limpiar mensaje anterior
            formMessage.innerHTML = '';
            formMessage.className = 'form-message';
            
            // Obtener campos
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const business = document.getElementById('business');
            
            let isValid = true;
            let errorMsg = '';
            
            // Validar nombre
            if (!name.value.trim()) {
                isValid = false;
                errorMsg += '• Nombre completo es obligatorio<br>';
                name.style.borderColor = '#e74c3c';
            } else {
                name.style.borderColor = '#ddd';
            }
            
            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                isValid = false;
                errorMsg += '• Correo electrónico válido es obligatorio<br>';
                email.style.borderColor = '#e74c3c';
            } else {
                email.style.borderColor = '#ddd';
            }
            
            // Validar teléfono (10 dígitos mínimo)
            const phoneClean = phone.value.replace(/[^0-9]/g, '');
            if (!phoneClean || phoneClean.length < 10) {
                isValid = false;
                errorMsg += '• Teléfono debe tener al menos 10 dígitos<br>';
                phone.style.borderColor = '#e74c3c';
            } else {
                phone.style.borderColor = '#ddd';
            }
            
            // Validar negocio
            if (!business.value.trim()) {
                isValid = false;
                errorMsg += '• Nombre del negocio es obligatorio<br>';
                business.style.borderColor = '#e74c3c';
            } else {
                business.style.borderColor = '#ddd';
            }
            
            // Si no es válido, mostrar error
            if (!isValid) {
                formMessage.innerHTML = `<strong>Por favor corrige:</strong><br>${errorMsg}`;
                formMessage.classList.add('error');
                return;
            }
            
            // Mostrar estado de carga
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '⏳ Enviando...';
            submitBtn.disabled = true;
            
            try {
                const formData = new FormData(form);
                
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Éxito
                    formMessage.innerHTML = '✅ ¡Gracias por tu interés! En las próximas 24 horas un asesor se pondrá en contacto contigo.';
                    formMessage.classList.add('success');
                    form.reset();
                    
                    // Opcional: enviar a Google Analytics o similar
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'conversion', {'send_to': 'AW-CANACO/form_afiliacion'});
                    }
                } else {
                    const data = await response.json();
                    if (data.errors) {
                        errorMsg = data.errors.map(error => error.message).join(', ');
                        throw new Error(errorMsg);
                    } else {
                        throw new Error('Error en el envío');
                    }
                }
            } catch (error) {
                formMessage.innerHTML = `❌ Hubo un error: ${error.message}. Por favor intenta de nuevo o llámanos al 771 489 0730.`;
                formMessage.classList.add('error');
            } finally {
                // Restaurar botón
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // ==================== ANIMACIONES AL SCROLL (opcional) ====================
    // Simple: agregar clase fade-in a elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Aplicar a secciones principales
    document.querySelectorAll('.benefits, .services, .siem, .packages, .news, .contact').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

    // ==================== MODAL DE NOTICIAS ====================
    // Contenido completo de las noticias (para el modal)
    const noticiasCompletas = {
        1: {
            titulo: "CANACO celebra 108 años de historia",
            fecha: "15 Marzo 2025",
            imagen: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>El pasado 10 de marzo, la CANACO SERVYTUR Pachuca celebró su 108 aniversario en un evento que reunió a autoridades estatales, municipales y a más de 200 empresarios afiliados.</p><p>Durante la ceremonia, se reconoció la trayectoria de 15 empresas que han estado afiliadas por más de 25 años. Además, se anunciaron nuevos beneficios para los afiliados, incluyendo asesoría legal gratuita en comercio exterior.</p><p>El presidente de la cámara destacó: 'Seguimos comprometidos con el desarrollo económico de Hidalgo, brindando herramientas que impulsen a cada uno de nuestros afiliados'.</p><p>El evento concluyó con una cena y un reconocimiento especial a los fundadores de la cámara, que este año cumple más de un siglo de historia.</p>"
        },
        2: {
            titulo: "Nuevo convenio con universidades",
            fecha: "10 Marzo 2025",
            imagen: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>CANACO SERVYTUR Pachuca firmó un convenio de colaboración con tres universidades del estado: la UAEH, la Universidad Politécnica y el Tecnológico de Pachuca.</p><p>Este acuerdo permitirá a los afiliados acceder a bolsas de trabajo con estudiantes en práctica, así como a programas de capacitación continua diseñados específicamente para sus necesidades empresariales.</p><p>Las universidades, por su parte, podrán vincular a sus estudiantes con el sector productivo, generando experiencias profesionales reales.</p><p>El convenio tendrá una vigencia inicial de 3 años y será renovable automáticamente.</p>"
        },
        3: {
            titulo: "Capacitación gratuita: Comercio Digital",
            fecha: "5 Marzo 2025",
            imagen: "https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>El próximo 25 de marzo, CANACO ofrecerá el taller 'Comercio Digital: Estrategias para vender más en línea', completamente gratuito para afiliados.</p><p>El taller cubrirá temas como: creación de tiendas en línea, marketing en redes sociales, SEO básico y atención al cliente digital. El cupo es limitado a 50 personas.</p><p>Para registrarse, los interesados deben enviar un correo a <strong>capacitacion@canacopachuca.com</strong> antes del 20 de marzo.</p><p>Los afiliados que completen el taller recibirán una constancia con valor curricular.</p>"
        },
        4: {
            titulo: "Misión comercial a Estados Unidos",
            fecha: "25 Febrero 2025",
            imagen: "https://images.pexels.com/photos/3184419/pexels-photo-3184419.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>Una delegación de 12 empresas afiliadas a CANACO participó en la misión comercial 'Hidalgo Exporta' realizada en Houston, Texas.</p><p>Durante tres días, los empresarios sostuvieron reuniones con compradores internacionales, logrando acuerdos preliminares por más de 2 millones de dólares en exportación de alimentos procesados, artesanías y textiles.</p><p>La misión fue organizada en conjunto con la Secretaría de Desarrollo Económico de Hidalgo y el consulado mexicano en Houston.</p><p>Se espera repetir la misión en octubre de 2025 con destino a Chicago.</p>"
        },
        5: {
            titulo: "Reconocimiento a empresas afiliadas",
            fecha: "18 Febrero 2025",
            imagen: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>En el marco del Día del Empresario, CANACO entregó reconocimientos a 25 empresas afiliadas con trayectoria ejemplar en responsabilidad social y desarrollo económico local.</p><p>Las empresas galardonadas recibieron un distintivo que las acredita como 'Empresa Socialmente Responsable CANACO 2025', el cual podrán usar en sus establecimientos y materiales promocionales.</p><p>La convocatoria para 2026 se abrirá en noviembre de este año.</p><p>Los interesados en participar deberán presentar un informe de sus prácticas de RSE.</p>"
        },
        6: {
            titulo: "Nuevos servicios de asesoría legal",
            fecha: "10 Febrero 2025",
            imagen: "https://images.pexels.com/photos/3184417/pexels-photo-3184417.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
            texto: "<p>CANACO SERVYTUR Pachuca anuncia la ampliación de sus servicios de asesoría legal gratuita para afiliados, ahora incluyendo comercio exterior, propiedad intelectual y cumplimiento fiscal.</p><p>Los afiliados podrán agendar citas los martes y jueves, con abogados especializados en cada área. El servicio es sin costo adicional para los planes Intermedio y Premier.</p><p>Para agendar una cita, llame al 771 489 0730 o escriba a <strong>legal@canacopachuca.com</strong>.</p><p>Las consultas son confidenciales y se entrega un informe por escrito al final de cada asesoría.</p>"
        }
    };
    
    // Abrir modal al hacer clic en "Leer más"
    const modal = document.getElementById('newsModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.modal-close');
    
    document.querySelectorAll('.news-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const noticiaId = this.getAttribute('data-noticia');
            const noticia = noticiasCompletas[noticiaId];
            
            if (noticia) {
                modalBody.innerHTML = `
                    <div class="modal-body">
                        <div class="modal-date">📅 ${noticia.fecha}</div>
                        <h2 class="modal-title">${noticia.titulo}</h2>
                        <img src="${noticia.imagen}" alt="${noticia.titulo}">
                        <div class="modal-full-text">
                            ${noticia.texto}
                        </div>
                    </div>
                `;
                modal.classList.add('show');
            }
        });
    });
    
    // Cerrar modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }
    
    // Cerrar al hacer clic fuera del contenido
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
(() => {
    'use strict';

    const STORAGE_KEY = 'caymar_language';

    const EN_TO_ES = {
        'Building Today. A Stronger Tomorrow.': 'Construyendo hoy. Un mañana más sólido.',
        'Roofing • Construction • Solar • Business Solutions': 'Techos • Construcción • Solar • Soluciones empresariales',
        'Home': 'Inicio',
        'Roofing': 'Techos',
        'Services': 'Servicios',
        'Solution Services': 'Soluciones empresariales',
        'About': 'Nosotros',
        'Contact': 'Contacto',
        'Get a Free Estimate': 'Solicita una cotización gratis',
        'Professional solutions across multiple divisions.': 'Soluciones profesionales en múltiples divisiones.',
        'Divisions': 'Divisiones',
        'Company': 'Empresa',
        'About Us': 'Nosotros',
        'Projects': 'Proyectos',

        'Built to protect what matters.': 'Construido para proteger lo que importa.',
        'Roofing first. Construction, solar and business support behind it — one company built to make the next step simple.': 'Techos primero. Construcción, energía solar y soporte empresarial detrás — una sola empresa para simplificar el siguiente paso.',
        'Get a Free Roof Inspection': 'Solicita una inspección de techo gratis',
        'Explore Caymar': 'Conoce Caymar',
        'Roofing priority': 'Prioridad en techos',
        'Specialized divisions': 'Divisiones especializadas',
        'Online lead capture': 'Solicitudes en línea',
        'START HERE': 'COMIENZA AQUÍ',
        'Need help with your roof?': '¿Necesitas ayuda con tu techo?',
        'Request an inspection or estimate and the Caymar team can follow up with the right next step.': 'Solicita una inspección o cotización y el equipo de Caymar te contactará para indicarte el siguiente paso.',
        'Request My Free Estimate': 'Solicitar mi cotización gratis',
        'Secure online request form': 'Formulario seguro en línea',

        'Roof Replacement': 'Reemplazo de techo',
        'Storm & Damage Assessment': 'Evaluación de daños por tormenta',
        'Renovation & Construction': 'Renovación y construcción',
        'Residential Solar': 'Energía solar residencial',
        'Business Support': 'Soporte empresarial',

        'ONE COMPANY. FOUR DIVISIONS.': 'UNA EMPRESA. CUATRO DIVISIONES.',
        'Start with the service you need.': 'Comienza con el servicio que necesitas.',
        'Caymar brings roofing, construction, solar and business support into one connected brand, while keeping each division focused on its own customers and services.': 'Caymar reúne techos, construcción, energía solar y soporte empresarial bajo una sola marca, manteniendo cada división enfocada en sus propios clientes y servicios.',
        'PRIMARY DIVISION': 'DIVISIÓN PRINCIPAL',
        'Roofing built around fast action.': 'Techos con respuesta rápida.',
        'Roof replacement, repair, inspections, storm-related needs and insurance-related roofing support.': 'Reemplazo, reparación e inspección de techos, atención por daños de tormenta y soporte para procesos relacionados con seguros.',
        'Explore Roofing': 'Ver servicios de techo',
        'Renovate. Restore. Build.': 'Renueva. Restaura. Construye.',
        'Remodeling, restoration, renovation and new-build construction for residential and property projects.': 'Remodelación, restauración, renovación y construcción nueva para proyectos residenciales y de propiedad.',
        'Explore Services': 'Ver servicios',
        'Plan for smarter energy use.': 'Planifica un uso más inteligente de la energía.',
        'Residential solar consultations focused on energy savings, homeowner needs and clear next steps.': 'Consultas de energía solar residencial enfocadas en ahorro, necesidades del propietario y próximos pasos claros.',
        'Explore Solar': 'Ver solar',
        'Support systems that help teams scale.': 'Sistemas de soporte que ayudan a los equipos a crecer.',
        'Appointment setting, inbound and outbound calls, customer support, administrative support and remote teams.': 'Agendamiento de citas, llamadas entrantes y salientes, atención al cliente, soporte administrativo y equipos remotos.',
        'Explore Solutions': 'Ver soluciones',

        'ROOFING': 'TECHOS',
        'Protection starts at the top.': 'La protección empieza desde arriba.',
        'The strongest path into Caymar starts with roofing.': 'La forma más directa de comenzar con Caymar es con Roofing.',
        'The site is structured to move homeowners quickly from a roofing need to a clear request for inspection, estimate or follow-up.': 'El sitio permite pasar rápidamente de una necesidad de techo a una solicitud clara de inspección, cotización o seguimiento.',
        'Roof Repair': 'Reparación de techo',
        'Roof Inspections': 'Inspecciones de techo',
        'Storm Damage': 'Daños por tormenta',
        'Insurance Roofing': 'Techos y seguros',
        'Free Estimate Request': 'Solicitud de cotización gratis',
        'Schedule a Free Inspection': 'Agenda una inspección gratis',
        'View Project Categories': 'Ver tipos de proyectos',

        'MORE FROM CAYMAR': 'MÁS DE CAYMAR',
        'Different needs. One connected company.': 'Diferentes necesidades. Una empresa conectada.',
        'Each division has its own focus while sharing one lead-capture and follow-up foundation.': 'Cada división tiene su propio enfoque y comparte una misma base para recibir solicitudes y dar seguimiento.',
        'Transforming spaces. Building forward.': 'Transformando espacios. Construyendo futuro.',
        'Renovation, restoration, remodeling and new construction for customers ready to improve or build.': 'Renovación, restauración, remodelación y construcción nueva para clientes listos para mejorar o construir.',
        'Get a Construction Quote': 'Solicita una cotización de construcción',
        'Residential solar with a clear first step.': 'Energía solar residencial con un primer paso claro.',
        'Start with a homeowner inquiry and move toward an energy review and solar estimate.': 'Comienza con una consulta y avanza hacia una evaluación de energía y una cotización solar.',
        'Get a Free Solar Estimate': 'Solicita una cotización solar gratis',
        'Customer operations without the extra overhead.': 'Operaciones de atención sin costos generales adicionales.',
        'Call support, appointment setting, administrative assistance and remote-team services for growing businesses.': 'Soporte de llamadas, agendamiento de citas, asistencia administrativa y equipos remotos para empresas en crecimiento.',
        'Schedule a Consultation': 'Agenda una consulta',

        'ABOUT CAYMAR INC.': 'SOBRE CAYMAR INC.',
        'One platform designed to support multiple lines of business.': 'Una plataforma diseñada para apoyar múltiples líneas de negocio.',
        'CaymarServices.com is being built as the digital front door for Caymar Roofing, Caymar Services, Caymar Solar and Caymar Solution Services.': 'CaymarServices.com funciona como la puerta digital para Caymar Roofing, Caymar Services, Caymar Solar y Caymar Solution Services.',
        'The foundation is ready for future CRM connections, appointment scheduling, marketing attribution and automated follow-up without rebuilding the website from scratch.': 'La plataforma está preparada para futuras conexiones con CRM, agendamiento de citas, atribución de marketing y seguimiento automatizado sin reconstruir el sitio desde cero.',
        'Start a conversation': 'Inicia una conversación',

        'PROJECT CATEGORIES': 'TIPOS DE PROYECTOS',
        'Work Caymar is built to support.': 'Proyectos que Caymar está preparado para atender.',
        'Project photography will be inserted into these prepared image positions as approved assets become available.': 'Estas categorías muestran las áreas de trabajo que Caymar puede atender en techos, remodelación, energía solar y construcción.',
        'Replacement & Repair': 'Reemplazo y reparación',
        'SERVICES': 'SERVICIOS',
        'Renovation & Remodeling': 'Renovación y remodelación',
        'SOLAR': 'SOLAR',
        'Residential Energy': 'Energía residencial',
        'CONSTRUCTION': 'CONSTRUCCIÓN',
        'New Build Projects': 'Proyectos de obra nueva',

        'READY WHEN YOU ARE': 'LISTOS CUANDO TÚ LO ESTÉS',
        'Tell Caymar what you need.': 'Cuéntale a Caymar qué necesitas.',
        'Start My Request': 'Iniciar mi solicitud',
        'REQUEST AN ESTIMATE OR CONSULTATION': 'SOLICITA UNA COTIZACIÓN O CONSULTA',
        'One form. The right Caymar team.': 'Un formulario. El equipo correcto de Caymar.',
        'Choose the division that matches your need and send your request. The lead is securely stored so the appropriate Caymar team can follow up.': 'Elige la división que corresponde a tu necesidad y envía tu solicitud. La información se almacena de forma segura para que el equipo adecuado de Caymar pueda darte seguimiento.',
        'Choose your division': 'Elige tu división',
        'Roofing, Services, Solar or Solution Services.': 'Roofing, Services, Solar o Solution Services.',
        'Tell us what you need': 'Cuéntanos qué necesitas',
        'Add your contact information and project details.': 'Agrega tu información de contacto y los detalles del proyecto.',
        'Caymar follows up': 'Caymar da seguimiento',
        'Your request is routed for the appropriate next step.': 'Tu solicitud se dirige al equipo adecuado para el siguiente paso.',

        'FREE REQUEST': 'SOLICITUD GRATIS',
        'How can Caymar help?': '¿Cómo puede ayudarte Caymar?',
        'Fields marked required must be completed before submission.': 'Los campos marcados como obligatorios deben completarse antes de enviar.',
        'First name *': 'Nombre *',
        'Last name': 'Apellido',
        'Phone': 'Teléfono',
        'Email': 'Correo electrónico',
        'Service division *': 'División de servicio *',
        'Choose a service': 'Elige un servicio',
        'ZIP / postal code': 'Código postal',
        'Tell us about your project': 'Cuéntanos sobre tu proyecto',
        'I agree to be contacted by Caymar Inc. regarding my request by phone, text message, or email, including through automated technology where permitted. Consent is not a condition of purchase. Message and data rates may apply.': 'Autorizo a Caymar Inc. a contactarme sobre mi solicitud por teléfono, mensaje de texto o correo electrónico, incluso mediante tecnología automatizada cuando esté permitido. El consentimiento no es una condición de compra. Pueden aplicarse tarifas de mensajes y datos.',
        'Lead Form Setup Pending': 'Configuración del formulario pendiente',
        'Lead capture will be enabled after the new backend is deployed and tested.': 'La captura de solicitudes se habilitará después de desplegar y probar el backend.',

        'Sending your request...': 'Enviando tu solicitud...',
        'Sending...': 'Enviando...',
        'We could not submit your request.': 'No pudimos enviar tu solicitud.',
        'Lead capture is temporarily unavailable.': 'La recepción de solicitudes no está disponible temporalmente.',
        'Please wait a moment before submitting again.': 'Espera un momento antes de volver a enviar.',
        'Please review the highlighted information.': 'Revisa la información indicada.',
        'Thank you. A Caymar team member will contact you shortly.': 'Gracias. Un miembro del equipo de Caymar se comunicará contigo pronto.',
        'We could not save your request. Please try again or contact Caymar directly.': 'No pudimos guardar tu solicitud. Inténtalo de nuevo o comunícate directamente con Caymar.',
        'Your session expired. Please refresh the page and try again.': 'Tu sesión expiró. Actualiza la página e inténtalo de nuevo.',
        'Please enter your name.': 'Ingresa tu nombre.',
        'Last name is too long.': 'El apellido es demasiado largo.',
        'Please enter a valid email address.': 'Ingresa un correo electrónico válido.',
        'Please enter a valid phone number.': 'Ingresa un número de teléfono válido.',
        'Please provide a phone number or email address.': 'Ingresa un número de teléfono o correo electrónico.',
        'Please choose a service division.': 'Elige una división de servicio.',
        'ZIP/postal code is too long.': 'El código postal es demasiado largo.',
        'Message is too long.': 'El mensaje es demasiado largo.',
        'Please agree to be contacted about your request.': 'Debes aceptar ser contactado sobre tu solicitud.',
        'Unable to process this request.': 'No fue posible procesar esta solicitud.',
        'Inspect. Repair. Replace.': 'Inspecciona. Repara. Reemplaza.',
        'RESIDENTIAL SOLAR': 'SOLAR RESIDENCIAL',
        'ENERGY REVIEW • ESTIMATE • NEXT STEPS': 'EVALUACIÓN DE ENERGÍA • COTIZACIÓN • SIGUIENTES PASOS',
        'PROJECT GALLERY': 'GALERÍA DE PROYECTOS',
        'Real Caymar work. Different project types.': 'Trabajos reales de Caymar. Diferentes tipos de proyectos.',
        'Exterior roofing and residential solar project': 'Proyecto exterior de techo y energía solar residencial',
        'REMODELING': 'REMODELACIÓN',
        'Kitchen renovation': 'Renovación de cocina',
        'Bathroom renovation': 'Renovación de baño',
        'Caymar Inc. supports homeowners, property owners and businesses through dedicated divisions for roofing, construction, solar and business solutions.': 'Caymar Inc. atiende a propietarios de viviendas, dueños de propiedades y empresas mediante divisiones especializadas en techos, construcción, energía solar y soluciones empresariales.',
        'Our focus is straightforward communication, responsive service and helping customers reach the right team for the work they need.': 'Nuestro enfoque es una comunicación clara, atención oportuna y ayudar a cada cliente a llegar al equipo adecuado para el trabajo que necesita.',
        'Choose the division that matches your need, tell us what is happening, and the request will be stored for the appropriate Caymar team to follow up.': 'Elige la división que corresponde a tu necesidad, cuéntanos qué está pasando y tu solicitud quedará registrada para que el equipo adecuado de Caymar le dé seguimiento.',
        'Website': 'Sitio web',
        'Thank you. Caymar has your request.': 'Gracias. Caymar recibió tu solicitud.',
        'Your information was received successfully. A Caymar team member can now review your request and follow up with you.': 'Tu información fue recibida correctamente. Un miembro del equipo de Caymar podrá revisar tu solicitud y darle seguimiento.',
        'Call Caymar Roofing': 'Llamar a Caymar Roofing',
        'Back to Home': 'Volver al inicio',
        'Financing': 'Financiamiento',
        'Financing inquiries are temporarily unavailable.': 'Las consultas de financiamiento no están disponibles temporalmente.',
        'Please enter the property city.': 'Ingresa la ciudad de la propiedad.',
        'Please enter a valid ZIP/postal code.': 'Ingresa un código ZIP válido.',
        'Please choose a type of work.': 'Elige un tipo de trabajo.',
        'Please choose a preferred language.': 'Elige un idioma preferido.',
        'Please choose a callback time.': 'Elige un horario para la llamada.',
        'Please enter a valid estimated project amount.': 'Ingresa un monto estimado válido para el proyecto.',
        'Please agree to be contacted about your financing inquiry.': 'Debes aceptar ser contactado sobre tu consulta de financiamiento.',
        'Thank you. A Caymar team member will contact you to review financing options.': 'Gracias. Un miembro del equipo de Caymar se comunicará contigo para revisar las opciones de financiamiento.',
        'We could not save your financing inquiry. Please try again or contact Caymar directly.': 'No pudimos guardar tu consulta de financiamiento. Inténtalo de nuevo o comunícate directamente con Caymar.'
    };

    const ES_TO_EN = Object.fromEntries(
        Object.entries(EN_TO_ES).map(([en, es]) => [es, en])
    );

    const SPANISH_TIMEZONES = new Set([
        'America/Costa_Rica', 'America/Guatemala', 'America/El_Salvador',
        'America/Tegucigalpa', 'America/Managua', 'America/Panama',
        'America/Mexico_City', 'America/Cancun', 'America/Monterrey',
        'America/Merida', 'America/Chihuahua', 'America/Tijuana',
        'America/Bogota', 'America/Lima', 'America/Guayaquil',
        'America/Caracas', 'America/La_Paz', 'America/Santiago',
        'America/Asuncion', 'America/Montevideo', 'America/Santo_Domingo',
        'America/Puerto_Rico', 'America/Havana', 'Europe/Madrid',
        'Atlantic/Canary'
    ]);

    function storedLanguage() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value === 'es' || value === 'en' ? value : null;
        } catch (_) {
            return null;
        }
    }

    function detectLanguage() {
        const pageLanguage = String(document.body?.dataset.pageLanguage || '').toLowerCase();

        if (pageLanguage === 'es' || pageLanguage === 'en') {
            return pageLanguage;
        }

        const path = window.location.pathname || '/';
        return path === '/es' || path.startsWith('/es/') ? 'es' : 'en';
    }

    function preserveWhitespace(raw, replacement) {
        const leading = raw.match(/^\s*/)?.[0] || '';
        const trailing = raw.match(/\s*$/)?.[0] || '';
        return `${leading}${replacement}${trailing}`;
    }

    function translateTextNode(node, language) {
        const raw = node.nodeValue || '';
        const key = raw.trim();

        if (!key) {
            return;
        }

        const dictionary = language === 'es' ? EN_TO_ES : ES_TO_EN;
        let replacement = dictionary[key];

        if (!replacement && language === 'es' && /^© \d{4} Caymar Inc\. All rights reserved\.$/.test(key)) {
            replacement = key.replace('All rights reserved.', 'Todos los derechos reservados.');
        }

        if (!replacement && language === 'en' && /^© \d{4} Caymar Inc\. Todos los derechos reservados\.$/.test(key)) {
            replacement = key.replace('Todos los derechos reservados.', 'All rights reserved.');
        }

        if (replacement) {
            node.nodeValue = preserveWhitespace(raw, replacement);
        }
    }

    function translateTree(root, language) {
        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    const parent = node.parentElement;
                    if (!parent) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    return node.nodeValue && node.nodeValue.trim()
                        ? NodeFilter.FILTER_ACCEPT
                        : NodeFilter.FILTER_REJECT;
                }
            }
        );

        const nodes = [];
        while (walker.nextNode()) {
            nodes.push(walker.currentNode);
        }

        nodes.forEach(node => translateTextNode(node, language));
    }

    function updateMetadata(language) {
        document.documentElement.lang = language;
        document.body.dataset.language = language;

        const description = document.querySelector('meta[name="description"]');
        const titleEn = document.body.dataset.pageTitleEn || 'Caymar Inc. | Roofing, Construction, Solar & Business Solutions';
        const titleEs = document.body.dataset.pageTitleEs || 'Caymar Inc. | Techos, Construcción, Solar y Soluciones Empresariales';
        const descriptionEn = document.body.dataset.pageDescriptionEn || 'Caymar Inc. connects roofing, construction, solar and business support solutions under one trusted company.';
        const descriptionEs = document.body.dataset.pageDescriptionEs || 'Caymar Inc. reúne soluciones de techos, construcción, energía solar y soporte empresarial bajo una sola empresa.';

        document.title = language === 'es' ? titleEs : titleEn;

        if (description) {
            description.setAttribute(
                'content',
                language === 'es' ? descriptionEs : descriptionEn
            );
        }

        const nav = document.querySelector('.main-nav');
        if (nav) {
            nav.setAttribute('aria-label', language === 'es' ? 'Navegación principal' : 'Main navigation');
        }

        const menu = document.querySelector('.menu-toggle');
        if (menu) {
            menu.setAttribute('aria-label', language === 'es' ? 'Abrir menú' : 'Open menu');
        }
    }

    function updateLeadLanguage(language) {
        const forms = Array.from(document.querySelectorAll(
            '#lead-form, [data-language-form]'
        ));

        forms.forEach(form => {
            let input = form.querySelector('input[name="language"]');

            if (!input) {
                input = document.createElement('input');
                input.type = 'hidden';
                input.name = 'language';
                form.appendChild(input);
            }

            input.value = language;
        });
    }

    function updateToggle(language) {
        const button = document.querySelector('[data-language-toggle]');
        const label = button?.querySelector('[data-language-label]');

        if (!button || !label) {
            return;
        }

        const next = language === 'es' ? 'en' : 'es';
        label.textContent = next.toUpperCase();
        button.dataset.currentLanguage = language;
        button.setAttribute(
            'aria-label',
            language === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish'
        );
        button.setAttribute(
            'title',
            language === 'es' ? 'English' : 'Español'
        );
    }

    function localizeInternalLinks(language) {
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href') || '';

            if (
                href === '' ||
                href.startsWith('#') ||
                href.startsWith('tel:') ||
                href.startsWith('mailto:') ||
                href.startsWith('http://') ||
                href.startsWith('https://') ||
                !href.startsWith('/')
            ) {
                return;
            }

            if (language === 'es') {
                if (href === '/') {
                    link.setAttribute('href', '/es/');
                } else if (href !== '/es' && !href.startsWith('/es/')) {
                    link.setAttribute('href', '/es' + href);
                }

                return;
            }

            if (href === '/es' || href === '/es/') {
                link.setAttribute('href', '/');
            } else if (href.startsWith('/es/')) {
                link.setAttribute('href', href.slice(3) || '/');
            }
        });
    }

    function alternateLanguageUrl(nextLanguage) {
        const key = nextLanguage === 'es' ? 'alternateEsUrl' : 'alternateEnUrl';
        const explicit = String(document.body?.dataset[key] || '').trim();

        if (explicit !== '') {
            return explicit;
        }

        const path = window.location.pathname || '/';

        if (nextLanguage === 'es') {
            return window.location.origin + (path === '/' ? '/es/' : '/es' + path);
        }

        if (path === '/es' || path === '/es/') {
            return window.location.origin + '/';
        }

        if (path.startsWith('/es/')) {
            return window.location.origin + (path.slice(3) || '/');
        }

        return window.location.origin + path;
    }

    let currentLanguage = detectLanguage();

    function applyLanguage(language) {
        currentLanguage = language === 'es' ? 'es' : 'en';
        translateTree(document.body, currentLanguage);
        updateMetadata(currentLanguage);
        updateLeadLanguage(currentLanguage);
        updateToggle(currentLanguage);
        localizeInternalLinks(currentLanguage);
    }

    const languageButton = document.querySelector('[data-language-toggle]');
    if (languageButton) {
        languageButton.addEventListener('click', () => {
            const next = currentLanguage === 'es' ? 'en' : 'es';

            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (_) {
                // Continue without persistence if storage is unavailable.
            }

            const target = alternateLanguageUrl(next);
            window.location.assign(target + window.location.search + window.location.hash);
        });
    }

    applyLanguage(currentLanguage);

    const dynamicTargets = [
        document.querySelector('#lead-form-status'),
        document.querySelector('#lead-form button[type="submit"]'),
        document.querySelector('#financing-form-status'),
        document.querySelector('#financing-form button[type="submit"]')
    ].filter(Boolean);

    if (dynamicTargets.length > 0 && 'MutationObserver' in window) {
        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                const target = mutation.target.nodeType === Node.TEXT_NODE
                    ? mutation.target.parentElement
                    : mutation.target;

                if (target) {
                    translateTree(target, currentLanguage);
                }
            });
        });

        dynamicTargets.forEach(target => {
            observer.observe(target, {
                subtree: true,
                childList: true,
                characterData: true
            });
        });
    }

    window.CaymarI18n = {
        getLanguage: () => currentLanguage,
        translate: text => {
            if (currentLanguage === 'es') {
                return EN_TO_ES[text] || text;
            }
            return ES_TO_EN[text] || text;
        }
    };
})();

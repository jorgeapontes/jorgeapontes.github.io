// Traduções do site.
// O português fica no próprio index.html; aqui fica só a versão em inglês.
// Cada chave corresponde a um data-i18n="chave" (texto) ou data-i18n-attr="atributo:chave" no HTML.
// Ao mudar um texto em português no HTML, atualize a mesma chave aqui.
window.I18N = {
    // Textos criados pelo JavaScript, que não existem no HTML
    pt: {
        'ui.goTo': 'Ir para',
        'ui.switch': 'Mudar idioma para inglês'
    },

    en: {
        'ui.goTo': 'Go to',
        'ui.switch': 'Switch language to Portuguese',

        // Página
        'meta.title': 'Jorge Pontes | IT Infrastructure &amp; Web Development',
        'meta.description': 'Jorge Pontes, IT Infrastructure Analyst (Proxmox, pfSense, MikroTik) and freelance web developer building custom end-to-end systems.',
        'ui.menu': 'Open menu',
        'ui.nextSlide': 'Next slide',

        // Menu
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.projects': 'Projects',
        'nav.skills': 'Skills',
        'nav.contact': 'Contact',

        // Capa
        'hero.hello': 'Hi, I\'m',
        'hero.description': 'IT Infrastructure Analyst and web developer. I run networks and servers (Proxmox, pfSense, MikroTik) and build custom systems from end to end.',
        'hero.experience': 'View Experience',
        'hero.projects': 'View Projects',
        'hero.scroll': 'Scroll to start',

        // Sobre
        'about.title': 'About Me',
        'about.subtitle': 'IT infrastructure and custom web development',
        'about.p1': 'I work as an <span class="highlight">IT Infrastructure Analyst</span> at Intelligence IT, on onboarding projects for new clients, networks and servers, working daily with virtualization (Proxmox), firewalls (pfSense) and MikroTik routers. I believe technology is only effective when it makes people\'s lives easier, so I focus on process automation and on continuously improving the environment.',
        'about.p2': 'Alongside that, I work as a <span class="highlight">freelance web developer</span>, delivering complete projects. I have launched systems handling the entire <span class="highlight">stack</span>: front end, back end and database.',
        'about.p3': 'I hold a degree in <span class="highlight">Systems Analysis and Development from FATEC Jundiaí</span>, which strengthens my foundation in programming (C#, PHP, Python) and databases. I have advanced English and experience with Git/GitHub, monitoring (Grafana) and project management (Trello and Notion).',
        'about.connect': 'Connect with me',
        'about.f1.title': 'Web Development',
        'about.f1.text': 'Custom end-to-end systems: front end, back end and database',
        'about.f2.title': 'Infrastructure &amp; Networks',
        'about.f2.text': 'Virtualization (Proxmox), firewalls (pfSense), MikroTik and environment automation',
        'about.f3.title': 'Communication',
        'about.f3.text': 'Advanced English for international environments',

        // Experiência
        'exp.title': 'Experience',
        'exp.1.period': 'Mar 2026 – present <span class="timeline-now">Current</span>',
        'exp.1.role': 'IT Infrastructure Analyst',
        'exp.1.company': 'Intelligence IT · Full-time · Jundiaí, Brazil',
        'exp.1.text': 'Onboarding projects for new clients and infrastructure management, both on premises and on cloud servers. I built from scratch the control of the environments\' critical points, such as backup routines, automations and GPO deployment.',
        'exp.1.li1': 'Management of deployment projects',
        'exp.1.li2': 'Administration of servers, virtual machines and firewalls',
        'exp.1.li3': 'Virtualized environments with Proxmox',
        'exp.1.li4': 'MikroTik routers and pfSense firewalls',
        'exp.1.li5': 'GPO deployment and management',
        'exp.1.li6': 'Backup routines and service monitoring',
        'exp.1.li7': 'User support, incident resolution, and hardware and software maintenance',
        'exp.2.period': 'On-demand projects',
        'exp.2.role': 'Freelance Web Developer',
        'exp.2.company': 'Self-employed · Remote',
        'exp.2.text': 'End-to-end development of custom web systems, covering front end, back end and database, from understanding the problem to launch and support.',
        'exp.2.li1': '<a href="#case-risenglish"><strong>Risenglish</strong></a>: company website and school management system',
        'exp.2.li2': '<a href="#case-encontre"><strong>Encontre o Campo</strong></a>: agribusiness marketplace with a freight module',
        'exp.2.li3': 'Hosting, deployment and maintenance of the systems',

        // Projetos
        'projects.title': 'Real problems, solved with custom-built systems.',
        'projects.subtitle': 'Projects I developed from end to end, from the initial problem to the live solution.',
        'case.about': 'About the system',
        'case.delivered': 'What was delivered',
        'case.client': 'Client',
        'case.type': 'Type',
        'case.live': 'View live project',
        'case.code': 'View code on GitHub',

        'case.1.type': 'Company website + Management system',
        'case.1.lead': 'Online English school focused on conversation, with individual support for each student.',
        'case.1.alt': 'Risenglish website home page',
        'case.1.text': 'An integrated website and management system, built from end to end. The website presents the school\'s method and leads visitors to enroll. The members\' area <strong>centralizes classes, lessons and each student\'s progress</strong>, which used to be scattered across manual records.',
        'case.1.li1': 'Responsive website, aligned with the brand identity',
        'case.1.li2': 'Members\' area with role-based access',
        'case.1.li3': 'Management of classes, students and lesson schedule',
        'case.1.li4': 'Individual learning follow-up',
        'case.1.li5': 'Lead capture through a sign-up form and WhatsApp',

        'case.2.type': 'Marketplace + Logistics',
        'case.2.lead': 'Agribusiness marketplace connecting producers, buyers and carriers across Brazil.',
        'case.2.alt': 'Encontre o Campo home page',
        'case.2.text': 'A platform that brings <strong>producers, buyers and carriers</strong> together in one place. Producers sell beyond their local market, buyers deal with verified accounts, and freight, a constant bottleneck in the countryside, is already part of the sale.',
        'case.2.li1': 'Listings marketplace with buying and selling flows',
        'case.2.li2': 'Registration for individuals and companies, with team approval',
        'case.2.li3': 'Identity verification with selfie and ID document',
        'case.2.li4': 'Plans managed from the user dashboard',
        'case.2.li5': 'Transport module with freight selection by route',

        'case.3.badge': 'Final project',
        'case.3.type': 'Auto repair shop management system',
        'case.3.lead': 'Integrated Mechanical Management: auto repair shop management with real-time service tracking for the customer.',
        'case.3.alt': 'IMM system login screen',
        'case.3.degree': 'Undergraduate final project (FATEC)',
        'case.3.text': 'A web system that moves repair shop management off paper and spreadsheets. Each service generates a ticket that the <strong>customer follows like a package delivery</strong>, with stages, photos and an estimated completion date, while the shop owner sees deadlines, demand and satisfaction.',
        'case.3.li1': 'Customer, employee and administrator roles',
        'case.3.li2': 'Services by license plate, with a notification at every status change',
        'case.3.li3': 'PDF history and service rating',
        'case.3.li4': 'Preventive maintenance reminder',
        'case.3.li5': 'Reports with charts on deadlines, performance and satisfaction',

        'projects.more': '<strong>View all projects</strong> Code, studies and experiments on my GitHub',

        // Skills
        'skills.title': 'Skills &amp; Technologies',
        'skills.subtitle': 'Tools I use every day',
        'skills.dev': 'Development',
        'skills.infra': 'IT &amp; Infra',
        'skills.other': 'Other',
        'skills.security': 'Security',

        // Contato
        'contact.title': 'Have a project or an opportunity?',
        'contact.subtitle': 'Whether it\'s a role in infrastructure or development, or a custom system for your business, let\'s talk.',

        // Rodapé
        'footer.rights': '&copy; 2026 Jorge. All rights reserved.'
    }
};

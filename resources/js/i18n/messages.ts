export type AppLocale = 'id' | 'en';

export interface DictionarySchema {
    nav: {
        home: string;
        about: string;
        skills: string;
        projects: string;
        certificates: string;
        experience: string;
        contact: string;
        terminal: string;
        games: string;
        menu: string;
        close: string;
        skipToMain: string;
    };
    common: {
        loadingApp: string;
        skipLoading: string;
        devaReady: string;
        enlargeImage: string;
        closeEsc: string;
        copy: string;
        copied: string;
        all: string;
        searchPlaceholder: string;
        resetFilter: string;
        noResults: string;
        backToProjects: string;
        viewAll: string;
        viewDetail: string;
        placeholderNotice: string;
        replayIntro: string;
    };
    home: {
        heroBadgeFallback: string;
        ctaProjects: string;
        ctaContact: string;
        ctaTerminal: string;
        aboutSectionLabel: string;
        aboutSectionTitle: string;
        readFullAbout: string;
        skillsSectionLabel: string;
        skillsSectionTitle: string;
        projectsSectionLabel: string;
        projectsSectionTitle: string;
        experienceSectionLabel: string;
        experienceSectionTitle: string;
        certificatesSectionLabel: string;
        certificatesSectionTitle: string;
        contactSectionLabel: string;
        contactSectionTitle: string;
        contactSectionDesc: string;
    };
    about: {
        eyebrow: string;
        title: string;
        summaryHeading: string;
        backendHeading: string;
        fullstackHeading: string;
        thinkingHeading: string;
        learningHeading: string;
        goalHeading: string;
        jsonHeading: string;
        jsonSubheading: string;
        copyJson: string;
    };
    skills: {
        eyebrow: string;
        title: string;
        subtitle: string;
    };
    projects: {
        eyebrow: string;
        title: string;
        subtitle: string;
        categories: Record<string, string>;
        detail: {
            overview: string;
            background: string;
            problem: string;
            objectives: string;
            features: string;
            architecture: string;
            database: string;
            stack: string;
            screenshots: string;
            challenges: string;
            solutions: string;
            repository: string;
            liveDemo: string;
            notAvailable: string;
        };
    };
    certificates: {
        eyebrow: string;
        title: string;
        subtitle: string;
        issuer: string;
        issuedAt: string;
        credentialId: string;
        verifyLink: string;
        viewImage: string;
    };
    experience: {
        eyebrow: string;
        title: string;
        subtitle: string;
        present: string;
        responsibilities: string;
        technologies: string;
    };
    contact: {
        eyebrow: string;
        title: string;
        subtitle: string;
        channelsHeading: string;
        formHeading: string;
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        subjectLabel: string;
        subjectPlaceholder: string;
        messageLabel: string;
        messagePlaceholder: string;
        submit: string;
        submitting: string;
        offlineWarning: string;
        networkError: string;
        validation: {
            nameRequired: string;
            nameMin: string;
            emailRequired: string;
            emailInvalid: string;
            subjectRequired: string;
            subjectMin: string;
            messageRequired: string;
            messageMin: string;
        };
    };
    terminal: {
        eyebrow: string;
        title: string;
        subtitle: string;
        exitVisual: string;
        welcomeLine1: string;
        welcomeLine2: string;
        promptPlaceholder: string;
        send: string;
        clear: string;
        unknownCmd: string;
        helpHeader: string;
    };
    games: {
        eyebrow: string;
        title: string;
        subtitle: string;
        tabs: {
            snake: string;
            typing: string;
            puzzle: string;
            memory: string;
        };
        snake: {
            title: string;
            desc: string;
            score: string;
            best: string;
            start: string;
            pause: string;
            resume: string;
            restart: string;
            gameOver: string;
        };
        typing: {
            title: string;
            desc: string;
            wpm: string;
            accuracy: string;
            time: string;
            placeholder: string;
            restart: string;
            completed: string;
        };
        puzzle: {
            title: string;
            desc: string;
            level: string;
            objective: string;
            placeholder: string;
            check: string;
            next: string;
            restart: string;
            correct: string;
            wrong: string;
            completed: string;
        };
        memory: {
            title: string;
            desc: string;
            moves: string;
            time: string;
            restart: string;
            won: string;
        };
    };
    audio: {
        soundOn: string;
        soundOff: string;
        settingsTitle: string;
        ready: string;
        active: string;
        masterVolume: string;
        testSound: string;
        categories: {
            ui: string;
            deva: string;
            terminal: string;
            terminalTyping: string;
            games: string;
        };
    };
    deva: {
        role: string;
        openLabel: string;
        closeLabel: string;
        minimizeLabel: string;
        restoreLabel: string;
        contextualButton: string;
        tourButton: string;
        nextGuide: string;
        disableDeva: string;
        enableDeva: string;
        inputPlaceholder: string;
        send: string;
        states: Record<string, string>;
        bootTitle: string;
        bootSubtitle: string;
        bootExplore: string;
        bootTerminal: string;
        bootGames: string;
        bootSkip: string;
    };
    errors: Record<number, { title: string; desc: string; backHome: string }>;
    workspace: {
        explorer: string;
        toggleExplorer: string;
        workspaceMode: string;
        cleanMode: string;
        modeLabel: string;
        integratedTerminal: string;
        openTerminal: string;
        closeTerminal: string;
        closeTab: string;
        settingsTitle: string;
        portfolioStatus: string;
        terminalOpen: string;
        terminalClosed: string;
        resizeHint: string;
        breadcrumbsRoot: string;
    };
}

export const TRANSLATIONS: Record<AppLocale, DictionarySchema> = {
    id: {
        nav: {
            home: 'Beranda',
            about: 'Tentang',
            skills: 'Keahlian',
            projects: 'Proyek',
            certificates: 'Sertifikat',
            experience: 'Pengalaman',
            contact: 'Kontak',
            terminal: 'Terminal',
            games: 'Mini Games',
            menu: 'Menu',
            close: 'Tutup',
            skipToMain: 'Loncat ke konten utama',
        },
        common: {
            loadingApp: 'Menyiapkan ruang kerja HaloDaffa...',
            skipLoading: 'Lewati loading',
            devaReady: 'Deva siap memandu!',
            enlargeImage: 'Perbesar gambar',
            closeEsc: 'Tutup (Esc)',
            copy: 'Salin',
            copied: 'Tersalin',
            all: 'Semua',
            searchPlaceholder: 'Cari proyek atau teknologi...',
            resetFilter: 'Atur Ulang Filter',
            noResults: 'Tidak ada data yang cocok dengan filter saat ini.',
            backToProjects: 'Kembali ke Daftar Proyek',
            viewAll: 'Lihat semua',
            viewDetail: 'Lihat detail',
            placeholderNotice: 'Dapat diperbarui melalui Admin Dashboard',
            replayIntro: 'Ulangi Intro',
        },
        home: {
            heroBadgeFallback: 'Portofolio Pengembang',
            ctaProjects: 'Lihat Proyek',
            ctaContact: 'Hubungi Saya',
            ctaTerminal: 'Mode Terminal',
            aboutSectionLabel: '01 / PROFIL RINGKAS',
            aboutSectionTitle: 'Tentang Daffa',
            readFullAbout: 'Baca profil & data JSON',
            skillsSectionLabel: '02 / KEAHLIAN TEKNIS',
            skillsSectionTitle: 'Kompetensi Utama',
            projectsSectionLabel: '03 / KARYA TERPILIH',
            projectsSectionTitle: 'Proyek Pilihan',
            experienceSectionLabel: '04 / PENGALAMAN',
            experienceSectionTitle: 'Lini Masa Pengembangan',
            certificatesSectionLabel: '05 / SERTIFIKAT',
            certificatesSectionTitle: 'Sertifikat & Pelatihan',
            contactSectionLabel: '06 / KONTAK',
            contactSectionTitle: 'Mari Berdiskusi',
            contactSectionDesc: 'Tertarik membahas arsitektur backend, pengembangan web full-stack, atau kolaborasi proyek?',
        },
        about: {
            eyebrow: 'Tentang Saya',
            title: 'Profil & Pola Pikir Rekayasa',
            summaryHeading: 'Ringkasan',
            backendHeading: 'Fokus Backend Development',
            fullstackHeading: 'Ketertarikan pada Full-Stack',
            thinkingHeading: 'Cara Berpikir Membangun Software',
            learningHeading: 'Sedang Dipelajari',
            goalHeading: 'Tujuan Karier',
            jsonHeading: 'Representasi Data JSON',
            jsonSubheading: 'Data profil langsung dari database PostgreSQL dalam format JSON terstruktur.',
            copyJson: 'Salin JSON',
        },
        skills: {
            eyebrow: 'Keahlian Teknis',
            title: 'Teknologi & Alur Kerja',
            subtitle: 'Kumpulan teknologi yang dikelola melalui database, dikelompokkan berdasarkan peran dalam pengembangan sistem.',
        },
        projects: {
            eyebrow: 'Portofolio Proyek',
            title: 'Proyek Perangkat Lunak',
            subtitle: 'Proyek pilihan termasuk RANUSA, Kampung Trimulyo, dan Perpus Pintar.',
            categories: {
                all: 'Semua',
                fullstack: 'Full-Stack',
                backend: 'Backend',
                tooling: 'Tooling',
                experiment: 'Eksperimen',
            },
            detail: {
                overview: 'Ringkasan Proyek',
                background: 'Latar Belakang',
                problem: 'Permasalahan',
                objectives: 'Tujuan Proyek',
                features: 'Fitur Utama',
                architecture: 'Arsitektur Teknis',
                database: 'Gambaran Basis Data',
                stack: 'Teknologi',
                screenshots: 'Tangkapan Layar',
                challenges: 'Tantangan',
                solutions: 'Solusi',
                repository: 'Repositori GitHub',
                liveDemo: 'Demo Langsung',
                notAvailable: 'Belum dipublikasikan (dapat diatur di Admin)',
            },
        },
        certificates: {
            eyebrow: 'Sertifikat',
            title: 'Sertifikat & Kredensial',
            subtitle: 'Galeri sertifikat dengan filter kategori dan pratinjau penuh.',
            issuer: 'Penerbit',
            issuedAt: 'Tanggal Terbit',
            credentialId: 'ID Kredensial',
            verifyLink: 'Verifikasi Kredensial',
            viewImage: 'Perbesar Sertifikat',
        },
        experience: {
            eyebrow: 'Pengalaman',
            title: 'Perjalanan & Pengalaman',
            subtitle: 'Catatan proyek nyata, peran teknis, dan kontribusi yang dapat dipertanggungjawabkan.',
            present: 'Sekarang',
            responsibilities: 'Tanggung Jawab Utama',
            technologies: 'Teknologi',
        },
        contact: {
            eyebrow: 'Kontak',
            title: 'Hubungi Daffa Hafisd Prabowo',
            subtitle: 'Pesan yang Anda kirim akan tersimpan langsung di basis data PostgreSQL HaloDaffa.',
            channelsHeading: 'Tautan & Kanal Langsung',
            formHeading: 'Kirim Pesan',
            nameLabel: 'Nama Lengkap',
            namePlaceholder: 'Masukkan nama Anda',
            emailLabel: 'Alamat Email',
            emailPlaceholder: 'nama@domain.com',
            subjectLabel: 'Subjek',
            subjectPlaceholder: 'Topik diskusi atau proyek',
            messageLabel: 'Pesan',
            messagePlaceholder: 'Tulis pesan Anda secara jelas...',
            submit: 'Kirim Pesan',
            submitting: 'Mengirim...',
            offlineWarning: 'Koneksi internet terputus. Periksa jaringan sebelum mengirim pesan.',
            networkError: 'Terjadi kendala saat mengirim pesan. Silakan coba lagi.',
            validation: {
                nameRequired: 'Nama wajib diisi.',
                nameMin: 'Nama minimal 2 karakter.',
                emailRequired: 'Email wajib diisi.',
                emailInvalid: 'Format email belum valid.',
                subjectRequired: 'Subjek wajib diisi.',
                subjectMin: 'Subjek minimal 3 karakter.',
                messageRequired: 'Pesan wajib diisi.',
                messageMin: 'Pesan minimal 10 karakter.',
            },
        },
        terminal: {
            eyebrow: 'Mode Terminal',
            title: 'Terminal Interaktif HaloDaffa',
            subtitle: 'Interpreter perintah internal yang aman menggunakan data langsung dari PostgreSQL.',
            exitVisual: 'Kembali ke Portofolio Visual',
            welcomeLine1: 'HaloDaffa Safe Command Interpreter [v2.0]',
            welcomeLine2: 'Ketik "help" untuk daftar perintah, atau "deva hello" untuk menyapa Deva.',
            promptPlaceholder: 'ketik perintah (mis. help, projects, deva hello)...',
            send: 'Jalankan',
            clear: 'Bersihkan',
            unknownCmd: 'Perintah tidak dikenali. Ketik "help" untuk melihat daftar perintah yang tersedia.',
            helpHeader: 'Daftar perintah yang tersedia:',
        },
        games: {
            eyebrow: 'Mini Games',
            title: 'Arena Mini Games',
            subtitle: 'Empat permainan interaktif yang mendukung keyboard desktop maupun kontrol sentuh di ponsel.',
            tabs: {
                snake: 'Snake',
                typing: 'Ketik Kode',
                puzzle: 'Puzzle Terminal',
                memory: 'Memory Match',
            },
            snake: {
                title: 'Snake Klasik',
                desc: 'Gunakan tombol panah / WASD atau tombol sentuh di bawah untuk mengarahkan ular.',
                score: 'Skor',
                best: 'Terbaik',
                start: 'Mulai Game',
                pause: 'Jeda',
                resume: 'Lanjut',
                restart: 'Main Ulang',
                gameOver: 'Permainan Selesai!',
            },
            typing: {
                title: 'Tantangan Ketik Kode',
                desc: 'Ketik potongan kode berikut seakurat mungkin sebelum waktu berjalan terus.',
                wpm: 'Kecepatan',
                accuracy: 'Akurasi',
                time: 'Waktu',
                placeholder: 'Mulai mengetik kode di sini...',
                restart: 'Potongan Baru',
                completed: 'Selesai! Skor Anda tercatat.',
            },
            puzzle: {
                title: 'Puzzle Terminal Linux',
                desc: 'Selesaikan setiap misi dengan menuliskan perintah Linux/Git yang tepat.',
                level: 'Level',
                objective: 'Misi',
                placeholder: 'Ketik jawaban perintah...',
                check: 'Periksa Jawaban',
                next: 'Level Berikutnya',
                restart: 'Ulangi Puzzle',
                correct: 'Tepat! Perintah valid.',
                wrong: 'Belum tepat, coba periksa kembali sintaks perintahnya.',
                completed: 'Semua level Puzzle Terminal berhasil diselesaikan!',
            },
            memory: {
                title: 'Memory Match',
                desc: 'Cocokkan seluruh pasangan ikon teknologi dengan langkah sesedikit mungkin.',
                moves: 'Langkah',
                time: 'Waktu',
                restart: 'Acak Ulang',
                won: 'Selamat! Semua pasangan berhasil ditemukan.',
            },
        },
        audio: {
            soundOn: 'Suara Aktif',
            soundOff: 'Suara Bisu',
            settingsTitle: 'Pengaturan Suara',
            ready: 'Siap',
            active: 'Aktif',
            masterVolume: 'Volume Utama',
            testSound: 'Uji Suara',
            categories: {
                ui: 'Navigasi & Modal',
                deva: 'Interaksi Deva',
                terminal: 'Perintah Terminal',
                terminalTyping: 'Ketikan Terminal',
                games: 'Efek Mini Games',
            },
        },
        deva: {
            role: 'Pendamping HaloDaffa',
            openLabel: 'Buka asisten Deva',
            closeLabel: 'Tutup panel Deva',
            minimizeLabel: 'Sembunyikan Deva',
            restoreLabel: 'Tampilkan Deva',
            contextualButton: 'Jelaskan halaman ini',
            tourButton: 'Mulai Tur',
            nextGuide: 'Panduan Berikutnya',
            disableDeva: 'Nonaktifkan Deva',
            enableDeva: 'Aktifkan Deva',
            inputPlaceholder: 'Tanya navigasi ke Deva...',
            send: 'Kirim',
            states: {
                idle: 'siaga',
                greeting: 'menyapa',
                thinking: 'berpikir',
                speaking: 'berbicara',
                guiding: 'memandu',
                navigation: 'navigasi',
                success: 'berhasil',
                error: 'kendala',
                hidden: 'sembunyi',
            },
            bootTitle: 'Sistem siap. Selamat datang di HaloDaffa!',
            bootSubtitle: 'Aku Deva. Mau langsung menjelajahi portofolio, membuka terminal, atau mencoba mini games?',
            bootExplore: 'Jelajahi Portofolio',
            bootTerminal: 'Buka Terminal',
            bootGames: 'Coba Mini Games',
            bootSkip: 'Lewati',
        },
        errors: {
            403: {
                title: 'Akses Ditolak (403)',
                desc: 'Anda tidak memiliki izin untuk mengakses halaman ini.',
                backHome: 'Kembali ke Beranda',
            },
            404: {
                title: 'Halaman Tidak Ditemukan (404)',
                desc: 'Halaman atau proyek yang Anda cari tidak tersedia.',
                backHome: 'Kembali ke Beranda',
            },
            500: {
                title: 'Kesalahan Server (500)',
                desc: 'Terjadi kendala internal pada server. Silakan coba beberapa saat lagi.',
                backHome: 'Kembali ke Beranda',
            },
            503: {
                title: 'Layanan Sedang Pemeliharaan (503)',
                desc: 'HaloDaffa sedang dalam pemeliharaan singkat.',
                backHome: 'Muat Ulang',
            },
        },
        workspace: {
            explorer: 'EXPLORER',
            toggleExplorer: 'Tampilkan/sembunyikan Explorer',
            workspaceMode: 'Workspace Mode',
            cleanMode: 'Clean Mode',
            modeLabel: 'Mode Tampilan',
            integratedTerminal: 'Terminal Terintegrasi',
            openTerminal: 'Buka Terminal Bawah',
            closeTerminal: 'Tutup Terminal Bawah',
            closeTab: 'Tutup tab',
            settingsTitle: 'Pengaturan Workspace',
            portfolioStatus: 'Siap Eksplorasi',
            terminalOpen: 'Terminal: Aktif',
            terminalClosed: 'Terminal: Siaga',
            resizeHint: 'Seret untuk ubah tinggi terminal',
            breadcrumbsRoot: 'HALODAFFA',
        },
    },
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            skills: 'Skills',
            projects: 'Projects',
            certificates: 'Certificates',
            experience: 'Experience',
            contact: 'Contact',
            terminal: 'Terminal',
            games: 'Mini Games',
            menu: 'Menu',
            close: 'Close',
            skipToMain: 'Skip to main content',
        },
        common: {
            loadingApp: 'Preparing HaloDaffa workspace...',
            skipLoading: 'Skip loading',
            devaReady: 'Deva is ready to assist!',
            enlargeImage: 'Enlarge image',
            closeEsc: 'Close (Esc)',
            copy: 'Copy',
            copied: 'Copied',
            all: 'All',
            searchPlaceholder: 'Search projects or tech stack...',
            resetFilter: 'Reset Filter',
            noResults: 'No items match the current filter.',
            backToProjects: 'Back to Projects',
            viewAll: 'View all',
            viewDetail: 'View details',
            placeholderNotice: 'Editable via Admin Dashboard',
            replayIntro: 'Replay Intro',
        },
        home: {
            heroBadgeFallback: 'Developer Portfolio',
            ctaProjects: 'Explore Projects',
            ctaContact: 'Contact Me',
            ctaTerminal: 'Terminal Mode',
            aboutSectionLabel: '01 / PROFILE',
            aboutSectionTitle: 'About Daffa',
            readFullAbout: 'Read profile & JSON view',
            skillsSectionLabel: '02 / EXPERTISE',
            skillsSectionTitle: 'Technical Expertise',
            projectsSectionLabel: '03 / SELECTED WORK',
            projectsSectionTitle: 'Selected Projects',
            experienceSectionLabel: '04 / JOURNEY',
            experienceSectionTitle: 'Experience Timeline',
            certificatesSectionLabel: '05 / CREDENTIALS',
            certificatesSectionTitle: 'Certificates',
            contactSectionLabel: '06 / CONTACT',
            contactSectionTitle: 'Let us Collaborate',
            contactSectionDesc: 'Interested in discussing backend architecture, full-stack engineering, or project collaboration?',
        },
        about: {
            eyebrow: 'About Me',
            title: 'Profile & Engineering Mindset',
            summaryHeading: 'Overview',
            backendHeading: 'Backend Development Focus',
            fullstackHeading: 'Interest in Full-Stack Engineering',
            thinkingHeading: 'How I Approach Software Engineering',
            learningHeading: 'Currently Learning',
            goalHeading: 'Career Direction',
            jsonHeading: 'Structured JSON Profile',
            jsonSubheading: 'Live profile data queried from PostgreSQL rendered as clean JSON.',
            copyJson: 'Copy JSON',
        },
        skills: {
            eyebrow: 'Technical Skills',
            title: 'Technologies & Workflow',
            subtitle: 'Database-managed technologies grouped by engineering role.',
        },
        projects: {
            eyebrow: 'Portfolio',
            title: 'Software Projects',
            subtitle: 'Featured work including RANUSA, Kampung Trimulyo, and Perpus Pintar.',
            categories: {
                all: 'All',
                fullstack: 'Full-Stack',
                backend: 'Backend',
                tooling: 'Tooling',
                experiment: 'Experiments',
            },
            detail: {
                overview: 'Project Overview',
                background: 'Background',
                problem: 'Problem Statement',
                objectives: 'Objectives',
                features: 'Key Features',
                architecture: 'Technical Architecture',
                database: 'Database Overview',
                stack: 'Technology Stack',
                screenshots: 'Screenshots',
                challenges: 'Challenges',
                solutions: 'Solutions',
                repository: 'GitHub Repository',
                liveDemo: 'Live Demo',
                notAvailable: 'Not published yet (configurable in Admin)',
            },
        },
        certificates: {
            eyebrow: 'Certificates',
            title: 'Certificates & Credentials',
            subtitle: 'Filterable certificate gallery with full-size image inspection.',
            issuer: 'Issuer',
            issuedAt: 'Issued Date',
            credentialId: 'Credential ID',
            verifyLink: 'Verify Credential',
            viewImage: 'Inspect Certificate',
        },
        experience: {
            eyebrow: 'Experience',
            title: 'Experience & Projects Timeline',
            subtitle: 'Documented projects, engineering roles, and verifiable contributions.',
            present: 'Present',
            responsibilities: 'Key Responsibilities',
            technologies: 'Technologies',
        },
        contact: {
            eyebrow: 'Contact',
            title: 'Contact Daffa Hafisd Prabowo',
            subtitle: 'Messages submitted here are validated and stored in HaloDaffa PostgreSQL.',
            channelsHeading: 'Direct Channels',
            formHeading: 'Send a Message',
            nameLabel: 'Full Name',
            namePlaceholder: 'Your full name',
            emailLabel: 'Email Address',
            emailPlaceholder: 'you@domain.com',
            subjectLabel: 'Subject',
            subjectPlaceholder: 'Project or collaboration topic',
            messageLabel: 'Message',
            messagePlaceholder: 'Write your message clearly...',
            submit: 'Send Message',
            submitting: 'Sending...',
            offlineWarning: 'You appear to be offline. Check your connection before submitting.',
            networkError: 'Unable to send message right now. Please try again.',
            validation: {
                nameRequired: 'Name is required.',
                nameMin: 'Name must be at least 2 characters.',
                emailRequired: 'Email is required.',
                emailInvalid: 'Please enter a valid email address.',
                subjectRequired: 'Subject is required.',
                subjectMin: 'Subject must be at least 3 characters.',
                messageRequired: 'Message is required.',
                messageMin: 'Message must be at least 10 characters.',
            },
        },
        terminal: {
            eyebrow: 'Terminal Mode',
            title: 'HaloDaffa Interactive Terminal',
            subtitle: 'Safe internal command interpreter backed by live PostgreSQL portfolio data.',
            exitVisual: 'Return to Visual Portfolio',
            welcomeLine1: 'HaloDaffa Safe Command Interpreter [v2.0]',
            welcomeLine2: 'Type "help" to list commands, or "deva hello" to greet Deva.',
            promptPlaceholder: 'type a command (e.g. help, projects, deva hello)...',
            send: 'Run',
            clear: 'Clear',
            unknownCmd: 'Command not found. Type "help" to see available commands.',
            helpHeader: 'Available commands:',
        },
        games: {
            eyebrow: 'Mini Games',
            title: 'Interactive Mini Games',
            subtitle: 'Four playable mini games supporting both desktop keyboards and mobile touch controls.',
            tabs: {
                snake: 'Snake',
                typing: 'Code Typing',
                puzzle: 'Terminal Puzzle',
                memory: 'Memory Match',
            },
            snake: {
                title: 'Classic Snake',
                desc: 'Use arrow / WASD keys or touch controls below to steer the snake.',
                score: 'Score',
                best: 'Best',
                start: 'Start Game',
                pause: 'Pause',
                resume: 'Resume',
                restart: 'Restart',
                gameOver: 'Game Over!',
            },
            typing: {
                title: 'Code Typing Challenge',
                desc: 'Type the snippet below accurately to measure your speed and precision.',
                wpm: 'Speed',
                accuracy: 'Accuracy',
                time: 'Time',
                placeholder: 'Start typing the code snippet...',
                restart: 'New Snippet',
                completed: 'Completed! Score recorded.',
            },
            puzzle: {
                title: 'Terminal Puzzle',
                desc: 'Solve each engineering prompt by entering the matching Linux or Git command.',
                level: 'Level',
                objective: 'Objective',
                placeholder: 'Enter command answer...',
                check: 'Check Answer',
                next: 'Next Level',
                restart: 'Restart Puzzle',
                correct: 'Correct! Valid command.',
                wrong: 'Not quite right. Double-check the command syntax.',
                completed: 'All Terminal Puzzle levels completed!',
            },
            memory: {
                title: 'Memory Match',
                desc: 'Match every pair of engineering icons in as few moves as possible.',
                moves: 'Moves',
                time: 'Time',
                restart: 'Shuffle',
                won: 'Well done! Every pair matched.',
            },
        },
        audio: {
            soundOn: 'Sound On',
            soundOff: 'Muted',
            settingsTitle: 'Audio Preferences',
            ready: 'Ready',
            active: 'Active',
            masterVolume: 'Master Volume',
            testSound: 'Test Sound',
            categories: {
                ui: 'Navigation & Modals',
                deva: 'Deva Interactions',
                terminal: 'Terminal Commands',
                terminalTyping: 'Terminal Keystrokes',
                games: 'Mini Game SFX',
            },
        },
        deva: {
            role: 'HaloDaffa Companion',
            openLabel: 'Open Deva assistant',
            closeLabel: 'Close Deva panel',
            minimizeLabel: 'Minimize Deva',
            restoreLabel: 'Restore Deva',
            contextualButton: 'About this page',
            tourButton: 'Start Tour',
            nextGuide: 'Next Guidance',
            disableDeva: 'Disable Deva',
            enableDeva: 'Enable Deva',
            inputPlaceholder: 'Ask Deva where to go...',
            send: 'Send',
            states: {
                idle: 'idle',
                greeting: 'greeting',
                thinking: 'thinking',
                speaking: 'speaking',
                guiding: 'guiding',
                navigation: 'navigating',
                success: 'success',
                error: 'error',
                hidden: 'hidden',
            },
            bootTitle: 'System ready. Welcome to HaloDaffa!',
            bootSubtitle: 'I am Deva. Would you like to explore the portfolio, open Terminal Mode, or try Mini Games?',
            bootExplore: 'Explore Portfolio',
            bootTerminal: 'Open Terminal',
            bootGames: 'Try Mini Games',
            bootSkip: 'Skip',
        },
        errors: {
            403: {
                title: 'Access Forbidden (403)',
                desc: 'You do not have permission to access this resource.',
                backHome: 'Back to Home',
            },
            404: {
                title: 'Page Not Found (404)',
                desc: 'The page or project you requested could not be found.',
                backHome: 'Back to Home',
            },
            500: {
                title: 'Server Error (500)',
                desc: 'An internal server error occurred. Please try again shortly.',
                backHome: 'Back to Home',
            },
            503: {
                title: 'Service Unavailable (503)',
                desc: 'HaloDaffa is undergoing brief maintenance.',
                backHome: 'Reload',
            },
        },
        workspace: {
            explorer: 'EXPLORER',
            toggleExplorer: 'Toggle Explorer sidebar',
            workspaceMode: 'Workspace Mode',
            cleanMode: 'Clean Mode',
            modeLabel: 'Display Mode',
            integratedTerminal: 'Integrated Terminal',
            openTerminal: 'Open Bottom Terminal',
            closeTerminal: 'Close Bottom Terminal',
            closeTab: 'Close tab',
            settingsTitle: 'Workspace Settings',
            portfolioStatus: 'Portfolio Ready',
            terminalOpen: 'Terminal: Open',
            terminalClosed: 'Terminal: Idle',
            resizeHint: 'Drag to resize terminal height',
            breadcrumbsRoot: 'HALODAFFA',
        },
    },
};

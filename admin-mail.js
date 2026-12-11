/**
 * Admin Mail System JavaScript
 * نظام إدارة بريد الإدارة لمعهد الفنون الجميلة الصباحي للبنات ومعهد الفنون الجميلة الصباحي للبنين
 */

(function () {
    'use strict';

    // DB Configuration
    const DB_NAME = 'AdminMailDB';
    const DB_VERSION = 1;
    const STORE_NAME = 'mails';
    let db = null;

    // State
    let currentInstituteFilter = 'girls'; // 'girls' | 'boys' | 'both'
    let currentCategoryFilter = 'all';
    let currentFileFilter = 'all';
    let searchQuery = '';
    let selectedFileAttachment = null;

    // Sample default official placeholder SVGs converted to Data URLs for seed data
    function createDocSvgDataUrl(title, color, type) {
        const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="850" viewBox="0 0 600 850">
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#f8fafc;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="600" height="850" fill="url(#grad)" stroke="#cbd5e1" stroke-width="4"/>
            <!-- Frame border -->
            <rect x="25" y="25" width="550" height="800" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="8 4"/>
            
            <!-- Header -->
            <text x="300" y="80" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#002352" text-anchor="middle">جمهورية العراق - وزارة التربية</text>
            <text x="300" y="115" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#475569" text-anchor="middle">المديرية العامة لإعداد المعلمين والتدريب والتطوير التربوي</text>
            <text x="300" y="145" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="${color}" text-anchor="middle">${type}</text>
            
            <line x1="50" y1="170" x2="550" y2="170" stroke="${color}" stroke-width="2"/>
            
            <!-- Body content simulation -->
            <text x="520" y="240" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#001229" text-anchor="end">${title}</text>
            
            <rect x="50" y="280" width="500" height="15" rx="4" fill="#e2e8f0"/>
            <rect x="120" y="315" width="430" height="15" rx="4" fill="#e2e8f0"/>
            <rect x="70" y="350" width="480" height="15" rx="4" fill="#e2e8f0"/>
            <rect x="150" y="385" width="400" height="15" rx="4" fill="#e2e8f0"/>
            
            <rect x="50" y="440" width="500" height="15" rx="4" fill="#cbd5e1"/>
            <rect x="90" y="475" width="460" height="15" rx="4" fill="#cbd5e1"/>
            <rect x="50" y="510" width="500" height="15" rx="4" fill="#cbd5e1"/>
            
            <!-- Stamp / Seal -->
            <circle cx="150" cy="680" r="55" fill="none" stroke="${color}" stroke-width="3"/>
            <circle cx="150" cy="680" r="45" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 2"/>
            <text x="150" y="675" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="${color}" text-anchor="middle">معتمد رسمياً</text>
            <text x="150" y="695" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="${color}" text-anchor="middle">الكونترول المركزي</text>
            
            <!-- Signature area -->
            <text x="450" y="660" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#001229" text-anchor="middle">إدارة المعهد</text>
            <path d="M 400 700 Q 450 670 500 710 T 460 740" fill="none" stroke="#002352" stroke-width="2.5"/>
            <text x="450" y="760" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#64748b" text-anchor="middle">التوقيع والختم الأصولي</text>
        </svg>`;
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    // Seed Data
    const defaultSeedMails = [
        // معهد الفنون الجميلة الصباحي للبنات
        {
            institute: 'girls',
            bookNumber: '104 / و',
            bookDate: '2026-09-12',
            subject: 'أمر إداري بتسمية اللجان الامتحانية والكونترول المركزي لقسم الفنون التشكيلية',
            category: 'orders',
            sender: 'المديرية العامة لإعداد المعلمين',
            notes: 'بناءً على الصلاحيات المخولة، تقرر تشكيل لجان الرصد والتدقيق للامتحانات النهائية للعام الدراسي 2026.',
            attachment: {
                name: 'امر_اداري_لجان_البنات_104.pdf',
                type: 'application/pdf',
                size: '420 KB',
                dataUrl: createDocSvgDataUrl('أمر إداري: لجان الامتحانات والكونترول', '#002352', 'معهد الفنون الجميلة للبنات')
            },
            createdAt: Date.now() - 500000
        },
        {
            institute: 'girls',
            bookNumber: '258 / ص',
            bookDate: '2026-09-08',
            subject: 'كتاب صادر: رفع جداول السعي السنوي والمصادقات الأصولية لقسم الخط والزخرفة',
            category: 'outgoing',
            sender: 'إدارة معهد الفنون الجميلة للبنات',
            notes: 'تم إرسال النسخ المعتمدة والموقعة من رئيس القسم إلى قسم الامتحانات بالمديرية العامة.',
            attachment: {
                name: 'جداول_السعي_السنوي_258.png',
                type: 'image/png',
                size: '650 KB',
                dataUrl: createDocSvgDataUrl('جداول السعي السنوي والمصادقات', '#002352', 'معهد الفنون الجميلة للبنات')
            },
            createdAt: Date.now() - 400000
        },
        {
            institute: 'girls',
            bookNumber: '89 / ش',
            bookDate: '2026-09-02',
            subject: 'كتاب شكر وتقدير للكادر التدريسي المتميز في إنجاح المعرض الفني السنوي',
            category: 'appreciation',
            sender: 'المدير العام للتربية',
            notes: 'تقديراً للجهود الاستثنائية المبذولة من قبل أساتذة وطالبات المعهد في فعاليات المعرض التشكيلي.',
            attachment: {
                name: 'شكر_وتقدير_المعرض_89.jpg',
                type: 'image/jpeg',
                size: '310 KB',
                dataUrl: createDocSvgDataUrl('كتاب شكر وتقدير وزاري', '#d4af37', 'معهد الفنون الجميلة للبنات')
            },
            createdAt: Date.now() - 300000
        },

        // معهد الفنون الجميلة الصباحي للبنين
        {
            institute: 'boys',
            bookNumber: '112 / و',
            bookDate: '2026-09-14',
            subject: 'إعمام وزاري حول ضوابط وتوقيتات الامتحانات وضوابط المراقبات الأصولية',
            category: 'ministerial',
            sender: 'وزارة التربية - جهاز الإشراف التربوي',
            notes: 'توجيهات صارمة بخصوص منع إدخال الأجهزة الإلكترونية والهواتف إلى القاعات وتطبيق التعليمات الامتحانية بدقة.',
            attachment: {
                name: 'اعمام_ضوابط_الامتحانات_112.pdf',
                type: 'application/pdf',
                size: '512 KB',
                dataUrl: createDocSvgDataUrl('إعمام وزاري: ضوابط الامتحانات العامة', '#002352', 'معهد الفنون الجميلة للبنين')
            },
            createdAt: Date.now() - 250000
        },
        {
            institute: 'boys',
            bookNumber: '310 / ص',
            bookDate: '2026-09-10',
            subject: 'أمر إداري: المباشرة والانفكاك للكوادر التدريسية للعام الدراسي الجديد',
            category: 'leaves',
            sender: 'إدارة معهد الفنون الجميلة للبنين',
            notes: 'تثبيت مباشرات المدرسين وتوزيع الحصص الدراسية لمرحلتي الفنون التشكيلية والخط العربي.',
            attachment: {
                name: 'اوامر_المباشرة_310.jpg',
                type: 'image/jpeg',
                size: '380 KB',
                dataUrl: createDocSvgDataUrl('أمر إداري: المباشرة والانفكاك', '#002352', 'معهد الفنون الجميلة للبنين')
            },
            createdAt: Date.now() - 150000
        },
        {
            institute: 'boys',
            bookNumber: '147 / ق',
            bookDate: '2026-09-05',
            subject: 'محضر اجتماع لجنة الماستر شيت والتدقيق الأصولي لدفاتر الامتحانات',
            category: 'exams',
            sender: 'لجنة الكونترول والتدقيق المركزي',
            notes: 'محضر تدقيق الدرجات ومطابقة السجلات الورقية مع المنظومة الإلكترونية لقسمي الرسم والخط.',
            attachment: {
                name: 'محضر_لجنة_الماستر_شيت_147.pdf',
                type: 'application/pdf',
                size: '720 KB',
                dataUrl: createDocSvgDataUrl('محضر تدقيق الماستر شيت النهائي', '#002352', 'معهد الفنون الجميلة للبنين')
            },
            createdAt: Date.now() - 80000
        }
    ];

    // ==================== INDEXEDDB ENGINE ==================== //
    function openDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (e) => {
                const dbInstance = e.target.result;
                if (!dbInstance.objectStoreNames.contains(STORE_NAME)) {
                    const store = dbInstance.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                    store.createIndex('institute', 'institute', { unique: false });
                    store.createIndex('category', 'category', { unique: false });
                    store.createIndex('bookDate', 'bookDate', { unique: false });
                }
            };

            request.onsuccess = (e) => {
                db = e.target.result;
                resolve(db);
            };

            request.onerror = (e) => {
                console.error('IndexedDB Error:', e);
                reject(e);
            };
        });
    }

    function getAllMails() {
        return new Promise((resolve, reject) => {
            if (!db) return reject('Database not opened');
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result || []);
            request.onerror = (e) => reject(e);
        });
    }

    function addMailRecord(mailItem) {
        return new Promise((resolve, reject) => {
            if (!db) return reject('Database not opened');
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.add(mailItem);

            request.onsuccess = () => resolve(request.result);
            request.onerror = (e) => reject(e);
        });
    }

    function deleteMailRecord(id) {
        return new Promise((resolve, reject) => {
            if (!db) return reject('Database not opened');
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(Number(id));

            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(e);
        });
    }

    async function seedDefaultDataIfEmpty() {
        const mails = await getAllMails();
        if (mails.length === 0) {
            for (const item of defaultSeedMails) {
                await addMailRecord(item);
            }
        }
    }

    // ==================== RENDER LOGIC ==================== //
    const categoryLabels = {
        orders: { text: 'أمر إداري', cls: 'cat-orders' },
        ministerial: { text: 'كتاب وزاري وارد', cls: 'cat-ministerial' },
        outgoing: { text: 'كتاب صادر للمديرية', cls: 'cat-outgoing' },
        exams: { text: 'لجان امتحانية وكونترول', cls: 'cat-exams' },
        appreciation: { text: 'شكر وتقدير', cls: 'cat-appreciation' },
        leaves: { text: 'مباشرة وانفكاك', cls: 'cat-leaves' },
        general: { text: 'إعمام وتوجيهات عامة', cls: 'cat-general' }
    };

    function filterMails(allMails) {
        return allMails.filter(m => {
            // Institute check
            if (currentInstituteFilter !== 'both' && m.institute !== currentInstituteFilter && m.institute !== 'both') {
                return false;
            }

            // Category check
            if (currentCategoryFilter !== 'all' && m.category !== currentCategoryFilter) {
                return false;
            }

            // File Type check
            if (currentFileFilter === 'image') {
                if (!m.attachment || !m.attachment.type.startsWith('image/')) return false;
            } else if (currentFileFilter === 'pdf') {
                if (!m.attachment || m.attachment.type !== 'application/pdf') return false;
            }

            // Search query check
            if (searchQuery.trim()) {
                const q = searchQuery.trim().toLowerCase();
                const num = (m.bookNumber || '').toLowerCase();
                const subj = (m.subject || '').toLowerCase();
                const sender = (m.sender || '').toLowerCase();
                const date = (m.bookDate || '').toLowerCase();
                const notes = (m.notes || '').toLowerCase();
                if (!num.includes(q) && !subj.includes(q) && !sender.includes(q) && !date.includes(q) && !notes.includes(q)) {
                    return false;
                }
            }

            return true;
        });
    }

    function createMailCardHtml(item) {
        const isGirls = item.institute === 'girls';
        const cardThemeCls = isGirls ? 'girls-card' : 'boys-card';
        const cat = categoryLabels[item.category] || { text: 'بريد رسمي', cls: 'cat-general' };
        
        let attHtml = '';
        if (item.attachment) {
            const isPdf = item.attachment.type === 'application/pdf';
            const attBadge = isPdf 
                ? '<div class="att-icon-badge att-pdf">PDF</div>'
                : `<img src="${item.attachment.dataUrl}" class="att-img-thumb" alt="مرفق صورة">`;
            
            attHtml = `
                <div class="attachment-preview-box" data-id="${item.id}" title="اضغط لمعاينة وتنزيل المرفق">
                    <div class="att-left">
                        ${attBadge}
                        <div class="att-info">
                            <span class="att-name">${escapeHtml(item.attachment.name || 'مرفق الكتاب')}</span>
                            <span class="att-type">${isPdf ? 'مستند PDF رسمي' : 'صورة وثيقة'} &bull; ${item.attachment.size || ''}</span>
                        </div>
                    </div>
                    <button type="button" class="btn-card-icon att-btn-view" title="معاينة المرفق">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                </div>
            `;
        } else {
            attHtml = `
                <div class="attachment-preview-box" style="opacity: 0.6; cursor: default;">
                    <div class="att-left">
                        <div class="att-icon-badge" style="background:#e2e8f0; color:#64748b;">لا يوجد</div>
                        <div class="att-info">
                            <span class="att-name">لا يوجد مرفق مصور</span>
                            <span class="att-type">نص الكتاب الإداري فقط</span>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <div class="mail-card ${cardThemeCls}" data-id="${item.id}">
                <div class="mail-card-top-bar"></div>
                <div class="mail-card-header">
                    <div class="book-number-pill">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        <span>كتاب رقم: <strong>${escapeHtml(item.bookNumber || 'بدون رقم')}</strong></span>
                    </div>
                    <div class="book-date-text">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${escapeHtml(item.bookDate || '-')}</span>
                    </div>
                </div>
                
                <div class="mail-card-body">
                    <span class="category-tag ${cat.cls}">${cat.text}</span>
                    <h3 class="mail-subject">${escapeHtml(item.subject)}</h3>
                    
                    <div class="mail-sender">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        <span>جهة الإصدار: <strong>${escapeHtml(item.sender || 'إدارة المعهد')}</strong></span>
                    </div>
                    
                    ${item.notes ? `<div class="mail-notes">${escapeHtml(item.notes)}</div>` : ''}
                    
                    ${attHtml}
                </div>
                
                <div class="mail-card-footer">
                    <span style="font-size: 0.8rem; color: #94a3b8; font-weight: bold;">
                        ${isGirls ? 'معهد البنات' : 'معهد البنين'}
                    </span>
                    <div class="footer-action-btns">
                        ${item.attachment ? `
                            <button type="button" class="btn-card-icon btn-view-file" data-id="${item.id}" title="عرض وتكبير المرفق">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M15 3h6v6"></path>
                                    <path d="M10 14L21 3"></path>
                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                </svg>
                            </button>
                            <button type="button" class="btn-card-icon btn-download-file" data-id="${item.id}" title="تنزيل المرفق">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                            </button>
                        ` : ''}
                        <button type="button" class="btn-card-icon btn-card-delete" data-id="${item.id}" title="حذف الكتاب">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    async function refreshMailUI() {
        const allMails = await getAllMails();

        // Counts
        const girlsCount = allMails.filter(m => m.institute === 'girls').length;
        const boysCount = allMails.filter(m => m.institute === 'boys').length;
        const totalCount = allMails.length;

        const countGirlsBadge = document.getElementById('count-girls-badge');
        const countBoysBadge = document.getElementById('count-boys-badge');
        const countBothBadge = document.getElementById('count-both-badge');
        const statTotalBooks = document.getElementById('stat-total-books');
        const statGirlsBooks = document.getElementById('stat-girls-books');
        const statBoysBooks = document.getElementById('stat-boys-books');

        const director = getCurrentDirector();
        const isBoysOnlyDirector = Boolean(director && director.role !== 'admin' && director.institute === 'boys');
        const isGirlsOnlyDirector = Boolean(director && director.role !== 'admin' && director.institute === 'girls');

        if (countGirlsBadge) countGirlsBadge.textContent = girlsCount;
        if (countBoysBadge) countBoysBadge.textContent = boysCount;
        if (countBothBadge) countBothBadge.textContent = totalCount;
        if (statTotalBooks) statTotalBooks.textContent = isBoysOnlyDirector ? boysCount : (isGirlsOnlyDirector ? girlsCount : totalCount);
        if (statGirlsBooks) statGirlsBooks.textContent = girlsCount;
        if (statBoysBooks) statBoysBooks.textContent = boysCount;

        // Girls Section
        const girlsSection = document.getElementById('girls-institute-section');
        const girlsGrid = document.getElementById('girls-mail-grid');
        const girlsCountHeader = document.getElementById('girls-count-header');

        // Boys Section
        const boysSection = document.getElementById('boys-institute-section');
        const boysGrid = document.getElementById('boys-mail-grid');
        const boysCountHeader = document.getElementById('boys-count-header');

        // Filter for Girls
        const girlsFiltered = filterMails(allMails.filter(m => m.institute === 'girls'));
        // Filter for Boys
        const boysFiltered = filterMails(allMails.filter(m => m.institute === 'boys'));

        if (girlsCountHeader) girlsCountHeader.textContent = `${girlsFiltered.length} كتاب إداري`;
        if (boysCountHeader) boysCountHeader.textContent = `${boysFiltered.length} كتاب إداري`;

        // Render Girls
        if (girlsGrid) {
            if (!canAccessInstitute('girls')) {
                girlsGrid.innerHTML = `
                    <div class="mail-locked-box">
                        <div class="locked-icon-shield">
                            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                        </div>
                        <h3>بريد معهد البنات مقفل ومحمي</h3>
                        <p>يتطلب الاطلاع على كتب وسجلات وأرشفة معهد الفنون الجميلة للبنات تسجيل الدخول بواسطة اسم المستخدم وكلمة المرور الخاصة بمدير المعهد.</p>
                        <button type="button" class="btn-unlock-institute" id="btn-unlock-girls">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                                <polyline points="10 17 15 12 10 7"></polyline>
                                <line x1="15" y1="12" x2="3" y2="12"></line>
                            </svg>
                            <span>تسجيل دخول مدير معهد البنات</span>
                        </button>
                    </div>
                `;
                const btnUnlock = document.getElementById('btn-unlock-girls');
                if (btnUnlock) btnUnlock.addEventListener('click', () => openDirectorLoginModal('girls'));
            } else if (girlsFiltered.length > 0) {
                girlsGrid.innerHTML = girlsFiltered.map(createMailCardHtml).join('');
            } else {
                girlsGrid.innerHTML = `
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                        <h3>لا يوجد بريد مطابق في معهد البنات</h3>
                        <p>يمكنك إضافة كتب جديدة من خلال زر "+ إضافة وحفظ بريد جديد"</p>
                    </div>
                `;
            }
        }

        // Render Boys
        if (boysGrid) {
            if (!canAccessInstitute('boys')) {
                boysGrid.innerHTML = `
                    <div class="mail-locked-box">
                        <div class="locked-icon-shield">
                            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                        </div>
                        <h3>بريد معهد البنين مقفل ومحمي</h3>
                        <p>يتطلب الاطلاع على كتب وسجلات وأرشفة معهد الفنون الجميلة للبنين تسجيل الدخول بواسطة اسم المستخدم وكلمة المرور الخاصة بمدير المعهد.</p>
                        <button type="button" class="btn-unlock-institute" id="btn-unlock-boys">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                                <polyline points="10 17 15 12 10 7"></polyline>
                                <line x1="15" y1="12" x2="3" y2="12"></line>
                            </svg>
                            <span>تسجيل دخول مدير معهد البنين</span>
                        </button>
                    </div>
                `;
                const btnUnlock = document.getElementById('btn-unlock-boys');
                if (btnUnlock) btnUnlock.addEventListener('click', () => openDirectorLoginModal('boys'));
            } else if (boysFiltered.length > 0) {
                boysGrid.innerHTML = boysFiltered.map(createMailCardHtml).join('');
            } else {
                boysGrid.innerHTML = `
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                        <h3>لا يوجد بريد مطابق في معهد البنين</h3>
                        <p>يمكنك إضافة كتب جديدة من خلال زر "+ إضافة وحفظ بريد جديد"</p>
                    </div>
                `;
            }
        }

        // Toggle visibility of sections based on active institute tab
        if (currentInstituteFilter === 'girls') {
            if (girlsSection) girlsSection.classList.add('active-view');
            if (boysSection) boysSection.classList.remove('active-view');
        } else if (currentInstituteFilter === 'boys') {
            if (girlsSection) girlsSection.classList.remove('active-view');
            if (boysSection) boysSection.classList.add('active-view');
        }

        attachCardEventHandlers(allMails);
    }

    function attachCardEventHandlers(allMails) {
        // Preview buttons & boxes
        const previewBoxes = document.querySelectorAll('.attachment-preview-box, .btn-view-file');
        previewBoxes.forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = el.getAttribute('data-id');
                const mail = allMails.find(m => m.id == id);
                if (mail && mail.attachment) {
                    showPreviewModal(mail);
                }
            });
        });

        // Download buttons
        const downloadBtns = document.querySelectorAll('.btn-download-file');
        downloadBtns.forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = el.getAttribute('data-id');
                const mail = allMails.find(m => m.id == id);
                if (mail && mail.attachment) {
                    downloadAttachment(mail.attachment, mail.bookNumber);
                }
            });
        });

        // Delete buttons
        const deleteBtns = document.querySelectorAll('.btn-card-delete');
        deleteBtns.forEach(el => {
            el.addEventListener('click', async (e) => {
                e.stopPropagation();
                const id = el.getAttribute('data-id');
                if (confirm('هل أنت متأكد من حذف هذا الكتاب الإداري ومرفقه من الأرشيف؟')) {
                    await deleteMailRecord(id);
                    refreshMailUI();
                }
            });
        });
    }

    // ==================== ATTACHMENT PREVIEW & DOWNLOAD ==================== //
    const previewModal = document.getElementById('preview-modal');
    const previewContainer = document.getElementById('preview-container');
    const previewMetaTitle = document.getElementById('preview-meta-title');
    const previewMetaDetails = document.getElementById('preview-meta-details');
    const previewDownloadBtn = document.getElementById('preview-download-btn');

    function showPreviewModal(mail) {
        if (!previewModal || !mail || !mail.attachment) return;

        const att = mail.attachment;
        const isPdf = att.type === 'application/pdf';

        if (isPdf) {
            previewContainer.innerHTML = `
                <iframe src="${att.dataUrl}" class="preview-pdf-embed"></iframe>
            `;
        } else {
            previewContainer.innerHTML = `
                <img src="${att.dataUrl}" class="preview-img" alt="${escapeHtml(mail.subject)}">
            `;
        }

        if (previewMetaTitle) previewMetaTitle.textContent = `${mail.subject} (كتاب رقم: ${mail.bookNumber || '-'})`;
        if (previewMetaDetails) previewMetaDetails.textContent = `تاريخ الكتاب: ${mail.bookDate || '-'} | الملف: ${att.name || 'مرفق'} (${att.size || ''})`;

        if (previewDownloadBtn) {
            previewDownloadBtn.onclick = (e) => {
                e.preventDefault();
                downloadAttachment(att, mail.bookNumber);
            };
        }

        previewModal.classList.add('active');
    }

    function downloadAttachment(att, bookNumber) {
        const link = document.createElement('a');
        link.href = att.dataUrl;
        const ext = att.type === 'application/pdf' ? '.pdf' : (att.type.includes('png') ? '.png' : '.jpg');
        const cleanNumber = (bookNumber || 'كتاب').replace(/[\/\\:]/g, '-');
        link.download = att.name || `بريد_ادارة_${cleanNumber}${ext}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // ==================== ADD MAIL MODAL LOGIC ==================== //
    const addMailModal = document.getElementById('add-mail-modal');
    const addMailForm = document.getElementById('add-mail-form');
    const openAddMailBtn = document.getElementById('open-add-mail-btn');
    const closeAddModalBtns = document.querySelectorAll('.close-add-modal');
    const dropzone = document.getElementById('upload-dropzone');
    const fileInput = document.getElementById('mail-attachment-input');
    const fileSelectedCard = document.getElementById('file-selected-card');
    const selectedFileName = document.getElementById('selected-file-name');
    const selectedFileSize = document.getElementById('selected-file-size');
    const fileThumbPreview = document.getElementById('file-thumb-preview');
    const removeSelectedFileBtn = document.getElementById('remove-selected-file');
    const bookDateField = document.getElementById('mail-book-date');
    const setTodayDateBtn = document.getElementById('btn-set-today-date');

    // Quick Templates Preset Button
    const quickTemplateBtns = document.querySelectorAll('.btn-select-template');

    function openAddModal(prefilledCategory, prefilledInstitute) {
        if (addMailForm) addMailForm.reset();
        selectedFileAttachment = null;
        if (fileSelectedCard) fileSelectedCard.classList.remove('has-file');

        // Default Date to today
        if (bookDateField) {
            bookDateField.value = new Date().toISOString().split('T')[0];
        }

        // Institute default to current view
        const instSelect = document.getElementById('mail-institute-select');
        if (instSelect) {
            const director = getCurrentDirector();
            if (director && director.role !== 'admin' && director.institute === 'boys') {
                instSelect.innerHTML = '<option value="boys">معهد الفنون الجميلة الصباحي للبنين</option>';
                instSelect.value = 'boys';
                instSelect.disabled = true;
            } else if (director && director.role !== 'admin' && director.institute === 'girls') {
                instSelect.innerHTML = '<option value="girls">معهد الفنون الجميلة الصباحي للبنات</option>';
                instSelect.value = 'girls';
                instSelect.disabled = true;
            } else {
                instSelect.disabled = false;
                if (prefilledInstitute) {
                    instSelect.value = prefilledInstitute;
                } else if (currentInstituteFilter === 'boys') {
                    instSelect.value = 'boys';
                } else {
                    instSelect.value = 'girls';
                }
            }
        }

        // Category default
        const catSelect = document.getElementById('mail-category-select');
        if (catSelect && prefilledCategory) {
            catSelect.value = prefilledCategory;
            applyCategoryTemplateDefaults(prefilledCategory);
        }

        if (addMailModal) addMailModal.classList.add('active');
    }

    function applyCategoryTemplateDefaults(cat) {
        const subjectInput = document.getElementById('mail-subject');
        const senderInput = document.getElementById('mail-sender');
        const notesInput = document.getElementById('mail-notes');

        switch (cat) {
            case 'orders':
                if (subjectInput) subjectInput.value = 'أمر إداري بتشكيل لجنة ';
                if (senderInput) senderInput.value = 'إدارة معهد الفنون الجميلة';
                if (notesInput) notesInput.value = 'بناءً على الصلاحيات المخولة ومقتضيات المصلحة العامة، تقرر ما يأتي:';
                break;
            case 'ministerial':
                if (subjectInput) subjectInput.value = 'إعمام وزاري بخصوص ';
                if (senderInput) senderInput.value = 'وزارة التربية - المديرية العامة لإعداد المعلمين';
                if (notesInput) notesInput.value = 'إلى إدارات معاهد الفنون الجميلة.. للتفضل بالاطلاع والعمل بموجبه أصولياً.';
                break;
            case 'outgoing':
                if (subjectInput) subjectInput.value = 'كتاب صادر إلى المديرية العامة: ';
                if (senderInput) senderInput.value = 'معهد الفنون الجميلة الصباحي';
                if (notesInput) notesInput.value = 'نرفق طياً الجداول وقوائم البيانات المطلوبة للمصادقة الأصولية.';
                break;
            case 'exams':
                if (subjectInput) subjectInput.value = 'محضر وضوابط لجان الكونترول للامتحانات ';
                if (senderInput) senderInput.value = 'اللجنة الامتحانية المركزية';
                if (notesInput) notesInput.value = 'جدول المراقبات والرصد النهائي لدرجات الطلبة في الأقسام التخصصية.';
                break;
            case 'appreciation':
                if (subjectInput) subjectInput.value = 'كتاب شكر وتقدير للكادر التدريسي واللجان الفنية';
                if (senderInput) senderInput.value = 'المديرية العامة للتربية';
                if (notesInput) notesInput.value = 'تثميناً للجهود المتميزة في إنجاز المهام التربوية والفنية.';
                break;
            case 'leaves':
                if (subjectInput) subjectInput.value = 'أمر إداري: انفكاك ومباشرة ';
                if (senderInput) senderInput.value = 'شعبة الموارد البشرية والإدارة';
                if (notesInput) notesInput.value = 'إشارة للأوامر الوزارية الخاصة بالتنسيب والمباشرة للعام الدراسي الحالي.';
                break;
        }
    }

    // Set Today's Date
    if (setTodayDateBtn && bookDateField) {
        setTodayDateBtn.addEventListener('click', () => {
            bookDateField.value = new Date().toISOString().split('T')[0];
        });
    }

    // File Input & Drag/Drop
    if (dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());

        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
        });

        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileSelect(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener('change', () => {
            if (fileInput.files && fileInput.files[0]) {
                handleFileSelect(fileInput.files[0]);
            }
        });
    }

    function handleFileSelect(file) {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
        if (!allowedTypes.includes(file.type)) {
            alert('يرجى اختيار ملف مدعوم فقط (صورة JPG أو PNG أو مستند PDF)');
            return;
        }

        // 15MB limit check
        if (file.size > 15 * 1024 * 1024) {
            alert('حجم الملف كبير جداً، يرجى اختيار ملف أقل من 15 ميغابايت');
            return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
            selectedFileAttachment = {
                name: file.name,
                type: file.type,
                size: (file.size / 1024 > 1024) 
                    ? (file.size / (1024 * 1024)).toFixed(1) + ' MB' 
                    : Math.round(file.size / 1024) + ' KB',
                dataUrl: e.target.result
            };

            // Update UI preview in modal
            if (selectedFileName) selectedFileName.textContent = file.name;
            if (selectedFileSize) selectedFileSize.textContent = selectedFileAttachment.size;
            if (fileThumbPreview) {
                if (file.type === 'application/pdf') {
                    fileThumbPreview.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="%23fee2e2" stroke="%23dc2626" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>';
                } else {
                    fileThumbPreview.src = e.target.result;
                }
            }
            if (fileSelectedCard) fileSelectedCard.classList.add('has-file');
        };

        reader.readAsDataURL(file);
    }

    if (removeSelectedFileBtn) {
        removeSelectedFileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedFileAttachment = null;
            if (fileInput) fileInput.value = '';
            if (fileSelectedCard) fileSelectedCard.classList.remove('has-file');
        });
    }

    // Form Submit
    if (addMailForm) {
        addMailForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const institute = document.getElementById('mail-institute-select').value;
            const bookNumber = document.getElementById('mail-book-number').value.trim();
            const bookDate = document.getElementById('mail-book-date').value;
            const category = document.getElementById('mail-category-select').value;
            const subject = document.getElementById('mail-subject').value.trim();
            const sender = document.getElementById('mail-sender').value.trim();
            const notes = document.getElementById('mail-notes').value.trim();

            if (!bookNumber || !bookDate || !subject) {
                alert('يرجى ملء كافة الحقول الإلزامية (رقم الكتاب، تاريخ الكتاب، وموضوع الكتاب)');
                return;
            }

            // Fallback placeholder attachment if user didn't upload a file
            let finalAttachment = selectedFileAttachment;
            if (!finalAttachment) {
                const isGirls = institute === 'girls';
                finalAttachment = {
                    name: `كتاب_${bookNumber.replace(/[\/\\:]/g, '_')}.png`,
                    type: 'image/png',
                    size: '250 KB',
                    dataUrl: createDocSvgDataUrl(subject, '#002352', isGirls ? 'معهد الفنون الجميلة للبنات' : 'معهد الفنون الجميلة للبنين')
                };
            }

            const newMail = {
                institute,
                bookNumber,
                bookDate,
                category,
                subject,
                sender: sender || (institute === 'girls' ? 'معهد الفنون الجميلة الصباحي للبنات' : 'معهد الفنون الجميلة الصباحي للبنين'),
                notes,
                attachment: finalAttachment,
                createdAt: Date.now()
            };

            await addMailRecord(newMail);

            if (window.ActivityTracker) {
                ActivityTracker.logActivity(
                    'إرسال وتوثيق كتاب رسمي',
                    `قام بإضافة وتوثيق كتاب رسمي برقم (${bookNumber}) وتاريخ (${bookDate}) بعنوان (${subject}) تابع لـ (${institute === 'girls' ? 'معهد البنات' : 'معهد البنين'}).`,
                    'mail'
                );
            }

            // Close modal
            if (addMailModal) addMailModal.classList.remove('active');
            addMailForm.reset();
            selectedFileAttachment = null;
            if (fileSelectedCard) fileSelectedCard.classList.remove('has-file');

            // Switch to the institute of the newly added book to see it immediately
            currentInstituteFilter = institute;
            updateTabActiveState();
            refreshMailUI();
        });
    }

    // Close Modals
    closeAddModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (addMailModal) addMailModal.classList.remove('active');
            if (previewModal) previewModal.classList.remove('active');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === addMailModal) addMailModal.classList.remove('active');
        if (e.target === previewModal) previewModal.classList.remove('active');
    });

    if (openAddMailBtn) {
        openAddMailBtn.addEventListener('click', () => {
            if (!canAccessInstitute(currentInstituteFilter)) {
                openDirectorLoginModal(currentInstituteFilter, 'يرجى تسجيل دخول المدير أولاً لإضافة وتوثيق كتاب رسمي جديد.');
                return;
            }
            openAddModal();
        });
    }

    // ==================== TABS & DIRECTOR AUTH HANDLERS ==================== //
    const switchTabs = document.querySelectorAll('.switch-btn');
    function updateTabActiveState() {
        switchTabs.forEach(tab => {
            if (tab.getAttribute('data-inst') === currentInstituteFilter) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    switchTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetInst = tab.getAttribute('data-inst');
            const user = getCurrentDirector();
            if (user && user.role !== 'admin' && user.institute === 'boys' && targetInst === 'girls') {
                alert('عذراً، حساب مدير معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ما يخص معهد الفنون للبنات.');
                return;
            }
            if (canAccessInstitute(targetInst)) {
                currentInstituteFilter = targetInst;
                updateTabActiveState();
                updateDirectorBarUI();
                refreshMailUI();
            } else {
                let msg = '';
                if (user) {
                    const currentInstName = user.institute === 'girls' ? 'معهد البنات' : 'معهد البنين';
                    const targetName = targetInst === 'girls' ? 'معهد البنات' : 'معهد البنين';
                    msg = `أنت مسجل حالياً بحساب مدير (${currentInstName}). للوصول إلى بريد (${targetName})، يرجى إدخال اسم مستخدم وكلمة مرور مدير هذا المعهد أو المدير العام.`;
                } else {
                    const targetName = targetInst === 'girls' ? 'معهد البنات' : 'معهد البنين';
                    msg = `يرجى إدخال اسم المستخدم وكلمة المرور الخاصة بمدير (${targetName}) أو المدير العام للمتابعة.`;
                }
                openDirectorLoginModal(targetInst, msg);
            }
        });
    });

    // Director Login Modal Logic
    let pendingTargetInstitute = 'girls';

    function openDirectorLoginModal(targetInst = 'girls', customMessage = '') {
        pendingTargetInstitute = targetInst;
        const modal = document.getElementById('director-login-modal');
        const targetBanner = document.getElementById('director-target-banner');
        const targetName = document.getElementById('director-target-name');
        const errorDiv = document.getElementById('director-login-error');
        const usernameInput = document.getElementById('director-username');
        const passwordInput = document.getElementById('director-password');

        if (!modal) return;

        if (targetName) {
            targetName.textContent = targetInst === 'girls' 
                ? 'معهد الفنون الجميلة الصباحي للبنات' 
                : 'معهد الفنون الجميلة الصباحي للبنين';
        }

        if (targetBanner) {
            targetBanner.className = `target-institute-banner ${targetInst}`;
        }

        if (errorDiv) {
            if (customMessage) {
                errorDiv.textContent = customMessage;
                errorDiv.style.display = 'block';
            } else {
                errorDiv.style.display = 'none';
                errorDiv.textContent = '';
            }
        }

        if (usernameInput) usernameInput.value = '';
        if (passwordInput) passwordInput.value = '';

        modal.classList.add('active');
        setTimeout(() => {
            if (usernameInput) usernameInput.focus();
        }, 100);
    }

    function closeDirectorLoginModal() {
        const modal = document.getElementById('director-login-modal');
        if (modal) modal.classList.remove('active');
    }

    // Expose for inline buttons (e.g. from locked state card)
    window.requestDirectorLogin = function(inst) {
        openDirectorLoginModal(inst || currentInstituteFilter);
    };

    const closeDirectorModalBtn = document.getElementById('close-director-modal');
    const cancelDirectorModalBtn = document.getElementById('cancel-director-modal');
    const directorModalEl = document.getElementById('director-login-modal');

    if (closeDirectorModalBtn) closeDirectorModalBtn.addEventListener('click', closeDirectorLoginModal);
    if (cancelDirectorModalBtn) cancelDirectorModalBtn.addEventListener('click', closeDirectorLoginModal);
    if (directorModalEl) {
        window.addEventListener('click', (e) => {
            if (e.target === directorModalEl) closeDirectorLoginModal();
        });
    }

    // Password visibility toggle
    const togglePwdBtn = document.getElementById('toggle-director-password');
    if (togglePwdBtn) {
        togglePwdBtn.addEventListener('click', () => {
            const pwdInput = document.getElementById('director-password');
            const eyeOpen = togglePwdBtn.querySelector('.eye-open');
            const eyeClosed = togglePwdBtn.querySelector('.eye-closed');
            if (!pwdInput) return;
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                if (eyeOpen) eyeOpen.style.display = 'none';
                if (eyeClosed) eyeClosed.style.display = 'block';
            } else {
                pwdInput.type = 'password';
                if (eyeOpen) eyeOpen.style.display = 'block';
                if (eyeClosed) eyeClosed.style.display = 'none';
            }
        });
    }

    // Director Login Form Submit
    const directorLoginForm = document.getElementById('director-login-form');
    if (directorLoginForm) {
        directorLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById('director-username');
            const passwordInput = document.getElementById('director-password');
            const errorDiv = document.getElementById('director-login-error');

            const uVal = usernameInput.value.trim();
            const pVal = passwordInput.value.trim();

            ensureDirectorUsersExist();
            const usersDb = JSON.parse(localStorage.getItem('users_db') || '[]');

            // Authenticate against users database
            const authUser = usersDb.find(u => u.username === uVal && u.password === pVal);

            if (!authUser) {
                errorDiv.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة!';
                errorDiv.style.display = 'block';
                return;
            }

            if (authUser.role !== 'admin' && authUser.role !== 'director') {
                errorDiv.textContent = 'عذراً، هذا الحساب ليس له صلاحيات مدير المعهد (مخصص للكوادر الإدارية العليا فقط).';
                errorDiv.style.display = 'block';
                return;
            }

            // Check if institute matches pending institute
            if (authUser.role !== 'admin' && authUser.institute !== 'both' && authUser.institute !== pendingTargetInstitute) {
                const targetText = pendingTargetInstitute === 'girls' ? 'معهد البنات' : 'معهد البنين';
                const userInstText = authUser.institute === 'girls' ? 'معهد البنات' : 'معهد البنين';
                errorDiv.textContent = `عذراً، هذا الحساب مخصص لـ (${userInstText}) بينما تحاول الدخول لبريد (${targetText}). يرجى إدخال حساب مدير (${targetText}) أو المدير العام.`;
                errorDiv.style.display = 'block';
                return;
            }

            // Valid Login!
            localStorage.setItem('current_user', JSON.stringify(authUser));
            currentInstituteFilter = pendingTargetInstitute;
            closeDirectorLoginModal();
            updateTabActiveState();
            updateDirectorBarUI();
            refreshMailUI();
        });
    }

    // Switch account / Logout button
    const switchAccountBtn = document.getElementById('btn-director-switch-account');
    if (switchAccountBtn) {
        switchAccountBtn.addEventListener('click', () => {
            const currentUser = getCurrentDirector();
            if (currentUser) {
                if (confirm(`هل تريد تسجيل الخروج من حساب (${currentUser.name || currentUser.username}) والتبديل؟`)) {
                    localStorage.removeItem('current_user');
                    updateDirectorBarUI();
                    refreshMailUI();
                    openDirectorLoginModal(currentInstituteFilter, 'تم تسجيل الخروج بنجاح. يرجى تسجيل الدخول بحساب المدير للمتابعة.');
                }
            } else {
                openDirectorLoginModal(currentInstituteFilter);
            }
        });
    }

    // Quick Templates Menu / Pills
    const templateQuickModalBtn = document.getElementById('open-templates-menu-btn');
    const templateModal = document.getElementById('templates-picker-modal');
    if (templateQuickModalBtn && templateModal) {
        templateQuickModalBtn.addEventListener('click', () => {
            templateModal.classList.add('active');
        });
    }

    const templateCards = document.querySelectorAll('.template-pick-card');
    templateCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-cat');
            if (templateModal) templateModal.classList.remove('active');
            openAddModal(cat);
        });
    });

    // Quick Category Pills
    const catPills = document.querySelectorAll('.cat-pill');
    catPills.forEach(pill => {
        pill.addEventListener('click', () => {
            catPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentCategoryFilter = pill.getAttribute('data-cat');
            refreshMailUI();
        });
    });

    // Category Select Dropdown in Toolbar
    const categorySelect = document.getElementById('toolbar-category-filter');
    if (categorySelect) {
        categorySelect.addEventListener('change', (e) => {
            currentCategoryFilter = e.target.value;
            // sync pills
            catPills.forEach(p => {
                if (p.getAttribute('data-cat') === currentCategoryFilter) p.classList.add('active');
                else p.classList.remove('active');
            });
            refreshMailUI();
        });
    }

    // File Type Select in Toolbar
    const fileFilterSelect = document.getElementById('toolbar-file-filter');
    if (fileFilterSelect) {
        fileFilterSelect.addEventListener('change', (e) => {
            currentFileFilter = e.target.value;
            refreshMailUI();
        });
    }

    // Search Input
    const searchInput = document.getElementById('mail-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            refreshMailUI();
        });
    }

    // Helper: HTML Escape
    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // ==================== AUTH & SESSION HELPERS ==================== //
    function ensureDirectorUsersExist() {
        try {
            let users = JSON.parse(localStorage.getItem('users_db') || '[]');
            const defaults = [
                { id: 1, username: 'admin', password: '123', role: 'admin', institute: 'both', name: 'المدير العام / الأدمن' },
                { id: 2, username: 'director_girls', password: '123', role: 'director', institute: 'girls', name: 'مديرة معهد البنات' },
                { id: 3, username: 'director_boys', password: '123', role: 'director', institute: 'boys', name: 'مدير معهد البنين' },
                { id: 4, username: 'teacher_boys', password: '123', role: 'teacher', institute: 'boys', name: 'مدرس معهد البنين' }
            ];

            let changed = false;
            defaults.forEach(def => {
                if (!users.some(u => u.username === def.username)) {
                    users.push(def);
                    changed = true;
                }
            });

            if (changed || !localStorage.getItem('users_db')) {
                localStorage.setItem('users_db', JSON.stringify(users));
            }
        } catch(e) {
            console.error('Error in ensureDirectorUsersExist:', e);
        }
    }

    function getCurrentDirector() {
        try {
            const user = JSON.parse(localStorage.getItem('current_user') || 'null');
            if (user && (user.role === 'admin' || user.role === 'director')) {
                return user;
            }
        } catch(e) {}
        return null;
    }

    function canAccessInstitute(inst) {
        const user = getCurrentDirector();
        if (!user) return false;
        if (user.role === 'admin') return true;
        if (user.role === 'director') {
            return user.institute === 'both' || user.institute === inst;
        }
        return false;
    }

    function applyInstituteScopeUI() {
        const user = getCurrentDirector();
        const isBoysOnly = Boolean(user && user.role !== 'admin' && user.institute === 'boys');
        const isGirlsOnly = Boolean(user && user.role !== 'admin' && user.institute === 'girls');

        const navGirlsLi = document.querySelector('.main-nav a[href="girls-institute.html"]')?.parentElement;
        const navBoysLi = document.querySelector('.main-nav a[href="boys-institute.html"]')?.parentElement;
        const tabGirls = document.getElementById('tab-girls');
        const tabBoys = document.getElementById('tab-boys');
        const secGirls = document.getElementById('girls-institute-section');
        const secBoys = document.getElementById('boys-institute-section');
        const statGirlsBox = document.getElementById('stat-girls-books')?.parentElement;
        const statBoysBox = document.getElementById('stat-boys-books')?.parentElement;

        if (isBoysOnly) {
            if (navGirlsLi) navGirlsLi.style.display = 'none';
            if (navBoysLi) navBoysLi.style.display = '';
            if (tabGirls) tabGirls.style.display = 'none';
            if (tabBoys) tabBoys.style.display = '';
            if (secGirls) secGirls.style.display = 'none';
            if (secBoys) secBoys.style.display = '';
            if (statGirlsBox) statGirlsBox.style.display = 'none';
            if (statBoysBox) statBoysBox.style.display = '';
            currentInstituteFilter = 'boys';
        } else if (isGirlsOnly) {
            if (navGirlsLi) navGirlsLi.style.display = '';
            if (navBoysLi) navBoysLi.style.display = 'none';
            if (tabGirls) tabGirls.style.display = '';
            if (tabBoys) tabBoys.style.display = 'none';
            if (secGirls) secGirls.style.display = '';
            if (secBoys) secBoys.style.display = 'none';
            if (statGirlsBox) statGirlsBox.style.display = '';
            if (statBoysBox) statBoysBox.style.display = 'none';
            currentInstituteFilter = 'girls';
        } else {
            if (navGirlsLi) navGirlsLi.style.display = '';
            if (navBoysLi) navBoysLi.style.display = '';
            if (tabGirls) tabGirls.style.display = '';
            if (tabBoys) tabBoys.style.display = '';
            if (secGirls) secGirls.style.display = '';
            if (secBoys) secBoys.style.display = '';
            if (statGirlsBox) statGirlsBox.style.display = '';
            if (statBoysBox) statBoysBox.style.display = '';
        }
    }

    function updateDirectorBarUI() {
        applyInstituteScopeUI();
        const user = getCurrentDirector();
        const nameDisplay = document.getElementById('director-name-display');
        const scopeDisplay = document.getElementById('director-scope-display');
        const switchBtn = document.getElementById('btn-director-switch-account');

        if (!nameDisplay || !scopeDisplay) return;

        if (user) {
            nameDisplay.textContent = user.name || user.username;
            if (user.role === 'admin') {
                scopeDisplay.className = 'director-scope-tag all';
                scopeDisplay.textContent = 'صلاحية الإدارة المركزية (كلا المعهدين)';
            } else if (user.institute === 'girls') {
                scopeDisplay.className = 'director-scope-tag girls';
                scopeDisplay.textContent = 'صلاحية مدير معهد البنات';
            } else if (user.institute === 'boys') {
                scopeDisplay.className = 'director-scope-tag boys';
                scopeDisplay.textContent = 'صلاحية مدير معهد البنين';
            } else {
                scopeDisplay.className = 'director-scope-tag all';
                scopeDisplay.textContent = 'صلاحية إدارة معتمدة';
            }

            if (switchBtn) {
                switchBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    <span>تسجيل خروج / تبديل المدير</span>
                `;
            }
        } else {
            nameDisplay.textContent = 'لم يتم تسجيل دخول المدير';
            scopeDisplay.className = 'director-scope-tag';
            scopeDisplay.textContent = 'البريد مقفل';

            if (switchBtn) {
                switchBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                        <polyline points="10 17 15 12 10 7"></polyline>
                        <line x1="15" y1="12" x2="3" y2="12"></line>
                    </svg>
                    <span>تسجيل دخول المدير</span>
                `;
            }
        }
    }

    // Initialization
    async function init() {
        try {
            const rawUser = JSON.parse(localStorage.getItem('current_user') || 'null');
            if (rawUser && rawUser.role === 'teacher') {
                alert('عذراً، بريد الإدارة مخصص لإدارة المعهد فقط. مصرح للمدرس بالدخول إلى استمارة الإدارة والجدول فقط.');
                const instUrl = (rawUser.institute === 'girls') ? 'girls-institute.html#admin-form' : 'boys-institute.html#admin-form';
                window.location.href = instUrl;
                return;
            }

            ensureDirectorUsersExist();
            await openDatabase();
            await seedDefaultDataIfEmpty();

            const director = getCurrentDirector();
            if (director) {
                if (director.role === 'admin') {
                    currentInstituteFilter = 'girls';
                } else if (director.institute === 'boys') {
                    currentInstituteFilter = 'boys';
                } else {
                    currentInstituteFilter = 'girls';
                }
            } else {
                currentInstituteFilter = 'girls';
            }

            updateTabActiveState();
            updateDirectorBarUI();
            await refreshMailUI();

            // If not logged in as director, prompt with login modal
            if (!director) {
                openDirectorLoginModal(currentInstituteFilter, 'مرحباً بك. يرجى تسجيل الدخول بحساب مدير المعهد لعرض سجلات البريد والأرشفة.');
            }
        } catch (err) {
            console.error('Initialization failed:', err);
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})();

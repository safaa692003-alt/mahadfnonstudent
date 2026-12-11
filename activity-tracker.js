/**
 * نظام تتبع الزوار والنشاطات (المدرسين والإدارات)
 * معهد الفنون الجميلة - Activity Tracker
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'institute_activity_logs';
    const MAX_LOGS = 1000;

    // الحصول على بيانات المستخدم الكاملة متضمنة كلمة المرور
    function getUserFullInfo(providedUsername, providedPassword) {
        let user = null;
        try {
            const currentUserJson = localStorage.getItem('current_user');
            if (currentUserJson) {
                user = JSON.parse(currentUserJson);
            }
        } catch (e) {
            console.error('Error reading current_user', e);
        }

        // جلب كلمة المرور من قاعدة المستخدمين إذا لم تكن موجودة في الكائن
        const usersDb = JSON.parse(localStorage.getItem('users_db') || '[]');
        
        let username = providedUsername || (user ? user.username : 'غير معروف');
        let matchedUser = usersDb.find(u => u.username === username);

        let password = providedPassword || (matchedUser ? matchedUser.password : (user && user.password ? user.password : 'غير متوفر'));
        let name = (matchedUser && matchedUser.name) ? matchedUser.name : (user && user.name ? user.name : 'زائر / غير محدد');
        let role = (matchedUser && matchedUser.role) ? matchedUser.role : (user && user.role ? user.role : 'visitor');
        let institute = (matchedUser && matchedUser.institute) ? matchedUser.institute : (user && user.institute ? user.institute : 'both');

        return {
            name,
            username,
            password,
            role,
            institute
        };
    }

    // ترجمة الرتبة
    function getRoleTitle(role) {
        const roles = {
            'admin': 'أدمن الصفحة / المدير العام',
            'director': 'مدير المعهد',
            'assistant': 'معاون مدير',
            'teacher': 'مدرس المعهد',
            'staff': 'إداري',
            'visitor': 'زائر'
        };
        return roles[role] || role || 'مستخدم';
    }

    // ترجمة المعهد
    function getInstituteTitle(inst) {
        if (inst === 'girls') return 'معهد البنات';
        if (inst === 'boys') return 'معهد البنين';
        if (inst === 'both') return 'كلا المعهدين';
        return inst || 'عام';
    }

    // اسم الصفحة الحالية
    function getCurrentPageTitle() {
        const path = window.location.pathname.toLowerCase();
        if (path.includes('dashboard')) return 'لوحة التحكم';
        if (path.includes('boys-institute')) return 'معهد الفنون الجميلة للبنين';
        if (path.includes('girls-institute')) return 'معهد الفنون الجميلة للبنات';
        if (path.includes('admin-mail')) return 'بريد الإدارة والمراسلات';
        if (path.includes('student-result-girls')) return 'نتائج طالبات معهد البنات';
        if (path.includes('student-result')) return 'نتائج طلاب معهد البنين';
        if (path.includes('index') || path.endsWith('/') || path === '') return 'الصفحة الرئيسية للمعهد';
        return document.title || 'صفحة فرعية';
    }

    // تنسيق التاريخ والوقت العربي
    function formatTimestamp(date = new Date()) {
        const d = (date instanceof Date) ? date : new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        
        let hours = d.getHours();
        const minutes = String(d.getMinutes()).padStart(2, '0');
        const seconds = String(d.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'م' : 'ص';
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 => 12
        const formattedHours = String(hours).padStart(2, '0');

        return `${year}/${month}/${day} ${formattedHours}:${minutes}:${seconds} ${ampm}`;
    }

    // التعرف على نظام التشغيل والمتصفح
    function getDeviceInfo() {
        const ua = navigator.userAgent;
        let os = 'ويندوز';
        if (ua.indexOf('Mac') !== -1) os = 'ماك';
        if (ua.indexOf('Android') !== -1) os = 'أندرويد';
        if (ua.indexOf('iPhone') !== -1 || ua.indexOf('iPad') !== -1) os = 'آيفون/آيباد';

        let browser = 'كروم';
        if (ua.indexOf('Firefox') !== -1) browser = 'فايرفوكس';
        else if (ua.indexOf('Edg') !== -1) browser = 'إيدج';
        else if (ua.indexOf('Safari') !== -1 && ua.indexOf('Chrome') === -1) browser = 'سفاري';

        return `${browser} (${os})`;
    }

    // البيانات النموذجية الأولية
    function getSeedLogs() {
        const now = Date.now();
        return [
            {
                id: now - 3600000 * 3,
                name: 'المدير العام / الأدمن',
                username: 'admin',
                password: '123',
                role: 'admin',
                roleTitle: 'أدمن الصفحة / المدير العام',
                institute: 'both',
                instituteTitle: 'كلا المعهدين',
                timestamp: formatTimestamp(new Date(now - 3600000 * 3)),
                pageTitle: 'لوحة التحكم',
                pageUrl: 'dashboard.html',
                action: 'تسجيل دخول ناجح',
                details: 'قام بتسجيل الدخول إلى لوحة التحكم بصلاحية الأدمن الكاملة لمتابعة سير العمل.',
                category: 'auth',
                status: 'success',
                device: 'كروم (ويندوز)'
            },
            {
                id: now - 3600000 * 2.5,
                name: 'مدير معهد البنين',
                username: 'director_boys',
                password: '123',
                role: 'director',
                roleTitle: 'مدير المعهد',
                institute: 'boys',
                instituteTitle: 'معهد البنين',
                timestamp: formatTimestamp(new Date(now - 3600000 * 2.5)),
                pageTitle: 'معهد الفنون الجميلة للبنين',
                pageUrl: 'boys-institute.html#admin-form',
                action: 'متابعة استمارة الإدارة والماستر شيت',
                details: 'قام باستعراض وتدقيق درجات الطلاب في قسم الفنون التشكيلية - المرحلة الخامسة.',
                category: 'admin',
                status: 'success',
                device: 'إيدج (ويندوز)'
            },
            {
                id: now - 3600000 * 2,
                name: 'مدرس معهد البنين',
                username: 'teacher_boys',
                password: '123',
                role: 'teacher',
                roleTitle: 'مدرس المعهد',
                institute: 'boys',
                instituteTitle: 'معهد البنين',
                timestamp: formatTimestamp(new Date(now - 3600000 * 2)),
                pageTitle: 'معهد الفنون الجميلة للبنين',
                pageUrl: 'boys-institute.html#admin-form',
                action: 'فتح استمارة مادة بكود سري',
                details: 'فتح استمارة مادة (التخطيط والألوان) لقسم الفنون التشكيلية - المرحلة الأولى باستخدام الكود السري المخصص.',
                category: 'grades',
                status: 'success',
                device: 'كروم (ويندوز)'
            },
            {
                id: now - 3600000 * 1.5,
                name: 'مدرس معهد البنين',
                username: 'teacher_boys',
                password: '123',
                role: 'teacher',
                roleTitle: 'مدرس المعهد',
                institute: 'boys',
                instituteTitle: 'معهد البنين',
                timestamp: formatTimestamp(new Date(now - 3600000 * 1.5)),
                pageTitle: 'معهد الفنون الجميلة للبنين',
                pageUrl: 'boys-institute.html#admin-form',
                action: 'تعديل وحفظ درجات الطلاب',
                details: 'قام بتعديل وحفظ درجات السعي والفصل الأول لـ 24 طالباً في مادة التخطيط والألوان.',
                category: 'grades',
                status: 'success',
                device: 'كروم (ويندوز)'
            },
            {
                id: now - 3600000 * 1,
                name: 'مدير معهد البنات',
                username: 'director_girls',
                password: '123',
                role: 'director',
                roleTitle: 'مدير المعهد',
                institute: 'girls',
                instituteTitle: 'معهد البنات',
                timestamp: formatTimestamp(new Date(now - 3600000 * 1)),
                pageTitle: 'بريد الإدارة والمراسلات',
                pageUrl: 'admin-mail.html',
                action: 'إرسال كتاب رسمي',
                details: 'قام بإرسال وتوثيق كتاب رسمي بعنوان (جدول الامتحانات الشهرية للفصل الدراسي الحالي).',
                category: 'mail',
                status: 'success',
                device: 'فايرفوكس (ويندوز)'
            },
            {
                id: now - 1800000,
                name: 'المدير العام / الأدمن',
                username: 'admin',
                password: '123',
                role: 'admin',
                roleTitle: 'أدمن الصفحة / المدير العام',
                institute: 'both',
                instituteTitle: 'كلا المعهدين',
                timestamp: formatTimestamp(new Date(now - 1800000)),
                pageTitle: 'لوحة التحكم',
                pageUrl: 'dashboard.html#teachers',
                action: 'إضافة وتعيين مدرس جديد',
                details: 'قام بإضافة مدرس جديد في كادر معهد البنات وتعيين مادة الخط والزخرفة مع توليد الكود السري.',
                category: 'admin',
                status: 'success',
                device: 'كروم (ويندوز)'
            }
        ];
    }

    // قراءة السجلات
    function getLogs() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return [];
            }
            return JSON.parse(raw);
        } catch (e) {
            console.error('Error fetching logs', e);
            return [];
        }
    }

    // حفظ السجلات
    function saveLogs(logs) {
        try {
            if (logs.length > MAX_LOGS) {
                logs = logs.slice(0, MAX_LOGS);
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
        } catch (e) {
            console.error('Error saving logs', e);
        }
    }

    // الدالة المركزية للتسجيل
    function logActivity(action, details, category = 'general', customData = {}) {
        try {
            const userFull = getUserFullInfo(customData.username, customData.password);
            
            // إذا كان الزائر لم يسجل دخوله بعد وليس حدث دخول، نتجاهل أو نسجل كزائر غير مسجل
            if (!userFull.username && !customData.forceLog) {
                return;
            }

            const pageTitle = customData.pageTitle || getCurrentPageTitle();
            const pageUrl = customData.pageUrl || (window.location.pathname.split('/').pop() || 'index.html') + (window.location.hash || '');
            
            const logEntry = {
                id: Date.now() + Math.floor(Math.random() * 1000),
                name: customData.name || userFull.name,
                username: customData.username || userFull.username,
                password: customData.password || userFull.password,
                role: customData.role || userFull.role,
                roleTitle: getRoleTitle(customData.role || userFull.role),
                institute: customData.institute || userFull.institute,
                instituteTitle: getInstituteTitle(customData.institute || userFull.institute),
                timestamp: formatTimestamp(),
                pageTitle: pageTitle,
                pageUrl: pageUrl,
                action: action,
                details: details,
                category: category, // 'auth' | 'grades' | 'admin' | 'mail' | 'nav' | 'general'
                status: customData.status || 'success', // 'success' | 'warning' | 'info'
                device: getDeviceInfo()
            };

            const logs = getLogs();
            logs.unshift(logEntry); // الأحدث في البداية
            saveLogs(logs);

            // إشعار لوحة التحكم للتحديث المباشر إذا كانت مفتوحة
            window.dispatchEvent(new CustomEvent('institute_activity_logged', { detail: logEntry }));
            return logEntry;
        } catch (e) {
            console.error('Failed to log activity', e);
        }
    }

    // مسح السجل
    function clearLogs() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
        window.dispatchEvent(new CustomEvent('institute_activity_logged', { detail: null }));
    }

    // التصدير إلى ملف CSV
    function exportToCSV() {
        const logs = getLogs();
        if (logs.length === 0) {
            alert('لا توجد سجلات لتصديرها');
            return;
        }

        let csvContent = "\uFEFF"; // UTF-8 BOM
        csvContent += "التسلسل,اسم الزائر,الرتبة,المعهد,اسم المستخدم,كلمة المرور (الباسوورد),توقيت الدخول والنشاط,الموقع / الصفحة المزارة,ما قام به من أداء بالتفصيل,نوع الإجراء,الجهاز والمتصفح\n";

        logs.forEach((log, index) => {
            const clean = (text) => `"${String(text || '').replace(/"/g, '""')}"`;
            const row = [
                index + 1,
                clean(log.name),
                clean(log.roleTitle),
                clean(log.instituteTitle),
                clean(log.username),
                clean(log.password),
                clean(log.timestamp),
                clean(log.pageTitle + ' (' + log.pageUrl + ')'),
                clean(log.details),
                clean(log.action),
                clean(log.device)
            ];
            csvContent += row.join(',') + "\n";
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `تقرير_تتبع_الزوار_معهد_الفنون_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // تسجيل الدخول التلقائي للصفحة للمستخدمين المسجلين
    function trackCurrentPageVisit() {
        try {
            const currentUserJson = localStorage.getItem('current_user');
            if (!currentUserJson) return;

            const currentUser = JSON.parse(currentUserJson);
            const pageTitle = getCurrentPageTitle();
            const pageFile = window.location.pathname.split('/').pop() || 'index.html';

            // تجنب التكرار المستمر في نفس الصفحة خلال دقيقة
            const lastVisitKey = `last_visit_${pageFile}`;
            const lastVisitTime = parseInt(sessionStorage.getItem(lastVisitKey) || '0', 10);
            const now = Date.now();

            if (now - lastVisitTime > 60000) { // بعد دقيقة واحدة من نفس الصفحة
                sessionStorage.setItem(lastVisitKey, now.toString());
                logActivity(
                    `زيارة ${pageTitle}`,
                    `قام بزيارة وتصفح قسم (${pageTitle}) ومتابعة البيانات.`,
                    'nav'
                );
            }
        } catch (e) {
            console.error('Failed to track page visit', e);
        }
    }

    // تصدير الكائن العام
    window.ActivityTracker = {
        logActivity,
        getLogs,
        clearLogs,
        exportToCSV,
        formatTimestamp,
        getRoleTitle,
        getInstituteTitle,
        getCurrentPageTitle
    };

    // تشغيل تتبع الزيارة عند اكتمال تحميل الصفحة
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', trackCurrentPageVisit);
    } else {
        trackCurrentPageVisit();
    }

})();

/**
 * Firebase Cloud Firestore Sync Layer (Non-Blocking & Debounced)
 * مزامنة سحابية سريعة في الخلفية بدون أي تجميد للشاشة
 */
(function () {
    'use strict';

    const firebaseConfig = {
        apiKey: "AIzaSyBTA8qAZ39qqfmD1f309db_OzRfFpaq-gU",
        authDomain: "fnoon2026-71e7b.firebaseapp.com",
        projectId: "fnoon2026-71e7b",
        storageBucket: "fnoon2026-71e7b.firebasestorage.app",
        messagingSenderId: "371895214898",
        appId: "1:371895214898:web:0a1fcfdaa4dcce7afc2d2b",
        measurementId: "G-9W6NWKCPDW"
    };

    const COLLECTION_NAME = 'app_store';
    const CHUNKS_COLLECTION = 'app_store_chunks';
    const META_TS_KEY = '__fb_meta_ts__';
    const RESET_FLAG_KEY = 'reset_teachers_schedule_2026_11_13_v1';
    const RESET_FORMS_RECORDS_FLAG_KEY = 'reset_all_forms_records_keep_names_2026_11_19_v2';
    const CLEAN_DUMMY_STUDENTS_FLAG_KEY = 'clean_dummy_students_and_orphan_grades_2026_11_29_v2';
    const CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY = 'clear_all_student_records_2026_12_01_v1';
    const LOCAL_CLEAR_STUDENT_RECORDS_FLAG_KEY = '__fb_local_clear_all_student_records_2026_12_01_v1';
    const RESET_ALL_DEMO_DATA_FLAG_KEY = 'reset_all_demo_data_2026_12_10_v1';
    const LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY = '__fb_local_reset_all_demo_data_2026_12_10_v1';
    const CHUNK_CHAR_LIMIT = 700000;
    const CLIENT_ID = 'c_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now();

    const LOCAL_ONLY_KEYS = new Set([
        'current_user',
        META_TS_KEY
    ]);

    function isLocalOnlyKey(key) {
        if (!key) return true;
        if (LOCAL_ONLY_KEYS.has(key)) return true;
        if (key.startsWith('__fb_')) return true;
        if (key.endsWith('_roster_v2026_1')) return true;
        return false;
    }

    function toDocId(key) {
        return encodeURIComponent(String(key));
    }

    const nativeSetItem = Storage.prototype.setItem;
    const nativeRemoveItem = Storage.prototype.removeItem;
    const nativeGetItem = Storage.prototype.getItem;

    const memoryFallback = new Map();
    const AUTH_COOKIE_NAME = 'mahad_current_user';
    const PROTECTED_KEYS = new Set([
        'current_user',
        'users_db',
        'teachers_boys',
        'teachers_girls',
        'subject_codes_registry',
        RESET_FLAG_KEY,
        RESET_FORMS_RECORDS_FLAG_KEY,
        CLEAN_DUMMY_STUDENTS_FLAG_KEY,
        CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY,
        LOCAL_CLEAR_STUDENT_RECORDS_FLAG_KEY,
        RESET_ALL_DEMO_DATA_FLAG_KEY,
        LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY
    ]);

    function setCookieUser(strVal) {
        try {
            document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(strVal)}; path=/; max-age=86400; SameSite=Lax`;
        } catch (e) {}
    }

    function getCookieUser() {
        try {
            const match = document.cookie.match(/(?:^|;\s*)mahad_current_user=([^;]*)/);
            if (match && match[1]) {
                return decodeURIComponent(match[1]);
            }
        } catch (e) {}
        return null;
    }

    function clearCookieUser() {
        try {
            document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
            document.cookie = `${AUTH_COOKIE_NAME}=; max-age=0; SameSite=Lax`;
        } catch (e) {}
    }

    function isOtherInstituteHeavyKey(key) {
        if (!key || PROTECTED_KEYS.has(key)) return false;
        const k = String(key);
        return k.startsWith('marks_girls_') || k.startsWith('master_sheet_girls_') || k.startsWith('student_results_girls_');
    }

    function freeLocalStorageSpaceFor(targetKey, neededChars) {
        try {
            const candidates = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || k === targetKey || PROTECTED_KEYS.has(k)) continue;
                const val = nativeGetItem.call(localStorage, k) || '';
                let priority = 1;
                if (k === 'institute_activity_logs' || k === META_TS_KEY) priority = 3;
                else if (isOtherInstituteHeavyKey(k)) priority = 2;
                candidates.push({ key: k, len: val.length, priority, val });
            }

            candidates.sort((a, b) => (b.priority - a.priority) || (b.len - a.len));

            let freed = 0;
            const targetFree = Math.max(neededChars * 2, 120000);
            for (const item of candidates) {
                if ( item.key !== 'institute_activity_logs' && item.key !== META_TS_KEY && !isOtherInstituteHeavyKey(item.key) ) {
                    memoryFallback.set(item.key, item.val);
                }
                nativeRemoveItem.call(localStorage, item.key);
                freed += item.len + item.key.length;
                if (freed >= targetFree) break;
            }
        } catch (e) {}
    }

    function safeLocalSetItem(key, value) {
        const strVal = String(value);
        memoryFallback.set(key, strVal);

        if (key === 'current_user') {
            try {
                nativeSetItem.call(sessionStorage, 'current_user', strVal);
            } catch (e) {}
            setCookieUser(strVal);
        }

        try {
            nativeSetItem.call(localStorage, key, strVal);
            return true;
        } catch (err) {
            // إذا امتلأت المساحة المحلية، نقوم بتفريغ البيانات غير الحرجة وإعادة المحاولة
            if (PROTECTED_KEYS.has(key) || strVal.length < 1500000) {
                freeLocalStorageSpaceFor(key, strVal.length);
                try {
                    nativeSetItem.call(localStorage, key, strVal);
                    return true;
                } catch (retryErr) {
                    console.warn('LocalStorage quota still full for key:', key);
                }
            }
            return false;
        }
    }

    // استعادة جلسة المستخدم فوراً عند تحميل الصفحة إذا كانت محفوظة في sessionStorage أو الكوكيز
    (function restoreSessionIfNeeded() {
        try {
            const existingLocal = nativeGetItem.call(localStorage, 'current_user');
            if (!existingLocal) {
                let fallbackUser = null;
                try {
                    fallbackUser = nativeGetItem.call(sessionStorage, 'current_user');
                } catch (e) {}
                if (!fallbackUser) {
                    fallbackUser = getCookieUser();
                }
                if (fallbackUser) {
                    safeLocalSetItem('current_user', fallbackUser);
                }
            } else {
                try {
                    nativeSetItem.call(sessionStorage, 'current_user', existingLocal);
                } catch (e) {}
                setCookieUser(existingLocal);
            }
        } catch (e) {}
    })();

    let localTsCache = null;
    let metaSaveTimer = null;

    function getLocalTimestamps() {
        if (localTsCache) return localTsCache;
        try {
            localTsCache = JSON.parse(nativeGetItem.call(localStorage, META_TS_KEY) || '{}');
        } catch (e) {
            localTsCache = {};
        }
        return localTsCache;
    }

    function persistLocalTimestamps() {
        if (!localTsCache) return;
        try {
            nativeSetItem.call(localStorage, META_TS_KEY, JSON.stringify(localTsCache));
        } catch (e) {}
    }

    function schedulePersistLocalTimestamps() {
        clearTimeout(metaSaveTimer);
        metaSaveTimer = setTimeout(persistLocalTimestamps, 500);
    }

    function setLocalTimestamp(key, ts) {
        const map = getLocalTimestamps();
        map[key] = ts;
        schedulePersistLocalTimestamps();
    }

    function removeLocalTimestamp(key) {
        const map = getLocalTimestamps();
        delete map[key];
        schedulePersistLocalTimestamps();
    }

    // شريط حالة المزامنة السحابية (مخفي عند الطباعة)
    let statusPillEl = null;

    function ensureStatusPill() {
        if (statusPillEl || !document.body) return statusPillEl;
        const style = document.createElement('style');
        style.textContent = `
            #fb-sync-status-pill {
                position: fixed;
                bottom: calc(12px + env(safe-area-inset-bottom, 0px));
                left: 12px;
                z-index: 99999;
                display: inline-flex;
                align-items: center;
                gap: 7px;
                padding: 7px 13px;
                border-radius: 999px;
                font-family: 'ALAWI-3-8', Arial, sans-serif;
                font-size: 12px;
                font-weight: 700;
                color: #ffffff;
                background: #0f172a;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
                opacity: 0.92;
                transition: all 0.25s ease;
                pointer-events: auto;
                cursor: default;
                user-select: none;
            }
            #fb-sync-status-pill .fb-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #22c55e;
                flex-shrink: 0;
            }
            #fb-sync-status-pill.syncing .fb-dot { background: #f59e0b; }
            #fb-sync-status-pill.offline .fb-dot { background: #94a3b8; }
            #fb-sync-status-pill.error .fb-dot { background: #ef4444; }
            #fb-sync-status-pill.has-update {
                background: #0284c7;
                cursor: pointer;
            }
            @media print {
                #fb-sync-status-pill { display: none !important; }
            }
        `;
        document.head.appendChild(style);

        statusPillEl = document.createElement('div');
        statusPillEl.id = 'fb-sync-status-pill';
        statusPillEl.className = 'syncing';
        statusPillEl.innerHTML = '<span class="fb-dot"></span><span class="fb-text">جاري الاتصال بالسحابة...</span>';
        document.body.appendChild(statusPillEl);
        return statusPillEl;
    }

    function setSyncStatus(state, text, onClick) {
        if (!document.body) {
            document.addEventListener('DOMContentLoaded', () => setSyncStatus(state, text, onClick), { once: true });
            return;
        }
        const el = ensureStatusPill();
        if (!el) return;
        el.className = state;
        const textEl = el.querySelector('.fb-text');
        if (textEl) textEl.textContent = text;
        el.onclick = onClick || null;
    }

    // طابور كتابة غير متزامن لتجنب تجميد الواجهة عند تعدد عمليات الحفظ
    const pendingUpserts = new Map();
    const pendingDeletes = new Set();
    let flushTimer = null;
    let isFlushing = false;
    let isFirstSnapshot = true;
    let db = null;

    Storage.prototype.getItem = function (key) {
        const val = nativeGetItem.call(this, key);
        if (val !== null) return val;
        if (this === window.localStorage) {
            if (memoryFallback.has(key)) {
                return memoryFallback.get(key);
            }
            if (key === 'current_user') {
                try {
                    const sVal = nativeGetItem.call(sessionStorage, 'current_user');
                    if (sVal) return sVal;
                } catch (e) {}
                const cVal = getCookieUser();
                if (cVal) return cVal;
            }
        }
        return null;
    };

    // اعتراض localStorage.setItem و removeItem بشكل آمن ضد امتلاء المساحة (QuotaExceededError)
    Storage.prototype.setItem = function (key, value) {
        const strVal = String(value);
        if (this === window.localStorage) {
            const prevVal = nativeGetItem.call(this, key);
            safeLocalSetItem(key, strVal);

            if (!isLocalOnlyKey(key) && db) {
                if (prevVal === strVal) return; // تجاهل الكتابة المكررة لنفس القيمة
                if (!isFirstSnapshot) {
                    setLocalTimestamp(key, Date.now());
                }
                pendingDeletes.delete(key);
                pendingUpserts.set(key, strVal);
                scheduleFlush(1500);
            }
        } else {
            try {
                nativeSetItem.call(this, key, strVal);
            } catch (e) {}
        }
    };

    Storage.prototype.removeItem = function (key) {
        nativeRemoveItem.call(this, key);
        if (this === window.localStorage) {
            memoryFallback.delete(key);
            if (key === 'current_user') {
                try {
                    nativeRemoveItem.call(sessionStorage, 'current_user');
                } catch (e) {}
                clearCookieUser();
            }
            if (!isLocalOnlyKey(key) && db) {
                pendingUpserts.delete(key);
                pendingDeletes.add(key);
                scheduleFlush(350);
            }
        }
    };

    if (typeof firebase === 'undefined') {
        document.addEventListener('DOMContentLoaded', () => {
            setSyncStatus('offline', 'الوضع المحلي (تعذر تحميل مكتبة السحابة)', () => location.reload());
        });
        return;
    }

    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        db = firebase.firestore();
        try {
            db.settings({
                experimentalAutoDetectLongPolling: true,
                merge: true
            });
        } catch (settingsErr) {
            console.warn('Firestore settings warning:', settingsErr);
        }
    } catch (err) {
        console.warn('Firebase init error:', err);
        document.addEventListener('DOMContentLoaded', () => {
            setSyncStatus('error', 'خطأ في تهيئة الاتصال بالسحابة');
        });
        return;
    }

    function scheduleFlush(delayMs = 2500) {
        if (flushTimer) clearTimeout(flushTimer);
        flushTimer = setTimeout(flushQueue, delayMs);
    }

    async function flushQueue() {
        if (isFlushing || !db) return;
        if (pendingUpserts.size === 0 && pendingDeletes.size === 0) return;

        isFlushing = true;
        setSyncStatus('syncing', 'جاري الحفظ في السحابة...');

        // مهلة أمان للمؤشر حتى لا يعلق أبداً إذا انقطع الإنترنت
        const safetyTimer = setTimeout(() => {
            if (isFlushing) {
                setSyncStatus('offline', 'الحفظ بالخلفية (تحقق من الاتصال)');
            }
        }, 8000);

        const upserts = Array.from(pendingUpserts.entries());
        const deletes = Array.from(pendingDeletes);
        pendingUpserts.clear();
        pendingDeletes.clear();

        try {
            for (let i = 0; i < upserts.length; i += 10) {
                const batch = upserts.slice(i, i + 10);
                const results = await Promise.allSettled(batch.map(([key, value]) => writeKeyToFirestore(key, value)));
                results.forEach((res, idx) => {
                    if (res.status === 'rejected') {
                        const [k, v] = batch[idx];
                        if (!pendingUpserts.has(k)) pendingUpserts.set(k, v);
                    }
                });
            }
            for (let i = 0; i < deletes.length; i += 10) {
                const batch = deletes.slice(i, i + 10);
                const results = await Promise.allSettled(batch.map(key => deleteKeyFromFirestore(key)));
                results.forEach((res, idx) => {
                    if (res.status === 'rejected') {
                        pendingDeletes.add(batch[idx]);
                    }
                });
            }

            clearTimeout(safetyTimer);
            if (pendingUpserts.size === 0 && pendingDeletes.size === 0) {
                setSyncStatus('synced', 'متصل بالسحابة ✓');
            } else {
                setSyncStatus('offline', 'بعض البيانات بانتظار الشبكة ↻', () => flushQueue());
            }
        } catch (err) {
            clearTimeout(safetyTimer);
            upserts.forEach(([k, v]) => {
                if (!pendingUpserts.has(k)) pendingUpserts.set(k, v);
            });
            deletes.forEach(k => pendingDeletes.add(k));
            console.warn('Firestore flush error:', err);
            const msg = String(err && (err.code || err.message || '')).toLowerCase();
            if (msg.includes('resource-exhausted') || msg.includes('quota')) {
                setSyncStatus('offline', 'الحفظ محلياً (انتهى حد السحابة اليومي)');
            } else {
                setSyncStatus('offline', 'تم الحفظ محلياً (بانتظار الشبكة) ↻', () => flushQueue());
            }
        } finally {
            isFlushing = false;
            if (pendingUpserts.size > 0 || pendingDeletes.size > 0) {
                scheduleFlush(5000);
            }
        }
    }

    async function writeKeyToFirestore(key, value) {
        if (!db || isLocalOnlyKey(key)) return;
        const docId = toDocId(key);
        const now = Date.now();
        setLocalTimestamp(key, now);

        const strVal = String(value);
        if (strVal.length > CHUNK_CHAR_LIMIT) {
            const totalChunks = Math.ceil(strVal.length / CHUNK_CHAR_LIMIT);
            const batch = db.batch();
            for (let i = 0; i < totalChunks; i++) {
                const chunkRef = db.collection(CHUNKS_COLLECTION).doc(`${docId}__${i}`);
                batch.set(chunkRef, {
                    data: strVal.slice(i * CHUNK_CHAR_LIMIT, (i + 1) * CHUNK_CHAR_LIMIT),
                    updatedAt: now
                });
            }
            const mainRef = db.collection(COLLECTION_NAME).doc(docId);
            batch.set(mainRef, {
                key: key,
                value: null,
                isChunked: true,
                chunkCount: totalChunks,
                updatedAt: now,
                clientId: CLIENT_ID
            });
            await batch.commit();
        } else {
            await db.collection(COLLECTION_NAME).doc(docId).set({
                key: key,
                value: strVal,
                isChunked: false,
                chunkCount: 0,
                updatedAt: now,
                clientId: CLIENT_ID
            });
        }
    }

    async function deleteKeyFromFirestore(key) {
        if (!db || isLocalOnlyKey(key)) return;
        const docId = toDocId(key);
        removeLocalTimestamp(key);
        await db.collection(COLLECTION_NAME).doc(docId).delete();
    }

    async function readChunkedValue(docId, chunkCount) {
        const parts = [];
        for (let i = 0; i < chunkCount; i++) {
            const snap = await db.collection(CHUNKS_COLLECTION).doc(`${docId}__${i}`).get();
            if (!snap.exists) return null;
            parts.push(snap.data().data || '');
        }
        return parts.join('');
    }

    function resetAllFormsAndRecordsKeepNames(pushToCloud) {
        const modifiedKeys = [];
        try {
            const keySet = new Set();
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k) keySet.add(k);
            }
            memoryFallback.forEach((_, k) => keySet.add(k));

            const LEGACY_REMOVED_REGNUMS = new Set(['201/ج', '203/ج', '208/ج']);
            const LEGACY_REMOVED_NAMES = new Set([
                'فاطمة حيدر حسن السماوي',
                'مريم كرار جاسم البركاتي',
                'هدى عمار ياسر الحسني'
            ]);
            const isLegacyRemovedStudent = (idVal, nameVal) => {
                const idClean = String(idVal || '').trim();
                const nameClean = String(nameVal || '').trim();
                return LEGACY_REMOVED_REGNUMS.has(idClean) || LEGACY_REMOVED_NAMES.has(nameClean);
            };

            const now = Date.now();
            keySet.forEach(k => {
                if (k.startsWith('marks_boys_') || k.startsWith('marks_girls_')) {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rows = JSON.parse(raw);
                        if (!Array.isArray(rows)) return;
                        const cleaned = rows
                            .filter(r => !r || !isLegacyRemovedStudent(r.stuid, r.name))
                            .map((r, idx) => ({
                                seq: idx + 1,
                                stuid: (r && r.stuid) ? r.stuid : '',
                                name: (r && r.name) ? r.name : '',
                                f1: '',
                                h1: '',
                                f2: '',
                                saei: '',
                                finalExam: '',
                                finalGrade: '',
                                makeUp: '',
                                finalMakeup: ''
                            }));
                        const newStr = JSON.stringify(cleaned);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud && !isOtherInstituteHeavyKey(k)) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k.startsWith('teacher_boys_') || k.startsWith('teacher_girls_')) {
                    nativeRemoveItem.call(localStorage, k);
                    memoryFallback.delete(k);
                    removeLocalTimestamp(k);
                    if (pushToCloud) {
                        pendingUpserts.delete(k);
                        pendingDeletes.add(k);
                    }
                    modifiedKeys.push(k);
                } else if (k.startsWith('master_sheet_boys_') || k.startsWith('master_sheet_girls_')) {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rows = JSON.parse(raw);
                        if (!Array.isArray(rows)) return;
                        const cleaned = rows
                            .filter(r => !r || !isLegacyRemovedStudent(r.stuid, r.name))
                            .map(r => {
                                if (!r || typeof r !== 'object') return r;
                                return {
                                    stuid: r.stuid || '',
                                    name: r.name || '',
                                    stage: r.stage || '',
                                    dept: r.dept || '',
                                    branch: r.branch || 'عام',
                                    rank: '',
                                    grades: Array.isArray(r.grades) ? r.grades.map(() => '') : []
                                };
                            });
                        const newStr = JSON.stringify(cleaned);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud && !isOtherInstituteHeavyKey(k)) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k.startsWith('record_')) {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rec = JSON.parse(raw);
                        if (!rec || typeof rec !== 'object') return;
                        const meta = (rec.meta && typeof rec.meta === 'object') ? rec.meta : {};
                        const regNum = rec.regNum || meta['inp-student-reg-num'] || '';
                        const stuName = rec.name || meta['inp-student-name'] || '';
                        if (isLegacyRemovedStudent(regNum, stuName) || LEGACY_REMOVED_REGNUMS.has(k.replace(/^record_/, ''))) {
                            nativeRemoveItem.call(localStorage, k);
                            memoryFallback.delete(k);
                            removeLocalTimestamp(k);
                            if (pushToCloud) {
                                pendingUpserts.delete(k);
                                pendingDeletes.add(k);
                            }
                            modifiedKeys.push(k);
                            return;
                        }
                        const cleaned = {
                            regNum: regNum,
                            name: stuName,
                            dept: rec.dept || meta['inp-student-dept'] || '',
                            branch: rec.branch || meta['inp-student-branch'] || '',
                            institute: rec.institute || meta['inp-institute-name'] || '',
                            currentStage: rec.currentStage || '',
                            gender: rec.gender || '',
                            documents: []
                        };
                        const newStr = JSON.stringify(cleaned);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k === 'all_student_records_index') {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const list = JSON.parse(raw);
                        if (!Array.isArray(list)) return;
                        const filtered = list.filter(item => item && !isLegacyRemovedStudent(item.regNum, item.name));
                        const newStr = JSON.stringify(filtered);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                }
            });
        } catch (e) {
            console.warn('Reset forms/records error:', e);
        }
        return modifiedKeys;
    }

    function cleanDummyStudentsAndOrphanGrades(pushToCloud) {
        const modifiedKeys = [];
        try {
            const keySet = new Set();
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k) keySet.add(k);
            }
            memoryFallback.forEach((_, k) => keySet.add(k));

            const DUMMY_REGNUMS = new Set(['201/ج', '203/ج', '208/ج']);
            const DUMMY_NAMES = new Set([
                'حيدر علي حسين',
                'زيد سعد عبد الله',
                'زيد سعد عبدالله',
                'مريم حسن كريم',
                'فاطمة حيدر حسن السماوي',
                'مريم كرار جاسم البركاتي',
                'هدى عمار ياسر الحسني'
            ]);
            const PLACEHOLDER_NAMES = new Set(['---', 'بدون اسم', 'اسم الطالب', 'تجريبي', 'وهمي', 'test', 'demo']);

            const normName = (v) => String(v || '').replace(/\s+/g, ' ').trim();
            const normAr = (v) => normName(v).replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
            const isDummyOrPlaceholder = (idVal, nameVal) => {
                const idClean = String(idVal || '').trim();
                const nameClean = normName(nameVal);
                if (DUMMY_REGNUMS.has(idClean) || DUMMY_NAMES.has(nameClean)) return true;
                if (nameClean && PLACEHOLDER_NAMES.has(nameClean.toLowerCase())) return true;
                return false;
            };

            const isGirlsEntry = (obj, keyHint = '') => {
                if (keyHint.includes('_girls_')) return true;
                if (keyHint.includes('_boys_')) return false;
                if (!obj || typeof obj !== 'object') return false;
                const inst = String(obj.institute || '');
                const reg = String(obj.regNum || obj.stuid || '');
                const gender = String(obj.gender || '');
                return inst.includes('بنات') || reg.includes('/ج') || reg.toLowerCase().startsWith('tsh') || gender === 'أنثى';
            };

            // 1. جمع الأسماء المثبتة من قوائم الأقسام والمراحل المعتمدة
            const hasRoster = { boys: false, girls: false };
            const allowedNames = { boys: new Set(), girls: new Set() };
            [
                { key: 'boys_official_rosters_by_dept_stage_v6', scope: 'boys' },
                { key: 'girls_official_rosters_by_dept_stage_v1', scope: 'girls' }
            ].forEach(({ key, scope }) => {
                const raw = nativeGetItem.call(localStorage, key) ?? memoryFallback.get(key);
                if (!raw) return;
                try {
                    const rosters = JSON.parse(raw);
                    if (!rosters || typeof rosters !== 'object') return;
                    let count = 0;
                    Object.values(rosters).forEach(slots => {
                        if (!slots || typeof slots !== 'object') return;
                        Object.values(slots).forEach(list => {
                            if (!Array.isArray(list)) return;
                            list.forEach(n => {
                                const an = normAr(n);
                                if (an && !isDummyOrPlaceholder('', n)) {
                                    allowedNames[scope].add(an);
                                    count++;
                                }
                            });
                        });
                    });
                    if (count > 0) hasRoster[scope] = true;
                } catch (e) {}
            });

            // 2. الحفاظ على جميع الأسماء التي أُدخلت حقيقياً في القيود (student-entry / student-records)
            const hasRealRecordDetails = (rec) => {
                if (!rec || typeof rec !== 'object') return false;
                if (rec.createdAt || rec.photo || rec.birthdate || rec.birthplace || rec.studentAddress || rec.idRecord) return true;
                if (rec.meta && typeof rec.meta === 'object' && Object.values(rec.meta).some(v => String(v || '').trim() !== '')) return true;
                return false;
            };

            const genuineIndexRegNums = new Set();
            try {
                const rawIdx = nativeGetItem.call(localStorage, 'all_student_records_index') ?? memoryFallback.get('all_student_records_index');
                const idxList = rawIdx ? JSON.parse(rawIdx) : [];
                if (Array.isArray(idxList)) {
                    idxList.forEach(item => {
                        if (!item || !item.name || isDummyOrPlaceholder(item.regNum, item.name)) return;
                        const recKey = item.key || (item.regNum ? `record_${item.regNum}` : '');
                        let recObj = null;
                        if (recKey) {
                            try {
                                const rawRec = nativeGetItem.call(localStorage, recKey) ?? memoryFallback.get(recKey);
                                if (rawRec) recObj = JSON.parse(rawRec);
                            } catch (e) {}
                        }
                        const isAutoSeeded = item.updatedAt === 'مرتبط مع الماستر شيت' || item.updatedAt === 'قيد معتمد 2026';
                        if (!isAutoSeeded || hasRealRecordDetails(recObj)) {
                            const scope = isGirlsEntry(item) ? 'girls' : 'boys';
                            const an = normAr(item.name);
                            if (an) allowedNames[scope].add(an);
                            if (item.regNum) genuineIndexRegNums.add(String(item.regNum).trim());
                        }
                    });
                }
            } catch (e) {}

            keySet.forEach(k => {
                if (!k.startsWith('record_')) return;
                const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                if (!raw) return;
                try {
                    const rec = JSON.parse(raw);
                    if (!rec || typeof rec !== 'object') return;
                    const meta = (rec.meta && typeof rec.meta === 'object') ? rec.meta : {};
                    const regNum = rec.regNum || meta['inp-student-reg-num'] || k.replace(/^record_/, '');
                    const stuName = rec.name || meta['inp-student-name'] || '';
                    if (!stuName || isDummyOrPlaceholder(regNum, stuName)) return;
                    if (hasRealRecordDetails(rec) || genuineIndexRegNums.has(String(regNum).trim())) {
                        const scope = isGirlsEntry(rec) ? 'girls' : 'boys';
                        const an = normAr(stuName);
                        if (an) allowedNames[scope].add(an);
                    }
                } catch (e) {}
            });

            const isRowAllowed = (scope, idVal, nameVal) => {
                if (isDummyOrPlaceholder(idVal, nameVal)) return false;
                const nameClean = normName(nameVal);
                if (!nameClean) return true; // الصف الفارغ يُحتفظ به مع تصفير درجاته
                if (!hasRoster[scope]) return true;
                return allowedNames[scope].has(normAr(nameClean));
            };

            const now = Date.now();
            keySet.forEach(k => {
                if (k.startsWith('marks_boys_') || k.startsWith('marks_girls_')) {
                    const scope = k.startsWith('marks_girls_') ? 'girls' : 'boys';
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rows = JSON.parse(raw);
                        if (!Array.isArray(rows)) return;
                        const cleaned = rows
                            .filter(r => !r || isRowAllowed(scope, r.stuid, r.name))
                            .map((r, idx) => {
                                if (!r || typeof r !== 'object') return r;
                                const hasName = normName(r.name) !== '';
                                if (hasName) {
                                    return { ...r, seq: idx + 1 };
                                }
                                return {
                                    ...r,
                                    seq: idx + 1,
                                    f1: '',
                                    h1: '',
                                    f2: '',
                                    saei: '',
                                    finalExam: '',
                                    finalGrade: '',
                                    makeUp: '',
                                    finalMakeup: ''
                                };
                            });
                        const newStr = JSON.stringify(cleaned);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud && !isOtherInstituteHeavyKey(k)) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k.startsWith('master_sheet_boys_') || k.startsWith('master_sheet_girls_')) {
                    const scope = k.startsWith('master_sheet_girls_') ? 'girls' : 'boys';
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rows = JSON.parse(raw);
                        if (!Array.isArray(rows)) return;
                        const cleaned = rows
                            .filter(r => !r || isRowAllowed(scope, r.stuid, r.name))
                            .map(r => {
                                if (!r || typeof r !== 'object') return r;
                                if (normName(r.name) !== '') return r;
                                return {
                                    ...r,
                                    rank: '',
                                    grades: Array.isArray(r.grades) ? r.grades.map(() => '') : []
                                };
                            });
                        const newStr = JSON.stringify(cleaned);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud && !isOtherInstituteHeavyKey(k)) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k.startsWith('record_')) {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const rec = JSON.parse(raw);
                        if (!rec || typeof rec !== 'object') return;
                        const meta = (rec.meta && typeof rec.meta === 'object') ? rec.meta : {};
                        const regNum = rec.regNum || meta['inp-student-reg-num'] || k.replace(/^record_/, '');
                        const stuName = rec.name || meta['inp-student-name'] || '';
                        const scope = isGirlsEntry(rec) ? 'girls' : 'boys';
                        const removeDummy = !normName(stuName) || isDummyOrPlaceholder(regNum, stuName) || DUMMY_REGNUMS.has(k.replace(/^record_/, ''));
                        const removeUnconfirmed = hasRoster[scope] && !hasRealRecordDetails(rec) && !genuineIndexRegNums.has(String(regNum).trim()) && !allowedNames[scope].has(normAr(stuName));
                        if (removeDummy || removeUnconfirmed) {
                            nativeRemoveItem.call(localStorage, k);
                            memoryFallback.delete(k);
                            removeLocalTimestamp(k);
                            if (pushToCloud) {
                                pendingUpserts.delete(k);
                                pendingDeletes.add(k);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                } else if (k === 'all_student_records_index') {
                    const raw = nativeGetItem.call(localStorage, k) ?? memoryFallback.get(k);
                    if (!raw) return;
                    try {
                        const list = JSON.parse(raw);
                        if (!Array.isArray(list)) return;
                        const filtered = list.filter(item => {
                            if (!item || !normName(item.name)) return false;
                            if (isDummyOrPlaceholder(item.regNum, item.name)) return false;
                            const scope = isGirlsEntry(item) ? 'girls' : 'boys';
                            if (hasRoster[scope] && !allowedNames[scope].has(normAr(item.name))) {
                                return false;
                            }
                            return true;
                        });
                        const newStr = JSON.stringify(filtered);
                        if (newStr !== raw) {
                            safeLocalSetItem(k, newStr);
                            setLocalTimestamp(k, now);
                            if (pushToCloud && !isOtherInstituteHeavyKey(k)) {
                                pendingDeletes.delete(k);
                                pendingUpserts.set(k, newStr);
                            }
                            modifiedKeys.push(k);
                        }
                    } catch (e) {}
                }
            });
        } catch (e) {
            console.warn('Clean dummy students error:', e);
        }
        return modifiedKeys;
    }

    function clearAllStudentRecordsOnly(pushToCloud, extraKeys = null) {
        const modifiedKeys = [];
        try {
            const keySet = new Set();
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k) keySet.add(k);
            }
            memoryFallback.forEach((_, k) => keySet.add(k));
            if (extraKeys && typeof extraKeys.forEach === 'function') {
                extraKeys.forEach(k => {
                    if (k) keySet.add(k);
                });
            }

            const now = Date.now();
            keySet.forEach(k => {
                if (k.startsWith('record_')) {
                    const hadLocal = nativeGetItem.call(localStorage, k) !== null || memoryFallback.has(k);
                    nativeRemoveItem.call(localStorage, k);
                    memoryFallback.delete(k);
                    removeLocalTimestamp(k);
                    if (pushToCloud) {
                        pendingUpserts.delete(k);
                        pendingDeletes.add(k);
                    }
                    if (hadLocal) {
                        modifiedKeys.push(k);
                    }
                }
            });

            const prevIdx = nativeGetItem.call(localStorage, 'all_student_records_index') ?? memoryFallback.get('all_student_records_index');
            safeLocalSetItem('all_student_records_index', '[]');
            setLocalTimestamp('all_student_records_index', now);
            if (pushToCloud) {
                pendingDeletes.delete('all_student_records_index');
                pendingUpserts.set('all_student_records_index', '[]');
            }
            if (prevIdx && prevIdx !== '[]') {
                modifiedKeys.push('all_student_records_index');
            }
        } catch (e) {
            console.warn('Clear all student records error:', e);
        }
        return modifiedKeys;
    }

    // تصفير فوري محلي قبل رسم الصفحة إذا لم يكتمل التصفير الموحد بعد
    if (nativeGetItem.call(localStorage, RESET_FORMS_RECORDS_FLAG_KEY) !== 'done') {
        resetAllFormsAndRecordsKeepNames(false);
    }

    // حذف الأسماء الوهمية والدرجات غير المرتبطة بأسماء الطلبة المثبتة محلياً قبل رسم الصفحة
    if (nativeGetItem.call(localStorage, CLEAN_DUMMY_STUDENTS_FLAG_KEY) !== 'done') {
        cleanDummyStudentsAndOrphanGrades(false);
    }

    // حذف جميع القيود الدراسية المسجلة محلياً لمرة واحدة مع الإبقاء على قوائم الأسماء والماستر شيت
    if (nativeGetItem.call(localStorage, LOCAL_CLEAR_STUDENT_RECORDS_FLAG_KEY) !== 'done') {
        clearAllStudentRecordsOnly(false);
        safeLocalSetItem(LOCAL_CLEAR_STUDENT_RECORDS_FLAG_KEY, 'done');
    }

    function resetAllDemoGradesTeachersAndSchedule(pushToCloud) {
        const modifiedKeys = [];
        try {
            const now = Date.now();
            const gradeCleared = resetAllFormsAndRecordsKeepNames(pushToCloud);
            if (gradeCleared.length > 0) {
                modifiedKeys.push(...gradeCleared);
            }

            // تصفير أسماء المدرسين وجدول الدروس وأكواد المواد وسجل النشاطات
            const resetPairs = [
                ['teachers_boys', '[]'],
                ['teachers_girls', '[]'],
                ['subject_codes_registry', '{}'],
                ['institute_activity_logs', '[]']
            ];
            resetPairs.forEach(([k, val]) => {
                const prev = nativeGetItem.call(localStorage, k);
                if (prev !== val) {
                    safeLocalSetItem(k, val);
                    setLocalTimestamp(k, now);
                    if (pushToCloud) {
                        pendingDeletes.delete(k);
                        pendingUpserts.set(k, val);
                    }
                    modifiedKeys.push(k);
                }
            });

            // حذف حسابات المدرسين التجريبية من users_db مع الإبقاء على حسابات الإدارة
            try {
                const rawUsers = nativeGetItem.call(localStorage, 'users_db');
                if (rawUsers) {
                    const users = JSON.parse(rawUsers);
                    if (Array.isArray(users)) {
                        const nonTeachers = users.filter(u => u && u.role !== 'teacher');
                        const newUsersStr = JSON.stringify(nonTeachers);
                        if (newUsersStr !== rawUsers) {
                            safeLocalSetItem('users_db', newUsersStr);
                            setLocalTimestamp('users_db', now);
                            if (pushToCloud) {
                                pendingDeletes.delete('users_db');
                                pendingUpserts.set('users_db', newUsersStr);
                            }
                            modifiedKeys.push('users_db');
                        }
                    }
                }
            } catch (e) {}

            // حذف أي نتائج طلابية محفوظة مسبقاً
            const keySet = new Set();
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k) keySet.add(k);
            }
            memoryFallback.forEach((_, k) => keySet.add(k));
            keySet.forEach(k => {
                if (k.startsWith('student_results_')) {
                    nativeRemoveItem.call(localStorage, k);
                    memoryFallback.delete(k);
                    removeLocalTimestamp(k);
                    if (pushToCloud) {
                        pendingUpserts.delete(k);
                        pendingDeletes.add(k);
                    }
                    modifiedKeys.push(k);
                }
            });
        } catch (e) {
            console.warn('Reset all demo data error:', e);
        }
        return modifiedKeys;
    }

    // تصفير فوري محلي لجميع البيانات التجريبية (الدرجات، أسماء المدرسين، وجدول الدروس)
    if (nativeGetItem.call(localStorage, LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY) !== 'done') {
        resetAllDemoGradesTeachersAndSchedule(false);
        safeLocalSetItem(LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY, 'done');
    }

    // الاستماع الفوري للتغييرات من السحابة مع إعادة المحاولة التلقائية عند انقطاع الاتصال
    let unsubscribeSnapshot = null;
    let reconnectTimer = null;
    let reconnectDelayMs = 4000;

    function startCloudListener() {
        if (!db) return;
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
        if (unsubscribeSnapshot) {
            try { unsubscribeSnapshot(); } catch (e) {}
            unsubscribeSnapshot = null;
        }

        setSyncStatus('syncing', 'جاري الاتصال بالسحابة...');

        unsubscribeSnapshot = db.collection(COLLECTION_NAME).onSnapshot(async (snapshot) => {
            reconnectDelayMs = 4000;
            const localTs = getLocalTimestamps();
            const changedKeys = [];
            const remoteKeys = new Set();

            const docsToProcess = isFirstSnapshot
                ? snapshot.docs.map(doc => ({ type: 'added', doc }))
                : snapshot.docChanges();

            const remoteRecordsClearAlreadyDone = isFirstSnapshot && snapshot.docs.some(d => {
                const dt = d.data();
                return dt && dt.key === CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY && dt.value === 'done';
            });
            const skipStaleRemoteStudentRecords = isFirstSnapshot &&
                !remoteRecordsClearAlreadyDone &&
                nativeGetItem.call(localStorage, CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY) !== 'done';

            for (const change of docsToProcess) {
                const doc = change.doc;
                const data = doc.data();
                if (!data || !data.key || isLocalOnlyKey(data.key)) continue;

                const key = data.key;
                if (isOtherInstituteHeavyKey(key)) continue;

                if (change.type === 'removed') {
                    if (!isFirstSnapshot && !pendingUpserts.has(key)) {
                        if (nativeGetItem.call(localStorage, key) !== null || memoryFallback.has(key)) {
                            nativeRemoveItem.call(localStorage, key);
                            memoryFallback.delete(key);
                            removeLocalTimestamp(key);
                            changedKeys.push(key);
                        }
                    }
                    continue;
                }

                if (isFirstSnapshot) remoteKeys.add(key);

                if (skipStaleRemoteStudentRecords && (key.startsWith('record_') || key === 'all_student_records_index')) {
                    continue;
                }

                if (data.clientId === CLIENT_ID) continue;

                const remoteTs = Number(data.updatedAt) || 0;
                const currentLocalVal = nativeGetItem.call(localStorage, key);
                const currentLocalTs = Number(localTs[key]) || 0;

                if (currentLocalVal === null || remoteTs > currentLocalTs) {
                    let finalVal = data.value;
                    if (data.isChunked && data.chunkCount > 0) {
                        finalVal = await readChunkedValue(doc.id, data.chunkCount);
                    }
                    if (typeof finalVal === 'string' && finalVal !== currentLocalVal) {
                        safeLocalSetItem(key, finalVal);
                        setLocalTimestamp(key, remoteTs || Date.now());
                        changedKeys.push(key);
                    } else if (typeof finalVal === 'string') {
                        setLocalTimestamp(key, remoteTs || Date.now());
                    }
                }
            }

            if (isFirstSnapshot) {
                isFirstSnapshot = false;

                // تهيئة لمرة واحدة لحذف حسابات المدرسين القديمة وتصفير الجدول
                if (nativeGetItem.call(localStorage, RESET_FLAG_KEY) !== 'done') {
                    safeLocalSetItem('teachers_boys', '[]');
                    safeLocalSetItem('teachers_girls', '[]');
                    pendingUpserts.set('teachers_boys', '[]');
                    pendingUpserts.set('teachers_girls', '[]');

                    try {
                        const users = JSON.parse(nativeGetItem.call(localStorage, 'users_db') || '[]');
                        if (Array.isArray(users)) {
                            const nonTeachers = users.filter(u => u && u.role !== 'teacher');
                            const nonTeachersStr = JSON.stringify(nonTeachers);
                            safeLocalSetItem('users_db', nonTeachersStr);
                            pendingUpserts.set('users_db', nonTeachersStr);
                        }
                    } catch (e) {}

                    safeLocalSetItem(RESET_FLAG_KEY, 'done');
                    pendingUpserts.set(RESET_FLAG_KEY, 'done');
                    scheduleFlush(200);
                }

                // تصفير لمرة واحدة لجميع إدخالات استمارات الإدارة والماستر شيت والقيود مع اعتماد الأسماء المضافة
                if (nativeGetItem.call(localStorage, RESET_FORMS_RECORDS_FLAG_KEY) !== 'done') {
                    const resetChanged = resetAllFormsAndRecordsKeepNames(true);
                    if (resetChanged.length > 0) {
                        changedKeys.push(...resetChanged);
                    }
                    safeLocalSetItem(RESET_FORMS_RECORDS_FLAG_KEY, 'done');
                    pendingUpserts.set(RESET_FORMS_RECORDS_FLAG_KEY, 'done');
                    scheduleFlush(200);
                }

                // حذف الأسماء الوهمية والدرجات غير المرتبطة بأسماء الطلبة المثبتة ومزامنة التنظيف مع السحابة
                if (nativeGetItem.call(localStorage, CLEAN_DUMMY_STUDENTS_FLAG_KEY) !== 'done') {
                    const cleanChanged = cleanDummyStudentsAndOrphanGrades(true);
                    if (cleanChanged.length > 0) {
                        changedKeys.push(...cleanChanged);
                    }
                    safeLocalSetItem(CLEAN_DUMMY_STUDENTS_FLAG_KEY, 'done');
                    pendingUpserts.set(CLEAN_DUMMY_STUDENTS_FLAG_KEY, 'done');
                    scheduleFlush(200);
                }

                // حذف جميع القيود الدراسية المسجلة ومزامنة الحذف مع السحابة دون المساس بقوائم الأسماء والماستر شيت
                if (nativeGetItem.call(localStorage, CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY) !== 'done') {
                    const clearedRecords = clearAllStudentRecordsOnly(true, remoteKeys);
                    if (clearedRecords.length > 0) {
                        changedKeys.push(...clearedRecords);
                    }
                    safeLocalSetItem(CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY, 'done');
                    setLocalTimestamp(CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY, Date.now());
                    pendingUpserts.set(CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY, 'done');
                    scheduleFlush(200);
                }

                // تصفير شامل لمرة واحدة لجميع البيانات التجريبية (الدرجات، أسماء المدرسين، وجدول الدروس) ومزامنته مع السحابة
                if (nativeGetItem.call(localStorage, RESET_ALL_DEMO_DATA_FLAG_KEY) !== 'done') {
                    const demoResetChanged = resetAllDemoGradesTeachersAndSchedule(true);
                    if (demoResetChanged.length > 0) {
                        changedKeys.push(...demoResetChanged);
                    }
                    safeLocalSetItem(RESET_ALL_DEMO_DATA_FLAG_KEY, 'done');
                    setLocalTimestamp(RESET_ALL_DEMO_DATA_FLAG_KEY, Date.now());
                    pendingUpserts.set(RESET_ALL_DEMO_DATA_FLAG_KEY, 'done');
                    scheduleFlush(200);
                }

                // رفع أي بيانات محلية غير موجودة في السحابة بشكل مجدول وخفيف
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (!isLocalOnlyKey(k) && !remoteKeys.has(k) && !pendingUpserts.has(k)) {
                        const v = nativeGetItem.call(localStorage, k);
                        if (v !== null) {
                            pendingUpserts.set(k, v);
                        }
                    }
                }
                if (pendingUpserts.size > 0) {
                    scheduleFlush(500);
                }
            }

            if (changedKeys.length > 0) {
                window.dispatchEvent(new CustomEvent('cloudDataSynced', { detail: { keys: changedKeys } }));
                setSyncStatus('has-update', 'وصلت بيانات جديدة ↻ اضغط للتحديث', () => location.reload());
                return;
            }

            if (!isFlushing && pendingUpserts.size === 0 && pendingDeletes.size === 0) {
                setSyncStatus('synced', 'متصل بالسحابة ✓');
            }
        }, (err) => {
            console.warn('Firestore snapshot error:', err);
            const msg = String(err && (err.code || err.message || '')).toLowerCase();
            if (msg.includes('resource-exhausted') || msg.includes('quota')) {
                setSyncStatus('offline', 'الوضع المحلي (انتهى حد السحابة اليومي)');
            } else if (msg.includes('permission-denied') || msg.includes('insufficient permissions')) {
                setSyncStatus('offline', 'الوضع المحلي (يرجى فتح صلاحيات Firestore Rules)');
            } else {
                setSyncStatus('offline', 'تعذر الاتصال بالسحابة ↻ اضغط للمحاولة', () => startCloudListener());
                reconnectTimer = setTimeout(() => {
                    startCloudListener();
                }, reconnectDelayMs);
                reconnectDelayMs = Math.min(reconnectDelayMs * 2, 30000);
            }
        });
    }

    startCloudListener();

    window.addEventListener('online', () => {
        startCloudListener();
        if (pendingUpserts.size > 0 || pendingDeletes.size > 0) {
            flushQueue();
        }
    });
    window.addEventListener('offline', () => {
        setSyncStatus('offline', 'الوضع المحلي (لا يوجد إنترنت)');
    });

    window.addEventListener('pagehide', () => {
        persistLocalTimestamps();
        if (pendingUpserts.size > 0 || pendingDeletes.size > 0) {
            flushQueue();
        }
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            persistLocalTimestamps();
            if (pendingUpserts.size > 0 || pendingDeletes.size > 0) {
                flushQueue();
            }
        }
    });

    window.firebaseSync = {
        pushAllLocal: function () {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!isLocalOnlyKey(k)) {
                    const v = nativeGetItem.call(localStorage, k);
                    if (v !== null) pendingUpserts.set(k, v);
                }
            }
            scheduleFlush(100);
        }
    };
})();

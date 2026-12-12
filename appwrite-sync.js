/**
 * Appwrite Cloud Databases & Realtime Sync Layer (Non-Blocking & Debounced)
 * مزامنة سحابية سريعة في الخلفية عبر Appwrite بدون أي تجميد للشاشة
 */
(function () {
    'use strict';

    // إعدادات مشروع Appwrite
    const appwriteConfig = {
        endpoint: "https://fra.cloud.appwrite.io/v1",
        projectId: "6b1b0c6a00354d97d2ed",
        databaseId: "boys_db",
        collectionId: "app_store",
        chunksCollectionId: "app_store_chunks"
    };

    const META_TS_KEY = '__fb_meta_ts__';
    const RESET_FLAG_KEY = 'reset_teachers_schedule_2026_11_13_v1';
    const RESET_FORMS_RECORDS_FLAG_KEY = 'reset_all_forms_records_keep_names_2026_11_19_v2';
    const CLEAN_DUMMY_STUDENTS_FLAG_KEY = 'clean_dummy_students_and_orphan_grades_2026_11_29_v2';
    const CLEAR_ALL_STUDENT_RECORDS_FLAG_KEY = 'clear_all_student_records_2026_12_01_v1';
    const LOCAL_CLEAR_STUDENT_RECORDS_FLAG_KEY = '__fb_local_clear_all_student_records_2026_12_01_v1';
    const RESET_ALL_DEMO_DATA_FLAG_KEY = 'reset_all_demo_data_2026_12_10_v1';
    const LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY = '__fb_local_reset_all_demo_data_2026_12_10_v1';
    const CHUNK_CHAR_LIMIT = 55000;
    const CLIENT_ID = 'c_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now();

    const LOCAL_ONLY_KEYS = new Set([
        'current_user',
        META_TS_KEY
    ]);

    function isLocalOnlyKey(key) {
        if (!key) return true;
        if (LOCAL_ONLY_KEYS.has(key)) return true;
        if (key.startsWith('girls_app__')) return true;
        if (key.startsWith('__fb_')) return true;
        if (key.startsWith('firestore_')) return true;
        if (key.startsWith('firebase')) return true;
        if (key.endsWith('_roster_v2026_1')) return true;
        return false;
    }

    // توليد معرف مستند صالح لـ Appwrite (بحد أقصى 36 حرفاً: أحرف وأرقام و _ فقط ولا يبدأ بـ _)
    function toDocId(key) {
        const str = String(key || '');
        let h1 = 0x811c9dc5;
        let h2 = 0x9e3779b9;
        for (let i = 0; i < str.length; i++) {
            const c = str.charCodeAt(i);
            h1 ^= c;
            h1 = Math.imul(h1, 0x01000193) >>> 0;
            h2 ^= c + i;
            h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
        }
        return `d_${h1.toString(36)}_${h2.toString(36)}_${str.length.toString(36)}`;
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
                if (item.key !== 'institute_activity_logs' && item.key !== META_TS_KEY && !isOtherInstituteHeavyKey(item.key)) {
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
        statusPillEl.innerHTML = '<span class="fb-dot"></span><span class="fb-text">جاري الاتصال بـ Appwrite...</span>';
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
        el.style.cursor = onClick ? 'pointer' : 'default';
    }

    const pendingUpserts = new Map();
    const pendingDeletes = new Set();
    let flushTimer = null;
    let isFlushing = false;
    let isFirstSync = true;
    let client = null;
    let databases = null;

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

    Storage.prototype.setItem = function (key, value) {
        const strVal = String(value);
        if (this === window.localStorage) {
            const prevVal = nativeGetItem.call(this, key);
            safeLocalSetItem(key, strVal);

            if (!isLocalOnlyKey(key) && databases) {
                if (prevVal === strVal) return;
                if (!isFirstSync) {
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
            if (!isLocalOnlyKey(key) && databases) {
                pendingUpserts.delete(key);
                pendingDeletes.add(key);
                scheduleFlush(350);
            }
        }
    };

    // دوال التصفير المحلية قبل التحقق من اتصال السحابة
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

    function resetAllDemoGradesTeachersAndSchedule(pushToCloud) {
        const modifiedKeys = [];
        try {
            const now = Date.now();
            const gradeCleared = resetAllFormsAndRecordsKeepNames(pushToCloud);
            if (gradeCleared.length > 0) {
                modifiedKeys.push(...gradeCleared);
            }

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

    if (nativeGetItem.call(localStorage, LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY) !== 'done') {
        resetAllDemoGradesTeachersAndSchedule(false);
        safeLocalSetItem(LOCAL_RESET_ALL_DEMO_DATA_FLAG_KEY, 'done');
    }

    // التحقق من توفر مكتبة Appwrite وإعدادات المشروع
    if (typeof Appwrite === 'undefined') {
        document.addEventListener('DOMContentLoaded', () => {
            setSyncStatus('offline', 'الوضع المحلي (تعذر تحميل مكتبة Appwrite)', () => location.reload());
        });
        return;
    }

    const isConfigured =
        appwriteConfig.projectId &&
        !appwriteConfig.projectId.startsWith('YOUR_') &&
        appwriteConfig.databaseId &&
        !appwriteConfig.databaseId.startsWith('YOUR_');

    if (!isConfigured) {
        document.addEventListener('DOMContentLoaded', () => {
            setSyncStatus('offline', 'الوضع المحلي (يرجى إضافة معرف مشروع Appwrite)');
        });
        return;
    }

    try {
        client = new Appwrite.Client()
            .setEndpoint(appwriteConfig.endpoint)
            .setProject(appwriteConfig.projectId);
        databases = new Appwrite.Databases(client);
    } catch (err) {
        console.warn('Appwrite init error:', err);
        document.addEventListener('DOMContentLoaded', () => {
            setSyncStatus('error', 'خطأ في تهيئة الاتصال بـ Appwrite');
        });
        return;
    }

    function scheduleFlush(delayMs = 2500) {
        if (flushTimer) clearTimeout(flushTimer);
        flushTimer = setTimeout(flushQueue, delayMs);
    }

    async function upsertDocument(collectionId, docId, data) {
        try {
            return await databases.updateDocument(
                appwriteConfig.databaseId,
                collectionId,
                docId,
                data
            );
        } catch (err) {
            if (err && (err.code === 404 || String(err.type || '').includes('not_found'))) {
                return await databases.createDocument(
                    appwriteConfig.databaseId,
                    collectionId,
                    docId,
                    data
                );
            }
            throw err;
        }
    }

    async function writeKeyToAppwrite(key, value) {
        if (!databases || isLocalOnlyKey(key)) return;
        const docId = toDocId(key);
        const now = Date.now();
        setLocalTimestamp(key, now);

        const strVal = String(value);
        if (strVal.length > CHUNK_CHAR_LIMIT) {
            const totalChunks = Math.ceil(strVal.length / CHUNK_CHAR_LIMIT);
            for (let i = 0; i < totalChunks; i++) {
                const chunkDocId = `${docId}_${i}`;
                await upsertDocument(appwriteConfig.chunksCollectionId, chunkDocId, {
                    data: strVal.slice(i * CHUNK_CHAR_LIMIT, (i + 1) * CHUNK_CHAR_LIMIT),
                    updatedAt: now
                });
            }
            await upsertDocument(appwriteConfig.collectionId, docId, {
                key: key,
                value: '',
                isChunked: true,
                chunkCount: totalChunks,
                updatedAt: now,
                clientId: CLIENT_ID
            });
        } else {
            await upsertDocument(appwriteConfig.collectionId, docId, {
                key: key,
                value: strVal,
                isChunked: false,
                chunkCount: 0,
                updatedAt: now,
                clientId: CLIENT_ID
            });
        }
    }

    async function deleteKeyFromAppwrite(key) {
        if (!databases || isLocalOnlyKey(key)) return;
        const docId = toDocId(key);
        removeLocalTimestamp(key);
        try {
            await databases.deleteDocument(
                appwriteConfig.databaseId,
                appwriteConfig.collectionId,
                docId
            );
        } catch (err) {
            if (!(err && (err.code === 404 || String(err.type || '').includes('not_found')))) {
                throw err;
            }
        }
    }

    async function readChunkedValue(docId, chunkCount) {
        const parts = [];
        for (let i = 0; i < chunkCount; i++) {
            try {
                const doc = await databases.getDocument(
                    appwriteConfig.databaseId,
                    appwriteConfig.chunksCollectionId,
                    `${docId}_${i}`
                );
                parts.push(doc.data || '');
            } catch (e) {
                return null;
            }
        }
        return parts.join('');
    }

    async function flushQueue() {
        if (isFlushing || !databases) return;
        if (pendingUpserts.size === 0 && pendingDeletes.size === 0) return;

        isFlushing = true;
        setSyncStatus('syncing', 'جاري الحفظ في Appwrite...');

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
            for (let i = 0; i < upserts.length; i += 5) {
                const batch = upserts.slice(i, i + 5);
                const results = await Promise.allSettled(batch.map(([key, value]) => writeKeyToAppwrite(key, value)));
                results.forEach((res, idx) => {
                    if (res.status === 'rejected') {
                        const [k, v] = batch[idx];
                        if (!pendingUpserts.has(k)) pendingUpserts.set(k, v);
                    }
                });
            }
            for (let i = 0; i < deletes.length; i += 5) {
                const batch = deletes.slice(i, i + 5);
                const results = await Promise.allSettled(batch.map(key => deleteKeyFromAppwrite(key)));
                results.forEach((res, idx) => {
                    if (res.status === 'rejected') {
                        pendingDeletes.add(batch[idx]);
                    }
                });
            }

            clearTimeout(safetyTimer);
            if (pendingUpserts.size === 0 && pendingDeletes.size === 0) {
                setSyncStatus('synced', 'متصل بالسحابة (Appwrite) ✓');
            } else {
                setSyncStatus('offline', 'بعض البيانات بانتظار الشبكة ↻', () => flushQueue());
            }
        } catch (err) {
            clearTimeout(safetyTimer);
            upserts.forEach(([k, v]) => {
                if (!pendingUpserts.has(k)) pendingUpserts.set(k, v);
            });
            deletes.forEach(k => pendingDeletes.add(k));
            console.warn('Appwrite flush error:', err);
            setSyncStatus('offline', 'تم الحفظ محلياً (بانتظار الشبكة) ↻', () => flushQueue());
        } finally {
            isFlushing = false;
            if (pendingUpserts.size > 0 || pendingDeletes.size > 0) {
                scheduleFlush(5000);
            }
        }
    }

    async function fetchAllDocuments() {
        const allDocs = [];
        let cursor = null;
        while (true) {
            const queries = [Appwrite.Query.limit(100)];
            if (cursor) {
                queries.push(Appwrite.Query.cursorAfter(cursor));
            }
            const res = await databases.listDocuments(
                appwriteConfig.databaseId,
                appwriteConfig.collectionId,
                queries
            );
            const docs = (res && res.documents) || [];
            allDocs.push(...docs);
            if (docs.length < 100) break;
            cursor = docs[docs.length - 1].$id;
        }
        return allDocs;
    }

    let unsubscribeRealtime = null;
    let reconnectTimer = null;
    let reconnectDelayMs = 4000;

    async function applyRemoteDocument(doc, changedKeys) {
        if (!doc || !doc.key || isLocalOnlyKey(doc.key)) return;
        const key = doc.key;
        if (isOtherInstituteHeavyKey(key)) return;
        if (doc.clientId === CLIENT_ID) return;

        const localTs = getLocalTimestamps();
        const remoteTs = Number(doc.updatedAt) || 0;
        const currentLocalVal = nativeGetItem.call(localStorage, key);
        const currentLocalTs = Number(localTs[key]) || 0;

        if (currentLocalVal === null || remoteTs > currentLocalTs) {
            let finalVal = doc.value;
            if (doc.isChunked && doc.chunkCount > 0) {
                finalVal = await readChunkedValue(doc.$id, doc.chunkCount);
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

    async function startCloudListener() {
        if (!client || !databases) return;
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
        if (unsubscribeRealtime) {
            try { unsubscribeRealtime(); } catch (e) {}
            unsubscribeRealtime = null;
        }

        setSyncStatus('syncing', 'جاري الاتصال بـ Appwrite...');

        try {
            const docs = await fetchAllDocuments();
            reconnectDelayMs = 4000;

            const changedKeys = [];
            const remoteKeys = new Set();

            for (const doc of docs) {
                if (doc && doc.key && !isLocalOnlyKey(doc.key)) {
                    remoteKeys.add(doc.key);
                    await applyRemoteDocument(doc, changedKeys);
                }
            }

            if (isFirstSync) {
                isFirstSync = false;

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

            const channel = `databases.${appwriteConfig.databaseId}.collections.${appwriteConfig.collectionId}.documents`;
            unsubscribeRealtime = client.subscribe(channel, async (response) => {
                if (!response || !response.payload) return;
                const events = response.events || [];
                const doc = response.payload;
                const rtChanged = [];

                const isDelete = events.some(ev => ev.endsWith('.delete'));
                if (isDelete) {
                    const key = doc.key;
                    if (key && !isLocalOnlyKey(key) && !pendingUpserts.has(key)) {
                        if (nativeGetItem.call(localStorage, key) !== null || memoryFallback.has(key)) {
                            nativeRemoveItem.call(localStorage, key);
                            memoryFallback.delete(key);
                            removeLocalTimestamp(key);
                            rtChanged.push(key);
                        }
                    }
                } else {
                    await applyRemoteDocument(doc, rtChanged);
                }

                if (rtChanged.length > 0) {
                    window.dispatchEvent(new CustomEvent('cloudDataSynced', { detail: { keys: rtChanged } }));
                    setSyncStatus('has-update', 'وصلت بيانات جديدة ↻ اضغط للتحديث', () => location.reload());
                }
            });

            if (changedKeys.length > 0) {
                window.dispatchEvent(new CustomEvent('cloudDataSynced', { detail: { keys: changedKeys } }));
                setSyncStatus('has-update', 'وصلت بيانات جديدة ↻ اضغط للتحديث', () => location.reload());
                return;
            }

            if (!isFlushing && pendingUpserts.size === 0 && pendingDeletes.size === 0) {
                setSyncStatus('synced', 'متصل بالسحابة (Appwrite) ✓');
            }
        } catch (err) {
            console.warn('Appwrite sync error:', err);
            const code = err && err.code;
            if (code === 401 || code === 403) {
                setSyncStatus('offline', 'الوضع المحلي (يرجى فتح صلاحيات Collection في Appwrite)', () => startCloudListener());
            } else if (code === 404) {
                setSyncStatus('offline', 'الوضع المحلي (تأكد من Database ID و Collection ID)', () => startCloudListener());
            } else {
                setSyncStatus('offline', 'تعذر الاتصال بـ Appwrite ↻ اضغط للمحاولة', () => startCloudListener());
                reconnectTimer = setTimeout(() => {
                    startCloudListener();
                }, reconnectDelayMs);
                reconnectDelayMs = Math.min(reconnectDelayMs * 2, 30000);
            }
        }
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

    const syncApi = {
        pushAllLocal: function () {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!isLocalOnlyKey(k)) {
                    const v = nativeGetItem.call(localStorage, k);
                    if (v !== null) pendingUpserts.set(k, v);
                }
            }
            scheduleFlush(100);
        },
        reconnect: startCloudListener
    };

    window.appwriteSync = syncApi;
    window.firebaseSync = syncApi;
})();

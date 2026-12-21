/**
 * استمارات وماستر شيت السنوات السابقة - معهد الفنون الجميلة للبنين
 * المراحل: الأولى، الثانية، الثالثة
 * السنوات الدراسية: 2023 - 2024 | 2024 - 2025 | 2025 - 2026
 *
 * آلية تعبئة الأسماء التلقائية حسب الدفعات (باعتبار العام الحالي 2026 - 2027):
 * - طلبة المرحلة الرابعة حالياً:
 *     * 2025 - 2026 -> المرحلة الثالثة
 *     * 2024 - 2025 -> المرحلة الثانية
 *     * 2023 - 2024 -> المرحلة الأولى
 * - طلبة المرحلة الثالثة حالياً:
 *     * 2025 - 2026 -> المرحلة الثانية
 *     * 2024 - 2025 -> المرحلة الأولى
 * - طلبة المرحلة الثانية حالياً:
 *     * 2025 - 2026 -> المرحلة الأولى
 * - طلبة المرحلة الخامسة حالياً (إن وجدوا):
 *     * 2024 - 2025 -> المرحلة الثالثة
 *     * 2023 - 2024 -> المرحلة الثانية
 */
(function () {
    'use strict';

    const ACADEMIC_YEARS = [
        { slug: '2025-2026', label: '2025 - 2026', offset: 1 },
        { slug: '2024-2025', label: '2024 - 2025', offset: 2 },
        { slug: '2023-2024', label: '2023 - 2024', offset: 3 }
    ];

    const ALLOWED_STAGES = ['الأولى', 'الثانية', 'الثالثة'];
    const STAGE_NUM_TO_NAME = {
        1: 'الأولى',
        2: 'الثانية',
        3: 'الثالثة',
        4: 'الرابعة',
        5: 'الخامسة'
    };
    const STAGE_NAME_TO_NUM = {
        'الأولى': 1,
        'الثانية': 2,
        'الثالثة': 3,
        'الرابعة': 4,
        'الخامسة': 5
    };

    const ALL_BRANCHES_LABEL = 'كافة الفروع / عام';
    const ROWS_PER_PAGE = 24;
    const ROSTER_STORAGE_KEY = 'boys_official_rosters_by_dept_stage_v6';

    const GENERAL_STAGE_1 = [
        'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'اللغة الكردية',
        'تاريخ الفنون الجميلة', 'عناصر واسس العمل الفني', 'الموسيقى والإنشاد',
        'التصوير الفوتوغرافي', 'علم النفس التربوي', 'الأشغال اليدوية',
        'التخطيط والألوان والكرافيك', 'الخط العربي والزخرفة', 'فن التمثيل', 'التربية الرياضية'
    ];

    const GENERAL_STAGE_2 = [
        'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'اللغة الكردية',
        'الحاسوب', 'طرائق التدريس العامة', 'الموسيقى والإنشاد', 'التربية الجمالية',
        'النحت والفخار', 'الأشغال اليدوية', 'التخطيط والألوان والكرافيك',
        'الخط العربي والزخرفة', 'المسرح المدرسي', 'المنظور'
    ];

    const PREV_CURRICULUM = {
        'الفنون التشكيلية': {
            branches: {
                'فرع الرسم': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الفن التشكيلي', 'التخطيط', 'الألوان',
                            'الإنشاء ( تصويري )', 'جداريات', 'التشريح'
                        ]
                    }
                },
                'فرع النحت': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الفن التشكيلي', 'التخطيط والألوان والكرافيك',
                            'الإنشاء ( نحتي )', 'جداريات', 'تشريح', 'نحت عملي'
                        ]
                    }
                },
                'فرع الفخار': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الفن التشكيلي', 'التخطيط والألوان والكرافيك',
                            'الجداريات', 'نحت فخاري', 'فخار عملي', 'كيمياء زجاج', 'تصميم'
                        ]
                    }
                },
                'فرع الكرافيك': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الفن التشكيلي', 'التخطيط والألوان والكرافيك',
                            'الألوان', 'كرافيك عملي', 'تصميم'
                        ]
                    }
                }
            }
        },
        'الخط والزخرفة': {
            branches: {
                'فرع الخط العربي': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الخط والزخرفة', 'محاكاة', 'تقنيات مواد',
                            'الخط العربي'
                        ]
                    }
                },
                'فرع الزخرفة': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ الخط والزخرفة', 'محاكاة', 'تقنيات مواد',
                            'فن الزخرفة'
                        ]
                    }
                }
            }
        },
        'الفنون المسرحية': {
            branches: {
                'فرع التمثيل': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ المسرح', 'الإزياء', 'الإضاءة',
                            'مبادئ الإخراج', 'التمثيل', 'الصوت والإلقاء', 'إبتكار وصامت', 'مسرح غنائي وتذوق موسيقي'
                        ]
                    }
                },
                'فرع الإخراج': {
                    stages: {
                        'الأولى': [...GENERAL_STAGE_1],
                        'الثانية': [...GENERAL_STAGE_2],
                        'الثالثة': [
                            'التربية الإسلامية', 'اللغة العربية', 'اللغة الإنكليزية', 'الحاسوب التخصصي',
                            'طرائق تدريس التربية الفنية', 'تاريخ المسرح', 'الإزياء', 'الإضاءة',
                            'مبادئ الإخراج', 'التمثيل', 'الإخراج', 'الصوت والإلقاء', 'إبتكار وصامت', 'مسرح غنائي وتذوق موسيقي'
                        ]
                    }
                }
            }
        }
    };

    // الحالة النشطة الحالية
    let activeViewMode = 'forms'; // 'forms' | 'master'
    let activeYear = ACADEMIC_YEARS[0]; // 2025-2026 (أو 2024-2025 أو 2023-2024)
    let activeDept = 'الفنون التشكيلية';
    let activeBranch = 'فرع الرسم';
    let activeStage = 'الثالثة';
    let activeSubject = PREV_CURRICULUM['الفنون التشكيلية'].branches['فرع الرسم'].stages['الثالثة'][0];
    let registeredStudentsCache = [];
    let toastTimer = null;
    let autoMasterSyncTimer = null;

    function normalizeArabic(str) {
        return String(str || '')
            .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
            .replace(/\s+/g, ' ')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .trim();
    }

    function showToast(msg) {
        const el = document.getElementById('prev-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
    }

    function isGeneralStage(stage) {
        return stage === 'الأولى' || stage === 'الثانية';
    }

    function isAllBranchesSelected(branch) {
        return !branch || branch === ALL_BRANCHES_LABEL || branch === 'عام' || branch.includes('كافة');
    }

    function getSubjectsFor(dept, branch, stage) {
        const deptObj = PREV_CURRICULUM[dept];
        if (!deptObj) return [];
        if (isGeneralStage(stage)) {
            return stage === 'الأولى' ? [...GENERAL_STAGE_1] : [...GENERAL_STAGE_2];
        }
        if (deptObj.branches && deptObj.branches[branch] && deptObj.branches[branch].stages[stage]) {
            return [...deptObj.branches[branch].stages[stage]];
        }
        const firstBranch = Object.keys(deptObj.branches || {})[0];
        if (firstBranch && deptObj.branches[firstBranch].stages[stage]) {
            return [...deptObj.branches[firstBranch].stages[stage]];
        }
        return [];
    }

    // مفتاح التخزين لاستمارة المادة
    function buildStorageKey(yearSlug, dept, branch, stage, subject) {
        if (isGeneralStage(stage) && isAllBranchesSelected(branch)) {
            return `prev_marks_boys_${yearSlug}_${dept}_${stage}_${subject}`;
        }
        const brPart = isAllBranchesSelected(branch) ? 'عام' : branch;
        if (isGeneralStage(stage)) {
            return `prev_marks_boys_${yearSlug}_${dept}_${brPart}_${stage}_${subject}`;
        }
        return `prev_marks_boys_${yearSlug}_${dept}_${brPart}_${stage}_${subject}`;
    }

    // مفتاح التخزين للماستر شيت للسنوات السابقة
    function buildMasterStorageKey(yearSlug, dept, branch, stage, round) {
        const brPart = isAllBranchesSelected(branch) ? 'عام' : branch;
        return `prev_master_sheet_boys_${yearSlug}_${dept}_${brPart}_${stage}_${round}`;
    }

    function getCurrentStorageKey() {
        return buildStorageKey(activeYear.slug, activeDept, activeBranch, activeStage, activeSubject);
    }

    function getCurrentTeacherKey() {
        const brKey = isAllBranchesSelected(activeBranch) ? 'عام' : activeBranch;
        return `prev_teacher_boys_${activeYear.slug}_${activeDept}_${brKey}_${activeStage}_${activeSubject}`;
    }

    function getCurrentMasterRound() {
        return document.getElementById('prev-master-round-select')?.value || 'الدور الأول';
    }

    function getCurrentMasterStorageKey() {
        return buildMasterStorageKey(activeYear.slug, activeDept, activeBranch, activeStage, getCurrentMasterRound());
    }

    // =========================================================================
    // محرك الدفعات التلقائي (تحديد المرحلة الحالية المقابلة لكل سنة ومرحلة سابقة)
    // =========================================================================
    function getSourceCurrentStageFor(yearObj, formStage) {
        const stageNum = STAGE_NAME_TO_NUM[formStage] || 1;
        const offset = yearObj ? yearObj.offset : 1;
        const sourceNum = stageNum + offset;
        return STAGE_NUM_TO_NAME[sourceNum] || null; // null إذا تجاوز الخامسة (مثلاً ثالثة 2023-2024)
    }

    function getRosterSlotsFor(dept, branch, targetStage) {
        const cleanDept = String(dept || '').replace(/^قسم\s+/, '').trim();
        const allBr = isAllBranchesSelected(branch);
        const cleanBr = String(branch || '').trim();

        if (targetStage === 'الأولى') return ['الأولى'];
        if (targetStage === 'الثانية') return ['الثانية'];

        if (targetStage === 'الثالثة') {
            if (cleanDept === 'الفنون التشكيلية') {
                if (allBr) return ['الثالثة', 'الثالثة_نحت', 'الثالثة_فخار', 'الثالثة_كرافيك'];
                if (cleanBr.includes('كرافيك')) return ['الثالثة_كرافيك'];
                if (cleanBr.includes('نحت')) return ['الثالثة_نحت'];
                if (cleanBr.includes('فخار')) return ['الثالثة_فخار'];
                return ['الثالثة'];
            }
            if (cleanDept === 'الخط والزخرفة') return ['الثالثة_عام', 'الثالثة'];
            if (cleanDept === 'الفنون المسرحية') {
                if (allBr) return ['الثالثة_تمثيل', 'الثالثة_اخراج'];
                if (cleanBr.includes('إخراج') || cleanBr.includes('اخراج')) return ['الثالثة_اخراج'];
                return ['الثالثة_تمثيل'];
            }
        }

        if (targetStage === 'الرابعة' || targetStage === 'الخامسة') {
            if (cleanDept === 'الفنون التشكيلية') {
                if (allBr) return [`${targetStage}_رسم`, `${targetStage}_نحت`, `${targetStage}_فخار`, `${targetStage}_كرافيك`];
                if (cleanBr.includes('كرافيك')) return [`${targetStage}_كرافيك`];
                if (cleanBr.includes('نحت')) return [`${targetStage}_نحت`];
                if (cleanBr.includes('فخار')) return [`${targetStage}_فخار`];
                return [`${targetStage}_رسم`];
            }
            if (cleanDept === 'الخط والزخرفة') return [targetStage];
            if (cleanDept === 'الفنون المسرحية') {
                if (allBr) return [`${targetStage}_تمثيل`, `${targetStage}_اخراج`];
                if (cleanBr.includes('إخراج') || cleanBr.includes('اخراج')) return [`${targetStage}_اخراج`];
                return [`${targetStage}_تمثيل`];
            }
        }
        return [targetStage];
    }

    function branchMatches(itemBranch, targetBranch) {
        if (isAllBranchesSelected(targetBranch)) return true;
        const a = normalizeArabic(itemBranch).replace(/^فرع\s+/, '').trim();
        const b = normalizeArabic(targetBranch).replace(/^فرع\s+/, '').trim();
        if (!a || a === 'عام' || a.includes('كافه')) return true;
        return a === b || a.includes(b) || b.includes(a);
    }

    // جلب أسماء طلبة الدفعة تلقائياً من جميع مصادر النظام الحالية
    function getCohortStudentsFor(yearObj, dept, branch, formStage) {
        const sourceStage = getSourceCurrentStageFor(yearObj, formStage);
        if (!sourceStage) return { sourceStage: null, students: [] };

        const cleanDept = String(dept || '').replace(/^قسم\s+/, '').trim();
        const resultList = [];
        const seenNorm = new Set();

        const addStudent = (name, regNum) => {
            const cleanName = String(name || '').trim();
            if (!cleanName) return;
            const norm = normalizeArabic(cleanName);
            if (!norm || seenNorm.has(norm)) return;
            seenNorm.add(norm);
            const resolvedReg = resolveStudentRegNumByName(cleanName, regNum);
            resultList.push({ name: cleanName, stuid: resolvedReg || '' });
        };

        // 1. القوائم الرسمية المحفوظة (boys_official_rosters_by_dept_stage_v6)
        try {
            const rawRosters = localStorage.getItem(ROSTER_STORAGE_KEY);
            if (rawRosters) {
                const rostersObj = JSON.parse(rawRosters);
                const deptRosters = rostersObj && rostersObj[cleanDept];
                if (deptRosters) {
                    const slots = getRosterSlotsFor(cleanDept, branch, sourceStage);
                    slots.forEach(slotId => {
                        const list = deptRosters[slotId];
                        if (Array.isArray(list)) {
                            list.forEach(stuName => addStudent(stuName, ''));
                        }
                    });
                }
            }
        } catch (e) {}

        // 2. الماستر شيت الحالي للبنين (master_sheet_boys_*) لنفس القسم والفرع والمرحلة المصدر
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith('master_sheet_boys_')) continue;
            if (!k.includes(`_${sourceStage}_`)) continue;
            if (!k.includes(`_${cleanDept}_`)) continue;
            if (!isAllBranchesSelected(branch) && sourceStage !== 'الأولى' && sourceStage !== 'الثانية') {
                const brClean = branch.replace(/^فرع\s+/, '').trim();
                if (k.includes('_فرع ') && !k.includes(brClean)) continue;
            }
            try {
                const rows = JSON.parse(localStorage.getItem(k) || '[]');
                if (Array.isArray(rows)) {
                    rows.forEach(r => {
                        if (r && r.name && String(r.name).trim()) {
                            if (branchMatches(r.branch, branch)) {
                                addStudent(r.name, r.stuid);
                            }
                        }
                    });
                }
            } catch (e) {}
        }

        // 3. استمارات الإدارة الحالية (marks_boys_*) لنفس القسم والفرع والمرحلة المصدر
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith('marks_boys_')) continue;
            if (!k.includes(`_${sourceStage}_`)) continue;
            if (!k.includes(`_${cleanDept}_`)) continue;
            if (!isAllBranchesSelected(branch) && sourceStage !== 'الأولى' && sourceStage !== 'الثانية') {
                const brClean = branch.replace(/^فرع\s+/, '').trim();
                if (k.includes('_فرع ') && !k.includes(brClean)) continue;
            }
            try {
                const rows = JSON.parse(localStorage.getItem(k) || '[]');
                if (Array.isArray(rows)) {
                    rows.forEach(r => {
                        if (r && r.name && String(r.name).trim()) {
                            addStudent(r.name, r.stuid);
                        }
                    });
                }
            } catch (e) {}
        }

        // 4. فهرس قيود الطلبة (all_student_records_index)
        registeredStudentsCache.forEach(stu => {
            if (!stu || !stu.name) return;
            const stuStage = String(stu.stage || '').replace(/^المرحلة\s+/, '').trim();
            if (stuStage !== sourceStage) return;
            const stuDept = String(stu.dept || '').replace(/^قسم\s+/, '').trim();
            if (stuDept && stuDept !== cleanDept) return;
            if (!isAllBranchesSelected(branch) && sourceStage !== 'الأولى' && sourceStage !== 'الثانية') {
                if (!branchMatches(stu.branch, branch)) return;
            }
            addStudent(stu.name, stu.regNum);
        });

        return { sourceStage, students: resultList };
    }

    function updateCohortBanner() {
        const infoEl = document.getElementById('cohort-info-text');
        const badgeEl = document.getElementById('cohort-count-badge');
        const cohort = getCohortStudentsFor(activeYear, activeDept, activeBranch, activeStage);
        if (infoEl) {
            if (cohort.sourceStage) {
                const brText = isAllBranchesSelected(activeBranch) ? 'كافة الفروع' : activeBranch;
                infoEl.textContent = `طلبة (المرحلة ${cohort.sourceStage}) حالياً في قسم ${activeDept} (${brText}) — كانوا في المرحلة ${activeStage} خلال العام الدراسي ${activeYear.label}`;
            } else {
                infoEl.textContent = `لا توجد دفعة حالية مقابلة تلقائياً (دفعة متخرجة)، يمكنك إدخال أو استيراد الأسماء يدوياً.`;
            }
        }
        if (badgeEl) {
            badgeEl.textContent = `${cohort.students.length} طالب`;
        }
        return cohort;
    }

    // جمع قائمة كافة الطلبة المسجلين في معهد البنين
    function collectRegisteredBoysStudents() {
        const byNormName = new Map();

        const upsert = (name, regNum, dept, branch, stage) => {
            const cleanName = String(name || '').trim();
            if (!cleanName) return;
            const norm = normalizeArabic(cleanName);
            if (!norm) return;
            const cleanReg = String(regNum || '').trim();
            const cleanDept = String(dept || '').replace(/^قسم\s+/, '').trim();
            const cleanBranch = String(branch || '').trim();
            const cleanStage = String(stage || '').replace(/^المرحلة\s+/, '').trim();

            const existing = byNormName.get(norm);
            if (!existing) {
                byNormName.set(norm, {
                    name: cleanName,
                    regNum: cleanReg,
                    dept: cleanDept,
                    branch: cleanBranch,
                    stage: cleanStage
                });
            } else {
                if (cleanReg && (!existing.regNum || /^\d+$/.test(existing.regNum))) {
                    existing.regNum = cleanReg;
                }
                if (cleanDept && !existing.dept) existing.dept = cleanDept;
                if (cleanBranch && cleanBranch !== 'عام' && (!existing.branch || existing.branch === 'عام')) {
                    existing.branch = cleanBranch;
                }
                if (cleanStage && !existing.stage) existing.stage = cleanStage;
            }
        };

        try {
            const indexList = JSON.parse(localStorage.getItem('all_student_records_index') || '[]');
            if (Array.isArray(indexList)) {
                indexList.forEach(item => {
                    if (!item || !item.name) return;
                    const instStr = String(item.institute || '');
                    const regStr = String(item.regNum || '');
                    if (instStr.includes('بنات') || regStr.includes('/ج')) return;
                    upsert(item.name, item.regNum, item.dept, item.branch, item.currentStage || item.stage);
                });
            }
        } catch (e) {}

        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith('record_')) continue;
            try {
                const rec = JSON.parse(localStorage.getItem(k) || '{}');
                if (!rec || !rec.name) continue;
                const instStr = String(rec.institute || '');
                const regStr = String(rec.regNum || '');
                if (instStr.includes('بنات') || regStr.includes('/ج') || rec.gender === 'أنثى') continue;
                upsert(rec.name, rec.regNum, rec.dept, rec.branch, rec.currentStage || rec.stage);
            } catch (e) {}
        }

        // من القوائم الرسمية المحفوظة
        try {
            const rawRosters = localStorage.getItem(ROSTER_STORAGE_KEY);
            if (rawRosters) {
                const rostersObj = JSON.parse(rawRosters);
                Object.keys(rostersObj || {}).forEach(deptName => {
                    const slots = rostersObj[deptName] || {};
                    Object.keys(slots).forEach(slotId => {
                        const list = slots[slotId];
                        if (!Array.isArray(list)) return;
                        const stg = slotId.split('_')[0];
                        let br = 'عام';
                        if (slotId.includes('رسم')) br = 'فرع الرسم';
                        else if (slotId.includes('نحت')) br = 'فرع النحت';
                        else if (slotId.includes('فخار')) br = 'فرع الفخار';
                        else if (slotId.includes('كرافيك')) br = 'فرع الكرافيك';
                        else if (slotId.includes('تمثيل')) br = 'فرع التمثيل';
                        else if (slotId.includes('اخراج')) br = 'فرع الإخراج';
                        else if (slotId === 'الثالثة' && deptName === 'الفنون التشكيلية') br = 'فرع الرسم';
                        list.forEach(stuName => upsert(stuName, '', deptName, br, stg));
                    });
                });
            }
        } catch (e) {}

        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k) continue;
            if (k.startsWith('master_sheet_boys_') || k.startsWith('marks_boys_')) {
                try {
                    const rows = JSON.parse(localStorage.getItem(k) || '[]');
                    if (!Array.isArray(rows)) continue;
                    const parts = k.split('_');
                    const detectedStage = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة'].find(s => k.includes(`_${s}_`)) || '';
                    const detectedDept = ['الفنون التشكيلية', 'الخط والزخرفة', 'الفنون المسرحية'].find(d => k.includes(`_${d}_`)) || '';
                    const detectedBranch = parts.find(p => p.startsWith('فرع ')) || '';
                    rows.forEach(r => {
                        if (!r || !r.name || !String(r.name).trim()) return;
                        upsert(r.name, r.stuid, r.dept || detectedDept, r.branch || detectedBranch, r.stage || detectedStage);
                    });
                } catch (e) {}
            }
        }

        registeredStudentsCache = Array.from(byNormName.values()).sort((a, b) => a.name.localeCompare(b.name, 'ar'));
        populateStudentsDatalist();
        return registeredStudentsCache;
    }

    function populateStudentsDatalist() {
        const dl = document.getElementById('registered-students-datalist');
        if (!dl) return;
        dl.innerHTML = '';
        registeredStudentsCache.forEach(stu => {
            const opt = document.createElement('option');
            opt.value = stu.name;
            if (stu.regNum) opt.label = `${stu.regNum} - ${stu.stage || ''}`;
            dl.appendChild(opt);
        });
    }

    function resolveStudentRegNumByName(name, currentId) {
        const cleanCurrent = String(currentId || '').trim();
        if (cleanCurrent && !/^\d+$/.test(cleanCurrent)) return cleanCurrent;
        const norm = normalizeArabic(name);
        if (!norm) return cleanCurrent;
        const found = registeredStudentsCache.find(s => normalizeArabic(s.name) === norm);
        return (found && found.regNum) ? found.regNum : cleanCurrent;
    }

    function hasStoredGradesForKey(key) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return false;
            const rows = JSON.parse(raw);
            if (!Array.isArray(rows)) return false;
            return rows.some(r => r && (
                (r.f1 !== undefined && String(r.f1).trim() !== '') ||
                (r.h1 !== undefined && String(r.h1).trim() !== '') ||
                (r.f2 !== undefined && String(r.f2).trim() !== '') ||
                (r.finalExam !== undefined && String(r.finalExam).trim() !== '') ||
                (r.makeUp !== undefined && String(r.makeUp).trim() !== '')
            ));
        } catch (e) {
            return false;
        }
    }

    // =========================================================================
    // التبديل بين وضع (استمارات المواد) ووضع (الماستر شيت A3)
    // =========================================================================
    window.switchPrevViewMode = function (mode) {
        activeViewMode = mode === 'master' ? 'master' : 'forms';
        const btnForms = document.getElementById('btn-mode-forms');
        const btnMaster = document.getElementById('btn-mode-master');
        const formCard = document.getElementById('prev-form-card');
        const masterView = document.getElementById('prev-master-view');
        const subjectsBlock = document.getElementById('prev-subjects-control-block');
        const subjectTagWrap = document.getElementById('prev-subject-tag-wrap');
        const formsQuickActions = document.getElementById('prev-forms-quick-actions');

        if (btnForms) btnForms.classList.toggle('active', activeViewMode === 'forms');
        if (btnMaster) btnMaster.classList.toggle('active', activeViewMode === 'master');

        if (activeViewMode === 'master') {
            if (formCard) formCard.style.display = 'none';
            if (masterView) masterView.style.display = 'block';
            if (subjectsBlock) subjectsBlock.style.display = 'none';
            if (subjectTagWrap) subjectTagWrap.style.display = 'none';
            if (formsQuickActions) formsQuickActions.style.display = 'none';
            renderPrevMasterSheet();
        } else {
            if (formCard) formCard.style.display = 'block';
            if (masterView) masterView.style.display = 'none';
            if (subjectsBlock) subjectsBlock.style.display = 'block';
            if (subjectTagWrap) subjectTagWrap.style.display = 'inline-flex';
            if (formsQuickActions) formsQuickActions.style.display = 'flex';
            loadFormMarks();
        }
    };

    function refreshActiveView() {
        updateHeaderAndTags();
        updateCohortBanner();
        if (activeViewMode === 'master') {
            renderPrevMasterSheet();
        } else {
            renderSubjectPills();
            loadFormMarks();
        }
    }

    // =========================================================================
    // بناء أزرار التنقل (السنة، القسم، الفرع، المرحلة، المادة)
    // =========================================================================
    function renderYearPills() {
        const container = document.getElementById('prev-year-list');
        if (!container) return;
        container.innerHTML = '';
        ACADEMIC_YEARS.forEach(yr => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `year-pill-btn ${activeYear.slug === yr.slug ? 'active' : ''}`;
            btn.textContent = `العام الدراسي ${yr.label}`;
            btn.addEventListener('click', () => {
                activeYear = yr;
                renderYearPills();
                refreshActiveView();
            });
            container.appendChild(btn);
        });
    }

    function renderDeptPills() {
        const container = document.getElementById('prev-dept-list');
        if (!container) return;
        container.innerHTML = '';
        Object.keys(PREV_CURRICULUM).forEach(dept => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `dept-pill ${activeDept === dept ? 'active' : ''}`;
            btn.textContent = `قسم ${dept}`;
            btn.addEventListener('click', () => {
                activeDept = dept;
                const branches = Object.keys(PREV_CURRICULUM[dept].branches || {});
                if (!isAllBranchesSelected(activeBranch) && !branches.includes(activeBranch)) {
                    activeBranch = isGeneralStage(activeStage) ? ALL_BRANCHES_LABEL : (branches[0] || ALL_BRANCHES_LABEL);
                }
                ensureValidSubject();
                renderDeptPills();
                renderBranchPills();
                refreshActiveView();
            });
            container.appendChild(btn);
        });
    }

    function renderBranchPills() {
        const block = document.getElementById('prev-branch-control-block');
        const container = document.getElementById('prev-branch-list');
        if (!container) return;
        if (block) block.style.display = 'block';
        container.innerHTML = '';

        const branches = Object.keys((PREV_CURRICULUM[activeDept] && PREV_CURRICULUM[activeDept].branches) || {});
        const branchOptions = isGeneralStage(activeStage)
            ? [ALL_BRANCHES_LABEL, ...branches]
            : [...branches];

        if (!branchOptions.includes(activeBranch)) {
            activeBranch = branchOptions[0] || ALL_BRANCHES_LABEL;
        }

        branchOptions.forEach(br => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `branch-pill ${activeBranch === br ? 'active' : ''}`;
            btn.textContent = br;
            btn.addEventListener('click', () => {
                activeBranch = br;
                ensureValidSubject();
                renderBranchPills();
                refreshActiveView();
            });
            container.appendChild(btn);
        });
    }

    function renderStagePills() {
        const container = document.getElementById('prev-stage-list');
        if (!container) return;
        container.innerHTML = '';
        ALLOWED_STAGES.forEach(stage => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `stage-pill ${activeStage === stage ? 'active' : ''}`;
            btn.textContent = `المرحلة ${stage}`;
            btn.addEventListener('click', () => {
                const prevGeneral = isGeneralStage(activeStage);
                const nextGeneral = isGeneralStage(stage);
                activeStage = stage;
                if (nextGeneral && !prevGeneral) {
                    activeBranch = ALL_BRANCHES_LABEL;
                } else if (!nextGeneral && isAllBranchesSelected(activeBranch)) {
                    const branches = Object.keys((PREV_CURRICULUM[activeDept] && PREV_CURRICULUM[activeDept].branches) || {});
                    activeBranch = branches[0] || ALL_BRANCHES_LABEL;
                }
                ensureValidSubject();
                renderBranchPills();
                renderStagePills();
                refreshActiveView();
            });
            container.appendChild(btn);
        });
    }

    function ensureValidSubject() {
        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        if (subjects.length > 0 && !subjects.includes(activeSubject)) {
            activeSubject = subjects[0];
        }
    }

    function renderSubjectPills() {
        const container = document.getElementById('prev-subject-list');
        if (!container) return;
        container.innerHTML = '';
        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        if (subjects.length > 0 && !subjects.includes(activeSubject)) {
            activeSubject = subjects[0];
        }
        subjects.forEach(sub => {
            const key = buildStorageKey(activeYear.slug, activeDept, activeBranch, activeStage, sub);
            const hasData = hasStoredGradesForKey(key);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `subject-pill ${activeSubject === sub ? 'active' : ''}`;
            btn.innerHTML = hasData
                ? `${sub} <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#10b981;margin-right:6px;" title="توجد درجات مرصودة"></span>`
                : sub;
            btn.addEventListener('click', () => {
                activeSubject = sub;
                renderSubjectPills();
                updateHeaderAndTags();
                loadFormMarks();
            });
            container.appendChild(btn);
        });
    }

    function updateHeaderAndTags() {
        const branchDisplay = isAllBranchesSelected(activeBranch) ? 'عام' : activeBranch;
        const setElText = (id, txt) => {
            const el = document.getElementById(id);
            if (el) el.textContent = txt;
        };
        const setElVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val;
        };

        setElText('prev-year-tag', activeYear.label);
        setElText('prev-dept-tag', activeDept);
        setElText('prev-branch-tag', branchDisplay);
        setElText('prev-stage-tag', `المرحلة ${activeStage}`);
        setElText('prev-subject-tag', activeSubject);

        setElText('prev-form-stage-title', `للمرحلة ${activeStage}`);
        setElText('prev-form-year-title', activeYear.label);
        setElVal('prev-form-dept', activeDept);
        setElVal('prev-form-branch', branchDisplay);
        setElVal('prev-form-subject', activeSubject);

        const teacherVal = localStorage.getItem(getCurrentTeacherKey()) || '';
        setElVal('prev-form-teacher-signature', teacherVal);
    }

    // =========================================================================
    // الوضع 1: استمارة الإدارة للسنوات السابقة (حساب الدرجات وتعبئة الأسماء تلقائياً)
    // =========================================================================
    function updateGradeCellHighlight(element, val) {
        if (!element) return;
        const td = element.tagName === 'TD' ? element : element.closest('td');
        if (!td) return;
        const strVal = String(val !== undefined && val !== null ? val : '').trim();
        if (strVal !== '' && !isNaN(strVal)) {
            const num = parseFloat(strVal);
            if (num <= 49) {
                td.classList.add('grade-failed-cell');
                if (element.tagName === 'INPUT') element.classList.add('grade-failed-cell');
                return;
            }
        }
        td.classList.remove('grade-failed-cell');
        if (element.tagName === 'INPUT') element.classList.remove('grade-failed-cell');
    }

    function calculateRow(tr) {
        const f1Input = tr.querySelector('.f1');
        const h1Input = tr.querySelector('.h1');
        const f2Input = tr.querySelector('.f2');
        const saeiCell = tr.querySelector('.saei');
        const finalExamInput = tr.querySelector('.final-exam');
        const finalGradeCell = tr.querySelector('.final-grade');
        const makeUpInput = tr.querySelector('.make-up');
        const finalMakeupCell = tr.querySelector('.final-makeup');

        const f1Str = f1Input ? f1Input.value.trim() : '';
        const h1Str = h1Input ? h1Input.value.trim() : '';
        const f2Str = f2Input ? f2Input.value.trim() : '';

        const f1 = parseFloat(f1Str) || 0;
        const h1 = parseFloat(h1Str) || 0;
        const f2 = parseFloat(f2Str) || 0;

        const finalExamStr = finalExamInput ? finalExamInput.value.trim() : '';
        const finalExam = parseFloat(finalExamStr) || 0;

        const makeUpStr = makeUpInput ? makeUpInput.value.trim() : '';
        const makeUp = parseFloat(makeUpStr);

        const hasSaeiInput = f1Str !== '' || h1Str !== '' || f2Str !== '';
        const saei = Math.round((f1 + h1 + f2) / 3);
        if (saeiCell) saeiCell.textContent = hasSaeiInput ? saei : '';

        const hasFinalInput = hasSaeiInput || finalExamStr !== '';
        const finalGrade = Math.round((saei + finalExam) / 2);
        if (finalGradeCell) finalGradeCell.textContent = hasFinalInput ? finalGrade : '';

        let finalMakeupVal = '';
        if (makeUpStr !== '' && !isNaN(makeUp)) {
            finalMakeupVal = Math.round((saei + makeUp) / 2);
            if (finalMakeupCell) finalMakeupCell.textContent = finalMakeupVal;
        } else {
            if (finalMakeupCell) finalMakeupCell.textContent = '';
        }

        updateGradeCellHighlight(f1Input, f1Str);
        updateGradeCellHighlight(h1Input, h1Str);
        updateGradeCellHighlight(f2Input, f2Str);
        updateGradeCellHighlight(saeiCell, hasSaeiInput ? saei : '');
        updateGradeCellHighlight(finalExamInput, finalExamStr);
        updateGradeCellHighlight(finalGradeCell, hasFinalInput ? finalGrade : '');
        updateGradeCellHighlight(makeUpInput, makeUpStr);
        updateGradeCellHighlight(finalMakeupCell, finalMakeupVal);
    }

    function createFormRow(index, data = {}) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="col-seq">${index}</td>
            <td class="col-student-id"><input type="text" class="stu-id-input" value="${data.stuid || ''}"></td>
            <td class="col-name"><input type="text" class="stu-name-input" list="registered-students-datalist" value="${data.name || ''}" style="text-align: center;"></td>
            <td class="col-grade"><input type="number" class="calc-input f1" value="${data.f1 || ''}"></td>
            <td class="col-grade"><input type="number" class="calc-input h1" value="${data.h1 || ''}"></td>
            <td class="col-grade"><input type="number" class="calc-input f2" value="${data.f2 || ''}"></td>
            <td class="col-grade calc-result saei" style="font-weight: bold;"></td>
            <td class="col-grade"><input type="number" class="calc-input final-exam" value="${data.finalExam || ''}"></td>
            <td class="col-grade calc-result final-grade" style="font-weight: bold; background-color: #cbd5e1;"></td>
            <td class="col-grade" style="background-color: #e2e8f0;"><input type="number" class="calc-input make-up" value="${data.makeUp || ''}"></td>
            <td class="col-grade calc-result final-makeup" style="font-weight: bold; background-color: #cbd5e1;"></td>
        `;

        const idInput = tr.querySelector('.stu-id-input');
        const nameInput = tr.querySelector('.stu-name-input');
        if (nameInput && idInput) {
            nameInput.addEventListener('change', () => {
                const resolved = resolveStudentRegNumByName(nameInput.value, idInput.value);
                if (resolved && resolved !== idInput.value) {
                    idInput.value = resolved;
                    saveCurrentFormMarks();
                }
            });
        }

        tr.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                calculateRow(tr);
                saveCurrentFormMarks();
            });
        });

        calculateRow(tr);
        return tr;
    }

    function collectRowsFromTable() {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody) return [];
        const rows = [];
        tbody.querySelectorAll('tr').forEach((tr, index) => {
            const inputs = tr.querySelectorAll('input');
            rows.push({
                seq: index + 1,
                stuid: inputs[0] ? inputs[0].value.trim() : '',
                name: inputs[1] ? inputs[1].value.trim() : '',
                f1: inputs[2] ? inputs[2].value.trim() : '',
                h1: inputs[3] ? inputs[3].value.trim() : '',
                f2: inputs[4] ? inputs[4].value.trim() : '',
                saei: tr.querySelector('.saei')?.textContent?.trim() || '',
                finalExam: inputs[5] ? inputs[5].value.trim() : '',
                finalGrade: tr.querySelector('.final-grade')?.textContent?.trim() || '',
                makeUp: inputs[6] ? inputs[6].value.trim() : '',
                finalMakeup: tr.querySelector('.final-makeup')?.textContent?.trim() || ''
            });
        });
        return rows;
    }

    let activityLogTimer = null;
    function saveCurrentFormMarks() {
        const rows = collectRowsFromTable();
        const key = getCurrentStorageKey();
        localStorage.setItem(key, JSON.stringify(rows));

        // مزامنة تلقائية مؤجلة مع الماستر شيت لهذه السنة والفرع والمرحلة
        const syncYear = activeYear;
        const syncDept = activeDept;
        const syncBranch = activeBranch;
        const syncStage = activeStage;
        clearTimeout(autoMasterSyncTimer);
        autoMasterSyncTimer = setTimeout(() => {
            syncPrevMasterFromFormsForContext(syncYear, syncDept, syncBranch, syncStage, 'الدور الأول', true);
            syncPrevMasterFromFormsForContext(syncYear, syncDept, syncBranch, syncStage, 'الدور الثاني', true);
        }, 500);

        if (window.ActivityTracker) {
            clearTimeout(activityLogTimer);
            activityLogTimer = setTimeout(() => {
                ActivityTracker.logActivity(
                    'رصد درجات السنوات السابقة',
                    `قام بحفظ درجات مادة (${activeSubject}) - المرحلة (${activeStage}) - العام الدراسي (${activeYear.label}) - قسم (${activeDept}).`,
                    'grades'
                );
            }, 2500);
        }
    }

    function updateFormCounts() {
        const tbody = document.getElementById('prev-form-tbody');
        const rowsCountEl = document.getElementById('prev-form-rows-count');
        const pagesCountEl = document.getElementById('prev-form-pages-count');
        if (!tbody) return;
        const count = tbody.children.length;
        const pages = Math.max(1, Math.ceil(count / ROWS_PER_PAGE));
        if (rowsCountEl) rowsCountEl.textContent = String(count);
        if (pagesCountEl) {
            let pageText = `${pages} صفحة (${pages * ROWS_PER_PAGE} حقل)`;
            if (pages === 1) pageText = `صفحة واحدة (${ROWS_PER_PAGE} حقل)`;
            else if (pages === 2) pageText = `صفحتان (${2 * ROWS_PER_PAGE} حقل)`;
            else if (pages >= 3 && pages <= 10) pageText = `${pages} صفحات (${pages * ROWS_PER_PAGE} حقل)`;
            pagesCountEl.textContent = pageText;
        }
    }

    function mergeCohortIntoFormRows(existingRows, cohortStudents) {
        const rows = Array.isArray(existingRows) ? existingRows.map((r, i) => ({ ...r, seq: i + 1 })) : [];
        let changed = false;

        // تحديث أرقام القيود للأسماء الموجودة
        rows.forEach(r => {
            if (r && r.name && String(r.name).trim()) {
                const resolved = resolveStudentRegNumByName(r.name, r.stuid);
                if (resolved && resolved !== r.stuid) {
                    r.stuid = resolved;
                    changed = true;
                }
            }
        });

        const existingNorms = new Set(rows.filter(r => r && r.name).map(r => normalizeArabic(r.name)));
        cohortStudents.forEach(stu => {
            const norm = normalizeArabic(stu.name);
            if (!norm || existingNorms.has(norm)) return;
            const emptyIdx = rows.findIndex(r => r && !String(r.name || '').trim() && !String(r.stuid || '').trim());
            if (emptyIdx >= 0) {
                rows[emptyIdx].stuid = stu.stuid || '';
                rows[emptyIdx].name = stu.name;
            } else {
                rows.push({
                    seq: rows.length + 1,
                    stuid: stu.stuid || '',
                    name: stu.name,
                    f1: '', h1: '', f2: '', saei: '',
                    finalExam: '', finalGrade: '', makeUp: '', finalMakeup: ''
                });
            }
            existingNorms.add(norm);
            changed = true;
        });

        // التأكد من وجود مضاعفات 24 صفاً على الأقل
        const minRows = Math.max(ROWS_PER_PAGE, Math.ceil(rows.length / ROWS_PER_PAGE) * ROWS_PER_PAGE);
        while (rows.length < minRows) {
            rows.push({
                seq: rows.length + 1, stuid: '', name: '', f1: '', h1: '', f2: '', saei: '',
                finalExam: '', finalGrade: '', makeUp: '', finalMakeup: ''
            });
        }

        return { rows, changed };
    }

    function loadFormMarks() {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody) return;
        tbody.innerHTML = '';

        const cohort = getCohortStudentsFor(activeYear, activeDept, activeBranch, activeStage);
        const key = getCurrentStorageKey();
        let storedRows = [];

        try {
            const raw = localStorage.getItem(key);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) storedRows = parsed;
            }
        } catch (e) {}

        const { rows, changed } = mergeCohortIntoFormRows(storedRows, cohort.students);
        rows.forEach((r, idx) => {
            tbody.appendChild(createFormRow(idx + 1, r));
        });

        if (changed && cohort.students.length > 0) {
            localStorage.setItem(key, JSON.stringify(rows));
        }

        updateFormCounts();
    }

    window.refreshCohortRosterForCurrentForm = function () {
        collectRegisteredBoysStudents();
        const cohort = updateCohortBanner();
        loadFormMarks();
        showToast(`تم تحديث قائمة الدفعة تلقائياً (${cohort.students.length} طالب)`);
    };

    // =========================================================================
    // الوضع 2: الماستر شيت الرسمي (A3) لكل سنة وقسم وفرع ومرحلة
    // =========================================================================
    function getFinalScoreFromAdminRowForRound(row, round) {
        if (!row) return { val: '', isMakeup: false };
        const clean = v => (v === undefined || v === null) ? '' : String(v).trim();
        const f1Str = clean(row.f1);
        const h1Str = clean(row.h1);
        const f2Str = clean(row.f2);
        const hasSaei = f1Str !== '' || h1Str !== '' || f2Str !== '';
        const saei = clean(row.saei) !== ''
            ? (parseFloat(row.saei) || 0)
            : (hasSaei ? Math.round(((parseFloat(f1Str) || 0) + (parseFloat(h1Str) || 0) + (parseFloat(f2Str) || 0)) / 3) : 0);

        const finalExamStr = clean(row.finalExam);
        const savedFinal = clean(row.finalGrade);
        const makeUpStr = clean(row.makeUp);
        const savedMakeup = clean(row.finalMakeup);

        if (round === 'الدور الثاني' && (makeUpStr !== '' || savedMakeup !== '')) {
            if (makeUpStr !== '' && !isNaN(makeUpStr)) {
                return { val: String(Math.round((saei + parseFloat(makeUpStr)) / 2)), isMakeup: true };
            }
            if (savedMakeup !== '') return { val: savedMakeup, isMakeup: true };
        }

        if (savedFinal !== '') return { val: savedFinal, isMakeup: false };
        if (finalExamStr !== '' && !isNaN(finalExamStr)) {
            return { val: String(Math.round((saei + parseFloat(finalExamStr)) / 2)), isMakeup: false };
        }
        return { val: '', isMakeup: false };
    }

    function syncPrevMasterFromFormsForContext(yearObj, dept, branch, stage, round, silent = true) {
        const subjects = getSubjectsFor(dept, branch, stage);
        const masterKey = buildMasterStorageKey(yearObj.slug, dept, branch, stage, round);
        const cohort = getCohortStudentsFor(yearObj, dept, branch, stage);

        let existingRows = [];
        try {
            const raw = localStorage.getItem(masterKey);
            if (raw) existingRows = JSON.parse(raw) || [];
        } catch (e) { existingRows = []; }

        const rowByNorm = new Map();
        const orderedRows = [];

        const ensureRow = (name, stuid) => {
            const cleanName = String(name || '').trim();
            if (!cleanName) return null;
            const norm = normalizeArabic(cleanName);
            if (!norm) return null;
            if (!rowByNorm.has(norm)) {
                const newRow = {
                    stuid: resolveStudentRegNumByName(cleanName, stuid),
                    name: cleanName,
                    stage: stage,
                    dept: dept,
                    branch: isAllBranchesSelected(branch) ? 'عام' : branch,
                    grades: new Array(subjects.length).fill(''),
                    makeupFlags: new Array(subjects.length).fill(false),
                    rank: '',
                    notes: ''
                };
                rowByNorm.set(norm, newRow);
                orderedRows.push(newRow);
            } else if (stuid && !rowByNorm.get(norm).stuid) {
                rowByNorm.get(norm).stuid = resolveStudentRegNumByName(cleanName, stuid);
            }
            return rowByNorm.get(norm);
        };

        // 1. الإبقاء على الصفوف الموجودة مسبقاً في الماستر شيت
        existingRows.forEach(r => {
            if (!r || !r.name || !String(r.name).trim()) return;
            const target = ensureRow(r.name, r.stuid);
            if (!target) return;
            if (Array.isArray(r.grades)) {
                subjects.forEach((_, idx) => {
                    if (r.grades[idx] !== undefined && String(r.grades[idx]).trim() !== '') {
                        target.grades[idx] = String(r.grades[idx]).trim();
                    }
                });
            }
            if (Array.isArray(r.makeupFlags)) {
                subjects.forEach((_, idx) => {
                    if (r.makeupFlags[idx]) target.makeupFlags[idx] = true;
                });
            }
            if (r.rank) target.rank = r.rank;
            if (r.notes) target.notes = r.notes;
        });

        // 2. إضافة طلبة الدفعة تلقائياً إن لم يكونوا موجودين
        cohort.students.forEach(stu => ensureRow(stu.name, stu.stuid));

        // 3. سحب الدرجات من استمارات المواد لهذه السنة والقسم والفرع والمرحلة
        let syncedCount = 0;
        subjects.forEach((sub, sIdx) => {
            const candidateKeys = [
                buildStorageKey(yearObj.slug, dept, branch, stage, sub)
            ];
            // للمرحلة الأولى والثانية قد تكون الدرجات مرصودة على مستوى القسم العام أيضاً
            if (isGeneralStage(stage) && !isAllBranchesSelected(branch)) {
                candidateKeys.push(buildStorageKey(yearObj.slug, dept, ALL_BRANCHES_LABEL, stage, sub));
            }
            candidateKeys.forEach(formKey => {
                const rawForm = localStorage.getItem(formKey);
                if (!rawForm) return;
                try {
                    const formRows = JSON.parse(rawForm);
                    if (!Array.isArray(formRows)) return;
                    formRows.forEach(fr => {
                        if (!fr || !fr.name || !String(fr.name).trim()) return;
                        // إذا كان الفرع محدد والدفعة موجودة، نأخذ كل الطلبة المسجلين في الاستمارة المطابقة
                        const target = ensureRow(fr.name, fr.stuid);
                        if (!target) return;
                        const { val, isMakeup } = getFinalScoreFromAdminRowForRound(fr, round);
                        if (val !== '') {
                            target.grades[sIdx] = val;
                            target.makeupFlags[sIdx] = isMakeup;
                            syncedCount++;
                        }
                    });
                } catch (e) {}
            });
        });

        localStorage.setItem(masterKey, JSON.stringify(orderedRows));
        if (!silent) {
            showToast(`تمت مزامنة (${syncedCount}) درجة من استمارات المواد إلى الماستر شيت (${yearObj.label})`);
        }
        return orderedRows;
    }

    function calculatePrevMasterRow(tr, subCount) {
        if (!tr) return;
        const inputs = tr.querySelectorAll('.master-grade-input');
        let sum = 0;
        let count = 0;
        let failedCount = 0;
        let hasAny = false;

        inputs.forEach(inp => {
            const val = inp.value.trim();
            const td = inp.closest('td');
            if (val !== '' && !isNaN(val)) {
                hasAny = true;
                const num = parseFloat(val);
                sum += num;
                count++;
                if (num < 50) {
                    failedCount++;
                    if (td) td.classList.add('grade-failed-cell');
                } else {
                    if (td) td.classList.remove('grade-failed-cell');
                }
            } else {
                if (td) td.classList.remove('grade-failed-cell');
            }
        });

        const totalCell = tr.querySelector('.master-col-total');
        const avgCell = tr.querySelector('.master-col-avg');
        const rankInp = tr.querySelector('.master-rank-input');

        if (hasAny && count > 0) {
            if (totalCell) totalCell.textContent = sum;
            if (avgCell) avgCell.textContent = (sum / (subCount || count)).toFixed(1);
            if (rankInp && (!rankInp.value || rankInp.getAttribute('data-auto') === 'true')) {
                if (failedCount === 0) rankInp.value = 'ناجح';
                else if (failedCount <= 2) rankInp.value = `مكمل (${failedCount})`;
                else rankInp.value = 'راسب';
                rankInp.setAttribute('data-auto', 'true');
            }
        } else {
            if (totalCell) totalCell.textContent = '-';
            if (avgCell) avgCell.textContent = '-';
        }
    }

    function calculatePrevMasterSummary() {
        const tbody = document.getElementById('prev-master-tbody');
        if (!tbody) return;
        let total = 0, passed = 0, makeup = 0, failed = 0;

        tbody.querySelectorAll('tr').forEach(tr => {
            const nameVal = tr.querySelector('.master-stuname')?.value.trim() || '';
            const gradeInputs = Array.from(tr.querySelectorAll('.master-grade-input'));
            const numericGrades = gradeInputs.map(i => i.value.trim()).filter(v => v !== '' && !isNaN(v));
            if (!nameVal && numericGrades.length === 0) return;
            if (numericGrades.length === 0) return;

            total++;
            const fCount = numericGrades.filter(v => parseFloat(v) < 50).length;
            if (fCount === 0) passed++;
            else if (fCount <= 2) makeup++;
            else failed++;
        });

        const setTxt = (cls, val) => {
            const el = document.querySelector(`#prev-master-tfoot .${cls}`);
            if (el) el.textContent = String(val);
        };
        setTxt('master-summary-total-count', total);
        setTxt('master-summary-passed-count', passed);
        setTxt('master-summary-makeup-count', makeup);
        setTxt('master-summary-failed-count', failed);
        const rate = total > 0 ? Math.round((passed / total) * 100) : 0;
        setTxt('master-summary-pass-rate', `${rate}%`);
    }

    function createPrevMasterRow(index, subjects, rowData = {}) {
        const tr = document.createElement('tr');
        const grades = Array.isArray(rowData.grades) ? rowData.grades : [];
        const makeupFlags = Array.isArray(rowData.makeupFlags) ? rowData.makeupFlags : [];
        const resolvedId = resolveStudentRegNumByName(rowData.name, rowData.stuid);
        const hasStu = Boolean((rowData.name && String(rowData.name).trim()) || resolvedId);

        let gradesHtml = '';
        subjects.forEach((sub, sIdx) => {
            const val = (grades[sIdx] !== undefined && grades[sIdx] !== null) ? String(grades[sIdx]).trim() : '';
            const isFailed = val !== '' && !isNaN(val) && parseFloat(val) < 50;
            const isMakeup = Boolean(makeupFlags[sIdx]);
            gradesHtml += `
                <td class="${isFailed ? 'grade-failed-cell' : ''}" style="padding: 0;" title="${isMakeup ? sub + ' (دور ثاني)' : sub}">
                    <input type="text" class="master-grade-input master-cell-input"
                        data-subject-idx="${sIdx}"
                        data-subject-name="${sub}"
                        value="${val}"
                        maxlength="3"
                        style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;">
                </td>
            `;
        });

        tr.innerHTML = `
            <td style="font-weight: bold; background-color: #f8fafc;">${index}</td>
            <td style="padding: 0;">
                <input type="text" class="master-stuid master-cell-input" value="${resolvedId || ''}" placeholder="رقم الطالب" style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;">
            </td>
            <td style="padding: 0 4px;">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 100%; height: 100%;">
                    <input type="text" class="master-stuname master-cell-input" list="registered-students-datalist" value="${rowData.name || ''}" placeholder="اسم الطالب الثلاثي" style="text-align: right; flex: 1; min-width: 0; height: 100%; border: none; font-weight: bold; background: transparent;">
                    <button type="button" class="no-print" onclick="openStudentRecordFromPrevMaster(this)" title="فتح سجل قيد الطالب (A3)" style="display: ${hasStu ? 'inline-flex' : 'none'}; align-items: center; padding: 1px 5px; font-size: 7.5pt; font-weight: bold; color: #0369a1; background: #e0f2fe; border: 1px solid #7dd3fc; border-radius: 4px; cursor: pointer; white-space: nowrap; flex-shrink: 0;">قيد A3</button>
                </div>
            </td>
            <td style="font-size: 8.5pt; font-weight: bold; background-color: #f8fafc;">${activeStage}</td>
            <td style="font-size: 8.5pt; font-weight: bold; background-color: #f8fafc;">${activeDept}</td>
            ${gradesHtml}
            <td class="master-col-total" style="font-weight: bold; background-color: #f1f5f9;">-</td>
            <td class="master-col-avg" style="font-weight: bold; background-color: #f1f5f9;">-</td>
            <td class="master-col-rank" style="font-weight: bold; font-size: 8.5pt; background-color: #f1f5f9;">
                <input type="text" class="master-rank-input master-cell-input" value="${rowData.rank || ''}" placeholder="النتيجة" style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;">
            </td>
            <td style="padding: 0;">
                <input type="text" class="master-notes-input master-cell-input" value="${rowData.notes || ''}" placeholder="..." style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; font-size: 8pt; color: #0f172a; background: transparent;">
            </td>
        `;

        const nameInp = tr.querySelector('.master-stuname');
        const idInp = tr.querySelector('.master-stuid');
        if (nameInp && idInp) {
            nameInp.addEventListener('change', () => {
                const resolved = resolveStudentRegNumByName(nameInp.value, idInp.value);
                if (resolved && resolved !== idInp.value) idInp.value = resolved;
                window.savePrevMasterSheet(false);
            });
        }

        const rankInp = tr.querySelector('.master-rank-input');
        if (rankInp) {
            rankInp.addEventListener('input', () => {
                rankInp.setAttribute('data-auto', 'false');
                window.savePrevMasterSheet(false);
            });
        }

        tr.querySelectorAll('.master-grade-input, .master-stuid, .master-stuname, .master-notes-input').forEach(inp => {
            inp.addEventListener('input', () => {
                calculatePrevMasterRow(tr, subjects.length);
                calculatePrevMasterSummary();
                window.savePrevMasterSheet(false);
            });
        });

        calculatePrevMasterRow(tr, subjects.length);
        return tr;
    }

    window.renderPrevMasterSheet = function () {
        const container = document.getElementById('prev-master-sheet-container');
        if (!container) return;

        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        const round = getCurrentMasterRound();
        const branchDisplay = isAllBranchesSelected(activeBranch) ? 'كافة الفروع / عام' : activeBranch;

        // سحب ومزامنة الدفعة ودرجات المواد تلقائياً قبل العرض
        const rows = syncPrevMasterFromFormsForContext(activeYear, activeDept, activeBranch, activeStage, round, true);

        container.innerHTML = `
            <div class="master-sheet-card" style="box-shadow: none; padding: 8px;">
                <div class="master-sheet-header">
                    <div class="master-header-right">
                        <p>الجمهورية العراقية</p>
                        <p>وزارة التربيـــــــــــــــــة</p>
                        <p>المديرية العامة لإعداد المعلمين والتدريب والتطوير التربوي</p>
                        <p style="font-weight: 800; color: #0369a1;">معهد الفنون الجميلة للبنين - المثنى</p>
                    </div>
                    <div class="master-header-center">
                        <div class="master-header-title">اســـــتمارة درجــــــــات الماستر شيت الرسمية</div>
                        <div class="master-header-year">للعـــــام الدراسي ${activeYear.label} (${round})</div>
                    </div>
                    <div class="master-header-left">
                        <div class="master-header-info-row">
                            <span class="master-header-label">القسم :</span>
                            <span class="master-header-dept-val">${activeDept}</span>
                        </div>
                        <div class="master-header-info-row">
                            <span class="master-header-label">الفرع :</span>
                            <span class="master-header-branch-val">${branchDisplay}</span>
                        </div>
                        <div class="master-header-info-row">
                            <span class="master-header-label">المرحلة:</span>
                            <span class="master-header-stage-val">المرحلة ${activeStage}</span>
                        </div>
                    </div>
                </div>

                <div style="overflow-x: auto;">
                    <table class="master-table" id="prev-master-table">
                        <thead>
                            <tr>
                                <th style="width: 2.5%;">ت</th>
                                <th style="width: 6.5%;">رقم الطالب</th>
                                <th style="width: 16%;">الاسم الثلاثي واللقب</th>
                                <th style="width: 5%;">المرحلة</th>
                                <th style="width: 7.5%;">القسم</th>
                                ${subjects.map(s => `<th class="master-th-vertical">${s}</th>`).join('')}
                                <th class="master-th-vertical col-shaded" style="width: 3.5%;">المجموع</th>
                                <th class="master-th-vertical col-shaded" style="width: 3.5%;">المعدل</th>
                                <th class="master-th-vertical col-shaded" style="width: 4.5%;">النتيجة</th>
                                <th style="width: 5%;">الملاحظات</th>
                            </tr>
                        </thead>
                        <tbody id="prev-master-tbody"></tbody>
                        <tfoot id="prev-master-tfoot">
                            <tr style="background-color: #e2e8f0; font-weight: bold;">
                                <td colspan="5" style="text-align: right; padding-right: 12px;">الإحصائية الرسمية للمرحلة (${activeStage}) - ${activeYear.label}:</td>
                                <td colspan="${subjects.length}" style="text-align: center;">
                                    <span>الممتحنون: <strong class="master-summary-total-count">0</strong></span>
                                    <span style="margin: 0 10px;">|</span>
                                    <span>الناجحون: <strong class="master-summary-passed-count" style="color:#16a34a;">0</strong></span>
                                    <span style="margin: 0 10px;">|</span>
                                    <span>المكملون: <strong class="master-summary-makeup-count" style="color:#d97706;">0</strong></span>
                                    <span style="margin: 0 10px;">|</span>
                                    <span>الراسبون: <strong class="master-summary-failed-count" style="color:#dc2626;">0</strong></span>
                                </td>
                                <td colspan="2" style="text-align: center;">نسبة النجاح: <strong class="master-summary-pass-rate">0%</strong></td>
                                <td colspan="2"></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="form-signatures" style="margin-top: 22px;">
                    <div style="text-align: center;">
                        <div>رئيس اللجنة الامتحانية</div>
                        <div style="margin-top: 10px;">............................</div>
                    </div>
                    <div style="text-align: center;">
                        <div>مدير المعهد</div>
                        <div style="margin-top: 8px; font-weight: bold;">م. علي ناجح عبد الزهرة</div>
                    </div>
                </div>
            </div>
        `;

        const tbody = document.getElementById('prev-master-tbody');
        const totalRows = Math.max(rows.length, 15);
        for (let i = 0; i < totalRows; i++) {
            tbody.appendChild(createPrevMasterRow(i + 1, subjects, rows[i] || {}));
        }
        calculatePrevMasterSummary();
    };

    window.savePrevMasterSheet = function (showNotice = true) {
        const tbody = document.getElementById('prev-master-tbody');
        if (!tbody) return;
        const rows = [];
        tbody.querySelectorAll('tr').forEach(tr => {
            const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
            const name = tr.querySelector('.master-stuname')?.value.trim() || '';
            const grades = Array.from(tr.querySelectorAll('.master-grade-input')).map(i => i.value.trim());
            const rank = tr.querySelector('.master-rank-input')?.value.trim() || '';
            const notes = tr.querySelector('.master-notes-input')?.value.trim() || '';
            if (name || stuid || grades.some(g => g !== '')) {
                rows.push({
                    stuid,
                    name,
                    stage: activeStage,
                    dept: activeDept,
                    branch: isAllBranchesSelected(activeBranch) ? 'عام' : activeBranch,
                    grades,
                    rank,
                    notes
                });
            }
        });
        localStorage.setItem(getCurrentMasterStorageKey(), JSON.stringify(rows));
        if (showNotice) {
            showToast(`تم حفظ الماستر شيت (${activeYear.label} - المرحلة ${activeStage}) ومزامنته مع قيود الطلبة`);
        }
    };

    window.syncPrevMasterFromForms = function (silent = false) {
        syncPrevMasterFromFormsForContext(activeYear, activeDept, activeBranch, activeStage, getCurrentMasterRound(), silent);
        renderPrevMasterSheet();
    };

    window.addPrevMasterRow = function () {
        const tbody = document.getElementById('prev-master-tbody');
        if (!tbody) return;
        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        tbody.appendChild(createPrevMasterRow(tbody.children.length + 1, subjects, {}));
        window.savePrevMasterSheet(false);
    };

    window.deletePrevMasterRow = function () {
        const tbody = document.getElementById('prev-master-tbody');
        if (!tbody || tbody.children.length <= 1) return;
        tbody.removeChild(tbody.lastElementChild);
        calculatePrevMasterSummary();
        window.savePrevMasterSheet(false);
    };

    window.clearPrevMasterSheet = function () {
        if (!confirm(`هل أنت متأكد من تفريغ درجات الماستر شيت للعام (${activeYear.label}) - المرحلة ${activeStage}؟`)) return;
        localStorage.removeItem(getCurrentMasterStorageKey());
        renderPrevMasterSheet();
        showToast('تم تفريغ درجات الماستر شيت وإعادة تحميل أسماء الدفعة');
    };

    window.printPrevMasterSheet = function () {
        document.body.classList.add('print-prev-master');
        const cleanup = () => {
            document.body.classList.remove('print-prev-master');
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        setTimeout(() => {
            window.print();
            setTimeout(cleanup, 2000);
        }, 100);
    };

    window.exportPrevMasterToExcel = function () {
        if (typeof XLSX === 'undefined') {
            alert('مكتبة تصدير الإكسل غير محملة حالياً.');
            return;
        }
        const table = document.getElementById('prev-master-table');
        if (!table) return;

        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        const headerRow = ['ت', 'رقم الطالب', 'الاسم الثلاثي واللقب', 'المرحلة', 'القسم', ...subjects, 'المجموع', 'المعدل', 'النتيجة', 'الملاحظات'];
        const aoa = [
            [`ماستر شيت معهد الفنون الجميلة للبنين - العام الدراسي ${activeYear.label} (${getCurrentMasterRound()})`],
            [`القسم: ${activeDept} | الفرع: ${activeBranch} | المرحلة: ${activeStage}`],
            headerRow
        ];

        const tbody = document.getElementById('prev-master-tbody');
        tbody.querySelectorAll('tr').forEach((tr, idx) => {
            const name = tr.querySelector('.master-stuname')?.value.trim() || '';
            const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
            const grades = Array.from(tr.querySelectorAll('.master-grade-input')).map(i => i.value.trim());
            if (!name && !stuid && !grades.some(Boolean)) return;
            aoa.push([
                idx + 1,
                stuid,
                name,
                activeStage,
                activeDept,
                ...grades,
                tr.querySelector('.master-col-total')?.textContent?.trim() || '',
                tr.querySelector('.master-col-avg')?.textContent?.trim() || '',
                tr.querySelector('.master-rank-input')?.value.trim() || '',
                tr.querySelector('.master-notes-input')?.value.trim() || ''
            ]);
        });

        const ws = XLSX.utils.aoa_to_sheet(aoa);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, `ماستر_${activeStage}`);
        const fileName = `ماستر_شيت_${activeYear.slug}_${activeDept}_${activeStage}.xlsx`;
        XLSX.writeFile(wb, fileName);
        showToast('تم تصدير ملف الإكسل بنجاح');
    };

    window.openStudentRecordFromPrevMaster = function (btn) {
        const tr = btn.closest('tr');
        if (!tr) return;
        const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
        const name = tr.querySelector('.master-stuname')?.value.trim() || '';
        const query = encodeURIComponent(stuid || name);
        window.open(`student-records.html?type=boys&id=${query}`, '_blank');
    };

    // =========================================================================
    // إدارة الحقول والصفحات والطباعة وتعميم القوائم (استمارات المواد)
    // =========================================================================
    window.addPrevFormRow = function () {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody) return;
        const count = tbody.children.length + 1;
        tbody.appendChild(createFormRow(count, {}));
        saveCurrentFormMarks();
        updateFormCounts();
        showToast(`تمت إضافة حقل رقم (${count}) بنجاح`);
    };

    window.addPrevFormPage = function () {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody) return;
        const start = tbody.children.length;
        for (let i = 1; i <= ROWS_PER_PAGE; i++) {
            tbody.appendChild(createFormRow(start + i, {}));
        }
        saveCurrentFormMarks();
        updateFormCounts();
        showToast(`تمت إضافة صفحة جديدة (${ROWS_PER_PAGE} حقل إضافي)`);
    };

    window.addPrevFormCustomRows = function () {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody) return;
        const input = prompt('أدخل عدد الحقول الإضافية التي ترغب في إضافتها:', '5');
        if (input === null) return;
        const count = parseInt(input.trim(), 10);
        if (isNaN(count) || count <= 0) {
            alert('يرجى كتابة رقم صحيح أكبر من الصفر.');
            return;
        }
        if (count > 120) {
            alert('أقصى حد للإضافة في المرة الواحدة هو 120 حقل.');
            return;
        }
        const start = tbody.children.length;
        for (let i = 1; i <= count; i++) {
            tbody.appendChild(createFormRow(start + i, {}));
        }
        saveCurrentFormMarks();
        updateFormCounts();
        showToast(`تمت إضافة (${count}) حقول بنجاح`);
    };

    window.removeLastPrevFormRow = function () {
        const tbody = document.getElementById('prev-form-tbody');
        if (!tbody || tbody.children.length <= 1) {
            alert('يجب أن تحتوي الاستمارة على حقل واحد على الأقل.');
            return;
        }
        const lastRow = tbody.lastElementChild;
        const hasData = Array.from(lastRow.querySelectorAll('input')).some(inp => inp.value.trim() !== '');
        if (hasData && !confirm(`الحقل الأخير رقم (${tbody.children.length}) يحتوي على بيانات، هل ترغب بحذفه؟`)) {
            return;
        }
        tbody.removeChild(lastRow);
        saveCurrentFormMarks();
        updateFormCounts();
        showToast('تم حذف الحقل الأخير');
    };

    window.clearCurrentPrevYearForm = function () {
        if (!confirm(`هل أنت متأكد من تفريغ درجات (${activeSubject}) للمرحلة ${activeStage} - العام الدراسي (${activeYear.label})؟`)) {
            return;
        }
        localStorage.removeItem(getCurrentStorageKey());
        loadFormMarks();
        renderSubjectPills();
        showToast('تم تفريغ الدرجات وإعادة تحميل أسماء الدفعة');
    };

    window.printPrevYearForm = function () {
        window.print();
    };

    function propagateStudentsToSubjects(studentsList) {
        const subjects = getSubjectsFor(activeDept, activeBranch, activeStage);
        if (!studentsList.length || !subjects.length) return 0;

        let updatedSubjectsCount = 0;
        subjects.forEach(sub => {
            const key = buildStorageKey(activeYear.slug, activeDept, activeBranch, activeStage, sub);
            let stored = [];
            try {
                const raw = localStorage.getItem(key);
                if (raw) stored = JSON.parse(raw) || [];
            } catch (e) { stored = []; }

            const { rows, changed } = mergeCohortIntoFormRows(stored, studentsList);
            if (changed || !localStorage.getItem(key)) {
                localStorage.setItem(key, JSON.stringify(rows));
                updatedSubjectsCount++;
            }
        });

        return updatedSubjectsCount;
    }

    window.copyRosterToAllStageSubjects = function () {
        const currentRows = collectRowsFromTable();
        const studentsList = currentRows
            .filter(r => r.name && r.name.trim() !== '')
            .map(r => ({ stuid: r.stuid || '', name: r.name.trim() }));

        if (studentsList.length === 0) {
            alert('لا توجد أسماء طلبة في الاستمارة الحالية لتعميمها.');
            return;
        }

        const count = propagateStudentsToSubjects(studentsList);
        showToast(`تم تعميم (${studentsList.length}) طالب على جميع مواد المرحلة ${activeStage} للعام ${activeYear.label} (تم تحديث ${count} استمارة)`);
    };

    // =========================================================================
    // نافذة استيراد الطلبة المسجلين يدوياً (اختياري للإضافات الاستثنائية)
    // =========================================================================
    window.openImportStudentsModal = function () {
        collectRegisteredBoysStudents();
        const modal = document.getElementById('import-students-modal');
        const deptFilter = document.getElementById('import-dept-filter');
        const stageFilter = document.getElementById('import-stage-filter');
        const sourceStage = getSourceCurrentStageFor(activeYear, activeStage);
        if (deptFilter) deptFilter.value = activeDept;
        if (stageFilter && sourceStage) stageFilter.value = sourceStage;
        if (modal) modal.style.display = 'flex';
        renderImportStudentsList();
    };

    window.closeImportStudentsModal = function () {
        const modal = document.getElementById('import-students-modal');
        if (modal) modal.style.display = 'none';
    };

    window.renderImportStudentsList = function () {
        const listEl = document.getElementById('import-students-list');
        const countEl = document.getElementById('import-count-label');
        const searchVal = normalizeArabic(document.getElementById('import-search-input')?.value || '');
        const stageVal = document.getElementById('import-stage-filter')?.value || 'all';
        const deptVal = document.getElementById('import-dept-filter')?.value || 'all';

        if (!listEl) return;

        const filtered = registeredStudentsCache.filter(stu => {
            if (stageVal !== 'all' && (!stu.stage || !stu.stage.includes(stageVal))) return false;
            if (deptVal !== 'all' && stu.dept && !stu.dept.includes(deptVal)) return false;
            if (searchVal) {
                const hay = `${normalizeArabic(stu.name)} ${normalizeArabic(stu.regNum)}`;
                if (!hay.includes(searchVal)) return false;
            }
            return true;
        });

        if (countEl) countEl.textContent = `عدد الطلبة المطابقين: ${filtered.length}`;

        if (filtered.length === 0) {
            listEl.innerHTML = `<div style="padding: 20px; text-align: center; color: #64748b; font-size: 0.9rem;">لا يوجد طلبة مطابقون للفلتر الحالي. يمكنك تغيير فلتر المرحلة إلى "جميع المراحل الحالية" أو إدخال الأسماء يدوياً في الجدول.</div>`;
            return;
        }

        listEl.innerHTML = filtered.map((stu, idx) => `
            <label class="import-student-item">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" class="import-stu-chk" data-name="${stu.name.replace(/"/g, '&quot;')}" data-reg="${(stu.regNum || '').replace(/"/g, '&quot;')}" checked>
                    <span style="font-weight: 700;">${idx + 1}. ${stu.name}</span>
                </div>
                <span style="font-size: 0.82rem; color: #475569;">
                    ${stu.regNum ? `قيد: ${stu.regNum}` : 'بدون رقم'} ${stu.stage ? `| المرحلة ${stu.stage}` : ''} ${stu.branch && stu.branch !== 'عام' ? `| ${stu.branch}` : ''}
                </span>
            </label>
        `).join('');
    };

    window.toggleSelectAllImport = function (checked) {
        document.querySelectorAll('.import-stu-chk').forEach(chk => {
            chk.checked = checked;
        });
    };

    window.confirmImportSelectedStudents = function () {
        const selected = Array.from(document.querySelectorAll('.import-stu-chk:checked')).map(chk => ({
            name: chk.getAttribute('data-name') || '',
            stuid: chk.getAttribute('data-reg') || ''
        })).filter(s => s.name);

        if (selected.length === 0) {
            alert('يرجى تحديد طالب واحد على الأقل.');
            return;
        }

        const applyAll = document.getElementById('import-apply-all-subjects')?.checked;
        if (applyAll) {
            propagateStudentsToSubjects(selected);
            loadFormMarks();
            showToast(`تم إدراج (${selected.length}) طالب وتعميمهم على جميع مواد المرحلة ${activeStage} للعام ${activeYear.label}`);
        } else {
            const currentRows = collectRowsFromTable();
            const { rows } = mergeCohortIntoFormRows(currentRows, selected);
            localStorage.setItem(getCurrentStorageKey(), JSON.stringify(rows));
            loadFormMarks();
            showToast(`تم إدراج (${selected.length}) طالب في الاستمارة الحالية`);
        }

        closeImportStudentsModal();
    };

    // =========================================================================
    // التهيئة عند التحميل
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        let currentUser = null;
        try {
            const rawUser = localStorage.getItem('current_user') || sessionStorage.getItem('current_user');
            if (rawUser) currentUser = JSON.parse(rawUser);
        } catch (e) {}

        if (!currentUser) {
            window.location.href = 'index.html';
            return;
        }

        const headerUserEl = document.getElementById('header-user');
        if (headerUserEl) headerUserEl.textContent = currentUser.name || currentUser.username || '';

        const teacherSigInput = document.getElementById('prev-form-teacher-signature');
        if (teacherSigInput) {
            teacherSigInput.addEventListener('input', () => {
                localStorage.setItem(getCurrentTeacherKey(), teacherSigInput.value);
            });
        }

        collectRegisteredBoysStudents();
        renderYearPills();
        renderDeptPills();
        renderBranchPills();
        renderStagePills();
        refreshActiveView();

        const modal = document.getElementById('import-students-modal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeImportStudentsModal();
            });
        }
    });

    window.addEventListener('storage', (e) => {
        if (!e.key) return;
        if (e.key === ROSTER_STORAGE_KEY || e.key === 'all_student_records_index' || e.key.startsWith('master_sheet_boys_') || e.key.startsWith('marks_boys_')) {
            collectRegisteredBoysStudents();
            updateCohortBanner();
        }
        if (activeViewMode === 'forms' && e.key === getCurrentStorageKey()) {
            loadFormMarks();
        }
        if (activeViewMode === 'master' && (e.key.startsWith('prev_marks_boys_') || e.key === getCurrentMasterStorageKey())) {
            renderPrevMasterSheet();
        }
        if (e.key.startsWith('prev_marks_boys_')) {
            renderSubjectPills();
        }
    });

    window.addEventListener('cloudDataSynced', (e) => {
        const keys = (e.detail && e.detail.keys) || [];
        if (keys.some(k => k.startsWith('prev_marks_boys_') || k.startsWith('prev_master_sheet_boys_') || k === ROSTER_STORAGE_KEY || k === 'all_student_records_index')) {
            collectRegisteredBoysStudents();
            refreshActiveView();
        }
    });
})();

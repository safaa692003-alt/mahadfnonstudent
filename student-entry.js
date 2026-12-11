/**
 * ==========================================================================
 * سكربت إدارة وتوليد قيود الطلبة والطالبات
 * معهد الفنون الجميلة - وزارة التربية
 * ==========================================================================
 */

// الأقسام والفروع المعتمدة لمعهدي البنين والبنات
const DEPARTMENTS_DATA = {
    "boys": {
        "قسم الفنون التشكيلية": [
            "فرع الرسم",
            "فرع النحت",
            "فرع الفخار",
            "فرع الكرافيك"
        ],
        "قسم الخط العربي والزخرفة": [
            "فرع الخط العربي",
            "فرع الزخرفة"
        ],
        "قسم الفنون المسرحية": [
            "فرع التمثيل",
            "فرع الإخراج",
            "فرع التقنيات المسرحية"
        ],
        "قسم التصميم": [
            "فرع التصميم الكرافيكي",
            "فرع التصميم الداخلي"
        ],
        "قسم الفنون الموسيقية": [
            "فرع الآلات الموسيقية",
            "فرع الإنشاد والمقامات"
        ]
    },
    "girls": {
        "قسم الفنون التشكيلية": [
            "فرع الرسم",
            "فرع النحت",
            "فرع الفخار",
            "فرع الكرافيك"
        ],
        "قسم الخط العربي والزخرفة": [
            "فرع الخط العربي",
            "فرع الزخرفة"
        ],
        "قسم التصميم": [
            "فرع التصميم الداخلي",
            "فرع التصميم الكرافيكي"
        ],
        "قسم الفنون الموسيقية": [
            "فرع الآلات الموسيقية"
        ]
    }
};

let currentInstituteType = "boys"; // 'boys' أو 'girls'
let uploadedPhotoBase64 = "";

function getStudentEntryUserScope() {
    try {
        const u = JSON.parse(localStorage.getItem("current_user") || "null");
        if (u && u.role !== "admin") {
            if (u.institute === "boys") return "boys";
            if (u.institute === "girls") return "girls";
        }
    } catch (e) {}
    return "both";
}

document.addEventListener("DOMContentLoaded", () => {
    initInstituteTypeSwitcher();
    populateDepartments();
    setupPhotoUpload();
    suggestNextRegNumber();
    renderRecentRecordsTable();
});

/**
 * 1. تهيئة محول نوع المعهد (بنين / بنات)
 */
function initInstituteTypeSwitcher() {
    const boysBtn = document.getElementById("btn-type-boys");
    const girlsBtn = document.getElementById("btn-type-girls");
    const userScope = getStudentEntryUserScope();

    if (userScope === "boys") {
        if (girlsBtn) girlsBtn.style.display = "none";
        const genderSelect = document.getElementById("entry-gender");
        if (genderSelect) {
            genderSelect.innerHTML = '<option value="ذكر">ذكر</option>';
            genderSelect.value = "ذكر";
        }
        setInstituteType("boys");
        return;
    } else if (userScope === "girls") {
        if (boysBtn) boysBtn.style.display = "none";
        const genderSelect = document.getElementById("entry-gender");
        if (genderSelect) {
            genderSelect.innerHTML = '<option value="أنثى">أنثى</option>';
            genderSelect.value = "أنثى";
        }
        setInstituteType("girls");
        return;
    }

    if (boysBtn && girlsBtn) {
        boysBtn.addEventListener("click", () => setInstituteType("boys"));
        girlsBtn.addEventListener("click", () => setInstituteType("girls"));
    }

    // دعم تحديد المعهد تلقائياً من الرابط (مثال: ?type=girls أو ?type=boys)
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get("type");
    if (typeParam === "girls" || typeParam === "boys") {
        setInstituteType(typeParam);
    }
}

function setInstituteType(type) {
    const userScope = getStudentEntryUserScope();
    if (userScope === "boys" && type === "girls") {
        alert("عذراً، حساب مدير معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ما يخص معهد الفنون للبنات.");
        type = "boys";
    } else if (userScope === "girls" && type === "boys") {
        alert("عذراً، هذا الحساب مخصص لمعهد الفنون الجميلة للبنات فقط.");
        type = "girls";
    }
    currentInstituteType = type;

    const boysBtn = document.getElementById("btn-type-boys");
    const girlsBtn = document.getElementById("btn-type-girls");
    const banner = document.getElementById("institute-banner");
    const titleEl = document.getElementById("banner-institute-name");
    const genderSelect = document.getElementById("entry-gender");
    const recruitGroup = document.getElementById("group-recruitment-dept");
    const recruitInput = document.getElementById("entry-recruitment-dept");

    if (type === "boys") {
        boysBtn.classList.add("active", "boys");
        girlsBtn.classList.remove("active", "girls");
        if (banner) {
            banner.classList.remove("girls");
            banner.style.borderRightColor = "var(--boys-theme)";
        }
        if (titleEl) titleEl.innerText = "معهد الفنون الجميلة للبنين - استمارة قيد طالب";
        if (genderSelect) genderSelect.value = "ذكر";
        if (recruitGroup) recruitGroup.style.opacity = "1";
        if (recruitInput) {
            if (recruitInput.value === "معفية (إناث)") recruitInput.value = "";
            recruitInput.placeholder = "اسم دائرة التجنيد";
        }
    } else {
        girlsBtn.classList.add("active", "girls");
        boysBtn.classList.remove("active", "boys");
        if (banner) {
            banner.classList.add("girls");
            banner.style.borderRightColor = "var(--girls-theme)";
        }
        if (titleEl) titleEl.innerText = "معهد الفنون الجميلة للبنات - استمارة قيد طالبة";
        if (genderSelect) genderSelect.value = "أنثى";
        if (recruitGroup) recruitGroup.style.opacity = "0.6";
        if (recruitInput) {
            recruitInput.value = "";
            recruitInput.placeholder = "غير مشمولة (إناث)";
        }
    }

    populateDepartments();
    suggestNextRegNumber();
}

/**
 * 2. ملء الأقسام والفروع بحسب المعهد المختار
 */
function populateDepartments() {
    const deptSelect = document.getElementById("entry-dept");
    if (!deptSelect) return;

    const depts = DEPARTMENTS_DATA[currentInstituteType];
    deptSelect.innerHTML = "";

    Object.keys(depts).forEach(deptName => {
        const opt = document.createElement("option");
        opt.value = deptName;
        opt.textContent = deptName;
        deptSelect.appendChild(opt);
    });

    onDeptChanged();
}

window.onDeptChanged = function () {
    const deptSelect = document.getElementById("entry-dept");
    const branchSelect = document.getElementById("entry-branch");
    if (!deptSelect || !branchSelect) return;

    const selectedDept = deptSelect.value;
    const branches = DEPARTMENTS_DATA[currentInstituteType][selectedDept] || [];

    branchSelect.innerHTML = "";
    branches.forEach(bName => {
        const opt = document.createElement("option");
        opt.value = bName;
        opt.textContent = bName;
        branchSelect.appendChild(opt);
    });
};

/**
 * 3. اقتراح رقم تسجيل جديد تلقائياً
 */
function suggestNextRegNumber() {
    const regInput = document.getElementById("entry-reg-num");
    if (!regInput) return;

    try {
        const indexList = JSON.parse(localStorage.getItem("all_student_records_index") || "[]");
        const suffix = currentInstituteType === "boys" ? "/ب" : "/ج";
        
        let maxNum = 0;
        indexList.forEach(item => {
            if (item && item.regNum && item.regNum.endsWith(suffix)) {
                const numPart = parseInt(item.regNum.replace(suffix, ""), 10);
                if (!isNaN(numPart) && numPart > maxNum) {
                    maxNum = numPart;
                }
            }
        });

        regInput.value = maxNum > 0 ? `${maxNum + 1}${suffix}` : "";
    } catch (e) {
        regInput.value = "";
    }
}

/**
 * 4. رفع ومعاينة صورة الطالب التفاعلية
 */
function setupPhotoUpload() {
    const box = document.getElementById("photo-dropzone");
    const fileInput = document.getElementById("entry-photo-input");
    const previewImg = document.getElementById("photo-preview-img");
    const emptyIcon = document.getElementById("photo-empty-icon");
    const clearBtn = document.getElementById("photo-clear-btn");

    if (!box || !fileInput) return;

    box.addEventListener("click", (e) => {
        if (e.target !== clearBtn) {
            fileInput.click();
        }
    });

    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                uploadedPhotoBase64 = evt.target.result;
                if (previewImg) {
                    previewImg.src = uploadedPhotoBase64;
                    previewImg.style.display = "block";
                }
                if (emptyIcon) emptyIcon.style.display = "none";
                if (clearBtn) clearBtn.style.display = "block";
            };
            reader.readAsDataURL(file);
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            uploadedPhotoBase64 = "";
            fileInput.value = "";
            if (previewImg) {
                previewImg.src = "";
                previewImg.style.display = "none";
            }
            if (emptyIcon) emptyIcon.style.display = "block";
            clearBtn.style.display = "none";
        });
    }
}

/**
 * 5. جمع البيانات والتحقق من صحتها وإنشاء القيد الدراسي
 */
function collectStudentRecordObject() {
    const getVal = (id) => (document.getElementById(id)?.value || "").trim();

    const regNum = getVal("entry-reg-num");
    const name = getVal("entry-student-name");
    const dept = getVal("entry-dept");
    const branch = getVal("entry-branch");
    const institute = currentInstituteType === "boys" ? "معهد الفنون الجميلة للبنين" : "معهد الفنون الجميلة للبنات";

    if (!regNum) {
        showToast("يرجى إدخال رقم تسجيل الطالب.", true);
        document.getElementById("entry-reg-num")?.focus();
        return null;
    }

    if (!name) {
        showToast("يرجى إدخال اسم الطالب / الطالبة الرباعي.", true);
        document.getElementById("entry-student-name")?.focus();
        return null;
    }

    const currentStage = getVal("entry-current-stage") || "الصف الأول";
    const acceptedGrade = getVal("entry-accepted-grade") || "";
    const startDate = getVal("entry-start-date");
    const acceptDoc = getVal("entry-accept-doc");
    const transferredFrom = getVal("entry-transferred-from");
    const governorate = getVal("entry-governorate");
    const recruitmentDept = getVal("entry-recruitment-dept");

    const gender = getVal("entry-gender") || (currentInstituteType === "boys" ? "ذكر" : "أنثى");
    const birthdate = getVal("entry-birthdate");
    const birthplace = getVal("entry-birthplace");
    const nationality = getVal("entry-nationality");
    const religion = getVal("entry-religion");

    const studentAddress = getVal("entry-address");
    const guardianHai = getVal("entry-hai");
    const guardianMahalla = getVal("entry-mahalla");
    const guardianZuqaq = getVal("entry-zuqaq");
    const guardianDar = getVal("entry-dar");

    const idDate = getVal("entry-id-date");
    const idRecord = getVal("entry-id-record");
    const idPage = getVal("entry-id-page");
    const idIssuer = getVal("entry-id-issuer");
    const citDate = getVal("entry-cit-date");

    // السنوات والمراحل
    const year1 = getVal("entry-year-1");
    const year2 = getVal("entry-year-2");
    const year7 = getVal("entry-year-3");
    const year8 = getVal("entry-year-4");
    const year9 = getVal("entry-year-5");

    const studentRecord = {
        regNum: regNum,
        name: name,
        institute: institute,
        dept: dept,
        branch: branch,
        currentStage: currentStage,
        acceptedGrade: acceptedGrade,
        startDate: startDate,
        acceptDoc: acceptDoc,
        transferredFrom: transferredFrom,
        governorate: governorate,
        recruitmentDept: recruitmentDept,
        gender: gender,
        birthdate: birthdate,
        birthplace: birthplace,
        nationality: nationality,
        religion: religion,
        studentAddress: studentAddress,
        guardianHai: guardianHai,
        guardianMahalla: guardianMahalla,
        guardianZuqaq: guardianZuqaq,
        guardianDar: guardianDar,
        idDate: idDate,
        idRecord: idRecord,
        idPage: idPage,
        idIssuer: idIssuer,
        citDate: citDate,
        photo: uploadedPhotoBase64,
        stage1: "الأول",
        stage2: "الثاني",
        stage7: "الثالث",
        stage8: "الرابع",
        stage9: "الخامس",
        year1: year1,
        year2: year2,
        year7: year7,
        year8: year8,
        year9: year9,
        col1Grades: {},
        col2Grades: {},
        col7Grades: {},
        col8Grades: {},
        col9Grades: {},
        createdAt: new Date().toLocaleString("ar-IQ")
    };

    return studentRecord;
}

/**
 * 6. حفظ القيد في النظام المحلي (LocalStorage)
 */
window.saveStudentRecord = function (shouldOpenSheet = false) {
    const record = collectStudentRecordObject();
    if (!record) return;

    try {
        const key = `record_${record.regNum}`;
        localStorage.setItem(key, JSON.stringify(record));

        // تحديث الفهرس العام لقيود الطلبة
        let indexList = JSON.parse(localStorage.getItem("all_student_records_index") || "[]");
        const existingIdx = indexList.findIndex(item => item.regNum === record.regNum);
        const recordInfo = {
            key: key,
            regNum: record.regNum,
            name: record.name,
            dept: record.dept,
            branch: record.branch,
            institute: record.institute,
            currentStage: record.currentStage,
            updatedAt: new Date().toLocaleString("ar-IQ")
        };

        if (existingIdx >= 0) {
            indexList[existingIdx] = recordInfo;
        } else {
            indexList.unshift(recordInfo);
        }

        localStorage.setItem("all_student_records_index", JSON.stringify(indexList));

        // ربط القيد الجديد تلقائياً مع الماستر شيت للمعهد والقسم والمرحلة
        try {
            const isGirls = (record.institute && record.institute.includes("بنات")) || (record.regNum && record.regNum.includes("/ج"));
            const inst = isGirls ? "girls" : "boys";
            let cleanDept = String(record.dept || "").replace(/^قسم\s+/, "").trim();
            if (cleanDept.includes("خط")) cleanDept = "الخط والزخرفة";
            if (!cleanDept) cleanDept = "الفنون التشكيلية";

            const rawStage = String(record.currentStage || "الأولى");
            let cleanStage = "الأولى";
            if (rawStage.includes("الثاني") || rawStage.includes("الثانية")) cleanStage = "الثانية";
            else if (rawStage.includes("الثالث") || rawStage.includes("الثالثة")) cleanStage = "الثالثة";
            else if (rawStage.includes("الرابع") || rawStage.includes("الرابعة")) cleanStage = "الرابعة";
            else if (rawStage.includes("الخامس") || rawStage.includes("الخامسة")) cleanStage = "الخامسة";

            const effDept = (inst === "boys" && (cleanStage === "الأولى" || cleanStage === "الثانية"))
                ? (cleanDept === "الفنون المسرحية" ? "الفنون المسرحية" : "الفنون التشكيلية")
                : cleanDept;

            const masterKeys = [`master_sheet_${inst}_${effDept}_${cleanStage}_الدور الأول`];
            if (record.branch && record.branch !== "عام" && cleanStage !== "الأولى" && cleanStage !== "الثانية") {
                masterKeys.unshift(`master_sheet_${inst}_${effDept}_${record.branch}_${cleanStage}_الدور الأول`);
            }

            masterKeys.forEach(mKey => {
                let mRows = [];
                try { mRows = JSON.parse(localStorage.getItem(mKey) || "[]") || []; } catch (e) { mRows = []; }
                const exists = mRows.some(r => r && (r.stuid === record.regNum || (r.name && r.name.trim() === record.name.trim())));
                if (!exists) {
                    mRows.push({
                        stuid: record.regNum,
                        name: record.name,
                        stage: cleanStage,
                        dept: effDept,
                        branch: record.branch || "عام",
                        rank: "",
                        grades: []
                    });
                    localStorage.setItem(mKey, JSON.stringify(mRows));
                }
            });
        } catch (syncErr) {
            console.warn("Could not sync new record to master sheet:", syncErr);
        }

        showToast(`تم إنشاء وحفظ قيد الطالب (${record.name}) وربطه مع الماستر شيت بنجاح!`);
        renderRecentRecordsTable();

        if (shouldOpenSheet) {
            setTimeout(() => {
                window.location.href = `student-records.html?id=${encodeURIComponent(record.regNum)}`;
            }, 800);
        }
    } catch (e) {
        showToast("حدث خطأ أثناء حفظ القيد: " + e.message, true);
    }
};

/**
 * 7. حفظ وفتح في صفحة القيد مباشرة
 */
window.saveAndOpenInA3 = function () {
    saveStudentRecord(true);
};

/**
 * 8. تفريغ الاستمارة لإدخال طالب جديد
 */
window.resetForm = function () {
    if (confirm("هل ترغب بتفريغ حقول الاستمارة لإدخال قيد طالب جديد؟")) {
        const inputs = document.querySelectorAll(".entry-container input, .entry-container textarea");
        inputs.forEach(inp => {
            inp.value = "";
        });

        const clearBtn = document.getElementById("photo-clear-btn");
        if (clearBtn) clearBtn.click();

        suggestNextRegNumber();
        showToast("تم تفريغ الاستمارة بنجاح، يمكنك إدخال بيانات طالب جديد.");
    }
};

/**
 * 9. عرض قائمة القيود المحفوظة حديثاً
 */
function renderRecentRecordsTable() {
    const tbody = document.getElementById("recent-records-tbody");
    const countBadge = document.getElementById("records-total-badge");
    if (!tbody) return;

    try {
        const rawIndexList = JSON.parse(localStorage.getItem("all_student_records_index") || "[]");
        const userScope = getStudentEntryUserScope();
        const indexList = rawIndexList.filter(rec => {
            const isGirls = (rec.institute && rec.institute.includes("بنات")) || (rec.regNum && String(rec.regNum).includes("/ج"));
            if (userScope === "boys") return !isGirls;
            if (userScope === "girls") return isGirls;
            return true;
        });
        if (countBadge) countBadge.innerText = `${indexList.length} قيد مسجل`;

        if (indexList.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #94a3b8; padding: 24px;">لا توجد قيود مسجلة بعد. استخدم الاستمارة أعلاه لإنشاء أول قيد.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";
        indexList.slice(0, 15).forEach((rec, idx) => {
            const tr = document.createElement("tr");
            const isGirls = rec.institute && rec.institute.includes("بنات");
            const tagClass = isGirls ? "girls" : "boys";
            const instituteShort = isGirls ? "معهد البنات" : "معهد البنين";

            tr.innerHTML = `
                <td style="font-weight: bold; color: #0284c7;">${rec.regNum || "---"}</td>
                <td style="font-weight: bold;">${rec.name || "---"}</td>
                <td><span class="table-tag ${tagClass}">${instituteShort}</span></td>
                <td>${rec.dept || "---"}</td>
                <td>${rec.branch || "---"}</td>
                <td style="font-size: 8.5pt; color: #64748b;">${rec.updatedAt || "قيد محفوظ"}</td>
                <td>
                    <div style="display: flex; gap: 6px; justify-content: flex-end;">
                        <a href="student-records.html?id=${encodeURIComponent(rec.regNum)}" class="btn-table-action btn-table-view" target="_blank" title="عرض وطباعة في سجل A3">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                            فتح في A3
                        </a>
                        <button onclick="deleteStudentRecord('${rec.regNum}', '${rec.name}')" class="btn-table-action btn-table-delete" title="حذف القيد">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.warn("Rendering recent records:", e);
    }
}

/**
 * 10. حذف قيد من التخزين
 */
window.deleteStudentRecord = function (regNum, name) {
    if (confirm(`هل أنت متأكد من رغبتك في حذف قيد الطالب (${name || regNum}) من النظام نهائياً؟`)) {
        try {
            localStorage.removeItem(`record_${regNum}`);
            let indexList = JSON.parse(localStorage.getItem("all_student_records_index") || "[]");
            indexList = indexList.filter(item => item.regNum !== regNum);
            localStorage.setItem("all_student_records_index", JSON.stringify(indexList));

            showToast(`تم حذف قيد الطالب (${name || regNum}) بنجاح.`);
            renderRecentRecordsTable();
            suggestNextRegNumber();
        } catch (e) {
            showToast("حدث خطأ أثناء الحذف: " + e.message, true);
        }
    }
};

window.addEventListener("storage", (e) => {
    if (!e.key || e.key === "all_student_records_index" || e.key.startsWith("record_")) {
        renderRecentRecordsTable();
        suggestNextRegNumber();
    }
});

window.addEventListener("cloudDataSynced", (e) => {
    const keys = (e.detail && e.detail.keys) || [];
    if (keys.some(k => k === "all_student_records_index" || k.startsWith("record_"))) {
        renderRecentRecordsTable();
        suggestNextRegNumber();
    }
});

/**
 * 11. إشعار منبثق لطيف
 */
function showToast(message, isError = false) {
    let toast = document.getElementById("app-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "app-toast";
        toast.className = "toast-notice";
        document.body.appendChild(toast);
    }

    toast.innerText = message;
    toast.className = `toast-notice ${isError ? "error" : ""}`;
    setTimeout(() => toast.classList.add("show"), 10);

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3800);
}

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const currentUserJson = localStorage.getItem('current_user');
    if (!currentUserJson) {
        window.location.href = 'index.html';
        return;
    }

    const currentUser = JSON.parse(currentUserJson);
    
    // Check permissions (Only Admin, Director, Assistant can view)
    if (!['admin', 'director', 'assistant'].includes(currentUser.role)) {
        if (currentUser.role === 'teacher') {
            alert('عذراً، لوحة التحكم مخصصة للإدارة فقط. مصرح للمدرس بالدخول إلى استمارة الإدارة والجدول الدراسي فقط.');
            const redirectUrl = (currentUser.institute === 'girls' ? 'girls-institute.html' : 'boys-institute.html') + '#admin-form';
            window.location.href = redirectUrl;
            return;
        }
        alert('ليس لديك صلاحية للوصول إلى لوحة التحكم');
        window.location.href = 'index.html';
        return;
    }

    // Set welcome message
    document.getElementById('welcome-msg').textContent = `أهلاً بك، ${currentUser.name} (${getRoleName(currentUser.role)})`;

    // Logout logic
    document.getElementById('logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('current_user');
        window.location.href = 'index.html';
    });

    // Tab Switching Logic
    // Tab Switching Logic
    const menuUsers = document.getElementById('menu-users');
    const menuTeachers = document.getElementById('menu-teachers');
    const menuTeachersAccounts = document.getElementById('menu-teachers-accounts');
    const menuTracking = document.getElementById('menu-tracking');
    const menuResultsBoys = document.getElementById('menu-results-boys');
    const menuResultsGirls = document.getElementById('menu-results-girls');
    const viewUsers = document.getElementById('users-management-view');
    const viewTeachers = document.getElementById('teachers-management-view');
    const viewTracking = document.getElementById('tracking-management-view');
    const viewResultsBoys = document.getElementById('results-boys-view');
    const viewResultsGirls = document.getElementById('results-girls-view');

    if (currentUser.role === 'admin' || currentUser.role === 'director' || currentUser.role === 'assistant') {
        if (menuTeachers) menuTeachers.style.display = 'block'; // Show teachers tab
        if (menuTeachersAccounts) menuTeachersAccounts.style.display = 'block';
    }

    if (currentUser.role === 'admin' || currentUser.role === 'director' || currentUser.role === 'assistant') {
        if (menuTracking) menuTracking.style.display = 'block'; // Show tracking tab
    }

    const isBoysOnlyUser = (currentUser.role !== 'admin' && currentUser.institute === 'boys');
    const isGirlsOnlyUser = (currentUser.role !== 'admin' && currentUser.institute === 'girls');
    const menuMasterBoys = document.getElementById('menu-master-boys');
    const menuMasterGirls = document.getElementById('menu-master-girls');
    const menuBoysPortal = document.getElementById('menu-boys-portal');
    const menuBoysMail = document.getElementById('menu-boys-mail');
    const menuBoysStudentEntry = document.getElementById('menu-boys-student-entry');
    const menuBoysStudentRecords = document.getElementById('menu-boys-student-records');
    const menuBoysPrevYears = document.getElementById('menu-boys-prev-years');

    // Role/Institute based visibility for results tabs & master sheets
    if (isGirlsOnlyUser) {
        if (menuResultsBoys) menuResultsBoys.style.display = 'none';
        if (menuMasterBoys) menuMasterBoys.style.display = 'none';
        if (menuResultsGirls) menuResultsGirls.style.display = 'block';
        if (menuMasterGirls) menuMasterGirls.style.display = 'block';
    } else if (isBoysOnlyUser) {
        if (menuResultsBoys) menuResultsBoys.style.display = 'block';
        if (menuMasterBoys) menuMasterBoys.style.display = 'block';
        if (menuBoysPortal) menuBoysPortal.style.display = 'block';
        if (menuBoysMail) menuBoysMail.style.display = 'block';
        if (menuBoysStudentEntry) menuBoysStudentEntry.style.display = 'block';
        if (menuBoysStudentRecords) menuBoysStudentRecords.style.display = 'block';
        if (menuBoysPrevYears) menuBoysPrevYears.style.display = 'block';
        if (menuResultsGirls) menuResultsGirls.style.display = 'none';
        if (menuMasterGirls) menuMasterGirls.style.display = 'none';
        if (viewResultsGirls) viewResultsGirls.remove();
        // Update UI labels and filters for Boys Institute only
        const statCardGirls = document.getElementById('stat-card-acc-girls');
        if (statCardGirls) statCardGirls.style.display = 'none';
        const statLabelTotal = document.getElementById('stat-label-acc-total');
        if (statLabelTotal) statLabelTotal.textContent = 'إجمالي مدرسي معهد البنين';
        const accFilterInst = document.getElementById('account-filter-institute');
        if (accFilterInst) {
            accFilterInst.innerHTML = '<option value="boys">معهد البنين فقط</option>';
            accFilterInst.value = 'boys';
            accFilterInst.disabled = true;
        }
        const trackingPageFilter = document.getElementById('tracking-page-filter');
        if (trackingPageFilter) {
            trackingPageFilter.querySelector('option[value="girls"]')?.remove();
        }
        const trackingRoleFilter = document.getElementById('tracking-role-filter');
        if (trackingRoleFilter) {
            trackingRoleFilter.querySelector('option[value="admin"]')?.remove();
        }
    } else {
        if (menuResultsBoys) menuResultsBoys.style.display = 'block';
        if (menuMasterBoys) menuMasterBoys.style.display = 'block';
        if (menuBoysPortal) menuBoysPortal.style.display = 'block';
        if (menuBoysMail) menuBoysMail.style.display = 'block';
        if (menuBoysStudentEntry) menuBoysStudentEntry.style.display = 'block';
        if (menuBoysStudentRecords) menuBoysStudentRecords.style.display = 'block';
        if (menuBoysPrevYears) menuBoysPrevYears.style.display = 'block';
    }

    function switchTeachersSubTab(subTab) {
        const btnProfiles = document.getElementById('subnav-teachers-profiles-btn');
        const btnAccounts = document.getElementById('subnav-teachers-accounts-btn');
        const contProfiles = document.getElementById('teachers-profiles-container');
        const contAccounts = document.getElementById('teachers-accounts-container');

        if (subTab === 'accounts') {
            btnProfiles?.classList.remove('active');
            btnAccounts?.classList.add('active');
            if (contProfiles) contProfiles.style.display = 'none';
            if (contAccounts) contAccounts.style.display = 'block';
            if (typeof renderTeachersAccounts === 'function') {
                renderTeachersAccounts();
            }
        } else {
            btnAccounts?.classList.remove('active');
            btnProfiles?.classList.add('active');
            if (contAccounts) contAccounts.style.display = 'none';
            if (contProfiles) contProfiles.style.display = 'block';
        }
    }

    function switchDashboardTab(target) {
        [menuUsers, menuTeachers, menuTeachersAccounts, menuTracking, menuResultsBoys, menuResultsGirls].forEach(m => {
            if (m) m.querySelector('a')?.classList.remove('active');
        });

        if (viewUsers) viewUsers.style.display = 'none';
        if (viewTeachers) viewTeachers.style.display = 'none';
        if (viewTracking) viewTracking.style.display = 'none';
        if (viewResultsBoys) viewResultsBoys.style.display = 'none';
        if (viewResultsGirls) viewResultsGirls.style.display = 'none';

        if (target === 'users') {
            menuUsers?.querySelector('a')?.classList.add('active');
            if (viewUsers) viewUsers.style.display = 'block';
        } else if (target === 'teachers') {
            menuTeachers?.querySelector('a')?.classList.add('active');
            if (viewTeachers) viewTeachers.style.display = 'block';
            switchTeachersSubTab('profiles');
        } else if (target === 'teachers-accounts') {
            menuTeachersAccounts?.querySelector('a')?.classList.add('active');
            if (viewTeachers) viewTeachers.style.display = 'block';
            switchTeachersSubTab('accounts');
        } else if (target === 'tracking') {
            menuTracking?.querySelector('a')?.classList.add('active');
            if (viewTracking) viewTracking.style.display = 'block';
            if (typeof renderActivityLogs === 'function') {
                renderActivityLogs();
            }
        } else if (target === 'results-boys') {
            menuResultsBoys?.querySelector('a')?.classList.add('active');
            if (viewResultsBoys) viewResultsBoys.style.display = 'block';
            initBoysResultsView();
        } else if (target === 'results-girls') {
            if (isBoysOnlyUser) {
                alert('عذراً، حساب مدير معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ما يخص معهد الفنون للبنات.');
                switchDashboardTab('results-boys');
                return;
            }
            menuResultsGirls?.querySelector('a')?.classList.add('active');
            if (viewResultsGirls) viewResultsGirls.style.display = 'block';
            initGirlsResultsView();
        }
    }

    if (menuUsers) {
        menuUsers.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('users');
        });
    }

    if (menuTeachers) {
        menuTeachers.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('teachers');
        });
    }

    if (menuTeachersAccounts) {
        menuTeachersAccounts.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('teachers-accounts');
        });
    }

    if (menuTracking) {
        menuTracking.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('tracking');
        });
    }

    if (menuResultsBoys) {
        menuResultsBoys.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('results-boys');
        });
    }

    if (menuResultsGirls) {
        menuResultsGirls.addEventListener('click', (e) => {
            e.preventDefault();
            switchDashboardTab('results-girls');
        });
    }

    document.getElementById('subnav-teachers-profiles-btn')?.addEventListener('click', () => switchTeachersSubTab('profiles'));
    document.getElementById('subnav-teachers-accounts-btn')?.addEventListener('click', () => switchTeachersSubTab('accounts'));
    document.getElementById('btn-quick-switch-accounts')?.addEventListener('click', () => switchTeachersSubTab('accounts'));
    document.getElementById('btn-return-teachers-profiles')?.addEventListener('click', () => switchTeachersSubTab('profiles'));

    // Universal Toast Notification
    function showResultToast(msg) {
        const toast = document.getElementById('result-link-toast');
        const toastText = document.getElementById('result-link-toast-text');
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.style.display = 'flex';
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.style.display = 'none';
        }, 3200);
    }

    function fallbackCopyText(text, cb) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try {
            document.execCommand('copy');
            if (cb) cb();
        } catch (err) {
            console.error('Fallback copy failed', err);
        }
        document.body.removeChild(ta);
    }

    function copyTextWithFeedback(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showResultToast(successMsg);
            }).catch(() => {
                fallbackCopyText(text, () => showResultToast(successMsg));
            });
        } else {
            fallbackCopyText(text, () => showResultToast(successMsg));
        }
    }

    function getBaseUrl() {
        const loc = window.location;
        const basePath = loc.pathname.substring(0, loc.pathname.lastIndexOf('/') + 1);
        return loc.origin + basePath;
    }

    // إدارة نتائج معهد البنين المستقلة
    function initBoysResultsView() {
        const boysUrl = getBaseUrl() + 'student-result.html';
        const boysInput = document.getElementById('res-link-boys');
        if (boysInput) boysInput.value = boysUrl;

        // Copy General Boys URL
        const btnCopyBoys = document.getElementById('btn-copy-boys-url');
        if (btnCopyBoys && !btnCopyBoys._attached) {
            btnCopyBoys._attached = true;
            btnCopyBoys.addEventListener('click', () => {
                copyTextWithFeedback(boysUrl, 'تم نسخ رابط نتائج طلبة معهد البنين بنجاح!');
            });
        }

        // Copy Boys Single Student URL
        const btnCopyBoysStu = document.getElementById('btn-copy-boys-stu-url');
        const inputBoysStu = document.getElementById('stu-id-boys-input');
        if (btnCopyBoysStu && !btnCopyBoysStu._attached) {
            btnCopyBoysStu._attached = true;
            btnCopyBoysStu.addEventListener('click', () => {
                const stuId = (inputBoysStu?.value || '').trim();
                if (!stuId) {
                    alert('يرجى إدخال رقم الطالب أولاً.');
                    inputBoysStu?.focus();
                    return;
                }
                const specificUrl = `${boysUrl}?id=${encodeURIComponent(stuId)}`;
                copyTextWithFeedback(specificUrl, `تم نسخ رابط الطالب (${stuId}) بنجاح!`);
            });
        }

        // Copy Boys WhatsApp Broadcast Msg
        const btnCopyBoysMsg = document.getElementById('btn-copy-boys-msg');
        if (btnCopyBoysMsg && !btnCopyBoysMsg._attached) {
            btnCopyBoysMsg._attached = true;
            btnCopyBoysMsg.addEventListener('click', () => {
                const msg = `*إعلان هام - معهد الفنون الجميلة للبنين*\n\nأعزائي الطلبة، تم إعلان النتائج الرسمية عبر البوابة الإلكترونية المستقلة.\nيمكنكم الاستعلام عن النتيجة وإصدار الوثيقة فوراً عبر الرابط التالي:\n${boysUrl}\n\nمع تمنياتنا لجميع طلبتنا الأعزاء بالتوفيق والنجاح.`;
                copyTextWithFeedback(msg, 'تم نسخ صيغة رسالة الواتساب لطلبة البنين!');
            });
        }
    }

    // إدارة نتائج معهد البنات المستقلة
    function initGirlsResultsView() {
        const girlsUrl = getBaseUrl() + 'student-result-girls.html';
        const girlsInput = document.getElementById('res-link-girls');
        if (girlsInput) girlsInput.value = girlsUrl;

        // Copy General Girls URL
        const btnCopyGirls = document.getElementById('btn-copy-girls-url');
        if (btnCopyGirls && !btnCopyGirls._attached) {
            btnCopyGirls._attached = true;
            btnCopyGirls.addEventListener('click', () => {
                copyTextWithFeedback(girlsUrl, 'تم نسخ رابط نتائج طالبات معهد البنات بنجاح!');
            });
        }

        // Copy Girls Single Student URL
        const btnCopyGirlsStu = document.getElementById('btn-copy-girls-stu-url');
        const inputGirlsStu = document.getElementById('stu-id-girls-input');
        if (btnCopyGirlsStu && !btnCopyGirlsStu._attached) {
            btnCopyGirlsStu._attached = true;
            btnCopyGirlsStu.addEventListener('click', () => {
                const stuId = (inputGirlsStu?.value || '').trim();
                if (!stuId) {
                    alert('يرجى إدخال رقم الطالبة أولاً.');
                    inputGirlsStu?.focus();
                    return;
                }
                const specificUrl = `${girlsUrl}?id=${encodeURIComponent(stuId)}`;
                copyTextWithFeedback(specificUrl, `تم نسخ رابط الطالبة (${stuId}) بنجاح!`);
            });
        }

        // Copy Girls WhatsApp Broadcast Msg
        const btnCopyGirlsMsg = document.getElementById('btn-copy-girls-msg');
        if (btnCopyGirlsMsg && !btnCopyGirlsMsg._attached) {
            btnCopyGirlsMsg._attached = true;
            btnCopyGirlsMsg.addEventListener('click', () => {
                const msg = `*إعلان هام - معهد الفنون الجميلة للبنات*\n\nعزيزاتي الطالبات، تم إعلان النتائج الرسمية عبر البوابة الإلكترونية المستقلة.\nيمكنكن الاستعلام عن النتيجة وإصدار الوثيقة فوراً عبر الرابط التالي:\n${girlsUrl}\n\nمع تمنياتنا لجميع طالباتنا العزيزات بالتوفيق والنجاح.`;
                copyTextWithFeedback(msg, 'تم نسخ صيغة رسالة الواتساب لطالبات البنات!');
            });
        }
    }

    // Populate Users Table
    function renderUsers() {
        const allUsers = JSON.parse(localStorage.getItem('users_db') || '[]');
        const users = allUsers.filter(u => {
            if (isBoysOnlyUser) return u.institute === 'boys' && u.role !== 'admin';
            if (isGirlsOnlyUser) return u.institute === 'girls' && u.role !== 'admin';
            return true;
        });
        const tbody = document.getElementById('users-tbody');
        tbody.innerHTML = '';

        users.forEach(user => {
            const tr = document.createElement('tr');
            
            // Generate Role Badge
            let roleBadge = `<span class="badge badge-${user.role}">${getRoleName(user.role)}</span>`;
            let instBadge = `<span class="badge badge-${user.institute}">${getInstName(user.institute)}</span>`;
            
            // Show password for admin or institute director of the same institute
            const canManageUser = currentUser.role === 'admin' || (currentUser.role === 'director' && user.institute === currentUser.institute && user.role !== 'admin');
            const displayPassword = (canManageUser || user.id === currentUser.id) ? user.password : '********';

            tr.innerHTML = `
                <td>${user.name}</td>
                <td>${user.username}</td>
                <td>${displayPassword}</td>
                <td>${roleBadge}</td>
                <td>${instBadge}</td>
                <td>
                    ${(canManageUser && user.id !== currentUser.id) ? `<button class="btn-danger" onclick="deleteUser(${user.id})"><i class="fas fa-trash"></i> حذف</button>` : '-'}
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Handle Add User
    const addUserForm = document.getElementById('add-user-form');
    if (addUserForm) {
        // Restrict adding users: admin can add anyone; director of boys/girls can add users for their own institute only
        if (currentUser.role === 'director' && (currentUser.institute === 'boys' || currentUser.institute === 'girls')) {
            const newRoleSelect = document.getElementById('new-role');
            const newInstSelect = document.getElementById('new-institute');
            if (newRoleSelect) {
                newRoleSelect.querySelector('option[value="admin"]')?.remove();
            }
            if (newInstSelect) {
                const instLabel = currentUser.institute === 'boys' ? 'معهد البنين' : 'معهد البنات';
                newInstSelect.innerHTML = `<option value="${currentUser.institute}">${instLabel}</option>`;
                newInstSelect.value = currentUser.institute;
                newInstSelect.disabled = true;
            }
        } else if (currentUser.role !== 'admin') {
            document.getElementById('add-user-section').style.display = 'none';
        }

        addUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('new-name').value;
            const username = document.getElementById('new-username').value;
            const password = document.getElementById('new-password').value;
            const role = (currentUser.role !== 'admin' && document.getElementById('new-role').value === 'admin')
                ? 'teacher'
                : document.getElementById('new-role').value;
            const institute = (currentUser.role !== 'admin' && (currentUser.institute === 'boys' || currentUser.institute === 'girls'))
                ? currentUser.institute
                : document.getElementById('new-institute').value;

            const users = JSON.parse(localStorage.getItem('users_db') || '[]');
            
            // Check if username exists
            if (users.some(u => u.username === username)) {
                alert('اسم المستخدم موجود مسبقاً!');
                return;
            }

            const newUser = {
                id: Date.now(),
                name,
                username,
                password,
                role,
                institute
            };

            users.push(newUser);
            localStorage.setItem('users_db', JSON.stringify(users));
            
            if (window.ActivityTracker) {
                ActivityTracker.logActivity(
                    'إضافة مستخدم جديد',
                    `قام بإضافة المستخدم (${name}) باسم مستخدم (${username}) ورتبة (${getRoleName(role)}) لمعهد (${getInstName(institute)}) وكلمة المرور (${password})`,
                    'admin'
                );
            }

            addUserForm.reset();
            if (currentUser.role === 'director' && (currentUser.institute === 'boys' || currentUser.institute === 'girls')) {
                const newInstSelect = document.getElementById('new-institute');
                if (newInstSelect) newInstSelect.value = currentUser.institute;
            }
            renderUsers();
            alert('تمت إضافة المستخدم بنجاح!');
        });
    }

    // Helper functions for arabic names
    function getRoleName(role) {
        const roles = {
            'admin': 'ادمن الصفحة',
            'director': 'مدير المعهد',
            'assistant': 'معاون مدير',
            'teacher': 'مدرس المعهد',
            'staff': 'إداري'
        };
        return roles[role] || role;
    }

    function getInstName(inst) {
        const insts = {
            'both': 'كلا المعهدين',
            'girls': 'معهد البنات',
            'boys': 'معهد البنين'
        };
        return insts[inst] || inst;
    }

    // Expose delete to window
    window.deleteUser = function(id) {
        if(confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
            let users = JSON.parse(localStorage.getItem('users_db') || '[]');
            const deletedUser = users.find(u => u.id === id);
            if (!deletedUser) return;
            if (currentUser.role !== 'admin' && deletedUser.institute !== currentUser.institute) {
                alert('عذراً، لا تملك صلاحية حذف مستخدمين من خارج معهدك.');
                return;
            }
            users = users.filter(u => u.id !== id);
            localStorage.setItem('users_db', JSON.stringify(users));
            
            if (window.ActivityTracker && deletedUser) {
                ActivityTracker.logActivity(
                    'حذف مستخدم',
                    `قام بحذف المستخدم (${deletedUser.name}) صاحب اسم المستخدم (${deletedUser.username}) ورتبة (${getRoleName(deletedUser.role)})`,
                    'admin'
                );
            }

            renderUsers();
        }
    };

    // Initial render
    renderUsers();
    // --- Teachers Management Logic ---

    const generalStage1 = [
        "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "اللغة الكردية",
        "تاريخ الفنون الجميلة", "عناصر واسس العمل الفني", "الموسيقى والإنشاد",
        "التصوير الفوتوغرافي", "علم النفس التربوي", "الأشغال اليدوية",
        "التخطيط والألوان والكرافيك", "الخط العربي والزخرفة", "فن التمثيل", "التربية الرياضية"
    ];

    const generalStage2 = [
        "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "اللغة الكردية",
        "الحاسوب", "طرائق التدريس العامة", "الموسيقى والإنشاد", "التربية الجمالية",
        "النحت والفخار", "الأشغال اليدوية", "التخطيط والألوان والكرافيك",
        "الخط العربي والزخرفة", "المسرح المدرسي", "المنظور"
    ];

    const adminCurriculum = {
        "الفنون التشكيلية": {
            branches: {
                "فرع الرسم": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط", "الألوان",
                            "الإنشاء ( تصويري )", "جداريات", "التشريح"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                            "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك", "الألوان",
                            "الإنشاء ( تصويري )", "جداريات"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                            "التحليل والنقد الفني", "التخطيط", "الألوان", "الإنشاء ( تصويري )", "جداريات"
                        ]
                    }
                },
                "فرع النحت": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                            "الإنشاء ( نحتي )", "جداريات", "تشريح", "نحت عملي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                            "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك",
                            "الإنشاء ( نحتي )", "ميدالية", "نحت عملي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                            "التحليل والنقد الفني", "التخطيط", "الإنشاء ( نحتي )", "ميدالية", "نحت عملي"
                        ]
                    }
                },
                "فرع الفخار": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                            "الجداريات", "نحت فخاري", "فخار عملي", "كيمياء زجاج", "تصميم"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                            "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك", "الألوان",
                            "الإنشاء ( فخاري )", "نحت عملي", "فخاري عملي", "كيمياء زجاج"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                            "التحليل والنقد الفني", "التخطيط", "الألوان", "الإنشاء ( فخاري )", "فخار عملي", "كيمياء زجاج"
                        ]
                    }
                },
                "فرع الكرافيك": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                            "الألوان", "كرافيك عملي", "تصميم"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                            "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك",
                            "الإنشاء ( كرافيك)", "كرافيك عملي", "سكرين"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                            "التحليل والنقد الفني", "التخطيط", "الإنشاء ( كرافيكي )", "كرافيك عملي", "سكرين"
                        ]
                    }
                },
                "كافة الفروع": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط", "الألوان",
                            "الإنشاء ( تصويري )", "جداريات", "التشريح", "نحت عملي", "فخار عملي", "كرافيك عملي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                            "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك", "الألوان",
                            "الإنشاء ( تصويري )", "جداريات", "نحت عملي", "فخاري عملي", "كرافيك عملي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                            "التحليل والنقد الفني", "التخطيط", "الألوان", "الإنشاء ( تصويري )", "جداريات",
                            "نحت عملي", "فخار عملي", "كرافيك عملي"
                        ]
                    }
                }
            },
            stages: {
                "الأولى": [...generalStage1],
                "الثانية": [...generalStage2],
                "الثالثة": [
                    "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                    "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط", "الألوان",
                    "الإنشاء ( تصويري )", "جداريات", "التشريح", "نحت عملي", "فخار عملي", "كرافيك عملي"
                ],
                "الرابعة": [
                    "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج وإسس البحث العلمي",
                    "تاريخ الفن التشكيلي", "علم الجمال", "التخطيط والألوان والكرافيك", "الألوان",
                    "الإنشاء ( تصويري )", "جداريات", "نحت عملي", "فخاري عملي", "كرافيك عملي"
                ],
                "الخامسة": [
                    "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "تاريخ الفن التشكيلي",
                    "التحليل والنقد الفني", "التخطيط", "الألوان", "الإنشاء ( تصويري )", "جداريات",
                    "نحت عملي", "فخار عملي", "كرافيك عملي"
                ]
            }
        },
        "الخط والزخرفة": {
            branches: {
                "فرع الخط العربي": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الخط والزخرفة", "محاكاة", "تقنيات مواد",
                            "الخط العربي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي", "قياس والتقويم",
                            "مناهج واسس البحث العلمي", "محاكاة", "تكوين", "الخط العربي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "حاسوب تخصصي", "المشاهدة والتطبيق",
                            "التحليل والنقد الفني", "تكوين", "الخط العربي"
                        ]
                    }
                },
                "فرع الزخرفة": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الخط والزخرفة", "محاكاة", "تقنيات مواد",
                            "فن الزخرفة"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي", "قياس والتقويم",
                            "مناهج واسس البحث العلمي", "محاكاة", "تكوين", "فن الزخرفة"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "حاسوب تخصصي", "المشاهدة والتطبيق",
                            "التحليل والنقد الفني", "تكوين", "فن الزخرفة"
                        ]
                    }
                },
                "كافة الفروع": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ الخط والزخرفة", "محاكاة", "تقنيات مواد",
                            "الخط العربي", "فن الزخرفة"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي", "قياس والتقويم",
                            "مناهج واسس البحث العلمي", "محاكاة", "تكوين", "الخط العربي", "فن الزخرفة"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "حاسوب تخصصي", "المشاهدة والتطبيق",
                            "التحليل والنقد الفني", "تكوين", "الخط العربي", "فن الزخرفة"
                        ]
                    }
                }
            },
            stages: {
                "الأولى": [...generalStage1],
                "الثانية": [...generalStage2],
                "الثالثة": [
                    "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                    "طرائق تدريس التربية الفنية", "تاريخ الخط والزخرفة", "محاكاة", "تقنيات مواد",
                    "الخط العربي", "فن الزخرفة"
                ],
                "الرابعة": [
                    "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي", "قياس والتقويم",
                    "مناهج واسس البحث العلمي", "محاكاة", "تكوين", "الخط العربي", "فن الزخرفة"
                ],
                "الخامسة": [
                    "اللغة العربية", "اللغة الإنكليزية", "حاسوب تخصصي", "المشاهدة والتطبيق",
                    "التحليل والنقد الفني", "تكوين", "الخط العربي", "فن الزخرفة"
                ]
            }
        },
        "الفنون المسرحية": {
            branches: {
                "فرع التمثيل": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ المسرح", "الإزياء", "الإضاءة",
                            "مبادئ الإخراج", "التمثيل", "الصوت والإلقاء", "إبتكار وصامت", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج واسس البحث العلمي",
                            "تاريخ المسرح", "علم الجمال", "الديكور والمناظر المسرحية", "المكياج",
                            "التمثيل", "الصوت والإلقاء", "إدارة الإنتاج", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "التحليل والنقد المسرحي",
                            "التأليف المسرحي", "التمثيل", "الصوت والإلقاء", "ابتكار وصامت", "المسرح العربي"
                        ]
                    }
                },
                "فرع الإخراج": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ المسرح", "الإزياء", "الإضاءة",
                            "مبادئ الإخراج", "التمثيل", "الإخراج", "الصوت والإلقاء", "إبتكار وصامت", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج واسس البحث العلمي",
                            "تاريخ المسرح", "علم الجمال", "الديكور والمناظر المسرحية", "المكياج",
                            "الإخراج", "الصوت والإلقاء", "إدارة الإنتاج", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "التحليل والنقد المسرحي",
                            "التأليف المسرحي", "التمثيل", "الإخراج", "الصوت والإلقاء", "ابتكار وصامت", "المسرح العربي"
                        ]
                    }
                },
                "كافة الفروع": {
                    stages: {
                        "الأولى": [...generalStage1],
                        "الثانية": [...generalStage2],
                        "الثالثة": [
                            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                            "طرائق تدريس التربية الفنية", "تاريخ المسرح", "الإزياء", "الإضاءة",
                            "مبادئ الإخراج", "التمثيل", "الصوت والإلقاء", "إبتكار وصامت", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الرابعة": [
                            "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج واسس البحث العلمي",
                            "تاريخ المسرح", "علم الجمال", "الديكور والمناظر المسرحية", "المكياج",
                            "التمثيل", "الإخراج", "الصوت والإلقاء", "إدارة الإنتاج", "مسرح غنائي وتذوق موسيقي"
                        ],
                        "الخامسة": [
                            "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "التحليل والنقد المسرحي",
                            "التأليف المسرحي", "التمثيل", "الإخراج", "الصوت والإلقاء", "ابتكار وصامت", "المسرح العربي"
                        ]
                    }
                }
            },
            stages: {
                "الأولى": [...generalStage1],
                "الثانية": [...generalStage2],
                "الثالثة": [
                    "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                    "طرائق تدريس التربية الفنية", "تاريخ المسرح", "الإزياء", "الإضاءة",
                    "مبادئ الإخراج", "التمثيل", "الصوت والإلقاء", "إبتكار وصامت", "مسرح غنائي وتذوق موسيقي"
                ],
                "الرابعة": [
                    "اللغة العربية", "اللغة الإنكليزية", "قياس والتقويم", "مناهج واسس البحث العلمي",
                    "تاريخ المسرح", "علم الجمال", "الديكور والمناظر المسرحية", "المكياج",
                    "التمثيل", "الإخراج", "الصوت والإلقاء", "إدارة الإنتاج", "مسرح غنائي وتذوق موسيقي"
                ],
                "الخامسة": [
                    "اللغة العربية", "اللغة الإنكليزية", "المشاهدة والتطبيق", "التحليل والنقد المسرحي",
                    "التأليف المسرحي", "التمثيل", "الإخراج", "الصوت والإلقاء", "ابتكار وصامت", "المسرح العربي"
                ]
            }
        }
    };

    // إلغاء تكرار قسم الخط العربي والزخرفة والاكتفاء بقسم الخط والزخرفة
    delete adminCurriculum["الخط العربي والزخرفة"];

    // Registry for unique subject codes
    function getSubjectCodesRegistry() {
        try {
            return JSON.parse(localStorage.getItem('subject_codes_registry')) || {};
        } catch (e) {
            return {};
        }
    }

    function saveSubjectCodesRegistry(registry) {
        localStorage.setItem('subject_codes_registry', JSON.stringify(registry));
    }

    function generateUniqueSubjectCode() {
        const registry = getSubjectCodesRegistry();
        const existingCodes = new Set(Object.values(registry));

        ['boys', 'girls'].forEach(inst => {
            try {
                const tList = JSON.parse(localStorage.getItem(`teachers_${inst}`)) || [];
                tList.forEach(t => {
                    if (t.code) existingCodes.add(t.code);
                    if (t.assignments && Array.isArray(t.assignments)) {
                        t.assignments.forEach(a => { if (a && a.code) existingCodes.add(a.code); });
                    }
                });
            } catch (e) {}
        });

        const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
        let newCode = '';
        let attempts = 0;
        do {
            const num = Math.floor(10000 + Math.random() * 90000);
            const letter = letters[Math.floor(Math.random() * letters.length)];
            newCode = `${num}${letter}`;
            attempts++;
            if (attempts > 50000) break;
        } while (existingCodes.has(newCode));

        return newCode;
    }

    function getOrGenerateSubjectCode(dept, stage, subject) {
        if (!dept || !stage || !subject) return '';
        let cleanDept = dept.startsWith('قسم ') ? dept.replace('قسم ', '').trim() : dept.trim();
        let cleanStage = stage.startsWith('المرحلة ') ? stage.replace('المرحلة ', '').trim() : stage.trim();
        let cleanSubject = subject.trim();

        const key = `${cleanDept}__${cleanStage}__${cleanSubject}`;
        const registry = getSubjectCodesRegistry();

        if (registry[key]) {
            return registry[key];
        }

        const newCode = generateUniqueSubjectCode();
        registry[key] = newCode;
        saveSubjectCodesRegistry(registry);
        return newCode;
    }

    function populateTeacherBranches(groupIndex, selectedBranch = '') {
        const deptEl = document.getElementById(`teacher-dept-${groupIndex}`);
        const branchEl = document.getElementById(`teacher-branch-${groupIndex}`);
        if (!branchEl) return;

        let currentVal = selectedBranch !== undefined && selectedBranch !== null ? selectedBranch : branchEl.value;
        branchEl.innerHTML = '<option value="">-- اختر الفرع --</option>';

        let dept = deptEl ? deptEl.value : '';
        if (dept.startsWith('قسم ')) dept = dept.replace('قسم ', '').trim();

        const branchOptions = [];
        if (dept && adminCurriculum[dept] && adminCurriculum[dept].branches) {
            Object.keys(adminCurriculum[dept].branches).forEach(br => {
                if (br !== 'كافة الفروع') {
                    branchOptions.push(br);
                }
            });
            branchOptions.push('كافة الفروع / عام');
        } else {
            branchOptions.push('فرع الرسم', 'فرع النحت', 'فرع الفخار', 'فرع الكرافيك', 'فرع الخط العربي', 'فرع الزخرفة', 'فرع التمثيل', 'فرع الإخراج', 'كافة الفروع / عام');
        }

        branchOptions.forEach(br => {
            const opt = document.createElement('option');
            opt.value = br;
            opt.textContent = br;
            if (br === currentVal) opt.selected = true;
            branchEl.appendChild(opt);
        });
    }

    function populateTeacherSubjects(groupIndex, selectedSubject = '', selectedCode = '') {
        const deptEl = document.getElementById(`teacher-dept-${groupIndex}`);
        const branchEl = document.getElementById(`teacher-branch-${groupIndex}`);
        const stageEl = document.getElementById(`teacher-stage-${groupIndex}`);
        const subjectEl = document.getElementById(`teacher-subject-${groupIndex}`);
        const codeEl = document.getElementById(`teacher-code-${groupIndex}`);

        if (!subjectEl) return;
        subjectEl.innerHTML = '<option value="">-- اختر المادة --</option>';
        if (codeEl) codeEl.value = '';

        let dept = deptEl ? deptEl.value : '';
        if (dept.startsWith('قسم ')) dept = dept.replace('قسم ', '').trim();

        let branch = branchEl ? branchEl.value : '';

        let stage = stageEl ? stageEl.value : '';
        if (stage.startsWith('المرحلة ')) stage = stage.replace('المرحلة ', '').trim();

        let subjects = [];
        if (dept && stage && adminCurriculum[dept]) {
            if (branch && adminCurriculum[dept].branches && adminCurriculum[dept].branches[branch] && adminCurriculum[dept].branches[branch].stages && adminCurriculum[dept].branches[branch].stages[stage]) {
                subjects = adminCurriculum[dept].branches[branch].stages[stage];
            } else if (adminCurriculum[dept].stages && adminCurriculum[dept].stages[stage]) {
                subjects = adminCurriculum[dept].stages[stage];
            } else if (adminCurriculum[dept].branches) {
                const set = new Set();
                Object.values(adminCurriculum[dept].branches).forEach(bObj => {
                    if (bObj.stages && bObj.stages[stage]) {
                        bObj.stages[stage].forEach(s => set.add(s));
                    }
                });
                subjects = Array.from(set);
            }
        }

        if (subjects && subjects.length > 0) {
            subjects.forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                opt.textContent = sub;
                if (sub === selectedSubject) opt.selected = true;
                subjectEl.appendChild(opt);
            });
        }

        if (selectedSubject && subjectEl.value === selectedSubject) {
            const code = selectedCode || getOrGenerateSubjectCode(dept, stage, selectedSubject);
            if (codeEl) codeEl.value = code;
        }
    }

    const filterInst = document.getElementById('filter-institute');
    const teacherInstSelect = document.getElementById('teacher-institute');
    
    function updateDeptOptionsForInstitute(inst) {
        [1, 2, 3].forEach(i => {
            const deptEl = document.getElementById(`teacher-dept-${i}`);
            if (!deptEl) return;
            const currentVal = deptEl.value;
            deptEl.innerHTML = `
                <option value="">-- اختر القسم --</option>
                <option value="الفنون التشكيلية">قسم الفنون التشكيلية</option>
                <option value="الخط والزخرفة">قسم الخط والزخرفة</option>
                ${inst === 'boys' ? '<option value="الفنون المسرحية">قسم الفنون المسرحية</option>' : ''}
            `;
            if (currentVal && (inst === 'boys' || currentVal !== 'الفنون المسرحية')) {
                deptEl.value = currentVal;
            }
            populateTeacherBranches(i);
            populateTeacherSubjects(i);
        });
    }

    if (teacherInstSelect) {
        teacherInstSelect.addEventListener('change', () => {
            updateDeptOptionsForInstitute(teacherInstSelect.value);
        });
    }

    // ==========================================================================
    // دوال مساعدة لتوحيد ومطابقة اليوم والتوقيت في لوحة التحكم
    // ==========================================================================
    function normalizeScheduleDay(d) {
        if (!d) return '';
        return d.toString().replace(/[\u00A0\s]+/g, ' ').replace(/^يوم\s+/, '').trim();
    }

    function normalizeScheduleTime(t) {
        if (!t) return '';
        let s = t.toString().replace(/[\u00A0\s]+/g, '').replace(/[–—ـ]/g, '-');
        let parts = s.split('-');
        if (parts.length === 2) {
            return parts.sort().join('-');
        }
        return s;
    }

    function normalizeScheduleText(str) {
        if (!str) return '';
        return str.toString()
            .replace(/[\u00A0\s]+/g, ' ')
            .replace(/^[أإآ]/g, 'ا')
            .replace(/^قسم\s+/, '')
            .replace(/^المرحلة\s+/, '')
            .replace(/^فرع\s+/, '')
            .trim();
    }

    function setConflictElementStyle(el, isConflict) {
        if (!el) return;
        if (isConflict) {
            el.classList.add('schedule-input-conflict');
            el.style.setProperty('border', '2.5px solid #ef4444', 'important');
            el.style.setProperty('background-color', '#fee2e2', 'important');
            el.style.setProperty('color', '#b91c1c', 'important');
            el.style.setProperty('outline', 'none', 'important');
            el.style.setProperty('box-shadow', '0 0 0 3px rgba(239, 68, 68, 0.3)', 'important');
        } else {
            el.classList.remove('schedule-input-conflict');
            el.style.removeProperty('border');
            el.style.removeProperty('background-color');
            el.style.removeProperty('color');
            el.style.removeProperty('outline');
            el.style.removeProperty('box-shadow');
        }
    }

    function setConflictLabelStyle(lbl, isConflict) {
        if (!lbl) return;
        if (isConflict) {
            lbl.classList.add('schedule-label-conflict');
            lbl.style.setProperty('color', '#dc2626', 'important');
            lbl.style.setProperty('font-weight', '800', 'important');
        } else {
            lbl.classList.remove('schedule-label-conflict');
            lbl.style.removeProperty('color');
            lbl.style.removeProperty('font-weight');
        }
    }

    // ==========================================================================
    // فحص وتدقيق وتلوين تعارضات الجدول لحظياً باللون الأحمر وإبقاء أول مدرس
    // ==========================================================================
    window.validateTeacherScheduleConflict = function(groupIndex) {
        const inst = teacherInstSelect ? teacherInstSelect.value : 'boys';
        const dayEl = document.getElementById(`teacher-day-${groupIndex}`);
        const timeEl = document.getElementById(`teacher-time-${groupIndex}`);
        const subjectEl = document.getElementById(`teacher-subject-${groupIndex}`);
        const deptEl = document.getElementById(`teacher-dept-${groupIndex}`);
        const stageEl = document.getElementById(`teacher-stage-${groupIndex}`);
        const branchEl = document.getElementById(`teacher-branch-${groupIndex}`);
        const nameEl = document.getElementById('teacher-name');
        const editIdEl = document.getElementById('edit-teacher-id');

        if (!dayEl || !timeEl) return null;

        const day = (dayEl.value || '').trim();
        const time = (timeEl.value || '').trim();
        const subject = (subjectEl ? subjectEl.value || '' : '').trim();
        const dept = (deptEl ? deptEl.value || '' : '').trim();
        const stage = (stageEl ? stageEl.value || '' : '').trim();
        const teacherName = (nameEl ? nameEl.value || '' : '').trim();
        const editIdVal = editIdEl ? editIdEl.value : '';

        let editInst = '';
        let editIdx = -1;
        if (editIdVal && editIdVal.includes('__')) {
            const parts = editIdVal.split('__');
            editInst = parts[0];
            editIdx = parseInt(parts[1]);
        }

        const dayGroup = dayEl.closest('.form-group');
        const timeGroup = timeEl.closest('.form-group');
        const subjectGroup = subjectEl?.closest('.form-group');

        const dayLabel = dayGroup ? dayGroup.querySelector('label') : null;
        const timeLabel = timeGroup ? timeGroup.querySelector('label') : null;
        const subjectLabel = subjectGroup ? subjectGroup.querySelector('label') : null;

        const clearConflictUI = () => {
            setConflictElementStyle(dayEl, false);
            setConflictElementStyle(timeEl, false);
            if (subjectEl) setConflictElementStyle(subjectEl, false);
            setConflictLabelStyle(dayLabel, false);
            setConflictLabelStyle(timeLabel, false);
            if (subjectLabel) setConflictLabelStyle(subjectLabel, false);
            const warn = document.getElementById(`dashboard-schedule-conflict-warn-${groupIndex}`);
            if (warn) warn.remove();
        };

        const normDay = normalizeScheduleDay(day);
        const normTime = normalizeScheduleTime(time);

        if (!normDay || !normTime) {
            clearConflictUI();
            return null;
        }

        let conflict = null;

        // 1. فحص التعارض الداخلي
        for (let j = 1; j <= 3; j++) {
            if (j === groupIndex) continue;
            const oDay = (document.getElementById(`teacher-day-${j}`)?.value || '').trim();
            const oTime = (document.getElementById(`teacher-time-${j}`)?.value || '').trim();
            const oSub = (document.getElementById(`teacher-subject-${j}`)?.value || '').trim();
            if (oDay && oTime) {
                if (normalizeScheduleDay(oDay) === normDay && normalizeScheduleTime(oTime) === normTime) {
                    conflict = {
                        type: 'internal',
                        message: `تم اختيار نفس اليوم (${day}) والتوقيت (${time}) مسبقاً للمادة ${j}${oSub ? ' (' + oSub + ')' : ''} لنفس المدرس بالاستمارة.`
                    };
                    break;
                }
            }
        }

        // 2. فحص التعارض مع المدرسين المسجلين
        if (!conflict) {
            const teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
            for (let tIdx = 0; tIdx < teachers.length; tIdx++) {
                if (editInst === inst && editIdx === tIdx) continue;
                const otherTeacher = teachers[tIdx];
                const otherName = (otherTeacher.name || `مدرس ${tIdx + 1}`).trim();
                const otherAssignments = Array.isArray(otherTeacher.assignments) && otherTeacher.assignments.length > 0
                    ? otherTeacher.assignments
                    : (otherTeacher.subject ? [{
                        dept: otherTeacher.dept,
                        branch: otherTeacher.branch || '',
                        stage: otherTeacher.stage,
                        subject: otherTeacher.subject,
                        day: otherTeacher.day || '',
                        time: otherTeacher.time || ''
                    }] : []);

                for (let otherA of otherAssignments) {
                    const otherNormDay = normalizeScheduleDay(otherA.day);
                    const otherNormTime = normalizeScheduleTime(otherA.time);
                    if (!otherNormDay || !otherNormTime) continue;

                    if (otherNormDay === normDay && otherNormTime === normTime) {
                        const cleanD1 = normalizeScheduleText(dept);
                        const cleanD2 = normalizeScheduleText(otherA.dept);
                        const cleanS1 = normalizeScheduleText(stage);
                        const cleanS2 = normalizeScheduleText(otherA.stage);
                        const cleanSub1 = normalizeScheduleText(subject);
                        const cleanSub2 = normalizeScheduleText(otherA.subject);
                        const cleanTName1 = normalizeScheduleText(teacherName);
                        const cleanTName2 = normalizeScheduleText(otherName);

                        if (cleanTName1 && cleanTName2 && cleanTName1 === cleanTName2) {
                            conflict = {
                                type: 'teacher',
                                teacherName: otherName,
                                subject: otherA.subject,
                                message: `المدرس (${teacherName}) لديه حصة أخرى مسجلة مسبقاً لمادة (${otherA.subject || 'مادة أخرى'}) في نفس اليوم (${day}) والتوقيت (${time}).`
                            };
                            break;
                        }

                        if (cleanD1 && cleanD2 && cleanD1 === cleanD2 && cleanS1 && cleanS2 && cleanS1 === cleanS2) {
                            const brInfo = otherA.branch ? ` • فرع ${otherA.branch}` : '';
                            conflict = {
                                type: 'slot_booked',
                                teacherName: otherName,
                                subject: otherA.subject,
                                message: `هذا التوقيت (${day} - ${time}) محجوز مسبقاً في قسم (${dept || cleanD1}) المرحلة (${stage || cleanS1})${brInfo} للمدرس الأول (${otherName}) لمادة (${otherA.subject || 'مادة أخرى'}).`
                            };
                            break;
                        }

                        if (cleanSub1 && cleanSub2 && cleanSub1 === cleanSub2) {
                            conflict = {
                                type: 'subject',
                                teacherName: otherName,
                                subject: otherA.subject,
                                message: `مادة (${subject}) مجدولة مسبقاً في نفس اليوم (${day}) والتوقيت (${time}) مع المدرس الأول (${otherName}).`
                            };
                            break;
                        }

                        if (cleanD1 && cleanD2 && cleanD1 === cleanD2) {
                            conflict = {
                                type: 'dept_time',
                                teacherName: otherName,
                                subject: otherA.subject,
                                message: `هذا التوقيت (${day} - ${time}) محجوز مسبقاً في قسم (${dept || cleanD1}) للمدرس الأول (${otherName}) لمادة (${otherA.subject || 'مادة أخرى'}).`
                            };
                            break;
                        }

                        if (cleanS1 && cleanS2 && cleanS1 === cleanS2) {
                            conflict = {
                                type: 'stage_time',
                                teacherName: otherName,
                                subject: otherA.subject,
                                message: `هذا التوقيت (${day} - ${time}) محجوز مسبقاً للمرحلة (${stage || cleanS1}) مع المدرس الأول (${otherName}) لمادة (${otherA.subject || 'مادة أخرى'}).`
                            };
                            break;
                        }

                        conflict = {
                            type: 'general_slot',
                            teacherName: otherName,
                            subject: otherA.subject,
                            message: `تطابق في الحصة: اليوم (${day}) والتوقيت (${time}) محجوز مسبقاً في جدول الحصص للمدرس الأول (${otherName})${otherA.subject ? ' لمادة (' + otherA.subject + ')' : ''}.`
                        };
                        break;
                    }
                }
                if (conflict) break;
            }
        }

        if (conflict) {
            setConflictElementStyle(dayEl, true);
            setConflictElementStyle(timeEl, true);
            if (subjectEl) setConflictElementStyle(subjectEl, true);
            setConflictLabelStyle(dayLabel, true);
            setConflictLabelStyle(timeLabel, true);
            if (subjectLabel) setConflictLabelStyle(subjectLabel, true);

            let warn = document.getElementById(`dashboard-schedule-conflict-warn-${groupIndex}`);
            if (!warn) {
                warn = document.createElement('div');
                warn.id = `dashboard-schedule-conflict-warn-${groupIndex}`;
                warn.className = 'schedule-conflict-notice';
                const timeRow = timeEl.closest('.form-row') || timeEl.parentElement;
                if (timeRow && timeRow.parentNode) {
                    timeRow.parentNode.insertBefore(warn, timeRow.nextSibling);
                }
            }
            warn.innerHTML = `
                <i class="fas fa-exclamation-triangle" style="font-size: 1.35rem; color: #dc2626; flex-shrink: 0; margin-top: 2px;"></i>
                <div style="flex: 1; text-align: right;">
                    <div style="font-weight: 800; color: #991b1b; font-size: 0.94rem; margin-bottom: 3px;">
                        تطابق في اليوم والتوقيت (تم رفض هذا التوقيت)
                    </div>
                    <div style="color: #b91c1c; font-size: 0.88rem; line-height: 1.45;">
                        ${conflict.message}
                    </div>
                    <div style="color: #7f1d1d; font-size: 0.84rem; margin-top: 5px; font-weight: 800; border-top: 1px dashed #fca5a5; padding-top: 4px;">
                        يجب إبقاء المدرس الأول، وتغيير اليوم والتوقيت (المحددة بالأحمر) ولن يتم حفظ المدرس في جدول الأساتذة ولا الجدول الدراسي إلا بعد التعديل.
                    </div>
                </div>
            `;
            return conflict;
        } else {
            clearConflictUI();
            return null;
        }
    };

    window.clearAllTeacherConflicts = function() {
        [1, 2, 3].forEach(i => {
            const dayEl = document.getElementById(`teacher-day-${i}`);
            const timeEl = document.getElementById(`teacher-time-${i}`);
            const subjectEl = document.getElementById(`teacher-subject-${i}`);
            const dayLabel = dayEl?.closest('.form-group')?.querySelector('label');
            const timeLabel = timeEl?.closest('.form-group')?.querySelector('label');
            const subjectLabel = subjectEl?.closest('.form-group')?.querySelector('label');

            setConflictElementStyle(dayEl, false);
            setConflictElementStyle(timeEl, false);
            if (subjectEl) setConflictElementStyle(subjectEl, false);
            setConflictLabelStyle(dayLabel, false);
            setConflictLabelStyle(timeLabel, false);
            if (subjectLabel) setConflictLabelStyle(subjectLabel, false);

            const warn = document.getElementById(`dashboard-schedule-conflict-warn-${i}`);
            if (warn) warn.remove();
        });
    };

    // Setup event listeners for all 3 subject groups
    [1, 2, 3].forEach(i => {
        const deptEl = document.getElementById(`teacher-dept-${i}`);
        const branchEl = document.getElementById(`teacher-branch-${i}`);
        const stageEl = document.getElementById(`teacher-stage-${i}`);
        const subjectEl = document.getElementById(`teacher-subject-${i}`);
        const codeEl = document.getElementById(`teacher-code-${i}`);
        const dayEl = document.getElementById(`teacher-day-${i}`);
        const timeEl = document.getElementById(`teacher-time-${i}`);

        const triggerValidation = () => {
            validateTeacherScheduleConflict(i);
            [1, 2, 3].forEach(otherI => {
                if (otherI !== i) validateTeacherScheduleConflict(otherI);
            });
        };

        if (deptEl) {
            deptEl.addEventListener('change', () => {
                populateTeacherBranches(i);
                populateTeacherSubjects(i);
                triggerValidation();
            });
        }
        if (branchEl) {
            branchEl.addEventListener('change', () => {
                populateTeacherSubjects(i);
                triggerValidation();
            });
        }
        if (stageEl) {
            stageEl.addEventListener('change', () => {
                populateTeacherSubjects(i);
                triggerValidation();
            });
        }
        if (subjectEl) {
            subjectEl.addEventListener('change', () => {
                const dept = deptEl ? deptEl.value : '';
                const stage = stageEl ? stageEl.value : '';
                const subject = subjectEl.value;

                if (dept && stage && subject) {
                    let isDuplicate = false;
                    [1, 2, 3].forEach(otherI => {
                        if (otherI !== i) {
                            const otherDept = document.getElementById(`teacher-dept-${otherI}`)?.value || '';
                            const otherStage = document.getElementById(`teacher-stage-${otherI}`)?.value || '';
                            const otherSubject = document.getElementById(`teacher-subject-${otherI}`)?.value || '';
                            if (otherDept === dept && otherStage === stage && otherSubject === subject) {
                                isDuplicate = true;
                            }
                        }
                    });

                    if (isDuplicate) {
                        alert('تنبيه: هذه المادة تم اختيارها بالفعل في مجموعة أخرى لهذا المدرس. يرجى اختيار مادة مختلفة.');
                        subjectEl.value = '';
                        if (codeEl) codeEl.value = '';
                        triggerValidation();
                        return;
                    }

                    const code = getOrGenerateSubjectCode(dept, stage, subject);
                    if (codeEl) codeEl.value = code;
                } else {
                    if (codeEl) codeEl.value = '';
                }
                triggerValidation();
            });
        }
        if (dayEl) {
            dayEl.addEventListener('change', triggerValidation);
        }
        if (timeEl) {
            timeEl.addEventListener('change', triggerValidation);
        }
    });

    const teacherNameInput = document.getElementById('teacher-name');
    if (teacherNameInput) {
        teacherNameInput.addEventListener('input', () => {
            [1, 2, 3].forEach(i => validateTeacherScheduleConflict(i));
        });
    }


    // Director & Institute-scoped restrictions
    if (currentUser.role !== 'admin' && (currentUser.institute === 'boys' || currentUser.institute === 'girls')) {
        const instLabel = currentUser.institute === 'boys' ? 'معهد البنين' : 'معهد البنات';
        if (teacherInstSelect) {
            teacherInstSelect.innerHTML = `<option value="${currentUser.institute}">${instLabel}</option>`;
            teacherInstSelect.value = currentUser.institute;
            teacherInstSelect.disabled = true;
        }
        if (filterInst) {
            filterInst.innerHTML = `<option value="${currentUser.institute}">${instLabel}</option>`;
            filterInst.value = currentUser.institute;
            filterInst.disabled = true;
        }
        if (currentUser.role !== 'director') {
            const addTeacherSection = document.getElementById('add-teacher-section');
            if (addTeacherSection) addTeacherSection.style.display = 'none';
        }
    } else if (currentUser.role !== 'admin') {
        const addTeacherSection = document.getElementById('add-teacher-section');
        if (addTeacherSection) addTeacherSection.style.display = 'none';
    }

    if (filterInst) {
        filterInst.addEventListener('change', renderDashboardTeachers);
    }

    // Initial populate branches & dept options
    if (teacherInstSelect) {
        updateDeptOptionsForInstitute(teacherInstSelect.value);
    } else {
        [1, 2, 3].forEach(i => populateTeacherBranches(i));
    }

    function resetTeacherForm() {
        if (!addTeacherForm) return;
        addTeacherForm.reset();
        if (currentUser.role !== 'admin' && (currentUser.institute === 'boys' || currentUser.institute === 'girls') && teacherInstSelect) {
            teacherInstSelect.value = currentUser.institute;
        }
        if (teacherInstSelect) {
            updateDeptOptionsForInstitute(teacherInstSelect.value);
        }
        [1, 2, 3].forEach(i => {
            populateTeacherBranches(i);
            populateTeacherSubjects(i);
            const dayEl = document.getElementById(`teacher-day-${i}`);
            const timeEl = document.getElementById(`teacher-time-${i}`);
            if (dayEl) dayEl.value = '';
            if (timeEl) timeEl.value = '';
        });
        const editIdEl = document.getElementById('edit-teacher-id');
        if (editIdEl) editIdEl.value = '';

        const userEl = document.getElementById('teacher-username');
        const pwdEl = document.getElementById('teacher-password');
        if (userEl) userEl.value = '';
        if (pwdEl) pwdEl.value = '';

        if (typeof clearAllTeacherConflicts === 'function') {
            clearAllTeacherConflicts();
        }
        
        const saveBtn = document.getElementById('save-teacher-btn');
        if (saveBtn) {
            saveBtn.textContent = 'إضافة المدرس';
            saveBtn.style.background = '';
        }
        
        const cancelBtn = document.getElementById('cancel-edit-btn');
        if (cancelBtn) cancelBtn.style.display = 'none';

        const titleEl = document.getElementById('add-teacher-title');
        if (titleEl) {
            titleEl.textContent = 'إضافة مدرس جديد وتحديد المواد';
        }

        const addSec = document.getElementById('add-teacher-section');
        if (addSec) {
            addSec.classList.remove('editing-highlight');
        }

        if (currentUser.role === 'director' && teacherInstSelect) {
            teacherInstSelect.value = currentUser.institute;
        }
    }

    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', resetTeacherForm);
    }

    const addTeacherForm = document.getElementById('add-teacher-form');
    if (addTeacherForm) {
        addTeacherForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inst = teacherInstSelect ? teacherInstSelect.value : 'boys';

            // Collect subject assignments
            const assignments = [];
            const chosenKeys = new Set();

            for (let i = 1; i <= 3; i++) {
                const dept = document.getElementById(`teacher-dept-${i}`)?.value || '';
                const branch = document.getElementById(`teacher-branch-${i}`)?.value || '';
                const stage = document.getElementById(`teacher-stage-${i}`)?.value || '';
                const subject = document.getElementById(`teacher-subject-${i}`)?.value || '';
                let code = document.getElementById(`teacher-code-${i}`)?.value || '';
                const day = document.getElementById(`teacher-day-${i}`)?.value || '';
                const time = document.getElementById(`teacher-time-${i}`)?.value || '';

                if (dept || stage || subject) {
                    if (!dept || !stage || !subject) {
                        alert(`يرجى إكمال جميع حقول (القسم، المرحلة، المادة) للمجموعة ${i}`);
                        return;
                    }
                    const key = `${dept}__${stage}__${subject}`;
                    if (chosenKeys.has(key)) {
                        alert(`تنبيه: تم اختيار المادة (${subject}) أكثر من مرة لهذا المدرس. يجب اختيار مواد مختلفة.`);
                        return;
                    }
                    chosenKeys.add(key);

                    if (!code) {
                        code = getOrGenerateSubjectCode(dept, stage, subject);
                    }
                    assignments.push({ dept, branch, stage, subject, code, day, time });
                }
            }

            if (assignments.length === 0) {
                alert('يرجى اختيار القسم والمرحلة والمادة للمادة الأولى على الأقل.');
                return;
            }

            // فحص وتدقيق وتلوين تعارضات الجدول الدراسي ورفض الحفظ بشكل قاطع عند وجود تعارض
            let hasConflict = false;
            for (let i = 1; i <= 3; i++) {
                if (typeof validateTeacherScheduleConflict === 'function') {
                    const conf = validateTeacherScheduleConflict(i);
                    if (conf) {
                        hasConflict = true;
                    }
                }
            }

            if (hasConflict) {
                alert('تم رفض إضافة / تعديل المدرس لوجود تعارض في مواعيد الجدول الدراسي!\n\nيرجى تعديل الحقول المحددة باللون الأحمر (اليوم والتوقيت والمحاضرة) لتتمكن من الحفظ.');
                return;
            }

            const teacherData = {
                name: document.getElementById('teacher-name').value,
                genSpec: document.getElementById('teacher-gen-spec').value,
                exactSpec: document.getElementById('teacher-exact-spec').value,
                dept: assignments[0].dept,
                branch: assignments[0].branch || '',
                stage: assignments[0].stage,
                subject: assignments[0].subject,
                code: assignments[0].code,
                day: assignments[0].day || '',
                time: assignments[0].time || '',
                assignments: assignments,
                gradYear: document.getElementById('teacher-grad-year').value,
                dob: document.getElementById('teacher-dob').value,
                phone: document.getElementById('teacher-phone').value
            };

            // Auto-generate or collect username and password
            let formUser = document.getElementById('teacher-username')?.value.trim();
            let formPass = document.getElementById('teacher-password')?.value.trim();
            if (!formUser) formUser = generateTeacherUsername(teacherData.name, inst);
            if (!formPass) formPass = generateTeacherPassword();

            teacherData.username = formUser;
            teacherData.password = formPass;
            teacherData.accountActive = true;

            const editIdVal = document.getElementById('edit-teacher-id')?.value;
            if (editIdVal && editIdVal !== '') {
                const [oldInst, oldIndexStr] = editIdVal.split('__');
                const oldIndex = parseInt(oldIndexStr);
                
                let oldTeacher = null;
                if (oldInst === inst) {
                    let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
                    oldTeacher = teachers[oldIndex];
                    teachers[oldIndex] = teacherData;
                    localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));
                } else {
                    // Institute changed
                    let oldTeachers = JSON.parse(localStorage.getItem(`teachers_${oldInst}`) || '[]');
                    oldTeacher = oldTeachers[oldIndex];
                    oldTeachers.splice(oldIndex, 1);
                    localStorage.setItem(`teachers_${oldInst}`, JSON.stringify(oldTeachers));

                    let newTeachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
                    newTeachers.push(teacherData);
                    localStorage.setItem(`teachers_${inst}`, JSON.stringify(newTeachers));
                }

                // Sync to users_db
                syncTeacherAccountToUsersDb(teacherData, inst, oldTeacher?.username);
                
                if (window.ActivityTracker) {
                    ActivityTracker.logActivity(
                        'تعديل بيانات مدرس وحسابه',
                        `قام بتعديل بيانات المدرس (${teacherData.name}) واسم المستخدم (${teacherData.username}) والباسوورد (${teacherData.password}) في (${inst === 'girls' ? 'معهد البنات' : 'معهد البنين'})`,
                        'admin'
                    );
                }

                alert('تم تحديث بيانات المدرس وحسابه بنجاح');
            } else {
                let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
                const existingIdx = teachers.findIndex(t => normalizeScheduleText(t.name) === normalizeScheduleText(teacherData.name));
                let oldUsername = undefined;
                if (existingIdx !== -1) {
                    const existingTeacher = teachers[existingIdx];
                    oldUsername = existingTeacher.username;
                    const existingAssigns = Array.isArray(existingTeacher.assignments) && existingTeacher.assignments.length > 0
                        ? existingTeacher.assignments.map(a => ({ ...a }))
                        : (existingTeacher.subject ? [{
                            dept: existingTeacher.dept || '',
                            branch: existingTeacher.branch || '',
                            stage: existingTeacher.stage || '',
                            subject: existingTeacher.subject || '',
                            code: existingTeacher.code || '',
                            day: existingTeacher.day || '',
                            time: existingTeacher.time || ''
                        }] : []);

                    assignments.forEach(newA => {
                        const key = `${normalizeScheduleText(newA.dept)}__${normalizeScheduleText(newA.stage)}__${normalizeScheduleText(newA.subject)}`;
                        const dupIdx = existingAssigns.findIndex(ea =>
                            `${normalizeScheduleText(ea.dept)}__${normalizeScheduleText(ea.stage)}__${normalizeScheduleText(ea.subject)}` === key
                        );
                        if (dupIdx !== -1) {
                            existingAssigns[dupIdx] = { ...existingAssigns[dupIdx], ...newA };
                        } else {
                            existingAssigns.push(newA);
                        }
                    });

                    teacherData.assignments = existingAssigns;
                    if (!teacherData.genSpec && existingTeacher.genSpec) teacherData.genSpec = existingTeacher.genSpec;
                    if (!teacherData.exactSpec && existingTeacher.exactSpec) teacherData.exactSpec = existingTeacher.exactSpec;
                    if (!teacherData.gradYear && existingTeacher.gradYear) teacherData.gradYear = existingTeacher.gradYear;
                    if (!teacherData.dob && existingTeacher.dob) teacherData.dob = existingTeacher.dob;
                    if (!teacherData.phone && existingTeacher.phone) teacherData.phone = existingTeacher.phone;
                    if (existingTeacher.username) teacherData.username = existingTeacher.username;
                    if (existingTeacher.password) teacherData.password = existingTeacher.password;
                    teachers[existingIdx] = teacherData;
                } else {
                    teachers.push(teacherData);
                }
                localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));

                // Sync to users_db
                syncTeacherAccountToUsersDb(teacherData, inst, oldUsername);
                
                if (window.ActivityTracker) {
                    ActivityTracker.logActivity(
                        'إضافة مدرس وتوليد حسابه',
                        `قام بإضافة المدرس (${teacherData.name}) وتوليد حسابه: يوزر (${teacherData.username}) وباسوورد (${teacherData.password}) في (${inst === 'girls' ? 'معهد البنات' : 'معهد البنين'})`,
                        'admin'
                    );
                }

                alert(`تم حفظ بيانات المدرس بنجاح!\nاسم المستخدم: ${teacherData.username}\nكلمة المرور: ${teacherData.password}`);
            }

            resetTeacherForm();
            if (filterInst && filterInst.value !== inst) {
                filterInst.value = inst;
            }
            renderDashboardTeachers();
            if (typeof renderTeachersAccounts === 'function') {
                renderTeachersAccounts();
            }
        });
    }

    function unifyDashboardTeachersByName(teachersList) {
        if (!Array.isArray(teachersList) || teachersList.length <= 1) return { list: teachersList || [], changed: false };
        const unified = [];
        const nameToIdx = new Map();
        let changed = false;

        teachersList.forEach(t => {
            if (!t) return;
            const rawName = (t.name || '').trim();
            const normName = normalizeScheduleText(rawName);
            const tAssigns = Array.isArray(t.assignments) && t.assignments.length > 0
                ? t.assignments.map(a => ({ ...a }))
                : (t.subject ? [{
                    dept: t.dept || '',
                    branch: t.branch || '',
                    stage: t.stage || '',
                    subject: t.subject || '',
                    code: t.code || '',
                    day: t.day || '',
                    time: t.time || ''
                }] : []);

            if (normName && nameToIdx.has(normName)) {
                changed = true;
                const existing = unified[nameToIdx.get(normName)];
                if (!Array.isArray(existing.assignments)) existing.assignments = [];
                tAssigns.forEach(newA => {
                    const key = `${normalizeScheduleText(newA.dept)}__${normalizeScheduleText(newA.stage)}__${normalizeScheduleText(newA.subject)}`;
                    const dupIdx = existing.assignments.findIndex(ea =>
                        `${normalizeScheduleText(ea.dept)}__${normalizeScheduleText(ea.stage)}__${normalizeScheduleText(ea.subject)}` === key
                    );
                    if (dupIdx !== -1) {
                        existing.assignments[dupIdx] = { ...existing.assignments[dupIdx], ...newA };
                    } else {
                        existing.assignments.push(newA);
                    }
                });
                if (!existing.genSpec && t.genSpec) existing.genSpec = t.genSpec;
                if (!existing.exactSpec && t.exactSpec) existing.exactSpec = t.exactSpec;
                if (!existing.gradYear && t.gradYear) existing.gradYear = t.gradYear;
                if (!existing.dob && t.dob) existing.dob = t.dob;
                if (!existing.phone && t.phone) existing.phone = t.phone;
                if (!existing.username && t.username) existing.username = t.username;
                if (!existing.password && t.password) existing.password = t.password;
            } else {
                const copy = { ...t, assignments: tAssigns };
                if (normName) nameToIdx.set(normName, unified.length);
                unified.push(copy);
            }
        });

        return { list: unified, changed };
    }

    function renderDashboardTeachers() {
        const tbody = document.getElementById('dashboard-teachers-list');
        if (!tbody || !filterInst) return;

        const inst = filterInst.value;
        let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const unifiedRes = unifyDashboardTeachersByName(teachers);
        if (unifiedRes.changed) {
            teachers = unifiedRes.list;
            localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));
        }
        tbody.innerHTML = '';

        if (teachers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="15" style="text-align:center; padding:20px; color:#64748b;">لا يوجد مدرسين مضافين حالياً في هذا المعهد.</td></tr>';
            return;
        }

        const canManage = (currentUser.role === 'admin' || (currentUser.role === 'director' && currentUser.institute === inst));

        teachers.forEach((teacher, index) => {
            let assignments = [];
            if (teacher.assignments && Array.isArray(teacher.assignments) && teacher.assignments.length > 0) {
                assignments = teacher.assignments;
            } else if (teacher.subject) {
                assignments = [{
                    dept: teacher.dept || '',
                    branch: teacher.branch || '',
                    stage: teacher.stage || '',
                    subject: teacher.subject || '',
                    code: teacher.code || '',
                    day: teacher.day || '',
                    time: teacher.time || ''
                }];
            } else if (teacher.s1) {
                assignments.push({ dept: teacher.d1 || '', branch: '', stage: teacher.stage || '', subject: teacher.s1 || '', code: '', day: '', time: '' });
                if (teacher.s2) assignments.push({ dept: teacher.d2 || '', branch: '', stage: teacher.stage || '', subject: teacher.s2 || '', code: '', day: '', time: '' });
                if (teacher.s3) assignments.push({ dept: teacher.d3 || '', branch: '', stage: teacher.stage || '', subject: teacher.s3 || '', code: '', day: '', time: '' });
            } else {
                assignments = [{ dept: '', branch: '', stage: '', subject: '', code: '', day: '', time: '' }];
            }

            const rowCount = assignments.length;
            const unifiedCellStyle = 'vertical-align:middle; border-bottom:2px solid #94a3b8; background:#ffffff; text-align:center;';

            let actionHtml = '-';
            if (canManage) {
                actionHtml = `
                    <button type="button" class="btn-action btn-edit" onclick="editDashboardTeacher(${index}, '${inst}')" title="تعديل">
                        تعديل
                    </button>
                    <button type="button" class="btn-action btn-delete" onclick="deleteDashboardTeacher(${index}, '${inst}')" title="حذف">
                        حذف
                    </button>
                `;
            }

            assignments.forEach((a, aIdx) => {
                const tr = document.createElement('tr');
                const isLastAssign = (aIdx === rowCount - 1);
                const subCellBorder = `vertical-align:middle; text-align:center; ${isLastAssign ? 'border-bottom:2px solid #94a3b8;' : 'border-bottom:1.5px solid #cbd5e1;'}`;

                const d = a.dept || '';
                const deptHtml = d
                    ? `<div style="background:#e0f2fe; color:#0369a1; padding:4px 10px; border-radius:6px; font-weight:700; font-size:0.85rem; display:inline-block;">${d.startsWith('قسم') ? d : 'قسم ' + d}</div>`
                    : '-';

                const branchHtml = a.branch
                    ? `<span style="color:#0369a1; font-weight:600;">${a.branch}</span>`
                    : '-';

                const s = a.stage || '';
                const stageHtml = s
                    ? (s.startsWith('المرحلة') ? s : 'المرحلة ' + s)
                    : '-';

                const subjectHtml = a.subject
                    ? `<strong style="color:var(--ink-blue-dark);">${a.subject}</strong>`
                    : '-';

                let c = a.code;
                if (!c && a.dept && a.stage && a.subject) {
                    c = getOrGenerateSubjectCode(a.dept, a.stage, a.subject);
                }
                const codeHtml = c
                    ? `<span class="code-badge-static" title="كود المادة: ${c}">${c}</span>`
                    : '-';

                const dayHtml = a.day
                    ? `<span style="display:inline-block; background:#f1f5f9; color:#334155; padding:2px 8px; border-radius:4px; font-weight:600; font-size:0.8rem;">${a.day}</span>`
                    : '-';

                const timeHtml = a.time
                    ? `<span style="display:inline-block; background:#fef3c7; color:#92400e; padding:2px 8px; border-radius:4px; font-weight:600; font-size:0.8rem; font-family:monospace; direction:ltr;">${a.time}</span>`
                    : '-';

                const subjectColumnsHtml = `
                    <td style="${subCellBorder}">${deptHtml}</td>
                    <td style="${subCellBorder}">${branchHtml}</td>
                    <td style="${subCellBorder}">${stageHtml}</td>
                    <td style="${subCellBorder}">${subjectHtml}</td>
                    <td style="${subCellBorder}">${codeHtml}</td>
                    <td style="${subCellBorder}">${dayHtml}</td>
                    <td style="${subCellBorder}">${timeHtml}</td>
                `;

                if (aIdx === 0) {
                    tr.innerHTML = `
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${index + 1}</td>
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}"><strong>${teacher.name || '-'}</strong></td>
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${teacher.genSpec || '-'}</td>
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${teacher.exactSpec || '-'}</td>
                        ${subjectColumnsHtml}
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${teacher.gradYear || '-'}</td>
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${teacher.dob || '-'}</td>
                        <td rowspan="${rowCount}" style="${unifiedCellStyle}">${teacher.phone || '-'}</td>
                        <td class="actions-cell" rowspan="${rowCount}" style="${unifiedCellStyle}">${actionHtml}</td>
                    `;
                } else {
                    tr.innerHTML = subjectColumnsHtml;
                }

                tbody.appendChild(tr);
            });
        });
    }

    window.editDashboardTeacher = function(index, inst) {
        const teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[index];
        if (!teacher) return;

        const addSec = document.getElementById('add-teacher-section');
        if (addSec) {
            addSec.style.display = 'block';
            addSec.classList.add('editing-highlight');
        }

        const titleEl = document.getElementById('add-teacher-title');
        if (titleEl) {
            titleEl.innerHTML = `تعديل معلومات المدرس: <span style="color:#0284c7;">${teacher.name || ''}</span>`;
        }

        if (teacherInstSelect && currentUser.role !== 'director') {
            teacherInstSelect.value = inst;
            updateDeptOptionsForInstitute(inst);
        }

        const editIdEl = document.getElementById('edit-teacher-id');
        if (editIdEl) editIdEl.value = `${inst}__${index}`;

        switchTeachersSubTab('profiles');

        const nameSelectEl = document.getElementById('teacher-name');
        if (nameSelectEl) {
            const tName = teacher.name || '';
            if (tName && nameSelectEl.tagName === 'SELECT' && !Array.from(nameSelectEl.options).some(o => o.value === tName)) {
                const extraOpt = document.createElement('option');
                extraOpt.value = tName;
                extraOpt.textContent = tName;
                nameSelectEl.appendChild(extraOpt);
            }
            nameSelectEl.value = tName;
        }
        document.getElementById('teacher-gen-spec').value = teacher.genSpec || '';
        document.getElementById('teacher-exact-spec').value = teacher.exactSpec || '';
        document.getElementById('teacher-grad-year').value = teacher.gradYear || '';
        document.getElementById('teacher-dob').value = teacher.dob || '';
        document.getElementById('teacher-phone').value = teacher.phone || '';

        const userEl = document.getElementById('teacher-username');
        const pwdEl = document.getElementById('teacher-password');
        if (userEl) userEl.value = teacher.username || '';
        if (pwdEl) pwdEl.value = teacher.password || '';

        // Reset 3 groups first
        [1, 2, 3].forEach(i => {
            const d = document.getElementById(`teacher-dept-${i}`);
            const b = document.getElementById(`teacher-branch-${i}`);
            const s = document.getElementById(`teacher-stage-${i}`);
            const sub = document.getElementById(`teacher-subject-${i}`);
            const c = document.getElementById(`teacher-code-${i}`);
            const dayEl = document.getElementById(`teacher-day-${i}`);
            const timeEl = document.getElementById(`teacher-time-${i}`);
            if (d) d.value = '';
            if (b) {
                populateTeacherBranches(i);
                b.value = '';
            }
            if (s) s.value = '';
            if (sub) sub.innerHTML = '<option value="">-- اختر المادة --</option>';
            if (c) c.value = '';
            if (dayEl) dayEl.value = '';
            if (timeEl) timeEl.value = '';
        });

        let assignments = [];
        if (teacher.assignments && Array.isArray(teacher.assignments) && teacher.assignments.length > 0) {
            assignments = teacher.assignments;
        } else if (teacher.dept || teacher.subject || teacher.s1) {
            if (teacher.subject) {
                assignments.push({
                    dept: teacher.dept || '',
                    branch: teacher.branch || '',
                    stage: teacher.stage || '',
                    subject: teacher.subject || '',
                    code: teacher.code || '',
                    day: teacher.day || '',
                    time: teacher.time || ''
                });
            } else if (teacher.s1) {
                assignments.push({
                    dept: teacher.d1 || '',
                    branch: '',
                    stage: teacher.stage || '',
                    subject: teacher.s1 || '',
                    code: '',
                    day: '',
                    time: ''
                });
                if (teacher.s2) {
                    assignments.push({
                        dept: teacher.d2 || '',
                        branch: '',
                        stage: teacher.stage || '',
                        subject: teacher.s2 || '',
                        code: '',
                        day: '',
                        time: ''
                    });
                }
                if (teacher.s3) {
                    assignments.push({
                        dept: teacher.d3 || '',
                        branch: '',
                        stage: teacher.stage || '',
                        subject: teacher.s3 || '',
                        code: '',
                        day: '',
                        time: ''
                    });
                }
            }
        }

        assignments.forEach((assign, idx) => {
            const g = idx + 1;
            if (g > 3) return;
            const deptEl = document.getElementById(`teacher-dept-${g}`);
            const branchEl = document.getElementById(`teacher-branch-${g}`);
            const stageEl = document.getElementById(`teacher-stage-${g}`);
            const dayEl = document.getElementById(`teacher-day-${g}`);
            const timeEl = document.getElementById(`teacher-time-${g}`);
            if (deptEl) deptEl.value = assign.dept || '';
            if (branchEl) {
                populateTeacherBranches(g, assign.branch || '');
                branchEl.value = assign.branch || '';
            }
            if (stageEl) stageEl.value = assign.stage || '';
            populateTeacherSubjects(g, assign.subject || '', assign.code || '');
            if (dayEl) dayEl.value = assign.day || '';
            if (timeEl) timeEl.value = assign.time || '';
        });

        const saveBtn = document.getElementById('save-teacher-btn');
        if (saveBtn) {
            saveBtn.textContent = 'تحديث وحفظ التعديلات';
            saveBtn.style.background = '#0284c7';
        }

        const cancelBtn = document.getElementById('cancel-edit-btn');
        if (cancelBtn) cancelBtn.style.display = 'inline-block';

        if (addSec) {
            addSec.scrollIntoView({ behavior: 'smooth' });
        }

        setTimeout(() => {
            [1, 2, 3].forEach(g => {
                if (typeof validateTeacherScheduleConflict === 'function') {
                    validateTeacherScheduleConflict(g);
                }
            });
        }, 50);
    };

    window.deleteDashboardTeacher = function(index, inst) {
        let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[index];
        const teacherName = teacher ? teacher.name : 'المدرس';
        if (confirm(`هل أنت متأكد من حذف بيانات المدرس (${teacherName})؟`)) {
            teachers.splice(index, 1);
            localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));

            if (window.ActivityTracker) {
                ActivityTracker.logActivity(
                    'حذف مدرس',
                    `قام بحذف المدرس (${teacherName}) من كادر (${inst === 'girls' ? 'معهد البنات' : 'معهد البنين'})`,
                    'admin'
                );
            }

            const editIdVal = document.getElementById('edit-teacher-id')?.value;
            if (editIdVal === `${inst}__${index}`) {
                resetTeacherForm();
            }

            if (teacher && teacher.username) {
                let users = JSON.parse(localStorage.getItem('users_db') || '[]');
                users = users.filter(u => u.username !== teacher.username);
                localStorage.setItem('users_db', JSON.stringify(users));
                renderUsers();
            }

            renderDashboardTeachers();
            if (typeof renderTeachersAccounts === 'function') {
                renderTeachersAccounts();
            }
        }
    };

    // ========================================================
    // --- Teachers Accounts & Password Generator Register ---
    // (سجل توليد اليوزر نيم والباسوورد لمدرسي ومدرسات كلا المعهدين)
    // ========================================================

    function generateTeacherUsername(arabicName, institute, seq = 1) {
        const prefix = (institute === 'girls') ? 'tg_' : 'tb_';
        const nameMap = {
            'احمد': 'ahmed', 'أحمد': 'ahmed', 'محمد': 'mohammed', 'علي': 'ali',
            'حسين': 'hussein', 'حسن': 'hassan', 'كاظم': 'kadhem', 'جابر': 'jaber',
            'حيدر': 'haidar', 'رسول': 'rasoul', 'عبد': 'abed', 'عبدالله': 'abdullah',
            'زينب': 'zeinab', 'مهدي': 'mahdi', 'فاطمة': 'fatima', 'ناصر': 'nasser',
            'مريم': 'maryam', 'هدى': 'huda', 'زهراء': 'zahraa', 'سارة': 'sara',
            'نور': 'noor', 'سجاد': 'sajjad', 'كرار': 'karrar', 'عباس': 'abbas'
        };

        let cleanName = (arabicName || '').trim().replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه');
        let parts = cleanName.split(/\s+/).filter(Boolean);
        let nameSlug = '';

        if (parts.length > 0 && nameMap[parts[0]]) {
            nameSlug = nameMap[parts[0]];
            if (parts.length > 1 && nameMap[parts[1]]) {
                nameSlug += '_' + nameMap[parts[1]];
            }
        } else {
            nameSlug = 'user';
        }

        const users = JSON.parse(localStorage.getItem('users_db') || '[]');
        let candidate = '';
        let attempt = 0;
        do {
            const randNum = Math.floor(100 + Math.random() * 900);
            candidate = `${prefix}${nameSlug}_${randNum}`;
            attempt++;
        } while (users.some(u => u.username === candidate) && attempt < 50);

        return candidate;
    }

    function generateTeacherPassword() {
        const words = ['Art', 'Fnon', 'Mhd', 'Tch', 'Edu', 'Creat'];
        const symbols = ['@', '#', '$'];
        const word = words[Math.floor(Math.random() * words.length)];
        const sym = symbols[Math.floor(Math.random() * symbols.length)];
        const num = Math.floor(1000 + Math.random() * 9000);
        return `${word}${sym}${num}`;
    }

    function syncTeacherAccountToUsersDb(teacher, inst, oldUsername) {
        if (!teacher.username || !teacher.password) return;
        let users = JSON.parse(localStorage.getItem('users_db') || '[]');
        
        let existingUser = null;
        if (oldUsername) {
            existingUser = users.find(u => u.username === oldUsername);
        }
        if (!existingUser) {
            existingUser = users.find(u => u.username === teacher.username);
        }

        if (existingUser) {
            existingUser.name = teacher.name;
            existingUser.username = teacher.username;
            existingUser.password = teacher.password;
            existingUser.role = 'teacher';
            existingUser.institute = inst;
            existingUser.subject = teacher.subject || '';
            existingUser.teacherCode = teacher.code || '';
        } else {
            users.push({
                id: Date.now() + Math.floor(Math.random() * 1000),
                name: teacher.name,
                username: teacher.username,
                password: teacher.password,
                role: 'teacher',
                institute: inst,
                subject: teacher.subject || '',
                teacherCode: teacher.code || ''
            });
        }

        localStorage.setItem('users_db', JSON.stringify(users));
        renderUsers();
    }

    // Form button handlers for username & password generation
    document.getElementById('btn-gen-form-username')?.addEventListener('click', () => {
        const nameVal = document.getElementById('teacher-name')?.value || '';
        const instVal = teacherInstSelect ? teacherInstSelect.value : 'boys';
        const userInp = document.getElementById('teacher-username');
        if (userInp) {
            userInp.value = generateTeacherUsername(nameVal, instVal);
        }
    });

    document.getElementById('btn-gen-form-password')?.addEventListener('click', () => {
        const passInp = document.getElementById('teacher-password');
        if (passInp) {
            passInp.value = generateTeacherPassword();
        }
    });

    // Auto-fill username & password if empty when teacher name changes
    const autoFillTeacherCreds = function() {
        const userInp = document.getElementById('teacher-username');
        const passInp = document.getElementById('teacher-password');
        const instVal = teacherInstSelect ? teacherInstSelect.value : 'boys';
        if (this.value && userInp && !userInp.value) {
            userInp.value = generateTeacherUsername(this.value, instVal);
        }
        if (this.value && passInp && !passInp.value) {
            passInp.value = generateTeacherPassword();
        }
    };
    document.getElementById('teacher-name')?.addEventListener('change', autoFillTeacherCreds);
    document.getElementById('teacher-name')?.addEventListener('blur', autoFillTeacherCreds);

    // Main Render Function for Accounts
    function renderTeachersAccounts() {
        const tbody = document.getElementById('teachers-accounts-tbody');
        if (!tbody) return;

        let girlsTeachers = isBoysOnlyUser ? [] : JSON.parse(localStorage.getItem('teachers_girls') || '[]');
        let boysTeachers = isGirlsOnlyUser ? [] : JSON.parse(localStorage.getItem('teachers_boys') || '[]');

        // Auto-seed usernames & passwords for any teachers currently lacking them
        if (!isBoysOnlyUser) {
            let gChanged = false;
            girlsTeachers.forEach((t, i) => {
                if (!t.username || !t.password) {
                    t.username = generateTeacherUsername(t.name, 'girls', i + 1);
                    t.password = generateTeacherPassword();
                    t.accountActive = true;
                    syncTeacherAccountToUsersDb(t, 'girls');
                    gChanged = true;
                }
            });
            if (gChanged) localStorage.setItem('teachers_girls', JSON.stringify(girlsTeachers));
        }

        if (!isGirlsOnlyUser) {
            let bChanged = false;
            boysTeachers.forEach((t, i) => {
                if (!t.username || !t.password) {
                    t.username = generateTeacherUsername(t.name, 'boys', i + 1);
                    t.password = generateTeacherPassword();
                    t.accountActive = true;
                    syncTeacherAccountToUsersDb(t, 'boys');
                    bChanged = true;
                }
            });
            if (bChanged) localStorage.setItem('teachers_boys', JSON.stringify(boysTeachers));
        }

        // Boys institute teachers list with metadata
        const allTeachersList = boysTeachers.map((t, idx) => ({ ...t, inst: 'boys', instTitle: 'معهد البنين', originalIndex: idx }));

        // 1. Update stats
        const totalCount = allTeachersList.length;
        const girlsCount = girlsTeachers.length;
        const boysCount = boysTeachers.length;
        const activeCount = allTeachersList.filter(t => t.accountActive || (t.username && t.password)).length;

        const elTotal = document.getElementById('stat-acc-total');
        const elGirls = document.getElementById('stat-acc-girls');
        const elBoys = document.getElementById('stat-acc-boys');
        const elActive = document.getElementById('stat-acc-active');
        const elBadge = document.getElementById('accounts-counter-badge');

        if (elTotal) elTotal.textContent = totalCount;
        if (elGirls) elGirls.textContent = girlsCount;
        if (elBoys) elBoys.textContent = boysCount;
        if (elActive) elActive.textContent = activeCount;
        if (elBadge) elBadge.textContent = totalCount;

        // 2. Filters
        const searchVal = (document.getElementById('account-search-input')?.value || '').trim().toLowerCase();
        const instFilter = document.getElementById('account-filter-institute')?.value || 'all';
        const statusFilter = document.getElementById('account-filter-status')?.value || 'all';

        const filtered = allTeachersList.filter(t => {
            if (searchVal) {
                const combined = `${t.name || ''} ${t.username || ''} ${t.subject || ''} ${t.code || ''} ${t.dept || ''}`.toLowerCase();
                if (!combined.includes(searchVal)) return false;
            }
            if (instFilter !== 'all') {
                if (t.inst !== instFilter) return false;
            }
            if (statusFilter !== 'all') {
                const isGen = Boolean(t.username && t.password);
                if (statusFilter === 'generated' && !isGen) return false;
                if (statusFilter === 'pending' && isGen) return false;
            }
            return true;
        });

        // 3. Populate Table
        tbody.innerHTML = '';
        const emptyEl = document.getElementById('accounts-empty-state');

        if (filtered.length === 0) {
            if (emptyEl) emptyEl.style.display = 'block';
            return;
        } else {
            if (emptyEl) emptyEl.style.display = 'none';
        }

        filtered.forEach((t, i) => {
            const tr = document.createElement('tr');

            // Gather subjects
            let subDisplay = t.subject || '-';
            if (t.assignments && t.assignments.length > 0) {
                subDisplay = t.assignments.map(a => `${a.subject || ''} (${a.stage || ''})`).filter(Boolean).join('<br>');
            }

            // Primary code
            let codeDisplay = t.code || '-';
            if (t.assignments && t.assignments.length > 0 && t.assignments[0].code) {
                codeDisplay = t.assignments.map(a => a.code).filter(Boolean).join('، ');
            }

            const isGenerated = Boolean(t.username && t.password);
            const statusBadge = isGenerated
                ? `<span class="badge" style="background:#dcfce7; color:#166534; padding:4px 10px; border-radius:20px; font-weight:bold;">جاهز للدخول </span>`
                : `<span class="badge" style="background:#fef3c7; color:#92400e; padding:4px 10px; border-radius:20px; font-weight:bold;">بانتظار التوليد </span>`;

            const instBadge = t.inst === 'girls'
                ? `<span class="badge badge-girls">معهد البنات</span>`
                : `<span class="badge badge-boys">معهد البنين</span>`;

            tr.innerHTML = `
                <td style="font-weight:bold; color:#64748b;">${i + 1}</td>
                <td>
                    <div style="font-weight:bold; color:#0f172a; font-size:0.95rem;">${escapeHtml(t.name)}</div>
                    <div style="font-size:0.8rem; color:#64748b; margin-top:3px;">
                        ${escapeHtml(t.dept || 'الفنون')} - ${escapeHtml(t.exactSpec || t.genSpec || '')}
                    </div>
                </td>
                <td>${instBadge}</td>
                <td style="font-size:0.85rem; line-height:1.4;">${subDisplay}</td>
                <td>
                    <span class="badge" style="background:#f1f5f9; color:#0f172a; border:1px solid #cbd5e1; font-family:monospace;">${escapeHtml(codeDisplay)}</span>
                </td>
                <td>
                    <div style="display:inline-flex; align-items:center; gap:6px;">
                        <code style="background:#e0f2fe; color:#0369a1; padding:3px 8px; border-radius:6px; font-weight:bold; border:1px solid #bae6fd;">${escapeHtml(t.username || 'غير مولد')}</code>
                        ${t.username ? `<button type="button" class="btn-pwd-action" title="نسخ اسم المستخدم" onclick="window.copyPasswordToClipboard('${escapeHtml(t.username)}')">نسخ</button>` : ''}
                    </div>
                </td>
                <td>
                    <div class="password-cell-box" id="pwd-box-acc-${t.inst}-${t.originalIndex}">
                        <span class="pwd-val" id="pwd-acc-${t.inst}-${t.originalIndex}" data-pwd="${escapeHtml(t.password || '')}">${t.password ? '••••••' : 'غير متوفر'}</span>
                        ${t.password ? `<button type="button" class="btn-pwd-action" title="إظهار / إخفاء" onclick="window.toggleAccPasswordVisibility('${t.inst}', ${t.originalIndex})">إظهار</button>` : ''}
                        ${t.password ? `<button type="button" class="btn-pwd-action" title="نسخ الباسوورد" onclick="window.copyPasswordToClipboard('${escapeHtml(t.password)}')">نسخ</button>` : ''}
                    </div>
                </td>
                <td>${statusBadge}</td>
                <td>
                    <div style="display:flex; gap:5px; flex-wrap:wrap;">
                        <button type="button" class="btn-acc-action btn-acc-regen" onclick="window.quickRegenAccount('${t.inst}', ${t.originalIndex})" title="إعادة توليد وتحديث الحساب فوراً">توليد</button>
                        <button type="button" class="btn-acc-action btn-acc-edit" onclick="window.openEditAccountModal('${t.inst}', ${t.originalIndex})" title="تعديل اسم المستخدم والباسوورد يدوياً">تعديل</button>
                        <button type="button" class="btn-acc-action btn-acc-card" onclick="window.copyTeacherAccountCard('${t.inst}', ${t.originalIndex})" title="نسخ بطاقة الدخول المكتملة لإرسالها للمدرس">كرت</button>
                    </div>
                </td>
            `;

            tbody.appendChild(tr);
        });
    }

    // Toggle Account Password
    window.toggleAccPasswordVisibility = function(inst, idx) {
        const el = document.getElementById(`pwd-acc-${inst}-${idx}`);
        if (!el) return;
        const real = el.getAttribute('data-pwd');
        if (el.textContent === '••••••') {
            el.textContent = real || 'غير متوفر';
            el.style.color = '#b91c1c';
        } else {
            el.textContent = '••••••';
            el.style.color = '#0f172a';
        }
    };

    // Quick Regen Single Account
    window.quickRegenAccount = function(inst, idx) {
        let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[idx];
        if (!teacher) return;

        const oldUsername = teacher.username;
        const newUsername = generateTeacherUsername(teacher.name, inst, idx + 1);
        const newPassword = generateTeacherPassword();

        teacher.username = newUsername;
        teacher.password = newPassword;
        teacher.accountActive = true;
        teachers[idx] = teacher;
        localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));

        syncTeacherAccountToUsersDb(teacher, inst, oldUsername);

        if (window.ActivityTracker) {
            ActivityTracker.logActivity(
                'تجديد حساب مدرس',
                `قام بتجديد بيانات حساب المدرس (${teacher.name}): يوزر (${newUsername}) وباسوورد (${newPassword}) في (${inst === 'girls' ? 'معهد البنات' : 'معهد البنين'}).`,
                'admin'
            );
        }

        renderTeachersAccounts();
        alert(`تم تحديث حساب المدرس بنجاح:\nالاسم: ${teacher.name}\nاسم المستخدم: ${newUsername}\nكلمة المرور: ${newPassword}`);
    };

    // Open Edit Modal for a teacher's account
    window.openEditAccountModal = function(inst, idx) {
        const teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[idx];
        if (!teacher) return;

        const modal = document.getElementById('edit-account-modal');
        if (!modal) return;

        document.getElementById('modal-acc-inst').value = inst;
        document.getElementById('modal-acc-idx').value = idx;
        document.getElementById('modal-acc-name').value = teacher.name || '';
        document.getElementById('modal-acc-inst-title').value = inst === 'girls' ? 'معهد البنات' : 'معهد البنين';
        document.getElementById('modal-acc-username').value = teacher.username || generateTeacherUsername(teacher.name, inst, idx + 1);
        document.getElementById('modal-acc-password').value = teacher.password || generateTeacherPassword();

        modal.style.display = 'flex';
    };

    // Modal Regen User
    document.getElementById('btn-modal-regen-user')?.addEventListener('click', () => {
        const nameVal = document.getElementById('modal-acc-name')?.value || '';
        const instVal = document.getElementById('modal-acc-inst')?.value || 'boys';
        const userEl = document.getElementById('modal-acc-username');
        if (userEl) userEl.value = generateTeacherUsername(nameVal, instVal);
    });

    // Modal Regen Password
    document.getElementById('btn-modal-regen-pwd')?.addEventListener('click', () => {
        const pwdEl = document.getElementById('modal-acc-password');
        if (pwdEl) pwdEl.value = generateTeacherPassword();
    });

    // Save Account in Modal
    document.getElementById('btn-modal-save-account')?.addEventListener('click', () => {
        const inst = document.getElementById('modal-acc-inst')?.value;
        const idx = parseInt(document.getElementById('modal-acc-idx')?.value, 10);
        const newUsername = document.getElementById('modal-acc-username')?.value.trim();
        const newPassword = document.getElementById('modal-acc-password')?.value.trim();

        if (!newUsername || !newPassword) {
            alert('يرجى إدخال اسم المستخدم وكلمة المرور.');
            return;
        }

        let teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[idx];
        if (!teacher) return;

        const oldUsername = teacher.username;
        teacher.username = newUsername;
        teacher.password = newPassword;
        teacher.accountActive = true;
        teachers[idx] = teacher;
        localStorage.setItem(`teachers_${inst}`, JSON.stringify(teachers));

        syncTeacherAccountToUsersDb(teacher, inst, oldUsername);

        if (window.ActivityTracker) {
            ActivityTracker.logActivity(
                'تعديل وتفعيل حساب مدرس',
                `قام بتعديل وتفعيل حساب المدرس (${teacher.name}): يوزر (${newUsername}) وباسوورد (${newPassword}) في (${inst === 'girls' ? 'معهد البنات' : 'معهد البنين'}).`,
                'admin'
            );
        }

        const modal = document.getElementById('edit-account-modal');
        if (modal) modal.style.display = 'none';

        renderTeachersAccounts();
        alert('تم حفظ وتفعيل حساب المدرس بنجاح!');
    });

    // Close Modal
    const modalAcc = document.getElementById('edit-account-modal');
    document.getElementById('modal-account-close')?.addEventListener('click', () => {
        if (modalAcc) modalAcc.style.display = 'none';
    });
    document.getElementById('btn-modal-cancel-account')?.addEventListener('click', () => {
        if (modalAcc) modalAcc.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target === modalAcc) {
            modalAcc.style.display = 'none';
        }
    });

    // Copy Teacher Account Card (WhatsApp format)
    window.copyTeacherAccountCard = function(inst, idx) {
        const teachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
        const teacher = teachers[idx];
        if (!teacher) return;

        const instName = inst === 'girls' ? 'معهد الفنون الجميلة للبنات' : 'معهد الفنون الجميلة للبنين';
        const cardText = `══════════════════════
جمهورية العراق - وزارة التربية
${instName}
══════════════════════
الأستاذ/ة: ${teacher.name}
المادة: ${teacher.subject || '-'} (${teacher.stage || ''})
كود المادة: ${teacher.code || '-'}
──────────────────────
بيانات تسجيل الدخول للمنصة:
اسم المستخدم: ${teacher.username || 'غير متوفر'}
كلمة المرور: ${teacher.password || 'غير متوفر'}
رابط المنصة: ${window.location.origin}${window.location.pathname.replace('dashboard.html', 'index.html')}
══════════════════════`;

        navigator.clipboard.writeText(cardText).then(() => {
            alert(`تم نسخ بطاقة الدخول للأستاذ (${teacher.name}) بنجاح!\nيمكنك الآن لصقها وإرسالها له عبر واتساب أو تليغرام.`);
        }).catch(() => {
            prompt('انسخ بطاقة الدخول:', cardText);
        });
    };

    // Reset all teacher accounts and study schedules
    document.getElementById('btn-reset-all-teachers-schedule')?.addEventListener('click', () => {
        const msg = 'هل أنت متأكد من حذف جميع حسابات المدرسين الحالية وتهيئة الجدول الدراسي في كلا المعهدين؟\n\nسيتم مسح جميع المدرسين وحصصهم من النظام ومن السحابة، مع الإبقاء على حسابات الإدارة.';
        if (!confirm(msg)) return;

        if (!isBoysOnlyUser) {
            localStorage.setItem('teachers_girls', JSON.stringify([]));
        }
        if (!isGirlsOnlyUser) {
            localStorage.setItem('teachers_boys', JSON.stringify([]));
        }

        try {
            const users = JSON.parse(localStorage.getItem('users_db') || '[]');
            const filtered = users.filter(u => {
                if (!u || u.role !== 'teacher') return true;
                if (isBoysOnlyUser && u.institute === 'girls') return true;
                if (isGirlsOnlyUser && u.institute === 'boys') return true;
                return false;
            });
            localStorage.setItem('users_db', JSON.stringify(filtered));
        } catch (e) {}

        if (typeof renderTeachersAccounts === 'function') renderTeachersAccounts();
        if (typeof renderTeachers === 'function') renderTeachers();
        if (typeof renderUsers === 'function') renderUsers();
        alert('تم حذف حسابات المدرسين وتهيئة الجدول الدراسي بنجاح.');
    });

    // Bulk Generate Accounts for All Teachers
    document.getElementById('btn-generate-all-teachers-accounts')?.addEventListener('click', () => {
        const confirmMsg = isBoysOnlyUser
            ? 'هل تريد توليد وتحديث حسابات الدخول (اليوزر نيم والباسوورد) لجميع مدرسي معهد البنين؟'
            : 'هل تريد توليد وتحديث حسابات الدخول (اليوزر نيم والباسوورد) لجميع المدرسين والمدرسات؟\n\nسيتم إنشاء حساب لكل مدرس غير مسجل وتحديث بيانات الدخول فوراً.';
        if (!confirm(confirmMsg)) {
            return;
        }

        let girlsTeachers = [];
        let boysTeachers = [];

        if (!isBoysOnlyUser) {
            girlsTeachers = JSON.parse(localStorage.getItem('teachers_girls') || '[]');
            girlsTeachers.forEach((t, idx) => {
                if (!t.username || !t.password) {
                    t.username = generateTeacherUsername(t.name, 'girls', idx + 1);
                    t.password = generateTeacherPassword();
                    t.accountActive = true;
                }
                syncTeacherAccountToUsersDb(t, 'girls');
            });
            localStorage.setItem('teachers_girls', JSON.stringify(girlsTeachers));
        }

        if (!isGirlsOnlyUser) {
            boysTeachers = JSON.parse(localStorage.getItem('teachers_boys') || '[]');
            boysTeachers.forEach((t, idx) => {
                if (!t.username || !t.password) {
                    t.username = generateTeacherUsername(t.name, 'boys', idx + 1);
                    t.password = generateTeacherPassword();
                    t.accountActive = true;
                }
                syncTeacherAccountToUsersDb(t, 'boys');
            });
            localStorage.setItem('teachers_boys', JSON.stringify(boysTeachers));
        }

        if (window.ActivityTracker) {
            ActivityTracker.logActivity(
                'توليد حسابات جماعية للمدرسين',
                isBoysOnlyUser
                    ? `قام بتوليد وتحديث حسابات الدخول لجميع مدرسي معهد البنين (${boysTeachers.length}).`
                    : `قام بتوليد وتحديث حسابات الدخول لجميع مدرسي ومدرسات معهد البنات (${girlsTeachers.length}) ومعهد البنين (${boysTeachers.length}) وتفعيلها في قاعدة المستخدمين.`,
                'admin'
            );
        }

        renderTeachersAccounts();
        alert(`تم بنجاح توليد وتفعيل حسابات الدخول للمدرسين!\nإجمالي الحسابات: ${girlsTeachers.length + boysTeachers.length}`);
    });

    // Export Accounts to CSV
    document.getElementById('btn-export-teachers-accounts')?.addEventListener('click', () => {
        const girlsTeachers = isBoysOnlyUser ? [] : JSON.parse(localStorage.getItem('teachers_girls') || '[]');
        const boysTeachers = isGirlsOnlyUser ? [] : JSON.parse(localStorage.getItem('teachers_boys') || '[]');

        const all = [
            ...girlsTeachers.map(t => ({ ...t, instTitle: 'معهد البنات' })),
            ...boysTeachers.map(t => ({ ...t, instTitle: 'معهد البنين' }))
        ];

        if (all.length === 0) {
            alert('لا يوجد مدرسين مسجلين لتصدير حساباتهم.');
            return;
        }

        let csv = "\uFEFF"; // UTF-8 BOM
        csv += "التسلسل,اسم المدرس / المدرسة,المعهد,القسم,المادة المكلف بها,المرحلة,كود المادة,اسم المستخدم (يوزر نيم),كلمة المرور (الباسوورد),حالة الحساب\n";

        all.forEach((t, idx) => {
            const clean = (txt) => `"${String(txt || '').replace(/"/g, '""')}"`;
            const row = [
                idx + 1,
                clean(t.name),
                clean(t.instTitle),
                clean(t.dept || ''),
                clean(t.subject || ''),
                clean(t.stage || ''),
                clean(t.code || ''),
                clean(t.username || ''),
                clean(t.password || ''),
                clean(t.username && t.password ? 'مفعل وجاهز للدخول' : 'بانتظار التوليد')
            ];
            csv += row.join(',') + "\n";
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `كشف_حسابات_مدرسي_المعهدين_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Accounts Filters Events
    ['account-search-input', 'account-filter-institute', 'account-filter-status'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', renderTeachersAccounts);
            el.addEventListener('change', renderTeachersAccounts);
        }
    });

    // Expose renderTeachersAccounts globally
    window.renderTeachersAccounts = renderTeachersAccounts;

    // ========================================================
    // --- Activity Tracking Logic (تتبع الزوار والنشاطات) ---
    // ========================================================

    function escapeHtml(text) {
        if (!text) return '';
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    function getScopedActivityLogs() {
        if (!window.ActivityTracker) return [];
        const rawLogs = ActivityTracker.getLogs();
        if (isBoysOnlyUser) {
            return rawLogs.filter(l => {
                if (l.institute !== 'boys') return false;
                const url = String(l.pageUrl || '').toLowerCase();
                const title = String(l.pageTitle || '');
                const details = String(l.details || '');
                if (url.includes('girls') || title.includes('بنات') || details.includes('معهد البنات')) return false;
                return true;
            });
        }
        if (isGirlsOnlyUser) {
            return rawLogs.filter(l => {
                if (l.institute !== 'girls') return false;
                const url = String(l.pageUrl || '').toLowerCase();
                const title = String(l.pageTitle || '');
                const details = String(l.details || '');
                if (url.includes('boys') || title.includes('بنين') || details.includes('معهد البنين')) return false;
                return true;
            });
        }
        return rawLogs;
    }

    function renderActivityLogs() {
        if (!window.ActivityTracker) return;
        const logs = getScopedActivityLogs();

        // 1. Update Stats
        const totalCount = logs.length;
        const teachersCount = logs.filter(l => l.role === 'teacher').length;
        const adminCount = logs.filter(l => ['admin', 'director', 'assistant', 'staff'].includes(l.role)).length;
        const latestLog = logs[0];

        const elTotal = document.getElementById('stat-total-logs');
        const elTeachers = document.getElementById('stat-teachers-logs');
        const elAdmin = document.getElementById('stat-admin-logs');
        const elLatest = document.getElementById('stat-latest-time');
        const elCounter = document.getElementById('tracking-counter');

        if (elTotal) elTotal.textContent = totalCount;
        if (elTeachers) elTeachers.textContent = teachersCount;
        if (elAdmin) elAdmin.textContent = adminCount;
        if (elLatest) elLatest.textContent = latestLog ? latestLog.timestamp.split(' ')[1] + ' ' + (latestLog.timestamp.split(' ')[2] || '') : '-';
        if (elCounter) elCounter.textContent = totalCount;

        // 2. Filters
        const searchVal = (document.getElementById('tracking-search')?.value || '').trim().toLowerCase();
        const roleFilter = document.getElementById('tracking-role-filter')?.value || 'all';
        const pageFilter = document.getElementById('tracking-page-filter')?.value || 'all';
        const actionFilter = document.getElementById('tracking-action-filter')?.value || 'all';

        const filteredLogs = logs.filter(log => {
            // Search
            if (searchVal) {
                const combined = `${log.name || ''} ${log.username || ''} ${log.details || ''} ${log.action || ''} ${log.pageTitle || ''}`.toLowerCase();
                if (!combined.includes(searchVal)) return false;
            }
            // Role
            if (roleFilter !== 'all') {
                if (log.role !== roleFilter) return false;
            }
            // Page
            if (pageFilter !== 'all') {
                const url = (log.pageUrl || '').toLowerCase();
                const title = (log.pageTitle || '').toLowerCase();
                if (pageFilter === 'dashboard' && !url.includes('dashboard') && !title.includes('لوحة')) return false;
                if (pageFilter === 'boys' && !url.includes('boys') && !title.includes('بنين')) return false;
                if (pageFilter === 'girls' && !url.includes('girls') && !title.includes('بنات')) return false;
                if (pageFilter === 'mail' && !url.includes('mail') && !title.includes('بريد')) return false;
            }
            // Action category
            if (actionFilter !== 'all') {
                if (log.category !== actionFilter) return false;
            }
            return true;
        });

        // 3. Render Table
        const tbody = document.getElementById('tracking-tbody');
        const emptyState = document.getElementById('tracking-empty-state');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (filteredLogs.length === 0) {
            if (emptyState) emptyState.style.display = 'block';
            return;
        } else {
            if (emptyState) emptyState.style.display = 'none';
        }

        // Limit to 200 for best performance
        const displayList = filteredLogs.slice(0, 200);

        displayList.forEach((log, index) => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td style="font-weight:bold; color:#64748b;">${index + 1}</td>
                <td>
                    <div style="font-weight: bold; color: #0f172a; font-size: 0.95rem;">${escapeHtml(log.name)}</div>
                    <div style="margin-top: 4px; display: flex; gap: 4px; flex-wrap: wrap;">
                        <span class="badge badge-${log.role}">${escapeHtml(log.roleTitle || log.role)}</span>
                        <span class="badge badge-${log.institute}">${escapeHtml(log.instituteTitle || log.institute)}</span>
                    </div>
                </td>
                <td>
                    <code style="background: #f1f5f9; padding: 3px 8px; border-radius: 6px; font-weight: bold; color: #0369a1; border: 1px solid #e2e8f0;">${escapeHtml(log.username)}</code>
                </td>
                <td>
                    <div class="password-cell-box" id="pwd-box-${log.id}">
                        <span class="pwd-val" id="pwd-txt-${log.id}" data-pwd="${escapeHtml(log.password)}">••••••</span>
                        <button type="button" class="btn-pwd-action" title="إظهار / إخفاء كلمة المرور" onclick="window.togglePasswordVisibility('${log.id}')">إظهار</button>
                        <button type="button" class="btn-pwd-action" title="نسخ كلمة المرور" onclick="window.copyPasswordToClipboard('${escapeHtml(log.password)}')">نسخ</button>
                    </div>
                </td>
                <td>
                    <div style="font-size: 0.85rem; font-weight: bold; color: #1e293b; direction: ltr; text-align: right;">${escapeHtml(log.timestamp)}</div>
                </td>
                <td>
                    <span class="action-page-tag">${escapeHtml(log.pageTitle)}</span>
                    <div style="font-size: 0.76rem; color: #64748b; margin-top: 3px;" dir="ltr">${escapeHtml(log.pageUrl || '')}</div>
                </td>
                <td>
                    <div class="action-detail-text" title="${escapeHtml(log.details)}">${escapeHtml(log.details)}</div>
                </td>
                <td>
                    <span class="action-badge action-badge-${log.category || 'nav'}">${escapeHtml(log.action)}</span>
                </td>
                <td style="text-align: center;">
                    <button type="button" class="btn-view-detail" onclick="window.viewLogDetails('${log.id}')">تفاصيل</button>
                </td>
            `;

            tbody.appendChild(tr);
        });
    }

    // Toggle Password Visibility
    window.togglePasswordVisibility = function(logId) {
        const txtEl = document.getElementById(`pwd-txt-${logId}`);
        if (!txtEl) return;
        const realPwd = txtEl.getAttribute('data-pwd');
        if (txtEl.textContent === '••••••') {
            txtEl.textContent = realPwd || 'غير متوفر';
            txtEl.style.color = '#b91c1c';
        } else {
            txtEl.textContent = '••••••';
            txtEl.style.color = '#0f172a';
        }
    };

    // Copy Password to Clipboard
    window.copyPasswordToClipboard = function(pwd) {
        if (!pwd || pwd === 'غير متوفر') {
            alert('كلمة المرور غير متوفرة');
            return;
        }
        navigator.clipboard.writeText(pwd).then(() => {
            alert(`تم نسخ كلمة المرور: ${pwd}`);
        }).catch(() => {
            prompt('انسخ كلمة المرور:', pwd);
        });
    };

    // View Log Details in Modal
    window.viewLogDetails = function(logId) {
        if (!window.ActivityTracker) return;
        const logs = getScopedActivityLogs();
        const log = logs.find(l => String(l.id) === String(logId));
        if (!log) return;

        const modal = document.getElementById('activity-modal');
        const modalBody = document.getElementById('modal-activity-body');
        if (!modal || !modalBody) return;

        modalBody.innerHTML = `
            <div class="detail-row-item">
                <div class="detail-row-label">اسم الزائر:</div>
                <div class="detail-row-val"><strong>${escapeHtml(log.name)}</strong> (${escapeHtml(log.roleTitle || log.role)})</div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">المعهد التابع له:</div>
                <div class="detail-row-val">${escapeHtml(log.instituteTitle || log.institute)}</div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">اسم المستخدم:</div>
                <div class="detail-row-val"><code>${escapeHtml(log.username)}</code></div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">كلمة المرور (الباسوورد):</div>
                <div class="detail-row-val">
                    <strong style="color: #b91c1c; font-family: monospace; font-size: 1.1rem;">${escapeHtml(log.password)}</strong>
                </div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">توقيت الحركة بدقة:</div>
                <div class="detail-row-val" dir="ltr" style="text-align: right;">${escapeHtml(log.timestamp)}</div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">الموقع / الصفحة المزارة:</div>
                <div class="detail-row-val">${escapeHtml(log.pageTitle)} <br><small style="color: #64748b;" dir="ltr">${escapeHtml(log.pageUrl)}</small></div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">نوع الإجراء:</div>
                <div class="detail-row-val"><span class="action-badge action-badge-${log.category || 'nav'}">${escapeHtml(log.action)}</span></div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">ما قام به من أداء بالتفصيل:</div>
                <div class="detail-row-val" style="line-height: 1.6; background: #f8fafc; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0;">
                    ${escapeHtml(log.details)}
                </div>
            </div>
            <div class="detail-row-item">
                <div class="detail-row-label">الجهاز والمتصفح:</div>
                <div class="detail-row-val">${escapeHtml(log.device || 'غير محدد')}</div>
            </div>
        `;

        modal.style.display = 'flex';
    };

    // Close Modal Events
    const modal = document.getElementById('activity-modal');
    const modalCloseBtn = document.getElementById('modal-activity-close');
    const modalBtnClose = document.getElementById('modal-activity-btn-close');

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    if (modalBtnClose) {
        modalBtnClose.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Tracking Filters Events
    ['tracking-search', 'tracking-role-filter', 'tracking-page-filter', 'tracking-action-filter'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', renderActivityLogs);
            el.addEventListener('change', renderActivityLogs);
        }
    });

    // Export CSV
    const btnExport = document.getElementById('btn-export-logs');
    if (btnExport) {
        btnExport.addEventListener('click', () => {
            if (window.ActivityTracker) {
                ActivityTracker.exportToCSV();
            }
        });
    }

    // Clear Logs
    const btnClear = document.getElementById('btn-clear-logs');
    if (btnClear) {
        btnClear.addEventListener('click', () => {
            if (confirm('هل أنت متأكد تماماً من رغبتك في تفريغ سجل تتبع النشاطات والزوار بالكامل؟')) {
                if (window.ActivityTracker) {
                    ActivityTracker.clearLogs();
                    renderActivityLogs();
                    alert('تم تفريغ السجل بنجاح.');
                }
            }
        });
    }

    // Real-time Event Listener for updates
    window.addEventListener('institute_activity_logged', () => {
        const trackingView = document.getElementById('tracking-management-view');
        if (trackingView && trackingView.style.display !== 'none') {
            renderActivityLogs();
        } else {
            // Update counter badge
            if (window.ActivityTracker) {
                const count = getScopedActivityLogs().length;
                const elCounter = document.getElementById('tracking-counter');
                if (elCounter) elCounter.textContent = count;
            }
        }
    });

    // Expose renderActivityLogs globally for tab switches
    window.renderActivityLogs = renderActivityLogs;

    // Initial renders
    renderDashboardTeachers();
    renderTeachersAccounts();
    renderActivityLogs();
});

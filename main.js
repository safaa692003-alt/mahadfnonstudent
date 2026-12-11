// Add interactivity and dynamic behavior
document.addEventListener('DOMContentLoaded', () => {
    // Add micro-interactions for nav links
    const navLinks = document.querySelectorAll('.main-nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.classList.contains('protected-link')) {
                const target = this.getAttribute('data-target');
                const currentUserJson = localStorage.getItem('current_user');
                if (currentUserJson) {
                    try {
                        const activeUser = JSON.parse(currentUserJson);
                        if (activeUser && activeUser.username) {
                            const pathLower = window.location.pathname.toLowerCase();
                            const inBoysFolder = pathLower.includes('/boys/');
                            const inGirlsFolder = pathLower.includes('/girls/');

                            // Enforce strict Boys Institute scope for director_boys & boys staff
                            if (activeUser.role !== 'admin' && activeUser.institute === 'boys') {
                                if (inGirlsFolder || target === 'girls-institute.html') {
                                    alert('عذراً، حساب مدير/كادر معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ما يخص معهد الفنون للبنات.');
                                    return;
                                }
                                if (activeUser.role === 'director') {
                                    window.location.href = target;
                                    return;
                                } else if (activeUser.role === 'teacher') {
                                    if (target === 'boys-institute.html') {
                                        window.location.href = 'boys-institute.html#admin-form';
                                        return;
                                    } else {
                                        alert('عذراً، هذا القسم مخصص لإدارة معهد البنين فقط.');
                                        return;
                                    }
                                }
                            } else if (activeUser.role !== 'admin' && activeUser.institute === 'girls') {
                                if (inBoysFolder || target === 'boys-institute.html') {
                                    alert('عذراً، حسابك مخصص لمعهد الفنون الجميلة للبنات فقط، ولا يمكنك الدخول لمعهد البنين.');
                                    return;
                                }
                                if (activeUser.role === 'director') {
                                    window.location.href = target;
                                    return;
                                } else if (activeUser.role === 'teacher') {
                                    if (target === 'girls-institute.html') {
                                        window.location.href = 'girls-institute.html#admin-form';
                                        return;
                                    } else {
                                        alert('عذراً، هذا القسم مخصص لإدارة معهد البنات فقط.');
                                        return;
                                    }
                                }
                            } else if (activeUser.role === 'admin') {
                                window.location.href = target;
                                return;
                            }
                        }
                    } catch (err) {}
                }
                showLoginModal(target);
            } else {
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Login Modal Elements
    const modal = document.getElementById('login-modal');
    const closeBtn = document.querySelector('.close-modal');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    let currentTarget = '';

    function showLoginModal(target = '') {
        currentTarget = target;
        modal.classList.add('active');
        loginError.style.display = 'none';
        loginForm.reset();
        document.getElementById('username').focus();
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal if clicked outside of content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Hero and Card login button handlers (general login without forced target)
    const heroLoginBtn = document.getElementById('hero-login-btn');
    if (heroLoginBtn) {
        heroLoginBtn.addEventListener('click', () => {
            showLoginModal('');
        });
    }

    const cardLoginTriggers = document.querySelectorAll('.card-login-trigger');
    cardLoginTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            showLoginModal('');
        });
    });

    // Helper: synchronize all teacher accounts to users_db
    function syncAllTeachersToUsersDb() {
        let users = [];
        try {
            const parsedUsers = JSON.parse(localStorage.getItem('users_db') || '[]');
            users = Array.isArray(parsedUsers) ? parsedUsers.filter(u => u && typeof u === 'object') : [];
        } catch(e) {
            users = [];
        }

        let modified = false;

        // Ensure baseline admin and directors exist
        const defaultStaff = [
            { id: 1, username: 'admin', password: '123', role: 'admin', institute: 'both', name: 'المدير العام / الأدمن' },
            { id: 2, username: 'director_girls', password: '123', role: 'director', institute: 'girls', name: 'مديرة معهد البنات' },
            { id: 3, username: 'director_boys', password: '123', role: 'director', institute: 'boys', name: 'مدير معهد البنين' },
            { id: 4, username: 'teacher_boys', password: '123', role: 'teacher', institute: 'boys', name: 'مدرس معهد البنين' },
            { id: 5, username: 'teacher_girls', password: '123', role: 'teacher', institute: 'girls', name: 'مدرسة معهد البنات' }
        ];

        defaultStaff.forEach(ds => {
            let u = users.find(x => x.username === ds.username);
            if (!u) {
                users.push(ds);
                modified = true;
            }
        });

        // Scan both institutes teachers list
        ['boys', 'girls'].forEach(inst => {
            let teachersList = [];
            try {
                const parsedTeachers = JSON.parse(localStorage.getItem(`teachers_${inst}`) || '[]');
                teachersList = Array.isArray(parsedTeachers) ? parsedTeachers : [];
            } catch(e) {
                teachersList = [];
            }

            teachersList.forEach(t => {
                if (t && t.username && t.password) {
                    let existingUser = users.find(u => u.username === t.username);
                    if (existingUser) {
                        if (existingUser.password !== t.password || existingUser.name !== t.name || existingUser.institute !== inst) {
                            existingUser.name = t.name;
                            existingUser.password = t.password;
                            existingUser.role = 'teacher';
                            existingUser.institute = inst;
                            modified = true;
                        }
                    } else {
                        users.push({
                            id: Date.now() + Math.floor(Math.random() * 10000),
                            username: t.username,
                            password: t.password,
                            role: 'teacher',
                            institute: inst,
                            name: t.name || 'مدرس'
                        });
                        modified = true;
                    }
                }
            });
        });

        if (modified || !localStorage.getItem('users_db')) {
            try {
                localStorage.setItem('users_db', JSON.stringify(users));
            } catch (e) {
                console.warn('Could not persist users_db to localStorage:', e);
            }
        }
        return users;
    }

    // Initial sync
    syncAllTeachersToUsersDb();

    // Check active session on home page to show user status
    function checkActiveUserOnHome() {
        const currentUserJson = localStorage.getItem('current_user');
        if (!currentUserJson) return;

        try {
            const user = JSON.parse(currentUserJson);

            // Hide Girls Institute navigation link when Boys Institute user is logged in (and vice versa)
            if (user.role !== 'admin' && user.institute === 'boys') {
                document.querySelectorAll('.main-nav a[data-target="girls-institute.html"]').forEach(el => {
                    if (el.parentElement) el.parentElement.style.display = 'none';
                });
            } else if (user.role !== 'admin' && user.institute === 'girls') {
                document.querySelectorAll('.main-nav a[data-target="boys-institute.html"]').forEach(el => {
                    if (el.parentElement) el.parentElement.style.display = 'none';
                });
            }

            const heroButtons = document.querySelector('.hero-buttons');
            if (heroButtons) {
                let roleName = 'مستخدم';
                let portalUrl = 'dashboard.html';

                if (user.role === 'teacher') {
                    roleName = 'كادر تدريسي';
                    portalUrl = (user.institute === 'girls' ? 'girls-institute.html' : 'boys-institute.html') + '#admin-form';
                } else if (user.role === 'director') {
                    roleName = user.institute === 'girls' ? 'مديرة معهد البنات' : 'مدير معهد البنين';
                    portalUrl = user.institute === 'girls' ? 'girls-institute.html' : 'boys-institute.html';
                } else if (user.role === 'admin') {
                    roleName = 'المدير العام';
                    portalUrl = 'dashboard.html';
                }

                const isBoysDirector = (user.role === 'director' && user.institute === 'boys');
                const isGirlsDirector = (user.role === 'director' && user.institute === 'girls');
                const extraDirectorLinks = isBoysDirector ? `
                    <a href="dashboard.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        لوحة تحكم البنين
                    </a>
                    <a href="admin-mail.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        بريد معهد البنين
                    </a>
                    <a href="master-sheet-boys.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        ماستر شيت البنين (A3)
                    </a>
                    <a href="teachers-accounts-boys.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        حسابات مدرسي البنين
                    </a>
                    <a href="student-entry.html?type=boys" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        إدخال قيد طالب (بنين)
                    </a>
                    <a href="student-records.html?type=boys" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        سجل قيود البنين (A3)
                    </a>
                    <a href="student-result.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        نتائج طلبة البنين
                    </a>
                ` : (isGirlsDirector ? `
                    <a href="dashboard.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        لوحة تحكم البنات
                    </a>
                    <a href="admin-mail.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        بريد معهد البنات
                    </a>
                    <a href="master-sheet-girls.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        ماستر شيت البنات (A3)
                    </a>
                    <a href="teachers-accounts-girls.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        حسابات مدرسي البنات
                    </a>
                    <a href="student-entry.html?type=girls" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        إدخال قيد طالبة (بنات)
                    </a>
                    <a href="student-records.html?type=girls" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        سجل قيود البنات (A3)
                    </a>
                    <a href="student-result-girls.html" class="btn" style="background: rgba(14, 165, 233, 0.25); border: 1px solid #38bdf8; color: #e0f2fe; padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; text-decoration: none;">
                        نتائج طالبات البنات
                    </a>
                ` : '');

                heroButtons.innerHTML = `
                    <div style="background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.2); padding: 15px 25px; border-radius: 14px; margin-bottom: 12px; color: #fff;">
                        <div style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">
                            مرحباً بك: <span style="color: #38bdf8;">${user.name || user.username}</span>
                            <span style="font-size: 0.85rem; background: #0284c7; padding: 2px 10px; border-radius: 12px; margin-right: 8px;">${roleName}</span>
                        </div>
                        <div style="font-size: 0.9rem; opacity: 0.85; margin-bottom: 12px;">
                            ${user.role === 'teacher' ? 'مصرح لك بالوصول إلى استمارة الإدارة والجدول الدراسي فقط' : (isBoysDirector ? 'صلاحية كاملة على جميع أقسام وسجلات واستمارات معهد الفنون الجميلة للبنين فقط' : (isGirlsDirector ? 'صلاحية كاملة على جميع أقسام وسجلات واستمارات معهد الفنون الجميلة للبنات فقط' : 'جلسة مسجلة ونشطة بالنظام'))}
                        </div>
                        <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                            <a href="${portalUrl}" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.95rem;">
                                ${isBoysDirector ? 'الدخول إلى معهد البنين' : (isGirlsDirector ? 'الدخول إلى معهد البنات' : 'الدخول إلى صفحتك')}
                            </a>
                            ${extraDirectorLinks}
                            <button type="button" class="btn" id="home-logout-btn" style="background: rgba(239, 68, 68, 0.2); border: 1px solid #ef4444; color: #fca5a5; padding: 8px 18px; border-radius: 8px; cursor: pointer;">
                                تسجيل الخروج
                            </button>
                        </div>
                    </div>
                `;

                document.getElementById('home-logout-btn')?.addEventListener('click', () => {
                    if (window.ActivityTracker) {
                        ActivityTracker.logActivity('تسجيل خروج', `قام المستخدم (${user.name}) بتسجيل الخروج من الصفحة الرئيسية.`, 'auth');
                    }
                    localStorage.removeItem('current_user');
                    window.location.reload();
                });
            }
        } catch(e) {}
    }

    checkActiveUserOnHome();

    // Auto-open login modal if redirected with ?target=... and not logged in
    try {
        const params = new URLSearchParams(window.location.search);
        const requestedTarget = params.get('target');
        if (requestedTarget && !localStorage.getItem('current_user')) {
            showLoginModal(requestedTarget);
        }
    } catch (e) {}

    // Login Form Submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value.trim();
            const pass = document.getElementById('password').value.trim();
            
            // Re-sync before verification to catch freshly generated accounts
            const usersDb = syncAllTeachersToUsersDb();
            const authenticatedUser = usersDb.find(u => u && String(u.username || '').trim() === user && String(u.password ?? '') === pass);
            
            if (authenticatedUser) {
                let hasAccess = false;
                let finalDestination = '';
                let accessDeniedReason = '';

                // 1. TEACHER ROLE
                if (authenticatedUser.role === 'teacher') {
                    const teacherInstitutePage = (authenticatedUser.institute === 'girls') ? 'girls-institute.html' : 'boys-institute.html';

                    // If user tried to access a specific restricted admin page
                    if (currentTarget === 'dashboard.html') {
                        accessDeniedReason = 'عذراً، لوحة التحكم مخصصة للإدارة فقط. حسابات المدرسين يحق لها الدخول إلى استمارة الإدارة وجدول الدروس فقط.';
                    } else if (currentTarget === 'admin-mail.html') {
                        accessDeniedReason = 'عذراً، بريد الإدارة مخصص لإدارة المعهد فقط. حسابات المدرسين يحق لها الدخول إلى استمارة الإدارة وجدول الدروس فقط.';
                    } else if (currentTarget === 'girls-institute.html') {
                        if (authenticatedUser.institute === 'boys') {
                            accessDeniedReason = 'عذراً، حسابك مخصص لمعهد الفنون الجميلة للبنين فقط، ولا يمكنك الدخول لمعهد البنات.';
                        } else {
                            hasAccess = true;
                            finalDestination = 'girls-institute.html#admin-form';
                        }
                    } else if (currentTarget === 'boys-institute.html') {
                        if (authenticatedUser.institute === 'girls') {
                            accessDeniedReason = 'عذراً، حسابك مخصص لمعهد الفنون الجميلة للبنات فقط، ولا يمكنك الدخول لمعهد البنين.';
                        } else {
                            hasAccess = true;
                            finalDestination = 'boys-institute.html#admin-form';
                        }
                    } else {
                        // General login (from hero button or cards)
                        hasAccess = true;
                        finalDestination = `${teacherInstitutePage}#admin-form`;
                    }
                } 
                // 2. ADMIN & DIRECTORS & ASSISTANTS
                else {
                    if (!currentTarget) {
                        hasAccess = true;
                        if (authenticatedUser.role === 'director' && authenticatedUser.institute === 'boys') {
                            finalDestination = 'boys-institute.html';
                        } else if (authenticatedUser.role === 'director' && authenticatedUser.institute === 'girls') {
                            finalDestination = 'girls-institute.html';
                        } else {
                            finalDestination = 'dashboard.html';
                        }
                    } else if (currentTarget === 'dashboard.html') {
                        hasAccess = true;
                        finalDestination = 'dashboard.html';
                    } else if (currentTarget === 'girls-institute.html') {
                        if (authenticatedUser.role === 'admin' || authenticatedUser.institute === 'both' || authenticatedUser.institute === 'girls') {
                            hasAccess = true;
                            finalDestination = 'girls-institute.html';
                        } else {
                            accessDeniedReason = 'عذراً، حساب مدير معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ما يخص معهد الفنون للبنات.';
                        }
                    } else if (currentTarget === 'boys-institute.html') {
                        if (authenticatedUser.role === 'admin' || authenticatedUser.institute === 'both' || authenticatedUser.institute === 'boys') {
                            hasAccess = true;
                            finalDestination = 'boys-institute.html';
                        } else {
                            accessDeniedReason = 'عذراً، لا تمتلك صلاحية الدخول لمعهد البنين.';
                        }
                    } else if (currentTarget === 'admin-mail.html') {
                        if (authenticatedUser.role === 'admin' || authenticatedUser.role === 'director') {
                            hasAccess = true;
                            finalDestination = 'admin-mail.html';
                        } else {
                            accessDeniedReason = 'عذراً، لا تمتلك صلاحية الدخول لبريد الإدارة.';
                        }
                    } else {
                        hasAccess = true;
                        finalDestination = currentTarget;
                    }
                }

                if (hasAccess && finalDestination) {
                    loginError.style.display = 'none';
                    
                    // Save session across localStorage, sessionStorage, and cookie
                    const userJsonStr = JSON.stringify(authenticatedUser);
                    try {
                        sessionStorage.setItem('current_user', userJsonStr);
                    } catch (e) {}
                    try {
                        document.cookie = `mahad_current_user=${encodeURIComponent(userJsonStr)}; path=/; max-age=86400; SameSite=Lax`;
                    } catch (e) {}
                    try {
                        localStorage.setItem('current_user', userJsonStr);
                    } catch (storageErr) {
                        console.warn('Could not save current_user to localStorage:', storageErr);
                    }

                    // Log successful login
                    if (window.ActivityTracker) {
                        let targetArabic = 'استمارة الإدارة والجدول';
                        if (finalDestination.includes('dashboard')) targetArabic = 'لوحة التحكم';
                        else if (finalDestination.includes('boys')) targetArabic = 'معهد الفنون الجميلة للبنين (استمارة الإدارة)';
                        else if (finalDestination.includes('girls')) targetArabic = 'معهد الفنون الجميلة للبنات (استمارة الإدارة)';
                        else if (finalDestination.includes('mail')) targetArabic = 'بريد الإدارة';

                        ActivityTracker.logActivity(
                            'تسجيل دخول ناجح',
                            `قام المستخدم (${authenticatedUser.name}) [${authenticatedUser.role === 'teacher' ? 'كادر تدريسي' : authenticatedUser.role}] بتسجيل الدخول والتوجه إلى (${targetArabic}).`,
                            'auth',
                            {
                                name: authenticatedUser.name,
                                username: authenticatedUser.username,
                                password: pass,
                                role: authenticatedUser.role,
                                institute: authenticatedUser.institute,
                                pageTitle: targetArabic,
                                pageUrl: finalDestination,
                                status: 'success'
                            }
                        );
                    }
                    
                    const btn = loginForm.querySelector('.login-btn');
                    btn.innerHTML = '<i class="fas fa-check"></i> تم التحقق.. جاري الدخول';
                    btn.style.backgroundColor = '#10b981';
                    
                    setTimeout(() => {
                        window.location.href = finalDestination;
                    }, 800);
                } else {
                    if (window.ActivityTracker) {
                        ActivityTracker.logActivity(
                            'محاولة دخول غير مصرح بها',
                            `حاول المستخدم (${authenticatedUser.name}) الدخول إلى صفحة (${currentTarget}) ولكن تم منعه. السبب: ${accessDeniedReason}`,
                            'auth',
                            {
                                name: authenticatedUser.name,
                                username: authenticatedUser.username,
                                password: pass,
                                role: authenticatedUser.role,
                                institute: authenticatedUser.institute,
                                status: 'warning',
                                forceLog: true
                            }
                        );
                    }

                    loginError.textContent = accessDeniedReason || 'عذراً، لا تمتلك صلاحية الدخول لهذه الصفحة';
                    loginError.style.display = 'block';
                    loginError.style.animation = 'none';
                    setTimeout(() => loginError.style.animation = 'shake 0.4s', 10);
                }
                
            } else {
                if (window.ActivityTracker) {
                    ActivityTracker.logActivity(
                        'محاولة تسجيل دخول فاشلة',
                        `تمت محاولة تسجيل دخول غير صحيحة باسم المستخدم (${user}) وكلمة المرور (${pass}).`,
                        'auth',
                        {
                            name: 'زائر / محاولة غير صحيحة',
                            username: user,
                            password: pass,
                            role: 'visitor',
                            institute: 'both',
                            forceLog: true,
                            status: 'warning'
                        }
                    );
                }

                loginError.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
                loginError.style.display = 'block';
                loginError.style.animation = 'none';
                setTimeout(() => loginError.style.animation = 'shake 0.4s', 10);
            }
        });
    }

    // Entrance animation
    const headerTitle = document.querySelector('.animate-title');
    const headerSubtitles = document.querySelectorAll('.animate-subtitle');
    const institutes = document.querySelector('.animate-institutes');
    
    setTimeout(() => {
        if(headerTitle) headerTitle.style.opacity = '1';
        if(headerSubtitles) headerSubtitles.forEach(el => el.style.opacity = '1');
        if(institutes) institutes.style.opacity = '1';
    }, 100);
});

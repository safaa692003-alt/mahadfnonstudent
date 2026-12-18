/**
 * master-sheet.js
 * Standalone Master Sheet Controller for Boys and Girls Institutes
 * Ministry of Education - General Directorate of Teachers' Preparation
 */

(function () {
    'use strict';

    // 1. Determine institute type
    const isGirls = window.location.pathname.includes('girls');
    const instituteType = isGirls ? 'girls' : 'boys';

    // 1.b Enforce institute access scope for logged-in director/staff
    try {
        const currentUserJson = localStorage.getItem('current_user');
        if (currentUserJson) {
            const currentUser = JSON.parse(currentUserJson);
            if (currentUser && currentUser.role !== 'admin') {
                if (currentUser.institute === 'boys' && isGirls) {
                    alert('عذراً، حساب مدير/كادر معهد البنين مخصص لكل ما يتعلق بمعهد البنين فقط، ولا يمكنه الدخول على ماستر شيت معهد الفنون للبنات.');
                    window.location.href = 'master-sheet-boys.html';
                    return;
                } else if (currentUser.institute === 'girls' && !isGirls) {
                    alert('عذراً، لا تملك صلاحية الدخول لماستر شيت معهد البنين.');
                    window.location.href = 'master-sheet-girls.html';
                    return;
                }
            }
        }
    } catch (e) { }

    // 2. Full official curriculum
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

    const fullCurriculum = {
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
                "كافة الفروع / عام": {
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
                "الثانية": [...generalStage2]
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
                "كافة الفروع / عام": {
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
                "الثانية": [...generalStage2]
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
                "كافة الفروع / عام": {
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
                "الثانية": [...generalStage2]
            }
        }
    };

    // Filter departments strictly matching study stages page:
    // Girls: 2 departments (الفنون التشكيلية، الخط والزخرفة)
    // Boys: 3 departments (الفنون التشكيلية، الخط والزخرفة، الفنون المسرحية)
    const allowedDepts = isGirls
        ? ["الفنون التشكيلية", "الخط والزخرفة"]
        : ["الفنون التشكيلية", "الخط والزخرفة", "الفنون المسرحية"];

    const MASTER_STAGES = ["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة"];
    let activeStage = 'الأولى';

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثانية - قسم الفنون التشكيلية (معهد البنين)
    const STAGE2_PLASTIC_ARTS_BOYS_STUDENTS = [
        "علي هاشم جواد",
        "ادريس صدام فاهم",
        "كرار ثائر عارف",
        "مسلم عقيل ساجت",
        "مهدي علي محسن",
        "جاسم احمد جاسم",
        "امير ابراهيم محمود",
        "حسن منير هاتف",
        "حسين احمد ناظم",
        "حسين علي شاكر",
        "حيدر نصير دغيم",
        "عباس كاظم علي",
        "حسن علي مهلهل",
        "علي عباس فاضل",
        "علي منيف فيصل",
        "حسين علاء عبد الحسين",
        "خضير محمد مجيد",
        "سجاد سلام نحيل",
        "عرفان عدنان حمزة",
        "علي الرضا أحمد وفيق",
        "علي جعفر علي",
        "محمد سالم عبد جهادي",
        "سجاد كريم سعران"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثانية - قسم الفنون المسرحية (معهد البنين)
    const STAGE2_THEATER_BOYS_STUDENTS = [
        "حسين داخل كاظم",
        "حسين علي جبر",
        "حسين علي صالح",
        "حسين فليح عصواد",
        "حسين مناضل صالح عودة",
        "ذو الفقار فراس فالح",
        "سجاد ابراهيم ناصر",
        "سجاد حيدر علاء",
        "عباس احمد جاسم",
        "علي كرار عقيل",
        "علي محسن كريم",
        "علي محمد هادي",
        "محمد بهاء جواد",
        "محمد عدنان رهيف",
        "مصطفى رعد طعيمة",
        "نور المصطفى حربي منشد"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثالثة - فرع الرسم - قسم الفنون التشكيلية (معهد البنين)
    const STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS = [
        "ابراهيم محمد سعدون",
        "امير عباس علي",
        "حسن فلاح عبدالحسين",
        "حسين عباس حنون",
        "حسين علي خيرالله",
        "عبدالله علي جاسم",
        "علاء حسين محمود",
        "علي محمد شاكر",
        "كرار رحيم شاكر",
        "محمد حيدر رزاق",
        "مقتدى سعد بعيوي",
        "يوسف ضرغام فيصل"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثالثة - فرع الكرافيك - قسم الفنون التشكيلية (معهد البنين)
    const STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS = [
        "حسين علي عبد الباري",
        "حيدر عطية فاهم",
        "رضا عطية حمزه",
        "رعد مؤيد بدري",
        "سجاد احمد عباس",
        "سيف سعد عبدالله",
        "عباس مؤيد علي",
        "عبد الرزاق شلاش",
        "عبدالله محمود شاكر",
        "عقيل سلام عجيل",
        "علي رائد شنان",
        "علي عرفان عبد الرضا",
        "محمد علي محمد عبد",
        "مرتضى حاوي حاجم",
        "مسلم عقيل عاجل",
        "مهدي نزار جبار"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثالثة - فرع النحت - قسم الفنون التشكيلية (معهد البنين)
    const STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS = [
        "احمد محمد حسن",
        "حسنين هاشم كاظم",
        "حسين عبدالله كريم",
        "حسين مهند عبدالله",
        "رضا رعد جادر",
        "صادق علي خضير",
        "عباس عبد الزهرة",
        "عباس محمد غفله",
        "كرار نوفل كريم",
        "محمد جاسم محمد",
        "منتظر لفته عاجل"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثالثة - فرع الفخار - قسم الفنون التشكيلية (معهد البنين)
    const STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS = [
        "جعفر مجيد غازي",
        "حسين عماد عبد العباس",
        "زيدان فيصل خزي",
        "سجاد علي حسين",
        "صالح نعمة صباح",
        "عبد الهادي فارس",
        "علي باسم نفات",
        "علي طارق غريب",
        "محمد حاتم مسير",
        "محمد حسن سوادي",
        "محمد عباس سالم",
        "محمد علي كتاب",
        "مرتضى عدنان علي"
    ];

    // القائمة الرسمية المعتمدة لطلبة المرحلة الثالثة - قسم الخط العربي والزخرفة (معهد البنين)
    const STAGE3_CALLIGRAPHY_BOYS_STUDENTS = [
        "اباذر صالح مهدي",
        "احمد وسام جرو",
        "جاسم محمد فرحان",
        "حسن حميد مجيد",
        "حسن علي كامل",
        "حسن مجيد حمزه",
        "حسنين ستار حسوني",
        "حسين خالد مجيد",
        "حسين علي نغيمش",
        "حسين قيس حسين",
        "حسين ميثم نجم",
        "حيدر حسن جبير",
        "سجاد احمد حمزه",
        "عبدالله جبار حسن",
        "عقيل مسلم جابر",
        "قاسم علي درسون",
        "كرار عبدالله علي",
        "محمد حيدر حميد",
        "محمد ذكاء رسول",
        "محمد عباس حنون",
        "محمد علي محمد ناصر",
        "مرتضى هاتف محمد",
        "مصطفى داخل زوهان",
        "مصطفى كمال هادي",
        "مصطفى محمد راضي",
        "مقتدى جاسم عبد الشريف",
        "منتظر نصير دغيم",
        "مؤمل مرتضى فرعون",
        "مؤمل مشتاق فالح"
    ];

    function isStage2PlasticArtsBoys(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'boys' && cleanDept === 'الفنون التشكيلية' && cleanStage === 'الثانية';
    }

    function isStage2TheaterBoys(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'boys' && cleanDept === 'الفنون المسرحية' && cleanStage === 'الثانية';
    }

    function isStage3PaintingPlasticArtsBoys(inst, dept, stage, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون التشكيلية' &&
            cleanStage === 'الثالثة' &&
            (!cleanBranch || cleanBranch === 'فرع الرسم');
    }

    function isStage3GraphicPlasticArtsBoys(inst, dept, stage, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون التشكيلية' &&
            cleanStage === 'الثالثة' &&
            cleanBranch === 'فرع الكرافيك';
    }

    function isStage3SculpturePlasticArtsBoys(inst, dept, stage, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون التشكيلية' &&
            cleanStage === 'الثالثة' &&
            cleanBranch === 'فرع النحت';
    }

    function isStage3PotteryPlasticArtsBoys(inst, dept, stage, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون التشكيلية' &&
            cleanStage === 'الثالثة' &&
            cleanBranch === 'فرع الفخار';
    }

    function isStage1PlasticArtsBoys(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون التشكيلية' &&
            (cleanStage === 'الأولى' || cleanStage === 'الأول');
    }

    const STAGE1_PLASTIC_ARTS_BOYS_STUDENTS = [
        "جعفر على فهد فرهود",
        "كرار علاء هاشم عبد",
        "مصطفى جمال سعد طشاش",
        "عبد الحي ميثاق سكران",
        "حيدر منصور حيدر منصور",
        "علي حيدر ذياب سوادي",
        "حسين محمد عامر اسماعيل",
        "علي كريم طارش دحل",
        "علي جميل رهل ظفير",
        "حسين سهيل راشد حسين",
        "رضا حيدر خلاوي محمد",
        "العباس رافد طه",
        "علي احمد باقر",
        "مصطفى فاهم عليوي"
    ];

    function isStage1TheaterBoys(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'boys' &&
            cleanDept === 'الفنون المسرحية' &&
            (cleanStage === 'الأولى' || cleanStage === 'الأول');
    }

    const STAGE1_THEATER_BOYS_STUDENTS = [
        "علي فاضل حمد مكوار",
        "حسين كريم زغير بجاي",
        "عبد الله حيدر حميد جبار",
        "سجاد حامد كوزان جبار",
        "محمد حيدر عبد الواحد حمد",
        "جعفر محمد عطشان سلمان",
        "سيف حيدر سوران عبد الحسن",
        "علي فارس عبد الحسين حنوف",
        "علي محمد داخل منصور"
    ];

    // القائمة الرسمية المعتمدة لطالبات المرحلة الأولى - قسم الفنون التشكيلية (معهد البنات)
    const STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS = [
        "اسراء عمار محمد",
        "ايات سعد إبراهيم",
        "اية وميض جواد",
        "بسملة غازي مجبل",
        "بنين علاء طبيب",
        "بنين وسام تركي",
        "جنة محمد هادي",
        "حنين سالم هلال",
        "حوراء حسون جبير",
        "حوراء رائد جهاد",
        "حوراء عبد الحر گعيم",
        "حوراء علي كريم",
        "الحوراء ياس خضير",
        "خديجة الكبرى ريسان صاحب",
        "رتاج علي عبد القادر",
        "رحاب علي عزيز",
        "رحمة صمود حسن",
        "رقية إبراهيم محمد",
        "رقية علي مهدي",
        "رقية مثنى سريح",
        "رقية محمد مشكور",
        "رهف احمد تركي",
        "رهف مثنى سعدون",
        "ريماس عدي إبراهيم",
        "زهراء احمد صياح",
        "زهراء حسن هباس",
        "زهراء حيدر عبد الله",
        "زهراء عقيل غني",
        "زهراء علي كاظم",
        "زهراء قاسم حسوني",
        "زهراء مطشر مجهول",
        "زهراء مناف ناجي",
        "زينب حسين حمد",
        "زينب سعد غريب",
        "زينب علي عبد الحسين",
        "زينب ميلاد صباح",
        "زينب ياسر حسن",
        "سراج حميد مجيد",
        "سكينة علي جاسم",
        "سما باسم جليل",
        "شفاء حميد جبار",
        "شمس ثامر جواد",
        "طيبة سلام والي",
        "علا عمار رعد",
        "عليه غانم هلال",
        "غدير صالح عبد",
        "فاطمة ارشد عبد السلام",
        "فاطمة جلال فرحان",
        "فاطمة حسن عبد",
        "فاطمة حسين علوان",
        "فاطمة حسين علي",
        "فاطمة حيدر عبد الكريم",
        "فاطمة رعد داخل",
        "فاطمة رياض حسن",
        "فاطمة ستار جبير",
        "فاطمة سعد عبادي",
        "فاطمة صباح حسن",
        "فاطمة صلاح قاسم",
        "فاطمة علي جابر",
        "فاطمة علي حبيب",
        "فاطمة علي قاسم",
        "فاطمة علي كريم",
        "فاطمة علي ناظم",
        "فاطمة محمد عامر",
        "فاطمة مرتضى حاكم",
        "فاطمة نبيل فاضل",
        "قسم احمد تركي",
        "كوثر قيس باقر",
        "مريم أنور صبيح",
        "ملاك رائد حسن",
        "ملاك نوري عاجل",
        "ملك علي جبار",
        "نرجس علي محسن",
        "نور الهدى امير عبد العالي",
        "نور الهدى فائز شاكر",
        "نور فراس جواد",
        "نور فليح عبد نور",
        "هبة محمد يحيى",
        "ورود غالب كاظم",
        "وسن خالد عبد العزيز"
    ];

    function isStage1PlasticArtsGirls(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'girls' && cleanDept === 'الفنون التشكيلية' && cleanStage === 'الأولى';
    }

    function getStage1PlasticArtsGirlsStudentId(index) {
        if (index < 0 || index >= STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS.length) return '';
        return `tsh${String(index + 1).padStart(4, '0')}`;
    }

    function isStage3CalligraphyBoys(inst, dept, stage) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        return inst === 'boys' &&
            (cleanDept === 'الخط والزخرفة' || cleanDept === 'الخط العربي والزخرفة') &&
            cleanStage === 'الثالثة';
    }

    function getRosterSlotId(dept, stage, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();

        if (cleanStage === 'الأولى') return 'الأولى';
        if (cleanStage === 'الثانية') return 'الثانية';

        if (cleanStage === 'الثالثة') {
            if (cleanDept === 'الفنون التشكيلية') {
                if (cleanBranch.includes('كرافيك')) return 'الثالثة_كرافيك';
                if (cleanBranch.includes('نحت')) return 'الثالثة_نحت';
                if (cleanBranch.includes('فخار')) return 'الثالثة_فخار';
                if (cleanBranch.includes('رسم')) return 'الثالثة';
                return 'الثالثة';
            }
            if (cleanDept === 'الخط والزخرفة') return 'الثالثة_عام';
            if (cleanDept === 'الفنون المسرحية') {
                if (cleanBranch.includes('إخراج') || cleanBranch.includes('اخراج')) return 'الثالثة_اخراج';
                return 'الثالثة_تمثيل';
            }
        }

        if (cleanStage === 'الرابعة' || cleanStage === 'الخامسة') {
            if (cleanDept === 'الفنون التشكيلية') {
                if (cleanBranch.includes('كرافيك')) return `${cleanStage}_كرافيك`;
                if (cleanBranch.includes('نحت')) return `${cleanStage}_نحت`;
                if (cleanBranch.includes('فخار')) return `${cleanStage}_فخار`;
                if (cleanBranch.includes('رسم')) return `${cleanStage}_رسم`;
            }
            if (cleanDept === 'الخط والزخرفة') return cleanStage;
            if (cleanDept === 'الفنون المسرحية') {
                if (cleanBranch.includes('إخراج') || cleanBranch.includes('اخراج')) return `${cleanStage}_اخراج`;
                return `${cleanStage}_تمثيل`;
            }
        }
        return cleanStage;
    }

    const PLASTIC_ARTS_STAGE4_STAGE3_PAIRS = [
        { stage4: 'الرابعة_رسم', stage3: 'الثالثة', branch: 'فرع الرسم' },
        { stage4: 'الرابعة_فخار', stage3: 'الثالثة_فخار', branch: 'فرع الفخار' },
        { stage4: 'الرابعة_نحت', stage3: 'الثالثة_نحت', branch: 'فرع النحت' },
        { stage4: 'الرابعة_كرافيك', stage3: 'الثالثة_كرافيك', branch: 'فرع الكرافيك' }
    ];

    function normalizeArabicRosterName(name) {
        return String(name || '')
            .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
            .replace(/\s+/g, ' ')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .trim();
    }

    function getStage4BlockedNamesForPlasticArtsBranch(savedRosters, pair) {
        const blocked = new Set();
        const art = savedRosters && savedRosters['الفنون التشكيلية'];
        if (art && Array.isArray(art[pair.stage4])) {
            art[pair.stage4].forEach(n => {
                const norm = normalizeArabicRosterName(n);
                if (norm) blocked.add(norm);
            });
        }
        ['الدور الأول', 'الدور الثاني'].forEach(round => {
            try {
                const rawMs = localStorage.getItem(`master_sheet_boys_الفنون التشكيلية_${pair.branch}_الرابعة_${round}`);
                const rows = rawMs ? JSON.parse(rawMs) : [];
                if (Array.isArray(rows)) {
                    rows.forEach(r => {
                        const norm = normalizeArabicRosterName(r && r.name);
                        if (norm) blocked.add(norm);
                    });
                }
            } catch (e) { }
        });
        return blocked;
    }

    function dedupeStage4FromStage3PlasticArtsBoys() {
        try {
            const storageKey = 'boys_official_rosters_by_dept_stage_v6';
            const raw = localStorage.getItem(storageKey);
            let savedRosters = null;
            if (raw) {
                try { savedRosters = JSON.parse(raw); } catch (e) { savedRosters = null; }
            }

            let rostersChanged = false;
            PLASTIC_ARTS_STAGE4_STAGE3_PAIRS.forEach(pair => {
                const blocked = getStage4BlockedNamesForPlasticArtsBranch(savedRosters, pair);
                if (blocked.size === 0) return;

                if (savedRosters && savedRosters['الفنون التشكيلية'] && Array.isArray(savedRosters['الفنون التشكيلية'][pair.stage3])) {
                    const orig = savedRosters['الفنون التشكيلية'][pair.stage3];
                    const filtered = orig.filter(n => {
                        const norm = normalizeArabicRosterName(n);
                        return !norm || !blocked.has(norm);
                    });
                    if (filtered.length !== orig.length) {
                        savedRosters['الفنون التشكيلية'][pair.stage3] = filtered;
                        rostersChanged = true;
                    }
                }

                const isPainting = pair.branch === 'فرع الرسم';
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (!key) continue;
                    const isMasterKey = key.startsWith('master_sheet_boys_الفنون التشكيلية_') && key.includes('_الثالثة_') && (
                        key.includes(`_${pair.branch}_`) || (isPainting && !key.includes('_فرع '))
                    );
                    const isMarksKey = key.startsWith('marks_boys_الفنون التشكيلية_') && key.includes('_الثالثة_') && (
                        key.includes(`_${pair.branch}_`) || (isPainting && !key.includes('_فرع '))
                    );
                    if (!isMasterKey && !isMarksKey) continue;

                    let rows = null;
                    try { rows = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { rows = null; }
                    if (!Array.isArray(rows)) continue;

                    let changed = false;
                    const filteredRows = rows.filter(r => {
                        if (!r || !r.name) return true;
                        const norm = normalizeArabicRosterName(r.name);
                        if (norm && blocked.has(norm)) {
                            changed = true;
                            return false;
                        }
                        return true;
                    });

                    if (changed) {
                        const finalRows = isMarksKey
                            ? filteredRows.map((r, idx) => ({ ...r, seq: idx + 1 }))
                            : filteredRows;
                        localStorage.setItem(key, JSON.stringify(finalRows));
                    }
                }
            });

            if (rostersChanged && savedRosters) {
                localStorage.setItem(storageKey, JSON.stringify(savedRosters));
            }
        } catch (e) {
            console.warn('Error deduplicating Stage 4 from Stage 3 Plastic Arts:', e);
        }
    }

    function getOfficialBoysRoster(inst, dept, stage, branch = '') {
        let savedRosters = null;
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const slotId = getRosterSlotId(cleanDept, stage, branch);
        try {
            const storageKey = inst === 'girls'
                ? 'girls_official_rosters_by_dept_stage_v1'
                : 'boys_official_rosters_by_dept_stage_v6';
            const raw = localStorage.getItem(storageKey);
            if (raw) {
                savedRosters = JSON.parse(raw);
                const list = savedRosters && savedRosters[cleanDept] && savedRosters[cleanDept][slotId];
                if (Array.isArray(list)) {
                    if (inst === 'boys' && cleanDept === 'الفنون التشكيلية') {
                        const pair = PLASTIC_ARTS_STAGE4_STAGE3_PAIRS.find(p => p.stage3 === slotId);
                        if (pair) {
                            const blocked = getStage4BlockedNamesForPlasticArtsBranch(savedRosters, pair);
                            if (blocked.size > 0) {
                                return list.filter(n => !blocked.has(normalizeArabicRosterName(n)));
                            }
                        }
                    }
                    return list;
                }
            }
        } catch (e) { }

        const filterStage3Fallback = (fallbackList, stage3SlotId) => {
            const pair = PLASTIC_ARTS_STAGE4_STAGE3_PAIRS.find(p => p.stage3 === stage3SlotId);
            if (!pair) return fallbackList;
            const blocked = getStage4BlockedNamesForPlasticArtsBranch(savedRosters, pair);
            if (blocked.size === 0) return fallbackList;
            return fallbackList.filter(n => !blocked.has(normalizeArabicRosterName(n)));
        };

        if (isStage1PlasticArtsBoys(inst, dept, stage)) return STAGE1_PLASTIC_ARTS_BOYS_STUDENTS;
        if (isStage1TheaterBoys(inst, dept, stage)) return STAGE1_THEATER_BOYS_STUDENTS;
        if (isStage1PlasticArtsGirls(inst, dept, stage)) return STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS;
        if (isStage2PlasticArtsBoys(inst, dept, stage)) return STAGE2_PLASTIC_ARTS_BOYS_STUDENTS;
        if (isStage2TheaterBoys(inst, dept, stage)) return STAGE2_THEATER_BOYS_STUDENTS;
        if (isStage3GraphicPlasticArtsBoys(inst, dept, stage, branch)) return filterStage3Fallback(STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS, 'الثالثة_كرافيك');
        if (isStage3SculpturePlasticArtsBoys(inst, dept, stage, branch)) return filterStage3Fallback(STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS, 'الثالثة_نحت');
        if (isStage3PotteryPlasticArtsBoys(inst, dept, stage, branch)) return filterStage3Fallback(STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS, 'الثالثة_فخار');
        if (isStage3PaintingPlasticArtsBoys(inst, dept, stage, branch)) return filterStage3Fallback(STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS, 'الثالثة');
        if (isStage3CalligraphyBoys(inst, dept, stage)) return STAGE3_CALLIGRAPHY_BOYS_STUDENTS;
        return null;
    }

    function applyStage3PotteryBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage3_pottery_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage3PotterySubjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                "الجداريات", "نحت فخاري", "فخار عملي", "كيمياء زجاج", "تصميم"
            ];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage3PotterySubjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون التشكيلية_فرع الفخار_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
            });

            const defaultMasterRows = STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثالثة',
                dept: 'الفنون التشكيلية',
                branch: 'فرع الفخار',
                rank: '',
                grades: new Array(stage3PotterySubjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_فرع الفخار_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 3 Pottery Boys roster:', e);
        }
    }

    function applyStage3SculptureBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage3_sculpture_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage3SculptureSubjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                "الإنشاء ( نحتي )", "جداريات", "تشريح", "نحت عملي"
            ];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage3SculptureSubjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون التشكيلية_فرع النحت_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
            });

            const defaultMasterRows = STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثالثة',
                dept: 'الفنون التشكيلية',
                branch: 'فرع النحت',
                rank: '',
                grades: new Array(stage3SculptureSubjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_فرع النحت_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 3 Sculpture Boys roster:', e);
        }
    }

    function applyStage3GraphicBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage3_graphic_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage3GraphicSubjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط والألوان والكرافيك",
                "الألوان", "كرافيك عملي", "تصميم"
            ];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage3GraphicSubjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون التشكيلية_فرع الكرافيك_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
            });

            const defaultMasterRows = STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثالثة',
                dept: 'الفنون التشكيلية',
                branch: 'فرع الكرافيك',
                rank: '',
                grades: new Array(stage3GraphicSubjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_فرع الكرافيك_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 3 Graphic Boys roster:', e);
        }
    }

    function applyStage3PaintingBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage3_painting_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage3PaintingSubjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                "طرائق تدريس التربية الفنية", "تاريخ الفن التشكيلي", "التخطيط", "الألوان",
                "الإنشاء ( تصويري )", "جداريات", "التشريح"
            ];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage3PaintingSubjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون التشكيلية_فرع الرسم_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
                localStorage.setItem(`marks_boys_الفنون التشكيلية_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
            });

            const defaultMasterRows = STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثالثة',
                dept: 'الفنون التشكيلية',
                branch: 'فرع الرسم',
                rank: '',
                grades: new Array(stage3PaintingSubjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_فرع الرسم_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 3 Painting Boys roster:', e);
        }
    }

    function applyStage2TheaterBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage2_theater_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k) continue;
                if ((k.startsWith('marks_boys_') || k.startsWith('master_sheet_boys_')) &&
                    k.includes('الفنون المسرحية') && k.includes('الثانية')) {
                    keysToRemove.push(k);
                }
            }
            keysToRemove.forEach(k => localStorage.removeItem(k));

            const stage2Subjects = [...generalStage2];
            const branches = ['فرع التمثيل', 'فرع الإخراج', 'كافة الفروع', 'كافة الفروع / عام', ''];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE2_THEATER_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage2Subjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون المسرحية_الثانية_${sub}`, JSON.stringify(defaultAdminRows));
                branches.forEach(br => {
                    if (br) {
                        localStorage.setItem(`marks_boys_الفنون المسرحية_${br}_الثانية_${sub}`, JSON.stringify(defaultAdminRows));
                    }
                });
            });

            const defaultMasterRows = STAGE2_THEATER_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثانية',
                dept: 'الفنون المسرحية',
                branch: 'عام',
                rank: '',
                grades: new Array(stage2Subjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون المسرحية_الثانية_${round}`, JSON.stringify(defaultMasterRows));
                branches.forEach(br => {
                    if (br && br !== 'كافة الفروع / عام') {
                        localStorage.setItem(`master_sheet_boys_الفنون المسرحية_${br}_الثانية_${round}`, JSON.stringify(defaultMasterRows));
                    }
                });
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 2 Theater Boys roster:', e);
        }
    }

    function applyStage2PlasticArtsBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage2_plastic_arts_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k) continue;
                if ((k.startsWith('marks_boys_') || k.startsWith('master_sheet_boys_')) &&
                    k.includes('الفنون التشكيلية') && k.includes('الثانية')) {
                    keysToRemove.push(k);
                }
            }
            keysToRemove.forEach(k => localStorage.removeItem(k));

            const stage2Subjects = [...generalStage2];
            const branches = ['فرع الرسم', 'فرع النحت', 'فرع الفخار', 'فرع الكرافيك', 'كافة الفروع', 'كافة الفروع / عام', ''];

            const defaultAdminRows = [];
            for (let i = 0; i < 24; i++) {
                const stuName = STAGE2_PLASTIC_ARTS_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage2Subjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الفنون التشكيلية_الثانية_${sub}`, JSON.stringify(defaultAdminRows));
                branches.forEach(br => {
                    if (br) {
                        localStorage.setItem(`marks_boys_الفنون التشكيلية_${br}_الثانية_${sub}`, JSON.stringify(defaultAdminRows));
                    }
                });
            });

            const defaultMasterRows = STAGE2_PLASTIC_ARTS_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثانية',
                dept: 'الفنون التشكيلية',
                branch: 'عام',
                rank: '',
                grades: new Array(stage2Subjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_الثانية_${round}`, JSON.stringify(defaultMasterRows));
                branches.forEach(br => {
                    if (br && br !== 'كافة الفروع / عام') {
                        localStorage.setItem(`master_sheet_boys_الفنون التشكيلية_${br}_الثانية_${round}`, JSON.stringify(defaultMasterRows));
                    }
                });
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 2 Plastic Arts Boys roster:', e);
        }
    }

    function applyStage3CalligraphyBoysRoster() {
        const ROSTER_VERSION_KEY = 'stage3_calligraphy_boys_roster_v2026_1';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage3CalligraphySubjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب التخصصي",
                "طرائق تدريس التربية الفنية", "تاريخ الخط والزخرفة", "محاكاة", "تقنيات مواد",
                "الخط العربي", "فن الزخرفة"
            ];
            const branches = ['فرع الخط العربي', 'فرع الزخرفة', 'كافة الفروع', 'كافة الفروع / عام', ''];

            const defaultAdminRows = [];
            const rowCount = Math.max(24, STAGE3_CALLIGRAPHY_BOYS_STUDENTS.length);
            for (let i = 0; i < rowCount; i++) {
                const stuName = STAGE3_CALLIGRAPHY_BOYS_STUDENTS[i] || '';
                defaultAdminRows.push({
                    seq: i + 1,
                    stuid: '',
                    name: stuName,
                    f1: '',
                    h1: '',
                    f2: '',
                    saei: '',
                    finalExam: '',
                    finalGrade: '',
                    makeUp: '',
                    finalMakeup: ''
                });
            }

            stage3CalligraphySubjects.forEach(sub => {
                localStorage.setItem(`marks_boys_الخط والزخرفة_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
                branches.forEach(br => {
                    if (br) {
                        localStorage.setItem(`marks_boys_الخط والزخرفة_${br}_الثالثة_${sub}`, JSON.stringify(defaultAdminRows));
                    }
                });
            });

            const defaultMasterRows = STAGE3_CALLIGRAPHY_BOYS_STUDENTS.map((stuName) => ({
                stuid: '',
                name: stuName,
                stage: 'الثالثة',
                dept: 'الخط والزخرفة',
                branch: 'عام',
                rank: '',
                grades: new Array(stage3CalligraphySubjects.length).fill('')
            }));

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                localStorage.setItem(`master_sheet_boys_الخط والزخرفة_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
                branches.forEach(br => {
                    if (br && br !== 'كافة الفروع / عام') {
                        localStorage.setItem(`master_sheet_boys_الخط والزخرفة_${br}_الثالثة_${round}`, JSON.stringify(defaultMasterRows));
                    }
                });
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 3 Calligraphy Boys roster:', e);
        }
    }

    function applyStage1PlasticArtsGirlsRoster() {
        const ROSTER_VERSION_KEY = 'stage1_plastic_arts_girls_roster_v2026_2';
        if (localStorage.getItem(ROSTER_VERSION_KEY) === 'applied') return;

        try {
            const stage1Subjects = [
                "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "اللغة الكردية",
                "تاريخ الفنون الجميلة", "عناصر واسس العمل الفني", "الموسيقى والإنشاد",
                "التصوير الفوتوغرافي", "علم النفس التربوي", "الأشغال اليدوية",
                "التخطيط والألوان والكرافيك", "الخط العربي والزخرفة", "فن التمثيل", "التربية الرياضية"
            ];
            const branches = ['فرع الرسم', 'فرع النحت', 'فرع الفخار', 'فرع الكرافيك', 'كافة الفروع', 'كافة الفروع / عام', ''];

            const rowsPerForm = 25;
            const totalForms = Math.ceil(STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS.length / rowsPerForm);
            const totalRowCount = totalForms * rowsPerForm;
            const buildDefaultAdminRows = (existingRows) => {
                const rows = [];
                const len = Math.max(totalRowCount, Array.isArray(existingRows) ? existingRows.length : 0);
                for (let i = 0; i < len; i++) {
                    const prev = (Array.isArray(existingRows) && existingRows[i]) ? existingRows[i] : {};
                    const stuName = STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS[i] !== undefined
                        ? STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS[i]
                        : (prev.name || '');
                    const stuId = i < STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS.length
                        ? getStage1PlasticArtsGirlsStudentId(i)
                        : (prev.stuid || '');
                    rows.push({
                        seq: i + 1,
                        stuid: stuId,
                        name: stuName,
                        f1: prev.f1 || '',
                        h1: prev.h1 || '',
                        f2: prev.f2 || '',
                        saei: prev.saei || '',
                        finalExam: prev.finalExam || '',
                        finalGrade: prev.finalGrade || '',
                        makeUp: prev.makeUp || '',
                        finalMakeup: prev.finalMakeup || ''
                    });
                }
                return rows;
            };

            const setAdminRowsForKey = (key) => {
                let existing = null;
                try { existing = JSON.parse(localStorage.getItem(key)); } catch (e) { existing = null; }
                localStorage.setItem(key, JSON.stringify(buildDefaultAdminRows(existing)));
            };

            stage1Subjects.forEach(sub => {
                setAdminRowsForKey(`marks_girls_الفنون التشكيلية_الأولى_${sub}`);
                branches.forEach(br => {
                    if (br) {
                        setAdminRowsForKey(`marks_girls_الفنون التشكيلية_${br}_الأولى_${sub}`);
                    }
                });
            });

            const buildMasterRows = (existingRows) => STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS.map((stuName, idx) => {
                const prev = (Array.isArray(existingRows) && existingRows[idx]) ? existingRows[idx] : {};
                return {
                    stuid: getStage1PlasticArtsGirlsStudentId(idx),
                    name: stuName,
                    stage: 'الأولى',
                    dept: 'الفنون التشكيلية',
                    branch: prev.branch || 'عام',
                    rank: prev.rank || '',
                    grades: Array.isArray(prev.grades) && prev.grades.length === stage1Subjects.length
                        ? prev.grades
                        : new Array(stage1Subjects.length).fill('')
                };
            });

            const setMasterRowsForKey = (key) => {
                let existing = null;
                try { existing = JSON.parse(localStorage.getItem(key)); } catch (e) { existing = null; }
                localStorage.setItem(key, JSON.stringify(buildMasterRows(existing)));
            };

            ['الدور الأول', 'الدور الثاني'].forEach(round => {
                setMasterRowsForKey(`master_sheet_girls_الفنون التشكيلية_الأولى_${round}`);
                branches.forEach(br => {
                    if (br && br !== 'كافة الفروع / عام') {
                        setMasterRowsForKey(`master_sheet_girls_الفنون التشكيلية_${br}_الأولى_${round}`);
                    }
                });
            });

            localStorage.setItem(ROSTER_VERSION_KEY, 'applied');
        } catch (e) {
            console.warn('Error applying Stage 1 Plastic Arts Girls roster:', e);
        }
    }

    applyStage2PlasticArtsBoysRoster();
    applyStage2TheaterBoysRoster();
    applyStage3PaintingBoysRoster();
    applyStage3GraphicBoysRoster();
    applyStage3SculptureBoysRoster();
    applyStage3PotteryBoysRoster();
    applyStage3CalligraphyBoysRoster();
    applyStage1PlasticArtsGirlsRoster();
    dedupeStage4FromStage3PlasticArtsBoys();

    function getMasterSubjects(dept, stage, branch = '') {
        let cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        let cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        let cleanBranch = (branch || '').trim();

        if (cleanDept && fullCurriculum[cleanDept]) {
            const deptObj = fullCurriculum[cleanDept];
            if (cleanBranch && cleanBranch !== 'كافة الفروع / عام' && deptObj.branches && deptObj.branches[cleanBranch] && deptObj.branches[cleanBranch].stages && deptObj.branches[cleanBranch].stages[cleanStage]) {
                return deptObj.branches[cleanBranch].stages[cleanStage];
            }
            if (deptObj.branches && deptObj.branches["كافة الفروع / عام"] && deptObj.branches["كافة الفروع / عام"].stages && deptObj.branches["كافة الفروع / عام"].stages[cleanStage]) {
                return deptObj.branches["كافة الفروع / عام"].stages[cleanStage];
            }
            if (deptObj.stages && deptObj.stages[cleanStage]) {
                return deptObj.stages[cleanStage];
            }
            if (deptObj.branches) {
                const firstBr = Object.keys(deptObj.branches)[0];
                if (deptObj.branches[firstBr]?.stages?.[cleanStage]) {
                    return deptObj.branches[firstBr].stages[cleanStage];
                }
            }
        }

        return (cleanStage === 'الأولى' || cleanStage === 'الثانية') ? [...generalStage1] : [
            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "الحاسوب", "طرائق التدريس", "تاريخ الفن"
        ];
    }

    function getMasterStorageKey(inst, dept, stage, round, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').trim();
        const cleanRound = (round || 'الدور الأول').trim();

        if (inst === 'boys' && (cleanStage === 'الأولى' || cleanStage === 'الثانية')) {
            const effDept = (cleanDept === 'الفنون المسرحية') ? 'الفنون المسرحية' : 'الفنون التشكيلية';
            return `master_sheet_${inst}_${effDept}_${cleanStage}_${cleanRound}`;
        }

        if (cleanBranch && cleanBranch !== 'كافة الفروع / عام' && cleanBranch !== 'كافة الفروع' && cleanBranch !== 'عام') {
            return `master_sheet_${inst}_${cleanDept}_${cleanBranch}_${cleanStage}_${cleanRound}`;
        }
        return `master_sheet_${inst}_${cleanDept}_${cleanStage}_${cleanRound}`;
    }

    function sanitizeGradeVal(val) {
        if (val === null || val === undefined) return '';
        const str = String(val).trim();
        if (str === '' || str.toLowerCase() === 'null' || str.toLowerCase() === 'undefined' || str.toLowerCase() === 'nan') {
            return '';
        }
        return str;
    }

    function sanitizeGradesList(grades, expectedLength = 0) {
        const src = Array.isArray(grades) ? grades : [];
        const len = Math.max(expectedLength, src.length);
        const out = new Array(len).fill('');
        for (let i = 0; i < len; i++) {
            out[i] = sanitizeGradeVal(src[i]);
        }
        return out;
    }

    function cleanupNullGradesInStorage() {
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (!key) continue;
                if (key.startsWith('master_sheet_')) {
                    const raw = localStorage.getItem(key);
                    if (!raw || (!raw.includes('null') && !raw.includes('undefined'))) continue;
                    const rows = JSON.parse(raw);
                    if (!Array.isArray(rows)) continue;
                    let changed = false;
                    rows.forEach(r => {
                        if (!r || !Array.isArray(r.grades)) return;
                        for (let gIdx = 0; gIdx < r.grades.length; gIdx++) {
                            const clean = sanitizeGradeVal(r.grades[gIdx]);
                            if (r.grades[gIdx] !== clean) {
                                r.grades[gIdx] = clean;
                                changed = true;
                            }
                        }
                    });
                    if (changed) {
                        localStorage.setItem(key, JSON.stringify(rows));
                    }
                } else if (key.startsWith('marks_')) {
                    const raw = localStorage.getItem(key);
                    if (!raw || (!raw.includes('null') && !raw.includes('undefined'))) continue;
                    const rows = JSON.parse(raw);
                    if (!Array.isArray(rows)) continue;
                    let changed = false;
                    const fields = ['f1', 'h1', 'f2', 'saei', 'finalExam', 'finalGrade', 'makeUp', 'finalMakeup'];
                    rows.forEach(r => {
                        if (!r) return;
                        fields.forEach(f => {
                            if (r[f] !== undefined) {
                                const clean = sanitizeGradeVal(r[f]);
                                if (r[f] !== clean) {
                                    r[f] = clean;
                                    changed = true;
                                }
                            }
                        });
                    });
                    if (changed) {
                        localStorage.setItem(key, JSON.stringify(rows));
                    }
                }
            }
        } catch (e) {
            console.warn('Error cleaning null grades:', e);
        }
    }

    cleanupNullGradesInStorage();

    function rowHasAnyGrade(r) {
        if (!r) return false;
        const fields = [r.f1, r.h1, r.f2, r.saei, r.finalExam, r.finalGrade, r.finalFinal, r.makeUp, r.makeupExam, r.finalMakeup];
        return fields.some(v => sanitizeGradeVal(v) !== '');
    }

    function isGeneralBranchName(branch) {
        const b = (branch || '').trim();
        return !b || b === 'عام' || b === 'كافة الفروع' || b === 'كافة الفروع / عام';
    }

    function findAdminMarksForSubject(inst, dept, stage, subject, branch = '') {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const rawBranch = (branch || '').trim();
        const isGeneral = isGeneralBranchName(rawBranch);
        const cleanBranch = isGeneral ? '' : rawBranch.replace(/^فرع\s+/, '').trim();
        const fullBranch = cleanBranch ? (cleanBranch.startsWith('فرع ') ? cleanBranch : `فرع ${cleanBranch}`) : '';

        const candidateKeys = [];
        if (!isGeneral && fullBranch) {
            candidateKeys.push(`marks_${inst}_${cleanDept}_${fullBranch}_${cleanStage}_${subject}`);
            candidateKeys.push(`marks_${inst}_${cleanDept}_${cleanBranch}_${cleanStage}_${subject}`);
            candidateKeys.push(`marks_${inst}_قسم ${cleanDept}_${fullBranch}_المرحلة ${cleanStage}_${subject}`);
            candidateKeys.push(`marks_${inst}_قسم ${cleanDept}_${cleanBranch}_المرحلة ${cleanStage}_${subject}`);
        } else {
            candidateKeys.push(`marks_${inst}_${cleanDept}_كافة الفروع_${cleanStage}_${subject}`);
            candidateKeys.push(`marks_${inst}_${cleanDept}_كافة الفروع / عام_${cleanStage}_${subject}`);
        }
        candidateKeys.push(`marks_${inst}_${cleanDept}_${cleanStage}_${subject}`);
        candidateKeys.push(`marks_${inst}_قسم ${cleanDept}_المرحلة ${cleanStage}_${subject}`);

        let fallbackWithNames = null;
        let bestWithGrades = null;
        let bestScore = 0;

        const inspectKey = (k) => {
            const raw = localStorage.getItem(k);
            if (!raw) return;
            try {
                const parsed = JSON.parse(raw);
                if (!Array.isArray(parsed) || parsed.length === 0) return;
                const gradeCount = parsed.filter(rowHasAnyGrade).length;
                const makeupCount = parsed.filter(r => r && (sanitizeGradeVal(r.makeUp) !== '' || sanitizeGradeVal(r.finalMakeup) !== '')).length;
                const score = (gradeCount * 100) + (makeupCount * 10);
                if (score > bestScore) {
                    bestScore = score;
                    bestWithGrades = parsed;
                } else if (!fallbackWithNames && parsed.some(r => r && (r.stuid || r.name))) {
                    fallbackWithNames = parsed;
                }
            } catch (e) { }
        };

        for (const k of candidateKeys) {
            inspectKey(k);
        }

        if (bestScore === 0) {
            const isGeneralStage = (cleanStage === 'الأولى' || cleanStage === 'الثانية');
            const prefix = `marks_${inst}_`;
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || !k.startsWith(prefix)) continue;
                if (candidateKeys.includes(k)) continue;
                if (k.includes(cleanDept) && k.includes(cleanStage) && (k.endsWith(`_${subject}`) || k.includes(`_${subject}_`))) {
                    if (isGeneral || isGeneralStage || k.includes(cleanBranch) || k.includes(fullBranch) || k.includes('كافة الفروع') || k.includes('_عام_')) {
                        inspectKey(k);
                    }
                }
            }
        }

        return bestWithGrades || fallbackWithNames;
    }

    function normalizeArabicName(name) {
        return String(name || '')
            .replace(/\s+/g, ' ')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .replace(/ة/g, 'ه')
            .trim();
    }

    // خريطة ربط أسماء الطلبة والطالبات بأرقام قيودهم الرسمية في سجل القيد العام (A3)
    const OFFICIAL_RECORDS_REGNUM_MAP = (function () {
        const boysMap = {};
        const girlsMap = {};
        const addBoys = (list, startNum) => {
            list.forEach((n, idx) => {
                boysMap[normalizeArabicName(n)] = `${startNum + idx}/ب`;
            });
        };
        addBoys(STAGE2_PLASTIC_ARTS_BOYS_STUDENTS, 101);          // 101/ب - 123/ب
        addBoys(STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS, 124); // 124/ب - 135/ب
        addBoys(STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS, 136);  // 136/ب - 151/ب
        addBoys(STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS, 152);// 152/ب - 162/ب
        addBoys(STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS, 163);  // 163/ب - 175/ب
        addBoys(STAGE3_CALLIGRAPHY_BOYS_STUDENTS, 176);           // 176/ب - 204/ب
        addBoys(STAGE2_THEATER_BOYS_STUDENTS, 205);               // 205/ب - 220/ب

        STAGE1_PLASTIC_ARTS_GIRLS_STUDENTS.forEach((n, idx) => {
            girlsMap[normalizeArabicName(n)] = `tsh${String(idx + 1).padStart(4, '0')}`;
        });

        return { boys: boysMap, girls: girlsMap };
    })();

    function resolveStudentRecordRegNum(inst, stuName, currentStuid = '') {
        const cleanCurrent = String(currentStuid || '').trim();
        const normName = normalizeArabicName(stuName);
        if (!normName) return cleanCurrent;

        // 1. البحث في الخريطة الرسمية المعتمدة
        const officialMap = inst === 'girls' ? OFFICIAL_RECORDS_REGNUM_MAP.girls : OFFICIAL_RECORDS_REGNUM_MAP.boys;
        if (officialMap[normName]) {
            return officialMap[normName];
        }

        // 2. البحث في فهرس القيود المضافة في النظام
        try {
            const indexList = JSON.parse(localStorage.getItem('all_student_records_index') || '[]');
            const found = indexList.find(item => item && normalizeArabicName(item.name) === normName);
            if (found && found.regNum) {
                return found.regNum;
            }
        } catch (e) { }

        return cleanCurrent;
    }

    function getCustomRecordsForStage(inst, dept, stage, branch = '') {
        const results = [];
        try {
            const indexList = JSON.parse(localStorage.getItem('all_student_records_index') || '[]');
            const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
            const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').replace(/^الصف\s+/, '').trim();
            const cleanBranch = (branch || '').trim();
            const isGenBranch = isGeneralBranchName(cleanBranch);

            const stageAliases = {
                'الأولى': ['الأولى', 'الأول', 'المرحلة الأولى', 'الصف الأول'],
                'الثانية': ['الثانية', 'الثاني', 'المرحلة الثانية', 'الصف الثاني'],
                'الثالثة': ['الثالثة', 'الثالث', 'المرحلة الثالثة', 'الصف الثالث'],
                'الرابعة': ['الرابعة', 'الرابع', 'المرحلة الرابعة', 'الصف الرابع'],
                'الخامسة': ['الخامسة', 'الخامس', 'المرحلة الخامسة', 'الصف الخامس']
            };
            const validStages = stageAliases[cleanStage] || [cleanStage];

            indexList.forEach(item => {
                if (!item || !item.name) return;
                const itemIsGirls = (item.institute && String(item.institute).includes('بنات')) ||
                    (item.regNum && (String(item.regNum).includes('/ج') || String(item.regNum).toLowerCase().startsWith('tsh')));
                if ((inst === 'girls' && !itemIsGirls) || (inst === 'boys' && itemIsGirls)) return;

                const itemDept = String(item.dept || '').replace(/^قسم\s+/, '').trim();
                const normItemDept = itemDept.includes('خط') ? 'الخط والزخرفة' : itemDept;
                if (normItemDept && normItemDept !== cleanDept) return;

                const itemStage = String(item.currentStage || '').trim();
                if (!validStages.some(s => itemStage.includes(s))) return;

                if (!isGenBranch && cleanStage !== 'الأولى' && cleanStage !== 'الثانية') {
                    const itemBranch = String(item.branch || '').trim();
                    if (itemBranch && itemBranch !== 'عام' && itemBranch !== cleanBranch) return;
                }

                results.push({
                    stuid: item.regNum || '',
                    name: item.name,
                    stage: cleanStage,
                    dept: cleanDept,
                    branch: item.branch || branch || 'عام'
                });
            });
        } catch (e) { }
        return results;
    }

    window.openStudentRecordFromMaster = function (btnEl) {
        const tr = btnEl ? btnEl.closest('tr') : null;
        if (!tr) return;
        const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
        const name = tr.querySelector('.master-stuname')?.value.trim() || '';
        const query = stuid || name;
        if (!query) {
            alert('يرجى إدخال اسم الطالب أو رقم القيد أولاً.');
            return;
        }
        window.saveMasterSheetData(true);
        const typeParam = isGirls ? 'girls' : 'boys';
        window.open(`student-records.html?type=${typeParam}&id=${encodeURIComponent(query)}`, '_blank');
    };

    function getAdminStudentsAndGrades(inst, dept, stage, round, branch = '') {
        const subjects = getMasterSubjects(dept, stage, branch);
        const studentsList = [];
        const idToStudent = {};
        const nameToStudent = {};
        const subjectHasGrades = new Array(subjects.length).fill(false);

        subjects.forEach((subject, subIdx) => {
            const marksData = findAdminMarksForSubject(inst, dept, stage, subject, branch);
            if (!Array.isArray(marksData)) return;
            if (marksData.some(rowHasAnyGrade)) {
                subjectHasGrades[subIdx] = true;
            }

            marksData.forEach((row) => {
                if (!row) return;
                const stuId = String(row.stuid || row.id || '').trim();
                const stuName = String(row.name || '').trim();
                const normName = normalizeArabicName(stuName);

                if (!stuId && !normName) return;

                let stu = (stuId && idToStudent[stuId]) || (normName && nameToStudent[normName]) || null;
                if (!stu) {
                    stu = {
                        stuid: stuId,
                        name: stuName,
                        stage: stage,
                        dept: dept,
                        branch: branch || 'عام',
                        rank: '',
                        notes: '',
                        grades: new Array(subjects.length).fill(''),
                        _presentInSubject: new Array(subjects.length).fill(false),
                        _makeupSubjects: [],
                        _makeupFlags: new Array(subjects.length).fill(false)
                    };
                    studentsList.push(stu);
                } else {
                    if (!stu.stuid && stuId) stu.stuid = stuId;
                    if (!stu.name && stuName) stu.name = stuName;
                }
                if (stuId) idToStudent[stuId] = stu;
                if (normName) nameToStudent[normName] = stu;

                stu._presentInSubject[subIdx] = true;

                let finalScore = '';
                const savedFinal = String(row.finalGrade !== undefined ? row.finalGrade : (row.finalFinal || '')).trim();
                const finalExamStr = String(row.finalExam || '').trim();
                const savedMakeup = String(row.finalMakeup || '').trim();
                const makeupExamStr = String(row.makeUp !== undefined ? row.makeUp : (row.makeupExam || '')).trim();

                const f1Str = String(row.f1 || '').trim();
                const h1Str = String(row.h1 || '').trim();
                const f2Str = String(row.f2 || '').trim();
                const hasSaei = f1Str !== '' || h1Str !== '' || f2Str !== '';
                const saei = row.saei !== undefined && String(row.saei).trim() !== ''
                    ? (parseFloat(row.saei) || 0)
                    : (hasSaei ? Math.round(((parseFloat(f1Str) || 0) + (parseFloat(h1Str) || 0) + (parseFloat(f2Str) || 0)) / 3) : 0);

                const hasMakeupScore = (makeupExamStr !== '' || savedMakeup !== '');
                if (hasMakeupScore) {
                    // عند رصد درجة الإكمال (الدور الثاني) تجمع مع السعي السنوي وتستبدل درجة الدور الأول بالدرجة النهائية الجديدة
                    if (makeupExamStr === 'غ' || makeupExamStr === 'غائب' || savedMakeup === 'غ') {
                        finalScore = 'غ';
                    } else if (makeupExamStr !== '' && !isNaN(makeupExamStr)) {
                        finalScore = String(Math.round((saei + parseFloat(makeupExamStr)) / 2));
                    } else if (savedMakeup !== '' && !isNaN(savedMakeup)) {
                        finalScore = savedMakeup;
                    }
                    stu._makeupFlags[subIdx] = true;
                    const noteItem = `${subject}: دور ثاني`;
                    if (!stu._makeupSubjects.includes(noteItem)) {
                        stu._makeupSubjects.push(noteItem);
                    }
                    stu.notes = stu._makeupSubjects.join(' ، ');
                } else {
                    // في حال عدم رصد درجة إكمال بعد، تظهر درجة الدور الأول (حتى وإن كانت درجة إكمال باللون الأحمر)
                    if (finalExamStr === 'غ' || finalExamStr === 'غائب' || savedFinal === 'غ') {
                        finalScore = 'غ';
                    } else if (savedFinal !== '' && !isNaN(savedFinal)) {
                        finalScore = savedFinal;
                    } else if (finalExamStr !== '' && !isNaN(finalExamStr)) {
                        finalScore = String(Math.round((saei + parseFloat(finalExamStr)) / 2));
                    }
                }

                if (finalScore !== '') {
                    stu.grades[subIdx] = String(finalScore);
                }
            });
        });

        studentsList._subjectHasGrades = subjectHasGrades;
        return studentsList;
    }

    function updateMasterBranches() {
        const deptEl = document.getElementById('master-select-dept');
        const branchEl = document.getElementById('master-select-branch');
        if (!deptEl || !branchEl) return;

        // Ensure dept options match allowed departments
        const currentDeptOpts = Array.from(deptEl.options).map(o => o.value);
        const needSync = allowedDepts.length !== currentDeptOpts.length || !allowedDepts.every(d => currentDeptOpts.includes(d));
        if (needSync) {
            const currentVal = deptEl.value;
            deptEl.innerHTML = '';
            allowedDepts.forEach(d => {
                const opt = document.createElement('option');
                opt.value = d;
                opt.textContent = d;
                if (d === currentVal || (!allowedDepts.includes(currentVal) && d === allowedDepts[0])) {
                    opt.selected = true;
                }
                deptEl.appendChild(opt);
            });
        }

        let dept = deptEl.value;
        if (!allowedDepts.includes(dept)) {
            dept = allowedDepts[0];
            deptEl.value = dept;
        }

        const currentBranchVal = branchEl.value;
        branchEl.innerHTML = '';

        const branchOptions = [];
        if (dept && fullCurriculum[dept] && fullCurriculum[dept].branches) {
            Object.keys(fullCurriculum[dept].branches).forEach(br => {
                if (br !== 'كافة الفروع / عام') {
                    branchOptions.push(br);
                }
            });
            branchOptions.push('كافة الفروع / عام');
        } else {
            branchOptions.push('فرع الرسم', 'فرع النحت', 'فرع الفخار', 'فرع الكرافيك', 'كافة الفروع / عام');
        }

        branchOptions.forEach((br, idx) => {
            const opt = document.createElement('option');
            opt.value = br;
            opt.textContent = br;
            if (br === currentBranchVal || (!currentBranchVal && idx === 0)) {
                opt.selected = true;
            }
            branchEl.appendChild(opt);
        });
    }

    function createMasterTableRow(stage, dept, index, subjects, rowData = {}) {
        const tr = document.createElement('tr');
        const studentLabel = isGirls ? 'الطالبة' : 'الطالب';

        const grades = sanitizeGradesList(rowData.grades, subjects.length);
        const makeupFlags = Array.isArray(rowData.makeupFlags) ? rowData.makeupFlags : [];

        let gradesHtml = '';
        subjects.forEach((sub, sIdx) => {
            const val = sanitizeGradeVal(grades[sIdx]);
            const isFailed = val !== '' && !isNaN(val) && parseFloat(val) < 50;
            const isMakeup = Boolean(makeupFlags[sIdx]);
            gradesHtml += `
                <td class="${isFailed ? 'grade-failed-cell' : ''}" style="padding: 0;" title="${isMakeup ? sub + ' (دور ثاني)' : sub}">
                    <input type="text" class="master-grade-input master-cell-input" 
                        data-subject-idx="${sIdx}" 
                        data-subject-name="${sub}"
                        data-was-failed="${isFailed ? 'true' : 'false'}"
                        value="${val}" 
                        maxlength="3" 
                        style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;"
                        oninput="window.handleMasterGradeInput(this, ${subjects.length})">
                </td>
            `;
        });

        const resolvedId = resolveStudentRecordRegNum(instituteType, rowData.name, rowData.stuid);
        const hasStudent = Boolean((rowData.name && String(rowData.name).trim()) || resolvedId);

        tr.innerHTML = `
            <td style="font-weight: bold; background-color: #f8fafc;">${index}</td>
            <td style="padding: 0;">
                <input type="text" class="master-stuid master-cell-input" 
                    value="${resolvedId || ''}" 
                    placeholder="رقم ${studentLabel}" 
                    style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;">
            </td>
            <td style="padding: 0 4px;">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 100%; height: 100%;">
                    <input type="text" class="master-stuname master-cell-input" 
                        value="${rowData.name || ''}" 
                        placeholder="اسم ${studentLabel} الثلاثي" 
                        style="text-align: right; flex: 1; min-width: 0; height: 100%; border: none; font-weight: bold; background: transparent;">
                    <button type="button" class="no-print" onclick="window.openStudentRecordFromMaster(this)" title="فتح سجل قيد ${studentLabel} (A3) مع الدرجات النهائية للمواد" style="display: ${hasStudent ? 'inline-flex' : 'none'}; align-items: center; padding: 1px 5px; font-size: 7.5pt; font-weight: bold; color: #0369a1; background: #e0f2fe; border: 1px solid #7dd3fc; border-radius: 4px; cursor: pointer; white-space: nowrap; flex-shrink: 0;">قيد A3</button>
                </div>
            </td>
            <td style="font-size: 8.5pt; font-weight: bold; background-color: #f8fafc;">${stage}</td>
            <td style="font-size: 8.5pt; font-weight: bold; background-color: #f8fafc;">${dept}</td>
            ${gradesHtml}
            <td class="master-col-total" style="font-weight: bold; background-color: #f1f5f9;">-</td>
            <td class="master-col-avg" style="font-weight: bold; background-color: #f1f5f9;">-</td>
            <td class="master-col-rank" style="font-weight: bold; font-size: 8.5pt; background-color: #f1f5f9;">
                <input type="text" class="master-rank-input master-cell-input" 
                    value="${rowData.rank || ''}" 
                    placeholder="النتيجة" 
                    style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; background: transparent;">
            </td>
            <td style="padding: 0;">
                <input type="text" class="master-notes-input master-cell-input" 
                    value="${rowData.notes || ''}" 
                    placeholder="..." 
                    style="text-align: center; width: 100%; height: 100%; border: none; font-weight: bold; font-size: 8pt; color: #0f172a; background: transparent;">
            </td>
        `;

        return tr;
    }

    function calculateMasterRow(tr, subCount) {
        if (!tr) return;
        const inputs = tr.querySelectorAll('.master-grade-input');
        let sum = 0;
        let count = 0;
        let failedCount = 0;
        let hasAnyGrade = false;

        inputs.forEach(inp => {
            const val = inp.value.trim();
            const td = inp.closest('td');
            if (val !== '' && !isNaN(val)) {
                hasAnyGrade = true;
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

        if (hasAnyGrade && count > 0) {
            if (totalCell) totalCell.textContent = sum;
            const avg = (sum / (subCount || count)).toFixed(1);
            if (avgCell) avgCell.textContent = avg;

            if (rankInp && (!rankInp.value || rankInp.getAttribute('data-auto') === 'true')) {
                const femaleSuffix = isGirls ? 'ة' : '';
                if (failedCount === 0) {
                    rankInp.value = `ناجح${femaleSuffix}`;
                } else if (failedCount <= 2) {
                    rankInp.value = `مكمل${femaleSuffix} (${failedCount})`;
                } else {
                    rankInp.value = `راسب${femaleSuffix}`;
                }
                rankInp.setAttribute('data-auto', 'true');
            }
        } else {
            if (totalCell) totalCell.textContent = '-';
            if (avgCell) avgCell.textContent = '-';
        }
    }

    function calculateMasterSummary(stage, subjects) {
        const tbody = document.getElementById(`master-tbody-${stage}`);
        const tfoot = document.getElementById(`master-tfoot-${stage}`);
        if (!tbody || !tfoot) return;

        let totalStudents = 0;
        let passedStudents = 0;
        let makeupStudents = 0;
        let failedStudents = 0;

        Array.from(tbody.children).forEach(tr => {
            const stuName = tr.querySelector('.master-stuname')?.value.trim();
            const stuId = tr.querySelector('.master-stuid')?.value.trim();
            if (!stuName && !stuId) return;

            totalStudents++;
            const inputs = tr.querySelectorAll('.master-grade-input');
            let fails = 0;
            let hasGrades = false;

            inputs.forEach(inp => {
                const v = inp.value.trim();
                if (v !== '' && !isNaN(v)) {
                    hasGrades = true;
                    if (parseFloat(v) < 50) fails++;
                }
            });

            if (hasGrades) {
                if (fails === 0) passedStudents++;
                else if (fails <= 2) makeupStudents++;
                else failedStudents++;
            }
        });

        const passRate = totalStudents > 0 ? ((passedStudents / totalStudents) * 100).toFixed(1) + '%' : '0%';

        const summaryCountEl = tfoot.querySelector('.master-summary-total-count');
        const summaryPassedEl = tfoot.querySelector('.master-summary-passed-count');
        const summaryMakeupEl = tfoot.querySelector('.master-summary-makeup-count');
        const summaryFailedEl = tfoot.querySelector('.master-summary-failed-count');
        const summaryRateEl = tfoot.querySelector('.master-summary-pass-rate');

        if (summaryCountEl) summaryCountEl.textContent = totalStudents;
        if (summaryPassedEl) summaryPassedEl.textContent = passedStudents;
        if (summaryMakeupEl) summaryMakeupEl.textContent = makeupStudents;
        if (summaryFailedEl) summaryFailedEl.textContent = failedStudents;
        if (summaryRateEl) summaryRateEl.textContent = passRate;
    }

    function loadMasterSheetDataForStage(stage, dept, round, subjects, branch) {
        const tbody = document.getElementById(`master-tbody-${stage}`);
        if (!tbody) return;

        tbody.innerHTML = '';
        const key = getMasterStorageKey(instituteType, dept, stage, round, branch);
        let savedData = JSON.parse(localStorage.getItem(key));
        if (!savedData && branch) {
            savedData = JSON.parse(localStorage.getItem(getMasterStorageKey(instituteType, dept, stage, round, '')));
        }
        if (!savedData) savedData = [];
        savedData.forEach(s => {
            if (s) s.grades = sanitizeGradesList(s.grades, subjects.length);
        });

        const officialRoster = getOfficialBoysRoster(instituteType, dept, stage, branch);
        let recordsChanged = false;
        if (officialRoster && officialRoster.length > 0) {
            savedData = savedData.filter(s => s && s.name && s.name.trim() !== '');
            const existingNames = new Set(savedData.map(s => normalizeArabicName(s.name)));
            officialRoster.forEach((stuName, idx) => {
                const normN = normalizeArabicName(stuName);
                if (!normN || existingNames.has(normN)) return;
                savedData.push({
                    stuid: resolveStudentRecordRegNum(
                        instituteType,
                        stuName,
                        isStage1PlasticArtsGirls(instituteType, dept, stage) ? getStage1PlasticArtsGirlsStudentId(idx) : ''
                    ),
                    name: stuName,
                    stage: stage,
                    dept: dept,
                    branch: branch || 'عام',
                    rank: '',
                    grades: new Array(subjects.length).fill('')
                });
                existingNames.add(normN);
                recordsChanged = true;
            });
        }

        // ربط أرقام القيود الرسمية ودمج القيود المضافة لهذه المرحلة
        savedData.forEach(s => {
            if (!s || !s.name) return;
            const linkedId = resolveStudentRecordRegNum(instituteType, s.name, s.stuid);
            if (linkedId && (!s.stuid || /^\d+$/.test(String(s.stuid).trim()))) {
                s.stuid = linkedId;
                recordsChanged = true;
            }
        });

        const customStageRecords = getCustomRecordsForStage(instituteType, dept, stage, branch);
        customStageRecords.forEach(cRec => {
            const cNorm = normalizeArabicName(cRec.name);
            const exists = savedData.some(s => s && (
                (cRec.stuid && s.stuid === cRec.stuid) ||
                (cNorm && normalizeArabicName(s.name) === cNorm)
            ));
            if (!exists) {
                savedData.push({
                    stuid: cRec.stuid,
                    name: cRec.name,
                    stage: stage,
                    dept: dept,
                    branch: branch || 'عام',
                    rank: '',
                    grades: new Array(subjects.length).fill('')
                });
                recordsChanged = true;
            }
        });
        if (recordsChanged) {
            localStorage.setItem(key, JSON.stringify(savedData));
        }

        // Automatic merge with Admin Marks
        const adminStudents = getAdminStudentsAndGrades(instituteType, dept, stage, round, branch);
        const subjectHasGrades = adminStudents._subjectHasGrades || [];
        if (adminStudents.length > 0) {
            adminStudents.forEach((aStu, aIdx) => {
                const aId = (aStu.stuid || '').trim();
                const aNormName = normalizeArabicName(aStu.name);
                let matchIdx = savedData.findIndex(s => {
                    if (!s) return false;
                    const sId = (s.stuid || '').trim();
                    const sNormName = normalizeArabicName(s.name);
                    return (aId && sId && aId === sId) || (aNormName && sNormName && aNormName === sNormName);
                });

                if (matchIdx !== -1) {
                    if (aStu.stuid) savedData[matchIdx].stuid = aStu.stuid;
                    if (aStu.name) savedData[matchIdx].name = aStu.name;
                    savedData[matchIdx].grades = sanitizeGradesList(savedData[matchIdx].grades, subjects.length);
                    aStu.grades.forEach((g, gIdx) => {
                        const cleanG = sanitizeGradeVal(g);
                        if (cleanG !== '') {
                            savedData[matchIdx].grades[gIdx] = cleanG;
                        }
                    });
                    if (aStu._makeupFlags) {
                        savedData[matchIdx].makeupFlags = aStu._makeupFlags;
                    }
                    if (aStu.notes) {
                        savedData[matchIdx].notes = aStu.notes;
                    }
                } else {
                    const cleanStu = {
                        stuid: aStu.stuid,
                        name: aStu.name,
                        stage: aStu.stage,
                        dept: aStu.dept,
                        branch: aStu.branch,
                        rank: aStu.rank || '',
                        notes: aStu.notes || '',
                        makeupFlags: aStu._makeupFlags || new Array(subjects.length).fill(false),
                        grades: [...aStu.grades]
                    };
                    if (aIdx < savedData.length && !savedData[aIdx].name && !savedData[aIdx].stuid) {
                        savedData[aIdx] = cleanStu;
                    } else {
                        savedData.push(cleanStu);
                    }
                }
            });
            localStorage.setItem(key, JSON.stringify(savedData));
        }

        const totalRows = Math.max(savedData.length, 30);
        for (let i = 0; i < totalRows; i++) {
            const rowData = savedData[i] || {};
            const tr = createMasterTableRow(stage, dept, i + 1, subjects, rowData);
            tbody.appendChild(tr);
            calculateMasterRow(tr, subjects.length);
        }

        calculateMasterSummary(stage, subjects);
    }

    window.switchStandaloneMasterGeneralStageList = function (targetDept) {
        const deptEl = document.getElementById('master-select-dept');
        if (deptEl) {
            deptEl.value = targetDept;
        }
        updateMasterHeader(true);
    };

    function getBoysMasterGeneralStageListLabel(stageName, deptName) {
        const isTheater = (deptName === 'الفنون المسرحية');
        if (stageName === 'الأولى') return isTheater ? 'الأولى مسرح' : 'الأولى فنون تشكيلية';
        if (stageName === 'الثانية') return isTheater ? 'قسم الفنون المسرحية المرحلة الثانية' : 'قسم الفنون التشكيلية المرحلة الثانية';
        return '';
    }

    function buildAllMasterSheets() {
        const container = document.getElementById('master-sheets-container');
        if (!container) return;

        const rawDept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const round = document.getElementById('master-select-round')?.value || 'الدور الأول';

        container.innerHTML = '';

        MASTER_STAGES.forEach(stage => {
            const isBoysGenStage = (!isGirls && (stage === 'الأولى' || stage === 'الثانية'));
            const dept = isBoysGenStage
                ? (rawDept === 'الفنون المسرحية' ? 'الفنون المسرحية' : 'الفنون التشكيلية')
                : rawDept;
            const genListLabel = isBoysGenStage
                ? getBoysMasterGeneralStageListLabel(stage, dept)
                : (branch || 'عام');
            const subjects = getMasterSubjects(dept, stage, branch);

            const wrapper = document.createElement('div');
            wrapper.className = 'master-stage-card-wrapper';
            wrapper.id = `master-stage-wrapper-${stage}`;
            wrapper.setAttribute('data-stage', stage);

            if (activeStage === 'all' || activeStage === stage) {
                wrapper.style.display = 'block';
            } else {
                wrapper.style.display = 'none';
            }

            const instTitle = isGirls ? 'معهد الفنون الجميلة للبنات' : 'معهد الفنون الجميلة للبنين';
            const studentLabel = isGirls ? 'الطالبة' : 'الطالب';

            const stageListSwitcherHtml = isBoysGenStage ? `
                <div class="no-print" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 10px 14px; margin-bottom: 12px;">
                    <span style="font-weight: 800; color: #1e3a8a; font-size: 0.92rem;">قوائم طلبة المرحلة ${stage} (قائمتان):</span>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                        <button type="button" class="master-stage-tab-btn ${dept === 'الفنون التشكيلية' ? 'active' : ''}" onclick="switchStandaloneMasterGeneralStageList('الفنون التشكيلية')">قائمة 1: ${getBoysMasterGeneralStageListLabel(stage, 'الفنون التشكيلية')}</button>
                        <button type="button" class="master-stage-tab-btn ${dept === 'الفنون المسرحية' ? 'active' : ''}" onclick="switchStandaloneMasterGeneralStageList('الفنون المسرحية')">قائمة 2: ${getBoysMasterGeneralStageListLabel(stage, 'الفنون المسرحية')}</button>
                    </div>
                </div>
            ` : '';

            wrapper.innerHTML = `
                <div class="master-sheet-card">
                    ${stageListSwitcherHtml}
                    <div class="master-sheet-header">
                        <div class="master-header-right">
                            <p>الجمهورية العراقية</p>
                            <p>وزارة التربيـــــــــــــــــة</p>
                            <p>المديرية العامة لإعداد المعلمين والتدريب والتطوير التربوي</p>
                            <p style="font-weight: 800; color: #0369a1;">${instTitle}</p>
                        </div>
                        <div class="master-header-center">
                            <div class="master-header-title">اســـــتمارة درجــــــــات الماستر شيت الرسمية</div>
                            <div class="master-header-year">للعـــــام الدراسي 2026 - 2027 (${round})</div>
                        </div>
                        <div class="master-header-left">
                            <div class="master-header-info-row">
                                <span class="master-header-label">القسم :</span>
                                <span class="master-header-dept-val">${dept}</span>
                            </div>
                            <div class="master-header-info-row">
                                <span class="master-header-label">الفرع :</span>
                                <span class="master-header-branch-val">${genListLabel}</span>
                            </div>
                            <div class="master-header-info-row">
                                <span class="master-header-label">المرحلة:</span>
                                <span class="master-header-stage-val">${isBoysGenStage ? genListLabel : stage}</span>
                            </div>
                        </div>
                    </div>

                    <div style="overflow-x: auto;">
                        <table class="master-table" id="master-table-${stage}">
                            <thead>
                                <tr>
                                    <th style="width: 2.5%;">ت</th>
                                    <th style="width: 6.5%;">رقم ${studentLabel}</th>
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
                            <tbody id="master-tbody-${stage}">
                                <!-- Rows injected by loadMasterSheetDataForStage -->
                            </tbody>
                            <tfoot id="master-tfoot-${stage}">
                                <tr style="background-color: #e2e8f0; font-weight: bold;">
                                    <td colspan="5" style="text-align: right; padding-right: 12px;">الإحصائية الرسمية للمرحلة (${stage}):</td>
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

                    <!-- تواقيع اللجان الرسمية وإدارة المعهد -->
                    <div class="master-signatures-grid" style="display: flex; justify-content: space-between; margin-top: 15px; padding-top: 10px; border-top: 1.5px solid #000; font-weight: bold; text-align: center;">
                        <div style="flex: 1;">
                            <div>لجنة التدقيق والماستر شيت</div>
                            <div style="margin-top: 25px;">..........................</div>
                        </div>
                        <div style="flex: 1;">
                            <div>رئيس القسم العلمي</div>
                            <div style="margin-top: 25px;">..........................</div>
                        </div>
                        <div style="flex: 1;">
                            <div>معاون شؤون الطلبة</div>
                            <div style="margin-top: 25px;">..........................</div>
                        </div>
                        <div style="flex: 1;">
                            <div>مدير المعهد</div>
                            <div style="margin-top: 25px;">${isGirls ? 'انوار عجمي عطية' : 'م. علي ناجح عبد الزهرة'}</div>
                        </div>
                    </div>
                </div>
            `;

            container.appendChild(wrapper);
            loadMasterSheetDataForStage(stage, dept, round, subjects, branch);
        });
    }

    // Window Public Methods
    window.handleMasterGradeInput = function (inputEl, subCount) {
        const tr = inputEl.closest('tr');
        if (tr) {
            const currentRound = document.getElementById('master-select-round')?.value || 'الدور الأول';
            const subName = inputEl.getAttribute('data-subject-name') || '';
            const wasFailed = inputEl.getAttribute('data-was-failed') === 'true';
            const val = inputEl.value.trim();
            if (subName && val !== '' && (currentRound === 'الدور الثاني' || wasFailed)) {
                const notesInp = tr.querySelector('.master-notes-input');
                if (notesInp) {
                    const noteItem = `${subName}: دور ثاني`;
                    const existingNotes = notesInp.value.trim();
                    if (!existingNotes.includes(subName)) {
                        notesInp.value = existingNotes ? `${existingNotes} ، ${noteItem}` : noteItem;
                    }
                }
            }
            calculateMasterRow(tr, subCount);
            const wrapper = tr.closest('.master-stage-card-wrapper');
            if (wrapper) {
                const stage = wrapper.getAttribute('data-stage');
                const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
                const branch = document.getElementById('master-select-branch')?.value || '';
                const subjects = getMasterSubjects(dept, stage, branch);
                calculateMasterSummary(stage, subjects);
            }
        }
    };

    window.switchMasterStage = function (stage) {
        activeStage = stage;
        const select = document.getElementById('master-select-stage');
        if (select && select.value !== stage) {
            select.value = stage;
        }

        const tabs = document.querySelectorAll('.master-stage-tab-btn');
        tabs.forEach(btn => {
            if (btn.getAttribute('data-stage') === stage) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        MASTER_STAGES.forEach(s => {
            const card = document.getElementById(`master-stage-wrapper-${s}`);
            if (!card) return;
            if (stage === 'all' || stage === s) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    window.updateMasterHeader = function (deptChanged = false) {
        if (deptChanged) {
            updateMasterBranches();
        }
        buildAllMasterSheets();
    };

    window.saveMasterSheetData = function (silent = false) {
        const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const round = document.getElementById('master-select-round')?.value || 'الدور الأول';

        const stagesToSave = (activeStage === 'all') ? MASTER_STAGES : [activeStage];
        let totalSavedRows = 0;

        stagesToSave.forEach(stage => {
            const tbody = document.getElementById(`master-tbody-${stage}`);
            if (!tbody) return;

            const rowsData = [];
            Array.from(tbody.children).forEach(tr => {
                const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
                const name = tr.querySelector('.master-stuname')?.value.trim() || '';
                const rank = tr.querySelector('.master-rank-input')?.value.trim() || '';
                const notes = tr.querySelectorAll('.master-cell-input')[tr.querySelectorAll('.master-cell-input').length - 1]?.value.trim() || '';

                const gradeInputs = tr.querySelectorAll('.master-grade-input');
                const grades = Array.from(gradeInputs).map(inp => sanitizeGradeVal(inp.value));

                if (stuid || name || grades.some(g => g !== '')) {
                    rowsData.push({
                        stuid: stuid,
                        name: name,
                        stage: stage,
                        dept: dept,
                        branch: branch || 'عام',
                        rank: rank,
                        grades: grades,
                        notes: notes
                    });
                }
            });

            const key = getMasterStorageKey(instituteType, dept, stage, round, branch);
            localStorage.setItem(key, JSON.stringify(rowsData));
            totalSavedRows += rowsData.length;
        });

        if (!silent) {
            alert(`تم بنجاح حفظ بيانات الماستر شيت (${totalSavedRows} طالب/طالبة) في الذاكرة المحلية!`);
        }
    };

    window.addMasterSheetRow = function () {
        const stage = (activeStage === 'all') ? 'الأولى' : activeStage;
        const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const tbody = document.getElementById(`master-tbody-${stage}`);
        if (!tbody) return;

        const subjects = getMasterSubjects(dept, stage, branch);
        const count = tbody.children.length + 1;
        const tr = createMasterTableRow(stage, dept, count, subjects);
        tbody.appendChild(tr);
        calculateMasterRow(tr, subjects.length);
        window.saveMasterSheetData(true);
    };

    window.deleteMasterSheetRow = function () {
        const stage = (activeStage === 'all') ? 'الأولى' : activeStage;
        const tbody = document.getElementById(`master-tbody-${stage}`);
        if (!tbody || tbody.children.length === 0) {
            alert('لا توجد صفوف لحذفها.');
            return;
        }

        let rowToDelete = null;
        const activeEl = document.activeElement;
        if (activeEl && tbody.contains(activeEl)) {
            rowToDelete = activeEl.closest('tr');
        } else {
            rowToDelete = tbody.lastElementChild;
        }

        if (!rowToDelete) return;

        const studentName = rowToDelete.querySelector('.master-stuname')?.value.trim() || '';
        const confirmMsg = studentName
            ? `هل أنت متأكد من حذف صف الطالب/الطالبة: "${studentName}"؟`
            : `هل أنت متأكد من حذف آخر صف من مرحلة (${stage})؟`;

        if (confirm(confirmMsg)) {
            tbody.removeChild(rowToDelete);
            Array.from(tbody.children).forEach((row, idx) => {
                row.firstElementChild.textContent = idx + 1;
            });
            const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
            const branch = document.getElementById('master-select-branch')?.value || '';
            const subjects = getMasterSubjects(dept, stage, branch);
            calculateMasterSummary(stage, subjects);
            window.saveMasterSheetData(true);
        }
    };

    window.syncMasterSheetFromAdmin = function () {
        const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const round = document.getElementById('master-select-round')?.value || 'الدور الأول';
        const stagesToSync = (activeStage === 'all') ? MASTER_STAGES : [activeStage];
        let totalCount = 0;

        stagesToSync.forEach(stage => {
            const subjects = getMasterSubjects(dept, stage, branch);
            const adminStudents = getAdminStudentsAndGrades(instituteType, dept, stage, round, branch);

            if (adminStudents.length === 0) return;
            totalCount += adminStudents.length;

            const key = getMasterStorageKey(instituteType, dept, stage, round, branch);
            const existingData = JSON.parse(localStorage.getItem(key) || '[]');
            const usedExisting = new Set();
            const merged = [];
            const subjectHasGrades = adminStudents._subjectHasGrades || [];

            adminStudents.forEach(aStu => {
                const aId = (aStu.stuid || '').trim();
                const aNormName = normalizeArabicName(aStu.name);
                const matchIdx = existingData.findIndex((eStu, idx) => {
                    if (usedExisting.has(idx) || !eStu) return false;
                    const eId = (eStu.stuid || '').trim();
                    const eNormName = normalizeArabicName(eStu.name);
                    return (aId && eId && aId === eId) || (aNormName && eNormName && aNormName === eNormName);
                });

                const eStu = matchIdx >= 0 ? existingData[matchIdx] : {};
                if (matchIdx >= 0) usedExisting.add(matchIdx);

                const combinedGrades = sanitizeGradesList(aStu.grades, subjects.length);
                if (eStu.grades && Array.isArray(eStu.grades)) {
                    eStu.grades.forEach((eg, gIdx) => {
                        const cleanEg = sanitizeGradeVal(eg);
                        if (sanitizeGradeVal(combinedGrades[gIdx]) === '' && cleanEg !== '') {
                            combinedGrades[gIdx] = cleanEg;
                        }
                    });
                }

                merged.push({
                    stuid: aStu.stuid || eStu.stuid || '',
                    name: aStu.name || eStu.name || '',
                    stage: stage,
                    dept: dept,
                    branch: branch || 'عام',
                    rank: eStu.rank || '',
                    grades: combinedGrades,
                    makeupFlags: aStu._makeupFlags || eStu.makeupFlags || new Array(subjects.length).fill(false),
                    notes: aStu.notes || eStu.notes || ''
                });
            });

            existingData.forEach((eStu, idx) => {
                if (!usedExisting.has(idx) && eStu && (eStu.stuid || eStu.name || (eStu.grades && eStu.grades.some(g => g !== '')))) {
                    merged.push(eStu);
                }
            });

            localStorage.setItem(key, JSON.stringify(merged));
            loadMasterSheetDataForStage(stage, dept, round, subjects, branch);
        });

        if (totalCount > 0) {
            alert(`تم بنجاح مزامنة واستيراد (${totalCount}) طالب/طالبة ودرجات كافة المواد من استمارات الإدارة إلى الماستر شيت!`);
        } else {
            alert(`لم يتم العثور على درجات مسجلة في استمارات الإدارة لقسم (${dept}) مرحلة (${activeStage === 'all' ? 'كافة المراحل' : activeStage}).`);
        }
    };

    window.clearMasterSheetData = function () {
        const dept = document.getElementById('master-select-dept')?.value || 'الفنون التشكيلية';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const round = document.getElementById('master-select-round')?.value || 'الدور الأول';

        if (activeStage === 'all') {
            if (confirm('هل أنت متأكد من تفريغ كافة درجات وبيانات الاستمارات الخمس؟')) {
                MASTER_STAGES.forEach(s => {
                    const key = getMasterStorageKey(instituteType, dept, s, round, branch);
                    localStorage.removeItem(key);
                });
                buildAllMasterSheets();
            }
        } else {
            if (confirm(`هل أنت متأكد من تفريغ كافة درجات مرحلة (${activeStage})؟`)) {
                const key = getMasterStorageKey(instituteType, dept, activeStage, round, branch);
                localStorage.removeItem(key);
                const subjects = getMasterSubjects(dept, activeStage, branch);
                loadMasterSheetDataForStage(activeStage, dept, round, subjects, branch);
            }
        }
    };

    window.printMasterSheet = function () {
        document.body.classList.add('print-a3-active');
        window.print();
        setTimeout(() => {
            document.body.classList.remove('print-a3-active');
        }, 1000);
    };

    window.exportMasterSheetToExcel = function () {
        if (typeof XLSX === 'undefined') {
            alert('يرجى التأكد من تحميل مكتبة XLSX.');
            return;
        }

        const dept = document.getElementById('master-select-dept')?.value || 'القسم';
        const branch = document.getElementById('master-select-branch')?.value || '';
        const round = document.getElementById('master-select-round')?.value || 'الدور الأول';
        const instLabel = isGirls ? 'معهد_البنات' : 'معهد_البنين';

        const stagesToExport = (activeStage === 'all') ? MASTER_STAGES : [activeStage];
        const wb = XLSX.utils.book_new();

        stagesToExport.forEach(stage => {
            const subjects = getMasterSubjects(dept, stage, branch);
            const headers = ['ت', 'رقم الطالب', 'الاسم الثلاثي واللقب', 'المرحلة', 'القسم', ...subjects, 'المجموع', 'المعدل', 'النتيجة', 'الملاحظات'];

            const tbody = document.getElementById(`master-tbody-${stage}`);
            const rows = [];
            rows.push(headers);

            if (tbody) {
                Array.from(tbody.children).forEach((tr, idx) => {
                    const stuid = tr.querySelector('.master-stuid')?.value.trim() || '';
                    const name = tr.querySelector('.master-stuname')?.value.trim() || '';
                    if (!stuid && !name) return;

                    const gradeInputs = tr.querySelectorAll('.master-grade-input');
                    const grades = Array.from(gradeInputs).map(inp => inp.value.trim());
                    const total = tr.querySelector('.master-col-total')?.textContent.trim() || '';
                    const avg = tr.querySelector('.master-col-avg')?.textContent.trim() || '';
                    const rank = tr.querySelector('.master-rank-input')?.value.trim() || '';
                    const notes = tr.querySelector('.master-notes-input')?.value.trim() || '';

                    rows.push([idx + 1, stuid, name, stage, dept, ...grades, total, avg, rank, notes]);
                });
            }

            const ws = XLSX.utils.aoa_to_sheet(rows);
            XLSX.utils.book_append_sheet(wb, ws, `مرحلة_${stage}`);
        });

        const filename = `ماستر_شيت_${instLabel}_${dept}_${activeStage}_${round}.xlsx`;
        XLSX.writeFile(wb, filename);
    };

    window.copyStudentResultLink = function (btnEl) {
        const fileName = isGirls ? 'student-result-girls.html' : 'student-result.html';
        const fullUrl = window.location.href.split('#')[0].replace(/[^/]*$/, fileName);

        navigator.clipboard.writeText(fullUrl).then(() => {
            const originalText = btnEl ? btnEl.innerHTML : '';
            if (btnEl) btnEl.innerHTML = '<span>تم نسخ الرابط!</span>';
            setTimeout(() => {
                if (btnEl) btnEl.innerHTML = originalText;
            }, 2500);
        }).catch(() => {
            prompt('انسخ الرابط التالي لمشاركته:', fullUrl);
        });
    };

    // Initialize on DOM Ready
    document.addEventListener('DOMContentLoaded', () => {
        updateMasterBranches();
        buildAllMasterSheets();
    });

    // Live sync when Admin Form or Master Sheet updates in another tab or from cloud (debounced)
    let masterSyncRebuildTimer = null;
    function scheduleMasterRebuild() {
        clearTimeout(masterSyncRebuildTimer);
        masterSyncRebuildTimer = setTimeout(() => {
            buildAllMasterSheets();
        }, 300);
    }

    window.addEventListener('storage', (e) => {
        if (!e.key) return;
        if (e.key.startsWith(`marks_${instituteType}_`) || e.key.startsWith(`master_sheet_${instituteType}_`) || e.key.startsWith('record_') || e.key === 'all_student_records_index') {
            scheduleMasterRebuild();
        }
    });
    window.addEventListener('cloudDataSynced', (e) => {
        const keys = (e.detail && e.detail.keys) || [];
        if (keys.some(k => k === 'boys_official_rosters_by_dept_stage_v6' || k.startsWith('master_sheet_boys_الفنون التشكيلية_'))) {
            dedupeStage4FromStage3PlasticArtsBoys();
        }
        if (keys.some(k => k === 'boys_official_rosters_by_dept_stage_v6' || k.startsWith(`marks_${instituteType}_`) || k.startsWith(`master_sheet_${instituteType}_`) || k.startsWith('record_') || k === 'all_student_records_index')) {
            scheduleMasterRebuild();
        }
    });

})();

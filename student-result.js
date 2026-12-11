/**
 * Student Result Page Logic
 * Connects directly to Master Sheet data in localStorage
 */

(function() {
    'use strict';

    // 1. Full Official Curriculum Mapping (from institute.js)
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
                }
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
                "الثانية": [...generalStage2]
            }
        }
    };

    function getCurriculumSubjects(dept, stage, branch) {
        let cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        let cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        let cleanBranch = (branch || '').trim();

        if (cleanDept && adminCurriculum[cleanDept]) {
            const deptObj = adminCurriculum[cleanDept];
            if (cleanBranch && deptObj.branches && deptObj.branches[cleanBranch] && deptObj.branches[cleanBranch].stages && deptObj.branches[cleanBranch].stages[cleanStage]) {
                return deptObj.branches[cleanBranch].stages[cleanStage];
            }
            if (deptObj.stages && deptObj.stages[cleanStage]) {
                return deptObj.stages[cleanStage];
            }
            if (deptObj.branches) {
                const firstBranchKey = Object.keys(deptObj.branches)[0];
                if (deptObj.branches[firstBranchKey]?.stages?.[cleanStage]) {
                    return deptObj.branches[firstBranchKey].stages[cleanStage];
                }
            }
        }

        // Fallback default subjects for Stage 1 as shown in user's image
        return [
            "التربية الإسلامية", "اللغة العربية", "اللغة الإنكليزية", "اللغة الكردية",
            "تاريخ الفن", "عناصر واسس الفن", "الموسيقى والإنشاد", "التصوير الفوتوغرافي",
            "علم النفس التربوي", "الأشغال اليدوية", "التخطيط والألوان والغرافيك", "الخط العربي"
        ];
    }

    // القائمة الرسمية لطلبة المرحلة الثانية - قسم الفنون التشكيلية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثانية - قسم الفنون المسرحية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثالثة - فرع الرسم - قسم الفنون التشكيلية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثالثة - فرع الكرافيك - قسم الفنون التشكيلية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثالثة - فرع النحت - قسم الفنون التشكيلية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثالثة - فرع الفخار - قسم الفنون التشكيلية (معهد البنين)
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

    // القائمة الرسمية لطلبة المرحلة الثالثة - قسم الخط العربي والزخرفة (معهد البنين)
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

    // 2. Ensure initial data exists in localStorage for Boys Institute
    function ensureInitialData() {

        const stage2Key = 'master_sheet_boys_الفنون التشكيلية_الثانية_الدور الأول';
        if (!localStorage.getItem(stage2Key)) {
            const stage2Subjects = getCurriculumSubjects("الفنون التشكيلية", "الثانية", "");
            const stage2Data = STAGE2_PLASTIC_ARTS_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: idx === 0 ? "102" : String(114 + idx),
                name: studentName,
                stage: "الثانية",
                dept: "الفنون التشكيلية",
                branch: "عام",
                rank: "",
                grades: stage2Subjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage2Key, JSON.stringify(stage2Data));
            } catch (e) {
                console.warn("Could not seed Stage 2 Plastic Arts data:", e);
            }
        }

        const stage2TheaterKey = 'master_sheet_boys_الفنون المسرحية_الثانية_الدور الأول';
        if (!localStorage.getItem(stage2TheaterKey)) {
            const stage2TheaterSubjects = getCurriculumSubjects("الفنون المسرحية", "الثانية", "");
            const stage2TheaterData = STAGE2_THEATER_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(137 + idx),
                name: studentName,
                stage: "الثانية",
                dept: "الفنون المسرحية",
                branch: "عام",
                rank: "",
                grades: stage2TheaterSubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage2TheaterKey, JSON.stringify(stage2TheaterData));
            } catch (e) {
                console.warn("Could not seed Stage 2 Theater data:", e);
            }
        }

        const stage3PaintingKey = 'master_sheet_boys_الفنون التشكيلية_فرع الرسم_الثالثة_الدور الأول';
        if (!localStorage.getItem(stage3PaintingKey)) {
            const stage3PaintingSubjects = getCurriculumSubjects("الفنون التشكيلية", "الثالثة", "فرع الرسم");
            const stage3PaintingData = STAGE3_PAINTING_PLASTIC_ARTS_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(153 + idx),
                name: studentName,
                stage: "الثالثة",
                dept: "الفنون التشكيلية",
                branch: "فرع الرسم",
                rank: "",
                grades: stage3PaintingSubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage3PaintingKey, JSON.stringify(stage3PaintingData));
            } catch (e) {
                console.warn("Could not seed Stage 3 Painting data:", e);
            }
        }

        const stage3GraphicKey = 'master_sheet_boys_الفنون التشكيلية_فرع الكرافيك_الثالثة_الدور الأول';
        if (!localStorage.getItem(stage3GraphicKey)) {
            const stage3GraphicSubjects = getCurriculumSubjects("الفنون التشكيلية", "الثالثة", "فرع الكرافيك");
            const stage3GraphicData = STAGE3_GRAPHIC_PLASTIC_ARTS_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(165 + idx),
                name: studentName,
                stage: "الثالثة",
                dept: "الفنون التشكيلية",
                branch: "فرع الكرافيك",
                rank: "",
                grades: stage3GraphicSubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage3GraphicKey, JSON.stringify(stage3GraphicData));
            } catch (e) {
                console.warn("Could not seed Stage 3 Graphic data:", e);
            }
        }

        const stage3SculptureKey = 'master_sheet_boys_الفنون التشكيلية_فرع النحت_الثالثة_الدور الأول';
        if (!localStorage.getItem(stage3SculptureKey)) {
            const stage3SculptureSubjects = getCurriculumSubjects("الفنون التشكيلية", "الثالثة", "فرع النحت");
            const stage3SculptureData = STAGE3_SCULPTURE_PLASTIC_ARTS_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(181 + idx),
                name: studentName,
                stage: "الثالثة",
                dept: "الفنون التشكيلية",
                branch: "فرع النحت",
                rank: "",
                grades: stage3SculptureSubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage3SculptureKey, JSON.stringify(stage3SculptureData));
            } catch (e) {
                console.warn("Could not seed Stage 3 Sculpture data:", e);
            }
        }

        const stage3PotteryKey = 'master_sheet_boys_الفنون التشكيلية_فرع الفخار_الثالثة_الدور الأول';
        if (!localStorage.getItem(stage3PotteryKey)) {
            const stage3PotterySubjects = getCurriculumSubjects("الفنون التشكيلية", "الثالثة", "فرع الفخار");
            const stage3PotteryData = STAGE3_POTTERY_PLASTIC_ARTS_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(192 + idx),
                name: studentName,
                stage: "الثالثة",
                dept: "الفنون التشكيلية",
                branch: "فرع الفخار",
                rank: "",
                grades: stage3PotterySubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage3PotteryKey, JSON.stringify(stage3PotteryData));
            } catch (e) {
                console.warn("Could not seed Stage 3 Pottery data:", e);
            }
        }

        const stage3CalligraphyKey = 'master_sheet_boys_الخط والزخرفة_الثالثة_الدور الأول';
        if (!localStorage.getItem(stage3CalligraphyKey)) {
            const stage3CalligraphySubjects = getCurriculumSubjects("الخط والزخرفة", "الثالثة", "");
            const stage3CalligraphyData = STAGE3_CALLIGRAPHY_BOYS_STUDENTS.map((studentName, idx) => ({
                stuid: String(205 + idx),
                name: studentName,
                stage: "الثالثة",
                dept: "الخط والزخرفة",
                branch: "عام",
                rank: "",
                grades: stage3CalligraphySubjects.map(() => "")
            }));
            try {
                localStorage.setItem(stage3CalligraphyKey, JSON.stringify(stage3CalligraphyData));
            } catch (e) {
                console.warn("Could not seed Stage 3 Calligraphy data:", e);
            }
        }
    }

    function findAdminSubjectRows(inst, dept, stage, subject, branch) {
        const cleanDept = (dept || '').replace(/^قسم\s+/, '').trim();
        const cleanStage = (stage || '').replace(/^المرحلة\s+/, '').trim();
        const cleanBranch = (branch || '').replace(/^فرع\s+/, '').trim();
        const fullBranch = cleanBranch ? (cleanBranch.startsWith('فرع ') ? cleanBranch : `فرع ${cleanBranch}`) : '';

        const candidateKeys = [];
        if (fullBranch && fullBranch !== 'كافة الفروع / عام' && fullBranch !== 'عام' && fullBranch !== 'كافة الفروع') {
            candidateKeys.push(`marks_${inst}_${cleanDept}_${fullBranch}_${cleanStage}_${subject}`);
            candidateKeys.push(`marks_${inst}_${cleanDept}_${cleanBranch}_${cleanStage}_${subject}`);
        }
        candidateKeys.push(`marks_${inst}_${cleanDept}_${cleanStage}_${subject}`);

        const prefix = `marks_${inst}_`;
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith(prefix)) continue;
            if (candidateKeys.includes(k)) continue;
            if (k.includes(cleanDept) && k.includes(cleanStage) && (k.endsWith(`_${subject}`) || k.includes(`_${subject}_`))) {
                if (!cleanBranch || cleanBranch === 'عام' || cleanBranch === 'كافة الفروع' || cleanBranch === 'كافة الفروع / عام' || k.includes(cleanBranch) || k.includes(fullBranch)) {
                    candidateKeys.push(k);
                }
            }
        }

        let fallbackWithNames = null;
        let bestWithGrades = null;
        let bestGradeCount = 0;

        for (const k of candidateKeys) {
            const raw = localStorage.getItem(k);
            if (!raw) continue;
            try {
                const parsed = JSON.parse(raw);
                if (!Array.isArray(parsed) || parsed.length === 0) continue;
                const gradeCount = parsed.filter(r => r && [r.f1, r.h1, r.f2, r.saei, r.finalExam, r.finalGrade, r.finalFinal, r.makeUp, r.makeupExam, r.finalMakeup].some(v => v !== undefined && v !== null && String(v).trim() !== '')).length;
                if (gradeCount > bestGradeCount) {
                    bestGradeCount = gradeCount;
                    bestWithGrades = parsed;
                } else if (!fallbackWithNames && parsed.some(r => r && (r.stuid || r.name))) {
                    fallbackWithNames = parsed;
                }
            } catch (e) {}
        }
        return bestWithGrades || fallbackWithNames;
    }

    function extractGradesFromAdminMarks(inst, dept, stage, branch, stuId, stuName, round) {
        const subjects = getCurriculumSubjects(dept, stage, branch);
        return subjects.map(subject => {
            const rows = findAdminSubjectRows(inst, dept, stage, subject, branch);
            if (!Array.isArray(rows)) return '';
            const r = rows.find(item => {
                if (!item) return false;
                const rId = String(item.stuid || '').trim();
                const rName = String(item.name || '').trim();
                return (stuId && rId && rId === stuId) || (stuName && rName && rName === stuName);
            });
            if (!r) return '';

            const f1Str = String(r.f1 || '').trim();
            const h1Str = String(r.h1 || '').trim();
            const f2Str = String(r.f2 || '').trim();
            const hasSaei = f1Str !== '' || h1Str !== '' || f2Str !== '';
            const saei = r.saei !== undefined && String(r.saei).trim() !== ''
                ? (parseFloat(r.saei) || 0)
                : (hasSaei ? Math.round(((parseFloat(f1Str) || 0) + (parseFloat(h1Str) || 0) + (parseFloat(f2Str) || 0)) / 3) : 0);

            const savedFinal = String(r.finalGrade !== undefined ? r.finalGrade : (r.finalFinal || '')).trim();
            const finalExamStr = String(r.finalExam || '').trim();
            const savedMakeup = String(r.finalMakeup || '').trim();
            const makeUpStr = String(r.makeUp !== undefined ? r.makeUp : (r.makeupExam || '')).trim();

            const hasMakeupScore = (makeUpStr !== '' || savedMakeup !== '');
            if (hasMakeupScore) {
                if (makeUpStr === 'غ' || makeUpStr === 'غائب' || savedMakeup === 'غ') return 'غ';
                if (makeUpStr !== '' && !isNaN(makeUpStr)) return String(Math.round((saei + parseFloat(makeUpStr)) / 2));
                if (savedMakeup !== '' && !isNaN(savedMakeup)) return savedMakeup;
            }

            if (finalExamStr === 'غ' || finalExamStr === 'غائب' || savedFinal === 'غ') return 'غ';
            if (savedFinal !== '' && !isNaN(savedFinal)) return savedFinal;
            if (finalExamStr !== '' && !isNaN(finalExamStr)) return String(Math.round((saei + parseFloat(finalExamStr)) / 2));
            return '';
        });
    }

    // 3. Search for Student Across all Master Sheets & Admin Marks
    function findStudentByNumber(studentId) {
        if (!studentId) return null;
        const cleanId = String(studentId).trim();

        const allKeys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('master_sheet_boys_')) {
                allKeys.push(k);
            }
        }

        const candidates = [];

        for (const key of allKeys) {
            try {
                const raw = localStorage.getItem(key);
                if (!raw) continue;
                const rows = JSON.parse(raw);
                if (!Array.isArray(rows)) continue;

                const parts = key.replace('master_sheet_', '').split('_');
                let dept = parts[1] || 'الفنون التشكيلية';
                let branch = '';
                let stage = '';
                let round = 'الدور الأول';

                if (parts.length >= 5) {
                    branch = parts[2];
                    stage = parts[3];
                    round = parts[4];
                } else if (parts.length >= 4) {
                    stage = parts[2];
                    round = parts[3];
                } else if (parts.length >= 3) {
                    stage = parts[2];
                }

                for (let rIdx = 0; rIdx < rows.length; rIdx++) {
                    const row = rows[rIdx];
                    if (!row) continue;
                    const rStuId = String(row.stuid || '').trim();
                    const rName = String(row.name || '').trim();

                    if (rStuId === cleanId || (rName && rName === cleanId)) {
                        const resDept = (row.dept || dept || 'الفنون التشكيلية').trim();
                        const resBranch = (row.branch || branch || 'عام').trim();
                        const resStage = (row.stage || stage || 'الأولى').trim();
                        let grades = Array.isArray(row.grades)
                            ? row.grades.map(g => (g === null || g === undefined || String(g).trim().toLowerCase() === 'null') ? '' : String(g).trim())
                            : [];
                        const adminGrades = extractGradesFromAdminMarks('boys', resDept, resStage, resBranch, rStuId, rName, round);
                        adminGrades.forEach((ag, idx) => {
                            if (ag !== '' && ag !== undefined) {
                                grades[idx] = ag;
                            }
                        });
                        const filledCount = grades.filter(g => g !== '' && g !== undefined).length;
                        candidates.push({
                            stuid: rStuId || cleanId,
                            name: rName,
                            dept: resDept,
                            branch: resBranch,
                            stage: resStage,
                            round: round,
                            inst: 'boys',
                            rank: (row.rank || '').trim(),
                            grades: grades,
                            _filledCount: filledCount,
                            _exactId: rStuId === cleanId
                        });
                    }
                }
            } catch (e) {
                console.error("Error reading key:", key, e);
            }
        }

        if (candidates.length > 0) {
            candidates.sort((a, b) => {
                if (a._exactId !== b._exactId) return a._exactId ? -1 : 1;
                if (b._filledCount !== a._filledCount) return b._filledCount - a._filledCount;
                if (a.round === 'الدور الأول' && b.round !== 'الدور الأول') return -1;
                if (a.round !== 'الدور الأول' && b.round === 'الدور الأول') return 1;
                return 0;
            });
            return candidates[0];
        }

        // Fallback: search in admin marks tables (Strictly Boys Only!)
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || !key.startsWith('marks_boys_')) continue;

            try {
                const raw = localStorage.getItem(key);
                if (!raw) continue;
                const rows = JSON.parse(raw);
                if (!Array.isArray(rows)) continue;

                const foundRow = rows.find(r => {
                    if (!r) return false;
                    const rId = String(r.stuid || '').trim();
                    const rName = String(r.name || '').trim();
                    return rId === cleanId || (rName && rName === cleanId);
                });
                if (foundRow) {
                    const parts = key.replace('marks_', '').split('_');
                    const dept = parts[1] || 'الفنون التشكيلية';
                    const branch = parts.length >= 5 ? parts[2] : 'عام';
                    const stage = parts[parts.length - 2] || 'الأولى';
                    const rStuId = String(foundRow.stuid || '').trim() || cleanId;
                    const rName = String(foundRow.name || '').trim();
                    const grades = extractGradesFromAdminMarks('boys', dept, stage, branch, rStuId, rName, 'الدور الأول');

                    return {
                        stuid: rStuId,
                        name: rName,
                        dept: dept,
                        branch: branch,
                        stage: stage,
                        round: 'الدور الأول',
                        inst: 'boys',
                        rank: '',
                        grades: grades
                    };
                }
            } catch (e) {
                // ignore
            }
        }

        return null;
    }

    // 4. Calculate Student Result (ناجح / مكمل / راسب)
    function evaluateStudentResult(grades, manualRank) {
        if (manualRank && (manualRank === 'ناجح' || manualRank === 'مكمل' || manualRank === 'راسب')) {
            return manualRank;
        }

        if (!grades || grades.length === 0) {
            return 'قيد التدقيق';
        }

        let failedCount = 0;
        let absentCount = 0;
        let evaluatedCount = 0;

        grades.forEach(g => {
            const val = String(g).trim();
            if (val === '') return;
            evaluatedCount++;
            if (val === 'غ' || val === 'غائب') {
                absentCount++;
            } else if (!isNaN(val)) {
                const num = parseFloat(val);
                if (num < 50) {
                    failedCount++;
                }
            }
        });

        if (evaluatedCount === 0) {
            return 'قيد التدقيق';
        }

        if (failedCount === 0 && absentCount === 0) {
            return 'ناجح';
        } else if (failedCount <= 2 && absentCount === 0) {
            return `مكمل (${failedCount} مادة)`;
        } else if (absentCount > 0 && failedCount === 0) {
            return 'مكمل (غياب)';
        } else {
            return 'راسب';
        }
    }

    // 5. Render Student Result to UI
    function renderResult(student) {
        const inputStuId = document.getElementById('card-input-stuid');
        const inputStuName = document.getElementById('card-input-stuname');
        const inputResult = document.getElementById('card-input-result');
        const inputRank = document.getElementById('card-input-rank');
        const inputDept = document.getElementById('card-input-dept');
        const inputBranch = document.getElementById('card-input-branch');
        const inputStage = document.getElementById('card-input-stage');

        const headerInstTitle = document.getElementById('cert-institute-title');
        const headerYearRound = document.getElementById('cert-year-round');

        if (!student) {
            // Reset to empty state
            inputStuName.value = '';
            inputResult.value = '';
            inputRank.value = '';
            inputDept.value = '';
            inputBranch.value = '';
            inputStage.value = '';
            renderTable([], []);
            updateSummaryRow([], 0, '-');
            return;
        }

        // Fill non-editable fields
        inputStuId.value = student.stuid;
        inputStuName.value = student.name || '---';
        inputDept.value = student.dept || 'الفنون التشكيلية';
        inputBranch.value = student.branch || 'عام';
        inputStage.value = student.stage ? `المرحلة ${student.stage}` : 'الأولى';

        // Calculate Result and Rank
        const resultText = evaluateStudentResult(student.grades, student.rank);
        inputResult.value = resultText;
        inputRank.value = student.rank || (resultText === 'ناجح' ? 'مؤهل' : '-');

        // Update Header
        if (headerInstTitle) {
            headerInstTitle.textContent = 'معهد الفنون الجميلة الصباحي للبنين';
        }

        if (headerYearRound) {
            headerYearRound.textContent = `2026 - 2027 ${student.round || 'الدور الاول'}`;
        }

        // Render Grades Table
        const subjects = getCurriculumSubjects(student.dept, student.stage, student.branch);
        renderTable(subjects, student.grades);

        // Calculate Total & Average
        let sum = 0;
        let count = 0;
        student.grades.forEach(g => {
            const num = parseFloat(g);
            if (!isNaN(num) && g !== '') {
                sum += num;
                count++;
            }
        });

        const total = count > 0 ? Math.round(sum) : '-';
        const avg = count > 0 ? (sum / (subjects.length || count)).toFixed(1) : '-';
        updateSummaryRow(subjects, total, avg);
    }

    // Formatter for subject titles: 1 to 3 words on a single line, >3 words on two lines
    function formatSubjectTitle(name) {
        if (!name) return '';
        let clean = name.trim();

        // Specific clean splits for subjects with more than 3 words (or long compound titles)
        const multiLineMap = {
            "عناصر واسس العمل الفني": "عناصر واسس<br>العمل الفني",
            "عناصر وأسس العمل الفني": "عناصر وأسس<br>العمل الفني",
            "طرائق تدريس التربية الفنية": "طرائق تدريس<br>التربية الفنية",
            "مناهج وإسس البحث العلمي": "مناهج وأسس<br>البحث العلمي",
            "مناهج واسس البحث العلمي": "مناهج وأسس<br>البحث العلمي",
            "التخطيط والألوان والكرافيك": "التخطيط والألوان<br>والكرافيك",
            "التخطيط والالوان والكراميك": "التخطيط والألوان<br>والكراميك",
            "التخطيط والألوان والغرافيك": "التخطيط والألوان<br>والغرافيك"
        };

        if (multiLineMap[clean]) {
            return multiLineMap[clean];
        }

        // Count words separated by whitespace
        const words = clean.split(/\s+/).filter(w => w.length > 0);

        // From 1 to 3 words: strictly single line!
        if (words.length <= 3) {
            return clean;
        }

        // More than 3 words: split into two balanced lines
        const mid = Math.ceil(words.length / 2);
        return words.slice(0, mid).join(' ') + '<br>' + words.slice(mid).join(' ');
    }

    // 6. Build the Dynamic Grades Table with Vertical Headers (Adjustable & Two-Line Capable)
    function renderTable(subjects, grades) {
        const theadTr = document.getElementById('cert-table-thead-tr');
        const tbodyTr = document.getElementById('cert-table-tbody-tr');
        if (!theadTr || !tbodyTr) return;

        theadTr.innerHTML = '';
        tbodyTr.innerHTML = '';

        const activeSubs = (subjects && subjects.length > 0) 
            ? subjects 
            : getCurriculumSubjects("الفنون التشكيلية", "الأولى", "");

        const colWidth = (100 / Math.max(activeSubs.length, 1)).toFixed(2) + '%';

        activeSubs.forEach((sub, idx) => {
            const th = document.createElement('th');
            th.style.width = colWidth;
            th.style.padding = '0';
            th.style.height = '115px';
            th.style.verticalAlign = 'middle';
            th.style.background = '#f2b705';

            const lines = getSubjectLinesForHeader(sub);
            const canvas = drawCrispVerticalArabicHeader(lines, 45, 115);
            const img = document.createElement('img');
            img.src = canvas.toDataURL('image/png');
            img.alt = sub;
            img.setAttribute('data-subject-raw', sub);
            img.style.width = '100%';
            img.style.height = '115px';
            img.style.objectFit = 'contain';
            img.style.display = 'block';
            img.style.margin = '0 auto';

            th.appendChild(img);
            theadTr.appendChild(th);

            const td = document.createElement('td');
            td.style.width = colWidth;
            const rawG = (grades && grades[idx] !== undefined && grades[idx] !== null) ? String(grades[idx]).trim() : '';
            const gVal = (rawG.toLowerCase() === 'null' || rawG.toLowerCase() === 'undefined') ? '' : rawG;

            // Editable grade input for live adjustment and recalculation
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.className = 'cert-grade-input';
            inp.value = gVal;
            inp.placeholder = '-';
            inp.setAttribute('data-idx', idx);

            function updateCellClass(val) {
                td.classList.remove('grade-failed', 'grade-passed');
                if (val !== '' && !isNaN(val)) {
                    if (parseFloat(val) < 50) {
                        td.classList.add('grade-failed');
                    } else {
                        td.classList.add('grade-passed');
                    }
                } else if (val === 'غ' || val === 'غائب') {
                    td.classList.add('grade-failed');
                }
            }

            updateCellClass(gVal);

            inp.addEventListener('input', () => {
                updateCellClass(inp.value.trim());
                recalculateStudentSummary(activeSubs);
            });

            td.appendChild(inp);
            tbodyTr.appendChild(td);
        });
    }

    // Recalculates total, average, and final result when grades are edited in the table
    function recalculateStudentSummary(subjects) {
        const tbodyTr = document.getElementById('cert-table-tbody-tr');
        if (!tbodyTr) return;

        const inputs = tbodyTr.querySelectorAll('.cert-grade-input');
        const currentGrades = [];
        let sum = 0;
        let count = 0;

        inputs.forEach(inp => {
            const val = inp.value.trim();
            currentGrades.push(val);
            const num = parseFloat(val);
            if (!isNaN(num) && val !== '') {
                sum += num;
                count++;
            }
        });

        const total = count > 0 ? Math.round(sum) : '-';
        const avg = count > 0 ? (sum / (subjects.length || count)).toFixed(1) : '-';
        updateSummaryRow(subjects, total, avg);

        const inputResult = document.getElementById('card-input-result');
        if (inputResult) {
            inputResult.value = evaluateStudentResult(currentGrades);
        }
    }

    function updateSummaryRow(subjects, total, avg) {
        const sumEl = document.getElementById('summary-total');
        const avgEl = document.getElementById('summary-avg');
        const countEl = document.getElementById('summary-count');

        if (sumEl) sumEl.textContent = total;
        if (avgEl) avgEl.textContent = avg;
        if (countEl) countEl.textContent = subjects.length || '12';
    }

    // 7. Show Status Alert Messages
    function showAlert(type, message) {
        const alertEl = document.getElementById('status-alert');
        if (!alertEl) return;

        alertEl.className = `status-alert ${type}`;
        alertEl.textContent = message;
        alertEl.style.display = 'block';

        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                alertEl.style.display = 'none';
            }, 5000);
        }
    }

    function clearAlert() {
        const alertEl = document.getElementById('status-alert');
        if (alertEl) alertEl.style.display = 'none';
    }

    // 8. Execute Search
    function performSearch(idToSearch) {
        clearAlert();
        const searchInput = document.getElementById('search-stuid-input');
        const cardInput = document.getElementById('card-input-stuid');

        const query = (idToSearch !== undefined ? idToSearch : (searchInput.value || cardInput.value)).trim();

        if (!query) {
            showAlert('error', 'يرجى إدخال رقم الطالب للبحث عن النتيجة.');
            renderResult(null);
            return;
        }

        // Sync inputs
        if (searchInput) searchInput.value = query;
        if (cardInput) cardInput.value = query;

        const student = findStudentByNumber(query);

        if (student) {
            renderResult(student);
            showAlert('success', `تم جلب نتيجة الطالب (${student.name}) بنجاح.`);
        } else {
            renderResult(null);
            if (cardInput) cardInput.value = query;
            showAlert('error', `عذراً، لم يتم العثور على نتيجة برقم الطالب (${query}). تأكد من صحة الرقم أو مراجعة إدارة المعهد.`);
        }
    }

    // 9. Printing & Saving Logic
    window.printStudentResult = function() {
        window.print();
    };

    function getSubjectLinesForHeader(title) {
        const clean = String(title || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

        const customMap = {
            "التربية الإسلامية": ["التربية", "الإسلامية"],
            "اللغة العربية": ["اللغة", "العربية"],
            "اللغة الإنكليزية": ["اللغة", "الإنكليزية"],
            "اللغة الكردية": ["اللغة", "الكردية"],
            "تاريخ الفنون الجميلة": ["تاريخ الفنون", "الجميلة"],
            "تاريخ الفن": ["تاريخ", "الفن"],
            "عناصر وأسس العمل الفني": ["عناصر وأسس", "العمل الفني"],
            "عناصر واسس العمل الفني": ["عناصر وأسس", "العمل الفني"],
            "عناصر وأسس الفن": ["عناصر وأسس", "الفن"],
            "عناصر واسس الفن": ["عناصر وأسس", "الفن"],
            "الموسيقى والإنشاد": ["الموسيقى", "والإنشاد"],
            "التصوير الفوتوغرافي": ["التصوير", "الفوتوغرافي"],
            "علم النفس التربوي": ["علم النفس", "التربوي"],
            "الأشغال اليدوية": ["الأشغال", "اليدوية"],
            "التخطيط والألوان والغرافيك": ["التخطيط والألوان", "والغرافيك"],
            "التخطيط والألوان والكرافيك": ["التخطيط والألوان", "والكرافيك"],
            "التخطيط والالوان والكراميك": ["التخطيط والألوان", "والكراميك"],
            "التخطيط والألوان": ["التخطيط", "والألوان"],
            "الخط العربي والزخرفة": ["الخط العربي", "والزخرفة"],
            "الخط العربي": ["الخط", "العربي"],
            "فن التمثيل": ["فن", "التمثيل"],
            "التربية الرياضية": ["التربية", "الرياضية"],
            "طرائق تدريس التربية الفنية": ["طرائق تدريس", "التربية الفنية"],
            "مناهج وأسس البحث العلمي": ["مناهج وأسس", "البحث العلمي"],
            "مناهج واسس البحث العلمي": ["مناهج وأسس", "البحث العلمي"]
        };

        if (customMap[clean]) {
            return customMap[clean];
        }

        const words = clean.split(' ').filter(Boolean);
        if (words.length <= 1) {
            return [clean];
        } else if (words.length === 2) {
            return [words[0], words[1]];
        } else {
            const mid = Math.ceil(words.length / 2);
            return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
        }
    }

    function drawCrispVerticalArabicHeader(lines, w, h) {
        const scale = 3;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(Math.round(w * scale), 36 * scale);
        canvas.height = Math.max(Math.round(h * scale), 115 * scale);
        const ctx = canvas.getContext('2d');

        // Gold background matching cell header
        ctx.fillStyle = '#f2b705';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        // Rotate 90 degrees counter-clockwise (-Math.PI / 2) so Arabic letters are upright (ascenders point left, baseline on right)
        ctx.rotate(-Math.PI / 2);

        ctx.fillStyle = '#000000';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const fontSize = 11.5 * scale;
        ctx.font = `bold ${fontSize}px "ALAWI-3-8", Arial, "Helvetica Neue", Helvetica, sans-serif`;

        const lineGap = fontSize * 1.35;

        if (lines.length === 1) {
            ctx.fillText(lines[0], 0, 0);
        } else if (lines.length === 2) {
            // In -90deg rotation: +Y maps to cell right (Line 1), -Y maps to cell left (Line 2)
            ctx.fillText(lines[0], 0, lineGap * 0.48);
            ctx.fillText(lines[1], 0, -lineGap * 0.48);
        } else {
            const total = (lines.length - 1) * lineGap;
            lines.forEach((line, idx) => {
                const yOffset = (total / 2) - (idx * lineGap);
                ctx.fillText(line, 0, yOffset);
            });
        }

        ctx.restore();
        return canvas;
    }

    function prepareClonedCardForExport(clonedDoc) {
        // 1. Clear any letter-spacing to prevent disconnected Arabic letters
        const allElements = clonedDoc.querySelectorAll('*');
        allElements.forEach(el => {
            el.style.letterSpacing = 'normal';
        });

        // 2. Ensure table headers are cleanly displayed with pre-rendered images
        const thList = clonedDoc.querySelectorAll('#cert-table-thead-tr th');
        thList.forEach(th => {
            th.style.padding = '0';
            th.style.verticalAlign = 'middle';
            th.style.textAlign = 'center';
            th.style.background = '#f2b705';
            th.style.height = '115px';

            let img = th.querySelector('img');
            if (!img) {
                const rawText = th.getAttribute('data-subject-raw') || th.innerText || th.textContent || '';
                const lines = getSubjectLinesForHeader(rawText);
                const canvas = drawCrispVerticalArabicHeader(lines, 45, 115);
                img = clonedDoc.createElement('img');
                img.src = canvas.toDataURL('image/png');
                img.alt = rawText;
                th.innerHTML = '';
                th.appendChild(img);
            }
            img.style.width = '100%';
            img.style.height = '115px';
            img.style.objectFit = 'contain';
            img.style.display = 'block';
            img.style.margin = '0 auto';
        });

        // 3. Center the grade numbers vertically and horizontally with 100% precision
        const gradeCells = clonedDoc.querySelectorAll('#cert-table-tbody-tr td');
        gradeCells.forEach(td => {
            const inp = td.querySelector('input');
            const val = inp ? (inp.value || inp.placeholder || '-') : (td.textContent || '-');
            td.innerHTML = '';
            td.style.verticalAlign = 'middle';
            td.style.textAlign = 'center';
            td.style.padding = '0';
            td.style.height = '44px';
            td.style.lineHeight = '44px';
            td.style.background = '#ffffff';

            const div = clonedDoc.createElement('div');
            div.textContent = val;
            div.style.width = '100%';
            div.style.height = '44px';
            div.style.lineHeight = '44px';
            div.style.display = 'flex';
            div.style.alignItems = 'center';
            div.style.justifyContent = 'center';
            div.style.textAlign = 'center';
            div.style.margin = '0 auto';
            div.style.padding = '0';
            div.style.fontFamily = '"ALAWI-3-8", Arial, "Helvetica Neue", Helvetica, sans-serif';
            div.style.fontWeight = 'bold';
            div.style.fontSize = '1.25rem';
            div.style.color = '#0f172a';

            if (td.classList.contains('grade-failed')) {
                div.style.color = '#b91c1c';
                td.style.backgroundColor = '#fee2e2';
            } else if (td.classList.contains('grade-passed')) {
                div.style.color = '#065f46';
            }
            td.appendChild(div);
        });

        // 4. Ensure summary items render RTL cleanly
        const summaryItems = clonedDoc.querySelectorAll('.cert-summary-item');
        summaryItems.forEach(item => {
            item.style.direction = 'rtl';
            item.style.unicodeBidi = 'isolate';
        });
    }

    window.saveStudentResultAsImage = function() {
        const card = document.getElementById('certificate-to-export');
        if (!card) return;

        const rawId = document.getElementById('card-input-stuid')?.value || 'result';
        const cleanId = String(rawId).trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'result';
        const fileName = `Student_Result_${cleanId}.png`;

        if (typeof html2canvas === 'undefined') {
            alert('جاري تحميل أداة التصدير كصورة، يرجى المحاولة بعد قليل...');
            return;
        }

        const prevShadow = card.style.boxShadow;
        card.style.boxShadow = 'none';

        const runExport = () => {
            // Ensure all images are fully loaded and decoded before running html2canvas
            const imgs = Array.from(card.querySelectorAll('img'));
            const imgPromises = imgs.map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise(resolve => {
                    img.onload = resolve;
                    img.onerror = resolve;
                });
            });

            Promise.all(imgPromises).then(() => {
                html2canvas(card, {
                    scale: 2.5,
                    useCORS: true,
                    allowTaint: false,
                    backgroundColor: '#9cb2c5',
                    logging: false,
                    onclone: function(clonedDoc) {
                        prepareClonedCardForExport(clonedDoc);
                    }
                }).then(canvas => {
                card.style.boxShadow = prevShadow;

                const dataUrl = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = fileName;
                link.href = dataUrl;
                document.body.appendChild(link);
                link.click();
                setTimeout(() => {
                    if (document.body.contains(link)) {
                        document.body.removeChild(link);
                    }
                }, 600);

                showAlert('success', `تم حفظ النتيجة كصورة باسم (${fileName}) بنجاح.`);
            }).catch(err => {
                card.style.boxShadow = prevShadow;
                console.error('Error exporting image:', err);
                alert('حدث خطأ أثناء تصدير الصورة.');
            });
            });
        };

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(runExport);
        } else {
            runExport();
        }
    };

    window.saveStudentResultAsPDF = function() {
        const card = document.getElementById('certificate-to-export');
        if (!card) return;

        const rawId = document.getElementById('card-input-stuid')?.value || 'result';
        const cleanId = String(rawId).trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'result';
        const fileName = `Student_Result_${cleanId}.pdf`;

        const prevShadow = card.style.boxShadow;
        card.style.boxShadow = 'none';

        const runPDFExport = () => {
            const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;

            // Method 1: Direct html2canvas + jsPDF (guarantees pixel-perfect vector-like PDF on A4 landscape)
            if (typeof html2canvas !== 'undefined' && jsPDFClass) {
                html2canvas(card, {
                    scale: 2.5,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: '#9cb2c5',
                    logging: false,
                    onclone: function(clonedDoc) {
                        prepareClonedCardForExport(clonedDoc);
                    }
                }).then(canvas => {
                    card.style.boxShadow = prevShadow;
                    const imgData = canvas.toDataURL('image/jpeg', 0.98);
                    const pdf = new jsPDFClass({ orientation: 'landscape', unit: 'mm', format: 'a4' });
                    const pageWidth = 297;
                    const pageHeight = 210;
                    const margin = 6;
                    const maxW = pageWidth - (margin * 2);
                    const maxH = pageHeight - (margin * 2);

                    let renderW = maxW;
                    let renderH = (canvas.height * renderW) / canvas.width;
                    if (renderH > maxH) {
                        renderH = maxH;
                        renderW = (canvas.width * renderH) / canvas.height;
                    }

                    const posX = (pageWidth - renderW) / 2;
                    const posY = (pageHeight - renderH) / 2;

                    pdf.addImage(imgData, 'JPEG', posX, posY, renderW, renderH);
                    pdf.save(fileName);
                    showAlert('success', `تم حفظ النتيجة كملف PDF باسم (${fileName}) بنجاح.`);
                }).catch(err => {
                    card.style.boxShadow = prevShadow;
                    console.error('Direct PDF error, falling back:', err);
                    fallbackToHtml2Pdf();
                });
                return;
            }

            fallbackToHtml2Pdf();
        };

        const fallbackToHtml2Pdf = () => {
            if (typeof html2pdf !== 'undefined') {
                const opt = {
                    margin:       5,
                    filename:     fileName,
                    image:        { type: 'jpeg', quality: 0.98 },
                    html2canvas:  { 
                        scale: 2.5, 
                        useCORS: true, 
                        backgroundColor: '#9cb2c5',
                        onclone: function(clonedDoc) {
                            prepareClonedCardForExport(clonedDoc);
                        }
                    },
                    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
                };

                html2pdf().set(opt).from(card).save().then(() => {
                    card.style.boxShadow = prevShadow;
                    showAlert('success', `تم حفظ النتيجة كملف PDF باسم (${fileName}) بنجاح.`);
                }).catch(err => {
                    card.style.boxShadow = prevShadow;
                    console.error('PDF save error:', err);
                    window.print();
                });
            } else {
                card.style.boxShadow = prevShadow;
                window.print();
            }
        };

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(runPDFExport);
        } else {
            runPDFExport();
        }
    };

    // 10. Initialization
    document.addEventListener('DOMContentLoaded', () => {
        ensureInitialData();

        const searchForm = document.getElementById('search-form');
        const searchInput = document.getElementById('search-stuid-input');
        const cardInput = document.getElementById('card-input-stuid');

        let debounceTimer = null;
        function debouncedSearch(val) {
            clearTimeout(debounceTimer);
            if (!val || val.trim() === '') return;
            debounceTimer = setTimeout(() => {
                performSearch(val);
            }, 300);
        }

        // Form submit
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                clearTimeout(debounceTimer);
                performSearch(searchInput.value);
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                debouncedSearch(searchInput.value);
            });
        }

        // Direct input in the result card editable field
        if (cardInput) {
            cardInput.addEventListener('input', () => {
                debouncedSearch(cardInput.value);
            });

            cardInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    clearTimeout(debounceTimer);
                    performSearch(cardInput.value);
                }
            });

            cardInput.addEventListener('change', () => {
                performSearch(cardInput.value);
            });
        }

        // URL parameter support (e.g. student-result.html?id=101/ب)
        const urlParams = new URLSearchParams(window.location.search);
        const idParam = urlParams.get('id') || urlParams.get('stuid');
        if (idParam) {
            performSearch(idParam);
        } else {
            renderResult(null);
        }

        // Live sync when Admin Form or Master Sheet updates in another tab
        window.addEventListener('storage', (e) => {
            if (!e.key) return;
            if (e.key.startsWith('marks_boys_') || e.key.startsWith('master_sheet_boys_')) {
                const currentQuery = (cardInput?.value || searchInput?.value || '').trim();
                if (currentQuery) {
                    const updatedStudent = findStudentByNumber(currentQuery);
                    if (updatedStudent) renderResult(updatedStudent);
                }
            }
        });
    });

})();

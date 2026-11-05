const I18N = {
  ar: {
    app: "إدارة مشاريع شركة البهجة",
    login: "تسجيل الدخول",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    enter: "دخول",
    demo: "",
    loginHint: "أدخل اسم المستخدم وكلمة المرور.",
    mustChangePass: "لأمان النظام، غيّر كلمة المرور الافتراضية قبل المتابعة.",
    weakPassword: "اختر كلمة مرور جديدة من 8 أحرف على الأقل، وليست الكلمة الافتراضية.",
    noProjects: "لا توجد مشاريع بعد. أضف المشروع الأول من الزر أعلاه.",
    installHint: "من Chrome أو Edge: القائمة ⋮ ثم تثبيت التطبيق — يبقى نفس الرابط ويسهل التعديل لاحقاً من المشروع.",
    lang: "English",
    projects: "المشاريع",
    reports: "التقارير",
    users: "المستخدمون",
    profile: "صفحتي",
    logout: "خروج",
    confirmLogout: "هل تريد تسجيل الخروج؟",
    confirmDelete: "هل تريد الحذف؟ لا يمكن التراجع عن ذلك.",
    confirmDeleteTask: "ستُنقل المهمة إلى سلة المهملات. يمكن استعادتها لاحقاً.",
    confirmDeleteProject: "سيُنقل المشروع والمشاريع المتفرعة منه إلى سلة المهملات. يمكن استعادتها لاحقاً.",
    addSubproject: "مشروع متفرع",
    parentProject: "المشروع الرئيسي",
    expandProjects: "إظهار المشاريع المتفرعة",
    collapseProjects: "إخفاء المشاريع المتفرعة",
    confirmPurge: "حذف نهائي لا يمكن التراجع عنه. هل تريد المتابعة؟",
    trash: "سلة المهملات",
    trashEmpty: "سلة المهملات فارغة.",
    trashProjects: "مشاريع محذوفة",
    trashTasks: "مهام محذوفة",
    restore: "استعادة",
    purge: "حذف نهائي",
    deletedAt: "تاريخ الحذف",
    fromProject: "من مشروع",
    addProject: "إضافة مشروع",
    editProject: "تعديل المشروع",
    copyProject: "نسخ المشروع",
    copied: "نسخة",
    projectName: "اسم المشروع",
    hospital: "اسم المستشفى",
    location: "الموقع",
    device: "نوع الجهاز",
    mri: "رنين مغناطيسي",
    ct: "مفراس",
    cath: "قسطرة",
    other: "أخرى",
    status: "الحالة",
    plannedCost: "الكلفة المتوقعة",
    actualCost: "الكلفة الفعلية",
    plannedDays: "الأيام المتوقعة",
    actualDays: "الأيام الفعلية",
    progress: "التقدم",
    open: "فتح",
    tasks: "المهام / المراحل",
    addTask: "إضافة مهمة رئيسية",
    addSubtask: "إضافة مهمة متفرعة",
    expand: "إظهار المهام الفرعية",
    collapse: "إخفاء المهام الفرعية",
    edit: "تعديل",
    editTask: "تعديل المهمة",
    taskName: "اسم المهمة",
    plannedStart: "بداية متوقعة",
    plannedEnd: "نهاية متوقعة",
    actualStart: "بداية فعلية",
    actualEnd: "نهاية فعلية",
    notes: "ملاحظات",
    save: "حفظ",
    cancel: "إلغاء",
    close: "إغلاق",
    delete: "حذف",
    up: "أعلى",
    down: "أسفل",
    gantt: "مخطط جانت",
    planned: "الجدول الحالي",
    actual: "فعلي",
    baseline: "خط الأساس",
    setBaseline: "تحديث خط الأساس",
    baselineSaved: "تم التحديث: المتوقع الفارغ أصبح مثل خط الأساس، والمتوقع الموجود نُسخ إلى خط الأساس.",
    baselineConfirm: "عند التحديث: إن كان المتوقع فارغاً يُملأ من خط الأساس. إن كان موجوداً يُنسخ إلى خط الأساس. التواريخ الفعلية لا تُمسح.",
    baselineNoPlan: "لا توجد تواريخ متوقعة ولا خط أساس لهذه المهام.",
    resetDates: "إعادة ضبط التواريخ",
    resetDatesConfirm: "سيتم استبدال التواريخ المتوقعة بخط الأساس، ومسح التواريخ الفعلية. خط الأساس يبقى كما هو.",
    resetDatesOk: "عُدّل الجدول المتوقع ليطابق خط الأساس، ومُسحت التواريخ الفعلية.",
    milestone: "حدث هام",
    baseStart: "بداية خط الأساس",
    baseEnd: "نهاية خط الأساس",
    baselineHint: "عند «تحديث خط الأساس»: المتوقع الفارغ يصبح مثل خط الأساس، والمتوقع الموجود يُنسخ إلى خط الأساس.",
    predecessors: "الاعتماديات (Predecessors)",
    predType: "النوع",
    lag: "التأخير/التقديم (أيام عمل)",
    depFS: "FS إنهاء-بدء",
    depSS: "SS بدء-بدء",
    depFF: "FF إنهاء-إنهاء",
    depSF: "SF بدء-إنهاء",
    percent: "نسبة الإنجاز %",
    slack: "الفاصل (Slack)",
    critical: "مسار حرج",
    autoSchedule: "ضبط التواريخ تلقائياً حسب الاعتماديات",
    autoScheduleHint: "يبقى الخيار محفوظاً. عند كل حفظ تُحدَّث التواريخ المتوقعة لهذه المهمة من الاعتماديات.",
    workDays: "عدد الأيام",
    workDaysHint: "الجمعة والسبت عطلة، إضافة إلى العطل الرسمية. العدد أيام عمل فقط، والتواريخ تتخطى العطل.",
    noPreds: "لا اعتماديات",
    not_started: "لم تبدأ",
    in_progress: "قيد التنفيذ",
    done: "منجزة",
    delayed: "متأخرة",
    delayedPart: "متأخر مع بقاء لون قيد التنفيذ",
    ganttLegendTitle: "مفتاح ألوان المخطط",
    legendToday: "اليوم",
    variance: "الانحراف",
    costReport: "تقرير الكلف",
    timeReport: "تقرير الزمن",
    print: "طباعة التقرير",
    printSize: "حجم الطباعة",
    printOrient: "اتجاه الصفحة",
    printPortrait: "عمودي",
    printLandscape: "أفقي",
    refreshApp: "تحديث الموقع",
    refreshWait: "جاري جلب الإصدار الجديد…",
    refreshFail: "تعذر التحديث. تحقق من الاتصال ثم أعد المحاولة.",
    mainTasks: "المهام الرئيسة",
    subTasks: "المهام الفرعية",
    doneCount: "منجز",
    printAuto: "عادي (حسب الصفحات)",
    printPages1: "صفحة واحدة",
    printPages2: "صفحتان",
    printPages3: "3 صفحات",
    printPages4: "4 صفحات",
    reportSummary: "ملخص المشروع",
    reportTasksPage: "مهام المشروع",
    overallProgress: "تقدم المشروع",
    taskCount: "عدد المهام",
    tabOverview: "التقدم",
    tabGantt: "مخطط جانت",
    tabTasks: "المهام",
    tabInfo: "معلومات المشروع",
    tabFiles: "المرفقات",
    pageTheme: "لون الصفحة",
    themeTeal: "أخضر بحري",
    themeNavy: "أزرق",
    themeSand: "رملي",
    themeForest: "أخضر غامق",
    themeRose: "عنابي",
    themeSlate: "رمادي",
    deviceScope: "قسم الجهاز",
    allDevices: "كل الأجهزة",
    addDevice: "إضافة نوع جهاز",
    editDevice: "تعديل نوع الجهاز",
    devices: "أنواع الأجهزة",
    deviceNameAr: "الاسم بالعربي",
    deviceNameEn: "الاسم بالإنجليزي",
    projectInfo: "معلومات المشروع",
    infoFields: "حقول معلومات المشروع",
    addField: "إضافة حقل",
    editField: "تعديل حقل",
    fieldType: "نوع الحقل",
    fieldText: "نص",
    fieldLong: "نص طويل",
    fieldDevice: "نوع جهاز",
    customizeFields: "تخصيص الحقول",
    infoFieldsHint: "الحقول الثلاثة الأولى ثابتة. أضف أي معلومة أخرى يدوياً بالاسم العربي والإنجليزي.",
    extraFieldAr: "عنوان الحقل بالعربي",
    extraFieldEn: "عنوان الحقل بالإنجليزي",
    extraValue: "المعلومة",
    savedOk: "تم الحفظ",
    coreField: "حقل أساسي لا يمكن حذفه.",
    lastDevice: "يجب الإبقاء على نوع جهاز واحد على الأقل.",
    allProjects: "كل المشاريع",
    projectReport: "تقرير المشروع",
    role: "الدور",
    pm: "مدير مشاريع",
    otherRole: "أخرى",
    roleTitle: "مسمى الدور",
    roleTitleHint: "مثال: مهندس موقع، محاسب، مراقب جودة",
    addUser: "إضافة مستخدم",
    email: "البريد الإلكتروني",
    displayName: "الاسم الظاهر",
    displayNameAr: "الاسم الظاهر بالعربي",
    displayNameEn: "الاسم الظاهر بالإنجليزي",
    helloHonorific: "مرحبا استاذ",
    newPassword: "كلمة مرور جديدة",
    userLoginHint: "الدخول يكون باسم المستخدم وكلمة المرور المحفوظة هنا (يمكن أيضاً الاسم الظاهر).",
    usernameTaken: "اسم المستخدم موجود مسبقاً.",
    onlyPm: "المراقبة فقط. التعديل متاح لمدير المشاريع.",
    badLogin: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    required: "أكمل الحقول المطلوبة.",
    welcome: "مرحباً",
    summary: "قائمة المشاريع المختصرة",
    currency: "د.ع",
    days: "يوم",
    loginTitle: "دخول النظام",
    changePassword: "تغيير كلمة المرور",
    currentUser: "الحساب الحالي",
    rolledUp: "تُحسب الكلفة والجدول المتوقع لهذه المهمة من المهام الفرعية. لتغيير التاريخ المتوقع عدّل المهمة الفرعية.",
    subtaskOf: "متفرعة من",
    leaves: "مهام",
    reportFor: "تقرير",
    chooseProject: "اختر مشروعاً",
    dateHint: "اليوم/الشهر/السنة",
    dateInvalid: "التاريخ يجب أن يكون بالصيغة dd/mm/yyyy",
    costFiles: "الكلف والمصاريف",
    projectFiles: "مرفقات المشروع",
    projectDocs: "وثائق المشروع",
    upload: "تحميل ملف",
    download: "تنزيل",
    noFiles: "لا توجد ملفات",
    fileTooBig: "حجم الملف أكبر من 15 ميغابايت.",
    showSubtasks: "إظهار المهام الفرعية",
    showGantt: "إظهار مخطط الجانت",
    attachments: "مرفقات",
    total: "الإجمالي",
    storageHint: "البيانات مشتركة عبر جوجل درايف للشركة. نفس المشاريع تظهر من أي حاسبة بعد ربط حساب الشركة ثم دخول النظام.",
    exportData: "تصدير نسخة احتياطية",
    importData: "استيراد نسخة احتياطية",
    importOk: "تم استيراد البيانات. أعد تسجيل الدخول إن لزم.",
    importBad: "ملف النسخة الاحتياطية غير صالح.",
    googleConnect: "ربط تخزين الشركة",
    googleNeedConfig: "ضع GOOGLE_CLIENT_ID في ملف .env ثم حدّث الصفحة.",
    googleConnecting: "جاري الدخول…",
    googleLoading: "جاري قراءة project_data.json من درايف…",
    googleSaving: "جاري الحفظ على درايف…",
    googleSaved: "محفوظ على درايف",
    googleError: "تعذر تحميل بيانات الشركة. أكمل إعداد التخزين مرة واحدة من حساب درايف الشركة.",
    googleHint: "من أي حاسبة: اربط جوجل درايف بحساب الشركة picassomega86@gmail.com (هذا التخزين المشترك). بعد ذلك يظهر دخول النظام: مدير المشاريع أو مستخدم آخر.",
    googleWrongAccount: "يفضّل استخدام حساب درايف الشركة:",
    driveFolder: "مجلد التطبيق",
    ganttSwipe: "نفس عرض الحاسبة: اسحب للتمرير، وإصبعان أو الأزرار للتكبير.",
    ganttZoomOut: "تصغير",
    ganttZoomIn: "تكبير",
    ganttFs: "الوضع الأفقي",
    ganttFsExit: "إغلاق",
    ganttRowLines: "خطوط أفقية لتحديد المهام",
    ganttShowWeekends: "أيام العطل",
    ganttShowLinks: "خطوط الاعتماديات",
    ganttShowPlan: "التواريخ المتوقعة",
    ganttShowActual: "التواريخ الفعلية",
    sendPdf: "إرسال PDF",
    sendPdfTo: "إرسال إلى",
    sendPdfAll: "تحديد الكل",
    sendPdfPick: "اختر مستلماً",
    sendPdfNoEmail: "بدون بريد",
    sendPdfOk: "تم إرسال التقرير كملف PDF.",
    sendPdfFail: "تعذر إرسال التقرير.",
    remainingDays: "الأيام المتبقية",
    sendPdfNeedMailAuth: "التقرير لم يُرسل بعد. في سكربت جوجل اختر الدالة AUTHORIZE ثم Run واسمح بالبريد. بعد الموافقة Deploy → New version، ثم أعد الإرسال.",
    sendPdfNeedDeploy: "لم يُرسل التقرير. الصق gas/Code.gs في سكربت جوجل ثم Deploy إصدار جديد.",
    sendPdfNeedEmail: "لا يوجد بريد إلكتروني صالح.",
    sendPdfWait: "جاري تجهيز ملف PDF وإرساله…",
    sendPdfConfirm: "هل تريد إرسال تقرير المشروع كملف PDF؟",
    sendPdfDownload: "تحميل التقرير PDF",
    holidays: "العطل الرسمية",
    addHoliday: "إضافة عطلة",
    holidayNameAr: "اسم العطلة بالعربي",
    holidayNameEn: "اسم العطلة بالإنجليزي",
    holidayDate: "تاريخ العطلة",
    holidayFrom: "من",
    holidayTo: "إلى",
    progressWork: "المهام",
    progressCost: "الكلف",
    progressTime: "الزمن",
    sectionDates: "التواريخ",
    sectionCost: "الكلف"
  },
  en: {
    app: "Al-Bahja Company Project Management",
    login: "Sign in",
    username: "Username",
    password: "Password",
    enter: "Sign in",
    demo: "",
    loginHint: "Enter your username and password.",
    mustChangePass: "For security, change the default password before continuing.",
    weakPassword: "Choose a new password of at least 8 characters, not the default one.",
    noProjects: "No projects yet. Add the first project with the button above.",
    installHint: "In Chrome or Edge: menu ⋮ then Install app — same link, and you can still change the code later.",
    lang: "العربية",
    projects: "Projects",
    reports: "Reports",
    users: "Users",
    profile: "My profile",
    logout: "Log out",
    confirmLogout: "Sign out?",
    confirmDelete: "Delete this item? This cannot be undone.",
    confirmDeleteTask: "This task will move to the trash. You can restore it later.",
    confirmDeleteProject: "This project and its subprojects will move to the trash. You can restore them later.",
    addSubproject: "Subproject",
    parentProject: "Main project",
    expandProjects: "Show subprojects",
    collapseProjects: "Hide subprojects",
    confirmPurge: "Permanently delete? This cannot be undone.",
    trash: "Trash",
    trashEmpty: "Trash is empty.",
    trashProjects: "Deleted projects",
    trashTasks: "Deleted tasks",
    restore: "Restore",
    purge: "Delete forever",
    deletedAt: "Deleted on",
    fromProject: "From project",
    addProject: "Add project",
    editProject: "Edit project",
    copyProject: "Copy project",
    copied: "copy",
    projectName: "Project name",
    hospital: "Hospital name",
    location: "Location",
    device: "Device type",
    mri: "MRI",
    ct: "CT scanner",
    cath: "Cath lab",
    other: "Other",
    status: "Status",
    plannedCost: "Planned cost",
    actualCost: "Actual cost",
    plannedDays: "Planned days",
    actualDays: "Actual days",
    progress: "Progress",
    open: "Open",
    tasks: "Tasks / phases",
    addTask: "Add main task",
    addSubtask: "Add subtask",
    expand: "Show subtasks",
    collapse: "Hide subtasks",
    edit: "Edit",
    editTask: "Edit task",
    taskName: "Task name",
    plannedStart: "Planned start",
    plannedEnd: "Planned end",
    actualStart: "Actual start",
    actualEnd: "Actual end",
    notes: "Notes",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    delete: "Delete",
    up: "Up",
    down: "Down",
    gantt: "Gantt chart",
    planned: "Current plan",
    actual: "Actual",
    baseline: "Baseline",
    setBaseline: "Update baseline",
    baselineSaved: "Updated: empty planned dates were filled from the baseline, and existing planned dates were copied to the baseline.",
    baselineConfirm: "On update: empty planned dates are filled from the baseline. Existing planned dates are copied to the baseline. Actual dates are not cleared.",
    baselineNoPlan: "There are no planned dates and no baseline for these tasks.",
    resetDates: "Reset dates",
    resetDatesConfirm: "Planned dates will be replaced by the baseline, and actual dates will be cleared. Baseline stays as it is.",
    resetDatesOk: "Planned dates now match the baseline. Actual dates were cleared.",
    milestone: "Key event",
    baseStart: "Baseline start",
    baseEnd: "Baseline end",
    baselineHint: "On Update baseline: empty planned dates become the baseline, and existing planned dates are copied onto the baseline.",
    predecessors: "Predecessors",
    predType: "Type",
    lag: "Lag / lead (work days)",
    depFS: "FS finish-to-start",
    depSS: "SS start-to-start",
    depFF: "FF finish-to-finish",
    depSF: "SF start-to-finish",
    percent: "% complete",
    slack: "Slack",
    critical: "Critical path",
    autoSchedule: "Shift dates automatically from dependencies",
    autoScheduleHint: "This stays saved. Each save updates this task’s planned dates from its predecessors.",
    workDays: "Duration (days)",
    workDaysHint: "Friday, Saturday, and official holidays are non-working. Duration is working days only, and dates skip them.",
    noPreds: "No predecessors",
    not_started: "Not started",
    in_progress: "In progress",
    done: "Done",
    delayed: "Delayed",
    delayedPart: "Overdue, while keeping the in-progress color",
    ganttLegendTitle: "Chart color key",
    legendToday: "Today",
    variance: "Variance",
    costReport: "Cost report",
    timeReport: "Time report",
    print: "Print report",
    printSize: "Print size",
    printOrient: "Page orientation",
    printPortrait: "Portrait",
    printLandscape: "Landscape",
    refreshApp: "Refresh site",
    refreshWait: "Loading the new version…",
    refreshFail: "Could not refresh. Check the connection and try again.",
    mainTasks: "Main tasks",
    subTasks: "Subtasks",
    doneCount: "Done",
    printAuto: "Normal (as many pages as needed)",
    printPages1: "One page",
    printPages2: "Two pages",
    printPages3: "3 pages",
    printPages4: "4 pages",
    reportSummary: "Project summary",
    reportTasksPage: "Project tasks",
    overallProgress: "Project progress",
    taskCount: "Task count",
    tabOverview: "Progress",
    tabGantt: "Gantt chart",
    tabTasks: "Tasks",
    tabInfo: "Project information",
    tabFiles: "Attachments",
    pageTheme: "Page color",
    themeTeal: "Teal",
    themeNavy: "Navy",
    themeSand: "Sand",
    themeForest: "Forest",
    themeRose: "Burgundy",
    themeSlate: "Slate",
    deviceScope: "Device department",
    allDevices: "All devices",
    addDevice: "Add device type",
    editDevice: "Edit device type",
    devices: "Device types",
    deviceNameAr: "Arabic name",
    deviceNameEn: "English name",
    projectInfo: "Project information",
    infoFields: "Project info fields",
    addField: "Add field",
    editField: "Edit field",
    fieldType: "Field type",
    fieldText: "Text",
    fieldLong: "Long text",
    fieldDevice: "Device type",
    customizeFields: "Customize fields",
    infoFieldsHint: "The first three fields are fixed. Add any other detail with Arabic and English labels.",
    extraFieldAr: "Field title in Arabic",
    extraFieldEn: "Field title in English",
    extraValue: "Value",
    savedOk: "Saved",
    coreField: "This is a required field and cannot be deleted.",
    lastDevice: "Keep at least one device type.",
    allProjects: "All projects",
    projectReport: "Project report",
    role: "Role",
    pm: "Project manager",
    otherRole: "Other",
    roleTitle: "Role title",
    roleTitleHint: "Example: site engineer, accountant, QA watcher",
    addUser: "Add user",
    email: "Email",
    displayName: "Display name",
    displayNameAr: "Display name in Arabic",
    displayNameEn: "Display name in English",
    helloHonorific: "Hello Mr.",
    newPassword: "New password",
    userLoginHint: "They sign in with this username and password (display name also works).",
    usernameTaken: "This username already exists.",
    onlyPm: "Read only. Only the project manager can edit.",
    badLogin: "Wrong username or password.",
    required: "Fill the required fields.",
    welcome: "Welcome",
    summary: "Project summary list",
    currency: "IQD",
    days: "days",
    loginTitle: "System login",
    changePassword: "Change password",
    currentUser: "Current account",
    rolledUp: "Cost and expected dates for this task come from its subtasks. Edit the subtask to change the expected date.",
    subtaskOf: "Subtask of",
    leaves: "tasks",
    reportFor: "Report",
    chooseProject: "Choose a project",
    dateHint: "dd/mm/yyyy",
    dateInvalid: "Date must be dd/mm/yyyy",
    costFiles: "Costs and expenses",
    projectFiles: "Project attachments",
    projectDocs: "Project documents",
    upload: "Upload file",
    download: "Download",
    noFiles: "No files",
    fileTooBig: "File is larger than 15 MB.",
    showSubtasks: "Show subtasks",
    showGantt: "Show Gantt chart",
    attachments: "Attachments",
    total: "Total",
    storageHint: "Data is shared on the company Google Drive. The same projects appear on any PC after connecting the company account, then signing in.",
    exportData: "Export backup",
    importData: "Import backup",
    importOk: "Data imported. Sign in again if needed.",
    importBad: "Backup file is not valid.",
    googleConnect: "Connect company storage",
    googleNeedConfig: "Put GOOGLE_CLIENT_ID in the .env file, then refresh.",
    googleConnecting: "Signing in…",
    googleLoading: "Reading project_data.json from Drive…",
    googleSaving: "Saving to Drive…",
    googleSaved: "Saved to Drive",
    googleError: "Could not load company data. Complete storage setup once with the company Drive account.",
    googleHint: "On any PC, connect Google Drive with the company account picassomega86@gmail.com (shared storage). Then sign in as project manager or another user.",
    googleWrongAccount: "Prefer the company Drive account:",
    driveFolder: "App folder",
    ganttSwipe: "Same layout as desktop: swipe to pan, pinch or use the buttons to zoom.",
    ganttZoomOut: "Zoom out",
    ganttZoomIn: "Zoom in",
    ganttFs: "Landscape",
    ganttFsExit: "Close",
    ganttRowLines: "Horizontal lines to track task rows",
    ganttShowWeekends: "Non-working days",
    ganttShowLinks: "Dependency lines",
    ganttShowPlan: "Planned dates",
    ganttShowActual: "Actual dates",
    sendPdf: "Send PDF",
    sendPdfTo: "Send to",
    sendPdfAll: "Select all",
    sendPdfPick: "Choose a recipient",
    sendPdfNoEmail: "No email",
    sendPdfOk: "The report PDF was sent.",
    sendPdfFail: "Could not send the report.",
    remainingDays: "Remaining days",
    sendPdfNeedMailAuth: "The report is not sent yet. In the Google Script choose AUTHORIZE, click Run, and allow Gmail. Then Deploy → New version, and send again.",
    sendPdfNeedDeploy: "The report was not sent. Paste gas/Code.gs into the Google Script, then Deploy a new version.",
    sendPdfNeedEmail: "No valid email address.",
    sendPdfWait: "Preparing the PDF and sending…",
    sendPdfConfirm: "Send this project report as a PDF?",
    sendPdfDownload: "Download PDF report",
    holidays: "Official holidays",
    addHoliday: "Add holiday",
    holidayNameAr: "Holiday name in Arabic",
    holidayNameEn: "Holiday name in English",
    holidayDate: "Holiday date",
    holidayFrom: "From",
    holidayTo: "To",
    progressWork: "Tasks",
    progressCost: "Costs",
    progressTime: "Time",
    sectionDates: "Dates",
    sectionCost: "Costs"
  }
};

const KEY = "med-install-pm-v2";
const THEME_IDS = ["teal", "navy", "sand", "forest", "rose", "slate"];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function tr(key) {
  const pack = I18N[state.lang] || I18N.ar;
  return pack[key] || I18N.en[key] || I18N.ar[key] || key;
}

function daysBetween(a, b) {
  if (!a || !b) return 0;
  return Math.max(0, Math.round((new Date(b) - new Date(a)) / 86400000));
}

function minDate(values) {
  const dates = values.filter(Boolean).map((d) => new Date(d));
  if (!dates.length) return "";
  return iso(new Date(Math.min(...dates)));
}

function maxDate(values) {
  const dates = values.filter(Boolean).map((d) => new Date(d));
  if (!dates.length) return "";
  return iso(new Date(Math.max(...dates)));
}

function iso(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function parseDay(d) {
  if (!d) return null;
  const dt = d instanceof Date ? new Date(d.getTime()) : new Date(String(d) + (String(d).includes("T") ? "" : "T00:00:00"));
  if (Number.isNaN(dt.getTime())) return null;
  dt.setHours(0, 0, 0, 0);
  return dt;
}

function isWeekend(d) {
  const dt = d instanceof Date ? d : parseDay(d);
  if (!dt) return false;
  const w = dt.getDay();
  return w === 5 || w === 6;
}

function eachIsoDay(start, end, fn) {
  let a = parseDay(start);
  let b = parseDay(end) || a;
  if (!a) return;
  if (b < a) {
    const t = a;
    a = b;
    b = t;
  }
  const cur = new Date(a.getTime());
  while (cur <= b) {
    fn(iso(cur), cur);
    cur.setDate(cur.getDate() + 1);
  }
}

function holidayIsoSet() {
  const set = new Set();
  (state.data.holidays || []).forEach((h) => {
    eachIsoDay(h.date, h.end || h.date, (d) => set.add(d));
  });
  return set;
}

function holidayOnDay(d) {
  const dt = parseDay(d);
  if (!dt) return null;
  const t = dt.getTime();
  return (state.data.holidays || []).find((h) => {
    const a = parseDay(h.date);
    const b = parseDay(h.end || h.date) || a;
    if (!a) return false;
    const lo = Math.min(a.getTime(), b.getTime());
    const hi = Math.max(a.getTime(), b.getTime());
    return t >= lo && t <= hi;
  }) || null;
}

function holidayHoverTitle(d) {
  const date = fmtDate(iso(parseDay(d)));
  const h = holidayOnDay(d);
  if (!h) return date;
  const name = state.lang === "ar" ? String(h.ar || h.en || "").trim() : String(h.en || h.ar || "").trim();
  return name ? `${date} — ${name}` : date;
}

function isHoliday(d) {
  return !!holidayOnDay(d);
}

function isNonWorking(d) {
  return isWeekend(d) || isHoliday(d);
}

function holidayRangeLabel(h) {
  const a = h && h.date;
  const b = (h && (h.end || h.date)) || "";
  if (!a) return "—";
  if (!b || b === a) return fmtDate(a);
  return `${fmtDate(a)} → ${fmtDate(b)}`;
}

function taskHasStarted(task) {
  if (!task) return false;
  if (hasChildren(task)) return (task.children || []).some(taskHasStarted);
  if (task.actualStart) return true;
  if (Number(task.percent || 0) > 0) return true;
  if (Number(task.actualCost || 0) > 0) return true;
  const st = task.status || "not_started";
  return st !== "not_started";
}

function costVariance(planned, actual) {
  return Number(actual || 0) - Number(planned || 0);
}

function varianceOf(task) {
  if (!taskHasStarted(task)) return null;
  if (hasChildren(task)) {
    return (task.children || []).reduce((sum, child) => {
      const v = varianceOf(child);
      return v == null ? sum : sum + v;
    }, 0);
  }
  return costVariance(task.plannedCost, task.actualCost);
}

function varText(n) {
  return n == null || !Number.isFinite(Number(n)) ? "—" : money(n);
}

function varClass(n) {
  if (n == null || !Number.isFinite(Number(n)) || Number(n) === 0) return "";
  return Number(n) > 0 ? "var-over" : "var-under";
}

function varCell(n, extra) {
  const cls = varClass(n);
  return `<td class="${cls}" ${extra || ""}>${varText(n)}</td>`;
}

function userDisplayName(u) {
  if (!u) return "";
  if (state.lang === "ar") return String(u.nameAr || u.name || u.nameEn || "").trim();
  return String(u.nameEn || u.name || u.nameAr || "").trim();
}

function helloLine(u) {
  const name = userDisplayName(u);
  return name ? `${tr("helloHonorific")} ${name}` : tr("helloHonorific");
}

function syncUserNames(u) {
  if (!u) return u;
  u.nameAr = String(u.nameAr || "").trim();
  u.nameEn = String(u.nameEn || "").trim();
  if (!u.nameAr && u.name) u.nameAr = String(u.name).trim();
  u.name = u.nameAr || u.nameEn || String(u.name || "").trim();
  return u;
}

function nextWorkDay(value) {
  let dt = parseDay(value);
  if (!dt) return "";
  while (isNonWorking(dt)) dt.setDate(dt.getDate() + 1);
  return iso(dt);
}

function addWorkDaysIso(value, n) {
  let dt = parseDay(value);
  if (!dt) return "";
  n = Number(n || 0);
  if (!n) return nextWorkDay(iso(dt));
  const step = n > 0 ? 1 : -1;
  let left = Math.abs(n);
  while (left > 0) {
    dt.setDate(dt.getDate() + step);
    if (!isNonWorking(dt)) left--;
  }
  return iso(dt);
}

function workDaysBetween(a, b) {
  const da = parseDay(a);
  const db = parseDay(b);
  if (!da || !db || db < da) return 0;
  let n = 0;
  const cur = new Date(da.getTime());
  while (cur <= db) {
    if (!isNonWorking(cur)) n++;
    cur.setDate(cur.getDate() + 1);
  }
  return n;
}

function taskWorkDays(task) {
  if (!task || task.milestone) return 0;
  const stored = Number(task.workDays);
  if (stored > 0) return stored;
  const start = planStart(task);
  const end = planEnd(task);
  if (!start || !end) return 0;
  return workDaysBetween(start, end);
}

function applyWorkDuration(task) {
  if (!task) return task;
  if (task.milestone) {
    task.workDays = 0;
    if (task.plannedStart) {
      task.plannedStart = nextWorkDay(task.plannedStart);
      task.plannedEnd = task.plannedStart;
    }
    return task;
  }
  const n = Math.max(1, Number(task.workDays) || workDaysBetween(task.plannedStart, task.plannedEnd) || 1);
  task.workDays = n;
  if (task.plannedStart) {
    task.plannedStart = nextWorkDay(task.plannedStart);
    task.plannedEnd = addWorkDaysIso(task.plannedStart, n - 1);
  } else if (task.plannedEnd) {
    task.plannedEnd = nextWorkDay(task.plannedEnd);
    task.plannedStart = addWorkDaysIso(task.plannedEnd, -(n - 1));
  }
  return task;
}

function todayIso() {
  return iso(new Date());
}

function isTaskDelayed(task) {
  if (!task || isTaskComplete(task)) return false;
  if (task.status === "delayed") return true;
  const today = todayIso();
  const bEnd = task.baseEnd || "";
  const bStart = task.baseStart || "";
  const pEnd = task.plannedEnd || "";
  const pStart = task.plannedStart || "";
  const dueEnd = bEnd || pEnd;
  const dueStart = bStart || pStart;
  const started = isTaskActive(task) || task.status === "in_progress";
  if (!started) {
    if (dueStart && today < dueStart) return false;
    return !!(dueEnd && today > dueEnd);
  }
  if (dueEnd && today > dueEnd) return true;
  if (bEnd && pEnd && pEnd > bEnd) return true;
  if (bStart && task.actualStart && task.actualStart > bStart) return true;
  if (bStart && bEnd && today > bStart) {
    const span = Math.max(1, workDaysBetween(bStart, bEnd));
    const through = today > bEnd ? bEnd : today;
    const elapsed = workDaysBetween(bStart, through);
    const expected = Math.round((100 * Math.min(span, elapsed)) / span);
    const pct = Number(task.percent || 0);
    if (expected - pct >= 5) return true;
  }
  return false;
}

function isTaskActive(task) {
  if (!task) return false;
  if (isTaskComplete(task)) return false;
  return task.status === "in_progress" || task.status === "delayed" || Number(task.percent || 0) > 0 || !!task.actualStart;
}

function actualBarStart(task) {
  return task.actualStart || (isTaskActive(task) || task.status === "in_progress" ? planStart(task) : "") || "";
}

function actualBarEnd(task) {
  if (task.actualEnd) return task.actualEnd;
  if (isTaskComplete(task)) return task.actualEnd || planEnd(task) || todayIso();
  const start = actualBarStart(task);
  if (!start) return "";
  if (isTaskActive(task) || task.status === "in_progress") {
    const today = todayIso();
    return today < start ? start : today;
  }
  return start;
}

function liveBarStart(task) {
  if (!task) return "";
  if (task.actualStart || isTaskComplete(task) || isTaskActive(task)) {
    return actualBarStart(task) || planStart(task);
  }
  return planStart(task);
}

function liveBarEnd(task) {
  if (!task) return "";
  if (task.actualEnd || isTaskComplete(task) || isTaskActive(task)) {
    return actualBarEnd(task) || planEnd(task);
  }
  return planEnd(task);
}

function skipPlanBar(task) {
  if (!task || !isTaskComplete(task)) return false;
  const a0 = task.actualStart;
  const p0 = planStart(task);
  return !!(a0 && p0 && a0 < p0);
}

function nextDayIso(value) {
  const d = parseDay(value);
  if (!d) return "";
  d.setDate(d.getDate() + 1);
  return iso(d);
}

function delayBarRange(task) {
  if (!task || task.milestone || isTaskComplete(task)) return null;
  const limit = task.baseEnd || planEnd(task);
  if (!limit) return null;
  const actEnd = actualBarEnd(task);
  const pEnd = planEnd(task);
  let delayEnd = "";
  if (actEnd && actEnd > limit) delayEnd = actEnd;
  if (pEnd && pEnd > limit && pEnd > delayEnd) delayEnd = pEnd;
  if (!delayEnd || delayEnd <= limit) return null;
  const start = nextDayIso(limit) || delayEnd;
  if (start > delayEnd) return { start: delayEnd, end: delayEnd };
  return { start, end: delayEnd };
}

function ganttLegendHtml() {
  const phone = window.matchMedia("(max-width: 800px)").matches;
  return `<details class="gantt-legend-box"${phone ? "" : " open"}>
    <summary>${tr("ganttLegendTitle")}</summary>
    <div class="legend gantt-legend">
      <span><i class="swatch baseline"></i>${tr("baseline")}</span>
      <span><i class="swatch planned"></i>${tr("planned")}</span>
      <span><i class="swatch progress"></i>${tr("in_progress")}</span>
      <span><i class="swatch done"></i>${tr("done")}</span>
      <span><i class="swatch delayed"></i>${tr("delayed")}</span>
      <span><i class="swatch critical"></i>${tr("critical")}</span>
      <span><i class="swatch milestone"></i>${tr("milestone")}</span>
      <span><i class="swatch today"></i>${tr("legendToday")}</span>
      <span><i class="swatch weekend"></i>${tr("ganttShowWeekends")}</span>
    </div>
  </details>`;
}

function ganttProgressPct(task) {
  if (isTaskComplete(task)) return 100;
  if (!isTaskActive(task) && task.status !== "in_progress") return 0;
  return Math.max(0, Math.min(100, Number(task.percent || 0)));
}

function isGanttOverdue(task) {
  if (!task || isTaskComplete(task) || !isTaskActive(task)) return false;
  const end = task.baseEnd || task.plannedEnd;
  return !!(end && todayIso() > end);
}

function planStart(task) {
  return (task && (task.plannedStart || task.baseStart)) || "";
}

function planEnd(task) {
  return (task && (task.plannedEnd || task.baseEnd || planStart(task))) || "";
}

function fmtDate(d) {
  const dt = parseDay(d);
  if (!dt) return "—";
  return `${pad2(dt.getDate())}/${pad2(dt.getMonth() + 1)}/${dt.getFullYear()}`;
}

function hasChildren(task) {
  return !!(task.children && task.children.length);
}

function deriveStatus(task) {
  if (!hasChildren(task)) return task.status || "not_started";
  const statuses = task.children.map(deriveStatus);
  if (statuses.every((s) => s === "done")) return "done";
  if (statuses.some((s) => s === "delayed")) return "delayed";
  if (statuses.some((s) => s === "in_progress")) return "in_progress";
  if (statuses.some((s) => s === "done")) return "in_progress";
  return "not_started";
}

function hasPastActualEnd(task) {
  const d = parseDay(task.actualEnd);
  if (!d) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
}

function applyActualStatus(task) {
  if (hasChildren(task)) return;
  if (hasPastActualEnd(task)) {
    task.status = "done";
    task.percent = 100;
    return;
  }
  if (task.actualStart && (task.status === "not_started" || !task.status)) {
    task.status = "in_progress";
  }
}

function rollupTask(task) {
  if (!task.children) task.children = [];
  task.children.forEach(rollupTask);
  if (!hasChildren(task)) {
    applyActualStatus(task);
    return task;
  }
  task.plannedCost = task.children.reduce((s, c) => s + Number(c.plannedCost || 0), 0);
  task.actualCost = task.children.reduce((s, c) => s + Number(c.actualCost || 0), 0);
  task.plannedStart = minDate(task.children.map((c) => planStart(c)));
  task.plannedEnd = maxDate(task.children.map((c) => planEnd(c)));
  if (!task.actualStart) task.actualStart = minDate(task.children.map((c) => c.actualStart));
  if (!task.actualEnd) task.actualEnd = maxDate(task.children.map((c) => c.actualEnd));
  task.status = deriveStatus(task);
  const n = task.children.length;
  task.percent = n ? Math.round(task.children.reduce((s, c) => s + Number(c.percent || 0), 0) / n) : 0;
  return task;
}

function rollupProject(project) {
  (project.tasks || []).forEach(rollupTask);
  return project;
}

function flattenTasks(project) {
  const out = [];
  (function walk(list) {
    (list || []).forEach((t) => {
      out.push(t);
      walk(t.children || []);
    });
  })(project.tasks || []);
  return out;
}

function descendantIds(task) {
  const ids = new Set([task.id]);
  (task.children || []).forEach((c) => descendantIds(c).forEach((id) => ids.add(id)));
  return ids;
}

function addDaysIso(value, n) {
  const d = parseDay(value);
  if (!d) return "";
  d.setDate(d.getDate() + Number(n || 0));
  return iso(d);
}

function taskSpanDays(task) {
  if (task.milestone) return 0;
  return Math.max(0, taskWorkDays(task) - 1);
}

function migrateTask(task) {
  if (!task.children) task.children = [];
  task.costFiles = [];
  if (!Array.isArray(task.preds)) task.preds = [];
  if (task.milestone == null) task.milestone = false;
  if (task.autoSchedule == null) task.autoSchedule = false;
  if (task.workDays == null || task.workDays === "") {
    task.workDays = task.milestone ? 0 : workDaysBetween(planStart(task), planEnd(task)) || 0;
  }
  if (task.percent == null) {
    task.percent = task.status === "done" ? 100 : task.status === "in_progress" ? 50 : 0;
  }
  task.children.forEach(migrateTask);
}

function predText(task, project) {
  const list = flattenTasks(project);
  const bits = (task.preds || [])
    .map((p) => {
      const idx = list.findIndex((x) => sameTaskId(x.id, p.id));
      if (idx < 0) return "";
      const lag = Number(p.lag || 0);
      const lagS = lag ? (lag > 0 ? `+${lag}` : String(lag)) : "";
      return `${idx + 1}${p.type || "FS"}${lagS}`;
    })
    .filter(Boolean);
  return bits.join("; ") || "—";
}

function applyDependencies(project) {
  const list = flattenTasks(project);
  const byId = Object.fromEntries(list.map((t) => [t.id, t]));
  for (let n = 0; n < 30; n++) {
    let moved = false;
    list.forEach((t) => {
      if (hasChildren(t) || !t.autoSchedule) return;
      const dur = t.milestone ? 0 : Math.max(1, Number(t.workDays) || workDaysBetween(t.plannedStart, t.plannedEnd) || 1);
      if (!t.milestone) t.workDays = dur;
      (t.preds || []).forEach((link) => {
        const pred = byId[link.id];
        if (!pred || !pred.plannedStart) return;
        const type = link.type || "FS";
        const lag = Number(link.lag || 0);
        const predStart = pred.plannedStart;
        const predEnd = pred.plannedEnd || pred.plannedStart;
        let needStart = t.plannedStart;
        let needEnd = t.plannedEnd || t.plannedStart;
        if (type === "FS") needStart = addWorkDaysIso(predEnd, 1 + lag);
        if (type === "SS") needStart = addWorkDaysIso(predStart, lag);
        if (type === "FF") {
          needEnd = addWorkDaysIso(predEnd, lag);
          needStart = t.milestone ? needEnd : addWorkDaysIso(needEnd, -(dur - 1));
        }
        if (type === "SF") {
          needEnd = addWorkDaysIso(predStart, lag);
          needStart = t.milestone ? needEnd : addWorkDaysIso(needEnd, -(dur - 1));
        }
        const currentStart = parseDay(t.plannedStart);
        const nextStart = parseDay(needStart);
        if (nextStart && (!currentStart || nextStart > currentStart)) {
          t.plannedStart = nextWorkDay(needStart);
          t.plannedEnd = t.milestone ? t.plannedStart : addWorkDaysIso(t.plannedStart, dur - 1);
          moved = true;
        } else if ((type === "FF" || type === "SF") && parseDay(needEnd) && parseDay(t.plannedEnd || t.plannedStart) && parseDay(needEnd) > parseDay(t.plannedEnd || t.plannedStart)) {
          t.plannedEnd = nextWorkDay(needEnd);
          t.plannedStart = t.milestone ? t.plannedEnd : addWorkDaysIso(t.plannedEnd, -(dur - 1));
          moved = true;
        }
      });
      if (t.milestone) t.plannedEnd = t.plannedStart;
      else if (t.plannedStart && dur) applyWorkDuration(t);
    });
    if (!moved) break;
  }
  rollupProject(project);
}

function workFloat(fromIso, toIso) {
  if (!fromIso || !toIso || fromIso >= toIso) return 0;
  return Math.max(0, workDaysBetween(fromIso, toIso) - 1);
}

function linkFreeFloat(pred, succ, link) {
  const type = String((link && link.type) || "FS").toUpperCase();
  const lag = Number((link && link.lag) || 0);
  const pS = pred.plannedStart;
  const pE = pred.plannedEnd || pred.plannedStart;
  const sS = succ.plannedStart;
  const sE = succ.plannedEnd || succ.plannedStart;
  let need = "";
  let actual = "";
  if (type === "SS") {
    need = addWorkDaysIso(pS, lag);
    actual = sS;
  } else if (type === "FF") {
    need = addWorkDaysIso(pE, lag);
    actual = sE;
  } else if (type === "SF") {
    need = addWorkDaysIso(pS, lag);
    actual = sE;
  } else {
    need = addWorkDaysIso(pE, 1 + lag);
    actual = sS;
  }
  if (!need || !actual) return 0;
  if (actual <= need) return 0;
  return workFloat(need, actual);
}

function sameTaskId(a, b) {
  return a != null && b != null && String(a) === String(b);
}

function computeCritical(project) {
  const all = flattenTasks(project);
  all.forEach((t) => {
    t.critical = false;
    t.slack = "";
  });
  const dated = all.filter((t) => t.plannedStart);
  if (!dated.length) return;
  const succsOf = (t) => {
    const succs = [];
    all.forEach((s) => {
      (s.preds || []).forEach((p) => {
        if (sameTaskId(p.id, t.id)) succs.push({ task: s, link: p });
      });
    });
    return succs;
  };
  const projectEnd = maxDate(dated.map((x) => x.plannedEnd || x.plannedStart));
  dated.forEach((t) => {
    if (hasChildren(t)) return;
    if (isTaskComplete(t)) {
      t.slack = "";
      t.critical = false;
      return;
    }
    const succs = succsOf(t).filter(({ task: s }) => !isTaskComplete(s));
    let slack;
    if (!succs.length) {
      slack = workFloat(t.plannedEnd || t.plannedStart, projectEnd);
    } else {
      slack = Math.min(...succs.map(({ task: s, link }) => linkFreeFloat(t, s, link)));
    }
    t.slack = Number.isFinite(slack) ? slack : "";
    t.critical = t.slack !== "" && t.slack <= 0 && ((t.preds || []).length > 0 || succs.length > 0);
  });
  all.forEach((t) => {
    if (hasChildren(t) && (t.children || []).some((c) => c.critical)) t.critical = true;
  });
  all.forEach((t) => {
    if (isTaskComplete(t)) {
      t.critical = false;
      t.slack = "";
    }
  });
}

function setProjectBaseline(project) {
  let n = 0;
  flattenTasks(project).forEach((t) => {
    if (!hasChildren(t) && !t.milestone && Number(t.workDays) > 0) applyWorkDuration(t);
  });
  rollupProject(project);
  flattenTasks(project).forEach((t) => {
    const hasPlan = !!(t.plannedStart || t.plannedEnd);
    const hasBase = !!(t.baseStart || t.baseEnd);
    if (hasPlan) {
      t.baseStart = t.plannedStart || t.plannedEnd || "";
      t.baseEnd = t.plannedEnd || t.plannedStart || t.baseEnd || "";
      n += 1;
    } else if (hasBase) {
      t.plannedStart = t.baseStart || "";
      t.plannedEnd = t.baseEnd || t.plannedStart || "";
      n += 1;
    }
  });
  return n;
}

function rescheduleFromCalendar() {
  (state.data.projects || []).forEach((p) => {
    flattenTasks(p).forEach((t) => {
      if (!hasChildren(t) && !t.milestone && Number(t.workDays) > 0) applyWorkDuration(t);
    });
    applyDependencies(p);
    rollupProject(p);
  });
}

function resetDatesKeepBaseline(project) {
  flattenTasks(project).forEach((t) => {
    t.plannedStart = t.baseStart || "";
    t.plannedEnd = t.baseEnd || "";
    t.actualStart = "";
    t.actualEnd = "";
  });
}

function cloneTask(task, idMap) {
  const map = idMap || {};
  const nid = uid();
  map[task.id] = nid;
  const copy = {
    ...task,
    id: nid,
    preds: (task.preds || []).map((p) => ({ ...p })),
    costFiles: [],
    children: (task.children || []).map((c) => cloneTask(c, map))
  };
  if (!idMap) remapPreds(copy, map);
  return copy;
}

function remapPreds(task, map) {
  task.preds = (task.preds || [])
    .map((p) => ({ ...p, id: map[p.id] }))
    .filter((p) => p.id);
  (task.children || []).forEach((c) => remapPreds(c, map));
}

function leafTasks(task) {
  if (!hasChildren(task)) return [task];
  return task.children.flatMap(leafTasks);
}

function isTaskComplete(task) {
  return task.status === "done" || Number(task.percent || 0) >= 100;
}

function projectStats(project) {
  rollupProject(project);
  const tops = project.tasks || [];
  const leaves = tops.flatMap(leafTasks);
  const subs = tops.flatMap((t) => t.children || []);
  const plannedCost = tops.reduce((s, t) => s + Number(t.plannedCost || 0), 0);
  const actualCost = tops.reduce((s, t) => s + Number(t.actualCost || 0), 0);
  const plannedDays = daysBetween(
    minDate(tops.map((t) => planStart(t))),
    maxDate(tops.map((t) => planEnd(t)))
  );
  const actualDays = daysBetween(
    minDate(tops.map((t) => t.actualStart)),
    maxDate(tops.map((t) => t.actualEnd))
  );
  const done = leaves.filter(isTaskComplete).length;
  const progress = leaves.length ? Math.round((done / leaves.length) * 100) : 0;
  const variance = leaves.reduce((sum, t) => {
    const v = varianceOf(t);
    return v == null ? sum : sum + v;
  }, 0);
  const varianceReady = leaves.some(taskHasStarted);
  const end = maxDate(tops.map((t) => planEnd(t)));
  const today = iso(new Date());
  let remainingDays = 0;
  if (progress < 100 && end && parseDay(end) && parseDay(today) && parseDay(end) >= parseDay(today)) {
    remainingDays = workDaysBetween(today, end);
  }
  return {
    plannedCost,
    actualCost,
    variance: varianceReady ? variance : null,
    plannedDays,
    actualDays,
    remainingDays,
    progress,
    count: leaves.length,
    doneCount: done,
    mainCount: tops.length,
    mainDone: tops.filter(isTaskComplete).length,
    subCount: subs.length,
    subDone: subs.filter(isTaskComplete).length
  };
}

function progressKpisHtml(s) {
  const v = s.variance;
  return `<div class="progress-board">
    <div class="card progress-hero">
      <div class="progress-meter" style="--pct:${Number(s.progress || 0)}"><span>${s.progress}%</span></div>
      <div class="progress-hero-copy">
        <h3>${tr("overallProgress")}</h3>
        <div class="progress-track" title="${s.progress}%"><span class="progress-fill" style="width:${s.progress}%"></span></div>
      </div>
    </div>
    <div class="progress-groups">
      <div class="card progress-group">
        <h4>${tr("progressWork")}</h4>
        <div class="progress-rows">
          <div class="progress-row"><span class="muted">${tr("mainTasks")}</span><b>${s.mainCount}</b></div>
          <div class="progress-row"><span class="muted">${tr("subTasks")}</span><b>${s.subCount}</b></div>
          <div class="progress-row"><span class="muted">${tr("taskCount")}</span><b>${s.count}</b><span class="kpi-done">${tr("doneCount")}: ${s.doneCount}</span></div>
        </div>
      </div>
      <div class="card progress-group">
        <h4>${tr("progressCost")}</h4>
        <div class="progress-rows">
          <div class="progress-row"><span class="muted">${tr("plannedCost")}</span><b>${money(s.plannedCost)}</b></div>
          <div class="progress-row"><span class="muted">${tr("actualCost")}</span><b>${money(s.actualCost)}</b></div>
          <div class="progress-row"><span class="muted">${tr("variance")}</span><b class="${varClass(v)}">${varText(v)}</b></div>
        </div>
      </div>
      <div class="card progress-group">
        <h4>${tr("progressTime")}</h4>
        <div class="progress-rows">
          <div class="progress-row"><span class="muted">${tr("plannedDays")}</span><b>${s.plannedDays} ${tr("days")}</b></div>
          <div class="progress-row"><span class="muted">${tr("actualDays")}</span><b>${s.actualDays} ${tr("days")}</b></div>
          <div class="progress-row"><span class="muted">${tr("remainingDays")}</span><b>${s.remainingDays} ${tr("days")}</b></div>
        </div>
      </div>
    </div>
  </div>`;
}

function makeTask(name, ps, pe, as, ae, pc, ac, status, children) {
  return {
    id: uid(),
    name,
    plannedStart: ps,
    plannedEnd: pe,
    actualStart: as,
    actualEnd: ae,
    plannedCost: pc,
    actualCost: ac,
    status,
    notes: "",
    children: children || [],
    costFiles: [],
    preds: [],
    milestone: false,
    autoSchedule: false,
    workDays: 0,
    percent: 0
  };
}

function cloneFiles(files) {
  return (files || []).map((f) => ({
    id: uid(),
    name: f.name,
    type: f.type,
    size: f.size,
    driveFileId: f.driveFileId || "",
    url: f.url || ""
  }));
}

function defaultDevices() {
  return [
    { id: "mri", ar: "رنين مغناطيسي", en: "MRI" },
    { id: "ct", ar: "مفراس", en: "CT scanner" },
    { id: "cath", ar: "قسطرة", en: "Cath lab" },
    { id: "other", ar: "أخرى", en: "Other" }
  ];
}

function extraLabel(row) {
  if (!row) return "";
  return state.lang === "ar" ? row.ar : row.en;
}

function seed() {
  return {
    devices: defaultDevices(),
    holidays: [],
    users: [
      { id: "u1", username: "manager", password: "manager123", role: "pm", deviceScope: "all", roleTitle: "", name: "مدير المشاريع", nameAr: "مدير المشاريع", nameEn: "Project Manager", email: "picassomega86@gmail.com" },
      { id: "u2", username: "viewer", password: "viewer123", role: "other", deviceScope: "all", roleTitle: "مراقب ميداني", name: "مراقب ميداني", nameAr: "مراقب ميداني", nameEn: "Field watcher", email: "" }
    ],
    projects: [],
    trash: { projects: [], tasks: [] }
  };
}

function migrate(data) {
  if (!data.trash || typeof data.trash !== "object") data.trash = { projects: [], tasks: [] };
  if (!Array.isArray(data.trash.projects)) data.trash.projects = [];
  if (!Array.isArray(data.trash.tasks)) data.trash.tasks = [];
  if (!Array.isArray(data.devices) || !data.devices.length) data.devices = defaultDevices();
  if (!Array.isArray(data.holidays)) data.holidays = [];
  (data.holidays || []).forEach((h) => {
    if (!h.end) h.end = h.date || "";
  });
  (data.users || []).forEach((u) => {
    if (u.role === "viewer") {
      u.role = "other";
      u.roleTitle = u.roleTitle || "مراقب ميداني";
    }
    if (u.role !== "pm") u.role = "other";
    if (u.roleTitle == null) u.roleTitle = "";
    if (!u.deviceScope) u.deviceScope = u.role === "pm" ? "all" : "all";
    syncUserNames(u);
  });
  (data.projects || []).forEach((p) => {
    if (!p.docFiles) p.docFiles = Array.isArray(p.files) ? p.files : [];
    if (!Array.isArray(p.costFiles)) p.costFiles = [];
    if (!p.location) p.location = (p.info && p.info.location) || "";
    if (p.parentId == null) p.parentId = "";
    (p.tasks || []).forEach(function collectCosts(task) {
      if (task.costFiles && task.costFiles.length) {
        p.costFiles = p.costFiles.concat(task.costFiles);
        task.costFiles = [];
      }
      (task.children || []).forEach(collectCosts);
    });
    if (!Array.isArray(p.extra)) {
      p.extra = [];
      const skip = { name: 1, hospital: 1, location: 1, device: 1 };
      (data.infoFields || []).forEach((f) => {
        if (!f || skip[f.id] || f.core) return;
        p.extra.push({
          id: f.id,
          ar: f.ar || f.id,
          en: f.en || f.id,
          value: (p.info && p.info[f.id]) || ""
        });
      });
      Object.keys(p.info || {}).forEach((id) => {
        if (skip[id] || p.extra.some((x) => x.id === id)) return;
        p.extra.push({ id, ar: id, en: id, value: p.info[id] || "" });
      });
    }
    (p.tasks || []).forEach(migrateTask);
    rollupProject(p);
  });
  return data;
}

function loadLocalFallback() {
  const raw = localStorage.getItem(KEY) || localStorage.getItem("med-install-pm-v1");
  if (raw) {
    try {
      return migrate(JSON.parse(raw));
    } catch (err) {
      /* ignore */
    }
  }
  const data = seed();
  return data;
}

function compactData(data) {
  const copy = JSON.parse(JSON.stringify(data || { users: [], projects: [] }));
  const slim = (files) =>
    (files || []).map((f) => ({
      id: f.id,
      name: f.name,
      type: f.type,
      size: f.size,
      driveFileId: f.driveFileId || "",
      url: f.url || ""
    }));
  (copy.projects || []).forEach((p) => {
    p.docFiles = slim(p.docFiles || p.files);
    p.costFiles = slim(p.costFiles);
    p.files = p.docFiles;
    (p.tasks || []).forEach(function walk(task) {
      task.costFiles = [];
      (task.children || []).forEach(walk);
    });
  });
  (copy.trash && copy.trash.projects || []).forEach((p) => {
    p.docFiles = slim(p.docFiles || p.files);
    p.costFiles = slim(p.costFiles);
    p.files = p.docFiles;
  });
  return copy;
}

let saveTimer = null;
let toastTimer = null;

function showToast(msg, isError) {
  let t = document.getElementById("save-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "save-toast";
    t.className = "save-toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.toggle("error", !!isError);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

function notifySaved() {
  showToast(tr("savedOk"));
}

function pushToDrive() {
  state.driveSaving = true;
  return Drive.saveData(compactData(state.data))
    .then(() => {
      state.driveSaving = false;
      state.driveError = "";
    })
    .catch((err) => {
      state.driveSaving = false;
      state.driveError = String(err.message || err);
      throw err;
    });
}

function save(data, immediate, silent) {
  state.data = data;
  localStorage.setItem(KEY, JSON.stringify(compactData(data)));
  if (!state.driveReady) {
    if (!silent) notifySaved();
    return Promise.resolve();
  }
  clearTimeout(saveTimer);
  saveTimer = null;
  const run = () =>
    pushToDrive()
      .then(() => {
        if (!silent) notifySaved();
      })
      .catch((err) => {
        showToast(tr("googleError"), true);
        throw err;
      });
  if (immediate) return run();
  return new Promise((resolve, reject) => {
    saveTimer = setTimeout(() => {
      run().then(resolve, reject);
    }, 600);
  });
}

function flushSave() {
  clearTimeout(saveTimer);
  saveTimer = null;
  if (!state.driveReady) return Promise.resolve();
  return Drive.saveQueue.catch(() => {}).then(() => pushToDrive());
}

function sameLoginName(a, b) {
  return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
}

function findLoginUser(username, password) {
  const name = String(username || "").trim();
  const pass = String(password || "").trim();
  const users = state.data.users || [];
  const passOk = (u) => String(u.password || "").trim() === pass;
  const byUser = users.find((u) => sameLoginName(u.username, name) && passOk(u));
  if (byUser) return byUser;
  const byName = users.filter((u) => {
    const names = [u.username, u.name, u.nameAr, u.nameEn];
    return names.some((n) => sameLoginName(n, name)) && passOk(u);
  });
  if (byName.length === 1) return byName[0];
  return users.find((u) => sameLoginName(u.username, name) && passOk(u)) || null;
}

function renderDriveStatus() {}

const state = {
  data: { users: [], projects: [] },
  session: null,
  lang: localStorage.getItem(KEY + "-lang") || "ar",
  view: "projects",
  projectId: null,
  reportProjectId: "all",
  reportShowSubs: true,
  reportShowGantt: true,
  reportMailTo: [],
  printFit: "auto",
  printOrient: localStorage.getItem(KEY + "-print-orient") || "portrait",
  modal: null,
  expanded: {},
  expandedProjects: {},
  projectTab: "info",
  theme: localStorage.getItem(KEY + "-theme") || "teal",
  ganttRowLines: localStorage.getItem(KEY + "-ganttRowLines") !== "off" && localStorage.getItem(KEY + "-gantt-rows") !== "off",
  ganttShowWeekends: localStorage.getItem(KEY + "-ganttShowWeekends") !== "off",
  ganttShowLinks: localStorage.getItem(KEY + "-ganttShowLinks") !== "off",
  ganttShowPlan: localStorage.getItem(KEY + "-ganttShowPlan") !== "off",
  ganttShowActual: localStorage.getItem(KEY + "-ganttShowActual") !== "off",
  ganttFs: false,
  driveReady: false,
  driveSaving: false,
  driveError: "",
  driveStatus: "init",
  googleProfile: null
};

const WEAK_PASSWORDS = ["manager123", "viewer123", "12345678", "password"];

function isWeakPassword(pass) {
  const p = String(pass || "");
  return p.length < 8 || WEAK_PASSWORDS.includes(p);
}

function isExpanded(taskId) {
  return !!state.expanded[taskId];
}

function toggleExpanded(taskId) {
  state.expanded[taskId] = !state.expanded[taskId];
  render();
}

function expandTask(taskId) {
  state.expanded[taskId] = true;
}

function currentUser() {
  return state.data.users.find((u) => u.id === state.session?.userId);
}

function isPm() {
  return currentUser()?.role === "pm";
}

function isCompanyPm() {
  const u = currentUser();
  return u?.role === "pm" && (!u.deviceScope || u.deviceScope === "all");
}

function deviceLabel(id) {
  const d = (state.data.devices || []).find((x) => x.id === id);
  if (d) return state.lang === "ar" ? d.ar : d.en;
  return tr(id) || id || "";
}

function visibleProjects() {
  const u = currentUser();
  const list = state.data.projects || [];
  if (!u || !u.deviceScope || u.deviceScope === "all") return list;
  return list.filter((p) => p.device === u.deviceScope);
}

function projectParentId(p) {
  return p && p.parentId ? String(p.parentId) : "";
}

function findProject(id) {
  if (!id) return null;
  return (state.data.projects || []).find((p) => String(p.id) === String(id)) || null;
}

function childProjectsOf(parentId, list) {
  const pid = parentId ? String(parentId) : "";
  return (list || visibleProjects()).filter((p) => projectParentId(p) === pid);
}

function descendantProjectIds(id, list) {
  const out = [];
  const walk = (pid) => {
    childProjectsOf(pid, list).forEach((c) => {
      out.push(c.id);
      walk(c.id);
    });
  };
  walk(id);
  return out;
}

function projectAncestors(project) {
  const chain = [];
  const seen = new Set();
  let cur = project;
  while (cur && projectParentId(cur) && !seen.has(String(cur.id))) {
    seen.add(String(cur.id));
    const parent = findProject(cur.parentId);
    if (!parent) break;
    chain.unshift(parent);
    cur = parent;
  }
  return chain;
}

function projectPathName(project) {
  return projectAncestors(project).concat(project).map((p) => p.name).join(" / ");
}

function isProjectExpanded(id) {
  return state.expandedProjects[id] !== false;
}

function toggleProjectExpanded(id) {
  state.expandedProjects[id] = !isProjectExpanded(id);
  render();
}

function visibleProjectRows() {
  const list = visibleProjects();
  const ids = new Set(list.map((p) => String(p.id)));
  const rows = [];
  const placed = new Set();
  const walk = (parentId, depth) => {
    const kids = childProjectsOf(parentId, list);
    kids.forEach((p, index) => {
      if (placed.has(String(p.id))) return;
      placed.add(String(p.id));
      const childCount = childProjectsOf(p.id, list).length;
      rows.push({ project: p, depth, childCount, last: index === kids.length - 1 });
      if (childCount && isProjectExpanded(p.id)) walk(p.id, depth + 1);
    });
  };
  walk("", 0);
  list.forEach((p) => {
    if (placed.has(String(p.id))) return;
    if (projectParentId(p) && ids.has(projectParentId(p))) return;
    placed.add(String(p.id));
    const childCount = childProjectsOf(p.id, list).length;
    rows.push({ project: p, depth: 0, childCount, last: true });
    if (childCount && isProjectExpanded(p.id)) walk(p.id, 1);
  });
  return rows;
}

function canSeeDevice(deviceId) {
  const u = currentUser();
  if (!u || !u.deviceScope || u.deviceScope === "all") return true;
  return deviceId === u.deviceScope;
}

function trashStore() {
  if (!state.data.trash || typeof state.data.trash !== "object") state.data.trash = { projects: [], tasks: [] };
  if (!Array.isArray(state.data.trash.projects)) state.data.trash.projects = [];
  if (!Array.isArray(state.data.trash.tasks)) state.data.trash.tasks = [];
  return state.data.trash;
}

function snapshot(obj) {
  return JSON.parse(JSON.stringify(obj || {}));
}

function moveProjectToTrash(project) {
  const t = trashStore();
  const all = state.data.projects || [];
  const ids = [project.id].concat(descendantProjectIds(project.id, all));
  ids.slice().reverse().forEach((id) => {
    const item = all.find((p) => p.id === id);
    if (!item) return;
    const copy = snapshot(item);
    copy.deletedAt = new Date().toISOString();
    t.projects.unshift(copy);
  });
  const drop = new Set(ids.map(String));
  state.data.projects = all.filter((p) => !drop.has(String(p.id)));
}

function moveTaskToTrash(project, taskItem, parent) {
  const t = trashStore();
  t.tasks.unshift({
    id: uid(),
    projectId: project.id,
    projectName: project.name || "",
    parentId: parent ? parent.id : "",
    parentName: parent ? parent.name : "",
    device: project.device || "",
    task: snapshot(taskItem),
    deletedAt: new Date().toISOString()
  });
  if (parent) parent.children = (parent.children || []).filter((x) => x.id !== taskItem.id);
  else project.tasks = (project.tasks || []).filter((x) => x.id !== taskItem.id);
}

function findTaskInProject(project, id) {
  if (!project || !id) return null;
  for (const t of project.tasks || []) {
    if (t.id === id) return t;
    for (const c of t.children || []) if (c.id === id) return c;
  }
  return null;
}

function canOpenProject(project) {
  if (!project) return false;
  return visibleProjects().some((p) => p.id === project.id);
}

function roleLabel(user) {
  if (!user) return "";
  const scope = !user.deviceScope || user.deviceScope === "all" ? tr("allDevices") : deviceLabel(user.deviceScope);
  if (user.role === "pm") return `${tr("pm")} · ${scope}`;
  return `${user.roleTitle || tr("otherRole")} · ${scope}`;
}

function persistSession() {
  localStorage.setItem(KEY + "-session", JSON.stringify(state.session));
}

function storagePlace() {
  if (location.protocol === "file:") return "file";
  return location.host || location.origin;
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(compactData(state.data), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bahja-projects-backup.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || ""));
      if (!data || !Array.isArray(data.projects) || !Array.isArray(data.users)) throw new Error("bad");
      state.data = migrate(data);
      save(state.data);
      alert(tr("importOk"));
      render();
    } catch (err) {
      alert(tr("importBad"));
    }
  };
  reader.readAsText(file);
}

function el(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

function money(n) {
  return Number(n || 0).toLocaleString(state.lang === "ar" ? "ar-IQ" : "en-US");
}

function applyTheme() {
  const u = currentUser();
  if (u && THEME_IDS.includes(u.theme)) state.theme = u.theme;
  const id = THEME_IDS.includes(state.theme) ? state.theme : "teal";
  state.theme = id;
  document.documentElement.setAttribute("data-theme", id);
}

function setTheme(id) {
  if (!THEME_IDS.includes(id)) return;
  state.theme = id;
  localStorage.setItem(KEY + "-theme", id);
  const u = currentUser();
  if (u) {
    u.theme = id;
    save(state.data, false, true);
  }
  applyTheme();
  render();
}

function viewScrollKey() {
  return [state.view, state.projectId || "", state.projectTab || ""].join("|");
}

function captureViewScroll() {
  const content = document.querySelector(".app-content");
  const gantt = document.querySelector(".gantt-scroll");
  return {
    key: viewScrollKey(),
    contentTop: content ? content.scrollTop : 0,
    contentLeft: content ? content.scrollLeft : 0,
    tables: [...document.querySelectorAll(".table-scroll")].map((el) => ({ top: el.scrollTop, left: el.scrollLeft })),
    ganttLeft: gantt ? gantt.scrollLeft : 0,
    ganttTop: gantt ? gantt.scrollTop : 0
  };
}

function restoreViewScroll(saved) {
  if (!saved || saved.key !== viewScrollKey()) return;
  const content = document.querySelector(".app-content");
  if (content) {
    content.scrollTop = saved.contentTop;
    content.scrollLeft = saved.contentLeft;
  }
  [...document.querySelectorAll(".table-scroll")].forEach((el, i) => {
    const pos = saved.tables[i];
    if (!pos) return;
    el.scrollTop = pos.top;
    el.scrollLeft = pos.left;
  });
  const gantt = document.querySelector(".gantt-scroll");
  if (gantt) {
    gantt.scrollLeft = saved.ganttLeft;
    gantt.scrollTop = saved.ganttTop;
  }
}

function clearGanttLand() {
  document.querySelectorAll("[data-gantt-land]").forEach((n) => n.remove());
  document.documentElement.classList.remove("gantt-land");
}

function mountGanttLand() {
  clearGanttLand();
  if (!state.ganttFs) return;
  const project = (state.data.projects || []).find((p) => p.id === state.projectId);
  if (!project || !canOpenProject(project)) {
    state.ganttFs = false;
    return;
  }
  document.documentElement.classList.add("gantt-land");
  document.body.appendChild(ganttLandView(project));
}

function render() {
  applyTheme();
  applyPrintOrient();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  if (!(state.view === "project" && state.projectTab === "gantt")) state.ganttFs = false;
  document.title = tr("app");
  const savedScroll = captureViewScroll();
  const root = document.getElementById("app");
  const user = currentUser();
  clearGanttLand();
  if (!user) {
    root.replaceChildren(loginView());
    return;
  }
  if (!state.driveReady) {
    root.replaceChildren(loginView());
    return;
  }
  if (isWeakPassword(user.password)) {
    root.replaceChildren(passwordGateView(user));
    return;
  }
  root.replaceChildren(shellView(user));
  mountGanttLand();
  requestAnimationFrame(() => restoreViewScroll(savedScroll));
}

function passwordGateView(user) {
  const box = el(`<div class="login-wrap">
    <form class="login-card">
      <div class="brand"><div class="logo"><img src="logo.jpg" alt=""></div><div><h1>${tr("changePassword")}</h1><div class="muted">${esc(user.name)}</div></div></div>
      <p class="hint">${tr("mustChangePass")}</p>
      <label>${tr("newPassword")}<input name="password" type="password" minlength="8" required autocomplete="off"></label>
      <p class="error"></p>
      <button class="btn" type="submit">${tr("save")}</button>
    </form>
  </div>`);
  box.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const pass = String(new FormData(e.target).get("password") || "");
    if (isWeakPassword(pass)) {
      box.querySelector(".error").textContent = tr("weakPassword");
      return;
    }
    user.password = pass;
    save(state.data);
    render();
  };
  return box;
}

async function ensureDrive() {
  if (state.driveReady && (Drive.token || Drive.useBridge())) return;
  if (!Drive.useBridge()) throw new Error("no-bridge");
  await Drive.init();
  await Drive.signIn();
  state.googleProfile = Drive.profile;
  let remote = await Drive.loadData();
  const empty =
    !remote ||
    ((!(remote.projects && remote.projects.length)) && (!(remote.users && remote.users.length)));
  if (empty) remote = loadLocalFallback();
  state.data = migrate(remote);
  state.driveReady = true;
  state.driveStatus = "ready";
  save(state.data, false, true);
}

async function boot() {
  render();
  try {
    await loadEnv();
    await Drive.init().catch(() => {});
  } catch (err) {
    state.driveError = "";
  }
  render();
}

function setLang() {
  state.lang = state.lang === "ar" ? "en" : "ar";
  localStorage.setItem(KEY + "-lang", state.lang);
  render();
}

function printGanttWidth() {
  return state.printOrient === "landscape" ? 1100 : 760;
}

function applyPrintOrient() {
  const orient = state.printOrient === "landscape" ? "landscape" : "portrait";
  document.documentElement.setAttribute("data-print-orient", orient);
  let tag = document.getElementById("print-page-css");
  if (!tag) {
    tag = document.createElement("style");
    tag.id = "print-page-css";
    document.head.appendChild(tag);
  }
  tag.textContent = `@page { size: A4 ${orient}; margin: 14mm; }`;
}

async function refreshApp() {
  const stamp = String(Date.now());
  try {
    showToast(tr("refreshWait"));
    let v = "";
    try {
      const ver = await fetch(`version.json?t=${stamp}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null));
      if (ver && ver.v) v = String(ver.v);
    } catch (err) {
      /* fall back to index.html */
    }
    if (!v) {
      const html = await fetch(`index.html?t=${stamp}`, { cache: "no-store" }).then((r) => r.text());
      const found = html.match(/app\.js\?v=([^"'&\s]+)/);
      v = found ? found[1] : stamp;
    }
    const next = new URL(location.href);
    next.search = "";
    const path = next.pathname.endsWith("/") || next.pathname.endsWith(".html")
      ? next.pathname
      : next.pathname + "/";
    next.pathname = path;
    next.searchParams.set("v", v);
    next.searchParams.set("t", stamp);
    location.replace(next.href);
  } catch (err) {
    showToast(tr("refreshFail"), true);
  }
}

function loginView() {
  const box = el(`<div class="login-wrap">
    <form class="login-card">
      <div class="brand"><div class="logo"><img src="logo.jpg" alt=""></div><div><h1>${tr("loginTitle")}</h1><div class="muted">${tr("app")}</div></div></div>
      <p class="hint">${tr("loginHint")}</p>
      <label>${tr("username")}<input name="username" autocomplete="username" required></label>
      <label>${tr("password")}<input name="password" type="password" autocomplete="current-password" required></label>
      <p class="error"></p>
      <div class="row">
        <button class="btn" type="submit">${tr("enter")}</button>
        <button class="btn ghost" type="button" data-lang>${tr("lang")}</button>
        <button class="btn secondary" type="button" data-refresh>${tr("refreshApp")}</button>
      </div>
    </form>
  </div>`);
  box.querySelector("[data-lang]").onclick = setLang;
  box.querySelector("[data-refresh]").onclick = () => refreshApp();
  box.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = box.querySelector(".error");
    const btn = box.querySelector("[type=submit]");
    err.textContent = tr("googleConnecting");
    btn.disabled = true;
    try {
      if (!state.driveReady) await ensureDrive();
      else await flushSave();
    } catch (ex) {
      err.textContent = tr("googleError");
      btn.disabled = false;
      return;
    }
    const username = String(fd.get("username") || "");
    const password = String(fd.get("password") || "");
    let user = findLoginUser(username, password);
    if (!user) {
      try {
        const remote = await Drive.loadData();
        if (remote && Array.isArray(remote.users)) state.data = migrate(remote);
        user = findLoginUser(username, password);
      } catch (ex) {
        /* keep current data */
      }
    }
    if (!user) {
      const local = loadLocalFallback();
      const have = state.data.users || [];
      (local.users || []).forEach((lu) => {
        if (!have.some((u) => sameLoginName(u.username, lu.username))) have.push(lu);
      });
      state.data.users = have;
      user = findLoginUser(username, password);
      if (user) save(state.data, true).catch(() => {});
    }
    if (!user) {
      err.textContent = tr("badLogin");
      btn.disabled = false;
      return;
    }
    state.session = { userId: user.id };
    persistSession();
    state.view = "projects";
    render();
  };
  return box;
}

function shellView(user) {
  const onProject = state.view === "project";
  const project = onProject ? (state.data.projects || []).find((p) => p.id === state.projectId) : null;
  const tab = state.projectTab || "info";
  const goOn = (id) => (state.view === id ? " is-on" : "");
  const wrap = el(`<div class="app-frame">
    <aside class="app-side no-print">
      <div class="brand side-brand">
        <div class="logo"><img src="logo.jpg" alt="${esc(tr("app"))}"></div>
        <div>
          <strong>${tr("app")}</strong>
          <div class="muted">${esc(helloLine(user))}</div>
        </div>
      </div>
      <nav class="app-nav">
        <button class="side-link${goOn("projects")}" type="button" data-go="projects">${tr("projects")}</button>
        <button class="side-link${goOn("reports")}" type="button" data-go="reports">${tr("reports")}</button>
        ${isCompanyPm() ? `<button class="side-link${goOn("users")}" type="button" data-go="users">${tr("users")}</button>` : ""}
        ${isPm() ? `<button class="side-link${goOn("trash")}" type="button" data-go="trash">${tr("trash")}</button>` : ""}
        <button class="side-link${goOn("profile")}" type="button" data-go="profile">${tr("profile")}</button>
      </nav>
      ${project ? `<div class="side-group">
        <div class="side-group-title" title="${esc(project.name)}">${esc(project.name)}</div>
        <button class="side-link${tab === "info" ? " is-on" : ""}" type="button" data-ptab="info">${tr("tabInfo")}</button>
        <button class="side-link${tab === "overview" ? " is-on" : ""}" type="button" data-ptab="overview">${tr("tabOverview")}</button>
        <button class="side-link${tab === "gantt" ? " is-on" : ""}" type="button" data-ptab="gantt">${tr("tabGantt")}</button>
        <button class="side-link${tab === "tasks" ? " is-on" : ""}" type="button" data-ptab="tasks">${tr("tabTasks")}</button>
        <button class="side-link${tab === "files" ? " is-on" : ""}" type="button" data-ptab="files">${tr("tabFiles")}</button>
      </div>` : ""}
      <div class="side-foot">
        <button class="side-link" type="button" data-refresh>${tr("refreshApp")}</button>
        <button class="side-link" type="button" data-lang>${tr("lang")}</button>
        <button class="side-link" type="button" data-out>${tr("logout")}</button>
      </div>
    </aside>
    <div class="app-content">
      <main class="page"></main>
    </div>
  </div>`);
  wrap.querySelectorAll("[data-go]").forEach((b) => {
    b.onclick = () => {
      state.view = b.dataset.go;
      if (b.dataset.go === "projects") state.projectId = null;
      render();
    };
  });
  wrap.querySelectorAll("[data-ptab]").forEach((b) => {
    b.onclick = () => {
      state.view = "project";
      state.projectTab = b.getAttribute("data-ptab");
      if (state.projectTab !== "gantt") state.ganttFs = false;
      render();
    };
  });
  wrap.querySelector("[data-lang]").onclick = setLang;
  wrap.querySelector("[data-refresh]").onclick = () => refreshApp();
  wrap.querySelector("[data-out]").onclick = () => {
    if (!confirm(tr("confirmLogout"))) return;
    flushSave().catch(() => {});
    state.session = null;
    persistSession();
    render();
  };
  const main = wrap.querySelector("main");
  if (state.view === "projects") main.append(projectsView());
  if (state.view === "project") main.append(projectView());
  if (state.view === "reports") main.append(reportsView());
  if (state.view === "users") main.append(usersView());
  if (state.view === "trash") main.append(isPm() ? trashView() : projectsView());
  if (state.view === "profile") main.append(profileView());
  if (state.modal) main.append(state.modal);
  return wrap;
}

function trashView() {
  const store = trashStore();
  const projects = (store.projects || []).filter((p) => canSeeDevice(p.device));
  const tasks = (store.tasks || []).filter((x) => canSeeDevice(x.device));
  const box = el(`<div>
    <h2>${tr("trash")}</h2>
    ${!projects.length && !tasks.length ? `<p class="muted">${tr("trashEmpty")}</p>` : ""}
    <h3>${tr("trashProjects")}</h3>
    <div class="card table-scroll" style="padding:8px 16px; margin-bottom:18px">
      <table class="stack-table">
        <thead><tr><th>${tr("projectName")}</th><th>${tr("deletedAt")}</th><th></th></tr></thead>
        <tbody data-tp></tbody>
      </table>
    </div>
    <h3>${tr("trashTasks")}</h3>
    <div class="card table-scroll" style="padding:8px 16px">
      <table class="stack-table">
        <thead><tr><th>${tr("taskName")}</th><th>${tr("fromProject")}</th><th>${tr("deletedAt")}</th><th></th></tr></thead>
        <tbody data-tt></tbody>
      </table>
    </div>
  </div>`);
  const tp = box.querySelector("[data-tp]");
  if (!projects.length) tp.append(el(`<tr class="empty-row"><td colspan="3">${tr("trashEmpty")}</td></tr>`));
  projects.forEach((p) => {
    const row = el(`<tr>
      <td data-label="${esc(tr("projectName"))}">${esc(p.name)}</td>
      <td data-label="${esc(tr("deletedAt"))}">${esc(fmtDate((p.deletedAt || "").slice(0, 10)))}</td>
      <td class="row actions">
        <button class="btn small" data-restore-p>${tr("restore")}</button>
        <button class="btn small danger" data-purge-p>${tr("purge")}</button>
      </td>
    </tr>`);
    row.querySelector("[data-restore-p]").onclick = () => {
      const item = snapshot(p);
      delete item.deletedAt;
      state.data.projects.push(item);
      store.projects = store.projects.filter((x) => x.id !== p.id);
      save(state.data);
      render();
    };
    row.querySelector("[data-purge-p]").onclick = () => {
      if (!confirm(tr("confirmPurge"))) return;
      store.projects = store.projects.filter((x) => x.id !== p.id);
      save(state.data);
      render();
    };
    tp.append(row);
  });
  const tt = box.querySelector("[data-tt]");
  if (!tasks.length) tt.append(el(`<tr class="empty-row"><td colspan="4">${tr("trashEmpty")}</td></tr>`));
  tasks.forEach((item) => {
    const row = el(`<tr>
      <td data-label="${esc(tr("taskName"))}">${esc(item.task && item.task.name)}</td>
      <td data-label="${esc(tr("fromProject"))}">${esc(item.projectName)}</td>
      <td data-label="${esc(tr("deletedAt"))}">${esc(fmtDate((item.deletedAt || "").slice(0, 10)))}</td>
      <td class="row actions">
        <button class="btn small" data-restore-t>${tr("restore")}</button>
        <button class="btn small danger" data-purge-t>${tr("purge")}</button>
      </td>
    </tr>`);
    row.querySelector("[data-restore-t]").onclick = () => {
      const project = (state.data.projects || []).find((p) => p.id === item.projectId);
      if (!project) {
        alert(tr("chooseProject"));
        return;
      }
      const task = snapshot(item.task);
      const parent = item.parentId ? findTaskInProject(project, item.parentId) : null;
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(task);
      } else {
        project.tasks = project.tasks || [];
        project.tasks.push(task);
      }
      store.tasks = store.tasks.filter((x) => x.id !== item.id);
      rollupProject(project);
      save(state.data);
      render();
    };
    row.querySelector("[data-purge-t]").onclick = () => {
      if (!confirm(tr("confirmPurge"))) return;
      store.tasks = store.tasks.filter((x) => x.id !== item.id);
      save(state.data);
      render();
    };
    tt.append(row);
  });
  return box;
}

function projectsView() {
  const box = el(`<div>
    <h2>${tr("summary")}</h2>
    <div class="row no-print toolbar-row" style="margin:12px 0">
      ${isPm() ? `<button class="btn" data-add>${tr("addProject")}</button>` : ""}
      ${isCompanyPm() ? `<button class="btn secondary" data-export>${tr("exportData")}</button>
      <label class="btn secondary file-btn">${tr("importData")}<input type="file" accept="application/json,.json" hidden data-import></label>` : ""}
    </div>
    <div class="card table-scroll" style="padding:8px 16px">
      <table class="stack-table">
        <thead><tr>
          <th>${tr("projectName")}</th><th>${tr("hospital")}</th><th>${tr("location")}</th>
          <th>${tr("progress")}</th><th>${tr("plannedCost")}</th><th>${tr("actualCost")}</th>
          <th>${tr("plannedDays")}</th><th>${tr("actualDays")}</th><th></th>
        </tr></thead>
        <tbody></tbody>
      </table>
    </div>
  </div>`);
  const tbody = box.querySelector("tbody");
  const rows = visibleProjectRows();
  rows.forEach(({ project: p, depth, childCount }) => {
    const s = projectStats(p);
    const expanded = isProjectExpanded(p.id);
    const twist = childCount
      ? `<button class="twist ${expanded ? "open" : ""}" type="button" data-ptwist title="${esc(expanded ? tr("collapseProjects") : tr("expandProjects"))}">${expanded ? "▾" : "▸"}</button>`
      : `<span class="twist-spacer"></span>`;
    const count = childCount && !expanded ? `<span class="sub-count">${childCount}</span>` : "";
    const trRow = el(`<tr class="${depth ? "child-row" : "parent-row"}">
      <td data-label="${esc(tr("projectName"))}">
        <div class="proj-name" style="padding-inline-start:${depth * 22}px">${twist}<span class="proj-name-text" title="${esc(p.name)}">${esc(p.name)}</span>${count}</div>
      </td>
      <td data-label="${esc(tr("hospital"))}">${esc(p.hospital)}</td>
      <td data-label="${esc(tr("location"))}">${esc(p.location || "")}</td>
      <td data-label="${esc(tr("progress"))}">
        <div class="progress-wrap">
          <div class="progress-track" title="${s.progress}%"><span class="progress-fill" style="width:${s.progress}%"></span></div>
          <span class="progress-pct">${s.progress}%</span>
        </div>
      </td>
      <td data-label="${esc(tr("plannedCost"))}">${money(s.plannedCost)} ${tr("currency")}</td>
      <td data-label="${esc(tr("actualCost"))}">${money(s.actualCost)} ${tr("currency")}</td>
      <td data-label="${esc(tr("plannedDays"))}">${s.plannedDays} ${tr("days")}</td>
      <td data-label="${esc(tr("actualDays"))}">${s.actualDays} ${tr("days")}</td>
      <td class="row actions">
        <button class="btn small secondary" data-open>${tr("open")}</button>
        ${isPm() ? `<button class="btn small" data-subp>${tr("addSubproject")}</button>
        <button class="btn small" data-copy>${tr("copyProject")}</button>` : ""}
      </td>
    </tr>`);
    const twistBtn = trRow.querySelector("[data-ptwist]");
    if (twistBtn) twistBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleProjectExpanded(p.id);
    };
    trRow.querySelector("[data-open]").onclick = () => {
      state.view = "project";
      state.projectId = p.id;
      render();
    };
    const subBtn = trRow.querySelector("[data-subp]");
    if (subBtn) subBtn.onclick = () => openProjectForm(null, p);
    const copyBtn = trRow.querySelector("[data-copy]");
    if (copyBtn) copyBtn.onclick = () => copyProject(p);
    tbody.append(trRow);
  });
  if (!rows.length) {
    tbody.append(el(`<tr class="empty-row"><td colspan="9" class="muted">${tr("noProjects")}</td></tr>`));
  }
  const add = box.querySelector("[data-add]");
  if (add) add.onclick = () => openProjectForm();
  const exp = box.querySelector("[data-export]");
  if (exp) exp.onclick = exportBackup;
  const imp = box.querySelector("[data-import]");
  if (imp) imp.onchange = () => {
    if (imp.files && imp.files[0]) importBackup(imp.files[0]);
    imp.value = "";
  };
  return box;
}

function copyProject(project) {
  const copy = {
    id: uid(),
    parentId: projectParentId(project),
    name: `${project.name} (${tr("copied")})`,
    hospital: project.hospital,
    location: project.location || "",
    device: project.device,
    extra: (project.extra || []).map((x) => ({ ...x })),
    docFiles: cloneFiles(project.docFiles || project.files),
    costFiles: cloneFiles(project.costFiles),
    tasks: (project.tasks || []).map(cloneTask)
  };
  state.data.projects.push(copy);
  save(state.data);
  state.view = "project";
  state.projectId = copy.id;
  render();
}

function flatRows(tasks, parent) {
  const rows = [];
  (tasks || []).forEach((task, index) => {
    rows.push({ task, parent, index, depth: parent ? 1 : 0 });
    (task.children || []).forEach((child, cIndex) => {
      rows.push({ task: child, parent: task, index: cIndex, depth: 1 });
    });
  });
  return rows;
}

function projectView() {
  const project = state.data.projects.find((p) => p.id === state.projectId);
  if (!project || !canOpenProject(project)) return el(`<p>${tr("projects")}</p>`);
  rollupProject(project);
  computeCritical(project);
  const s = projectStats(project);
  const tab = state.projectTab || "info";
  const extraRows = (project.extra || [])
    .filter((x) => extraLabel(x))
    .map((x) => `<tr><th>${esc(extraLabel(x))}</th><td>${esc(x.value || "—")}</td></tr>`)
    .join("");
  const crumbs = projectAncestors(project)
    .map((p) => `<button type="button" class="crumb-link" data-openp="${esc(p.id)}">${esc(p.name)}</button>`)
    .join(`<span class="crumb-sep">›</span>`);
  const box = el(`<div>
    <div class="project-head">
      <div>
        ${crumbs ? `<div class="project-crumbs">${crumbs}<span class="crumb-sep">›</span><span>${esc(project.name)}</span></div>` : ""}
        <h2>${esc(project.name)}</h2>
      </div>
      <div class="row no-print">
        <button class="btn secondary" data-rep>${tr("projectReport")}</button>
        ${isPm() ? `<button class="btn" data-subp>${tr("addSubproject")}</button>
        <button class="btn secondary" data-base>${tr("setBaseline")}</button>
        <button class="btn danger" data-reset-dates>${tr("resetDates")}</button>
        <button class="btn secondary hide-mobile" data-copy>${tr("copyProject")}</button>
        <button class="btn danger" data-delp>${tr("delete")}</button>` : ""}
      </div>
    </div>
    <div class="project-main">${
      tab === "overview" ? `<section class="project-panel is-on" data-panel="overview">
          ${progressKpisHtml(s)}
        </section>` : tab === "info" ? `<section class="project-panel is-on" data-panel="info">
          <div class="row" style="justify-content:space-between">
            <h3>${tr("projectInfo")}</h3>
            ${isPm() ? `<button class="btn" data-info>${tr("edit")}</button>` : ""}
          </div>
          <table class="info-table">
            <tbody>
            <tr><th>${tr("projectName")}</th><td>${esc(project.name)}</td></tr>
            <tr><th>${tr("hospital")}</th><td>${esc(project.hospital || "")}</td></tr>
            <tr><th>${tr("location")}</th><td>${esc(project.location || "")}</td></tr>
            <tr><th>${tr("device")}</th><td>${esc(deviceLabel(project.device))}</td></tr>
            ${extraRows}
            </tbody>
          </table>
        </section>` : tab === "gantt" ? `<section class="project-panel is-on gantt-stage" data-panel="gantt" data-gantt-stage>
          <div class="gantt-toolbar no-print">
            <button type="button" class="btn small show-mobile" data-gantt-fs>${tr("ganttFs")}</button>
            <div class="gantt-zoom-btns">
              <button type="button" class="btn small secondary" data-zoom-out title="${esc(tr("ganttZoomOut"))}">−</button>
              <span class="gantt-zoom-label" data-zoom-label>50%</span>
              <button type="button" class="btn small secondary" data-zoom-in title="${esc(tr("ganttZoomIn"))}">+</button>
            </div>
            ${ganttOptsHtml()}
          </div>
          ${ganttLegendHtml()}
          <div class="card gantt-wrap">${ganttHtml(project)}</div>
        </section>` : tab === "files" ? `<section class="project-panel is-on" data-panel="files">
          <h3>${tr("projectFiles")}</h3>
          <div class="file-folder">
            <h4>${tr("projectDocs")}${(project.docFiles || []).length ? ` (${(project.docFiles || []).length})` : ""}</h4>
            <div data-docs></div>
          </div>
          <div class="file-folder">
            <h4>${tr("costFiles")}${(project.costFiles || []).length ? ` (${(project.costFiles || []).length})` : ""}</h4>
            <div data-costs></div>
          </div>
        </section>` : `<section class="project-panel is-on" data-panel="tasks">
          <div class="row" style="margin:0 0 8px; justify-content:space-between">
            <h3>${tr("tasks")}</h3>
            ${isPm() ? `<button class="btn" data-addt>${tr("addTask")}</button>` : ""}
          </div>
          <div class="card table-scroll" style="padding:8px 16px">
            <table class="stack-table task-cards">
              <thead><tr>
                <th>#</th><th>${tr("taskName")}</th>${isPm() ? `<th>${tr("predecessors")}</th>` : ""}<th>${tr("status")}</th>
                <th>${tr("percent")}</th>
                <th>${tr("workDays")}</th>
                <th>${tr("plannedStart")} / ${tr("plannedEnd")}</th>
                <th>${tr("actualStart")} / ${tr("actualEnd")}</th>
                <th>${tr("slack")}</th>
                <th>${tr("plannedCost")}</th><th>${tr("actualCost")}</th><th>${tr("variance")}</th>
                ${isPm() ? "<th></th>" : ""}
              </tr></thead>
              <tbody data-tasks-body></tbody>
            </table>
          </div>
        </section>`
    }</div>
  </div>`);
  const tbody = box.querySelector("[data-tasks-body]");
  if (tbody) {
    visibleTaskRows(project).forEach((rowInfo) => {
      const label = rowInfo.depth ? `${rowInfo.parent ? project.tasks.indexOf(rowInfo.parent) + 1 : ""}.${rowInfo.index + 1}` : String(rowInfo.index + 1);
      tbody.append(taskRow(project, rowInfo.task, rowInfo.parent, rowInfo.index, label, !!rowInfo.depth, isExpanded(rowInfo.task.id), rowInfo.last));
    });
  }
  bindGanttScroll(box);
  bindGanttOpts(box);
  bindGanttFs(box);
  box.querySelectorAll("[data-twist]").forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleExpanded(btn.getAttribute("data-twist"));
    };
  });
  const addt = box.querySelector("[data-addt]");
  if (addt) addt.onclick = () => openTaskForm(project, null, null);
  const info = box.querySelector("[data-info]");
  if (info) info.onclick = () => openProjectForm(project);
  if (box.querySelector("[data-docs]")) {
    if (!project.docFiles) project.docFiles = project.files || [];
    if (!project.costFiles) project.costFiles = [];
    mountFileBox(box.querySelector("[data-docs]"), project.docFiles, () => save(state.data));
    mountFileBox(box.querySelector("[data-costs]"), project.costFiles, () => save(state.data));
  }
  box.querySelectorAll("[data-openp]").forEach((btn) => {
    btn.onclick = () => {
      state.view = "project";
      state.projectId = btn.getAttribute("data-openp");
      render();
    };
  });
  const subp = box.querySelector("[data-subp]");
  if (subp) subp.onclick = () => openProjectForm(null, project);
  const copy = box.querySelector("[data-copy]");
  if (copy) copy.onclick = () => copyProject(project);
  const base = box.querySelector("[data-base]");
  if (base) base.onclick = () => {
    if (!confirm(tr("baselineConfirm"))) return;
    const copied = setProjectBaseline(project);
    if (!copied) {
      alert(tr("baselineNoPlan"));
      return;
    }
    save(state.data, true);
    alert(tr("baselineSaved"));
    render();
  };
  const resetDatesBtn = box.querySelector("[data-reset-dates]");
  if (resetDatesBtn) resetDatesBtn.onclick = () => {
    if (!confirm(tr("resetDatesConfirm"))) return;
    resetDatesKeepBaseline(project);
    save(state.data, true);
    alert(tr("resetDatesOk"));
    render();
  };
  box.querySelector("[data-rep]").onclick = () => {
    state.view = "reports";
    state.reportProjectId = project.id;
    render();
  };
  const delp = box.querySelector("[data-delp]");
  if (delp) delp.onclick = () => {
    if (!confirm(tr("confirmDeleteProject"))) return;
    moveProjectToTrash(project);
    save(state.data);
    state.view = "projects";
    state.projectId = null;
    render();
  };
  return box;
}

function taskRow(project, taskItem, parent, index, label, isSub, expanded, isLast) {
  const kids = hasChildren(taskItem);
  const twist = !isSub
    ? kids
      ? `<button class="twist ${expanded ? "open" : ""}" type="button" data-twist="${taskItem.id}" title="${expanded ? tr("collapse") : tr("expand")}" aria-expanded="${expanded ? "true" : "false"}">${expanded ? "▾" : "▸"}</button>`
      : `<span class="twist-spacer"></span>`
    : treeMark(true, isLast);
  const count = kids && !expanded ? `<span class="sub-count">${taskItem.children.length}</span>` : "";
  const msMark = taskItem.milestone ? `<span class="ms-tag" title="${tr("milestone")}">◆</span>` : "";
  const crit = taskItem.critical ? " critical-task" : "";
  const late = isTaskDelayed(taskItem) ? " delayed-task" : "";
  const statusKey = isTaskDelayed(taskItem) ? "delayed" : (taskItem.status || "not_started");
  const row = el(`<tr class="${parent ? "child-row" : "parent-row"}${crit}${late}">
    <td class="hide-mobile" data-label="#"> ${label}</td>
    <td data-label="${esc(tr("taskName"))}" class="task-name-td ${isSub ? "task-indent" : ""}"><span class="task-name-cell">${twist}<span class="task-title">${esc(taskItem.name)}${msMark}</span>${count}</span></td>
    ${isPm() ? `<td class="hide-mobile" data-label="${esc(tr("predecessors"))}">${esc(predText(taskItem, project))}</td>` : ""}
    <td data-label="${esc(tr("status"))}"><span class="badge ${statusKey}">${tr(statusKey)}</span></td>
    <td data-label="${esc(tr("percent"))}">${Number(taskItem.percent || 0)}%</td>
    <td class="hide-mobile" data-label="${esc(tr("workDays"))}">${taskWorkDays(taskItem) || "—"}</td>
    <td data-label="${esc(tr("planned"))}">${fmtDate(planStart(taskItem))} → ${fmtDate(planEnd(taskItem))}</td>
    <td class="hide-mobile" data-label="${esc(tr("actual"))}">${fmtDate(taskItem.actualStart)} → ${fmtDate(taskItem.actualEnd)}</td>
    <td class="hide-mobile" data-label="${esc(tr("slack"))}">${taskItem.slack === "" || taskItem.slack == null ? "—" : taskItem.slack}</td>
    <td class="hide-mobile" data-label="${esc(tr("plannedCost"))}">${money(taskItem.plannedCost)}</td>
    <td class="hide-mobile" data-label="${esc(tr("actualCost"))}">${money(taskItem.actualCost)}</td>
    ${(() => { const n = varianceOf(taskItem); return `<td class="${varClass(n)} hide-mobile" data-label="${esc(tr("variance"))}">${varText(n)}</td>`; })()}
    ${isPm() ? `<td class="row actions">
      <button class="btn small secondary" data-up>${tr("up")}</button>
      <button class="btn small secondary" data-down>${tr("down")}</button>
      ${!isSub ? `<button class="btn small secondary hide-mobile" data-sub>${tr("addSubtask")}</button>` : ""}
      <button class="btn small" data-ed>${tr("editTask")}</button>
      <button class="btn small danger" data-del>${tr("delete")}</button>
    </td>` : ""}
  </tr>`);
  if (isPm()) {
    const list = parent ? parent.children : project.tasks;
    row.querySelector("[data-up]").onclick = () => moveInList(list, index, -1);
    row.querySelector("[data-down]").onclick = () => moveInList(list, index, 1);
    const sub = row.querySelector("[data-sub]");
    if (sub) sub.onclick = () => openTaskForm(project, null, taskItem);
    row.querySelector("[data-ed]").onclick = () => openTaskForm(project, taskItem, parent);
    row.querySelector("[data-del]").onclick = () => {
      if (!confirm(tr("confirmDeleteTask"))) return;
      moveTaskToTrash(project, taskItem, parent);
      rollupProject(project);
      save(state.data);
      render();
    };
  }
  return row;
}

function collectDates(project) {
  const dates = [];
  flatRows(project.tasks).forEach(({ task }) => {
    ["plannedStart", "plannedEnd", "actualStart", "actualEnd", "baseStart", "baseEnd"].forEach((k) => {
      if (task[k]) dates.push(new Date(task[k] + "T00:00:00"));
    });
  });
  return dates;
}

function startOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function endOfMonth(d) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

function enumerateDays(min, max) {
  const days = [];
  const cur = new Date(min.getTime());
  while (cur <= max) {
    days.push(new Date(cur.getTime()));
    cur.setDate(cur.getDate() + 1);
  }
  return days;
}

function groupDays(days, keyFn) {
  const groups = [];
  days.forEach((d) => {
    const key = keyFn(d);
    if (!groups.length || groups[groups.length - 1].key !== key) {
      groups.push({ key, count: 1, date: d });
    } else {
      groups[groups.length - 1].count += 1;
    }
  });
  return groups;
}

function fmtDateShort(d) {
  return fmtDate(d);
}

function fmtDateCompact(d) {
  const dt = parseDay(d);
  if (!dt) return "—";
  return `${pad2(dt.getDate())}/${pad2(dt.getMonth() + 1)}/${String(dt.getFullYear()).slice(-2)}`;
}

function dateRange(start, end) {
  if (!start && !end) return "—";
  return `${fmtDate(start)} → ${fmtDate(end)}`;
}

function dateRangeHtml(start, end, compact) {
  if (!start && !end) return `<span class="gantt-date-text" dir="ltr">—</span>`;
  if (compact) {
    return `<span class="gantt-date-text" dir="ltr">${esc(fmtDateCompact(start))}<br>${esc(fmtDateCompact(end))}</span>`;
  }
  return `<span class="gantt-date-text" dir="ltr">${esc(dateRange(start, end))}</span>`;
}

function parseDmy(s) {
  const text = String(s || "").trim();
  if (!text) return "";
  const m = text.match(/^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/);
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return null;
  return iso(dt);
}

function dateInput(name, value, disabled) {
  return `<input type="text" name="${name}" inputmode="numeric" placeholder="${tr("dateHint")}" value="${value ? fmtDate(value) : ""}" ${disabled} autocomplete="off">`;
}

function treeMark(isSub, isLast) {
  if (!isSub) return `<span class="tree"></span>`;
  return `<span class="tree sub ${isLast ? "last" : ""}" aria-hidden="true"><i class="tv"></i><i class="th"></i></span>`;
}

const MAX_FILE = 15 * 1024 * 1024;

async function openStoredFile(f) {
  if (f.driveFileId || (f.url && String(f.url).indexOf("http") === 0)) {
    await Drive.openAttachment(f);
    return;
  }
  if (f.data) {
    window.open(f.data, "_blank");
  }
}

function fileListHtml(files, canEdit, inputName) {
  const items = (files || [])
    .map(
      (f, i) => `<li>
        <button class="btn ghost small" type="button" data-openfile="${inputName}:${i}">${esc(f.name)}</button>
        <span class="muted">(${Math.max(1, Math.round(f.size / 1024))} KB)</span>
        ${canEdit ? `<button class="btn small danger" type="button" data-rmfile="${inputName}:${i}">${tr("delete")}</button>` : ""}
      </li>`
    )
    .join("");
  return `<div class="file-box">
    <ul class="file-list">${items || `<li class="muted">${tr("noFiles")}</li>`}</ul>
    ${canEdit ? `<label class="btn secondary small file-btn">${tr("upload")}<input type="file" multiple hidden data-file-in="${inputName}"></label>` : ""}
  </div>`;
}

function visibleTaskRows(project) {
  const rows = [];
  (project.tasks || []).forEach((task, index) => {
    rows.push({ task, parent: null, index, depth: 0, last: false });
    if (hasChildren(task) && isExpanded(task.id)) {
      const kids = task.children || [];
      kids.forEach((child, cIndex) => {
        rows.push({
          task: child,
          parent: task,
          index: cIndex,
          depth: 1,
          last: cIndex === kids.length - 1
        });
      });
    }
  });
  return rows;
}

function mountFileBox(host, files, onChange) {
  if (!host) return;
  const paint = () => {
    host.innerHTML = fileListHtml(files, isPm(), "x");
    const input = host.querySelector("[data-file-in]");
    if (input) {
      input.onchange = async () => {
        for (const file of input.files || []) {
          try {
            if (file.size > MAX_FILE) throw new Error("big");
            const uploaded = await Drive.uploadAttachment(file);
            files.push({
              id: uid(),
              name: uploaded.name,
              type: uploaded.type,
              size: uploaded.size,
              driveFileId: uploaded.driveFileId,
              url: uploaded.url
            });
          } catch (err) {
            host.insertAdjacentHTML("beforeend", `<p class="error">${tr("fileTooBig")}</p>`);
          }
        }
        if (onChange) onChange();
        paint();
      };
    }
    host.querySelectorAll("[data-openfile]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-openfile").split(":")[1]);
        if (files[idx]) openStoredFile(files[idx]);
      };
    });
    host.querySelectorAll("[data-rmfile]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-rmfile").split(":")[1]);
        const removed = files.splice(idx, 1)[0];
        if (removed) Drive.deleteAttachment(removed);
        if (onChange) onChange();
        paint();
      };
    });
  };
  paint();
}

function keyGanttDates(project) {
  const set = new Set();
  flattenTasks(project).forEach((t) => {
    ["plannedStart", "plannedEnd", "actualStart", "actualEnd", "baseStart", "baseEnd"].forEach((k) => {
      if (t[k]) set.add(t[k]);
    });
  });
  return [...set]
    .map(parseDay)
    .filter(Boolean)
    .sort((a, b) => a - b);
}

function fitGanttCols(project, innerWidth, minDayW) {
  const keys = keyGanttDates(project);
  if (!keys.length) return [];
  minDayW = minDayW || 10;
  const maxCols = Math.max(keys.length, Math.floor(Math.max(innerWidth, 180) / minDayW));
  const all = enumerateDays(keys[0], keys[keys.length - 1]);
  const keyMs = new Set(keys.map((d) => d.getTime()));
  const keep = new Set(keyMs);
  if (all.length > maxCols) {
    const idle = all.filter((d) => !keyMs.has(d.getTime()));
    const extra = Math.max(0, maxCols - keys.length);
    if (extra && idle.length) {
      const step = idle.length / extra;
      for (let i = 0; i < extra; i++) {
        const idx = Math.min(idle.length - 1, Math.floor(i * step + step / 2));
        keep.add(idle[idx].getTime());
      }
    }
  } else {
    all.forEach((d) => keep.add(d.getTime()));
  }
  const cols = [];
  all.forEach((d) => {
    if (!keep.has(d.getTime())) return;
    const prev = cols[cols.length - 1];
    const skipped = prev && Math.round((d - prev.date) / 86400000) > 1;
    cols.push({ gap: !!skipped, date: d });
  });
  return cols;
}

function ganttColIndex(cols, isoDate) {
  const t = parseDay(isoDate);
  if (!t) return null;
  const ms = t.getTime();
  let best = null;
  for (let i = 0; i < cols.length; i++) {
    const ct = cols[i].date.getTime();
    if (ct === ms) return i;
    if (ct <= ms) best = i;
  }
  return best;
}

function ganttOptsHtml() {
  return `<div class="gantt-opts">
    <label class="chk"><input type="checkbox" data-gantt-opt="ganttRowLines" ${state.ganttRowLines ? "checked" : ""}> ${tr("ganttRowLines")}</label>
    <label class="chk"><input type="checkbox" data-gantt-opt="ganttShowWeekends" ${state.ganttShowWeekends ? "checked" : ""}> ${tr("ganttShowWeekends")}</label>
    <label class="chk"><input type="checkbox" data-gantt-opt="ganttShowLinks" ${state.ganttShowLinks ? "checked" : ""}> ${tr("ganttShowLinks")}</label>
    <label class="chk"><input type="checkbox" data-gantt-opt="ganttShowPlan" ${state.ganttShowPlan ? "checked" : ""}> ${tr("ganttShowPlan")}</label>
    <label class="chk"><input type="checkbox" data-gantt-opt="ganttShowActual" ${state.ganttShowActual ? "checked" : ""}> ${tr("ganttShowActual")}</label>
  </div>`;
}

function bindGanttOpts(box) {
  box.querySelectorAll("[data-gantt-opt]").forEach((inp) => {
    inp.onchange = () => {
      const key = inp.getAttribute("data-gantt-opt");
      state[key] = inp.checked;
      localStorage.setItem(KEY + "-" + key, inp.checked ? "on" : "off");
      render();
    };
  });
}

function ganttNameColWidth(project, compact) {
  let maxLen = 8;
  visibleTaskRows(project).forEach(({ task, depth }) => {
    maxLen = Math.max(maxLen, String(task.name || "").length + (depth ? 2 : 0));
  });
  const px = Math.ceil(maxLen * 8.8 + 48);
  return Math.min(compact ? 280 : 340, Math.max(compact ? 200 : 220, px));
}

function ganttHtml(project, opts) {
  computeCritical(project);
  const compact = !!(opts && opts.compact);
  const mobile = window.matchMedia("(max-width: 800px)").matches;
  const targetW = Number(opts && opts.width) || (compact ? 670 : 980);
  const nameW = compact ? Math.min(160, ganttNameColWidth(project, true)) : ganttNameColWidth(project, false);
  const showPlanCol = !!state.ganttShowPlan;
  const showActCol = !!state.ganttShowActual;
  const showWeekends = state.ganttShowWeekends !== false;
  const dateW = compact ? 72 : mobile ? 110 : 132;
  const planW = showPlanCol ? dateW : 0;
  const actW = showActCol ? dateW : 0;
  const lockW = nameW + planW + actW;
  const inner = Math.max(180, targetW - lockW);
  const sparse = compact ? fitGanttCols(project, inner, 10) : null;
  const cols = sparse && sparse.length ? sparse : null;
  const dates = cols && cols.length ? cols.map((c) => c.date) : collectDates(project);
  if (!dates.length) return `<p class="muted">—</p>`;
  const min = cols ? cols[0].date : new Date(Math.min(...dates));
  const max = cols ? cols[cols.length - 1].date : new Date(Math.max(...dates));
  const days = cols ? cols.map((c) => c.date) : enumerateDays(min, max);
  const colCount = Math.max(days.length, 1);
  const dayW = compact ? Math.max(10, Math.floor(inner / colCount)) : 16;
  const rowH = 24;
  const headH = 48;
  const scaleW = colCount * dayW;
  const years = groupDays(days, (d) => String(d.getFullYear()));
  const months = groupDays(days, (d) => `${d.getFullYear()}-${d.getMonth()}`);
  const monthStarts = new Set();
  let seen = 0;
  months.forEach((g) => {
    monthStarts.add(seen);
    seen += g.count;
  });

  const yearBand = years
    .map((g) => `<span class="gantt-band year" style="flex:0 0 ${g.count * dayW}px;width:${g.count * dayW}px"><span class="gantt-sticky-label" dir="ltr">${g.date.getFullYear()}</span></span>`)
    .join("");
  const monthBand = months
    .map((g) => `<span class="gantt-band month" style="flex:0 0 ${g.count * dayW}px;width:${g.count * dayW}px"><span class="gantt-sticky-label" dir="ltr">${pad2(g.date.getMonth() + 1)}</span></span>`)
    .join("");
  const dayBand = days
    .map((d, i) => {
      const dayLabel = pad2(d.getDate());
      const dayIso = iso(d);
      const dayTitle = isHoliday(d) ? holidayHoverTitle(d) : fmtDate(dayIso);
      if (cols && cols[i] && cols[i].gap) {
        return `<span class="gantt-day gantt-gap" dir="ltr" title="${esc(dayTitle)}">${dayLabel}</span>`;
      }
      const weekend = showWeekends && isWeekend(d) ? " weekend" : "";
      const holiday = showWeekends && isHoliday(d) ? " holiday" : "";
      const monthStart = monthStarts.has(i) ? " month-start" : "";
      return `<span class="gantt-day${weekend}${holiday}${monthStart}" dir="ltr" title="${esc(dayTitle)}">${dayLabel}</span>`;
    })
    .join("");
  const weekendMarks = showWeekends
    ? days.map((d, i) => {
        if (!isNonWorking(d)) return "";
        const hol = isHoliday(d);
        const title = hol ? ` title="${esc(holidayHoverTitle(d))}"` : "";
        return `<i class="gantt-weekend${hol ? " holiday" : ""}" style="left:${i * dayW}px;width:${dayW}px"${title}></i>`;
      }).join("")
    : "";
  const monthLines = [...monthStarts]
    .filter((i) => i > 0)
    .map((i) => `<i class="gantt-month-line" style="left:${i * dayW}px"></i>`)
    .join("");

  const vis = visibleTaskRows(project);
  const idxOf = (isoDate) => (cols ? ganttColIndex(cols, isoDate) : (() => {
    const a = parseDay(isoDate);
    if (!a) return null;
    return Math.round((a - min) / 86400000);
  })());
  const todayI = idxOf(todayIso());
  const todayMark = todayI == null ? "" : `<i class="gantt-today" style="left:${todayI * dayW}px;width:${dayW}px"></i>`;
  const xOf = (isoDate, edge) => {
    const i = idxOf(isoDate);
    if (i == null) return null;
    return lockW + (edge === "end" ? i + 1 : i) * dayW;
  };
  const barHtml = (start, end, cls, pct) => {
    const i1 = idxOf(start);
    if (i1 == null) return "";
    const i2raw = idxOf(end);
    const i2 = i2raw == null ? i1 : i2raw;
    const left = Math.max(0, i1) * dayW;
    const width = Math.max(1, i2 - i1 + 1) * dayW;
    const fill = pct > 0 ? `<i class="bar-fill" style="width:${Math.min(100, pct)}%"></i>` : "";
    const warn = /\boverdue\b/.test(cls) ? `<i class="bar-warn" title="${esc(tr("delayed"))}"></i>` : "";
    return `<div class="bar ${cls}" style="left:${left}px;width:${width}px" title="${fmtDate(start)} → ${fmtDate(end)}">${fill}${warn}</div>`;
  };
  const diamondHtml = (date, cls) => {
    const i = idxOf(date);
    if (i == null) return "";
    const left = i * dayW + Math.max(2, dayW / 2 - 6);
    return `<div class="ms-mark ${cls}" style="left:${left}px" title="${fmtDate(date)}"></div>`;
  };
  const rows = vis
    .map(({ task, depth, last }) => {
      const kids = hasChildren(task);
      const expanded = isExpanded(task.id);
      const twist = depth
        ? treeMark(true, last)
        : kids
          ? `<button class="twist ${expanded ? "open" : ""}" type="button" data-twist="${task.id}" title="${expanded ? tr("collapse") : tr("expand")}">${expanded ? "▾" : "▸"}</button>`
          : `<span class="twist-spacer"></span>`;
      const count = kids && !expanded ? `<span class="sub-count">${task.children.length}</span>` : "";
      const msIcon = task.milestone ? `<span class="ms-tag">◆</span>` : "";
      const hidePlan = skipPlanBar(task);
      const crit = task.critical ? " critical-ring" : "";
      const overdue = isGanttOverdue(task) ? " overdue" : "";
      const sum = kids ? " summary" : "";
      let statusBar = "";
      if (task.milestone) {
        if (isTaskComplete(task)) {
          statusBar = diamondHtml(task.actualStart || task.actualEnd || planEnd(task), `done${crit}`);
        } else if (isTaskActive(task)) {
          statusBar = diamondHtml(task.actualStart || planStart(task), `progress${crit}${overdue}`);
        } else if (!hidePlan) {
          statusBar = diamondHtml(planStart(task) || planEnd(task), `planned-empty${crit}`);
        }
      } else if (isTaskComplete(task)) {
        statusBar = barHtml(actualBarStart(task) || planStart(task), actualBarEnd(task) || planEnd(task), `status done${crit}${sum}`, 100);
      } else if (isTaskActive(task)) {
        statusBar = barHtml(actualBarStart(task), actualBarEnd(task), `status progress${crit}${overdue}${sum}`, ganttProgressPct(task));
      } else if (!hidePlan) {
        statusBar = barHtml(planStart(task), planEnd(task), `status planned-empty${crit}${sum}`, 0);
      }
      return `<div class="gantt-row ${depth ? "sub" : ""} ${task.critical ? "is-critical" : ""}">
        <div class="gantt-sticky-name">
          <div class="gantt-name">${twist}<span class="gantt-name-text" title="${esc(task.name)}">${esc(task.name)}${msIcon}</span>${count}</div>
          ${showPlanCol ? `<div class="gantt-col gantt-dates-p">${dateRangeHtml(planStart(task), planEnd(task), compact)}</div>` : ""}
          ${showActCol ? `<div class="gantt-col gantt-dates-a">${dateRangeHtml(task.actualStart, task.actualEnd, compact)}</div>` : ""}
        </div>
        <div class="gantt-track" style="width:${scaleW}px">
          ${weekendMarks}${monthLines}${todayMark}
          ${barHtml(task.baseStart, task.baseEnd, "baseline")}
          ${statusBar}
        </div>
      </div>`;
    })
    .join("");

  const idToRow = {};
  vis.forEach((row, i) => {
    idToRow[String(row.task.id)] = i;
  });
  const links = [];
  vis.forEach((row, si) => {
    (row.task.preds || []).forEach((p) => {
      const pi = idToRow[String(p.id)];
      if (pi == null) return;
      const pred = vis[pi].task;
      const type = p.type || "FS";
      const x1 = xOf(type === "SS" || type === "SF" ? liveBarStart(pred) : liveBarEnd(pred) || liveBarStart(pred), type === "SS" || type === "SF" ? "start" : "end");
      const x2 = xOf(type === "FF" || type === "SF" ? liveBarEnd(row.task) || liveBarStart(row.task) : liveBarStart(row.task), type === "FF" || type === "SF" ? "end" : "start");
      if (x1 == null || x2 == null) return;
      const y1 = headH + pi * rowH + rowH / 2;
      const y2 = headH + si * rowH + rowH / 2;
      const mid = x1 + Math.max(10, Math.min(18, Math.abs(x2 - x1) / 3));
      links.push(`<path d="M ${x1} ${y1} H ${mid} V ${y2} H ${x2}" />
        <polygon points="${x2},${y2} ${x2 - 4},${y2 - 2.5} ${x2 - 4},${y2 + 2.5}" />`);
    });
  });
  const svgH = headH + vis.length * rowH;
  const svg = state.ganttShowLinks !== false && links.length
    ? `<svg class="gantt-links" width="${lockW + scaleW}" height="${svgH}" viewBox="0 0 ${lockW + scaleW} ${svgH}" preserveAspectRatio="none">${links.join("")}</svg>`
    : "";

  return `<div class="gantt${compact ? " gantt-compact" : ""}${state.ganttRowLines ? " gantt-row-lines" : ""}" style="--day-w:${dayW}px;--name-w:${nameW}px;--plan-w:${planW}px;--act-w:${actW}px;--date-w:${dateW}px;--lock-w:${lockW}px">
    <div class="gantt-scroll">
      <div class="gantt-canvas">
      <div class="gantt-head">
        <div class="gantt-sticky-name">
          <div class="gantt-name">${tr("taskName")}</div>
          ${showPlanCol ? `<div class="gantt-col gantt-dates-p">${tr("planned")}</div>` : ""}
          ${showActCol ? `<div class="gantt-col gantt-dates-a">${tr("actual")}</div>` : ""}
        </div>
        <div class="gantt-scale" style="width:${scaleW}px">
          <div class="gantt-years">${yearBand}</div>
          <div class="gantt-months">${monthBand}</div>
          <div class="gantt-days">${dayBand}</div>
        </div>
      </div>
      ${rows}
      ${svg}
      </div>
    </div>
  </div>`;
}

function ganttLandView(project) {
  rollupProject(project);
  computeCritical(project);
  const box = el(`<div class="gantt-land-layer no-print" data-gantt-land>
    <div class="gantt-fs-bar">
      <button type="button" class="btn" data-gantt-fs>${tr("ganttFsExit")}</button>
      <div class="gantt-zoom-btns">
        <button type="button" class="btn small secondary" data-zoom-out title="${esc(tr("ganttZoomOut"))}">−</button>
        <span class="gantt-zoom-label" data-zoom-label>70%</span>
        <button type="button" class="btn small secondary" data-zoom-in title="${esc(tr("ganttZoomIn"))}">+</button>
      </div>
    </div>
    <div class="card gantt-wrap">${ganttHtml(project)}</div>
  </div>`);
  bindGanttScroll(box);
  bindGanttFs(box);
  box.querySelectorAll("[data-twist]").forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleExpanded(btn.getAttribute("data-twist"));
    };
  });
  return box;
}

function bindGanttScroll(box) {
  if (!box) return;
  const wrap = box.querySelector(".gantt-wrap:not(.report-gantt)");
  const gantt = wrap && wrap.querySelector(".gantt");
  const canvas = wrap && wrap.querySelector(".gantt-canvas");
  if (!wrap || !gantt || !canvas) return;
  const phone = window.matchMedia("(max-width: 800px)").matches;
  const key = KEY + (state.ganttFs ? "-ganttZoomFs" : "-ganttZoom");
  const minZ = 0.4;
  const maxZ = 2.5;
  const defZ = state.ganttFs ? 0.72 : (phone ? 0.5 : 1);
  let z = Number(localStorage.getItem(key));
  if (!Number.isFinite(z) || z < minZ || z > maxZ) z = defZ;
  const useCssZoom = typeof CSS !== "undefined" && CSS.supports && CSS.supports("zoom", "0.5");
  const label = box.querySelector("[data-zoom-label]");
  const clearZoom = (el) => {
    el.style.zoom = "";
    el.style.transform = "";
    el.style.marginInlineEnd = "";
    el.style.marginBottom = "";
  };
  const apply = () => {
    clearZoom(gantt);
    if (useCssZoom) {
      canvas.style.zoom = Math.abs(z - 1) < 0.02 ? "" : String(z);
      canvas.style.transform = "";
      canvas.style.marginInlineEnd = "";
      canvas.style.marginBottom = "";
    } else if (Math.abs(z - 1) < 0.02) {
      clearZoom(canvas);
    } else {
      canvas.style.zoom = "";
      canvas.style.transformOrigin = "top left";
      canvas.style.transform = `scale(${z})`;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.style.marginInlineEnd = `${Math.max(0, w * (z - 1))}px`;
      canvas.style.marginBottom = `${Math.max(0, h * (z - 1))}px`;
    }
    if (label) label.textContent = `${Math.round(z * 100)}%`;
    try { localStorage.setItem(key, String(z)); } catch (e) {}
  };
  const setZ = (next) => {
    z = Math.min(maxZ, Math.max(minZ, next));
    apply();
  };
  apply();
  const out = box.querySelector("[data-zoom-out]");
  const inn = box.querySelector("[data-zoom-in]");
  if (out) out.onclick = () => setZ(z - 0.15);
  if (inn) inn.onclick = () => setZ(z + 0.15);
  let dist0 = 0;
  let z0 = z;
  wrap.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      dist0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      z0 = z;
    }
  }, { passive: true });
  wrap.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 2 || !dist0) return;
    e.preventDefault();
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    setZ(z0 * (d / dist0));
  }, { passive: false });
}

function setGanttFs(on) {
  const phone = window.matchMedia("(max-width: 800px)").matches;
  if (on && !phone) return;
  state.ganttFs = !!on;
  render();
}

function bindGanttFs(box) {
  const btn = box && box.querySelector("[data-gantt-fs]");
  if (btn) btn.onclick = () => setGanttFs(!state.ganttFs);
}

function moveInList(list, index, dir) {
  const next = index + dir;
  if (next < 0 || next >= list.length) return;
  [list[index], list[next]] = [list[next], list[index]];
  save(state.data);
  render();
}

function deviceOptions(selected) {
  return (state.data.devices || [])
    .map((d) => `<option value="${esc(d.id)}" ${selected === d.id ? "selected" : ""}>${esc(deviceLabel(d.id))}</option>`)
    .join("");
}

function extraRowHtml(row, canEdit) {
  const ro = canEdit ? "" : "disabled";
  const del = canEdit ? `<button class="btn small danger" type="button" data-del-extra="${esc(row.id)}">${tr("delete")}</button>` : "";
  return `<tr data-extra-row="${esc(row.id)}">
    <th>
      <div class="info-title">${esc(extraLabel(row))}</div>
      <input type="hidden" name="extra_ar_${esc(row.id)}" value="${esc(row.ar)}">
      <input type="hidden" name="extra_en_${esc(row.id)}" value="${esc(row.en)}">
    </th>
    <td>
      <div class="info-val-cell">
        <input name="extra_val_${esc(row.id)}" value="${esc(row.value || "")}" ${ro}>
        ${del}
      </div>
    </td>
  </tr>`;
}

function applyProjectInfo(project, fd, extraIds) {
  const u = currentUser();
  const locked = isPm() && u.deviceScope && u.deviceScope !== "all";
  project.name = String(fd.get("name") || "").trim();
  project.hospital = String(fd.get("hospital") || "").trim();
  project.location = String(fd.get("location") || "").trim();
  project.device = locked ? (project.device || u.deviceScope) : String(fd.get("device") || project.device || "");
  if (!project.device) project.device = ((state.data.devices || [])[0] || {}).id || "";
  project.extra = extraIds.map((id) => ({
    id,
    ar: String(fd.get("extra_ar_" + id) || "").trim(),
    en: String(fd.get("extra_en_" + id) || "").trim(),
    value: String(fd.get("extra_val_" + id) || "").trim()
  })).filter((x) => x.ar || x.en);
}

function extraIdsFromForm(form) {
  return [...form.querySelectorAll("[data-extra-row]")].map((row) => row.getAttribute("data-extra-row"));
}

function bindExtraEditor(modal) {
  const tbody = modal.querySelector("[data-info-body]");
  const add = modal.querySelector("[data-add-extra]");
  if (!add || !tbody) return;
  add.onclick = (e) => {
    e.preventDefault();
    const ar = String(modal.querySelector('[name="new_ar"]').value || "").trim();
    const en = String(modal.querySelector('[name="new_en"]').value || "").trim();
    const err = modal.querySelector(".error");
    if (!ar || !en) {
      err.textContent = tr("required");
      return;
    }
    err.textContent = "";
    const id = uid();
    tbody.insertAdjacentHTML("beforeend", extraRowHtml({ id, ar, en, value: "" }, true));
    modal.querySelector('[name="new_ar"]').value = "";
    modal.querySelector('[name="new_en"]').value = "";
    bindExtraDeletes(modal);
  };
  bindExtraDeletes(modal);
}

function bindExtraDeletes(modal) {
  modal.querySelectorAll("[data-del-extra]").forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      const row = modal.querySelector(`[data-extra-row="${btn.getAttribute("data-del-extra")}"]`);
      if (row) row.remove();
    };
  });
}

function openProjectForm(project, parent) {
  const u = currentUser();
  const canEdit = isPm();
  const locked = canEdit && u.deviceScope && u.deviceScope !== "all";
  const parentProject = parent || (project && findProject(project.parentId)) || null;
  const p = project || {
    name: "",
    hospital: parentProject ? parentProject.hospital || "" : "",
    location: parentProject ? parentProject.location || "" : "",
    device: locked ? u.deviceScope : (parentProject && parentProject.device) || ((state.data.devices || [])[0] || {}).id || "",
    extra: [],
    parentId: parentProject ? parentProject.id : ""
  };
  const ro = canEdit ? "" : "disabled";
  const deviceCell = locked
    ? `<span class="info-value-text">${esc(deviceLabel(p.device))}</span><input type="hidden" name="device" value="${esc(p.device)}">`
    : `<select name="device" ${ro}>${deviceOptions(p.device)}</select>`;
  const extraRows = (p.extra || []).map((row) => extraRowHtml(row, canEdit)).join("");
  const adder = canEdit
    ? `<div class="info-add">
        <input name="new_ar" placeholder="${esc(tr("extraFieldAr"))}" autocomplete="off">
        <input name="new_en" placeholder="${esc(tr("extraFieldEn"))}" autocomplete="off">
        <button class="btn secondary small" type="button" data-add-extra>${tr("addField")}</button>
      </div>`
    : "";
  showForm(`
    <h3>${project ? tr("projectInfo") : parentProject ? tr("addSubproject") : tr("addProject")}</h3>
    ${!project && parentProject ? `<p class="hint">${tr("parentProject")}: <b>${esc(parentProject.name)}</b></p>` : ""}
    <table class="info-table">
      <tbody data-info-body>
        <tr><th>${tr("projectName")}</th><td><input name="name" value="${esc(p.name)}" required ${ro}></td></tr>
        <tr><th>${tr("hospital")}</th><td><input name="hospital" value="${esc(p.hospital || "")}" required ${ro}></td></tr>
        <tr><th>${tr("location")}</th><td><input name="location" value="${esc(p.location || "")}" ${ro}></td></tr>
        <tr><th>${tr("device")}</th><td>${deviceCell}</td></tr>
        ${extraRows}
      </tbody>
    </table>
    ${adder}
  `, (fd, modal) => {
    if (!canEdit) return;
    if (project) applyProjectInfo(project, fd, extraIdsFromForm(modal.querySelector("form") || modal));
    else {
      const created = {
        id: uid(),
        parentId: parentProject ? parentProject.id : "",
        files: [],
        docFiles: [],
        costFiles: [],
        tasks: [],
        extra: []
      };
      applyProjectInfo(created, fd, extraIdsFromForm(modal.querySelector("form") || modal));
      state.data.projects.push(created);
      if (parentProject) state.expandedProjects[parentProject.id] = true;
      state.view = "project";
      state.projectId = created.id;
      state.projectTab = "info";
    }
    return save(state.data, true);
  });
  bindExtraEditor(state.modal);
}

function openProjectFiles(project) {
  if (!project.docFiles) project.docFiles = project.files || [];
  if (!project.costFiles) project.costFiles = [];
  showForm(`
    <h3>${tr("projectFiles")}</h3>
    <div class="file-folder">
      <h4>${tr("projectDocs")}</h4>
      <div data-docs></div>
    </div>
    <div class="file-folder">
      <h4>${tr("costFiles")}</h4>
      <div data-costs></div>
    </div>
  `, () => {}, { hideSave: !isPm() });
  mountFileBox(document.querySelector("[data-docs]"), project.docFiles, () => save(state.data));
  mountFileBox(document.querySelector("[data-costs]"), project.costFiles, () => save(state.data));
}

function openTaskForm(project, taskItem, parent) {
  const rolled = taskItem && hasChildren(taskItem);
  const tk = taskItem || {
    name: "",
    plannedStart: "",
    plannedEnd: "",
    actualStart: "",
    actualEnd: "",
    plannedCost: "",
    actualCost: "",
    status: "not_started",
    notes: "",
    children: [],
    preds: [],
    milestone: false,
    autoSchedule: false,
    workDays: 0,
    percent: 0
  };
  const disabled = rolled ? "disabled" : "";
  const blocked = taskItem ? descendantIds(taskItem) : new Set();
  const others = flattenTasks(project).filter((t) => !blocked.has(t.id));
  const predMap = Object.fromEntries((tk.preds || []).map((p) => [p.id, p]));
  const predRows = others.length
    ? others
        .map((t) => {
          const cur = predMap[t.id];
          return `<label class="pred-row">
            <input type="checkbox" name="pred_${esc(t.id)}" ${cur ? "checked" : ""}>
            <span>${esc(t.name)}</span>
            <select name="ptype_${esc(t.id)}">
              <option value="FS" ${!cur || cur.type === "FS" ? "selected" : ""}>${tr("depFS")}</option>
              <option value="SS" ${cur && cur.type === "SS" ? "selected" : ""}>${tr("depSS")}</option>
              <option value="FF" ${cur && cur.type === "FF" ? "selected" : ""}>${tr("depFF")}</option>
              <option value="SF" ${cur && cur.type === "SF" ? "selected" : ""}>${tr("depSF")}</option>
            </select>
            <input type="number" name="plag_${esc(t.id)}" value="${cur ? Number(cur.lag || 0) : 0}" title="${esc(tr("lag"))}">
          </label>`;
        })
        .join("")
    : `<p class="muted">${tr("noPreds")}</p>`;
  showForm(`
    <div class="task-form">
    <h3>${taskItem ? tr("editTask") : parent ? tr("addSubtask") : tr("addTask")}</h3>
    ${parent ? `<p class="muted tight">${tr("subtaskOf")}: ${esc(parent.name)}</p>` : ""}
    ${rolled ? `<p class="hint tight">${tr("rolledUp")}</p>` : ""}
    <label>${tr("taskName")}<input name="name" value="${esc(tk.name)}" required></label>
    <div class="grid-3">
      <label>${tr("status")}<select name="status">
        <option value="not_started" ${(tk.status || "not_started") === "not_started" ? "selected" : ""}>${tr("not_started")}</option>
        <option value="in_progress" ${tk.status === "in_progress" ? "selected" : ""}>${tr("in_progress")}</option>
        <option value="done" ${tk.status === "done" ? "selected" : ""}>${tr("done")}</option>
        <option value="delayed" ${tk.status === "delayed" ? "selected" : ""}>${tr("delayed")}</option>
      </select></label>
      <label>${tr("percent")}<input type="number" name="percent" min="0" max="100" value="${Number(tk.percent || 0)}"></label>
      <label>${tr("workDays")}<input type="number" name="workDays" min="0" step="1" value="${taskWorkDays(tk) || ""}" ${rolled || tk.milestone ? "disabled" : ""}></label>
    </div>
    <div class="row tight-flags">
      <label class="chk"><input type="checkbox" name="milestone" ${tk.milestone ? "checked" : ""}> ${tr("milestone")}</label>
      <label class="chk"><input type="checkbox" name="autoSchedule" ${tk.autoSchedule ? "checked" : ""}> ${tr("autoSchedule")}</label>
    </div>
    <div class="grid-3">
      <fieldset>
        <legend>${tr("planned")}</legend>
        <label>${tr("plannedStart")}${dateInput("plannedStart", tk.plannedStart || tk.baseStart, "")}</label>
        <label>${tr("plannedEnd")}${dateInput("plannedEnd", tk.plannedEnd || tk.baseEnd, "")}</label>
      </fieldset>
      <fieldset>
        <legend>${tr("actual")}</legend>
        <label>${tr("actualStart")}${dateInput("actualStart", tk.actualStart, "")}</label>
        <label>${tr("actualEnd")}${dateInput("actualEnd", tk.actualEnd, "")}</label>
      </fieldset>
      <fieldset>
        <legend>${tr("baseline")}</legend>
        <label>${tr("baseStart")}${dateInput("baseStart", tk.baseStart, "")}</label>
        <label>${tr("baseEnd")}${dateInput("baseEnd", tk.baseEnd, "")}</label>
      </fieldset>
    </div>
    <div class="grid-3">
      <label>${tr("plannedCost")}<input type="number" name="plannedCost" value="${tk.plannedCost || 0}" ${disabled}></label>
      <label>${tr("actualCost")}<input type="number" name="actualCost" value="${tk.actualCost || 0}" ${disabled}></label>
      <p class="var-preview muted">${tr("variance")}: <b class="${varClass(varianceOf(tk))}">${varText(varianceOf(tk))}</b></p>
    </div>
    <h4>${tr("predecessors")}</h4>
    <div class="pred-box">${predRows}</div>
    <label>${tr("notes")}<textarea name="notes">${esc(tk.notes || "")}</textarea></label>
    </div>
  `, (fd, modal) => {
    const payload = {
      name: fd.get("name"),
      notes: fd.get("notes"),
      milestone: fd.get("milestone") === "on",
      autoSchedule: fd.get("autoSchedule") === "on",
      preds: others
        .filter((t) => fd.get("pred_" + t.id))
        .map((t) => ({
          id: t.id,
          type: String(fd.get("ptype_" + t.id) || "FS"),
          lag: Number(fd.get("plag_" + t.id) || 0)
        }))
    };
    const fields = ["plannedStart", "plannedEnd", "actualStart", "actualEnd", "baseStart", "baseEnd"];
    for (const key of fields) {
      const parsed = parseDmy(fd.get(key));
      if (parsed === null) {
        modal.querySelector(".error").textContent = tr("dateInvalid");
        return false;
      }
      payload[key] = parsed;
    }
    if (!payload.plannedStart) payload.plannedStart = payload.baseStart || "";
    if (!payload.plannedEnd) payload.plannedEnd = payload.baseEnd || payload.plannedStart || "";
    payload.status = fd.get("status") || tk.status || "not_started";
    payload.percent = Math.max(0, Math.min(100, Number(fd.get("percent") || 0)));
    if (payload.milestone) {
      payload.workDays = 0;
      if (payload.plannedStart) payload.plannedEnd = payload.plannedStart;
    } else if (!rolled) {
      const rawDays = String(fd.get("workDays") || "").trim();
      const entered = rawDays === "" ? NaN : Number(rawDays);
      if (Number.isFinite(entered) && entered >= 0) {
        payload.workDays = Math.max(entered === 0 ? 0 : entered, entered ? 1 : 0);
        if (payload.workDays) applyWorkDuration(payload);
      } else {
        payload.workDays = workDaysBetween(payload.plannedStart, payload.plannedEnd) || 0;
      }
    }
    if (!rolled) {
      payload.plannedCost = Number(fd.get("plannedCost") || 0);
      payload.actualCost = Number(fd.get("actualCost") || 0);
    }
    if (hasPastActualEnd(payload)) {
      payload.status = "done";
      payload.percent = 100;
    } else if (payload.actualStart && (payload.status === "not_started" || !payload.status)) {
      payload.status = "in_progress";
    }
    if (taskItem) Object.assign(taskItem, payload);
    else {
      const created = {
        id: uid(),
        children: [],
        status: "not_started",
        plannedCost: 0,
        actualCost: 0,
        costFiles: [],
        preds: [],
        milestone: false,
        autoSchedule: false,
        percent: 0,
        ...payload
      };
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(created);
        expandTask(parent.id);
      } else project.tasks.push(created);
    }
    applyDependencies(project);
    rollupProject(project);
    save(state.data);
  }, { formClass: "task-modal" });
  const sel = document.querySelector('select[name="status"]');
  if (sel) sel.value = tk.status || "not_started";
}

function showForm(inner, onSave, opts) {
  const hideSave = !!(opts && opts.hideSave);
  const extraClass = opts && opts.formClass ? " " + opts.formClass : "";
  const closeModal = () => {
    state.modal = null;
    render();
  };
  const modal = el(`<div class="modal-bg"><form class="modal card${extraClass}">
    <div class="modal-head">
      <button class="modal-x" type="button" data-cancel aria-label="${esc(tr("close"))}">×</button>
    </div>
    <div class="modal-body">
    ${inner}
    <p class="error"></p>
    <div class="row" style="margin-top:12px">
      ${hideSave ? "" : `<button class="btn" type="submit">${tr("save")}</button>`}
      <button class="btn ${hideSave ? "" : "secondary"}" type="button" data-cancel>${hideSave ? tr("close") : tr("cancel")}</button>
    </div>
    </div>
  </form></div>`);
  modal.querySelectorAll("[data-cancel]").forEach((btn) => {
    btn.onclick = closeModal;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  modal.querySelector("form").addEventListener("click", (e) => e.stopPropagation());
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nameInput = e.target.querySelector('[name="name"]');
    if (nameInput && !nameInput.disabled && !String(fd.get("name") || "").trim()) {
      modal.querySelector(".error").textContent = tr("required");
      return;
    }
    const btn = modal.querySelector('[type="submit"]');
    Promise.resolve(onSave(fd, modal))
      .then((ok) => {
        if (ok === false) return;
        state.modal = null;
        render();
        const next = state._afterModal;
        state._afterModal = null;
        if (typeof next === "function") next();
      })
      .catch(() => {
        modal.querySelector(".error").textContent = tr("googleError");
        if (btn) btn.disabled = false;
      });
  };
  state.modal = modal;
  render();
}

function reportCoverHtml(project) {
  const s = projectStats(project);
  const extra = (project.extra || [])
    .filter((x) => extraLabel(x) && String(x.value || "").trim())
    .map((x) => `<tr><th>${esc(extraLabel(x))}</th><td>${esc(x.value)}</td></tr>`)
    .join("");
  return `<section class="report-cover print-sheet" data-print-sheet="cover">
    <h1 class="report-title">${esc(project.name)}</h1>
    <h3>${tr("reportSummary")}</h3>
    <table class="info-table report-info">
      <tr><th>${tr("projectName")}</th><td>${esc(project.name)}</td></tr>
      <tr><th>${tr("hospital")}</th><td>${esc(project.hospital || "")}</td></tr>
      <tr><th>${tr("location")}</th><td>${esc(project.location || "")}</td></tr>
      <tr><th>${tr("device")}</th><td>${esc(deviceLabel(project.device))}</td></tr>
      ${extra}
    </table>
    ${progressKpisHtml(s)}
  </section>`;
}

function reportTable(projects, withTasks, showSubs) {
  const single = withTasks && projects.length === 1;
  const head = `<thead><tr>
    ${single ? "" : `<th>${tr("projectName")}</th>`}
    ${withTasks ? `<th>${tr("taskName")}</th>` : ""}
    <th>${tr("plannedCost")}</th><th>${tr("actualCost")}</th><th>${tr("variance")}</th>
    <th>${tr("plannedStart")}</th><th>${tr("plannedEnd")}</th>
    <th>${tr("actualStart")}</th><th>${tr("actualEnd")}</th>
    <th>${tr("plannedDays")}</th><th>${tr("actualDays")}</th>
    <th>${tr("progress")}</th>
  </tr></thead>`;
  const body = projects
    .map((p) => {
      const s = projectStats(p);
      const summary = `<tr class="report-summary">
        ${single ? "" : `<td><b>${esc(p.name)}</b></td>`}
        ${withTasks ? `<td><b>${single ? tr("total") : ""}</b></td>` : ""}
        <td>${money(s.plannedCost)}</td>
        <td>${money(s.actualCost)}</td>
        ${varCell(s.variance)}
        <td>${fmtDate(minDate(p.tasks.map((x) => planStart(x))))}</td>
        <td>${fmtDate(maxDate(p.tasks.map((x) => planEnd(x))))}</td>
        <td>${fmtDate(minDate(p.tasks.map((x) => x.actualStart)))}</td>
        <td>${fmtDate(maxDate(p.tasks.map((x) => x.actualEnd)))}</td>
        <td>${s.plannedDays}</td>
        <td>${s.actualDays}</td>
        <td>${s.progress}%</td>
      </tr>`;
      if (!withTasks) return summary;
      const taskLines = flatRows(p.tasks)
        .filter(({ depth }) => showSubs || depth === 0)
        .map(({ task, depth, parent }, i, arr) => {
          const kids = parent ? parent.children || [] : [];
          const last = depth && kids[kids.length - 1] === task;
          const mark = depth ? (last ? "└ " : "├ ") : "";
          return `<tr class="${depth ? "report-sub" : "report-main"}">
          ${single ? "" : "<td></td>"}
          <td class="${depth ? "task-indent" : ""}">${mark}${esc(task.name)}</td>
          <td>${money(task.plannedCost)}</td>
          <td>${money(task.actualCost)}</td>
          ${varCell(varianceOf(task))}
          <td>${fmtDate(planStart(task))}</td>
          <td>${fmtDate(planEnd(task))}</td>
          <td>${fmtDate(task.actualStart)}</td>
          <td>${fmtDate(task.actualEnd)}</td>
          <td>${daysBetween(planStart(task), planEnd(task))}</td>
          <td>${daysBetween(task.actualStart, task.actualEnd)}</td>
          <td>${tr(task.status)}</td>
        </tr>`;
        })
        .join("");
      return summary + taskLines;
    })
    .join("");
  return `<table class="report-table">${head}<tbody>${body}</tbody></table>`;
}

function reportTasksOnlyTable(project, showSubs) {
  const rows = flatRows(project.tasks)
    .filter(({ depth }) => showSubs || depth === 0)
    .map(({ task, depth, parent }) => {
      const kids = parent ? parent.children || [] : [];
      const last = depth && kids[kids.length - 1] === task;
      const mark = depth ? (last ? "└ " : "├ ") : "";
      return `<tr class="${depth ? "report-sub" : "report-main"}">
        <td class="${depth ? "task-indent" : ""}">${mark}${esc(task.name)}</td>
        <td>${taskWorkDays(task) || "—"}</td>
        <td>${money(task.plannedCost)}</td>
        <td>${money(task.actualCost)}</td>
        ${varCell(varianceOf(task))}
        <td>${fmtDate(planStart(task))}</td>
        <td>${fmtDate(planEnd(task))}</td>
        <td>${fmtDate(task.actualStart)}</td>
        <td>${fmtDate(task.actualEnd)}</td>
        <td>${fmtDate(task.baseStart)}</td>
        <td>${fmtDate(task.baseEnd)}</td>
        <td>${tr(task.status)}</td>
        <td>${Number(task.percent || 0)}%</td>
      </tr>`;
    })
    .join("");
  return `<table class="report-table">
    <thead><tr>
      <th>${tr("taskName")}</th>
      <th>${tr("workDays")}</th>
      <th>${tr("plannedCost")}</th><th>${tr("actualCost")}</th><th>${tr("variance")}</th>
      <th>${tr("plannedStart")}</th><th>${tr("plannedEnd")}</th>
      <th>${tr("actualStart")}</th><th>${tr("actualEnd")}</th>
      <th>${tr("baseStart")}</th><th>${tr("baseEnd")}</th>
      <th>${tr("status")}</th><th>${tr("percent")}</th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function usersWithEmail() {
  return allAppUsers().filter((u) => String(u.email || "").trim().includes("@"));
}

function allAppUsers() {
  return (state.data.users || []).slice();
}

function userMailLabel(u) {
  const name = userDisplayName(u) || u.username || "";
  const email = String(u.email || "").trim();
  return email ? `${name} — ${email}` : `${name} (${tr("sendPdfNoEmail")})`;
}

function ganttEmailHtml(project) {
  const dates = collectDates(project);
  if (!dates.length) return `<p>—</p>`;
  const min = new Date(Math.min.apply(null, dates));
  const max = new Date(Math.max.apply(null, dates));
  const n = Math.max(1, enumerateDays(min, max).length);
  const idx = (value) => {
    const d = parseDay(value);
    if (!d) return null;
    const i = Math.round((d.getTime() - min.getTime()) / 86400000);
    return Math.max(0, Math.min(n - 1, i));
  };
  const barCell = (start, end, color) => {
    const a = idx(start);
    if (a == null) return `<span>—</span>`;
    const b = idx(end);
    const i2 = b == null ? a : b;
    const left = Math.round((Math.min(a, i2) / n) * 100);
    const width = Math.max(3, Math.round(((Math.abs(i2 - a) + 1) / n) * 100));
    const right = Math.max(0, 100 - left - width);
    return `<table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="${left}%"></td>
      <td width="${width}%" bgcolor="${color}" style="height:12px;line-height:12px;font-size:1px">&nbsp;</td>
      <td width="${right}%"></td>
    </tr></table>`;
  };
  const rows = visibleTaskRows(project)
    .map(({ task, depth }) => {
      const start = planStart(task);
      const end = planEnd(task);
      return `<tr>
        <td style="padding:5px;border:1px solid #c5d0d8">${depth ? "— " : ""}${esc(task.name)}</td>
        <td style="padding:5px;border:1px solid #c5d0d8;white-space:nowrap">${fmtDate(start)} → ${fmtDate(end)}</td>
        <td style="padding:5px;border:1px solid #c5d0d8;width:55%">${barCell(start, end, isTaskDelayed(task) ? "#ea580c" : task.critical ? "#b45309" : "#0f766e")}</td>
      </tr>`;
    })
    .join("");
  return `<h3>${esc(tr("gantt"))}</h3>
    <p>${fmtDate(iso(min))} → ${fmtDate(iso(max))}</p>
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <th style="padding:5px;border:1px solid #c5d0d8;text-align:start">${esc(tr("taskName"))}</th>
        <th style="padding:5px;border:1px solid #c5d0d8;text-align:start">${esc(tr("plannedStart"))} / ${esc(tr("plannedEnd"))}</th>
        <th style="padding:5px;border:1px solid #c5d0d8;text-align:start">${esc(tr("gantt"))}</th>
      </tr>
      ${rows}
    </table>`;
}

function reportEmailHtml(project, pdfUrl, ganttUrl) {
  const s = projectStats(project);
  const dir = state.lang === "ar" ? "rtl" : "ltr";
  const extra = (project.extra || [])
    .filter((x) => extraLabel(x) && String(x.value || "").trim())
    .map((x) => `<tr><td>${esc(extraLabel(x))}</td><td>${esc(x.value)}</td></tr>`)
    .join("");
  const taskRows = flatRows(project.tasks)
    .filter(({ depth }) => state.reportShowSubs || depth === 0)
    .map(({ task, depth }) => {
      const v = varianceOf(task);
      return `<tr>
        <td>${depth ? "— " : ""}${esc(task.name)}</td>
        <td>${taskWorkDays(task) || "—"}</td>
        <td>${money(task.plannedCost)}</td>
        <td>${money(task.actualCost)}</td>
        <td>${varText(v)}</td>
        <td>${fmtDate(planStart(task))}</td>
        <td>${fmtDate(planEnd(task))}</td>
        <td>${fmtDate(task.actualStart)}</td>
        <td>${fmtDate(task.actualEnd)}</td>
        <td>${fmtDate(task.baseStart)}</td>
        <td>${fmtDate(task.baseEnd)}</td>
        <td>${esc(tr(task.status))}</td>
        <td>${Number(task.percent || 0)}%</td>
      </tr>`;
    })
    .join("");
  const pdfLink = pdfUrl
    ? `<p style="font-size:16px;margin:12px 0"><b><a href="${esc(pdfUrl)}">${esc(tr("sendPdfDownload"))}</a></b></p>`
    : "";
  const ganttImg = ganttUrl
    ? `<h3>${esc(tr("gantt"))}</h3><p><img src="${esc(ganttUrl)}" alt="${esc(tr("gantt"))}" width="100%" style="max-width:100%;border:1px solid #c5d0d8"></p>`
    : ganttEmailHtml(project);
  return `<div dir="${dir}" style="font-family:Arial,Tahoma,sans-serif;font-size:12px">
    <h2>${esc(project.name)}</h2>
    ${pdfLink}
    <table border="1" cellpadding="5" cellspacing="0" width="100%">
      <tr><td>${esc(tr("hospital"))}</td><td>${esc(project.hospital || "")}</td></tr>
      <tr><td>${esc(tr("location"))}</td><td>${esc(project.location || "")}</td></tr>
      <tr><td>${esc(tr("device"))}</td><td>${esc(deviceLabel(project.device))}</td></tr>
      ${extra}
    </table>
    <p>
      <b>${esc(tr("progress"))}:</b> ${s.progress}% ·
      <b>${esc(tr("plannedCost"))}:</b> ${money(s.plannedCost)} ·
      <b>${esc(tr("actualCost"))}:</b> ${money(s.actualCost)} ·
      <b>${esc(tr("variance"))}:</b> ${varText(s.variance)} ${esc(tr("currency"))} ·
      <b>${esc(tr("plannedDays"))}:</b> ${s.plannedDays} ·
      <b>${esc(tr("actualDays"))}:</b> ${s.actualDays} ·
      <b>${esc(tr("remainingDays"))}:</b> ${s.remainingDays} ${esc(tr("days"))} ·
      <b>${esc(tr("taskCount"))}:</b> ${s.count} ·
      <b>${esc(tr("doneCount"))}:</b> ${s.doneCount}
    </p>
    <h3>${esc(tr("reportTasksPage"))}</h3>
    <table border="1" cellpadding="4" cellspacing="0" width="100%">
      <tr>
        <th>${esc(tr("taskName"))}</th>
        <th>${esc(tr("workDays"))}</th>
        <th>${esc(tr("plannedCost"))}</th>
        <th>${esc(tr("actualCost"))}</th>
        <th>${esc(tr("variance"))}</th>
        <th>${esc(tr("plannedStart"))}</th>
        <th>${esc(tr("plannedEnd"))}</th>
        <th>${esc(tr("actualStart"))}</th>
        <th>${esc(tr("actualEnd"))}</th>
        <th>${esc(tr("baseStart"))}</th>
        <th>${esc(tr("baseEnd"))}</th>
        <th>${esc(tr("status"))}</th>
        <th>${esc(tr("percent"))}</th>
      </tr>
      ${taskRows}
    </table>
    ${ganttImg}
  </div>`;
}

function buildEmailReport(project) {
  const s = projectStats(project);
  const infoRows = [
    [tr("projectName"), project.name],
    [tr("hospital"), project.hospital || ""],
    [tr("location"), project.location || ""],
    [tr("device"), deviceLabel(project.device)]
  ].concat(
    (project.extra || [])
      .filter((x) => extraLabel(x) && String(x.value || "").trim())
      .map((x) => [extraLabel(x), x.value])
  );
  const kpiRows = [
    [tr("progress"), s.progress + "%"],
    [tr("plannedCost"), money(s.plannedCost)],
    [tr("actualCost"), money(s.actualCost)],
    [tr("variance"), varText(s.variance)]
  ];
  const taskHead = [tr("taskName"), tr("plannedCost"), tr("actualCost"), tr("variance"), tr("plannedStart"), tr("plannedEnd"), tr("percent")];
  const taskRows = flatRows(project.tasks)
    .filter(({ depth }) => state.reportShowSubs || depth === 0)
    .map(({ task, depth }) => [
      (depth ? "— " : "") + task.name,
      money(task.plannedCost),
      money(task.actualCost),
      varText(varianceOf(task)),
      fmtDate(planStart(task)),
      fmtDate(planEnd(task)),
      String(Number(task.percent || 0)) + "%"
    ]);
  return {
    subject: `${tr("projectReport")}: ${project.name}`,
    title: project.name,
    dir: state.lang === "ar" ? "rtl" : "ltr",
    html: reportEmailHtml(project),
    infoTitle: tr("projectInfo"),
    kpiTitle: tr("overallProgress"),
    taskTitle: tr("reportTasksPage"),
    infoRows,
    kpiRows,
    taskHead,
    taskRows
  };
}

function loadScriptSrc(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("pdf-lib"));
    document.head.appendChild(s);
  });
}

function loadFirstScript(urls) {
  return urls.reduce(
    (p, url) => p.catch(() => loadScriptSrc(url)),
    Promise.reject(new Error("pdf-lib"))
  );
}

function loadPdfLibs() {
  const html2canvasUrls = [
    "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",
    "https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js"
  ];
  const jspdfUrls = [
    "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",
    "https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js"
  ];
  const needCanvas = window.html2canvas ? Promise.resolve() : loadFirstScript(html2canvasUrls);
  const needPdf = jsPdfCtor() ? Promise.resolve() : loadFirstScript(jspdfUrls);
  return Promise.all([needCanvas, needPdf]).then(() => {
    if (!window.html2canvas || !jsPdfCtor()) throw new Error("pdf-lib");
  });
}

function jsPdfCtor() {
  return (window.jspdf && window.jspdf.jsPDF) || window.jsPDF || null;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function unlockForCapture() {
  const nodes = [
    document.documentElement,
    document.body,
    document.querySelector(".app-shell"),
    document.querySelector(".app-frame"),
    document.querySelector(".app-content")
  ].filter(Boolean);
  const saved = nodes.map((n) => ({
    n,
    overflow: n.style.overflow,
    height: n.style.height,
    maxHeight: n.style.maxHeight
  }));
  nodes.forEach((n) => {
    n.style.overflow = "visible";
    n.style.height = "auto";
    n.style.maxHeight = "none";
  });
  document.documentElement.classList.add("pdf-capture");
  document.body.classList.add("pdf-capture");
  applyPrintOrient();
  return saved;
}

function restoreCapture(saved) {
  document.documentElement.classList.remove("pdf-capture");
  document.body.classList.remove("pdf-capture");
  (saved || []).forEach((s) => {
    s.n.style.overflow = s.overflow;
    s.n.style.height = s.height;
    s.n.style.maxHeight = s.maxHeight;
  });
}

function canvasToPdfBlob(canvas, landscape) {
  const JsPDF = jsPdfCtor();
  const pdf = new JsPDF({
    unit: "mm",
    format: "a4",
    orientation: landscape ? "landscape" : "portrait",
    compress: true
  });
  appendCanvasToPdf(pdf, canvas);
  return pdf.output("blob");
}

function appendCanvasToPdf(pdf, canvas, fitOne) {
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const m = 5;
  const boxW = pageW - m * 2;
  const boxH = pageH - m * 2;
  const img = canvas.toDataURL("image/jpeg", 0.92);
  let imgW = boxW;
  let imgH = (canvas.height * imgW) / canvas.width;
  if (fitOne || imgH <= boxH + 0.8) {
    if (imgH > boxH) {
      imgH = boxH;
      imgW = (canvas.width * imgH) / canvas.height;
    }
    pdf.addImage(img, "JPEG", m, m, imgW, imgH);
    return;
  }
  let heightLeft = imgH;
  let y = m;
  let slice = 0;
  while (true) {
    if (slice > 0) pdf.addPage();
    pdf.addImage(img, "JPEG", m, y, imgW, imgH);
    heightLeft -= boxH;
    y -= boxH;
    slice += 1;
    if (heightLeft <= 1) break;
  }
}

function captureNodeCanvas(node) {
  const sheetId = node.getAttribute("data-print-sheet") || "";
  const rtl = document.documentElement.getAttribute("dir") === "rtl";
  const pad = rtl ? 28 : 10;
  const baseW = Math.max(node.scrollWidth, node.offsetWidth, node.clientWidth, 800);
  const baseH = Math.max(node.scrollHeight, node.offsetHeight, 200);
  return window.html2canvas(node, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
    letterRendering: false,
    scrollX: 0,
    scrollY: 0,
    x: -pad,
    y: 0,
    width: baseW + pad * 2,
    height: baseH + 12,
    windowWidth: baseW + pad * 2,
    windowHeight: baseH + pad,
    onclone: (cloned) => {
      cloned.documentElement.classList.add("pdf-capture");
      cloned.body.classList.add("pdf-capture");
      cloned.documentElement.style.overflow = "visible";
      cloned.body.style.overflow = "visible";
      cloned.body.style.height = "auto";
      cloned.body.style.margin = "0";
      cloned.querySelectorAll(".no-print").forEach((n) => n.remove());
      if (sheetId) {
        cloned.querySelectorAll("[data-print-sheet]").forEach((s) => {
          if (s.getAttribute("data-print-sheet") !== sheetId) s.remove();
        });
      }
      const sheet = sheetId ? cloned.querySelector(`[data-print-sheet="${sheetId}"]`) : null;
      if (sheet) {
        sheet.style.padding = rtl ? "10px 22px" : "8px 12px";
        sheet.style.boxSizing = "border-box";
        sheet.style.maxWidth = "none";
        sheet.style.overflow = "visible";
        sheet.style.width = "auto";
      }
      cloned.querySelectorAll(".gantt-col, .gantt-day, .gantt-band, .gantt-sticky-label, .gantt-date-text").forEach((n) => {
        n.style.fontFamily = "Arial, Tahoma, sans-serif";
        n.style.fontVariantNumeric = "normal";
        n.style.fontFeatureSettings = "normal";
        n.setAttribute("dir", "ltr");
      });
    }
  });
}

function captureReportPdfBlob() {
  const page = document.querySelector(".report-page");
  if (!page) return Promise.reject(new Error("pdf"));
  const sheets = ["cover", "gantt", "tasks"]
    .map((id) => page.querySelector(`[data-print-sheet="${id}"]`))
    .filter(Boolean);
  if (!sheets.length) return Promise.reject(new Error("pdf"));
  const gantt = page.querySelector(".report-gantt");
  const landscape = state.printOrient === "landscape";
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  return loadPdfLibs().then(() => fontsReady).then(() => {
    const saved = unlockForCapture();
    const JsPDF = jsPdfCtor();
    const pdf = new JsPDF({
      unit: "mm",
      format: "a4",
      orientation: landscape ? "landscape" : "portrait",
      compress: true
    });
    return new Promise((resolve) => setTimeout(resolve, 300))
      .then(() => sheets.reduce((chain, sheet, i) => chain.then(() => captureNodeCanvas(sheet).then((canvas) => {
        if (!canvas.width || !canvas.height) throw new Error("pdf");
        if (i > 0) pdf.addPage();
        const fitOne = sheet.getAttribute("data-print-sheet") !== "tasks";
        appendCanvasToPdf(pdf, canvas, fitOne);
      })), Promise.resolve()))
      .then(() => {
        const pdfBlob = pdf.output("blob");
        if (!pdfBlob || pdfBlob.size < 4000) throw new Error("pdf");
        if (!gantt) return { pdfBlob, ganttBlob: null };
        return captureNodeCanvas(gantt)
          .then((gCanvas) => ({
            pdfBlob,
            ganttBlob: dataUrlToBlob(gCanvas.toDataURL("image/png"))
          }))
          .catch(() => ({ pdfBlob, ganttBlob: null }));
      })
      .finally(() => restoreCapture(saved));
  });
}

function dataUrlToBlob(dataUrl) {
  const parts = String(dataUrl || "").split(",");
  const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/png";
  const bin = atob(parts[1] || "");
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

function sendReportPdf(project, emails) {
  emails = (emails || []).map((e) => String(e || "").trim()).filter((e) => e.includes("@"));
  if (!emails.length) {
    alert(tr("sendPdfNeedEmail"));
    return;
  }
  const who = emails.join(", ");
  if (!confirm(`${tr("sendPdfConfirm")}\n${project.name}\n${who}`)) return;
  const pdfName = `${String(project.name || "report").replace(/[\\/:*?"<>|]/g, " ").slice(0, 80)}.pdf`;
  showToast(tr("sendPdfWait"));
  captureReportPdfBlob()
    .then((arts) => {
      const file = new File([arts.pdfBlob], pdfName, { type: "application/pdf" });
      const ganttFile = arts.ganttBlob
        ? new File([arts.ganttBlob], "gantt.png", { type: "image/png" })
        : null;
      return Drive.uploadAttachment(file)
        .then((uploaded) => {
          if (!ganttFile) return { uploaded, ganttUrl: "", pdfBase64: "" };
          return Drive.uploadAttachment(ganttFile).then((gUp) => ({
            uploaded,
            ganttUrl: gUp && gUp.driveFileId
              ? `https://drive.google.com/uc?export=view&id=${gUp.driveFileId}`
              : "",
            pdfBase64: ""
          }));
        })
        .catch(() => blobToBase64(arts.pdfBlob).then((pdfBase64) => ({
          uploaded: null,
          ganttUrl: "",
          pdfBase64
        })));
    })
    .then((pack) => {
      const pdfUrl = pack.uploaded && (pack.uploaded.driveFileId
        ? `https://drive.google.com/uc?export=download&id=${pack.uploaded.driveFileId}`
        : pack.uploaded.url);
      const html = reportEmailHtml(project, pdfUrl || "", pack.ganttUrl || "");
      return Drive.callBridge({
        action: "emailReport",
        to: emails.join(","),
        subject: `${tr("projectReport")}: ${project.name}`,
        html,
        pdfName,
        driveFileId: (pack.uploaded && pack.uploaded.driveFileId) || "",
        pdfBase64: pack.pdfBase64 || ""
      });
    })
    .then(() => showToast(tr("sendPdfOk")))
    .catch((err) => {
      const msg = String((err && err.message) || err || "");
      if (msg === "mail-auth" || /MailApp|send_mail|sendEmail/i.test(msg)) {
        alert(tr("sendPdfNeedMailAuth"));
        return;
      }
      alert(msg === "action" || msg === "bridge" ? tr("sendPdfNeedDeploy") : tr("sendPdfFail") + (msg ? "\n" + msg : ""));
    });
}

function printContentWidth() {
  const report = document.querySelector(".report-page") || document.querySelector(".page");
  if (!report) return 1;
  let w = Math.max(report.scrollWidth, report.offsetWidth);
  report.querySelectorAll(".gantt, .print-sheet, table").forEach((n) => {
    w = Math.max(w, n.scrollWidth || 0, n.offsetWidth || 0);
  });
  return w;
}

function printReport() {
  applyPrintOrient();
  const root = document.documentElement;
  const reset = () => root.style.setProperty("--print-zoom", "1");
  reset();
  const avail = state.printOrient === "landscape" ? 1020 : 640;
  let zoom = Math.min(1, Math.max(0.4, avail / printContentWidth()));
  const pages = state.printFit;
  if (pages && pages !== "auto") {
    const report = document.querySelector(".report-page") || document.querySelector(".page");
    const h = Math.max(report ? report.scrollHeight : 1, 1);
    zoom = Math.min(zoom, Math.max(0.4, (Number(pages) * 980) / h));
  }
  root.style.setProperty("--print-zoom", String(zoom));
  const done = () => {
    reset();
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
}

function reportsView() {
  const selected = state.reportProjectId || "all";
  const projects = visibleProjects();
  const options = [`<option value="all">${tr("allProjects")}</option>`]
    .concat(projects.map((p) => `<option value="${p.id}">${esc(projectPathName(p))}</option>`))
    .join("");
  const list =
    selected === "all"
      ? projects
      : projects.filter((p) => p.id === selected);
  const single = selected !== "all" && list[0];
  if (single) {
    list[0].tasks.forEach((t) => {
      if (hasChildren(t)) state.expanded[t.id] = true;
    });
  }
  const box = el(`<div class="report-page">
    <div class="row no-print report-toolbar-wrap" style="justify-content:space-between">
      <h2>${tr("reports")}</h2>
      <div class="row report-toolbar">
        <label class="report-field">${tr("chooseProject")}
          <select name="which">${options}</select>
        </label>
        ${single ? `<div class="report-chks">
          <label class="chk"><input type="checkbox" data-subs ${state.reportShowSubs ? "checked" : ""}> ${tr("showSubtasks")}</label>
          <label class="chk"><input type="checkbox" data-gantt ${state.reportShowGantt ? "checked" : ""}> ${tr("showGantt")}</label>
        </div>
        ${ganttOptsHtml()}` : ""}
        <label class="report-field">${tr("printOrient")}
          <select data-printorient>
            <option value="portrait">${tr("printPortrait")}</option>
            <option value="landscape">${tr("printLandscape")}</option>
          </select>
        </label>
        <label class="report-field">${tr("printSize")}
          <select data-printfit>
            <option value="auto">${tr("printAuto")}</option>
            <option value="1">${tr("printPages1")}</option>
            <option value="2">${tr("printPages2")}</option>
            <option value="3">${tr("printPages3")}</option>
            <option value="4">${tr("printPages4")}</option>
          </select>
        </label>
        ${single && allAppUsers().length ? `<div class="send-mail-box">
          <label class="report-field send-mail-field">${tr("sendPdfTo")}
            <select data-mail-pick size="${Math.min(8, Math.max(4, allAppUsers().length))}">
              ${allAppUsers().map((u) => {
                const email = String(u.email || "").trim();
                const ok = email.includes("@");
                return `<option value="${ok ? esc(email) : ""}" ${ok ? "" : "disabled"}>${esc(userMailLabel(u))}</option>`;
              }).join("")}
            </select>
          </label>
          <label class="chk"><input type="checkbox" data-mail-all> ${tr("sendPdfAll")}</label>
          <div class="send-mail-picked" data-mail-picked></div>
          <button class="btn secondary" type="button" data-sendpdf>${tr("sendPdf")}</button>
        </div>` : ""}
        <button class="btn" type="button" data-print>${tr("print")}</button>
      </div>
    </div>
    ${single ? reportCoverHtml(list[0]) : `<h1 class="report-title">${tr("allProjects")}</h1>
    <div class="card table-scroll report-table-wrap" style="padding:8px 16px; margin-top:16px">
      ${reportTable(list, false, false)}
    </div>`}
    ${single && state.reportShowGantt ? `<section class="report-gantt-page print-sheet" data-print-sheet="gantt">
      <h3>${tr("gantt")}</h3>
      ${ganttLegendHtml()}
      <div class="card gantt-wrap report-gantt">${ganttHtml(list[0], { compact: true, width: printGanttWidth() })}</div>
    </section>` : ""}
    ${single ? `<section class="report-tasks-page print-sheet" data-print-sheet="tasks">
      <h3>${tr("reportTasksPage")}</h3>
      <div class="card table-scroll report-table-wrap" style="padding:8px 16px; margin-top:16px">
        ${reportTasksOnlyTable(list[0], state.reportShowSubs)}
      </div>
    </section>` : ""}
  </div>`);
  const sel = box.querySelector("select[name=which]");
  sel.value = projects.some((p) => p.id === selected) ? selected : "all";
  sel.onchange = () => {
    state.reportProjectId = sel.value;
    render();
  };
  const fit = box.querySelector("[data-printfit]");
  fit.value = state.printFit || "auto";
  fit.onchange = () => {
    state.printFit = fit.value;
  };
  const orient = box.querySelector("[data-printorient]");
  if (orient) {
    orient.value = state.printOrient === "landscape" ? "landscape" : "portrait";
    orient.onchange = () => {
      state.printOrient = orient.value === "landscape" ? "landscape" : "portrait";
      localStorage.setItem(KEY + "-print-orient", state.printOrient);
      applyPrintOrient();
      render();
    };
  }
  const subs = box.querySelector("[data-subs]");
  if (subs) subs.onchange = () => {
    state.reportShowSubs = subs.checked;
    render();
  };
  const gantt = box.querySelector("[data-gantt]");
  if (gantt) gantt.onchange = () => {
    state.reportShowGantt = gantt.checked;
    render();
  };
  box.querySelector("[data-print]").onclick = () => printReport();
  const sendPdf = box.querySelector("[data-sendpdf]");
  if (sendPdf) {
    const pick = box.querySelector("[data-mail-pick]");
    const allChk = box.querySelector("[data-mail-all]");
    const pickedEl = box.querySelector("[data-mail-picked]");
    const users = allAppUsers();
    const mailUsers = usersWithEmail();
    const valid = new Set(mailUsers.map((u) => String(u.email || "").trim()));
    if (!Array.isArray(state.reportMailTo)) state.reportMailTo = [];
    state.reportMailTo = state.reportMailTo.filter((e) => valid.has(e));
    const paintPicked = () => {
      const byEmail = {};
      mailUsers.forEach((u) => { byEmail[String(u.email || "").trim()] = u; });
      pickedEl.innerHTML = state.reportMailTo.map((email) => {
        const u = byEmail[email];
        const label = u ? userDisplayName(u) || u.username : email;
        return `<span class="mail-chip">${esc(label)}<button type="button" data-mail-remove="${esc(email)}">×</button></span>`;
      }).join("");
      if (allChk) allChk.checked = mailUsers.length > 0 && state.reportMailTo.length === mailUsers.length;
      pickedEl.querySelectorAll("[data-mail-remove]").forEach((btn) => {
        btn.onclick = () => {
          const email = btn.getAttribute("data-mail-remove");
          state.reportMailTo = state.reportMailTo.filter((e) => e !== email);
          paintPicked();
        };
      });
    };
    if (pick) {
      pick.onchange = () => {
        const email = String(pick.value || "").trim();
        pick.selectedIndex = -1;
        if (!email || !email.includes("@") || state.reportMailTo.indexOf(email) >= 0) return;
        state.reportMailTo = state.reportMailTo.concat(email);
        paintPicked();
      };
    }
    if (allChk) {
      allChk.onchange = () => {
        state.reportMailTo = allChk.checked
          ? mailUsers.map((u) => String(u.email || "").trim()).filter((e) => e.includes("@"))
          : [];
        paintPicked();
      };
    }
    sendPdf.onclick = () => sendReportPdf(list[0], state.reportMailTo.slice());
    paintPicked();
  }
  bindGanttOpts(box);
  bindGanttScroll(box);
  return box;
}

function usersView() {
  if (!isCompanyPm()) return el(`<p class="readonly-note">${tr("onlyPm")}</p>`);
  const box = el(`<div>
    <div class="row" style="justify-content:space-between">
      <h2>${tr("users")}</h2>
      <button class="btn" data-add>${tr("addUser")}</button>
    </div>
    <div class="card table-scroll" style="padding:8px 16px; margin-top:12px">
      <table class="stack-table">
        <thead><tr><th>${tr("username")}</th><th>${tr("displayNameAr")}</th><th>${tr("displayNameEn")}</th><th>${tr("password")}</th><th>${tr("role")}</th><th>${tr("deviceScope")}</th><th></th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <div class="row" style="justify-content:space-between; margin-top:22px">
      <h2>${tr("devices")}</h2>
      <button class="btn secondary" data-adddev>${tr("addDevice")}</button>
    </div>
    <div class="card table-scroll" style="padding:8px 16px; margin-top:12px">
      <table class="stack-table">
        <thead><tr><th>${tr("deviceNameAr")}</th><th>${tr("deviceNameEn")}</th><th></th></tr></thead>
        <tbody data-devs></tbody>
      </table>
    </div>
  </div>`);
  const tbody = box.querySelector("tbody");
  state.data.users.forEach((u) => {
    const row = el(`<tr>
      <td data-label="${esc(tr("username"))}">${esc(u.username)}</td>
      <td data-label="${esc(tr("displayNameAr"))}">${esc(u.nameAr || u.name)}</td>
      <td data-label="${esc(tr("displayNameEn"))}">${esc(u.nameEn || "")}</td>
      <td data-label="${esc(tr("password"))}">${esc(u.password || "")}</td>
      <td data-label="${esc(tr("role"))}">${esc(u.role === "pm" ? tr("pm") : (u.roleTitle || tr("otherRole")))}</td>
      <td data-label="${esc(tr("deviceScope"))}">${esc(!u.deviceScope || u.deviceScope === "all" ? tr("allDevices") : deviceLabel(u.deviceScope))}</td>
      <td class="row actions">
        <button class="btn small" data-ed>${tr("edit")}</button>
        ${u.role !== "pm" || u.deviceScope !== "all" ? `<button class="btn small danger" data-del>${tr("delete")}</button>` : ""}
      </td>
    </tr>`);
    row.querySelector("[data-ed]").onclick = () => openUserForm(u);
    const del = row.querySelector("[data-del]");
    if (del) del.onclick = () => {
      if (!confirm(tr("confirmDelete"))) return;
      state.data.users = state.data.users.filter((x) => x.id !== u.id);
      save(state.data);
      render();
    };
    tbody.append(row);
  });
  const devs = box.querySelector("[data-devs]");
  (state.data.devices || []).forEach((d) => {
    const row = el(`<tr>
      <td data-label="${esc(tr("deviceNameAr"))}">${esc(d.ar)}</td>
      <td data-label="${esc(tr("deviceNameEn"))}">${esc(d.en)}</td>
      <td class="row actions">
        <button class="btn small" data-eddev>${tr("edit")}</button>
        <button class="btn small danger" data-deldev>${tr("delete")}</button>
      </td>
    </tr>`);
    row.querySelector("[data-eddev]").onclick = () => openDeviceForm(d);
    row.querySelector("[data-deldev]").onclick = () => {
      if ((state.data.devices || []).length < 2) {
        alert(tr("lastDevice"));
        return;
      }
      if (!confirm(tr("confirmDelete"))) return;
      state.data.devices = state.data.devices.filter((x) => x.id !== d.id);
      (state.data.users || []).forEach((u) => {
        if (u.deviceScope === d.id) u.deviceScope = "all";
      });
      save(state.data);
      render();
    };
    devs.append(row);
  });
  const holBox = el(`<div>
    <div class="row" style="justify-content:space-between; margin-top:22px">
      <h2>${tr("holidays")}</h2>
      <button class="btn secondary" data-addhol>${tr("addHoliday")}</button>
    </div>
    <p class="hint">${tr("workDaysHint")}</p>
    <div class="card table-scroll" style="padding:8px 16px; margin-top:12px">
      <table class="stack-table">
        <thead><tr><th>${tr("holidayFrom")} / ${tr("holidayTo")}</th><th>${tr("holidayNameAr")}</th><th>${tr("holidayNameEn")}</th><th></th></tr></thead>
        <tbody data-hols></tbody>
      </table>
    </div>
  </div>`);
  box.append(holBox);
  const hols = box.querySelector("[data-hols]");
  (state.data.holidays || [])
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .forEach((h) => {
      const row = el(`<tr>
        <td data-label="${esc(tr("holidayDate"))}">${holidayRangeLabel(h)}</td>
        <td data-label="${esc(tr("holidayNameAr"))}">${esc(h.ar || "")}</td>
        <td data-label="${esc(tr("holidayNameEn"))}">${esc(h.en || "")}</td>
        <td class="row actions">
          <button class="btn small" data-edhol>${tr("edit")}</button>
          <button class="btn small danger" data-delhol>${tr("delete")}</button>
        </td>
      </tr>`);
      row.querySelector("[data-edhol]").onclick = () => openHolidayForm(h);
      row.querySelector("[data-delhol]").onclick = () => {
        if (!confirm(tr("confirmDelete"))) return;
        state.data.holidays = (state.data.holidays || []).filter((x) => x.id !== h.id);
        rescheduleFromCalendar();
        save(state.data);
        render();
      };
      hols.append(row);
    });
  box.querySelector("[data-add]").onclick = () => openUserForm(null);
  box.querySelector("[data-adddev]").onclick = () => openDeviceForm();
  box.querySelector("[data-addhol]").onclick = () => openHolidayForm();
  return box;
}

function openUserForm(user) {
  const u = user || { username: "", name: "", nameAr: "", nameEn: "", email: "", role: "other", roleTitle: "", password: "", deviceScope: "all" };
  const scopeOpts = [`<option value="all">${tr("allDevices")}</option>`]
    .concat((state.data.devices || []).map((d) => `<option value="${esc(d.id)}">${esc(deviceLabel(d.id))}</option>`))
    .join("");
  showForm(`
    <h3>${user ? tr("edit") : tr("addUser")}</h3>
    <p class="hint">${tr("userLoginHint")}</p>
    <div class="grid-2">
      <label>${tr("username")}<input name="username" value="${esc(u.username)}" required autocomplete="off"></label>
      <label>${tr("email")}<input name="email" type="email" value="${esc(u.email || "")}" autocomplete="off"></label>
      <label>${tr("displayNameAr")}<input name="nameAr" value="${esc(u.nameAr || u.name || "")}" autocomplete="off"></label>
      <label>${tr("displayNameEn")}<input name="nameEn" value="${esc(u.nameEn || "")}" autocomplete="off"></label>
      <label>${tr("role")}<select name="role">
        <option value="pm">${tr("pm")}</option>
        <option value="other">${tr("otherRole")}</option>
      </select></label>
      <label>${tr("deviceScope")}<select name="deviceScope">${scopeOpts}</select></label>
    </div>
    <label>${tr("roleTitle")}<input name="roleTitle" value="${esc(u.roleTitle || "")}" placeholder="${esc(tr("roleTitleHint"))}"></label>
    <label>${tr("password")}<input name="password" type="text" value="${esc(u.password || "")}" autocomplete="off"${user ? "" : " minlength=\"8\" required"}></label>
  `, (fd, modal) => {
    const payload = {
      username: String(fd.get("username") || "").trim(),
      nameAr: String(fd.get("nameAr") || "").trim(),
      nameEn: String(fd.get("nameEn") || "").trim(),
      email: fd.get("email"),
      role: fd.get("role"),
      deviceScope: String(fd.get("deviceScope") || "all"),
      roleTitle: fd.get("role") === "pm" ? "" : String(fd.get("roleTitle") || "").trim()
    };
    payload.name = payload.nameAr || payload.nameEn;
    if (!payload.username || !payload.name) {
      modal.querySelector(".error").textContent = tr("required");
      return false;
    }
    const taken = (state.data.users || []).some(
      (x) => (!user || x.id !== user.id) && sameLoginName(x.username, payload.username)
    );
    if (taken) {
      modal.querySelector(".error").textContent = tr("usernameTaken");
      return false;
    }
    if (payload.role === "other" && !payload.roleTitle) {
      payload.roleTitle = tr("otherRole");
    }
    const pass = String(fd.get("password") || "").trim();
    if (pass && isWeakPassword(pass)) {
      modal.querySelector(".error").textContent = tr("weakPassword");
      return false;
    }
    if (user) {
      Object.assign(user, payload);
      if (pass) user.password = pass;
    } else {
      if (!pass || isWeakPassword(pass)) {
        modal.querySelector(".error").textContent = pass ? tr("weakPassword") : tr("required");
        return false;
      }
      state.data.users.push({ id: uid(), password: pass, ...payload });
    }
    return save(state.data, true);
  });
  document.querySelector('select[name="role"]').value = u.role === "pm" ? "pm" : "other";
  document.querySelector('select[name="deviceScope"]').value = u.deviceScope || "all";
}

function openHolidayForm(holiday) {
  const h = holiday || { date: "", end: "", ar: "", en: "" };
  showForm(`
    <h3>${holiday ? tr("edit") : tr("addHoliday")}</h3>
    <div class="grid-2">
      <label>${tr("holidayFrom")}${dateInput("date", h.date, "")}</label>
      <label>${tr("holidayTo")}${dateInput("end", h.end || h.date, "")}</label>
    </div>
    <label>${tr("holidayNameAr")}<input name="ar" value="${esc(h.ar || "")}" required></label>
    <label>${tr("holidayNameEn")}<input name="en" value="${esc(h.en || "")}" required></label>
  `, (fd, modal) => {
    let date = parseDmy(fd.get("date"));
    let end = parseDmy(fd.get("end"));
    if (date === null || end === null) {
      modal.querySelector(".error").textContent = tr("dateInvalid");
      return false;
    }
    if (!date) {
      modal.querySelector(".error").textContent = tr("required");
      return false;
    }
    if (!end) end = date;
    if (parseDay(end) < parseDay(date)) {
      const swap = date;
      date = end;
      end = swap;
    }
    const ar = String(fd.get("ar") || "").trim();
    const en = String(fd.get("en") || "").trim();
    if (!ar || !en) {
      modal.querySelector(".error").textContent = tr("required");
      return false;
    }
    if (holiday) {
      holiday.date = date;
      holiday.end = end;
      holiday.ar = ar;
      holiday.en = en;
    } else {
      state.data.holidays = state.data.holidays || [];
      state.data.holidays.push({ id: uid(), date, end, ar, en });
    }
    rescheduleFromCalendar();
    return save(state.data, true);
  });
}

function openDeviceForm(device) {
  const d = device || { ar: "", en: "" };
  showForm(`
    <h3>${device ? tr("editDevice") : tr("addDevice")}</h3>
    <label>${tr("deviceNameAr")}<input name="ar" value="${esc(d.ar)}" required></label>
    <label>${tr("deviceNameEn")}<input name="en" value="${esc(d.en)}" required></label>
  `, (fd) => {
    const ar = String(fd.get("ar") || "").trim();
    const en = String(fd.get("en") || "").trim();
    if (!ar || !en) return false;
    if (device) {
      device.ar = ar;
      device.en = en;
    } else {
      const id = en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || uid();
      const finalId = (state.data.devices || []).some((x) => x.id === id) ? id + "-" + uid() : id;
      state.data.devices = state.data.devices || [];
      state.data.devices.push({ id: finalId, ar, en });
    }
    return save(state.data, true);
  });
}

function profileView() {
  const u = currentUser();
  const picks = THEME_IDS.map((id) => `<button class="theme-pick${state.theme === id ? " is-on" : ""}" type="button" data-theme-id="${id}">
      <i class="theme-dot" data-tone="${id}"></i>
      ${tr("theme" + id[0].toUpperCase() + id.slice(1))}
    </button>`).join("");
  const box = el(`<div>
    <h2>${tr("profile")}</h2>
    <div class="card" style="padding:20px; max-width:560px; margin-bottom:16px">
      <h3>${tr("pageTheme")}</h3>
      <div class="theme-picks">${picks}</div>
    </div>
    <form class="card" style="padding:20px; max-width:560px">
      <p class="muted">${tr("currentUser")}: ${esc(u.username)} · ${esc(roleLabel(u))}</p>
      <label>${tr("displayNameAr")}<input name="nameAr" value="${esc(u.nameAr || u.name || "")}" ${isPm() ? "" : "disabled"}></label>
      <label>${tr("displayNameEn")}<input name="nameEn" value="${esc(u.nameEn || "")}" ${isPm() ? "" : "disabled"}></label>
      <label>${tr("email")}<input name="email" type="email" value="${esc(u.email || "")}" ${isPm() ? "" : "disabled"}></label>
      ${isPm() ? `<label>${tr("username")}<input name="username" value="${esc(u.username)}"></label>` : `<p>${tr("username")}: <b>${esc(u.username)}</b></p>`}
      <label>${tr("password")}<input name="password" type="${isPm() ? "text" : "password"}" minlength="8" value="${esc(u.password || "")}" autocomplete="off"></label>
      ${!isPm() ? `<p class="readonly-note">${tr("onlyPm")}</p>` : ""}
      <p class="error"></p>
      <button class="btn" type="submit">${tr("save")}</button>
    </form>
  </div>`);
  box.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const err = box.querySelector(".error");
    const pass = String(fd.get("password") || "");
    if (isPm()) {
      u.nameAr = String(fd.get("nameAr") || "").trim();
      u.nameEn = String(fd.get("nameEn") || "").trim();
      syncUserNames(u);
      u.email = fd.get("email");
      if (fd.get("username")) u.username = String(fd.get("username")).trim();
    }
    if (pass) {
      if (isWeakPassword(pass)) {
        err.textContent = tr("weakPassword");
        return;
      }
      u.password = pass;
    }
    save(state.data);
    render();
  };
  box.querySelectorAll("[data-theme-id]").forEach((btn) => {
    btn.onclick = () => setTheme(btn.getAttribute("data-theme-id"));
  });
  return box;
}

function esc(s) {
  return String(s || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

boot();

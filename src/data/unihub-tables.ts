export type DatabaseColumn = {
    name: string;
    type: string;
    key?: string;
};


export type DatabaseTable = {
    name: string;
    category: string;
    columns: DatabaseColumn[];
};


export const tables: DatabaseTable[] = [
    {
        name: "users",
        category: "Academic Structure",
        columns: [
            { name: "user_id", type: "INT UNSIGNED", key: "PK" },
            { name: "full_name", type: "VARCHAR(150)" },
            { name: "email", type: "VARCHAR(190)", key: "UK" },
            { name: "password_hash", type: "VARCHAR(255)" },
            { name: "phone", type: "VARCHAR(20)" },
            { name: "profile_image", type: "VARCHAR(255)" },
            { name: "role", type: "ENUM" },
            { name: "status", type: "ENUM" },
            { name: "created_at", type: "TIMESTAMP" },
            { name: "updated_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "students",
        category: "Academic Structure",
        columns: [
            { name: "student_id", type: "INT UNSIGNED", key: "PK" },
            { name: "user_id", type: "INT UNSIGNED", key: "FK, UK" },
            { name: "registration_number", type: "VARCHAR(50)", key: "UK" },
            { name: "program_id", type: "INT UNSIGNED", key: "FK" },
            { name: "semester", type: "INT UNSIGNED" },
            { name: "year_level", type: "INT UNSIGNED" },
        ],
    },
    {
        name: "student_profiles",
        category: "Academic Structure",
        columns: [
            { name: "profile_id", type: "INT UNSIGNED", key: "PK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK, UK" },
            { name: "date_of_birth", type: "DATE" },
            { name: "address", type: "TEXT" },
            { name: "emergency_contact", type: "VARCHAR(20)" },
        ],
    },
    {
        name: "lecturers",
        category: "Academic Structure",
        columns: [
            { name: "lecturer_id", type: "INT UNSIGNED", key: "PK" },
            { name: "user_id", type: "INT UNSIGNED", key: "FK, UK" },
            { name: "employee_number", type: "VARCHAR(50)", key: "UK" },
            { name: "department_id", type: "INT UNSIGNED", key: "FK" },
            { name: "specialization", type: "VARCHAR(150)" },
        ],
    },
    {
        name: "departments",
        category: "Academic Structure",
        columns: [
            { name: "department_id", type: "INT UNSIGNED", key: "PK" },
            { name: "department_name", type: "VARCHAR(150)", key: "UK" },
            { name: "code", type: "VARCHAR(20)", key: "UK" },
            { name: "description", type: "TEXT" },
            { name: "head_of_department", type: "INT UNSIGNED", key: "FK" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "programs",
        category: "Academic Structure",
        columns: [
            { name: "program_id", type: "INT UNSIGNED", key: "PK" },
            { name: "department_id", type: "INT UNSIGNED", key: "FK" },
            { name: "program_name", type: "VARCHAR(150)" },
            { name: "duration_years", type: "DECIMAL(3,1)" },
            { name: "degree_type", type: "VARCHAR(100)" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },

    {
        name: "courses",
        category: "Course Management",
        columns: [
            { name: "course_id", type: "INT UNSIGNED", key: "PK" },
            { name: "department_id", type: "INT UNSIGNED", key: "FK" },
            { name: "course_code", type: "VARCHAR(30)", key: "UK" },
            { name: "course_name", type: "VARCHAR(150)" },
            { name: "description", type: "TEXT" },
            { name: "credit_hours", type: "TINYINT UNSIGNED" },
            { name: "semester", type: "INT UNSIGNED" },
            { name: "academic_year", type: "VARCHAR(20)" },
            { name: "status", type: "ENUM" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "course_lecturers",
        category: "Course Management",
        columns: [
            { name: "course_id", type: "INT UNSIGNED", key: "PK, FK" },
            { name: "lecturer_id", type: "INT UNSIGNED", key: "PK, FK" },
            { name: "assigned_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "enrollments",
        category: "Course Management",
        columns: [
            { name: "enrollment_id", type: "INT UNSIGNED", key: "PK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "enrollment_date", type: "DATE" },
            { name: "semester", type: "INT UNSIGNED" },
            { name: "academic_year", type: "VARCHAR(20)" },
            { name: "status", type: "ENUM" },
        ],
    },

    {
        name: "class_sessions",
        category: "Academic Tracking",
        columns: [
            { name: "session_id", type: "INT UNSIGNED", key: "PK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "lecturer_id", type: "INT UNSIGNED", key: "FK" },
            { name: "day_of_week", type: "ENUM" },
            { name: "start_time", type: "TIME" },
            { name: "end_time", type: "TIME" },
            { name: "room", type: "VARCHAR(100)" },
        ],
    },
    {
        name: "attendance",
        category: "Academic Tracking",
        columns: [
            { name: "attendance_id", type: "INT UNSIGNED", key: "PK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "session_id", type: "INT UNSIGNED", key: "FK" },
            { name: "attendance_date", type: "DATE" },
            { name: "status", type: "ENUM" },
        ],
    },
    {
        name: "grades",
        category: "Academic Tracking",
        columns: [
            { name: "grade_id", type: "INT UNSIGNED", key: "PK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "assessment_name", type: "VARCHAR(150)" },
            { name: "marks", type: "DECIMAL(6,2)" },
            { name: "total_marks", type: "DECIMAL(6,2)" },
            { name: "grade", type: "VARCHAR(5)" },
            { name: "semester", type: "INT UNSIGNED" },
            { name: "academic_year", type: "VARCHAR(20)" },
        ],
    },

    {
        name: "learning_modules",
        category: "Learning Resources",
        columns: [
            { name: "module_id", type: "INT UNSIGNED", key: "PK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "title", type: "VARCHAR(150)" },
            { name: "description", type: "TEXT" },
            { name: "order_number", type: "INT UNSIGNED" },
        ],
    },
    {
        name: "learning_resources",
        category: "Learning Resources",
        columns: [
            { name: "resource_id", type: "INT UNSIGNED", key: "PK" },
            { name: "module_id", type: "INT UNSIGNED", key: "FK" },
            { name: "uploaded_by", type: "INT UNSIGNED", key: "FK" },
            { name: "title", type: "VARCHAR(150)" },
            { name: "description", type: "TEXT" },
            { name: "resource_type", type: "VARCHAR(50)" },
            { name: "file_name", type: "VARCHAR(255)" },
            { name: "file_path", type: "VARCHAR(500)" },
            { name: "external_url", type: "VARCHAR(500)" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "learning_progress",
        category: "Learning Resources",
        columns: [
            { name: "progress_id", type: "INT UNSIGNED", key: "PK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "completion_percentage", type: "DECIMAL(5,2)" },
            { name: "completed_modules", type: "INT UNSIGNED" },
            { name: "completed_resources", type: "INT UNSIGNED" },
            { name: "last_accessed", type: "TIMESTAMP" },
        ],
    },

    {
        name: "assignments",
        category: "Assessments",
        columns: [
            { name: "assignment_id", type: "INT UNSIGNED", key: "PK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "lecturer_id", type: "INT UNSIGNED", key: "FK" },
            { name: "title", type: "VARCHAR(150)" },
            { name: "description", type: "TEXT" },
            { name: "due_date", type: "DATETIME" },
            { name: "total_marks", type: "DECIMAL(6,2)" },
            { name: "attachment_url", type: "VARCHAR(500)" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "submissions",
        category: "Assessments",
        columns: [
            { name: "submission_id", type: "INT UNSIGNED", key: "PK" },
            { name: "assignment_id", type: "INT UNSIGNED", key: "FK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "file_path", type: "VARCHAR(500)" },
            { name: "submitted_at", type: "TIMESTAMP" },
            { name: "marks", type: "DECIMAL(6,2)" },
            { name: "feedback", type: "TEXT" },
            { name: "status", type: "ENUM" },
        ],
    },

    {
        name: "quizzes",
        category: "Assessments",
        columns: [
            { name: "quiz_id", type: "INT UNSIGNED", key: "PK" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "lecturer_id", type: "INT UNSIGNED", key: "FK" },
            { name: "title", type: "VARCHAR(150)" },
            { name: "description", type: "TEXT" },
            { name: "duration_minutes", type: "INT UNSIGNED" },
            { name: "total_marks", type: "DECIMAL(6,2)" },
            { name: "start_date", type: "DATETIME" },
            { name: "end_date", type: "DATETIME" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
    {
        name: "quiz_questions",
        category: "Assessments",
        columns: [
            { name: "question_id", type: "INT UNSIGNED", key: "PK" },
            { name: "quiz_id", type: "INT UNSIGNED", key: "FK" },
            { name: "question_text", type: "TEXT" },
            { name: "question_type", type: "VARCHAR(50)" },
            { name: "marks", type: "DECIMAL(6,2)" },
            { name: "question_order", type: "INT UNSIGNED" },
            { name: "correct_answer", type: "TEXT" },
        ],
    },
    {
        name: "quiz_options",
        category: "Assessments",
        columns: [
            { name: "option_id", type: "INT UNSIGNED", key: "PK" },
            { name: "question_id", type: "INT UNSIGNED", key: "FK" },
            { name: "option_text", type: "TEXT" },
            { name: "is_correct", type: "BOOLEAN" },
        ],
    },

    {
        name: "quiz_attempts",
        category: "Assessments",
        columns: [
            { name: "attempt_id", type: "INT UNSIGNED", key: "PK" },
            { name: "quiz_id", type: "INT UNSIGNED", key: "FK" },
            { name: "student_id", type: "INT UNSIGNED", key: "FK" },
            { name: "start_time", type: "TIMESTAMP" },
            { name: "end_time", type: "TIMESTAMP" },
            { name: "score", type: "DECIMAL(6,2)" },
            { name: "status", type: "ENUM" },
        ],
    },
    {
        name: "quiz_answers",
        category: "Assessments",
        columns: [
            { name: "answer_id", type: "INT UNSIGNED", key: "PK" },
            { name: "attempt_id", type: "INT UNSIGNED", key: "FK" },
            { name: "question_id", type: "INT UNSIGNED", key: "FK" },
            { name: "selected_option_id", type: "INT UNSIGNED", key: "FK" },
            { name: "answer_text", type: "TEXT" },
            { name: "is_correct", type: "BOOLEAN" },
        ],
    },
    {
        name: "announcements",
        category: "Communication",
        columns: [
            { name: "announcement_id", type: "INT UNSIGNED", key: "PK" },
            { name: "created_by", type: "INT UNSIGNED", key: "FK" },
            { name: "title", type: "VARCHAR(150)" },
            { name: "content", type: "TEXT" },
            { name: "target_audience", type: "ENUM" },
            { name: "course_id", type: "INT UNSIGNED", key: "FK" },
            { name: "department_id", type: "INT UNSIGNED", key: "FK" },
            { name: "status", type: "ENUM" },
            { name: "created_at", type: "TIMESTAMP" },
        ],
    },
];

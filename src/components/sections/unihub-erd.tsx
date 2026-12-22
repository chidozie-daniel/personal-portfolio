"use client";
import { useState } from "react";
import { tables, type DatabaseTable } from "@/data/unihub-tables";

const foreignKeyTargets: Record<string, string> = {
    user_id: "users",
    program_id: "programs",
    department_id: "departments",
    course_id: "courses",
    lecturer_id: "lecturers",
    student_id: "students",
    session_id: "class_sessions",
    module_id: "learning_modules",
    uploaded_by: "users",
    assignment_id: "assignments",
    quiz_id: "quizzes",
    question_id: "quiz_questions",
    attempt_id: "quiz_attempts",
    selected_option_id: "quiz_options",
    created_by: "users",
    head_of_department: "lecturers",
};

const tablePositions: Record<string, { x: number; y: number }> = {
    users: { x: 20, y: 70 },
    students: { x: 20, y: 220 },
    lecturers: { x: 20, y: 370 },
    departments: { x: 20, y: 520 },
    programs: { x: 20, y: 670 },
    courses: { x: 225, y: 70 },
    course_lecturers: { x: 225, y: 220 },
    enrollments: { x: 225, y: 370 },
    class_sessions: { x: 430, y: 70 },
    attendance: { x: 430, y: 220 },
    grades: { x: 430, y: 370 },
    learning_modules: { x: 635, y: 70 },
    learning_resources: { x: 635, y: 220 },
    learning_progress: { x: 635, y: 370 },
    assignments: { x: 840, y: 70 },
    submissions: { x: 840, y: 182 },
    quizzes: { x: 840, y: 294 },
    quiz_questions: { x: 840, y: 406 },
    quiz_options: { x: 840, y: 518 },
    quiz_attempts: { x: 840, y: 630 },
    quiz_answers: { x: 840, y: 742 },
    announcements: { x: 1045, y: 220 },
};

const columnHeadings = [
    { label: "Academic Structure", x: 20 },
    { label: "Course Management", x: 225 },
    { label: "Academic Tracking", x: 430 },
    { label: "Learning Resources", x: 635 },
    { label: "Assessments", x: 840 },
    { label: "Communication", x: 1045 },
];

const relationships = tables.flatMap((table) =>
    table.columns.flatMap((column) => {
        const target = foreignKeyTargets[column.name];
        const isForeignKey = column.key?.split(",").some((key) => key.trim() === "FK");

        return isForeignKey && target
            ? [{ source: table.name, target }]
            : [];
    }),
);

function RelationshipMap() {
    const nodeWidth = 166;
    const nodeHeight = 58;

    return (
        <div className="overflow-x-auto rounded-xl border border-border bg-card p-4">
            <svg
                aria-label="Map of relationships between UniHub database tables"
                className="h-auto min-w-[1230px]"
                role="img"
                viewBox="0 0 1230 830"
            >
                <title>UniHub database relationship map</title>
                <desc>
                    The 23 database tables grouped by category and connected by their foreign keys.
                </desc>

                {relationships.map((relationship, index) => {
                    const source = tablePositions[relationship.source];
                    const target = tablePositions[relationship.target];

                    if (!source || !target) {
                        return null;
                    }

                    const sourceOnLeft = source.x < target.x;
                    const startX = source.x + (sourceOnLeft ? nodeWidth : 0);
                    const endX = target.x + (sourceOnLeft ? 0 : nodeWidth);
                    const startY = source.y + nodeHeight / 2;
                    const endY = target.y + nodeHeight / 2;
                    const controlX = (startX + endX) / 2;

                    return (
                        <path
                            key={`${relationship.source}-${relationship.target}-${index}`}
                            d={`M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`}
                            fill="none"
                            opacity="0.35"
                            stroke="var(--muted-foreground)"
                            strokeWidth="1.5"
                        />
                    );
                })}

                {columnHeadings.map((heading) => (
                    <text
                        key={heading.label}
                        fill="var(--muted-foreground)"
                        fontSize="11"
                        fontWeight="600"
                        letterSpacing="0.5"
                        x={heading.x}
                        y="30"
                    >
                        {heading.label}
                    </text>
                ))}

                {tables.map((table) => {
                    const position = tablePositions[table.name];

                    if (!position) {
                        return null;
                    }

                    return (
                        <g key={table.name}>
                            <rect
                                fill="var(--card)"
                                height={nodeHeight}
                                rx="9"
                                stroke="var(--border)"
                                width={nodeWidth}
                                x={position.x}
                                y={position.y}
                            />
                            <circle
                                cx={position.x + 14}
                                cy={position.y + 20}
                                fill="var(--primary)"
                                r="3.5"
                            />
                            <text
                                fill="var(--foreground)"
                                fontFamily="monospace"
                                fontSize="12"
                                fontWeight="600"
                                x={position.x + 24}
                                y={position.y + 24}
                            >
                                {table.name}
                            </text>
                            <text
                                fill="var(--muted-foreground)"
                                fontSize="10"
                                x={position.x + 14}
                                y={position.y + 44}
                            >
                                {table.category}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

function TableCard({ table }: { table: DatabaseTable }) {
    return (
        <article className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="border-b border-border bg-muted/40 px-4 py-3">
                <h3 className="font-mono text-sm font-semibold">
                    {table.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                    {table.category}
                </p>
            </div>

            <div className="divide-y divide-border">
                {table.columns.map((column) => (
                    <div
                        key={column.name}
                        className="flex items-center justify-between gap-3 px-4 py-2.5"
                    >
                        <span className="font-mono text-xs">
                            {column.name}
                        </span>

                        <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                                {column.type}
                            </span>

                            {column.key && (
                                <div className="flex gap-1">
                                    {column.key.split(",").map((key) => (
                                        <span
                                            key={key}
                                            className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                                        >
                                            {key.trim()}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </article>
    );
}

export function UniHubERD() {
    const categories = [
        "All",
        ...Array.from(new Set(tables.map((table) => table.category))),
    ];
    const [activeCategory, setActiveCategory] = useState("All");
    const filteredTables =
        activeCategory === "All"
            ? tables
            : tables.filter((table) => table.category === activeCategory);

    return (
        <section className="space-y-6">
            <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Database Architecture
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    Entity Relationship Diagram
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                    Explore the 23 tables that structure UniHub&apos;s relational database.
                </p>
            </div>

            <RelationshipMap />

            <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${activeCategory === category
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredTables.map((table) => (
                    <TableCard key={table.name} table={table} />
                ))}
            </div>
        </section>
    );
}

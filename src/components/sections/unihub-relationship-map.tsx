
"use client";

import { useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  MiniMap,
  Position,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { tables, type DatabaseColumn } from "@/data/unihub-tables";

type TableNodeData = {
  label: string;
  category: string;
  columns: DatabaseColumn[];
  isSelected?: boolean;
  isConnected?: boolean;
};

type TableNode = Node<TableNodeData, "table">;
type GroupNode = Node<{ label: string; count: number }, "group">;
type DiagramNode = TableNode | GroupNode;

type TableGroup = {
  id: string;
  label: string;
  position: { x: number; y: number };
  width: number;
  height: number;
  tableNames: string[];
};

const groups: TableGroup[] = [
  {
    id: "academic-structure",
    label: "Academic Structure",
    position: { x: 0, y: 0 },
    width: 650,
    height: 1300,
    tableNames: ["users", "departments", "programs", "students", "student_profiles", "lecturers"],
  },
  {
    id: "course-management",
    label: "Course Management",
    position: { x: 740, y: 0 },
    width: 650,
    height: 850,
    tableNames: ["courses", "course_lecturers", "enrollments"],
  },
  {
    id: "academic-tracking",
    label: "Academic Tracking",
    position: { x: 1480, y: 0 },
    width: 650,
    height: 850,
    tableNames: ["class_sessions", "attendance", "grades"],
  },
  {
    id: "learning-resources",
    label: "Learning Resources",
    position: { x: 0, y: 1220 },
    width: 650,
    height: 850,
    tableNames: ["learning_modules", "learning_resources", "learning_progress"],
  },
  {
    id: "assessments-communication",
    label: "Assessments and Communication",
    position: { x: 740, y: 1020 },
    width: 1000,
    height: 1650,
    tableNames: [
      "assignments",
      "submissions",
      "quizzes",
      "quiz_questions",
      "quiz_options",
      "quiz_attempts",
      "quiz_answers",
      "announcements",
    ],
  },
];

const tablePositions: Record<string, { x: number; y: number }> = {
  users: { x: 20, y: 80 },
  students: { x: 340, y: 80 },
  student_profiles: { x: 20, y: 540 },
  lecturers: { x: 340, y: 540 },
  departments: { x: 20, y: 880 },
  programs: { x: 340, y: 880 },
  courses: { x: 20, y: 80 },
  course_lecturers: { x: 340, y: 80 },
  enrollments: { x: 20, y: 500 },
  class_sessions: { x: 20, y: 80 },
  attendance: { x: 340, y: 80 },
  grades: { x: 20, y: 500 },
  learning_modules: { x: 20, y: 80 },
  learning_resources: { x: 340, y: 80 },
  learning_progress: { x: 20, y: 500 },
  assignments: { x: 20, y: 80 },
  submissions: { x: 350, y: 80 },
  quizzes: { x: 680, y: 80 },
  quiz_questions: { x: 20, y: 600 },
  quiz_options: { x: 350, y: 600 },
  quiz_attempts: { x: 680, y: 600 },
  quiz_answers: { x: 20, y: 1120 },
  announcements: { x: 350, y: 1120 },
};

function GroupNodeCard({ data }: NodeProps<GroupNode>) {
  return (
    <div className="h-full w-full rounded-2xl border border-primary/20 bg-primary/[0.03] p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold tracking-wide text-primary">
          {data.label}
        </h3>
        <span className="rounded-full border border-primary/20 bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
          {data.count} tables
        </span>
      </div>
    </div>
  );
}

function TableNodeCard({ data }: NodeProps<TableNode>) {
  return (
    <div
      className={`min-w-64 overflow-hidden rounded-xl border bg-card transition-[border-color,box-shadow] ${
        data.isSelected
          ? "border-primary shadow-xl ring-2 ring-primary/30"
          : data.isConnected
            ? "border-primary/50 shadow-lg"
            : "border-border shadow-lg"
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!h-2 !w-2 !border-2 !border-background !bg-primary"
      />

      <div className="border-b border-border bg-muted/50 px-4 py-3">
        <h3 className="font-mono text-sm font-semibold">
          {data.label}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {data.category}
        </p>
      </div>

      <div className="divide-y divide-border">
        {data.columns.map((column) => (
          <div
            key={column.name}
            className="flex items-center justify-between gap-3 px-3 py-2"
          >
            <span className="font-mono text-xs">
              {column.name}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground">
                {column.type}
              </span>

              {column.key && (
                <span className="font-mono text-[10px] text-primary">
                  {column.key}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-2 !w-2 !border-2 !border-background !bg-primary"
      />
    </div>
  );
}

const initialNodes: DiagramNode[] = [
  ...groups.map((group) => ({
    id: group.id,
    type: "group" as const,
    position: group.position,
    style: { width: group.width, height: group.height, zIndex: -1 },
    draggable: false,
    selectable: false,
    connectable: false,
    data: { label: group.label, count: group.tableNames.length },
  })),
  ...tables.map((table) => {
    const group = groups.find((candidate) => candidate.tableNames.includes(table.name));
    const position = tablePositions[table.name];

    if (!group || !position) {
      throw new Error(`Missing relationship map layout for table "${table.name}"`);
    }

    return {
      id: table.name,
      type: "table" as const,
      position: {
        x: group.position.x + position.x,
        y: group.position.y + position.y,
      },
      style: { width: 290 },
      data: {
        label: table.name,
        category: table.category,
        columns: table.columns,
      },
    };
  }),
];

const nodeTypes = {
  table: TableNodeCard,
  group: GroupNodeCard,
};

const initialEdges: Edge[] = [
  { id: "users-students", source: "users", target: "students", label: "1 : 0..1" },
  { id: "users-lecturers", source: "users", target: "lecturers", label: "1 : 0..1" },
  { id: "users-departments", source: "users", target: "departments", label: "1 : many" },
  { id: "departments-programs", source: "departments", target: "programs", label: "1 : many" },
  { id: "departments-lecturers", source: "departments", target: "lecturers", label: "1 : many" },
  { id: "departments-courses", source: "departments", target: "courses", label: "1 : many" },
  { id: "programs-students", source: "programs", target: "students", label: "1 : many" },
  { id: "students-profiles", source: "students", target: "student_profiles", label: "1 : 0..1" },
  { id: "courses-course-lecturers", source: "courses", target: "course_lecturers", label: "1 : many" },
  { id: "lecturers-course-lecturers", source: "lecturers", target: "course_lecturers", label: "1 : many" },
  { id: "students-enrollments", source: "students", target: "enrollments", label: "1 : many" },
  { id: "courses-enrollments", source: "courses", target: "enrollments", label: "1 : many" },
  { id: "courses-sessions", source: "courses", target: "class_sessions", label: "1 : many" },
  { id: "lecturers-sessions", source: "lecturers", target: "class_sessions", label: "1 : many" },
  { id: "students-attendance", source: "students", target: "attendance", label: "1 : many" },
  { id: "courses-attendance", source: "courses", target: "attendance", label: "1 : many" },
  { id: "sessions-attendance", source: "class_sessions", target: "attendance", label: "1 : many" },
  { id: "students-grades", source: "students", target: "grades", label: "1 : many" },
  { id: "courses-grades", source: "courses", target: "grades", label: "1 : many" },
  { id: "courses-modules", source: "courses", target: "learning_modules", label: "1 : many" },
  { id: "modules-resources", source: "learning_modules", target: "learning_resources", label: "1 : many" },
  { id: "lecturers-resources", source: "lecturers", target: "learning_resources", label: "1 : many" },
  { id: "students-progress", source: "students", target: "learning_progress", label: "1 : many" },
  { id: "courses-progress", source: "courses", target: "learning_progress", label: "1 : many" },
  { id: "courses-assignments", source: "courses", target: "assignments", label: "1 : many" },
  { id: "lecturers-assignments", source: "lecturers", target: "assignments", label: "1 : many" },
  { id: "assignments-submissions", source: "assignments", target: "submissions", label: "1 : many" },
  { id: "students-submissions", source: "students", target: "submissions", label: "1 : many" },
  { id: "courses-quizzes", source: "courses", target: "quizzes", label: "1 : many" },
  { id: "lecturers-quizzes", source: "lecturers", target: "quizzes", label: "1 : many" },
  { id: "quizzes-questions", source: "quizzes", target: "quiz_questions", label: "1 : many" },
  { id: "questions-options", source: "quiz_questions", target: "quiz_options", label: "1 : many" },
  { id: "quizzes-attempts", source: "quizzes", target: "quiz_attempts", label: "1 : many" },
  { id: "students-attempts", source: "students", target: "quiz_attempts", label: "1 : many" },
  { id: "attempts-answers", source: "quiz_attempts", target: "quiz_answers", label: "1 : many" },
  { id: "questions-answers", source: "quiz_questions", target: "quiz_answers", label: "1 : many" },
  { id: "options-answers", source: "quiz_options", target: "quiz_answers", label: "0..1 : many" },
  { id: "users-announcements", source: "users", target: "announcements", label: "1 : many" },
  { id: "courses-announcements", source: "courses", target: "announcements", label: "0..1 : many" },
  { id: "departments-announcements", source: "departments", target: "announcements", label: "0..1 : many" },
];

export function UniHubRelationshipMap() {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const connectedTableIds = new Set(
    initialEdges.flatMap((edge) => {
      if (edge.source === selectedTableId) return [edge.target];
      if (edge.target === selectedTableId) return [edge.source];
      return [];
    }),
  );
  const nodes = initialNodes.map((node) => {
    if (node.type !== "table") {
      return node;
    }

    const isSelected = node.id === selectedTableId;
    const isConnected = connectedTableIds.has(node.id);
    const isDimmed = selectedTableId !== null && !isSelected && !isConnected;

    return {
      ...node,
      style: {
        ...node.style,
        opacity: isDimmed ? 0.2 : 1,
        transition: "opacity 180ms ease",
      },
      data: { ...node.data, isSelected, isConnected },
    };
  });
  const edges = initialEdges.map((edge) => {
    const isConnected =
      selectedTableId !== null &&
      (edge.source === selectedTableId || edge.target === selectedTableId);

    return {
      ...edge,
      style: {
        ...edge.style,
        stroke: isConnected ? "var(--primary)" : "var(--muted-foreground)",
        strokeWidth: isConnected ? 2.5 : 1.5,
        opacity: selectedTableId === null ? 0.65 : isConnected ? 1 : 0.1,
        transition: "opacity 180ms ease, stroke 180ms ease",
      },
      labelStyle: {
        ...edge.labelStyle,
        fill: "var(--foreground)",
        opacity: selectedTableId === null ? 1 : isConnected ? 1 : 0.12,
      },
      labelBgStyle: {
        ...edge.labelBgStyle,
        fill: "var(--background)",
        fillOpacity: isConnected ? 0.95 : 0.75,
      },
    };
  });

  return (
    <div className="h-[750px] w-full overflow-hidden rounded-xl border border-border bg-background">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => {
          if (node.type !== "table") return;
          setSelectedTableId((current) => (current === node.id ? null : node.id));
        }}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={1.5}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

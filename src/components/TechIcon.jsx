import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMysql,
  SiSqlite,
  SiN8N,
  SiGit,
  SiGithub,
  SiBootstrap,
} from 'react-icons/si';
import { DiVisualstudio } from 'react-icons/di';
import {
  Database,
  Table2,
  Layers,
  Gauge,
  FileSpreadsheet,
  Sparkles,
  SlidersHorizontal,
  SearchCode,
  TrendingUp,
  BarChart3,
  Workflow,
  Boxes,
  Puzzle,
  Terminal,
  Code2,
} from 'lucide-react';

const ICON_MAP = {
  html5: { Icon: SiHtml5, accent: true },
  css3: { Icon: SiCss, accent: true },
  javascript: { Icon: SiJavascript, accent: false },
  react: { Icon: SiReact, accent: true },
  bootstrap: { Icon: SiBootstrap, accent: true },
  nodejs: { Icon: SiNodedotjs, accent: true },
  express: { Icon: SiExpress, accent: false },
  python: { Icon: SiPython, accent: false },
  sql: { Icon: Database, accent: true },
  mysql: { Icon: SiMysql, accent: true },
  sqlite: { Icon: SiSqlite, accent: true },
  relational: { Icon: Table2, accent: true },
  normalization: { Icon: Layers, accent: true },
  indexing: { Icon: Gauge, accent: true },
  excel: { Icon: FileSpreadsheet, accent: false },
  cleaning: { Icon: SlidersHorizontal, accent: true },
  manipulation: { Icon: Code2, accent: true },
  eda: { Icon: SearchCode, accent: false },
  statistics: { Icon: TrendingUp, accent: true },
  visualization: { Icon: BarChart3, accent: false },
  genai: { Icon: Sparkles, accent: true },
  n8n: { Icon: SiN8N, accent: false },
  automation: { Icon: Workflow, accent: true },
  oop: { Icon: Boxes, accent: true },
  problemSolving: { Icon: Puzzle, accent: false },
  fundamentals: { Icon: Terminal, accent: false },
  git: { Icon: SiGit, accent: true },
  github: { Icon: SiGithub, accent: false },
  vscode: { Icon: DiVisualstudio, accent: true },
};

export default function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  const entry = ICON_MAP[iconKey] || { Icon: Code2, accent: true };
  const { Icon, accent } = entry;
  return (
    <Icon
      className={`${className} shrink-0 ${
        accent ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
      }`}
      aria-hidden="true"
    />
  );
}

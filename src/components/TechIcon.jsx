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
  html5: { Icon: SiHtml5, color: 'text-[#647D91]' },
  css3: { Icon: SiCss, color: 'text-[#647D91]' },
  javascript: { Icon: SiJavascript, color: 'text-[#252A30]' },
  react: { Icon: SiReact, color: 'text-[#647D91]' },
  bootstrap: { Icon: SiBootstrap, color: 'text-[#647D91]' },
  nodejs: { Icon: SiNodedotjs, color: 'text-[#647D91]' },
  express: { Icon: SiExpress, color: 'text-[#252A30]' },
  python: { Icon: SiPython, color: 'text-[#252A30]' },
  sql: { Icon: Database, color: 'text-[#647D91]' },
  mysql: { Icon: SiMysql, color: 'text-[#647D91]' },
  sqlite: { Icon: SiSqlite, color: 'text-[#647D91]' },
  relational: { Icon: Table2, color: 'text-[#647D91]' },
  normalization: { Icon: Layers, color: 'text-[#647D91]' },
  indexing: { Icon: Gauge, color: 'text-[#647D91]' },
  excel: { Icon: FileSpreadsheet, color: 'text-[#252A30]' },
  cleaning: { Icon: SlidersHorizontal, color: 'text-[#647D91]' },
  manipulation: { Icon: Code2, color: 'text-[#647D91]' },
  eda: { Icon: SearchCode, color: 'text-[#252A30]' },
  statistics: { Icon: TrendingUp, color: 'text-[#647D91]' },
  visualization: { Icon: BarChart3, color: 'text-[#252A30]' },
  genai: { Icon: Sparkles, color: 'text-[#647D91]' },
  n8n: { Icon: SiN8N, color: 'text-[#252A30]' },
  automation: { Icon: Workflow, color: 'text-[#647D91]' },
  oop: { Icon: Boxes, color: 'text-[#647D91]' },
  problemSolving: { Icon: Puzzle, color: 'text-[#252A30]' },
  fundamentals: { Icon: Terminal, color: 'text-[#252A30]' },
  git: { Icon: SiGit, color: 'text-[#647D91]' },
  github: { Icon: SiGithub, color: 'text-[#252A30]' },
  vscode: { Icon: DiVisualstudio, color: 'text-[#647D91]' },
};

export default function TechIcon({ iconKey, className = 'w-5 h-5' }) {
  const entry = ICON_MAP[iconKey] || { Icon: Code2, color: 'text-[#647D91]' };
  const { Icon, color } = entry;
  return <Icon className={`${className} ${color} shrink-0`} aria-hidden="true" />;
}

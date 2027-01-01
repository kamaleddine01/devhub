// Registre d'icônes : les données référencent les icônes par leur nom,
// ce qui permet de stocker matières et ressources en JSON plus tard.
import {
  Binary, Terminal, Boxes, Layout, Server, Database, Braces, ShieldCheck, Cpu, PenLine, BookOpenText,
  Globe, Users, Lightbulb, Code2, Languages, FileText, FolderOpen, NotebookPen, BookOpen, PencilRuler,
  GraduationCap, LayoutGrid, Info, Mail, Home, Circle, Briefcase, Layers,
} from 'lucide-react';

const MAP = { Binary, Terminal, Boxes, Layout, Server, Database, Braces, ShieldCheck, Cpu, PenLine, BookOpenText, Globe, Users, Lightbulb, Code2, Languages, FileText, FolderOpen, NotebookPen, BookOpen, PencilRuler, GraduationCap, LayoutGrid, Info, Mail, Home, Briefcase, Layers };

export default function Icon({ name, ...props }) {
  const C = MAP[name] || Circle;
  return <C aria-hidden="true" {...props} />;
}

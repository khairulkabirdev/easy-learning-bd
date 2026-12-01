import { SECOND_PAPER_PRACTICE_SECTIONS, secondPaperSectionAssignmentKind, type BlockAssignmentKind } from "@/app/admin/content/content-types";
import Link from "next/link";
import {
  ArrowRight,
  Braces,
  CaseUpper,
  FilePenLine,
  FileQuestion,
  Link2,
  ListRestart,
  MessageSquareQuote,
  Rows3,
  SpellCheck2,
  TextCursorInput,
} from "lucide-react";

const ICONS = { "gap-filling": TextCursorInput, "substitution-table": Rows3, "right-form-of-verb": SpellCheck2, narration: MessageSquareQuote, "changing-sentence": ListRestart, "punctuation-and-capitalization": CaseUpper, preposition: FilePenLine, "suffix-and-prefix": Braces, "parts-of-speech": SpellCheck2, "tag-question": FileQuestion, connector: Link2 };
const TYPES = SECOND_PAPER_PRACTICE_SECTIONS.map(section => ({ ...section, icon: ICONS[section.slug] }));

export function EnglishSecondPaperTypeGrid({
  classId,
  subjectId,
  assignedKinds,
  hrefBase,
}: {
  classId?: string;
  subjectId: string;
  assignedKinds?: BlockAssignmentKind[] | null;
  hrefBase?: string;
}) {
  const baseHref = hrefBase ?? `/admin/content/class/${classId}/subject/${subjectId}`;
  const enabled = TYPES.filter(item => assignedKinds == null || assignedKinds.some(kind => kind === secondPaperSectionAssignmentKind(item.slug)));
  const disabled = TYPES.filter(item => !enabled.includes(item));
  return (
    <div className="space-y-4">
      {enabled.length === 0 ? <p className="rounded-lg border p-4 text-sm text-muted-foreground">No sections assigned. Update assignments in Block Manager.</p> : null}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {enabled.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.slug}
            href={`${baseHref}/${item.slug}`}
            className="group flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-background p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 dark:hover:border-primary/50 dark:hover:shadow-primary/20"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 text-primary dark:border-primary/30 dark:bg-primary/10">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{item.title}</div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end text-primary/70">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        );
      })}
    </div>
    {disabled.length > 0 ? <details className="rounded-lg border p-4 text-sm">
      <summary className="cursor-pointer font-medium">Unassigned sections ({disabled.length}) — existing content</summary>
      <p className="mt-2 text-muted-foreground">Existing records remain accessible for editing. New blocks require assignment.</p>
      <div className="mt-3 flex flex-wrap gap-3">{disabled.map(item => <Link key={item.slug} className="text-primary underline underline-offset-4" href={`${baseHref}/${item.slug}`}>{item.title}</Link>)}</div>
    </details> : null}
    </div>
  );
}

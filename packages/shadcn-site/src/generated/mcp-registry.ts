/* eslint-disable perfectionist/sort-imports */
/**
 * AUTO-GENERATED FILE — DO NOT EDIT.
 *
 * This registry is produced by @internal/mcp from the `mcp.ts` files that live
 * next to each component. To change it, edit those `mcp.ts` files (or add a new
 * one when you add a component) and re-run the generator:
 *
 *   pnpm run mcp:generate
 */
import { meta as CellRowMeta0 } from '../mcp/cell-row/mcp';
import { meta as CentredBoardMeta1 } from '../mcp/centred-board/mcp';
import { meta as ClassNamesMeta2 } from '../mcp/class-names/mcp';
import { meta as ClosingBoardMeta3 } from '../mcp/closing-board/mcp';
import { meta as ClosingRowMeta4 } from '../mcp/closing-row/mcp';
import { meta as DottedBoardMeta5 } from '../mcp/dotted-board/mcp';
import { meta as NumberCircleMeta6 } from '../mcp/number-circle/mcp';
import { meta as PageTopMeta7 } from '../mcp/page-top/mcp';
import { meta as QuestionListMeta8 } from '../mcp/question-list/mcp';
import { meta as RuledFrameMeta9 } from '../mcp/ruled-frame/mcp';
import { meta as SectionGapMeta10 } from '../mcp/section-gap/mcp';
import { meta as SectionHeadMeta11 } from '../mcp/section-head/mcp';
import { meta as SectionTagMeta12 } from '../mcp/section-tag/mcp';
import { meta as SiteFooterMeta13 } from '../mcp/site-footer/mcp';
import { meta as SiteHeaderMeta14 } from '../mcp/site-header/mcp';
import { meta as SiteHeroMeta15 } from '../mcp/site-hero/mcp';
import { meta as SiteShellMeta16 } from '../mcp/site-shell/mcp';
import { meta as SmallCellsMeta17 } from '../mcp/small-cells/mcp';
import { meta as SplitRowMeta18 } from '../mcp/split-row/mcp';

function withHtmlElementNote<
  TComponent extends { htmlElement?: string; notes?: readonly string[] },
>(comp: TComponent): TComponent & { notes: readonly string[] } {
  const htmlNote =
    comp.htmlElement != null && comp.htmlElement.length > 0
      ? `Also supports all standard props of a native <${comp.htmlElement}> element (onClick, disabled, className, style, type, aria-*, data-*, etc.).`
      : '';

  return {
    ...comp,
    notes:
      htmlNote.length > 0 ? [...(comp.notes ?? []), htmlNote] : [...(comp.notes ?? [])],
  };
}

// prettier-ignore
/** Generated component metadata map keyed by public component name. */
export const mcpRegistry = {
  "CellRow": withHtmlElementNote(CellRowMeta0),
  "CentredBoard": withHtmlElementNote(CentredBoardMeta1),
  "ClassNames": withHtmlElementNote(ClassNamesMeta2),
  "ClosingBoard": withHtmlElementNote(ClosingBoardMeta3),
  "ClosingRow": withHtmlElementNote(ClosingRowMeta4),
  "DottedBoard": withHtmlElementNote(DottedBoardMeta5),
  "NumberCircle": withHtmlElementNote(NumberCircleMeta6),
  "PageTop": withHtmlElementNote(PageTopMeta7),
  "QuestionList": withHtmlElementNote(QuestionListMeta8),
  "RuledFrame": withHtmlElementNote(RuledFrameMeta9),
  "SectionGap": withHtmlElementNote(SectionGapMeta10),
  "SectionHead": withHtmlElementNote(SectionHeadMeta11),
  "SectionTag": withHtmlElementNote(SectionTagMeta12),
  "SiteFooter": withHtmlElementNote(SiteFooterMeta13),
  "SiteHeader": withHtmlElementNote(SiteHeaderMeta14),
  "SiteHero": withHtmlElementNote(SiteHeroMeta15),
  "SiteShell": withHtmlElementNote(SiteShellMeta16),
  "SmallCells": withHtmlElementNote(SmallCellsMeta17),
  "SplitRow": withHtmlElementNote(SplitRowMeta18),
} as const;

/** Type of the generated component metadata registry. */
export type McpRegistry = typeof mcpRegistry;

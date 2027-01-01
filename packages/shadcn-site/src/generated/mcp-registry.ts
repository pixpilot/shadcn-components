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
import { meta as BehindPageMenuMeta0 } from '../mcp/behind-page-menu/mcp';
import { meta as CardMenuMeta1 } from '../mcp/card-menu/mcp';
import { meta as CellRowMeta2 } from '../mcp/cell-row/mcp';
import { meta as CentredBoardMeta3 } from '../mcp/centred-board/mcp';
import { meta as ClassNamesMeta4 } from '../mcp/class-names/mcp';
import { meta as ClosingBoardMeta5 } from '../mcp/closing-board/mcp';
import { meta as ClosingRowMeta6 } from '../mcp/closing-row/mcp';
import { meta as DottedBoardMeta7 } from '../mcp/dotted-board/mcp';
import { meta as DrawerMenuMeta8 } from '../mcp/drawer-menu/mcp';
import { meta as FullScreenMenuMeta9 } from '../mcp/full-screen-menu/mcp';
import { meta as GridMenuMeta10 } from '../mcp/grid-menu/mcp';
import { meta as MenuScreenMeta11 } from '../mcp/menu-screen/mcp';
import { meta as NumberCircleMeta12 } from '../mcp/number-circle/mcp';
import { meta as PageTopMeta13 } from '../mcp/page-top/mcp';
import { meta as QuestionListMeta14 } from '../mcp/question-list/mcp';
import { meta as RuledFrameMeta15 } from '../mcp/ruled-frame/mcp';
import { meta as SectionGapMeta16 } from '../mcp/section-gap/mcp';
import { meta as SectionHeadMeta17 } from '../mcp/section-head/mcp';
import { meta as SectionTagMeta18 } from '../mcp/section-tag/mcp';
import { meta as SheetMenuMeta19 } from '../mcp/sheet-menu/mcp';
import { meta as SiteFooterMeta20 } from '../mcp/site-footer/mcp';
import { meta as SiteHeaderMeta21 } from '../mcp/site-header/mcp';
import { meta as SiteHeaderLinksMeta22 } from '../mcp/site-header-links/mcp';
import { meta as SiteHeroMeta23 } from '../mcp/site-hero/mcp';
import { meta as SiteShellMeta24 } from '../mcp/site-shell/mcp';
import { meta as SmallCellsMeta25 } from '../mcp/small-cells/mcp';
import { meta as SplitRowMeta26 } from '../mcp/split-row/mcp';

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
  "BehindPageMenu": withHtmlElementNote(BehindPageMenuMeta0),
  "CardMenu": withHtmlElementNote(CardMenuMeta1),
  "CellRow": withHtmlElementNote(CellRowMeta2),
  "CentredBoard": withHtmlElementNote(CentredBoardMeta3),
  "ClassNames": withHtmlElementNote(ClassNamesMeta4),
  "ClosingBoard": withHtmlElementNote(ClosingBoardMeta5),
  "ClosingRow": withHtmlElementNote(ClosingRowMeta6),
  "DottedBoard": withHtmlElementNote(DottedBoardMeta7),
  "DrawerMenu": withHtmlElementNote(DrawerMenuMeta8),
  "FullScreenMenu": withHtmlElementNote(FullScreenMenuMeta9),
  "GridMenu": withHtmlElementNote(GridMenuMeta10),
  "MenuScreen": withHtmlElementNote(MenuScreenMeta11),
  "NumberCircle": withHtmlElementNote(NumberCircleMeta12),
  "PageTop": withHtmlElementNote(PageTopMeta13),
  "QuestionList": withHtmlElementNote(QuestionListMeta14),
  "RuledFrame": withHtmlElementNote(RuledFrameMeta15),
  "SectionGap": withHtmlElementNote(SectionGapMeta16),
  "SectionHead": withHtmlElementNote(SectionHeadMeta17),
  "SectionTag": withHtmlElementNote(SectionTagMeta18),
  "SheetMenu": withHtmlElementNote(SheetMenuMeta19),
  "SiteFooter": withHtmlElementNote(SiteFooterMeta20),
  "SiteHeader": withHtmlElementNote(SiteHeaderMeta21),
  "SiteHeaderLinks": withHtmlElementNote(SiteHeaderLinksMeta22),
  "SiteHero": withHtmlElementNote(SiteHeroMeta23),
  "SiteShell": withHtmlElementNote(SiteShellMeta24),
  "SmallCells": withHtmlElementNote(SmallCellsMeta25),
  "SplitRow": withHtmlElementNote(SplitRowMeta26),
} as const;

/** Type of the generated component metadata registry. */
export type McpRegistry = typeof mcpRegistry;

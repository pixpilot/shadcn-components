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
import { meta as DashboardMeta0 } from '../mcp/dashboard/mcp';
import { meta as DashboardCardMeta1 } from '../mcp/dashboard-card/mcp';
import { meta as DashboardLogoMeta2 } from '../mcp/dashboard-logo/mcp';
import { meta as DashboardNavigationButtonsMeta3 } from '../mcp/dashboard-navigation/mcp';
import { meta as DashboardPageContentMeta4 } from '../mcp/dashboard-page-content/mcp';
import { meta as DashboardPageHeaderMeta5 } from '../mcp/dashboard-page-header/mcp';
import { meta as DashboardSidebarMeta6 } from '../mcp/dashboard-sidebar/mcp';
import { meta as DashboardSidebarUserMeta7 } from '../mcp/dashboard-sidebar-user/mcp';
import { meta as DashboardUserMenuMeta8 } from '../mcp/dashboard-user-menu/mcp';
import { meta as DashboardUserMenuItemMeta9 } from '../mcp/dashboard-user-menu-item/mcp';
import { meta as DashboardUserMenuRowMeta10 } from '../mcp/dashboard-user-menu-row/mcp';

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
  "Dashboard": withHtmlElementNote(DashboardMeta0),
  "DashboardCard": withHtmlElementNote(DashboardCardMeta1),
  "DashboardLogo": withHtmlElementNote(DashboardLogoMeta2),
  "DashboardNavigationButtons": withHtmlElementNote(DashboardNavigationButtonsMeta3),
  "DashboardPageContent": withHtmlElementNote(DashboardPageContentMeta4),
  "DashboardPageHeader": withHtmlElementNote(DashboardPageHeaderMeta5),
  "DashboardSidebar": withHtmlElementNote(DashboardSidebarMeta6),
  "DashboardSidebarUser": withHtmlElementNote(DashboardSidebarUserMeta7),
  "DashboardUserMenu": withHtmlElementNote(DashboardUserMenuMeta8),
  "DashboardUserMenuItem": withHtmlElementNote(DashboardUserMenuItemMeta9),
  "DashboardUserMenuRow": withHtmlElementNote(DashboardUserMenuRowMeta10),
} as const;

/** Type of the generated component metadata registry. */
export type McpRegistry = typeof mcpRegistry;

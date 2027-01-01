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
import { meta as DashboardMobileBarMeta3 } from '../mcp/dashboard-mobile-bar/mcp';
import { meta as DashboardNavigationButtonsMeta4 } from '../mcp/dashboard-navigation/mcp';
import { meta as DashboardPageContentMeta5 } from '../mcp/dashboard-page-content/mcp';
import { meta as DashboardPageHeaderMeta6 } from '../mcp/dashboard-page-header/mcp';
import { meta as DashboardSidebarMeta7 } from '../mcp/dashboard-sidebar/mcp';
import { meta as DashboardSidebarUserMeta8 } from '../mcp/dashboard-sidebar-user/mcp';
import { meta as DashboardUserMenuMeta9 } from '../mcp/dashboard-user-menu/mcp';
import { meta as DashboardUserMenuItemMeta10 } from '../mcp/dashboard-user-menu-item/mcp';
import { meta as DashboardUserMenuRowMeta11 } from '../mcp/dashboard-user-menu-row/mcp';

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
  "DashboardMobileBar": withHtmlElementNote(DashboardMobileBarMeta3),
  "DashboardNavigationButtons": withHtmlElementNote(DashboardNavigationButtonsMeta4),
  "DashboardPageContent": withHtmlElementNote(DashboardPageContentMeta5),
  "DashboardPageHeader": withHtmlElementNote(DashboardPageHeaderMeta6),
  "DashboardSidebar": withHtmlElementNote(DashboardSidebarMeta7),
  "DashboardSidebarUser": withHtmlElementNote(DashboardSidebarUserMeta8),
  "DashboardUserMenu": withHtmlElementNote(DashboardUserMenuMeta9),
  "DashboardUserMenuItem": withHtmlElementNote(DashboardUserMenuItemMeta10),
  "DashboardUserMenuRow": withHtmlElementNote(DashboardUserMenuRowMeta11),
} as const;

/** Type of the generated component metadata registry. */
export type McpRegistry = typeof mcpRegistry;

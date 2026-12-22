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
import { meta as AbsoluteFillMeta0 } from '../absolute-fill/mcp';
import { meta as AlertMeta1 } from '../alert/mcp';
import { meta as AvatarUploadMeta2 } from '../avatar-upload/mcp';
import { meta as BrandLogoMeta3 } from '../logo/mcp';
import { meta as ButtonMeta4 } from '../button/mcp';
import { meta as ButtonExtendedMeta5 } from '../button-extended/mcp';
import { meta as ButtonGroupMeta6 } from '../button-group/mcp';
import { meta as CardMeta7 } from '../card/mcp';
import { meta as CircleLoaderMeta8 } from '../circle-loader/mcp';
import { meta as CloseButtonAbsoluteMeta9 } from '../close-button-absolute/mcp';
import { meta as CloseButtonRoundedMeta10 } from '../close-button-rounded/mcp';
import { meta as CollapsibleGroupMeta11 } from '../collapsible-group/mcp';
import { meta as ColorPickerMeta12 } from '../ColorPicker/mcp';
import { meta as ColorPickerBaseMeta13 } from '../ColorPickerBase/mcp';
import { meta as ColorSelectMeta14 } from '../color-select/mcp';
import { meta as ComboboxMeta15 } from '../combobox/mcp';
import { meta as ConfirmationDialogMeta16 } from '../confirmation-dialog/mcp';
import { meta as ContentCardMeta17 } from '../content-card/mcp';
import { meta as DatePickerMeta18 } from '../date-picker/mcp';
import { meta as DialogMeta19 } from '../dialog/mcp';
import { meta as DrawerMeta20 } from '../drawer/mcp';
import { meta as FileUploadMeta21 } from '../file-upload/mcp';
import { meta as FileUploadInlineMeta22 } from '../file-upload-inline/mcp';
import { meta as FileUploadRootMeta23 } from '../file-upload-root/mcp';
import { meta as IconPickerMeta24 } from '../icon-selector/mcp';
import { meta as IconToggleMeta25 } from '../icon-toggle/mcp';
import { meta as InputMeta26 } from '../input/mcp';
import { meta as LayoutMeta27 } from '../layout/mcp';
import { meta as LoadingOverlayMeta28 } from '../loading-overlay/mcp';
import { meta as OverlayProviderMeta29 } from '../overlay-provider/mcp';
import { meta as PaginationMeta30 } from '../pagination/mcp';
import { meta as PopoverMeta31 } from '../popover/mcp';
import { meta as RatingMeta32 } from '../rating/mcp';
import { meta as registerDialogMeta33 } from '../dialog-registry/mcp';
import { meta as registerDrawerMeta34 } from '../drawer-registry/mcp';
import { meta as RichTextEditorMeta35 } from '../rich-text-editor/mcp';
import { meta as ScaledPreviewMeta36 } from '../scaled-preview/mcp';
import { meta as SegmentedControlMeta37 } from '../segmented-control/mcp';
import { meta as SelectMeta38 } from '../select/mcp';
import { meta as ShakeStylesMeta39 } from '../shake-styles/mcp';
import { meta as SliderMeta40 } from '../slider/mcp';
import { meta as TabsMeta41 } from '../tabs/mcp';
import { meta as TagsInputMeta42 } from '../tags-input/mcp';
import { meta as ThemeModeToggleButtonMeta43 } from '../theme-toggle/mcp';
import { meta as ThemeProviderMeta44 } from '../theme-provider/mcp';
import { meta as ToastMeta45 } from '../toast/mcp';
import { meta as ToggleButtonMeta46 } from '../toggle-button/mcp';
import { meta as ToggleGroupMeta47 } from '../toggle-group/mcp';
import { meta as TooltipMeta48 } from '../tooltip/mcp';
import { meta as TypeToConfirmDialogMeta49 } from '../type-to-confirm-dialog/mcp';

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
  "AbsoluteFill": withHtmlElementNote(AbsoluteFillMeta0),
  "Alert": withHtmlElementNote(AlertMeta1),
  "AvatarUpload": withHtmlElementNote(AvatarUploadMeta2),
  "BrandLogo": withHtmlElementNote(BrandLogoMeta3),
  "Button": withHtmlElementNote(ButtonMeta4),
  "ButtonExtended": withHtmlElementNote(ButtonExtendedMeta5),
  "ButtonGroup": withHtmlElementNote(ButtonGroupMeta6),
  "Card": withHtmlElementNote(CardMeta7),
  "CircleLoader": withHtmlElementNote(CircleLoaderMeta8),
  "CloseButtonAbsolute": withHtmlElementNote(CloseButtonAbsoluteMeta9),
  "CloseButtonRounded": withHtmlElementNote(CloseButtonRoundedMeta10),
  "CollapsibleGroup": withHtmlElementNote(CollapsibleGroupMeta11),
  "ColorPicker": withHtmlElementNote(ColorPickerMeta12),
  "ColorPickerBase": withHtmlElementNote(ColorPickerBaseMeta13),
  "ColorSelect": withHtmlElementNote(ColorSelectMeta14),
  "Combobox": withHtmlElementNote(ComboboxMeta15),
  "ConfirmationDialog": withHtmlElementNote(ConfirmationDialogMeta16),
  "ContentCard": withHtmlElementNote(ContentCardMeta17),
  "DatePicker": withHtmlElementNote(DatePickerMeta18),
  "Dialog": withHtmlElementNote(DialogMeta19),
  "Drawer": withHtmlElementNote(DrawerMeta20),
  "FileUpload": withHtmlElementNote(FileUploadMeta21),
  "FileUploadInline": withHtmlElementNote(FileUploadInlineMeta22),
  "FileUploadRoot": withHtmlElementNote(FileUploadRootMeta23),
  "IconPicker": withHtmlElementNote(IconPickerMeta24),
  "IconToggle": withHtmlElementNote(IconToggleMeta25),
  "Input": withHtmlElementNote(InputMeta26),
  "Layout": withHtmlElementNote(LayoutMeta27),
  "LoadingOverlay": withHtmlElementNote(LoadingOverlayMeta28),
  "OverlayProvider": withHtmlElementNote(OverlayProviderMeta29),
  "Pagination": withHtmlElementNote(PaginationMeta30),
  "Popover": withHtmlElementNote(PopoverMeta31),
  "Rating": withHtmlElementNote(RatingMeta32),
  "registerDialog": withHtmlElementNote(registerDialogMeta33),
  "registerDrawer": withHtmlElementNote(registerDrawerMeta34),
  "RichTextEditor": withHtmlElementNote(RichTextEditorMeta35),
  "ScaledPreview": withHtmlElementNote(ScaledPreviewMeta36),
  "SegmentedControl": withHtmlElementNote(SegmentedControlMeta37),
  "Select": withHtmlElementNote(SelectMeta38),
  "ShakeStyles": withHtmlElementNote(ShakeStylesMeta39),
  "Slider": withHtmlElementNote(SliderMeta40),
  "Tabs": withHtmlElementNote(TabsMeta41),
  "TagsInput": withHtmlElementNote(TagsInputMeta42),
  "ThemeModeToggleButton": withHtmlElementNote(ThemeModeToggleButtonMeta43),
  "ThemeProvider": withHtmlElementNote(ThemeProviderMeta44),
  "Toast": withHtmlElementNote(ToastMeta45),
  "ToggleButton": withHtmlElementNote(ToggleButtonMeta46),
  "ToggleGroup": withHtmlElementNote(ToggleGroupMeta47),
  "Tooltip": withHtmlElementNote(TooltipMeta48),
  "TypeToConfirmDialog": withHtmlElementNote(TypeToConfirmDialogMeta49),
} as const;

/** Type of the generated component metadata registry. */
export type McpRegistry = typeof mcpRegistry;

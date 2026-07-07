import { SerendieSymbolChevronRight } from "@serendie/symbols";
import React, { ComponentProps } from "react";
import { cx, RecipeVariantProps, sva } from "../../../styled-system/css";

export const BreadcrumbsStyle = sva({
  slots: ["root", "list", "item", "link", "current", "separator"],
  base: {
    root: {
      display: "flex",
      alignItems: "center",
    },
    list: {
      display: "flex",
      alignItems: "center",
      gap: "sd.system.dimension.spacing.twoExtraSmall",
      margin: 0,
      padding: 0,
      listStyle: "none",
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "sd.system.dimension.spacing.extraSmall",
    },
    link: {
      textStyle: "sd.system.typography.label.large_compact",
      color: "sd.system.color.component.onSurfaceVariant",
      textDecoration: "none",
      cursor: "pointer",
      _expanded: {
        textStyle: "sd.system.typography.label.large_expanded",
      },
      _hover: {
        textDecoration: "underline",
      },
      _focusVisible: {
        outline: "1px solid",
        outlineColor: "sd.system.color.component.outline",
      },
    },
    current: {
      textStyle: "sd.system.typography.label.large_compact",
      color: "sd.system.color.component.onSurface",
      _expanded: {
        textStyle: "sd.system.typography.label.large_expanded",
      },
    },
    // Single fixed-size container shared by every divider type (dot / slash /
    // arrow) so the row height never changes between variants. The chevron SVG
    // scales to fill this box rather than dictating a taller row.
    separator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      width: "20px",
      height: "20px",
      textStyle: "sd.system.typography.label.large_compact",
      color: "sd.reference.color.scale.gray.400",
      textAlign: "center",
      "& svg": {
        width: "100%",
        height: "100%",
      },
      _expanded: {
        textStyle: "sd.system.typography.label.large_expanded",
      },
    },
  },
  variants: {
    dividerType: {
      dot: {},
      slash: {},
      arrow: {},
    },
  },
  defaultVariants: {
    dividerType: "dot",
  },
});

export type BreadcrumbsItem = {
  /** Visible label for the breadcrumb. */
  label: string;
  /** Optional href. Omit for the current (last) item, which renders as plain text. */
  href?: string;
  /**
   * Click handler for the crumb's link. Fires on the internal anchor, so
   * consumers can intercept navigation for client-side routing or analytics
   * (e.g. call `event.preventDefault()` and route with a SPA router).
   * Not applied to the current (last) item, which is non-interactive.
   */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

export type BreadcrumbsProps = Omit<ComponentProps<"nav">, "children"> &
  RecipeVariantProps<typeof BreadcrumbsStyle> & {
    items: BreadcrumbsItem[];
    /** Accessible label for the navigation landmark. */
    "aria-label"?: string;
    className?: string;
  };

export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  (
    {
      items,
      dividerType = "dot",
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const styles = BreadcrumbsStyle({ dividerType });

    const renderSeparator = (key: string) => (
      <li key={key} className={styles.separator} aria-hidden="true">
        {dividerType === "arrow" ? (
          <SerendieSymbolChevronRight />
        ) : dividerType === "slash" ? (
          "/"
        ) : (
          "•"
        )}
      </li>
    );

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel ?? "Breadcrumb"}
        className={cx(styles.root, className)}
        {...props}
      >
        <ol className={styles.list}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <React.Fragment key={`${item.label}-${index}`}>
                <li className={styles.item}>
                  {isLast || !item.href ? (
                    <span
                      className={styles.current}
                      aria-current={isLast ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  ) : (
                    <a
                      className={styles.link}
                      href={item.href}
                      onClick={item.onClick}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
                {!isLast && renderSeparator(`separator-${index}`)}
              </React.Fragment>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumbs.displayName = "Breadcrumbs";

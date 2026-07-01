import { SerendieSymbolChevronRight } from "@serendie/symbols";
import React, { ComponentProps } from "react";
import { cx, RecipeVariantProps, sva } from "../../../styled-system/css";

export const BreadcrumbsStyle = sva({
  slots: ["root", "list", "item", "link", "current", "separator", "icon"],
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
    separator: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textStyle: "sd.system.typography.label.large_compact",
      color: "sd.reference.color.scale.gray.400",
      textAlign: "center",
      width: "20px",
      _expanded: {
        textStyle: "sd.system.typography.label.large_expanded",
      },
    },
    icon: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "sd.reference.color.scale.gray.400",
      "& svg": {
        width: "24px",
        height: "24px",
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

    const renderSeparator = (key: string) => {
      if (dividerType === "arrow") {
        return (
          <li key={key} className={styles.icon} aria-hidden="true">
            <SerendieSymbolChevronRight />
          </li>
        );
      }
      return (
        <li key={key} className={styles.separator} aria-hidden="true">
          {dividerType === "slash" ? "/" : "•"}
        </li>
      );
    };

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
                    <a className={styles.link} href={item.href}>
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

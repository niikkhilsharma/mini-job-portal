import type { ReactNode } from "react";

export type CardProps = {
  title: ReactNode;
  description: string;
  media?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Card({
  title,
  description,
  media,
  action,
  children,
  footer,
  className,
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface text-foreground shadow-sm ${className ?? ""}`}
    >
      <div className="flex items-start justify-between gap-4 px-6 pt-6">
        <div className="flex min-w-0 items-start gap-3">
          {media ? <div className="shrink-0">{media}</div> : null}
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-none text-foreground">
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-muted">{description}</p>
          </div>
        </div>
        {action ? (
          <div className="ml-auto flex shrink-0 items-center gap-2">{action}</div>
        ) : null}
      </div>
      <div className="px-6 py-4 text-sm text-foreground">{children}</div>
      {footer ? (
        <div className="flex items-center gap-3 border-t border-border px-6 py-4 text-sm text-muted">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

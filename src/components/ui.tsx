import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "line" | "quiet";
type BtnProps = { variant?: Variant; size?: "sm" | "md"; className?: string; children: ReactNode } &
  ({ href: string; external?: boolean } | ({ href?: undefined } & ComponentProps<"button">));

export function Button(props: BtnProps) {
  const { variant = "solid", size = "md", className = "", children } = props;
  const cls = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;
  if (props.href !== undefined) {
    return props.external
      ? <a className={cls} href={props.href} target="_blank" rel="noopener noreferrer">{children}</a>
      : <Link className={cls} href={props.href}>{children}</Link>;
  }
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props as ComponentProps<"button"> & BtnProps;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}

export const Tag = ({ children, mono }: { children: ReactNode; mono?: boolean }) =>
  <span className={`chip ${mono ? "chip-mono" : ""}`}>{children}</span>;

export type ProjectStatus = "active" | "updating" | "discontinued";
const statusLabel: Record<ProjectStatus, string> = { active: "Active", updating: "Updating", discontinued: "Discontinued" };
export const Status = ({ s }: { s: ProjectStatus }) => <span className="status" data-s={s}>{statusLabel[s]}</span>;

export const Version = ({ v }: { v: string }) => <span className="chip chip-mono">v{v}</span>;

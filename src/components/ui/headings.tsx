import { cn } from '@/lib/utils';
import { ComponentProps, ReactNode } from 'react';

type Props = ComponentProps<"h1"> & {
    children: ReactNode
    className?: string
}
type Props1 = ComponentProps<"h2"> & {
    children: ReactNode
    className?: string
}
type Props2 = ComponentProps<"span"> & {
    children: ReactNode
    className?: string
}
type Props3 = ComponentProps<"p"> & {
    children: ReactNode
    className?: string
}

export function PageHeading({ children, className, ...rest }: Props) {
    return (
        <h1
            className={cn("lg:text-5xl md:text-4xl text-3xl leading-tight antialiased text-center", className)}
            {...rest}
        >
            {children}
        </h1>
    )
}

/** Section heading: an h2, or the page's h1 when `as="h1"` (e.g. when the section is the whole page). */
export function Heading({ children, className, as = "h2", ...rest }: Props1 & { as?: "h1" | "h2" }) {
    const Tag = as
    return (
        <Tag
            className={cn("font-semibold lg:text-4xl text-3xl leading-tight antialiased text-zinc-900", className)}
            {...rest}
        >
            {children}
        </Tag>
    )
}

export function SubHeading({ children, className, ...rest }: Props2) {
    return (
        <span
            className={cn("inline-block text-sm leading-tight antialiased text-zinc-700", className)}
            {...rest}
        >
            {children}
        </span>
    )
}

export function Content({ children, className, ...rest }: Props3) {
    return (
        <p
            className={cn("inline-block text-sm antialiased leading-tight", className)}
            {...rest}
        >
            {children}
        </p>
    )
}

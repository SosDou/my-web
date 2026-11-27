import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-[var(--ds-gap-icon-text)] rounded-[var(--ds-button-radius)] border border-transparent bg-clip-padding text-[length:var(--ds-text-body-sm-size)] leading-[var(--ds-text-body-sm-line)] font-medium whitespace-nowrap transition-colors duration-[var(--ds-motion-fast)] outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[var(--ds-button-primary-background)] text-[color:var(--ds-button-foreground)] hover:bg-[var(--ds-button-primary-background-hover)] disabled:bg-[var(--ds-button-disabled-background)] disabled:text-[color:var(--ds-button-disabled-foreground)] disabled:opacity-100",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-[var(--ds-button-secondary-background)] text-[color:var(--ds-button-foreground)] hover:bg-[var(--ds-button-secondary-background-hover)] disabled:bg-[var(--ds-button-disabled-background)] disabled:text-[color:var(--ds-button-disabled-foreground)] disabled:opacity-100 aria-expanded:bg-[var(--ds-button-secondary-background)] aria-expanded:text-[color:var(--ds-button-foreground)]",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-link underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-[var(--ds-button-height)] px-[var(--ds-button-padding-inline)]",
        xs: "h-[var(--ds-button-height-xs)] gap-1 px-2 text-[length:var(--ds-text-caption-size)] leading-[var(--ds-text-caption-line)] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-[var(--ds-button-height-sm)] px-[var(--ds-button-padding-inline)] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-[var(--ds-button-height-lg)] px-4",
        icon: "size-[var(--ds-button-height)]",
        "icon-xs":
          "size-[var(--ds-button-height-xs)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-[var(--ds-button-height-sm)]",
        "icon-lg": "size-[var(--ds-button-height-lg)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

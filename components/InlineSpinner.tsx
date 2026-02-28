import React from 'react'
import { cn } from "@/lib/utils"
import { Loader2Icon } from "lucide-react"

type LoaderProps = React.ComponentProps<typeof Loader2Icon>

function InlineSpinner({ className, ...props }: LoaderProps) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export default InlineSpinner

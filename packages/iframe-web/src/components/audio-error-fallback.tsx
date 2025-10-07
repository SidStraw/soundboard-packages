

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw } from "lucide-react"

interface AudioErrorFallbackProps {
  error: string
  onRetry: () => void
}

export function AudioErrorFallback({ error, onRetry }: AudioErrorFallbackProps) {
  return (
    <Alert className="max-w-md mx-auto">
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>{error}</span>
        <Button variant="outline" size="sm" onClick={onRetry} className="ml-2">
          <RefreshCw className="h-3 w-3 mr-1" />
          重試
        </Button>
      </AlertDescription>
    </Alert>
  )
}

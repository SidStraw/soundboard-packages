

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from "lucide-react"

export function DemoNotice() {
  return (
    <Alert className="mb-6">
      <Info className="h-4 w-4" />
      <AlertDescription>
        <strong>示範模式：</strong>
        此為音效板展示版本，使用程式生成的音調作為示範。在實際部署時，請替換為真實的音訊檔案。
      </AlertDescription>
    </Alert>
  )
}

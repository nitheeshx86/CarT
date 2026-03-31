import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Copy, Download } from "lucide-react";
import { toast } from "sonner";
import type { ParamsConfig } from "@/lib/params-schema";

interface JsonPreviewProps {
  params: ParamsConfig;
  hasErrors: boolean;
}

export function JsonPreview({ params, hasErrors }: JsonPreviewProps) {
  const json = JSON.stringify(params, null, 2);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(json);
    toast.success("Copied to clipboard");
  };

  const download = () => {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "params.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded params.json");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium text-foreground">params.json</span>
          <span className="text-xs text-muted-foreground">— Live Preview</span>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={copyToClipboard} className="gap-1.5 text-xs">
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>
          <Button
            size="sm"
            onClick={download}
            disabled={hasErrors}
            className="gap-1.5 text-xs"
          >
            <Download className="h-3.5 w-3.5" /> Download
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <pre className="p-4 text-sm font-mono leading-relaxed text-foreground/90 whitespace-pre">
          {json}
        </pre>
      </ScrollArea>
    </div>
  );
}

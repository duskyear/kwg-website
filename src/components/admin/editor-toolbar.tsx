import { Button } from "@/components/ui/button";

export function EditorToolbar({
  onPreview,
  onSaveDraft,
  onPublish,
}: {
  onPreview?: () => void;
  onSaveDraft?: () => void;
  onPublish?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-[#d7e4dd] bg-white px-4 py-3 shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
      <Button type="button" variant="ghost" onClick={onPreview}>
        Preview
      </Button>
      <div className="ml-auto flex gap-3">
        <Button type="button" variant="ghost" onClick={onSaveDraft}>
          Save draft
        </Button>
        <Button type="button" variant="primary" onClick={onPublish}>
          Publish
        </Button>
      </div>
    </div>
  );
}

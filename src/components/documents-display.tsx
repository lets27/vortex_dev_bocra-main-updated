import type { LegislationDocument } from "@/lib/data";
import { LegislationDocumentCard } from "@/components/legislation-document-card";

type DocumentsDisplayProps = {
  documents: LegislationDocument[];
  compact?: boolean;
  showMetadataOverlay?: boolean;
};

export function DocumentsDisplay({
  documents,
  compact = false,
  showMetadataOverlay = true,
}: DocumentsDisplayProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {documents.map((document) => (
        <LegislationDocumentCard
          key={document.id}
          document={document}
          compact={compact}
          showMetadataOverlay={showMetadataOverlay}
        />
      ))}
    </div>
  );
}

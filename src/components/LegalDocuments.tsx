import { useState } from "react";
import { Scales } from "@phosphor-icons/react";
import Markdown from "./Markdown";
import Modal from "./Modal";
import privacyPolicy from "../../docs/privacy-policy.md?raw";
import termsConditions from "../../docs/terms-conditions.md?raw";
import license from "../../LICENSE?raw";
import { Button, type ButtonVariant } from "./Button";

type LegalDocument = "privacy" | "terms" | "license";
type LegalLinkVariant = Extract<
  ButtonVariant,
  "link-accent" | "link-muted" | "link-light" | "link-dark"
>;

type LegalDocumentsProps = {
  size?: "xs" | "sm";
  linkVariant?: LegalLinkVariant;
};

type LegalDocumentLinksProps = {
  size: "xs" | "sm";
  variant: LegalLinkVariant;
  onSelect: (document: LegalDocument) => void;
};

function documentTitle(document: LegalDocument) {
  return document === "privacy"
    ? "Privacy policy"
    : document === "terms"
      ? "Terms and conditions"
      : "BSD 3-Clause License";
}

function documentText(document: LegalDocument) {
  return document === "privacy" ? privacyPolicy : document === "terms" ? termsConditions : license;
}

export function LegalDocumentLinks({ size, variant, onSelect }: LegalDocumentLinksProps) {
  const linkSize = size === "xs" ? "text-xs" : "text-sm";

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      <Button variant={variant} className={linkSize} onClick={() => onSelect("privacy")}>
        Privacy policy
      </Button>
      <Button variant={variant} className={linkSize} onClick={() => onSelect("terms")}>
        Terms and conditions
      </Button>
      <Button
        variant={variant}
        className={`${linkSize} inline-flex items-center gap-1.5`}
        onClick={() => onSelect("license")}
      >
        <Scales size={16} weight="duotone" aria-hidden="true" />
        BSD 3-Clause License
      </Button>
    </div>
  );
}

export function LegalDocumentModal({
  document,
  onClose,
  onSelect,
}: {
  document: LegalDocument;
  onClose: () => void;
  onSelect: (document: LegalDocument) => void;
}) {
  return (
    <Modal id="legal-document" title={documentTitle(document)} onClose={onClose}>
      <article
        className="rounded-xl border-2 border-outline bg-surface p-4 sm:p-6"
        onClick={(event) => {
          const link = (event.target as HTMLElement).closest("a");
          const href = link?.getAttribute("href");
          if (href?.endsWith("privacy-policy.md")) {
            event.preventDefault();
            onSelect("privacy");
          } else if (href?.endsWith("terms-conditions.md")) {
            event.preventDefault();
            onSelect("terms");
          }
        }}
      >
        <Markdown text={documentText(document)} fullWidth />
      </article>
    </Modal>
  );
}

export default function LegalDocuments({
  size = "sm",
  linkVariant = "link-muted",
}: LegalDocumentsProps) {
  const [document, setDocument] = useState<LegalDocument | null>(null);

  return (
    <>
      <LegalDocumentLinks size={size} variant={linkVariant} onSelect={setDocument} />
      {document && (
        <LegalDocumentModal
          document={document}
          onClose={() => setDocument(null)}
          onSelect={setDocument}
        />
      )}
    </>
  );
}

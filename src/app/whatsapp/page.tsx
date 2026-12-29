import { WhatsAppDashboard } from "@/components/WhatsAppDashboard";

const TEMPLATES = [
  {
    "id": "passed",
    "title": "10/10 Design Approved",
    "trigger": "Score Reaches 10",
    "enabled": true,
    "message": "Hi {customerName}, your artwork checked by {shopName} passed 10/10 QA and is approved for printing!"
  },
  {
    "id": "issues",
    "title": "Spelling / Date Warning",
    "trigger": "Issues Found",
    "enabled": true,
    "message": "Heads up from {shopName}! We caught {issueCount} typo/date issue(s) before printing. Please review & approve."
  },
  {
    "id": "autoreply",
    "title": "Pre-Flight Auto-Reply",
    "trigger": "Inbound Message",
    "enabled": true,
    "message": "Hi! Send your poster/flyer text to {shopName} for offline English & Malayalam spelling and date checks."
  }
];

export default function WhatsAppPage() {
  return (
    <WhatsAppDashboard
      appKey="eaziqa"
      appName="EaziQA"
      defaultShopName="Printdoctor studio"
      defaultTemplates={TEMPLATES}
    />
  );
}

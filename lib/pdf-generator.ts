import { jsPDF } from "jspdf";

export function generateResumePDF() {
  const doc = new jsPDF();

  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, 210, 297, "F");
  doc.setTextColor(245, 166, 35);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("Rojal Bajracharya", 20, 28);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.text("AI Marketing Consultant & Web Designer", 20, 40);

  doc.setTextColor(160, 160, 160);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Kathmandu, Nepal | hello@byrojal.com", 20, 50);

  doc.setTextColor(245, 166, 35);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Profile", 20, 70);

  doc.setTextColor(230, 230, 230);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(
    "AI marketing consultant focused on SEO, content strategy, web design, and practical AI-powered growth systems for businesses.",
    20,
    82,
    { maxWidth: 170 }
  );

  doc.setTextColor(245, 166, 35);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Core Skills", 20, 108);

  doc.setTextColor(230, 230, 230);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  ["AI Marketing", "SEO Optimization", "Content Strategy", "Web Design", "Social Media"].forEach((skill, index) => {
    doc.text(`• ${skill}`, 24, 122 + index * 9);
  });

  doc.save("Rojal-Bajracharya-Resume.pdf");
}


import { jsPDF } from "jspdf";
import { PDF_LAYOUT } from "./pdfStyles.ts";

function drawPageFooter(
  doc: jsPDF,
  pageWidth: number,
  pageHeight: number,
  margin: number,
  ID: number | string,
  collection: string,
): void {
  const { footer, colors } = PDF_LAYOUT;
  const footerY = pageHeight - footer.bottomOffset;
  const label = "For more songs: ";

  const url = `https://thiucham.github.io/Webapp/app/${collection}/AllList/${ID}/`;

  doc.setDrawColor(225);
  doc.setLineWidth(0.2);
  doc.line(
    margin,
    footerY - footer.dividerOffset,
    pageWidth - margin,
    footerY - footer.dividerOffset,
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(PDF_LAYOUT.typography.footer.fontSize);
  doc.setTextColor(...colors.footer);
  doc.text(label, margin, footerY);

  const labelWidth = doc.getTextWidth(label);

  doc.setTextColor(37, 99, 235);
  doc.textWithLink(url, margin + labelWidth, footerY, { url });
}

export function buildSongsPdfFile(
  songs: any,
  collection: string,
  groupName: string = "Shortlisted",
): File | null {
  if (!Array.isArray(songs) || songs.length === 0) {
    console.warn("buildSongsPdfFile: Expected a non-empty array of songs.");
    return null;
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // --------------------------------------------------
  // Page dimensions and layout
  // --------------------------------------------------

  const {
    margin,
    topMargin,
    bottomMargin,
    typography,
    spacing,
    colors,
    musicPanel,
  } = PDF_LAYOUT;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const maxTextWidth = pageWidth - margin * 2;
  const bottomLimit = pageHeight - bottomMargin;

  songs.forEach((song: any, songIndex: number) => {
    if (songIndex > 0) {
      doc.addPage();
    }

    let y = topMargin;

    const { Header = {}, Lyrics = {}, Category = "" } = song;
    const { ID, Title, Key, Time, Translation } = Header;

    // --------------------------------------------------
    // 1. Song ID and Category
    // --------------------------------------------------

    const metadataText = [
      ID != null ? `#${ID}` : "",
      Category ? `Category: ${Category}` : "",
    ]
      .filter(Boolean)
      .join("   |   ");

    if (metadataText) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(typography.metadata.fontSize);
      doc.setTextColor(...colors.metadata);

      doc.text(metadataText, margin, y);
      y += 11;
    }

    // --------------------------------------------------
    // 2. Song Title
    // --------------------------------------------------

    doc.setFont("helvetica", "bold");
    doc.setFontSize(typography.title.fontSize);
    doc.setTextColor(...colors.title);

    const titleLines = doc.splitTextToSize(
      String(Title || "Untitled Song"),
      maxTextWidth,
    );

    doc.text(titleLines, margin, y);

    y += titleLines.length * typography.title.lineHeight + spacing.titleBottom;

    // --------------------------------------------------
    // 3. Translation
    // --------------------------------------------------

    if (Translation) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(typography.translation.fontSize);
      doc.setTextColor(...colors.translation);

      const translationLines = doc.splitTextToSize(
        String(Translation),
        maxTextWidth,
      );

      doc.text(translationLines, margin, y);

      y +=
        translationLines.length * typography.translation.lineHeight +
        spacing.translationBottom;
    }

    // --------------------------------------------------
    // 4. Key and Time Signature
    // --------------------------------------------------

    const musicInfo = [
      Time ? `Time: ${Time}` : "",
      Key ? `Key: ${Key}` : "",
    ]
      .filter(Boolean)
      .join("     •     ");

    if (musicInfo) {
      doc.setFillColor(...colors.musicBackground);

      doc.roundedRect(
        margin,
        y - 5,
        maxTextWidth,
        musicPanel.height,
        musicPanel.radius,
        musicPanel.radius,
        "F",
      );

      doc.setFont("helvetica", "bold");
      doc.setFontSize(typography.music.fontSize);
      doc.setTextColor(55, 55, 55);

      doc.text(
        musicInfo,
        margin + musicPanel.textX,
        y + musicPanel.textY,
      );

      y += musicPanel.height + spacing.musicBottom;
    }

    // --------------------------------------------------
    // 5. Divider
    // --------------------------------------------------

    doc.setDrawColor(...colors.divider);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);

    y += spacing.lyricsTop;

    // --------------------------------------------------
    // Page break helper
    // --------------------------------------------------

    const startNewLyricPage = () => {
      drawPageFooter(doc, pageWidth, pageHeight, margin, ID, collection);

      doc.addPage();
      y = topMargin;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(typography.metadata.fontSize);
      doc.setTextColor(...colors.translation);

      doc.text(
        `${ID != null ? `#${ID} ` : ""}${Title || "Untitled Song"} (continued)`,
        margin,
        y,
      );

      y += spacing.continuationTop;
    };

    // --------------------------------------------------
    // 6. Lyrics
    // --------------------------------------------------

    const verses = Object.values(Lyrics);

    verses.forEach((verse) => {
      const verseText = String(verse ?? "").trim();

      if (!verseText) return;

      const verseParts = verseText.split("\n");
      const firstLine = verseParts[0]?.trim() || "";

      const isVerseHeading = /^--\s*V\d+\s*--$/i.test(firstLine);
      const isChorusHeading = /^\(?\s*chorus\s*\)?$/i.test(firstLine);

      let bodyText = verseText;

      // Verse / Chorus heading
      if (isVerseHeading || isChorusHeading) {
        if (
          y + typography.heading.lineHeight + typography.lyrics.lineHeight >
          bottomLimit
        ) {
          startNewLyricPage();
        }

        const cleanLabel = isChorusHeading
          ? "CHORUS"
          : firstLine.replace(/^--\s*|\s*--$/g, "").toUpperCase();

        doc.setFont("helvetica", "bold");
        doc.setFontSize(typography.heading.fontSize);
        doc.setTextColor(...colors.heading);

        doc.text(cleanLabel, margin, y);

        y += typography.heading.lineHeight;
        bodyText = verseParts.slice(1).join("\n").trim();
      }

      if (!bodyText.trim()) {
        y += spacing.verseGap;
        return;
      }

      // Main lyric text
      doc.setFont("helvetica", "normal");
      doc.setFontSize(typography.lyrics.fontSize);
      doc.setTextColor(...colors.lyrics);

      const lines = doc.splitTextToSize(bodyText, maxTextWidth);

      lines.forEach((line: string) => {
        if (y + typography.lyrics.lineHeight > bottomLimit) {
          startNewLyricPage();

          doc.setFont("helvetica", "normal");
          doc.setFontSize(typography.lyrics.fontSize);
          doc.setTextColor(...colors.lyrics);
        }

        doc.text(line, margin, y);
        y += typography.lyrics.lineHeight;
      });

      y += spacing.verseGap;
    });

    // --------------------------------------------------
    // 7. Final footer
    // --------------------------------------------------

    drawPageFooter(doc, pageWidth, pageHeight, margin, ID, collection);
  });

  // --------------------------------------------------
  // 8. Filename
  // --------------------------------------------------

  const fileName =
    songs.length === 1
      ? `${songs[0].Header?.ID ?? "item"}.${(
          songs[0].Header?.Title || "song"
        )
          .replace(/ /g, "_")
          .slice(0, 12)}${
          songs[0].Header?.Title?.length > 12 ? "..." : ""
        } (${collection}).pdf`
      : `${songs.length}_${groupName} (${collection}).pdf`;

  // --------------------------------------------------
  // 9. Generate PDF File
  // --------------------------------------------------

  const pdfBlob = doc.output("blob");

  return new File([pdfBlob], fileName, {
    type: "application/pdf",
  });
}

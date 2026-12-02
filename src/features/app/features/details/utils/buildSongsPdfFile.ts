
import { jsPDF } from "jspdf";

function drawPageFooter(
  doc: jsPDF,
  pageWidth: number,
  pageHeight: number,
  margin: number,
  ID: number | string,
  collection: string,
): void {
  const footerY = pageHeight - 12;
  const label = "For more songs: ";

  const url = `https://thiucham.github.io/Webapp/app/${collection}/AllList/${ID}/`;

  // Footer divider
  doc.setDrawColor(225);
  doc.setLineWidth(0.2);
  doc.line(
    margin,
    footerY - 5,
    pageWidth - margin,
    footerY - 5,
  );

  // Footer label
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(130);
  doc.text(label, margin, footerY);

  const labelWidth = doc.getTextWidth(label);

  // Footer link
  doc.setTextColor(37, 99, 235);
  doc.textWithLink(
    url,
    margin + labelWidth,
    footerY,
    { url },
  );
}

export function buildSongsPdfFile(
  songs: any,
  collection: string,
  groupName: string = "Shortlisted",
): File | null {
  if (!Array.isArray(songs) || songs.length === 0) {
    console.warn(
      "buildSongsPdfFile: Expected a non-empty array of songs.",
    );
    return null;
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // --------------------------------------------------
  // Page dimensions
  // --------------------------------------------------

  const margin = 18;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const maxTextWidth = pageWidth - margin * 2;

  const topMargin = 18;
  const bottomLimit = pageHeight - 22;

  // --------------------------------------------------
  // Typography and spacing
  // --------------------------------------------------

  const titleFontSize = 24;
  const titleLineHeight = 11;

  const translationFontSize = 14;
  const translationLineHeight = 7.5;

  const musicFontSize = 12;

  // Larger lyrics
  const lyricFontSize = 20;

  // Vertical distance between lyric baselines
  const lyricLineHeight = 10;

  // Verse heading
  const headingFontSize = 14;
  const headingLineHeight = 9;

  // Space after each verse block
  const verseGap = 7;

  songs.forEach((song, songIndex) => {
    // Start each song on a new page
    if (songIndex > 0) {
      doc.addPage();
    }

    let y = topMargin;

    const {
      Header = {},
      Lyrics = {},
      Category = "",
    } = song;

    const {
      ID,
      Title,
      Key,
      Time,
      Translation,
    } = Header;

    // --------------------------------------------------
    // 1. Song ID and Category
    // --------------------------------------------------

    const metadata = [
      ID != null ? `#${ID}` : "",
      Category ? `Category: ${Category}` : "",
    ]
      .filter(Boolean)
      .join("   |   ");

    if (metadata) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(35, 35, 35);

      doc.text(metadata, margin, y);

      // Breathing space before title
      y += 11;
    }

    // --------------------------------------------------
    // 2. Song Title
    // --------------------------------------------------

    doc.setFont("helvetica", "bold");
    doc.setFontSize(titleFontSize);
    doc.setTextColor(32, 32, 32);

    const titleLines = doc.splitTextToSize(
      String(Title || "Untitled Song"),
      maxTextWidth,
    );

    doc.text(titleLines, margin, y);

    y += titleLines.length * titleLineHeight + 3;

    // --------------------------------------------------
    // 3. Translation
    // --------------------------------------------------

    if (Translation) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(translationFontSize);
      doc.setTextColor(115, 115, 115);

      const translationLines = doc.splitTextToSize(
        String(Translation),
        maxTextWidth,
      );

      doc.text(translationLines, margin, y);

      y +=
        translationLines.length * translationLineHeight +
        4;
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
      const stripHeight = 11;

      // Soft background panel
      doc.setFillColor(245, 247, 250);

      doc.roundedRect(
        margin,
        y - 5,
        maxTextWidth,
        stripHeight,
        2,
        2,
        "F",
      );

      // Neutral text
      doc.setFont("helvetica", "bold");
      doc.setFontSize(musicFontSize);
      doc.setTextColor(55, 55, 55);

      doc.text(
        musicInfo,
        margin + 4,
        y + 2,
      );

      y += stripHeight + 6;
    }

    // --------------------------------------------------
    // 5. Divider
    // --------------------------------------------------

    doc.setDrawColor(200, 205, 215);
    doc.setLineWidth(0.4);

    doc.line(
      margin,
      y,
      pageWidth - margin,
      y,
    );

    // Space before lyrics
    y += 11;

    // --------------------------------------------------
    // Page break helper
    // --------------------------------------------------

    const startNewLyricPage = () => {
      drawPageFooter(
        doc,
        pageWidth,
        pageHeight,
        margin,
        ID,
        collection,
      );

      doc.addPage();

      y = topMargin;

      // Continuation label
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(115, 115, 115);

      doc.text(
        `${ID != null ? `#${ID} ` : ""}${Title || "Untitled Song"} (continued)`,
        margin,
        y,
      );

      // Space after continuation label
      y += 12;
    };

    // --------------------------------------------------
    // 6. Lyrics
    // --------------------------------------------------

    const verses = Object.values(Lyrics);

    verses.forEach((verse) => {
      const verseText = String(verse ?? "").trim();

      if (!verseText) {
        return;
      }

      const verseParts = verseText.split("\n");

      const firstLine = verseParts[0]?.trim() || "";

      // Recognize verse headings
      const isVerseHeading =
        /^--\s*V\d+\s*--$/i.test(firstLine);

      // Recognize chorus headings
      const isChorusHeading =
        /^\(?\s*chorus\s*\)?$/i.test(firstLine);

      let bodyText = verseText;

      // --------------------------------------------------
      // Verse / Chorus heading
      // --------------------------------------------------

      if (isVerseHeading || isChorusHeading) {
        if (
          y + headingLineHeight + lyricLineHeight >
          bottomLimit
        ) {
          startNewLyricPage();
        }

        const cleanLabel = isChorusHeading
          ? "CHORUS"
          : firstLine
              .replace(/^--\s*|\s*--$/g, "")
              .toUpperCase();

        doc.setFont("helvetica", "bold");
        doc.setFontSize(headingFontSize);

        // Neutral dark grey heading
        doc.setTextColor(65, 65, 65);

        doc.text(cleanLabel, margin, y);

        // Space after heading
        y += headingLineHeight;

        bodyText = verseParts
          .slice(1)
          .join("\n")
          .trim();
      }

      if (!bodyText.trim()) {
        y += verseGap;
        return;
      }

      // --------------------------------------------------
      // Main lyric text
      // --------------------------------------------------

      doc.setFont("helvetica", "normal");
      doc.setFontSize(lyricFontSize);
      doc.setTextColor(30, 30, 30);

      const lines = doc.splitTextToSize(
        bodyText,
        maxTextWidth,
      );

      // Print line by line
      lines.forEach((line: string) => {
        if (y + lyricLineHeight > bottomLimit) {
          startNewLyricPage();

          // Restore lyric font after page break
          doc.setFont("helvetica", "normal");
          doc.setFontSize(lyricFontSize);
          doc.setTextColor(30, 30, 30);
        }

        doc.text(line, margin, y);

        y += lyricLineHeight;
      });

      // Space between verse blocks
      y += verseGap;
    });

    // --------------------------------------------------
    // 7. Final footer
    // --------------------------------------------------

    drawPageFooter(
      doc,
      pageWidth,
      pageHeight,
      margin,
      ID,
      collection,
    );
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
          songs[0].Header?.Title?.length > 12
            ? "..."
            : ""
        } (${collection}).pdf`
      : `${songs.length}_${groupName} (${collection}).pdf`;

  // --------------------------------------------------
  // 9. Generate PDF File
  // --------------------------------------------------

  const pdfBlob = doc.output("blob");

  return new File(
    [pdfBlob],
    fileName,
    { type: "application/pdf" },
  );
}

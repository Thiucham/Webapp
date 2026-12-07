
export const PDF_LAYOUT = {
  margin: 18,
  topMargin: 18,
  bottomMargin: 22,

  typography: {
    title: {
      fontSize: 24,
      lineHeight: 11,
    },

    translation: {
      fontSize: 14,
      lineHeight: 7.5,
    },

    music: {
      fontSize: 12,
    },

    lyrics: {
      fontSize: 20,
      lineHeight: 10,
    },

    heading: {
      fontSize: 14,
      lineHeight: 9,
    },

    metadata: {
      fontSize: 10,
    },

    footer: {
      fontSize: 9,
    },
  },

  spacing: {
    verseGap: 7,
    titleBottom: 3,
    translationBottom: 4,
    musicBottom: 6,
    lyricsTop: 11,
    continuationTop: 12,
  },

  colors: {
    title: [32, 32, 32],
    translation: [115, 115, 115],
    metadata: [35, 35, 35],
    lyrics: [30, 30, 30],
    heading: [65, 65, 65],
    footer: [130, 130, 130],
    divider: [200, 205, 215],
    musicBackground: [245, 247, 250],
  },

  musicPanel: {
    height: 11,
    radius: 2,
    textX: 4,
    textY: 2,
  },

  footer: {
    bottomOffset: 12,
    dividerOffset: 5,
  },
} as const;

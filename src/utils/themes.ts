/**
 * Month-based theming and palette management
 */

export interface MonthTheme {
  name: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  imageUrl: string;
  imageAlt: string;
}

const MONTH_THEMES: Record<number, MonthTheme> = {
  0: {
    name: "January",
    accentColor: "#0ea5e9", // Sky blue
    backgroundColor: "#f0f9ff",
    textColor: "#0369a1",
    borderColor: "#0284c7",
    imageUrl:
      "https://images.unsplash.com/photo-1736081996661-c358b84f9928?q=80&w=2834&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Snowy mountains landscape",
  },
  1: {
    name: "February",
    accentColor: "#db2777", // Magenta
    backgroundColor: "#fdf2f8",
    textColor: "#be185d",
    borderColor: "#ec4899",
    imageUrl:
      "https://images.unsplash.com/photo-1551020622-9337a10e1ac9?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Frozen winter landscape",
  },
  2: {
    name: "March",
    accentColor: "#16a34a", // Green
    backgroundColor: "#f0fdf4",
    textColor: "#15803d",
    borderColor: "#22c55e",
    imageUrl:
      "https://images.unsplash.com/photo-1585772108910-fe25ae708cd3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Spring flowers blooming",
  },
  3: {
    name: "April",
    accentColor: "#ec4899", // Cherry blossom pink
    backgroundColor: "#fdf2f8",
    textColor: "#be185d",
    borderColor: "#db2777",
    imageUrl:
      "https://images.unsplash.com/photo-1586709599895-27392e1a0a7a?q=80&w=2946&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Cherry blossoms in spring",
  },
  4: {
    name: "May",
    accentColor: "#7c3aed", // Violet
    backgroundColor: "#faf5ff",
    textColor: "#6d28d9",
    borderColor: "#a855f7",
    imageUrl:
      "https://images.unsplash.com/photo-1589177693652-9d20570e086f?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Lush green valley",
  },
  5: {
    name: "June",
    accentColor: "#2563eb", // Blue
    backgroundColor: "#eff6ff",
    textColor: "#1d4ed8",
    borderColor: "#3b82f6",
    imageUrl:
      "https://images.unsplash.com/photo-1530656164472-2c7fc7c907f4?q=80&w=2833&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Early summer landscape",
  },
  6: {
    name: "July",
    accentColor: "#ca8a04", // Amber
    backgroundColor: "#fffbeb",
    textColor: "#a16207",
    borderColor: "#eab308",
    imageUrl:
      "https://images.unsplash.com/photo-1550995866-a6602bfff2f9?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Golden summer sunset",
  },
  7: {
    name: "August",
    accentColor: "#dc2626", // Red
    backgroundColor: "#fef2f2",
    textColor: "#b91c1c",
    borderColor: "#ef4444",
    imageUrl:
      "https://images.unsplash.com/photo-1697177070289-08fc5c449fad?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Warm summer landscape",
  },
  8: {
    name: "September",
    accentColor: "#c2410c", // Orange
    backgroundColor: "#fff7ed",
    textColor: "#92400e",
    borderColor: "#fb923c",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Autumn beginning landscape",
  },
  9: {
    name: "October",
    accentColor: "#ea580c", // Burnt orange
    backgroundColor: "#fff7ed",
    textColor: "#92400e",
    borderColor: "#fb923c",
    imageUrl:
      "https://images.unsplash.com/photo-1696420123748-d1e194b7d50b?q=80&w=2946&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Autumn harvest landscape",
  },
  10: {
    name: "November",
    accentColor: "#8b5cf6", // Purple
    backgroundColor: "#faf5ff",
    textColor: "#6d28d9",
    borderColor: "#a855f7",
    imageUrl:
      "https://images.unsplash.com/photo-1635940603509-a1553d0cfe6e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Autumn foliage trees",
  },
  11: {
    name: "December",
    accentColor: "#059669", // Emerald
    backgroundColor: "#f0fdf4",
    textColor: "#065f46",
    borderColor: "#10b981",
    imageUrl:
      "https://images.unsplash.com/photo-1605571201949-b8b7ac7cadc7?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Winter holiday landscape",
  },
};

export const getThemeForMonth = (month: number): MonthTheme => {
  return MONTH_THEMES[month % 12];
};

export const getThemeColors = (month: number) => {
  const theme = getThemeForMonth(month);
  return {
    accent: theme.accentColor,
    bg: theme.backgroundColor,
    text: theme.textColor,
    border: theme.borderColor,
  };
};

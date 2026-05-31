import { COLORS, GRADIENTS } from '@/constants/colors';

export const chartHelpers = {
  /**
   * Helper to calculate stroke dash properties for SVG circle donut charts.
   */
  calculateDonutSegment(percent, radius = 15.915) {
    const circumference = 2 * Math.PI * radius;
    const filled = (percent / 100) * circumference;
    const unfilled = circumference - filled;
    return {
      strokeDasharray: `${filled} ${unfilled}`,
      strokeDashoffset: circumference / 4 // Offsets to start at 12 o'clock
    };
  },
  
  /**
   * Returns theme gradients and solid colors.
   */
  getThemePalette() {
    return {
      colors: COLORS,
      gradients: GRADIENTS
    };
  }
};

export default {
  install(app) {
    app.config.globalProperties.$chart = chartHelpers;
  }
};

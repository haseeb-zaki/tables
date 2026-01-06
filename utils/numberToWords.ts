// Convert numbers 1-20 to English words for speech synthesis

const numberWords: Record<number, string> = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
  13: "thirteen",
  14: "fourteen",
  15: "fifteen",
  16: "sixteen",
  17: "seventeen",
  18: "eighteen",
  19: "nineteen",
  20: "twenty",
};

// Convert numbers 21-400 to words (for results up to 20 × 20 = 400)
const tensWords: Record<number, string> = {
  20: "twenty",
  30: "thirty",
  40: "forty",
  50: "fifty",
  60: "sixty",
  70: "seventy",
  80: "eighty",
  90: "ninety",
};

const hundredsWords: Record<number, string> = {
  100: "one hundred",
  200: "two hundred",
  300: "three hundred",
  400: "four hundred",
};

/**
 * Convert a number to its English word representation
 * Supports numbers from 1 to 400 (for multiplication results)
 */
export function numberToWords(num: number): string {
  if (num <= 20) {
    return numberWords[num];
  }

  if (num <= 99) {
    const tens = Math.floor(num / 10) * 10;
    const ones = num % 10;
    if (ones === 0) {
      return tensWords[tens];
    }
    return `${tensWords[tens]} ${numberWords[ones]}`;
  }

  if (num <= 400) {
    const hundreds = Math.floor(num / 100) * 100;
    const remainder = num % 100;
    if (remainder === 0) {
      return hundredsWords[hundreds];
    }
    return `${hundredsWords[hundreds]} ${numberToWords(remainder)}`;
  }

  // Fallback for numbers beyond 400
  return num.toString();
}


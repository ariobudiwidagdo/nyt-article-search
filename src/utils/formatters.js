/**
 * Format tanggal dari format ISO ke format yang lebih mudah dibaca
 * @param {string} isoDate - Tanggal dalam format ISO
 * @returns {string} Tanggal yang diformat
 */
export const formatDate = (isoDate) => {
  if (!isoDate) return '';
  
  const date = new Date(isoDate);
  
  // Cek apakah tanggal valid
  if (isNaN(date.getTime())) return '';
  
  // Format tanggal: 'January 1, 2023'
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Truncate teks jika melebihi panjang maksimum
 * @param {string} text - Teks yang akan dipotong
 * @param {number} maxLength - Panjang maksimum
 * @returns {string} Teks yang sudah dipotong
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength).trim()}...`;
};
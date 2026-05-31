export const aiApi = {
  async detectFoodWaste(file) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock response
    return {
      success: true,
      wastePercentage: Math.floor(Math.random() * 25) + 5, // 5% to 30%
      foodCategory: 'Nasi & Lauk',
      detectedItems: ['Nasi Putih', 'Sayur Capcay', 'Ayam Goreng'],
      analysis: 'Sisa makanan didominasi sayuran (Capcay) sekitar 15% dari porsi awal. Porsi nasi habis terkonsumsi.',
      tips: 'Disarankan menyajikan sayur dengan potongan lebih kecil agar lebih disukai siswa.'
    };
  },
  
  async detectCalories(file) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1800));
    
    // Mock response
    return {
      success: true,
      calories: 620, // kcal
      nutrients: {
        carbohydrates: '75g',
        protein: '25g',
        fat: '18g',
        fiber: '4g'
      },
      composition: [
        { item: 'Nasi Putih', portion: '150g', calories: 200 },
        { item: 'Ayam Goreng Dada', portion: '100g', calories: 220 },
        { item: 'Tahu Goreng', portion: '50g', calories: 80 },
        { item: 'Sayur Sop Bengkuang', portion: '100g', calories: 120 }
      ],
      healthScore: 'A (Sangat Bergizi)',
      recommendation: 'Kandungan protein dan kalori sudah memenuhi standar MBG untuk anak sekolah tingkat menengah.'
    };
  }
};

export default aiApi;

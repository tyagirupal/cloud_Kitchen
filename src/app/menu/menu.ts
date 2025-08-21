import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  activeCategory = 'breakfast';

  breakfastItems = [
    { name: 'Poha', image: 'assets/poha.jpg' },
    { name: 'Upma', image: 'assets/upma.jpg' },
    { name: 'Cutlet', image: 'assets/cutlet.jpg' },
    { name: 'Bread Pokada', image: 'assets/fried_bread.jpg' },
    { name: 'Pau Bhaji', image: 'assets/pau_bhaji.jpg' },
    { name: 'White Sauce Pasta', image: 'assets/white_saucepasta.jpg' },
  ];

  lunchItems = [
    { name: 'Dal Roti', image: 'assets/dal_roti.jpg' },
    { name: 'Cholee Bhaturee', image: 'assets/chole_bhture.jpg' },
    { name: 'Thali', image: 'assets/thali.jpg' },
    { name: 'Bhandree Allu', image: 'assets/bhandre_allu.jpg' },
    { name: 'Kadhii Chawal', image: 'assets/kadhi_chawl.jpg' },
    { name: 'Comboo Of Three', image: 'assets/combo_of_three.jpg' },
    { name: 'Bhandree Allu', image: 'assets/bhandre_allu.jpg' },
    { name: 'Cholle Rice', image: 'assets/chole_rice.jpg' },
    { name: 'Special Thalii', image: 'assets/special_thali.jpg' },
    { name: 'Shahii Panner', image: 'assets/shshi_panner.jpg' },
    { name: 'Rajma Chawal', image: 'assets/rajma_chawl.jpg' },
    // { name: 'Shahii Panner', image: 'assets/shshi_panner.jpg' },
    // { name: 'Paneer Butter Masala', image: 'assets/menu/paneer.jpg' },
    // { name: 'Jeera Rice', image: 'assets/menu/je.jpg' },
  ];
  
  dinnerItems = [
    { name: 'Kadhii Panner', image: 'assets/kadhii_panner.jpg' },
    { name: 'Night Thalii', image: 'assets/night_thali.jpg' },
    { name: 'Tandorii Rotii', image: 'assets/tandorii_rotii.jpg' },
    { name: 'Dal Roti', image: 'assets/dal_roti.jpg' },
    { name: 'Kadhii Panner', image: 'assets/kadhii_panner.jpg' },
    { name: 'Fry Rayta', image: 'assets/fry_rayta.jpg' },
    // { name: 'Kadhii Panner', image: 'assets/kadhii_panner.jpg' },
    // { name: 'Khichdi', image: 'assets/menu/khichdi.jpg' },
    // { name: 'Night Thali', image: 'assets/menu/chapati.jpg' },
    // { name: 'Curd Rice', image: 'assets/menu/curd-rice.jpg' },
  ];

  sweetsItems = [
    { name: 'Gulab Jamun', image: 'assets/gulab_jamu.jpg' },
    { name: 'Peda', image: 'assets/pedas.jpg' },
    { name: 'Motii Churr Ladoo', image: 'assets/moti_churluddo.jpg' },
    { name: 'Modak', image: 'assets/modak.jpg' },
    { name: 'Kajju Katli', image: 'assets/kajju_katli.jpg' },
    { name: 'Gunjee', image: 'assets/gunjee.jpg' },
    { name: 'Imartii', image: 'assets/imarti.jpg' },
    { name: 'Jleebi', image: 'assets/jleebi.jpg' },
    // { name: 'Kheer', image: 'assets/menu/kheer.jpg' },
    // { name: 'Rasgulla', image: 'assets/menu/rasgulla.jpg' },
  ];

  showCategory(category: string) {
    this.activeCategory = category;
  }
}

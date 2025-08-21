import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About  implements OnInit {
    images: string[] = [
    'assets/aboutOne.jpg',
    'assets/abouttwo.jpg',
    'assets/aboutThree.jpg',
    'assets/aboutFour.jpg',
    'assets/aboutFive.jpg',
    'assets/aboutSix.jpg',
    // 'assets/kitchen2.jpg',
    // 'assets/food1.jpg'
  ];
  currentImage = this.images[0];
  currentIndex = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.currentImage = this.images[this.currentIndex];
    }, 3000); 
  }
}

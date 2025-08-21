import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
    // googleMapUrl = 'https://maps.google.com/maps?q=delhi%20india&t=&z=13&ie=UTF8&iwloc=&output=embed';

constructor( private snack : MatSnackBar) {
    // You can initialize any properties or services here if needed

}

  onSubmit() {
    this.snack.open('Message sent successfully! Thank you 😊', 'Close', {
      horizontalPosition: 'right',
      verticalPosition : 'top',
      duration: 3000,
      panelClass: ['snackbar-success']
    });
    // alert('Message sent successfully! Thank you 😊');
  }
}

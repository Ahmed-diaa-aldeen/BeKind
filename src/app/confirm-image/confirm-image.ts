import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirm-image',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-image.html',
  styleUrls: ['./confirm-image.css']
})
export class ConfirmImageComponent {

  image: any;
  isLoading = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.image = history.state?.image;
  }

  /* زرار Translate */
  goToResult() {
    this.isLoading = true;

    setTimeout(() => {
      this.router.navigate(['/result'], {
        state: { image: this.image }
      });
    }, 1500);
  }

  /* تغيير الصورة */
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        this.image = reader.result;
      };

      reader.readAsDataURL(file);
    }
  }
}
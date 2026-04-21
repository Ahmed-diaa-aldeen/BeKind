import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-features',
  templateUrl: './features.html',
  styleUrls: ['./features.css']
})
export class Features{

  imageSrc: string | ArrayBuffer | null = null;

  constructor(private router: Router) {}

  /* Upload */
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        this.imageSrc = reader.result; // عرض الصورة

        // Navigate + send image
        this.router.navigate(['/confirm'], {
          state: { image: reader.result }
        });
      };

      reader.readAsDataURL(file);
    }
  }

  /* Camera */
  async openCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      setTimeout(() => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        ctx?.drawImage(video, 0, 0);

        const image = canvas.toDataURL('image/png');

        this.imageSrc = image; // عرض الصورة

        stream.getTracks().forEach(track => track.stop());

        // Navigate + send image
        this.router.navigate(['/confirm'], {
          state: { image }
        });

      }, 2000);

    } catch (err) {
      console.error('Camera error:', err);
    }
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.html',
  styleUrls: ['./result.css']
})
export class Result {

  resultText: any = '';
  image: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.image = history.state?.image;
  }

  goToFeatures() {
    this.router.navigate(['/features']);
  }
}
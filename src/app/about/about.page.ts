import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router'

@Component({
  selector: 'app-about',
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: 'about.page.html',
  styleUrls: ['about.page.scss']
})
export class AboutPage {
  constructor(public router: Router) {}

  goBack() {
    this.router.navigate(['/home'])
  }
}






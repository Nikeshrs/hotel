import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  imports: [RouterOutlet,RouterLink],
  selector: 'app-mainlayout',
  styleUrl: './mainlayout.css',
  templateUrl: './mainlayout.html',
})
export class Mainlayout {}

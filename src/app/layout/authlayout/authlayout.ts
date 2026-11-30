import { Component } from '@angular/core';

import { Hotellogin } from '../../features/hotel/hotellogin/hotellogin';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, Hotellogin],
  selector: 'app-authlayout',
  styleUrl: './authlayout.css',
  templateUrl: './authlayout.html',
})
export class Authlayout {}

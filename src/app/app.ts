import {Component, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(private readonly http: HttpClient) {
  }


  toggle(): void {
      this.http.get('http://192.168.0.138/cm?cmnd=Power%20Toggle').subscribe(response => {})
      this.http.get('http://192.168.0.19/cm?cmnd=Power%20Toggle').subscribe(response => {})
  }

  protected readonly title = signal('TasmotaUI');
}

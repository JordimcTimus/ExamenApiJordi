import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {OnInit} from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  persona: any
  planeta: any
  habitants: any[] | undefined

  protected readonly title = signal('ExamenJordiApiRecus');

  constructor() {
  }

  ngOnInit() {
    this.getInfo()
  }

  getInfo() {
    fetch("https://swapi.info/api/planets/1")
      .then((res) => res.json())
      .then((json) => {
        this.planeta = json
        console.log(this.planeta)
        for (let i = 0; i < this.planeta.residents; i++) {
          console.log(this.planeta.residents)
          // @ts-ignore
          this.habitants.push(i)

          fetch(this.planeta.residents[i])
            .then((res) => res.json())
            .then((json) => {
              console.log(json)
            })
            .catch((error) => console.error(error))
        }
      })
      .catch((error) => console.error(error))
  }
}

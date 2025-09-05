import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

@Component({
  selector: 'app-counter-page',
  templateUrl: `./counter-page.component.html`,
  styles: [
    `
    button {
      background: #000000;
      color: white;
      padding:10px;
      margin:5px 10px;
      width:75px;
      border-radius: 15px;
      border:none;
      cursor:pointer;
    }
    button:hover{
        background-color:gray;
        color:black;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterPageComponent {

  count = 10;
  counterSignal = signal(10);


  increaseCount(value: number) {
    this.count += value;
    this.counterSignal.update((current) => current + value);
  }

  decreaseCount(value: number) {
    if (this.count <= 0) {
      alert("Valor de 0")
    } else {
      this.count -= value;
    }
  }

  resetCount() {
    this.count = 0;
    this.counterSignal.set(0);
  }
}

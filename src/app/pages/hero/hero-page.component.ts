import { UpperCasePipe } from "@angular/common";
import { Component, signal, ChangeDetectionStrategy, computed } from "@angular/core";

@Component({
  selector: 'hero-page',
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45)

  //Propiedad computada que regresa el valor comprado de la señal
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`
    return description;
  })

  capitalizedName = computed(() => {
    const capitalize = `${this.name()}`
    return capitalize.toUpperCase();
  })

  getHeroDescription() {
    return `${this.name()} - ${this.age()}`
  }

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }

  changeAge() {
    this.age.set(60)
  }
}

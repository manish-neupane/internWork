import { Component} from "@angular/core";
import { CommonModule, CurrencyPipe } from "@angular/common";
import { DialogModule } from "primeng/dialog";
import { mvScreen } from "../../model/screenModel";

@Component({
  selector: "screen-details",
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DialogModule],
  templateUrl: "./screen-details.component.html",
  styleUrl: "./screen-details.component.css",
})
  export class ScreenDetailsComponent {
  
  
  protected screen!: mvScreen;
  protected isVisible = false;
  
  protected onClose(): void {
    this.isVisible = false;
  }

  public open(screen: mvScreen): void {
    this.isVisible = true;
    this.screen = { ...screen };
  }
}

import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-communication-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './communication-child.component.html',
  styleUrl: './communication-child.component.css'
})
export class CommunicationChildComponent {
  // 1. @Input truyền trực tiếp Function
  @Input() externalFunc?: (msg: string) => void;

  // 2. @Output với EventEmitter (Truyền thống)
  @Output() eventEmitterNotify = new EventEmitter<string>();

  // 3. Output Signal (Angular 17.3+)
  signalNotify = output<string>();

  // Biến local để demo
  childStatus = 'Sẵn sàng';

  // 4. Method public để Cha gọi qua @ViewChild
  public callFromParent(message: string) {
    this.childStatus = 'Đã nhận lệnh từ Cha: ' + message;
    console.log('Child: Received command from parent');
  }

  onEventEmitterClick() {
    this.eventEmitterNotify.emit('Dữ liệu từ EventEmitter');
  }

  onSignalClick() {
    this.signalNotify.emit('Dữ liệu từ Output Signal');
  }

  onInputFuncClick() {
    if (this.externalFunc) {
      this.externalFunc('Dữ liệu từ Input Function');
    }
  }
}

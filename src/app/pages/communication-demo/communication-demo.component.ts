import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommunicationChildComponent } from './communication-child/communication-child.component';

@Component({
  selector: 'app-communication-demo',
  standalone: true,
  imports: [CommonModule, CommunicationChildComponent],
  templateUrl: './communication-demo.component.html',
  styleUrl: './communication-demo.component.css'
})
export class CommunicationDemoComponent {
  @ViewChild('childComp') childComponent!: CommunicationChildComponent;

  lastMessage = 'Chưa có thông báo nào';
  logs: string[] = [];

  // 1. Function để truyền xuống con qua @Input
  parentCallback = (msg: string) => {
    this.addLog('Input Function: ' + msg);
  };

  // 2. Handler cho @Output EventEmitter
  handleEventEmitter(msg: string) {
    this.addLog('EventEmitter: ' + msg);
  }

  // 3. Handler cho Output Signal
  handleSignal(msg: string) {
    this.addLog('Output Signal: ' + msg);
  }

  // 4. Gọi hàm của con qua @ViewChild
  triggerChildMethod() {
    this.childComponent.callFromParent('Lệnh từ nút bấm của Cha');
    this.addLog('Cha gọi hàm của Con qua @ViewChild');
  }

  private addLog(msg: string) {
    this.lastMessage = msg;
    this.logs.unshift(`[${new Date().toLocaleTimeString()}] ${msg}`);
  }
}

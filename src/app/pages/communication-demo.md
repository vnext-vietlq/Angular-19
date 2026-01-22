# Các cách truyền Function từ Cha sang Con trong Angular

Trong Angular, việc truyền logic hoặc function từ component cha xuống component con có thể thực hiện qua nhiều cách tùy thuộc vào kiến trúc và phiên bản Angular bạn đang dùng.

## 1. Sử dụng @Output() và EventEmitter (Cách tiêu chuẩn)
Đây là cách phổ biến và được khuyến khích nhất. Cha không truyền trực tiếp function, mà Con "phát" một sự kiện, và Cha "lắng nghe" sự kiện đó để thực thi function.

**Con (Child):**
```typescript
@Output() notifyCha = new EventEmitter<string>();

onClick() {
  this.notifyCha.emit('Dữ liệu từ con');
}
```

**Cha (Parent):**
```html
<app-child (notifyCha)="handleChildAction($event)"></app-child>
```

---

## 2. Sử dụng @Input() truyền trực tiếp Function
Bạn có thể truyền một function như một biến thông thường. Tuy nhiên, cần cẩn thận với ngữ cảnh `this`.

**Cha (Parent):**
```typescript
parentFunc = (msg: string) => {
  console.log(msg, this.someValue);
}
```
```html
<app-child [externalFunc]="parentFunc"></app-child>
```

**Con (Child):**
```typescript
@Input() externalFunc!: (msg: string) => void;

callParent() {
  this.externalFunc('Hello Cha');
}
```

---

## 3. Sử dụng Output Signals (Angular 17.3+)
Cách viết mới thay thế cho EventEmitter, đồng bộ hơn với hệ thống Signal.

**Con (Child):**
```typescript
notify = output<string>(); // output thay vì @Output

onClick() {
  this.notify.emit('Dữ liệu mới');
}
```

---

## 4. Sử dụng ViewChild (Cha gọi hàm của Con)
Đôi khi bạn muốn Cha chủ động gọi một hàm nằm bên trong Con.

**Cha (Parent):**
```typescript
@ViewChild(ChildComponent) childComp!: ChildComponent;

triggerChild() {
  this.childComp.childMethod();
}
```

---

## 5. Sử dụng Shared Service (Reactive)
Khi cấu trúc component phức tạp hoặc phân cấp sâu, sử dụng một Service trung gian là cách tốt nhất.

**Service:**
```typescript
private actionSubject = new Subject<void>();
action$ = this.actionSubject.asObservable();

triggerAction() {
  this.actionSubject.next();
}
```

---

## 6. Truyền qua Template Reference Variable
Dùng trực tiếp trong HTML nếu logic đơn giản.

```html
<app-child #myChild></app-child>
<button (click)="myChild.someMethod()">Gọi hàm của con</button>
```

## Tổng kết
- **Dùng @Output/EventEmitter**: Khi muốn Con báo cáo sự kiện lên Cha (Đa số trường hợp).
- **Dùng @Input function**: Khi muốn Con thực thi một logic cụ thể do Cha định nghĩa (Cần bind `this`).
- **Dùng Service**: Khi muốn giao tiếp giữa các component không có quan hệ trực tiếp.
- **Dùng Signals**: Xu hướng mới của Angular 18/19.

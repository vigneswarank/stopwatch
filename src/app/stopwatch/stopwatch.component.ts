import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-stopwatch',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stopwatch.component.html',
  styleUrl: './stopwatch.component.scss'
})
export class StopwatchComponent {
  elapsedTime = 0;
  isRunning = false;
  intervalRef: ReturnType<typeof setInterval> | null = null;

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.intervalRef = setInterval(() => {
      this.elapsedTime += 0.1;
    }, 100);

    console.log('Stopwatch started.');
  }

  stop() {
    if (!this.intervalRef) return;

    this.isRunning = false;
    clearInterval(this.intervalRef);
    this.intervalRef = null;

    console.log('Stopwatch stopped.');
  }

  reset() {
    this.stop();
    this.elapsedTime = 0;
    console.log('Stopwatch reset.');
  }
  startStop() {
  this.isRunning ? this.stop() : this.start();
}
}

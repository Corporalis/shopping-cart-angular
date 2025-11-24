import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { render } from '@testing-library/angular';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('should create the app', async () => {
    var tree = await render(AppComponent, {
      imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    });

    expect(tree?.debugElement?.nativeElement?.innerHTML).toMatchSnapshot();
  });
});

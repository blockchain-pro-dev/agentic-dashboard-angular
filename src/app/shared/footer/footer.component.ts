import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  public flatlogic: string = 'https://agentc.com/';
  public flatlogicAbout: string = 'https://agentc.com/about';
  public flatlogicBlog: string = 'https://agentc.com/blog';
}

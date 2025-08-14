import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// import { HeaderComponent } from './app/header/header.component';
// import { FooterComponent } from './app/footer/footer.component';
import { AppComponent } from './app/app/app.component';



// bootstrapApplication(HeaderComponent, appConfig)
//   .catch((err) => console.error(err));

// bootstrapApplication(FooterComponent, appConfig)
// .catch((err) => console.error(err));

bootstrapApplication(AppComponent, appConfig)
.catch((err) => console.error(err));
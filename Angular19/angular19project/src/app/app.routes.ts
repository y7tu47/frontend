import { Routes } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component'


export const routes: Routes = [
    {
        path:'',
        redirectTo: 'footer',
        pathMatch:'prefix'
    },
    {
        path:'footer',
        component:FooterComponent,
        // pathMatch:'prefix'
    },
    {
        path:'header',
        component:HeaderComponent,
        // pathMatch:'prefix'
    }
];

import {Component, DestroyRef, inject, input, resource, computed, signal} from '@angular/core';
import * as app_globals from "../../../../../app.globals";
import * as string_helpers from "../../../../../shared/helpers/string.helpers";
import {User,UserEndpointConfig} from "../../../../../store/system/user";
import { MyProfileGeneralFormComponent } from './my-profile-general-form/my-profile-general-form.component';

// @tpm-schematics:start-region("item-detail-page-component-file-imports")
// @tpm-schematics:end-region("item-detail-page-component-file-imports")

@Component({
  selector: 'app-my-profile-page',
  imports: [
    MyProfileGeneralFormComponent,
    // @tpm-schematics:start-region("app-form-page-component-imports")
    // @tpm-schematics:end-region("app-form-page-component-imports")
  ],
  templateUrl: './my-profile-page.component.html',
  styleUrls: ['./my-profile-page.component.scss'],
})
export class MyProfilePageComponent {
  baseHrefInfo = inject(app_globals.BaseHrefDomainSiteIdAndLanguage);
  private destroyRef = inject(DestroyRef);

  formDisplayed = signal('general-detail');
  // @tpm-schematics:start-region("app-page-component-app-bar")
  /* This section is generally not used in new item pages. Reported here as a snippet to use in case. */
  /*
  #pageActions : PageBarAction[] = [
    { "icon": "info_outline", "label": "info generali", "command": "general-detail", status: "active" },
  ]

  appBarActions = computed(():PageBarAction[] => {
    let as : PageBarAction[] = []
    for (const a of this.#pageActions) {

      if (a.command == this.formDisplayed()) {
        as.push({...a, status: "active"})
      } else {
        as.push({...a, status: "not-active"})
      }
    }

    return as
  });

  command(cmd : string) {
    this.formDisplayed.set(cmd)
  }
    */
  // @tpm-schematics:end-region("app-page-component-app-bar")

  // @tpm-schematics:start-region("item-detail-entity-region")
  // @tpm-schematics:end-region("item-detail-entity-region")
}

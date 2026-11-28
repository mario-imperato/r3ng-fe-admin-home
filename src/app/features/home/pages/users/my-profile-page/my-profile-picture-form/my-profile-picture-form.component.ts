// Angular / framework
import { Component, DestroyRef, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';

// App-internal
import { ImageCropUploadComponent } from '../../../../../../shared/components/image-crop-upload/image-crop-upload.component';
import { ApiMessageComponent } from '../../../../../../shared/components/api-message/api-message.component';
import * as image_helpers from '../../../../../../shared/helpers/img.helpers';
import * as app_store from '../../../../../../ng-store/app-store/signal-app-store';
import * as app_globals from '../../../../../../app.globals';
import { FileReference } from '../../../../../../store/commons/file-reference';
import { UserEndpoint } from '../../../../../../store/system/user.endpoint';

// Local
import { GetMessageFor } from './my-profile-picture-form.dictionary';

@Component({
  selector: 'app-my-profile-picture-form',
  imports: [ImageCropUploadComponent, MatIconModule, ApiMessageComponent],
  templateUrl: './my-profile-picture-form.component.html',
  styleUrl: './my-profile-picture-form.component.scss',
})
export class MyProfilePictureFormComponent {
  appStore = inject(app_store.AppStore);
  userService = inject(UserEndpoint);
  baseHrefInfo = inject(app_globals.BaseHrefDomainSiteIdAndLanguage);
  userImg: string = `${app_globals.APP_CONFIG_CONST.assetsBaseUrl}/console/icon-avatar.png`; // "https://r3ds9-s3-user-cnt.s3.gra.io.cloud.ovh.net/user-photo.jpg"
  editImg: boolean = false;
  imageInfo: image_helpers.ImageInfo = new image_helpers.ImageInfo();
  private destroyRef = inject(DestroyRef);
  public componentAppStatus: {
    status: 'success' | 'error' | 'none' | 'warn';
    description: string;
  } = { status: 'none', description: '' };

  constructor() {
    // `appStore.user` is a deep signal over `Partial<User>`, so the deep-signal
    // property `profile_picture` is itself possibly undefined; use an optional
    // call, then narrow the resulting `FileReference | undefined` once.
    const profilePicture = this.appStore.user.profile_picture?.();
    if (profilePicture && profilePicture.src_set.length > 0) {
      this.userImg = profilePicture.src_set[0].url!;
    }
  }

  fileChangeEvent(event: any): void {
    const semLogContext = 'my-profile-picture-form-component::file-changed-event';
    const fn = event.target?.value.split(/(\\|\/)/g).pop();
    if (fn != '') {
      this.imageInfo = new image_helpers.ImageInfo(fn, event.target?.files[0]);
      this.editImg = true;
    } else {
      this.imageInfo.fileObj = undefined;
      this.imageInfo.fileName = '';
    }

    console.log(event);
  }

  onUploadedFiles(event: FileReference | undefined): void {
    const semLogContext = 'my-profile-picture-form-component::on-uploaded-files';
    console.log(semLogContext, event);
    this.editImg = false;
    if (!event) {
      return;
    }

    this.userService
      .putHostUserProfilePicture(this.destroyRef, event)
      .then((resp) => {
        console.log(semLogContext + " - uploaded");
        if (resp.status == 200) {
          this.componentAppStatus.status = 'success';
          this.componentAppStatus.description = GetMessageFor(200);
        } else {
          this.componentAppStatus.status = 'none';
        }
      })
      .catch((error: HttpErrorResponse) => {
        console.error(semLogContext, `There was an error! ${error.status} - ${error}`);
        this.componentAppStatus.status = 'error';
        this.componentAppStatus.description = GetMessageFor(error.status);
      });
  }


}

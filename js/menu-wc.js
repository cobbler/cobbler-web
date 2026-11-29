'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">Cobbler Frontend Docs</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                        <li class="link">
                            <a href="contributing.html"  data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>CONTRIBUTING
                            </a>
                        </li>
                        <li class="link">
                            <a href="license.html"  data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>LICENSE
                            </a>
                        </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter additional">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#additional-pages"'
                            : 'data-bs-target="#xs-additional-pages"' }>
                            <span class="icon ion-ios-book"></span>
                            <span>Additional documentation</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="additional-pages"' : 'id="xs-additional-pages"' }>
                                    <li class="link ">
                                        <a href="additional-documentation/development-setup.html" data-type="entity-link" data-context-id="additional">Development Setup</a>
                                    </li>
                                    <li class="link ">
                                        <a href="additional-documentation/deployment.html" data-type="entity-link" data-context-id="additional">Deployment</a>
                                    </li>
                                    <li class="link ">
                                        <a href="additional-documentation/releasing.html" data-type="entity-link" data-context-id="additional">Releasing</a>
                                    </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/AppComponent.html" data-type="entity-link" >AppComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppEventsComponent.html" data-type="entity-link" >AppEventsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppManageComponent.html" data-type="entity-link" >AppManageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BuildISOComponent.html" data-type="entity-link" >BuildISOComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CheckSysComponent.html" data-type="entity-link" >CheckSysComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogBoxConfirmCancelEditComponent.html" data-type="entity-link" >DialogBoxConfirmCancelEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogBoxConfirmLogoutComponent.html" data-type="entity-link" >DialogBoxConfirmLogoutComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogBoxItemRenderedComponent.html" data-type="entity-link" >DialogBoxItemRenderedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogBoxTextConfirmComponent.html" data-type="entity-link" >DialogBoxTextConfirmComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogItemCopyComponent.html" data-type="entity-link" >DialogItemCopyComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogItemRenameComponent.html" data-type="entity-link" >DialogItemRenameComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogKeyValueInputComponent.html" data-type="entity-link" >DialogKeyValueInputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogTextInputComponent.html" data-type="entity-link" >DialogTextInputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroCreateComponent.html" data-type="entity-link" >DistroCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroEditComponent.html" data-type="entity-link" >DistroEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroGroupCreateComponent.html" data-type="entity-link" >DistroGroupCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroGroupEditComponent.html" data-type="entity-link" >DistroGroupEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroGroupOverviewComponent.html" data-type="entity-link" >DistroGroupOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroGroupShellComponent.html" data-type="entity-link" >DistroGroupShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistroShellComponent.html" data-type="entity-link" >DistroShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistrosOverviewComponent.html" data-type="entity-link" >DistrosOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HardlinkComponent.html" data-type="entity-link" >HardlinkComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HelpButtonComponent.html" data-type="entity-link" >HelpButtonComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImageCreateComponent.html" data-type="entity-link" >ImageCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImageEditComponent.html" data-type="entity-link" >ImageEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImageOverviewComponent.html" data-type="entity-link" >ImageOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImageShellComponent.html" data-type="entity-link" >ImageShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImportDVDComponent.html" data-type="entity-link" >ImportDVDComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ItemReferenceComponent.html" data-type="entity-link" >ItemReferenceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/KeyValueEditorComponent.html" data-type="entity-link" >KeyValueEditorComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LogInFormComponent.html" data-type="entity-link" >LogInFormComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ManageMenuComponent.html" data-type="entity-link" >ManageMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MenuCreateComponent.html" data-type="entity-link" >MenuCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MenuEditComponent.html" data-type="entity-link" >MenuEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MenuOverviewComponent.html" data-type="entity-link" >MenuOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MenuShellComponent.html" data-type="entity-link" >MenuShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MkloadersComponent.html" data-type="entity-link" >MkloadersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultiSelectComponent.html" data-type="entity-link" >MultiSelectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultiSelectStrictComponent.html" data-type="entity-link" >MultiSelectStrictComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NavbarComponent.html" data-type="entity-link" >NavbarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NetworkInterfaceCreateComponent.html" data-type="entity-link" >NetworkInterfaceCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NetworkInterfaceEditComponent.html" data-type="entity-link" >NetworkInterfaceEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NetworkInterfaceOverviewComponent.html" data-type="entity-link" >NetworkInterfaceOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NetworkInterfaceShellComponent.html" data-type="entity-link" >NetworkInterfaceShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NotFoundComponent.html" data-type="entity-link" >NotFoundComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/OptionGroupComponent.html" data-type="entity-link" >OptionGroupComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PreferencesComponent.html" data-type="entity-link" >PreferencesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileCreateComponent.html" data-type="entity-link" >ProfileCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileEditComponent.html" data-type="entity-link" >ProfileEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileGroupCreateComponent.html" data-type="entity-link" >ProfileGroupCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileGroupEditComponent.html" data-type="entity-link" >ProfileGroupEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileGroupOverviewComponent.html" data-type="entity-link" >ProfileGroupOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileGroupShellComponent.html" data-type="entity-link" >ProfileGroupShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileOverviewComponent.html" data-type="entity-link" >ProfileOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileShellComponent.html" data-type="entity-link" >ProfileShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileShellEditComponent.html" data-type="entity-link" >ProfileShellEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ReplicateComponent.html" data-type="entity-link" >ReplicateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RepositoryCreateComponent.html" data-type="entity-link" >RepositoryCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RepositoryEditComponent.html" data-type="entity-link" >RepositoryEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RepositoryOverviewComponent.html" data-type="entity-link" >RepositoryOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RepositoryShellComponent.html" data-type="entity-link" >RepositoryShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RepoSyncComponent.html" data-type="entity-link" >RepoSyncComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SettingsViewComponent.html" data-type="entity-link" >SettingsViewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SignaturesComponent.html" data-type="entity-link" >SignaturesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StatusComponent.html" data-type="entity-link" >StatusComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SyncComponent.html" data-type="entity-link" >SyncComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemCreateComponent.html" data-type="entity-link" >SystemCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemEditComponent.html" data-type="entity-link" >SystemEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemGroupCreateComponent.html" data-type="entity-link" >SystemGroupCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemGroupEditComponent.html" data-type="entity-link" >SystemGroupEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemGroupOverviewComponent.html" data-type="entity-link" >SystemGroupOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemGroupShellComponent.html" data-type="entity-link" >SystemGroupShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemOverviewComponent.html" data-type="entity-link" >SystemOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemShellComponent.html" data-type="entity-link" >SystemShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SystemShellEditComponent.html" data-type="entity-link" >SystemShellEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TemplateCreateComponent.html" data-type="entity-link" >TemplateCreateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TemplateEditComponent.html" data-type="entity-link" >TemplateEditComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TemplateOverviewComponent.html" data-type="entity-link" >TemplateOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TemplateShellComponent.html" data-type="entity-link" >TemplateShellComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TextAutocompleteComponent.html" data-type="entity-link" >TextAutocompleteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UnauthorizedComponent.html" data-type="entity-link" >UnauthorizedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ValidateAutoinstallsComponent.html" data-type="entity-link" >ValidateAutoinstallsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ViewableTreeComponent.html" data-type="entity-link" >ViewableTreeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ViewAutoinstallComponent.html" data-type="entity-link" >ViewAutoinstallComponent</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/CobblerXmlRpcClient.html" data-type="entity-link" >CobblerXmlRpcClient</a>
                            </li>
                            <li class="link">
                                <a href="classes/DateFormatter.html" data-type="entity-link" >DateFormatter</a>
                            </li>
                            <li class="link">
                                <a href="classes/ItemCrudPage.html" data-type="entity-link" >ItemCrudPage</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoginPage.html" data-type="entity-link" >LoginPage</a>
                            </li>
                            <li class="link">
                                <a href="classes/Utils.html" data-type="entity-link" >Utils</a>
                            </li>
                            <li class="link">
                                <a href="classes/Utils-1.html" data-type="entity-link" >Utils</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AngularXmlrpcService.html" data-type="entity-link" >AngularXmlrpcService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AppConfigService.html" data-type="entity-link" >AppConfigService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthGuardService.html" data-type="entity-link" >AuthGuardService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CobblerApiService.html" data-type="entity-link" >CobblerApiService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ItemSettingsService.html" data-type="entity-link" >ItemSettingsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SsoService.html" data-type="entity-link" >SsoService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AncestorRecord.html" data-type="entity-link" >AncestorRecord</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AppConfig.html" data-type="entity-link" >AppConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AptOption.html" data-type="entity-link" >AptOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundAclSetupOptions.html" data-type="entity-link" >BackgroundAclSetupOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundBuildisoOptions.html" data-type="entity-link" >BackgroundBuildisoOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundImportOptions.html" data-type="entity-link" >BackgroundImportOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundPowerSystem.html" data-type="entity-link" >BackgroundPowerSystem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundReplicateOptions.html" data-type="entity-link" >BackgroundReplicateOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BackgroundReposyncOptions.html" data-type="entity-link" >BackgroundReposyncOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BaseItem.html" data-type="entity-link" >BaseItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BootableItem.html" data-type="entity-link" >BootableItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CobblerInputData.html" data-type="entity-link" >CobblerInputData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CobblerServerConfig.html" data-type="entity-link" >CobblerServerConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ConvertServerToIpSettings.html" data-type="entity-link" >ConvertServerToIpSettings</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateFieldsContext.html" data-type="entity-link" >CreateFieldsContext</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogBoxItemRenderedComponentData.html" data-type="entity-link" >DialogBoxItemRenderedComponentData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogConfirmCancelData.html" data-type="entity-link" >DialogConfirmCancelData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogData.html" data-type="entity-link" >DialogData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogItemCopyData.html" data-type="entity-link" >DialogItemCopyData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogItemRenameData.html" data-type="entity-link" >DialogItemRenameData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogKeyValueInputReturnData.html" data-type="entity-link" >DialogKeyValueInputReturnData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogTextInputData.html" data-type="entity-link" >DialogTextInputData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Distro.html" data-type="entity-link" >Distro</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DistroGroup.html" data-type="entity-link" >DistroGroup</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DistroSignatureOsVersion.html" data-type="entity-link" >DistroSignatureOsVersion</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DistroSignatures.html" data-type="entity-link" >DistroSignatures</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DnsInterfaceOption.html" data-type="entity-link" >DnsInterfaceOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DnsOption.html" data-type="entity-link" >DnsOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Event.html" data-type="entity-link" >Event</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExampleFlatNode.html" data-type="entity-link" >ExampleFlatNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExtendedVersion.html" data-type="entity-link" >ExtendedVersion</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Fixtures.html" data-type="entity-link" >Fixtures</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/GroupedInputData.html" data-type="entity-link" >GroupedInputData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/GroupItem.html" data-type="entity-link" >GroupItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Image.html" data-type="entity-link" >Image</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InheritableItem.html" data-type="entity-link" >InheritableItem</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InstallationStatus.html" data-type="entity-link" >InstallationStatus</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IpOption.html" data-type="entity-link" >IpOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Ipv4Option.html" data-type="entity-link" >Ipv4Option</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Ipv6Option.html" data-type="entity-link" >Ipv6Option</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ItemConfig.html" data-type="entity-link" >ItemConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ItemOption.html" data-type="entity-link" >ItemOption&lt;T extends ItemType &#x3D; ItemType&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ItemReferenceOption.html" data-type="entity-link" >ItemReferenceOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LandingPageStatsCard.html" data-type="entity-link" >LandingPageStatsCard</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LocaleOption.html" data-type="entity-link" >LocaleOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Member.html" data-type="entity-link" >Member</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Menu.html" data-type="entity-link" >Menu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MethodFault.html" data-type="entity-link" >MethodFault</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MethodResponse.html" data-type="entity-link" >MethodResponse</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NetworkInterface.html" data-type="entity-link" >NetworkInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NetworkInterfaceDialogData.html" data-type="entity-link" >NetworkInterfaceDialogData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NetworkInterfacePair.html" data-type="entity-link" >NetworkInterfacePair</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ObjectNode.html" data-type="entity-link" >ObjectNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/OsBreedFlatNode.html" data-type="entity-link" >OsBreedFlatNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/OsNode.html" data-type="entity-link" >OsNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PageInfo.html" data-type="entity-link" >PageInfo</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PagesItemsResult.html" data-type="entity-link" >PagesItemsResult</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Param.html" data-type="entity-link" >Param</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PowerOption.html" data-type="entity-link" >PowerOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Profile.html" data-type="entity-link" >Profile</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ProfileGroup.html" data-type="entity-link" >ProfileGroup</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RegisterOptions.html" data-type="entity-link" >RegisterOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Repo.html" data-type="entity-link" >Repo</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SettingsTableRowData.html" data-type="entity-link" >SettingsTableRowData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SsoLoginResponse.html" data-type="entity-link" >SsoLoginResponse</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SyncOptions.html" data-type="entity-link" >SyncOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SyncSystemsOptions.html" data-type="entity-link" >SyncSystemsOptions</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/System.html" data-type="entity-link" >System</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SystemGroup.html" data-type="entity-link" >SystemGroup</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TableRow.html" data-type="entity-link" >TableRow</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Template.html" data-type="entity-link" >Template</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TftpOption.html" data-type="entity-link" >TftpOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UriOption.html" data-type="entity-link" >UriOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Version.html" data-type="entity-link" >Version</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/VirtOption.html" data-type="entity-link" >VirtOption</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/WorkerFixtures.html" data-type="entity-link" >WorkerFixtures</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/XmlRpcArray.html" data-type="entity-link" >XmlRpcArray</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/XmlRpcStruct.html" data-type="entity-link" >XmlRpcStruct</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});

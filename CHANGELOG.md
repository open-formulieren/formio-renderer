# Changes

## 2.0.9 (2026-12-22)

Bugfix release.

- [`OF#6972`][OF#6972] Fixed content component inline-styles being ignored.
- Upgraded DOMPurify to the latest security release.

[OF#6972]: https://github.com/open-formulieren/open-forms/issues/6972

## 1.8.10 (2026-12-22)

Bugfix release.

- [`OF#6972`][OF#6972] Fixed content component inline-styles being ignored.
- Upgraded DOMPurify to the latest security release.

[OF#6972]: https://github.com/open-formulieren/open-forms/issues/6972

# 3.0.0 (2026-12-18)

Breaking changes release.

**Breaking changes**

Due to historical reasons, the empty value for `date`, `time`, and `datetime` components was an
empty string. In this release, we have changed this to be `null` instead. This is more intuitive and
in line with our Python backend where we work with `None` as an empty value.

We have also combined the `multiple` and `maxNumberOfFiles` properties of `file` component
definitions into a single `validate.maxLength` property. The component is considered "multiple" if
the value of the `maxLength` property is greater than 1, or if it is `null`/`undefined`.

**New features**

- [`OF#6622`][OF#6622] Added support for email verification in the `customerProfile` component.

**Bugfixes**

- [`OF#6755`][OF#6755] Fixed incorrect address field "(not required)" suffix being shown on
  `customerProfile` components that are required when the "use asterisks for required fields" option
  is disabled.
- [`OF#6871`][OF#6871] Fixed the `file` upload component rejecting file types that match media types
  with a wildcard.
- Fixed the `file` upload component rejecting files with unknown mime types.
- [`#399`][#399] Fixed `checkbox`/`radio` interaction not retriggering validation immediately, which
  could lead to confusing disabled submit button states.
- [`OF#6880`][OF#6880] Fixed `selectboxes` components accidentally displaying parts of the error
  message when numeric-looking option values are used.
- Fixed the `softRequiredErrors` component displaying for hidden fields inside `editgrid`
  components.
- [`OF#6896`][OF#6896] Fixed confusing validation error messages for empty/too small files.
- [`SDK#1055`][SDK#1055] Fixed the disabled state of the link button not being accessible.
- [`OF#6972`][OF#6972] Fixed the `content` component not applying the configured styling.
- [`OF#6588`][OF#6588] Fixed `editgrid` items showing the 'You must save all rows' error too soon.
- [`OF#6616`][OF#6616] Fixed the `select` component placeholder not being translated.
- [`#386`][#386] Fixed tooltips with long content overflowing the page.
- [`OF#6587`][OF#6587] Fixed components with async plugin validation making excessive API calls.
- [`OF#6523`][OF#6523] Fixed long `editgrid` item content overflowing the container.
- [`OF#6606`][OF#6606] Fixed `selectboxes` with (large) integer-like option values degrading the
  performance, usually experienced as broken `npFamilyMembers` components.
- [`OF#6605`][OF#6605] Fixed `editgrid` crash when it has `validate.maxLength` set and becomes
  visible through logic.
- Fixed compatibility with `react-intl` 10+.
- [`OF#6499`][OF#6499] Fixed pending file upload state validation errors not being cleared on upload
  completion.
- [`OF#6548`][OF#6548] Fixed the "add another" button not being removed when the `editgrid` item
  limit is reached.
- [`OF#6501`][OF#6501] Fixed the `softRequiredErrors` component displaying the fieldset label
  despite the component being configured not to show the header/label.
- [`OF#6558`][OF#6558] Fixed `customerProfile` validation errors not being cleared properly when
  entering the missing email or phone number.

**Project maintenance**

- [`OF#6563`][OF#6563] Changed the empty value of `date`, `time`, and `datetime` components from an
  empty string to `null`.
- [`OF#3627`][OF#3627] Updated the code to work with the new `validate.maxLength` property of `file`
  components, which replaces the `multiple` and `maxNumberOfFiles` properties.
- [`OF#6936`][OF#6936] Changed the `date` component to update the field value "on change" instead of
  "on blur".
- Bumped dependencies to their latest (security) releases.

[OF#6563]: https://github.com/open-formulieren/open-forms/issues/6563
[OF#6622]: https://github.com/open-formulieren/open-forms/issues/6622
[OF#6755]: https://github.com/open-formulieren/open-forms/issues/6755
[OF#6871]: https://github.com/open-formulieren/open-forms/issues/6871
[#399]: https://github.com/open-formulieren/formio-renderer/issues/399
[OF#6880]: https://github.com/open-formulieren/open-forms/issues/6880
[OF#6896]: https://github.com/open-formulieren/open-forms/issues/6896
[OF#3627]: https://github.com/open-formulieren/open-forms/issues/3627
[SDK#1055]: https://github.com/open-formulieren/open-forms-sdk/issues/1055
[OF#6936]: https://github.com/open-formulieren/open-forms/issues/6936
[OF#6972]: https://github.com/open-formulieren/open-forms/issues/6972
[OF#6588]: https://github.com/open-formulieren/open-forms/issues/6588
[OF#6616]: https://github.com/open-formulieren/open-forms/issues/6616
[#386]: https://github.com/open-formulieren/formio-renderer/issues/386
[OF#6587]: https://github.com/open-formulieren/open-forms/issues/6587
[OF#6523]: https://github.com/open-formulieren/open-forms/issues/6523
[OF#6606]: https://github.com/open-formulieren/open-forms/issues/6606
[OF#6605]: https://github.com/open-formulieren/open-forms/issues/6605
[OF#6499]: https://github.com/open-formulieren/open-forms/issues/6499
[OF#6548]: https://github.com/open-formulieren/open-forms/issues/6548
[OF#6501]: https://github.com/open-formulieren/open-forms/issues/6501
[OF#6558]: https://github.com/open-formulieren/open-forms/issues/6558

## 2.0.8 (2026-11-24)

Bugfix release.

- [`OF#6896`][OF#6896] Fixed confusing validation error messages for empty/too small files.

[OF#6896]: https://github.com/open-formulieren/open-forms/issues/6896

## 1.8.9 (2026-11-24)

Bugfix release.

- [`OF#6896`][OF#6896] Fixed confusing validation error messages for empty/too small files.

[OF#6896]: https://github.com/open-formulieren/open-forms/issues/6896

## 2.0.7 (2026-10-30)

Bugfix release.

- [`#399`][#399] Fixed checkbox/radio interaction not retriggering validation immediately, which
  could lead to confusing disabled submit button states.
- [`OF#6880`][OF#6880] Fixed selectboxes accidentally displaying parts of the error message when
  numeric-looking option values are used.
- Fixed the `softRequiredErrors` component displaying for hidden fields inside `editgrid`
  components.

[#399]: https://github.com/open-formulieren/formio-renderer/issues/399
[OF#6880]: https://github.com/open-formulieren/open-forms/issues/6880

## 1.8.8 (2026-10-30)

Bugfix release.

- [`#399`][#399] Fixed checkbox/radio interaction not retriggering validation immediately, which
  could lead to confusing disabled submit button states.
- [`OF#6880`][OF#6880] Fixed selectboxes accidentally displaying parts of the error message when
  numeric-looking option values are used.
- Fixed the `softRequiredErrors` component displaying for hidden fields inside `editgrid`
  components.

[#399]: https://github.com/open-formulieren/formio-renderer/issues/399
[OF#6880]: https://github.com/open-formulieren/open-forms/issues/6880

## 2.0.6 (2026-10-27)

Bugfix release.

- [`OF#6871`][OF#6871] Fixed the file upload component rejecting file types that match media types
  with a wildcard.

[OF#6871]: https://github.com/open-formulieren/open-forms/issues/6871

## 1.8.7 (2026-10-27)

Bugfix release.

- [`OF#6871`][OF#6871] Fixed the file upload component rejecting file types that match media types
  with a wildcard.

[OF#6871]: https://github.com/open-formulieren/open-forms/issues/6871

## 2.0.5 (2026-10-07)

Bugfix and feature backport release.

- [`OF#6622`][OF#6622] Backported the email verification feature in the customer profile component.
- [`OF#6755`][OF#6755] Fixed incorrect address field "(not required)" suffix being shown on
  `customerProfile` components that are required when the "use asterisks for required fields" option
  is disabled.

[OF#6622]: https://github.com/open-formulieren/open-forms/issues/6622
[OF#6755]: https://github.com/open-formulieren/open-forms/issues/6755

**Note** Normally we don't backport features. External factors required it this time, so we advise
extensive testing of the `customerProfile` component before updating to production.

## 1.8.6 (2026-10-07)

Bugfix and feature backport release.

- [`OF#6622`][OF#6622] Backported the email verification feature in the customer profile component.
- [`OF#6755`][OF#6755] Fixed incorrect address field "(not required)" suffix being shown on
  `customerProfile` components that are required when the "use asterisks for required fields" option
  is disabled.

[OF#6622]: https://github.com/open-formulieren/open-forms/issues/6622
[OF#6755]: https://github.com/open-formulieren/open-forms/issues/6755

**Note** Normally we don't backport features. External factors required it this time, so we advise
extensive testing of the `customerProfile` component before updating to production.

## 2.0.4 (2026-09-10)

Hotfix release.

- Fixed a regression introduced by the `OF#6587` patch.

## 1.8.5 (2026-09-10)

Hotfix release.

- Fixed a regression introduced by the `OF#6587` patch.

## 2.0.3 (2026-09-10)

Bugfix release.

- [`OF#6588`][OF#6588] Fixed `editgrid` items showing th 'You must save all rows' error too soon.
- [`OF#6616`][OF#6616] Fixed the `select` component placeholder not being translated.
- [`#386`][#386] Fixed tooltips with long content overflowing the page.
- [`OF#6587`][OF#6587] Fixed components with async plugin validation making excessive API calls.
- [`OF#6523`][OF#6523] Fixed long `editgrid` item content overflowing the container.
- [`OF#6606`][OF#6606] Fixed `selectboxes` with (large) integer-like option values degrading the
  performance, usually experienced as broken `npFamilyMembers` components.
- [`OF#6605`][OF#6605] Fixed `editgrid` crash when it has `validate.maxLength` set and becomes
  visible through logic.
- Fixed compatibility with `react-intl` 10+.

[OF#6588]: https://github.com/open-formulieren/open-forms/issues/6588
[OF#6616]: https://github.com/open-formulieren/open-forms/issues/6616
[#386]: https://github.com/open-formulieren/formio-renderer/issues/386
[OF#6587]: https://github.com/open-formulieren/open-forms/issues/6587
[OF#6523]: https://github.com/open-formulieren/open-forms/issues/6523
[OF#6606]: https://github.com/open-formulieren/open-forms/issues/6606
[OF#6605]: https://github.com/open-formulieren/open-forms/issues/6605

## 1.8.4 (2026-09-10)

Bugfix release.

- [`OF#6588`][OF#6588] Fixed `editgrid` items showing th 'You must save all rows' error too soon.
- [`OF#6616`][OF#6616] Fixed the `select` component placeholder not being translated.
- [`#386`][#386] Fixed tooltips with long content overflowing the page.
- [`OF#6587`][OF#6587] Fixed components with async plugin validation making excessive API calls.
- [`OF#6523`][OF#6523] Fixed long `editgrid` item content overflowing the container.
- [`OF#6606`][OF#6606] Fixed `selectboxes` with (large) integer-like option values degrading the
  performance, usually experienced as broken `npFamilyMembers` components.
- [`OF#6605`][OF#6605] Fixed `editgrid` crash when it has `validate.maxLength` set and becomes
  visible through logic.

[OF#6588]: https://github.com/open-formulieren/open-forms/issues/6588
[OF#6616]: https://github.com/open-formulieren/open-forms/issues/6616
[#386]: https://github.com/open-formulieren/formio-renderer/issues/386
[OF#6587]: https://github.com/open-formulieren/open-forms/issues/6587
[OF#6523]: https://github.com/open-formulieren/open-forms/issues/6523
[OF#6606]: https://github.com/open-formulieren/open-forms/issues/6606
[OF#6605]: https://github.com/open-formulieren/open-forms/issues/6605

## 2.0.2 (2026-08-31)

Bugfix release.

- [`OF#6605`][OF#6605] Fixed a crash when an `editgrid` component with `validate.maxLength` set is
  initially hidden and becomes visible.
- [`OF#6606`][OF#6606] Worked around an issue where the selectboxes component for the
  `npFamilyMembers` would be extremely sluggish and/or crashed.

[OF#6605]: https://github.com/open-formulieren/open-forms/issues/6605
[OF#6606]: https://github.com/open-formulieren/open-forms/issues/6606

## 2.0.1 (2026-08-21)

Bugfix release.

- [`OF#6499`][OF#6499] Fixed pending file upload state validation errors not being cleared on upload
  completion.
- [`OF#6548`][OF#6548] Fixed the "add another" button not being removed when the editgrid item limit
  is reached.
- [`OF#6501`][OF#6501] Fixed the `softRequiredErrors` component displaying the fieldset label
  despite the component being configured not to show the header/label.
- [`OF#6558`][OF#6558] Fixed customer profile validation errors not being cleared properly when
  entering the missing email or phone number.

[OF#6499]: https://github.com/open-formulieren/open-forms/issues/6499
[OF#6548]: https://github.com/open-formulieren/open-forms/issues/6548
[OF#6501]: https://github.com/open-formulieren/open-forms/issues/6501
[OF#6558]: https://github.com/open-formulieren/open-forms/issues/6558

## 1.8.3 (2026-08-21)

Bugfix release.

- [`OF#6499`][OF#6499] Fixed pending file upload state validation errors not being cleared on upload
  completion.
- [`OF#6548`][OF#6548] Fixed the "add another" button not being removed when the editgrid item limit
  is reached.
- [`OF#6501`][OF#6501] Fixed the `softRequiredErrors` component displaying the fieldset label
  despite the component being configured not to show the header/label.
- [`OF#6558`][OF#6558] Fixed customer profile validation errors not being cleared properly when
  entering the missing email or phone number.

[OF#6499]: https://github.com/open-formulieren/open-forms/issues/6499
[OF#6548]: https://github.com/open-formulieren/open-forms/issues/6548
[OF#6501]: https://github.com/open-formulieren/open-forms/issues/6501
[OF#6558]: https://github.com/open-formulieren/open-forms/issues/6558

## 1.1.8 (2026-08-21)

Bugfix release.

- [`OF#6499`][OF#6499] Fixed pending file upload state validation errors not being cleared on upload
  completion.
- [`OF#6548`][OF#6548] Fixed the "add another" button not being removed when the editgrid item limit
  is reached.
- [`OF#6501`][OF#6501] Fixed the `softRequiredErrors` component displaying the fieldset label
  despite the component being configured not to show the header/label.

[OF#6499]: https://github.com/open-formulieren/open-forms/issues/6499
[OF#6548]: https://github.com/open-formulieren/open-forms/issues/6548
[OF#6501]: https://github.com/open-formulieren/open-forms/issues/6501

## 2.0.0 (2026-08-11)

Breaking changes release.

**Breaking changes**

The layout of form fields has been updated so that field descriptions and validation errors are now
displayed between field label and field input, rather than after the field input. This has been a
long-standing request for Open Forms, and aligns the UI and UX with NL Design System
recommendations.

This results in changed markup/element structure, changed class names and a substantial amount of
CSS removal that was no longer compatible with the updated layout. Custom themes that relied on Open
Forms-specific design tokens (especially from before we used NL Design System) will need to be
updated.

There is detailed information in Storybook about the migration.

There are no programmatic (public) API changes.

**New features**

- [`OF#6182`][OF#6182] Updated the markup and styling of form fields:
  - Updated element order to be "field label", "field description", "error message", "input".
  - Updated the "Fira Sans" assets and include the font-weight `600` (SemiBold) variant.
  - Updated the validation errors to use the `utrecht-form-field-error-message` NL Design System
    component - you can now specify its design token values for theming.
  - We now use the font-awesome `regular` icons where possible, rather than `solid`. Both remain
    available.
  - Added custom design tokens for radio field and checkbox group components.
  - Added design tokens to theme the `FAQItem` component.
  - Converted the "open forms fieldset" to be based on the `utrecht-form-fieldset`, and added
    additional theming options for the legend.
  - Styling overrides that are specific to our own theme (`.openforms-theme`) are no longer bundled
    in the renderer CSS.

**Bugfixes**

- Fixed import path of the `@formatjs/intl` utils to be fully resolved.

**Project maintenance**

- Updated (development) dependencies to latest security release(s).
- Upgraded to Storybook 10.5.
- Added documentation about the supported branches and version aligment.
- [`OF#6276`][OF#6276] Removed backend compatibility code for `processVisiblity`.
- Removed the `microscope-sass` dependency.
- Added migration/update documentation.

[OF#6276]: https://github.com/open-formulieren/open-forms/issues/6276
[OF#6182]: https://github.com/open-formulieren/open-forms/issues/6182

## 1.8.2 (2026-07-27)

Bugfix release.

- [`#357`][#357] Fixed some `editgrid` / `selectboxes` bugs when used together:
  - Fixed infinite render loop when using a selectboxes `conditional` inside an editgrid.
  - Fixed item value updates due to visibility processing being persisted in the editgrid state
    itself _before_ the "Save" button was clicked.
  - Fixed incorrect determination of the "touched" state of a `selectboxes` field when it's inside
    an `editgrid`.

- Updated (development) dependencies with their latest security fixes.
- Fixed incorrect `@types/react` being used in development.

[#357]: https://github.com/open-formulieren/formio-renderer/issues/357

## 1.1.7 (2026-07-27)

Bugfix release.

- [`#357`][#357] Fixed some `editgrid` / `selectboxes` bugs when used together:
  - Fixed infinite render loop when using a selectboxes `conditional` inside an editgrid.
  - Fixed item value updates due to visibility processing being persisted in the editgrid state
    itself _before_ the "Save" button was clicked.
  - Fixed incorrect determination of the "touched" state of a `selectboxes` field when it's inside
    an `editgrid`.

[#357]: https://github.com/open-formulieren/formio-renderer/issues/357

## 1.8.1 (2026-07-20)

Bugfix release.

- [`OF#6434`][OF#6434] Fixed map component stealing focus. Note that this fix is a bit of a
  workaround that may affect the UX of components that only have a single interaction mode - we're
  still looking into a better fix.

[OF#6434]: https://github.com/open-formulieren/open-forms/issues/6434

## 1.1.6 (2026-07-20)

Bugfix release.

- [`OF#6434`][OF#6434] Fixed map component stealing focus. Note that this fix is a bit of a
  workaround that may affect the UX of components that only have a single interaction mode - we're
  still looking into a better fix.

[OF#6434]: https://github.com/open-formulieren/open-forms/issues/6434

## 1.8.0 (2026-07-17)

Feature and bugfix release.

**New features**

- [`OF#6315`][OF#6315] Added support for "FAQ Items" below fields, displaying additional information
  to successfully fill out a field.

[OF#6315]: https://github.com/open-formulieren/open-forms/issues/6315

**Bugfixes**

- [`OF#6423`][OF#6423] Fixed file uploads in editgrids (repeating groups) not being added to the
  item data.
- [`OF#6420`][OF#6420] Fixed dynamically updated options in `selectboxes` components not being
  processed in the submission data correctly.
- [`OF#6434`][OF#6434] Fixed interactions with a map component triggering form validation for
  untouched fields.
- [`OF#6449`][OF#6449] Fixed dates not being properly displayed in validation errors messages.

[OF#6423]: https://github.com/open-formulieren/open-forms/issues/6423
[OF#6420]: https://github.com/open-formulieren/open-forms/issues/6420
[OF#6434]: https://github.com/open-formulieren/open-forms/issues/6434
[OF#6449]: https://github.com/open-formulieren/open-forms/issues/6449

**Project maintenance**

- Upgraded to latest design tokens version for the Open Forms theme.
- Upgraded to `@utrecht/component-library-react` 14.0.2 containing some cleanups and bugfixes.
- Replaced the `microscope-sass` library BEM-helpers usage.

## 1.1.5 (2026-07-17)

Bugfix release.

- [`OF#6410`][OF#6410] Fixed unordered lists styling regression.
- [`OF#6403`][OF#6403] Fixed initial/default date in date picker calendars when the field has a
  minimum value in the future or maximum value in the past.
- [`OF#6423`][OF#6423] Fixed file uploads in editgrids (repeating groups) not being added to the
  item data.
- [`OF#6420`][OF#6420] Fixed dynamically updated options in `selectboxes` components not being
  processed in the submission data correctly.
- [`OF#6434`][OF#6434] Fixed interactions with a map component triggering form validation for
  untouched fields.
- [`OF#6449`][OF#6449] Fixed dates not being properly displayed in validation errors messages.

[OF#6410]: https://github.com/open-formulieren/open-forms/issues/6410
[OF#6403]: https://github.com/open-formulieren/open-forms/issues/6403
[OF#6423]: https://github.com/open-formulieren/open-forms/issues/6423
[OF#6420]: https://github.com/open-formulieren/open-forms/issues/6420
[OF#6434]: https://github.com/open-formulieren/open-forms/issues/6434
[OF#6449]: https://github.com/open-formulieren/open-forms/issues/6449

## 1.7.0 (2026-07-03)

Small feature and bugfix release.

**New features**

- You can now track parent-child relations again through the `getComponentsMap` utility (internal
  API).
- [`OF#6315`][OF#6315] Added a modal "sheet" variant for future informational UI elements.

[OF#6315]: https://github.com/open-formulieren/open-forms/issues/6315

**Bugfixes**

- [`OF#6410`][OF#6410] Fixed unordered lists styling regression.
- [`OF#6403`][OF#6403] Fixed initial/default date in date picker calendars when the field has a
  minimum value in the future or maximum value in the past.

[OF#6410]: https://github.com/open-formulieren/open-forms/issues/6410
[OF#6403]: https://github.com/open-formulieren/open-forms/issues/6403

**Project maintenance**

- [`OF#6126`][OF#6126] Hardened the CI pipeline to protect against potential supply chain attacks.
- Bumped dependencies to their latest (security) releases.

[OF#6126]: https://github.com/open-formulieren/open-forms/issues/6126

## 1.6.2 (2026-06-19)

Bugfix release.

- [`OF#6279`][OF#6279] Fixed multiple version of the same CSS packages being installed/bundled.
- [`OF#6356`][OF#6356] Fixed displaying time values that only have the hours and minutes parts.
- [`OF#6375`][OF#6375] Fixed scrolling the first component with validation errors into the viewport
  on submit.
- [`OF#6354`][OF#6354] Fixed data-retrieval callbacks being called excessively despite no data being
  changed.
- [`OF#6075`][OF#6075] Fixed the asterisk/label suffix display for required map components.
- [`OF#6371`][OF#6371] Fixed the children component data not being updated properly when prefill
  data is used.

[OF#6279]: https://github.com/open-formulieren/open-forms/issues/6279
[OF#6356]: https://github.com/open-formulieren/open-forms/issues/6356
[OF#6375]: https://github.com/open-formulieren/open-forms/issues/6375
[OF#6354]: https://github.com/open-formulieren/open-forms/issues/6354
[OF#6075]: https://github.com/open-formulieren/open-forms/issues/6075
[OF#6371]: https://github.com/open-formulieren/open-forms/issues/6371

## 1.1.4 (2026-06-19)

Bugfix release.

- [`OF#6356`][OF#6356] Fixed displaying time values that only have the hours and minutes parts.
- [`OF#6354`][OF#6354] Fixed data-retrieval callbacks being called excessively despite no data being
  changed.
- [`OF#6075`][OF#6075] Fixed the asterisk/label suffix display for required map components.
- [`OF#6371`][OF#6371] Fixed the children component data not being updated properly when prefill
  data is used.

[OF#6356]: https://github.com/open-formulieren/open-forms/issues/6356
[OF#6354]: https://github.com/open-formulieren/open-forms/issues/6354
[OF#6075]: https://github.com/open-formulieren/open-forms/issues/6075
[OF#6371]: https://github.com/open-formulieren/open-forms/issues/6371

## 1.6.1 (2026-06-04)

Bugfix release.

- [`OF#6076`][OF#6076] Fixed not being able to place pins, lines or polygons in the `map` component.

[OF#6076]: https://github.com/open-formulieren/open-forms/issues/6076

## 1.1.3 (2026-06-04)

Bugfix release.

- [`OF#6313`][OF#6313] Fixed datetime validation triggering too early.
- [`OF#6076`][OF#6076] Fixed not being able to place pins, lines or polygons in the `map` component.

[OF#6313]: https://github.com/open-formulieren/open-forms/issues/6313
[OF#6076]: https://github.com/open-formulieren/open-forms/issues/6076

## 1.6.0 (2026-06-02)

Feature and bugfix release.

**New features**

- Improved accessibility for screenreaders with fieldsets that have their label hidden.
- [`#167`][#167] There is now an option to hide the `addressNL` fieldset legend/label.

**Bugfixes**

- [`#256`][#256] Fixed interaction issues with the `addressNL` component.
  - Fix validation errors not properly being cleared.
  - Now an error is shown if the postcode + house number don't resolve to a known address.
  - Fixed custom error messages not being used.

- [`OF#6312`][OF#6312] Fixed maximum date validation being off by one day.
- [`OF#6313`][OF#6313] Fixed datetime validation triggering too early.
- [`#329`][#329] Fixed the form submission ending up in a deadlocked state when validation errors
  are resolved for components that have a `.` in their `key`.

**Project maintenance**

- Upgraded dependencies to latest available (security) fixes.
- Applied configuration hardening to protect against possible supply chain attacks.
- [`#319`][#319] Switch development tooling to React 19.

[#256]: https://github.com/open-formulieren/formio-renderer/issues/256
[#167]: https://github.com/open-formulieren/formio-renderer/issues/167
[#319]: https://github.com/open-formulieren/formio-renderer/issues/319
[#329]: https://github.com/open-formulieren/formio-renderer/issues/329
[OF#6312]: https://github.com/open-formulieren/open-forms/issues/6312
[OF#6313]: https://github.com/open-formulieren/open-forms/issues/6313

## 1.5.3 (2026-04-28)

Bugfix release.

- [`OF#6185`][OF#6185] Fixed soft-required file component inside a conditionally visible editgrid
  causing a form crash.
- [`OF#6190`][OF#6190] Fixed the anchor `target` attribute being stripped out by DOMPurify.
- [`OF#6192`][OF#6192] Fixed missing textfield `autocomplete` attribute support.
- [`OF#6181`][OF#6181] Fixed empty-ish comparison against file components not working as expected
- [`OF#6163`][OF#6163] Fixed UX of date(time) validation not applying consistently.
- [`OF#6125`][OF#6125] Fixed a crash in `addressNL` when conditionally displaying it.
- Added support for `@utrecht/component-library-react` v14.

[OF#6185]: https://github.com/open-formulieren/open-forms/issues/6185
[OF#6190]: https://github.com/open-formulieren/open-forms/issues/6190
[OF#6192]: https://github.com/open-formulieren/open-forms/issues/6192
[OF#6181]: https://github.com/open-formulieren/open-forms/issues/6181
[OF#6163]: https://github.com/open-formulieren/open-forms/issues/6163
[OF#6125]: https://github.com/open-formulieren/open-forms/issues/6125

## 1.1.2 (2026-04-24)

Bugfix release.

- [`OF#6185`][OF#6185] Fixed soft-required file component inside a conditionally visible editgrid
  causing a form crash.
- [`OF#6190`][OF#6190] Fixed the anchor `target` attribute being stripped out by DOMPurify.
- [`OF#6192`][OF#6192] Fixed missing textfield `autocomplete` attribute support.
- [`OF#6181`][OF#6181] Fixed empty-ish comparison against file components not working as expected
- [`OF#6163`][OF#6163] Fixed UX of date(time) validation not applying consistently.
- [`OF#6125`][OF#6125] Fixed a crash in `addressNL` when conditionally displaying it.

[OF#6185]: https://github.com/open-formulieren/open-forms/issues/6185
[OF#6190]: https://github.com/open-formulieren/open-forms/issues/6190
[OF#6192]: https://github.com/open-formulieren/open-forms/issues/6192
[OF#6181]: https://github.com/open-formulieren/open-forms/issues/6181
[OF#6163]: https://github.com/open-formulieren/open-forms/issues/6163
[OF#6125]: https://github.com/open-formulieren/open-forms/issues/6125

## 1.5.2 (2026-04-16)

Bugfix release.

**Bugfixes**

- [`OF#6183`][OF#6183] Fixed editgrid submission data getting cleared unexpectedly when using
  non-standard behavior of processing component visibility.

**Project maintenance**

- [`#301`][#301] Swapped several mono-package imports from Utrecht's React component library for
  individual packages.

[OF#6183]: https://github.com/open-formulieren/open-forms/issues/6183

## 1.5.1 (2026-04-09)

Bugfix release.

- [`OF#5944`][OF#5944] Fixed checkbox label overlay issue on Safari/iOS 18.
- Bumped component library dependencies so that the latest lodash security fixes can be included.

[OF#5944]: https://github.com/open-formulieren/open-forms/issues/5944

## 1.5.0 (2026-04-02)

Feature release.

**Deprecations**

Deprecated functionality continues to function until the next major Open Forms (SDK) release.

- The `--of-input-font-weight` design token is now deprecated. Instead use
  `--utrecht-form-control-font-weight` or component-specific tokens like
  `--utrecht-textbox-font-weight`.
- The `--utrecht-button-icon-gap` token is renamed in favour of `--utrecht-button-column-gap`.

**New features**

- [`#301`][#301] Upgraded the NL Design System component library to latest version(s).
  - Improved accessibility of invalid date fields when using separate input fields.
  - Removed workaround code for functionality that's now included in the Utrecht components.

**Cleanup**

- [`#302`][#302] Reverted the `#5962` features as the SDK does not need them anymore.

[#301]: https://github.com/open-formulieren/formio-renderer/issues/301
[#302]: https://github.com/open-formulieren/formio-renderer/issues/302

## 1.4.1 (2026-03-30)

Bugfix release.

- [`OF#5962`][OF#5962] Fixed missing compatibility mode for input-value restoring.

[OF#5962]: https://github.com/open-formulieren/open-forms/issues/5962

## 1.4.0 (2026-03-27)

Tiny feature release, focused on private API.

- [`OF#5962`][OF#5962] Added ability to provide custom `clearValue` callback function for
  non-standard behaviour.

[OF#5962]: https://github.com/open-formulieren/open-forms/issues/5962

## 1.3.0 (2026-03-24)

Small feature release, focused on low-level/private API.

- [`#290`][#290] Updated default validation error messages to not quote the label, for improved
  accessibility. This matches the behaviour of the old renderer.
- [`OF#5962`][OF#5962] Added improvements to facilitate the logic evaluation in the SDK:
  - Export the `getRegistryEntry` helper so that `processVisibility` can be reused.
  - Track the delta/diff of submission data updates because of visibility processing.
  - Documented and added tests for the `setErrors` behaviour with various flavours of error (update)
    objects.
  - Ensure that the Formik error state is properly cleaned up so that `isValid` is accurate.
  - Processing the components map now also populates the child-parent relationships map.

[#290]: https://github.com/open-formulieren/formio-renderer/issues/290
[OF#5962]: https://github.com/open-formulieren/open-forms/issues/5962

## 1.2.0 (2026-03-18)

Feature and bugfix release.

**New features**

- [`OF#5692`][OF#5692] Now it's possible to select between showing or hiding the weekend and the
  year navigation in the `DatePicker` component.

**Bugfixes**

- [`OF#6064`][OF#6064] Fixed `Children` component regarding the `selected` property.

**Project maintenance**

- Replaced Utrecht's component CSS usage with separate packages.
- Cleaned up CSS imports.
- Upgraded NL DS CSS packages.

[OF#5692]: https://github.com/open-formulieren/open-forms/issues/5692
[OF#6064]: https://github.com/open-formulieren/open-forms/issues/6064

## 1.1.1 (2026-03-09)

Bugfix release.

- [`OF#5994`][OF#5994] Fixed validation errors not being cleared for hidden fields leading to not
  being able to submit the form.
- [`#266`][#266] Fixed crash when adding an `addressNL` component to an editgrid.
- Updated dependencies with security fixes (via @dependabot).

[OF#5994]: https://github.com/open-formulieren/open-forms/issues/5994
[#266]: https://github.com/open-formulieren/formio-renderer/issues/266

## 1.1.0 (2026-02-03)

Small quality-of-life features and bugfixes release.

**New features**

- [`OF#5798`][OF#5798] The map interaction buttons are now always shown, to reduce user confusion,
  even if only a single interaction is possible.

**Bugfixes**

- [`OF#5798`][OF#5798] Fixed not being able to place a pin in the map component after removing the
  previous pin.

**Project maintenance**

- Updated to new version of our Formio types package.
- Dropped the `formiojs` (dev) dependencies.

[OF#5798]: https://github.com/open-formulieren/open-forms/issues/5798

## 1.0.0 (2025-12-31)

First stable release of the renderer.

**Bugfixes**

- Fixed missing vertical spacing between selected multi-select options when the options wrap over
  multiple lines.

## 1.0.0-rc.1 (2025-12-29)

Second release candidate for the stable 1.0.0 release.

**Bugfixes**

- [`OF#5247`][OF#5247] Fix map component coordinates validation to be constrained to NL boundaries.
- [`OF#5817`][OF#5817] Fixed the preferences modal in the customer profile not correctly displaying
  the previous choice.

[OF#5247]: https://github.com/open-formulieren/open-forms/issues/5247
[OF#5817]: https://github.com/open-formulieren/open-forms/issues/5817

## 1.0.0-rc.0 (2025-12-23)

First release candidate for the stable 1.0.0 release.

**API changes**

- [`#138`][#138] Internal components now use explicit `isReadOnly` semantics rather than
  `isDisabled`. This should vastly improve the experience for screen reader users.

**Bugfixes**

- [`#263`][#263] Fixed char count being displayed if no text was entered yet.
- [`#274`][#274] Fixed the date and datepicker fields triggering validation too soon on blur.

**Project maintenance**

- Updated the documentation (storybook) landing page.
- Added contributing guidelines.
- Defined codeowners in Github (initial pass).

[#263]: https://github.comm/open-formulieren/formio-renderer/issues/263
[#138]: https://github.comm/open-formulieren/formio-renderer/issues/138
[#274]: https://github.comm/open-formulieren/formio-renderer/issues/274

## 1.0.0-beta.4 (2025-12-22)

Fifth beta version for the stable 1.0.0 release.

**Bugfixes**

- [`#265`][#265] Fixed disabled date/datetime fields not disabling the date picker trigger.
- [`#268`][#268] Fixed missing "add" icon in the `partners` and `children` component's "add button".
- [`#270`][#270] Fixed option descriptions not being displayed in `radio` components.
- [`#267`][#267] Fixed modals opening scrolling the page to the top.

[#268]: https://github.com/open-formulieren/formio-renderer/issues/268
[#270]: https://github.com/open-formulieren/formio-renderer/issues/270
[#267]: https://github.com/open-formulieren/formio-renderer/issues/267

## 1.0.0-beta.3 (2025-12-19)

Fourth beta version for the stable 1.0.0 release.

**Bugfixes**

- [`OF#5823`][OF#5823] Fixed mismatch in expected API interaction for `customerProfile` component.
- [`#242`][#242] Fixed incorrect year being displayed in the datepicker calendar.
- Fixed missing date mock causing Chromatic to detect changes every build.
- [`OF#5829`][OF#5829] Fixed the `customerProfile` input not properly being displayed between
  re-mounts.
- [`OF#5824`][OF#5824] Fixed the preferences modal being show in the `customerProfile` for
  non-logged in users.

[OF#5823]: https://github.com/open-formulieren/open-forms/issues/5823
[#242]: https://github.com/open-formulieren/formio-renderer/issues/242
[OF#5829]: https://github.com/open-formulieren/open-forms/issues/5829
[OF#5824]: https://github.com/open-formulieren/open-forms/issues/5824

## 1.0.0-beta.2 (2025-12-16)

Third beta version for the stable 1.0.0 release.

**Bugfixes**

- Fixed (peer) dependencies not being correctly specified, which messed up the package build.
- Fixed `leaflet` import in `LeafletMap` component to ensure that `L.Draw` is not undefined.
- Fixed `customerProfile` component incorrectly displaying a portal URL when nothing is configured.

## 1.0.0-beta.1 (2025-12-15)

Second beta version for the stable 1.0.0 release.

**Bugfixes**

- [`#231`][#231] Fixed accessibility issues in the `select` component:
  - The "clear" button is now accessible with keyboard navigation.
  - The "clear" button focus outline contrast issue is resolved.
- [`#237`][#237] Fixed clearing the `number` and `currency` display value when the field value is
  cleared.
- [`#245`][#245] Fixed timezone information in `datetime` fields being ignored.
- Fixed crash in `customerProfile` component when the `defaultValue` is `null`.
- [`#186`][#186] Fixed inconsistent `isEmpty` behaviour across different component types.
- [`#244`][#244] Fixed accesible label regression in the `number` component when a prefix or suffix
  are used.
- [`SDK#863`][SDK#863] Fixed the user interaction for `date` and `datetime` components with the
  datepicker. Focusing the input no longer opens the dialog - the calendar icon must now be used as
  trigger.

**Project maintenance**

- The registry types now ensure all component types from `@open-formulieren/types` are implemented.
- Updated project status in the README.
- [`#224`][#224] Internal/private properties now have a consistent naming style.
- Documented the available design tokens for theme designers.
- [`#217`][#217] Configured coverage status to be informational so that it doesn't fail the build.

[#224]: https://github.com/open-formulieren/formio-renderer/issues/224
[#231]: https://github.com/open-formulieren/formio-renderer/issues/231
[#237]: https://github.com/open-formulieren/formio-renderer/issues/237
[#245]: https://github.com/open-formulieren/formio-renderer/issues/245
[#186]: https://github.com/open-formulieren/formio-renderer/issues/186
[#244]: https://github.com/open-formulieren/formio-renderer/issues/244
[SDK#863]: https://github.com/open-formulieren/open-forms-sdk/issues/863
[#217]: https://github.com/open-formulieren/formio-renderer/issues/217

## 1.0.0-beta.0 (2025-12-02)

First beta version for the stable 1.0.0 release.

The renderer is now feature complete, entering bug-fixing mode before we release 1.0 final.

**Features**

- [`#178`][#178] Implemented the `customerProfile` component type.

**Bugfixes**

- [`#229`][#229] Fixed the multi-value `select` component having a different height compared to the
  single-value variant.

[#178]: https://github.com/open-formulieren/formio-renderer/issues/178
[#229]: https://github.com/open-formulieren/formio-renderer/issues/229

## 0.14.1 (2025-11-28)

Fixed package export to prevent leaflet from ending up in the main bundle.

## 0.14.0 (2025-11-28)

Feature release.

The next release will start the 1.0.0 release process and will most likely be a beta.

**Features**

- [`#102`][#102] Implemented the `map` component type.
- [`#77`][#77] Added support custom validation error messages and polished the default messages.
- [`#36`][#36] Added editgrid item validation for unsaved rows.
  - The item-level validation errors are now displayed for the item as a whole, which was previously
    not possible.
- [`#221`][#221] Unchecked checkboxes in the `selectboxes` component are now disabled when the
  maximum amount of selections is reached.

**Bugfixes**

- [`#218`][#218] Fixed validation triggering too soon in `radio`, `date` and `datetime` components.
- Fixed <kbd>Enter</kbd> key not submitting the datetime when the picker is open.
- [`#36`][#36] Fixed remove/cancel button behaviour for edit grid item in edit mode.
- Fixed dotted keys not resulting in a nested object structure for empty/new edit grid items.
- [`SDK#863`][SDK#863] The WYSIWYG content for the `softRequiredErrors` component processing is now
  more robust and supports additional markup elements.

**Project maintenance**

- Added consistent (type) import checking to the ESLint configuration.
- Vitest now uses the V8 coverage provider.
- Addressed some test flakiness.

[#102]: https://github.com/open-formulieren/formio-renderer/issues/102
[#77]: https://github.com/open-formulieren/formio-renderer/issues/77
[#218]: https://github.com/open-formulieren/formio-renderer/issues/218
[#36]: https://github.com/open-formulieren/formio-renderer/issues/36
[#221]: https://github.com/open-formulieren/formio-renderer/issues/221
[SDK#863]: https://github.com/open-formulieren/open-forms-sdk/issues/863

## 0.13.0 (2025-11-20)

Feature release.

**Features**

- [`#206`][#206] Modals are now rendered with a portal in a different DOM node.
- [`#130`][#130] The textfield component now supports displaying the character count.
- [`OF#5460`][OF#5460] Improved the accessibility of the character count display.
- The modal component is now exported and semi-public API.
- We now provide `UtrechtButton` wrappers which handle the `disabled` prop with the correct
  accessibility requirements.
- [`#181`][#181] Implemented the email verification flow for the `email` component.
- [`#122`][#122] Implemented the `children` component type.

**Bugfixes**

- [`#205`][#205] Added a workaround to ensure outlines of interactive elements are visible in
  modals.
- Fixed a typo in the translations.

**Project maintenance**

- Fixed loading the font assets on the Github pages hosted Storybook.
- Cleaned up debug output and stale TODOs.
- Added more useful `README.md` content that reflects the scope of this package.

[#206]: https://github.com/open-formulieren/formio-renderer/issues/206
[#205]: https://github.com/open-formulieren/formio-renderer/issues/205
[#130]: https://github.com/open-formulieren/formio-renderer/issues/130
[OF#5460]: https://github.com/open-formulieren/open-forms/issues/5460
[#181]: https://github.com/open-formulieren/formio-renderer/issues/181
[#122]: https://github.com/open-formulieren/formio-renderer/issues/122

## 0.12.0 (2025-11-06)

Feature release.

**Features**

- [`#107`][#107] Implemented the `signature` component type.
- [`OF#5548`][OF#5308] Changed appearance of "Add another button" to be less prominent in the
  `Editgrid` and `MultiField` components.
- [`#97`][#97] Implemented the `coSign` (v1/legacy) component type.
- [`#99`][#99] Implemented the `file` component type.

**Bugfixes**

- [`#122`][#122] Fixed an issue with item data not being available in isolation mode in edit grids.
- Fixed missing check implementation for currency and number component emptiness.

[#99]: https://github.com/open-formulieren/formio-renderer/issues/99
[OF#5548]: https://github.com/open-formulieren/open-forms/issues/5548
[#122]: https://github.com/open-formulieren/formio-renderer/issues/122
[#97]: https://github.com/open-formulieren/formio-renderer/issues/97
[#107]: https://github.com/open-formulieren/formio-renderer/issues/107

## 0.11.0 (2025-10-27)

Feature release.

**Features**

- [`#83`][#83] Implemented the `datetime` component type.
- [`#110`][#110] Implemented the `time` component type.
- [`#169`][#169] Added a modal component.
- [`#111`][#111] Implemented the `addressNL` component type, including a number of quality-of-life
  fixes that were previously not attainable:
  - Fixed asterisk/suffix display for required/optional fields.
  - Improved address derivation behaviour in combination with editable/readonly city/street fields.
- [`#104`][#104] Implemented the `postcode` component type.
- [`#119`][#119] Implemented the `partners` component type.
- [`#43`][#43] Added support for `{multiple: true}` multi-value fields for components that support
  it.
  - Fixes `maxLength` validation errors being reported for the list of values rather than being
    applied to the individual item ([`OF#5558`][OF#5558]).
  - Fixes validation triggering too soon when a new item is added ([`OF#5308`][OF#5308]).
  - Fixes multiple items being added on item add when `defaultValue` has more than 1 item
    ([`OF#1342`][OF#1342]).
- [`#76`][#76] Added support for async plugin validation for components that support it.

**Bugfixes**

- [`SDK#863`][SDK#863] Fixed crash when `editgrid.defaultValue` is set to `null`.
- [`SDK#863`][SDK#863] Fixed validation errors not being displayed for `currency` and `number`.
- [`SDK#863`][SDK#863] Fixed `selectboxes` labels displaying "not required" suffix when the required
  fields are not marked with an asterisk.
- Fixed potential accessibility issue by not using `label` tags inside fieldset `legend` elements.
- [`#171`][#171] Fixed (radio) fields inside edit grid items not being isolated from each other.

**Project maintenance**

- Ensure the `sr-only` class is defined.
- Mock the date/datetime in some stories for stable Chromatic snapshot behaviour.
- Added ESLint and fixed linting errors.
- Upgraded to NodeJS 24 (LTS).
- Updated the package publishing to use Trusted Publishing.
- Refactored i18n checks in CI to use reusable actions.

[#83]: https://github.com/open-formulieren/formio-renderer/issues/83
[SDK#863]: https://github.com/open-formulieren/open-forms-sdk/issues/863
[#110]: https://github.com/open-formulieren/formio-renderer/issues/110
[#169]: https://github.com/open-formulieren/formio-renderer/issues/169
[#111]: https://github.com/open-formulieren/formio-renderer/issues/111
[#171]: https://github.com/open-formulieren/formio-renderer/issues/171
[#104]: https://github.com/open-formulieren/formio-renderer/issues/104
[#43]: https://github.com/open-formulieren/formio-renderer/issues/43
[OF#5558]: https://github.com/open-formulieren/open-forms/issues/5558
[OF#5308]: https://github.com/open-formulieren/open-forms/issues/5308
[OF#1342]: https://github.com/open-formulieren/open-forms/issues/1342
[#76]: https://github.com/open-formulieren/formio-renderer/issues/76
[#119]: https://github.com/open-formulieren/formio-renderer/issues/119

## 0.10.0 (2025-09-29)

Small feature release.

- Ported the `disabledDates` prop for the datefield with datepicker widget.

## 0.9.0 (2025-09-09)

Feature release.

- [`#82`][#82] Implemented date picker for the `date` component type.
- Fixed handling of `component.conditional` produced by formio.js builder which violates its type
  definitions.

[#82]: https://github.com/open-formulieren/formio-renderer/issues/82

## 0.8.2 (2025-09-04)

Added the missing (Dutch) translations.

## 0.8.1 (2025-09-03)

Bugfix release.

- Fixed missing `Select` export (low-level component).
- Fixed missing `isLoading` prop for the `Select` component.

## 0.8.0 (2025-09-02)

Feature release.

- Added support for rendering user-supplied strings with ICU message format.
- [`#108`][#108] Implemented the `softRequiredErrors` component type.
- [`#81`][#81] Implemented the `currency` component type.
- [`#97`][#97] Implemented the `cosign` (v2) component type.
- [`#79`][#79] Added `onChange` prop to `FormioForm` component, receiving the updated form field
  values.
- [`#82`][#82] Ported the `FloatingWidget` from the SDK.
- [`#105`][#105] Implemented the `select` component type.

[#108]: https://github.com/open-formulieren/formio-renderer/issues/108
[#81]: https://github.com/open-formulieren/formio-renderer/issues/81
[#97]: https://github.com/open-formulieren/formio-renderer/issues/97
[#79]: https://github.com/open-formulieren/formio-renderer/issues/79
[#82]: https://github.com/open-formulieren/formio-renderer/issues/82
[#105]: https://github.com/open-formulieren/formio-renderer/issues/105

## 0.7.0 (2025-08-19)

Feature release with some architectural rework.

**💥 Breaking changes**

The low-level `EditGrid` component no longer accepts a `getItemValidationSchema` prop. This has been
replaced with the `validate` prop. This change is necessary to be able to dynamically update the
schema depending on the currently visible fields.

**Features**

- [`#100`][#100] Implemented the `iban` component type.
- [`#73`][#73] Implemented the `content` component type, now built on top of the `utrecht-html` NL
  Design System component.
- [`#59`][#59] Added support for the `clearOnHide` component configuration option.
- [`#101`][#101] Implemented the `licenseplate` component type.
- [`#109`][#109] Implemented the `textarea` component type.
- [`#103`][#103] Implemented the `number` component type.

**Bugfixes**

- [`#133`][#133], [`#141`][#141] Fixed two situations where infinite renders could happen with
  nested edit grids.

**Project maintenance**

- Added CI check for outdated i18n messages.
- [`#127`][#127] Upgraded to Storybook 9.
- [`#127`][#127] Added code coverage instrumentation and reporting.

[#100]: https://github.com/open-formulieren/formio-renderer/issues/100
[#73]: https://github.com/open-formulieren/formio-renderer/issues/73
[#59]: https://github.com/open-formulieren/formio-renderer/issues/100
[#101]: https://github.com/open-formulieren/formio-renderer/issues/101
[#133]: https://github.com/open-formulieren/formio-renderer/issues/133
[#109]: https://github.com/open-formulieren/formio-renderer/issues/109
[#127]: https://github.com/open-formulieren/formio-renderer/issues/127
[#141]: https://github.com/open-formulieren/formio-renderer/issues/141
[#103]: https://github.com/open-formulieren/formio-renderer/issues/103

## 0.6.1 (2025-06-03)

Fixed a packaging bug which caused the type declarations to be omitted.

## 0.6.0 (2025-06-03)

Feature release.

- Updated label markup to prevent invalid HTML being rendered.
- [`#93`][#93] Added tooltip component and enable it for the relevant formio components.
- [`#78`][#78] Added ability to imperatively set the form values and validation errors.
- [`#72`][#72] Implemented the `columns` component type.
- [`#59`][#59] Support simple conditional logic in `editgrid` components.
- Added preview function in storybook for real form definitions.
- [`#71`][#71] Implemented the `checkbox` component type.
- [`#106`][#106] Implemented the `selecboxes` component type.

[#93]: https://github.com/open-formulieren/formio-renderer/issues/93
[#78]: https://github.com/open-formulieren/formio-renderer/issues/78
[#72]: https://github.com/open-formulieren/formio-renderer/issues/72
[#59]: https://github.com/open-formulieren/formio-renderer/issues/59
[#71]: https://github.com/open-formulieren/formio-renderer/issues/71
[#106]: https://github.com/open-formulieren/formio-renderer/issues/106

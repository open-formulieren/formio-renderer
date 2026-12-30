import type {
  EditGridComponentSchema,
  SelectboxesComponentSchema,
  TextFieldComponentSchema,
} from '@open-formulieren/types';
import {expect, test} from 'vitest';

import {getComponentsMap} from '@/formio';
import {getRegistryEntry} from '@/registry';
import type {JSONObject} from '@/types';
import type {Errors} from '@/visibility';

import applyVisibility from './visibility';

test('Hiding nested component clears its data and errors', () => {
  interface Values extends JSONObject {
    outer: {
      trigger: string;
      inner: {
        textfield: string;
      }[];
    }[];
  }

  const component: EditGridComponentSchema = {
    id: 'outer',
    type: 'editgrid',
    key: 'outer',
    label: 'Outer',
    groupLabel: 'Outer item',
    disableAddingRemovingRows: false,
    components: [
      {
        id: 'trigger',
        type: 'textfield',
        key: 'trigger',
        label: 'Trigger',
      },
      {
        id: 'inner',
        type: 'editgrid',
        key: 'inner',
        label: 'inner',
        groupLabel: 'Inner item',
        disableAddingRemovingRows: false,
        components: [
          {
            id: 'textfield',
            type: 'textfield',
            key: 'textfield',
            label: 'Text field',
            clearOnHide: true,
            conditional: {
              show: false,
              when: 'outer.trigger',
              eq: 'hide',
            },
          },
        ],
      },
    ],
  };

  const values: Values = {
    outer: [
      {
        trigger: 'hide',
        inner: [
          {
            textfield: 'value to clear',
          },
        ],
      },
      {
        trigger: 'show',
        inner: [
          {
            textfield: 'value to keep',
          },
        ],
      },
    ],
  };
  const initialValues: Values = {outer: []};
  const errors: Errors = {
    outer: [
      {
        trigger: 'keep error',
        inner: [
          {
            textfield: 'error to clear',
          },
        ],
      },
      {
        trigger: 'keep error',
        inner: [
          {
            textfield: 'keep error',
          },
        ],
      },
    ],
  };

  const {updatedValues, updatedErrors} = applyVisibility(component, values, errors, {
    parentHidden: false,
    initialValues: initialValues,
    getRegistryEntry,
    componentsMap: {},
  });

  expect(updatedValues).toEqual({
    outer: [
      {
        trigger: 'hide',
        inner: [{}],
      },
      {
        trigger: 'show',
        inner: [{textfield: 'value to keep'}],
      },
    ],
  });
  expect(updatedErrors).toEqual({
    outer: [
      {
        trigger: 'keep error',
        inner: [{}],
      },
      {
        trigger: 'keep error',
        inner: [
          {
            textfield: 'keep error',
          },
        ],
      },
    ],
  });
});

test('Nested components gets default value when it becomes visible', () => {
  interface Values extends JSONObject {
    external: string;
    outer: {
      inner: {
        textfield?: string;
      }[];
    }[];
  }

  const component: EditGridComponentSchema = {
    id: 'outer',
    type: 'editgrid',
    key: 'outer',
    label: 'Outer',
    groupLabel: 'Outer item',
    disableAddingRemovingRows: false,
    components: [
      {
        id: 'inner',
        type: 'editgrid',
        key: 'inner',
        label: 'inner',
        groupLabel: 'Inner item',
        disableAddingRemovingRows: false,
        components: [
          {
            id: 'textfield',
            type: 'textfield',
            key: 'textfield',
            label: 'Text field',
            defaultValue: 'textfield default',
            clearOnHide: true,
            conditional: {
              show: true,
              when: 'external',
              eq: 'show',
            },
          },
        ],
      },
    ],
  };
  const values: Values = {
    external: 'show',
    outer: [{inner: [{}]}],
  };
  const initialValues: Values = {external: 'show', outer: []};
  const errors: Errors = {};

  const {updatedValues} = applyVisibility(component, values, errors, {
    parentHidden: false,
    initialValues: initialValues,
    getRegistryEntry,
    componentsMap: getComponentsMap([component]),
  });

  expect(updatedValues).toEqual({
    external: 'show',
    outer: [
      {
        inner: [
          {
            textfield: 'textfield default',
          },
        ],
      },
    ],
  });
});

// GH-357 - this lead to an infinite rendering bug because the nested selectboxes
// component could not be resolved in the outer data update, while the inner rendering
// code *was* able to resolve this
test('Selectboxes conditionals behave correctly', () => {
  interface Values extends JSONObject {
    editgrid: {
      selectboxes: {a: boolean};
      textfield?: string;
    }[];
  }
  const component: EditGridComponentSchema = {
    id: 'editgrid',
    type: 'editgrid',
    key: 'editgrid',
    label: 'editgrid',
    groupLabel: 'Item',
    disableAddingRemovingRows: false,
    components: [
      {
        id: 'selectboxes',
        type: 'selectboxes',
        key: 'selectboxes',
        label: 'selectboxes',
        values: [{value: 'a', label: 'A'}],
        openForms: {dataSrc: 'manual'},
      } satisfies SelectboxesComponentSchema,
      {
        id: 'textfield',
        type: 'textfield',
        key: 'textfield',
        label: 'textfield',
        conditional: {
          show: true,
          when: 'editgrid.selectboxes',
          eq: 'a',
        },
      } satisfies TextFieldComponentSchema,
    ],
  };

  const values: Values = {editgrid: [{selectboxes: {a: true}, textfield: 'foo'}]};
  const initialValues: Values = {editgrid: []};
  const errors: Errors = {};

  const {updatedValues} = applyVisibility(component, values, errors, {
    parentHidden: false,
    initialValues: initialValues,
    getRegistryEntry,
    componentsMap: getComponentsMap([component]),
  });

  expect(updatedValues).toEqual({editgrid: [{selectboxes: {a: true}, textfield: 'foo'}]});
});

test('Selectboxes conditionals behave correctly in nested editgrid', () => {
  interface Values extends JSONObject {
    editgrid: {
      nested_editgrid: {
        selectboxes: {a: boolean};
        textfield?: string;
      }[];
    }[];
  }
  const component: EditGridComponentSchema = {
    id: 'editgrid',
    type: 'editgrid',
    key: 'editgrid',
    label: 'editgrid',
    groupLabel: 'Item',
    disableAddingRemovingRows: false,
    components: [
      {
        id: 'nested_editgrid',
        type: 'editgrid',
        key: 'nested_editgrid',
        label: 'nested editgrid',
        groupLabel: 'Nested item',
        disableAddingRemovingRows: false,
        components: [
          {
            id: 'selectboxes',
            type: 'selectboxes',
            key: 'selectboxes',
            label: 'selectboxes',
            values: [{value: 'a', label: 'A'}],
            openForms: {dataSrc: 'manual'},
          } satisfies SelectboxesComponentSchema,
          {
            id: 'textfield',
            type: 'textfield',
            key: 'textfield',
            label: 'textfield',
            conditional: {
              show: true,
              when: 'editgrid.nested_editgrid.selectboxes',
              eq: 'a',
            },
          } satisfies TextFieldComponentSchema,
        ],
      },
    ],
  };

  const values: Values = {
    editgrid: [{nested_editgrid: [{selectboxes: {a: true}, textfield: 'foo'}]}],
  };
  const initialValues: Values = {editgrid: []};
  const errors: Errors = {};

  const {updatedValues} = applyVisibility(component, values, errors, {
    parentHidden: false,
    initialValues: initialValues,
    getRegistryEntry,
    componentsMap: getComponentsMap([component]),
  });

  expect(updatedValues).toEqual({
    editgrid: [{nested_editgrid: [{selectboxes: {a: true}, textfield: 'foo'}]}],
  });
});
